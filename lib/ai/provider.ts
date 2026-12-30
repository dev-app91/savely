import type { ReceiptExtraction, ReceiptItem, SavedDocument } from "../types";

export class AIProviderError extends Error {
  status: number;
  constructor(message: string, status = 502) { super(message); this.name = "AIProviderError"; this.status = status; }
}

export interface AISavingIdea { title: string; description: string; monthly_saving: number; yearly_saving: number; }

export interface AIProvider {
  readonly name: string;
  analyzeDocument(input: { base64: string; mimeType: string }): Promise<ReceiptExtraction>;
  suggestSavings(input: { subscriptions: unknown[]; currency: string }): Promise<AISavingIdea[]>;
}

const EXTRACTION_PROMPT = `Tu es un moteur d'extraction de documents d'achat. Analyse uniquement l'image fournie (ticket de caisse, facture ou document de garantie). Ne devine jamais une information absente : mets null. N'invente aucune durée de garantie légale ni politique de retour : recopie seulement ce qui est écrit sur le document.
Réponds en JSON strict avec ces clés :
{"store_name":string|null,"document_date":"YYYY-MM-DD"|null,"total":number|null,"currency":"EUR"|string|null,"items":[{"name":string,"price":number|null}],"category":string|null,"warranty_info":string|null,"return_policy_info":string|null,"document_kind":"receipt"|"invoice"|"other","confidence":number,"warnings":[string]}
"category" doit être choisie parmi : Alimentation, High-tech, Mode, Maison & ameublement, Électroménager, Beauté & santé, Sport & loisirs, Enfants, Automobile, Livres & médias, Autre.
"confidence" est ta confiance globale entre 0 et 1. "warnings" liste en français ce qui est illisible ou incertain.`;

const SAVINGS_PROMPT = `Tu es un analyste de dépenses personnelles. À partir des seules données JSON fournies par l'utilisateur, propose jusqu'à 5 pistes d'économies concrètes et prudentes, en français. N'invente aucun prix, aucune offre et aucune statistique. Les montants mensuels/annuels estimés doivent être calculés uniquement à partir des prix fournis ; en cas de doute, mets 0. Ne suggère jamais de résilier un service vital. Réponds en JSON strict : {"suggestions":[{"title":string,"description":string,"monthly_saving":number,"yearly_saving":number}]}`;

function text(value: unknown, max = 160): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim().slice(0, max);
  return v.length ? v : null;
}
function isoDate(value: unknown): string | null {
  const v = text(value, 10);
  return v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
}
function numberOrNull(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) return Math.round(value * 100) / 100;
  if (typeof value === "string") {
    const n = Number(value.replace(",", ".").replace(/[^0-9.]/g, ""));
    return Number.isFinite(n) && value.trim() !== "" ? Math.round(n * 100) / 100 : null;
  }
  return null;
}

export function normalizeExtraction(raw: unknown): ReceiptExtraction {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const rawItems = Array.isArray(r.items) ? r.items : [];
  const items: ReceiptItem[] = rawItems.slice(0, 60).map((it) => {
    const o = (it && typeof it === "object" ? it : {}) as Record<string, unknown>;
    return { name: text(o.name, 120) ?? "Article", price: numberOrNull(o.price) };
  });
  const kind = r.document_kind === "invoice" || r.document_kind === "other" ? r.document_kind : r.document_kind === "receipt" ? "receipt" : "other";
  const conf = typeof r.confidence === "number" && Number.isFinite(r.confidence) ? Math.max(0, Math.min(1, r.confidence)) : null;
  const warnings = Array.isArray(r.warnings) ? r.warnings.map((w) => text(w, 240)).filter((w): w is string => Boolean(w)) : [];
  return {
    store_name: text(r.store_name), document_date: isoDate(r.document_date), total: numberOrNull(r.total), currency: text(r.currency, 8),
    items, category: text(r.category, 60), warranty_info: text(r.warranty_info, 500), return_policy_info: text(r.return_policy_info, 500),
    document_kind: kind, confidence: conf, warnings
  };
}

function openAIProvider(apiKey: string): AIProvider {
  const base = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  async function chat(messages: unknown[], maxTokens: number): Promise<unknown> {
    let res: Response;
    try {
      res = await fetch(`${base}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model, messages, temperature: 0, max_tokens: maxTokens, response_format: { type: "json_object" } }),
        signal: AbortSignal.timeout(55000)
      });
    } catch {
      throw new AIProviderError("Le service d'IA est injoignable ou a mis trop de temps à répondre.", 504);
    }
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) throw new AIProviderError("Clé API IA refusée par le fournisseur.", 502);
      if (res.status === 429) throw new AIProviderError("Quota ou débit dépassé chez le fournisseur d'IA. Réessaie plus tard.", 429);
      throw new AIProviderError(`Le fournisseur d'IA a répondu avec une erreur (${res.status}).`, 502);
    }
    const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const content = data.choices?.[0]?.message?.content;
    if (!content) throw new AIProviderError("Réponse vide du fournisseur d'IA.", 502);
    try { return JSON.parse(content); } catch { throw new AIProviderError("Réponse illisible du fournisseur d'IA.", 502); }
  }

  return {
    name: `openai-compatible:${model}`,
    async analyzeDocument({ base64, mimeType }) {
      const raw = await chat([
        { role: "system", content: EXTRACTION_PROMPT },
        { role: "user", content: [{ type: "text", text: "Analyse ce document d'achat et rends uniquement le JSON demandé." }, { type: "image_url", image_url: { url: `data:${mimeType};base64,${base64}` } }] }
      ], 1500);
      return normalizeExtraction(raw);
    },
    async suggestSavings({ subscriptions, currency }) {
      const raw = await chat([
        { role: "system", content: SAVINGS_PROMPT },
        { role: "user", content: JSON.stringify({ currency, date: new Date().toISOString().slice(0, 10), subscriptions }) }
      ], 1200);
      const list = (raw && typeof raw === "object" && Array.isArray((raw as { suggestions?: unknown }).suggestions)) ? (raw as { suggestions: unknown[] }).suggestions : [];
      return list.slice(0, 5).map((s) => {
        const o = (s && typeof s === "object" ? s : {}) as Record<string, unknown>;
        return { title: text(o.title, 140) ?? "Piste d'économie", description: text(o.description, 600) ?? "", monthly_saving: numberOrNull(o.monthly_saving) ?? 0, yearly_saving: numberOrNull(o.yearly_saving) ?? 0 };
      }).filter((s) => s.description.length > 0);
    }
  };
}

/** Retourne null si aucune clé n'est configurée : l'application ne simule jamais d'analyse IA. */
export function getAIProvider(): AIProvider | null {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  return openAIProvider(apiKey);
}

export function documentToText(doc: SavedDocument): string {
  return doc.ai_extract ? JSON.stringify(doc.ai_extract) : "";
}
