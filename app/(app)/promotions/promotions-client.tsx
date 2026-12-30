"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BadgeCheck, FlaskConical, Info, PiggyBank, Sparkles, Tag } from "lucide-react";
import { Badge, Button, Card, EmptyState, PageHeader } from "@/components/ui";
import type { AISavingIdea } from "@/lib/ai/provider";
import type { Promotion, SavingSuggestion } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

export function PromotionsClient({ promotions, rulesSuggestions, currency }: { promotions: Promotion[]; rulesSuggestions: SavingSuggestion[]; currency: string }) {
  const [category, setCategory] = useState("Toutes");
  const [aiIdeas, setAiIdeas] = useState<AISavingIdea[] | null>(null);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const categories = useMemo(() => Array.from(new Set(promotions.map((p) => p.category))), [promotions]);
  const filtered = useMemo(() => promotions.filter((p) => category === "Toutes" || p.category === category), [promotions, category]);
  const hasDemo = promotions.some((p) => p.is_demo);

  async function askAI() {
    setAiLoading(true); setAiError(null); setAiMessage(null);
    try {
      const res = await fetch("/api/ai/insights", { method: "POST" });
      const data = (await res.json()) as { suggestions?: AISavingIdea[]; message?: string };
      if (!res.ok) { setAiError(data.message || "L'analyse IA n'a pas pu aboutir."); setAiIdeas(null); return; }
      setAiIdeas(data.suggestions ?? []);
      if (data.message) setAiMessage(data.message);
      else if ((data.suggestions ?? []).length === 0) setAiMessage("L'IA n'a proposé aucune piste supplémentaire à partir de tes données actuelles.");
    } catch { setAiError("Impossible de contacter le service d'IA. Réessaie plus tard."); } finally { setAiLoading(false); }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title="Promotions & économies" description="Des pistes calculées à partir de tes dépenses, et un catalogue d'offres où chaque statut est affiché sans ambiguïté." />

      <section className="card p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/20"><PiggyBank className="h-5 w-5" /></span><div><h2 className="text-lg font-semibold text-white">Suggestions d&apos;économies</h2><p className="mt-1 text-[13px] leading-relaxed text-slate-400">Les pistes « règles » sont calculées localement à partir de tes abonnements. Les pistes IA ne sont générées que si un fournisseur est configuré côté serveur, et restent à vérifier.</p></div></div>
        </div>
        <div className="mt-5 space-y-3">
          {rulesSuggestions.length === 0 ? <div className="rounded-2xl border border-dashed border-white/10 p-5 text-sm leading-relaxed text-slate-400">Aucune piste détectée pour l&apos;instant. Ajoute tes abonnements avec leur prix, leur catégorie et si possible leur dernière date d&apos;utilisation. <Link href="/subscriptions" className="font-medium text-emerald-300 hover:text-emerald-200">Gérer mes abonnements</Link></div> : rulesSuggestions.map((s) => (
            <div key={s.id} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
              <div className="flex flex-wrap items-start justify-between gap-2"><p className="text-sm font-semibold text-white">{s.title}</p><div className="flex items-center gap-1.5"><Badge tone="emerald">Règle locale</Badge>{s.yearly_saving > 0 && <Badge tone="slate">{formatCurrency(s.yearly_saving, currency)} / an max.</Badge>}</div></div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">{s.description}</p>
              {s.action_link && <Link href={s.action_link} className="mt-2 inline-block text-xs font-medium text-emerald-300 hover:text-emerald-200">{s.action_label ?? "Ouvrir"} →</Link>}
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-2.5"><Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /><div><p className="text-sm font-medium text-white">Pistes personnalisées par IA</p><p className="mt-0.5 text-xs leading-relaxed text-slate-400">Analyse tes abonnements pour proposer jusqu&apos;à 5 pistes. Aucun montant n&apos;est inventé : le modèle doit calculer uniquement sur tes chiffres.</p></div></div><Button variant="outline" size="sm" loading={aiLoading} onClick={askAI} className="shrink-0"><Sparkles className="h-3.5 w-3.5" /> Demander à l&apos;IA</Button></div>
          {aiError && <div role="alert" className="mt-3 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3.5 py-3 text-xs leading-relaxed text-amber-100">{aiError}</div>}
          {aiMessage && !aiError && <p className="mt-3 text-xs text-slate-300">{aiMessage}</p>}
          {aiIdeas && aiIdeas.length > 0 && <div className="mt-3 space-y-2.5">{aiIdeas.map((idea, i) => <div key={i} className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5"><div className="flex flex-wrap items-start justify-between gap-2"><p className="text-sm font-medium text-white">{idea.title}</p><Badge tone="violet">IA · à vérifier</Badge></div><p className="mt-1.5 text-xs leading-relaxed text-slate-400">{idea.description}</p>{(idea.yearly_saving > 0 || idea.monthly_saving > 0) && <p className="mt-1.5 text-xs text-emerald-300">Estimation : {idea.monthly_saving > 0 ? `${formatCurrency(idea.monthly_saving, currency)}/mois` : ""}{idea.monthly_saving > 0 && idea.yearly_saving > 0 ? " · " : ""}{idea.yearly_saving > 0 ? `${formatCurrency(idea.yearly_saving, currency)}/an` : ""} — d&apos;après les montants de tes abonnements.</p>}</div>)}</div>}
        </div>
      </section>

      <section className="mt-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="text-lg font-semibold text-white">Catalogue de promotions</h2><p className="mt-1 text-[13px] text-slate-400">Seules les offres marquées « Vérifiée » avec une source ont valeur d&apos;offre réelle. Les exemples sont signalés comme démonstration.</p></div></div>
        {hasDemo && <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.08] p-4 text-[13px] leading-relaxed text-amber-100"><FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" /><p><span className="font-semibold">Contenu de démonstration.</span> Les offres ci-dessous sont des exemples fictifs clairement identifiés : aucun marchand partenaire réel, aucun code valable, aucun lien externe. SAVELY n&apos;invente ni promotion ni partenaire.</p></div>}
        {promotions.length > 0 && <div className="mt-4 flex gap-1.5 overflow-x-auto no-scrollbar">{["Toutes", ...categories].map((c) => <button key={c} type="button" onClick={() => setCategory(c)} className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition ${category === c ? "bg-emerald-500 text-[#03130d]" : "border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]"}`}>{c}</button>)}</div>}
        {filtered.length === 0 ? <EmptyState className="mt-4" icon={Tag} title="Aucune promotion dans cette catégorie" description="Aucune offre vérifiée n'est disponible ici pour le moment. SAVELY n'affiche pas de fausses promotions pour remplir la page." /> : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((p) => (
            <Card key={p.id} className={`flex flex-col p-5 ${p.is_demo ? "border-dashed border-amber-400/25" : p.is_verified ? "border-emerald-400/25" : ""}`}>
              <div className="flex flex-wrap items-center gap-2">{p.is_verified ? <Badge tone="emerald"><BadgeCheck className="h-3 w-3" /> Vérifiée</Badge> : p.is_demo ? <Badge tone="amber"><FlaskConical className="h-3 w-3" /> Exemple de démonstration</Badge> : <Badge tone="slate">Non vérifiée</Badge>}<Badge tone="slate">{p.category}</Badge></div>
              <h3 className="mt-3 text-[15px] font-semibold text-white">{p.title}</h3>
              {p.merchant && <p className="mt-0.5 text-xs text-slate-400">{p.merchant}</p>}
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-400">{p.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">{p.discount_label && <span className="rounded-lg bg-emerald-400/10 px-2 py-1 font-semibold text-emerald-300">{p.discount_label}</span>}{p.promo_code && <span className="rounded-lg bg-white/[0.06] px-2 py-1 font-mono text-slate-200">{p.promo_code}</span>}</div>
              {p.ends_at && <p className="mt-2 text-[11px] text-slate-500">{p.is_demo ? "Date fictive" : "Fin"} : {formatDate(p.ends_at)}</p>}
              {p.is_verified && p.url ? <a href={p.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex h-10 items-center justify-center rounded-xl bg-emerald-500 px-4 text-xs font-semibold text-[#03130d]">Voir l&apos;offre</a> : <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-white/[0.03] px-3 py-2 text-[11px] text-slate-500"><Info className="h-3.5 w-3.5 shrink-0" />{p.is_demo ? "Aucune offre réelle : exemple illustratif." : "Offre non vérifiée : aucun lien fourni."}</p>}
            </Card>
          ))}</div>
        )}
      </section>
    </div>
  );
}
