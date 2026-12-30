import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: { endpoint?: string; p256dh?: string; auth?: string; userAgent?: string };
  try { body = (await request.json()) as typeof body; } catch { return NextResponse.json({ message: "Requête invalide." }, { status: 400 }); }
  const endpoint = body.endpoint ?? ""; const p256dh = body.p256dh ?? ""; const auth = body.auth ?? "";
  if (!/^https:\/\//.test(endpoint) || !p256dh || !auth) return NextResponse.json({ message: "Abonnement push incomplet." }, { status: 400 });
  let supabase: ReturnType<typeof createClient>;
  try { supabase = createClient(); } catch { return NextResponse.json({ message: "Supabase n'est pas configuré." }, { status: 503 }); }
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ message: "Connexion requise." }, { status: 401 });
  const { error } = await supabase.from("push_subscriptions").upsert({ user_id: user.id, endpoint, p256dh, auth, user_agent: (body.userAgent ?? "").slice(0, 300) || null }, { onConflict: "endpoint" });
  if (error) return NextResponse.json({ message: "Impossible d'enregistrer cet abonnement push." }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  let body: { endpoint?: string };
  try { body = (await request.json()) as typeof body; } catch { return NextResponse.json({ message: "Requête invalide." }, { status: 400 }); }
  if (!body.endpoint) return NextResponse.json({ message: "Endpoint manquant." }, { status: 400 });
  let supabase: ReturnType<typeof createClient>;
  try { supabase = createClient(); } catch { return NextResponse.json({ message: "Supabase n'est pas configuré." }, { status: 503 }); }
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ message: "Connexion requise." }, { status: 401 });
  await supabase.from("push_subscriptions").delete().eq("endpoint", body.endpoint).eq("user_id", user.id);
  return NextResponse.json({ ok: true });
}
