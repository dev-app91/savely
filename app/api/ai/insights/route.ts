import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { AIProviderError, getAIProvider } from "@/lib/ai/provider";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST() {
  let supabase: ReturnType<typeof createClient>;
  try { supabase = createClient(); } catch { return NextResponse.json({ error: "not_configured", message: "Supabase n'est pas configuré." }, { status: 503 }); }
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized", message: "Connexion requise." }, { status: 401 });

  const provider = getAIProvider();
  if (!provider) return NextResponse.json({ error: "ai_not_configured", message: "L'IA n'est pas configurée sur ce serveur. Ajoute OPENAI_API_KEY côté serveur pour activer les pistes personnalisées. Aucune suggestion n'a été simulée." }, { status: 503 });

  const [subs, profile] = await Promise.all([
    supabase.from("subscriptions").select("name, price, billing_cycle, category, status, last_used_at, next_payment_date").eq("user_id", user.id),
    supabase.from("profiles").select("currency").eq("id", user.id).maybeSingle()
  ]);
  const rows = (subs.data ?? []) as unknown[];
  if (rows.length === 0) return NextResponse.json({ suggestions: [], message: "Ajoute d'abord des abonnements pour obtenir des pistes personnalisées." });
  try {
    const suggestions = await provider.suggestSavings({ subscriptions: rows, currency: (profile.data as { currency?: string } | null)?.currency ?? "EUR" });
    return NextResponse.json({ suggestions, provider: provider.name });
  } catch (err) {
    if (err instanceof AIProviderError) return NextResponse.json({ error: "ai_error", message: err.message }, { status: err.status });
    return NextResponse.json({ error: "ai_error", message: "L'analyse IA a échoué. Les suggestions calculées localement restent disponibles." }, { status: 502 });
  }
}
