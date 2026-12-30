import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { AIProviderError, getAIProvider } from "@/lib/ai/provider";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  let documentId = "";
  try { const body = (await request.json()) as { documentId?: string }; documentId = typeof body.documentId === "string" ? body.documentId : ""; } catch { return NextResponse.json({ error: "bad_request", message: "Requête invalide." }, { status: 400 }); }
  if (!documentId) return NextResponse.json({ error: "bad_request", message: "Document manquant." }, { status: 400 });

  let supabase: ReturnType<typeof createClient>;
  try { supabase = createClient(); } catch { return NextResponse.json({ error: "not_configured", message: "Supabase n'est pas configuré." }, { status: 503 }); }
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized", message: "Connexion requise." }, { status: 401 });

  const { data: doc } = await supabase.from("documents").select("id, file_path, mime_type").eq("id", documentId).eq("user_id", user.id).maybeSingle();
  if (!doc) return NextResponse.json({ error: "not_found", message: "Document introuvable." }, { status: 404 });

  const provider = getAIProvider();
  if (!provider) return NextResponse.json({ error: "ai_not_configured", message: "L'IA n'est pas configurée sur ce serveur. Ajoute OPENAI_API_KEY côté serveur pour activer l'analyse. Aucune analyse n'a été simulée." }, { status: 503 });

  const mime = (doc.mime_type as string | null) ?? "";
  if (!mime.startsWith("image/")) return NextResponse.json({ error: "unsupported_type", message: "L'analyse IA prend en charge les images (JPG, PNG, WebP). Pour un PDF, saisis les informations manuellement." }, { status: 415 });
  if (mime === "image/heic" || mime === "image/heif") return NextResponse.json({ error: "unsupported_type", message: "Le format HEIC n'est pas pris en charge par le fournisseur d'IA. Reprends la photo en JPG depuis l'appareil photo ou saisis les champs manuellement." }, { status: 415 });

  try {
    const { data: blob, error: dlErr } = await supabase.storage.from("documents").download(doc.file_path as string);
    if (dlErr || !blob) return NextResponse.json({ error: "download_failed", message: "Impossible de lire le fichier stocké." }, { status: 500 });
    if (blob.size > 10 * 1024 * 1024) return NextResponse.json({ error: "too_large", message: "Image trop volumineuse pour l'analyse (10 Mo maximum)." }, { status: 413 });
    const base64 = Buffer.from(await blob.arrayBuffer()).toString("base64");
    const extraction = await provider.analyzeDocument({ base64, mimeType: mime });
    await supabase.from("documents").update({ ai_extract: extraction, status: "processed" }).eq("id", doc.id).eq("user_id", user.id);
    return NextResponse.json({ extraction, provider: provider.name });
  } catch (err) {
    if (err instanceof AIProviderError) return NextResponse.json({ error: "ai_error", message: err.message }, { status: err.status });
    return NextResponse.json({ error: "ai_error", message: "L'analyse IA a échoué. Tu peux saisir les informations manuellement." }, { status: 502 });
  }
}
