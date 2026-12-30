import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isPushConfigured, sendPushToUser } from "@/lib/push";

export const runtime = "nodejs";
export const maxDuration = 60;

async function run(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ message: "CRON_SECRET n'est pas configuré." }, { status: 503 });
  if (request.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ message: "Non autorisé." }, { status: 401 });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ message: "SUPABASE_SERVICE_ROLE_KEY n'est pas configuré." }, { status: 503 });

  let generated = 0;
  try { const { data } = await admin.rpc("generate_all_notifications"); generated = typeof data === "number" ? data : 0; } catch { /* migration 0003 absente */ }

  if (!isPushConfigured()) return NextResponse.json({ ok: true, generated, push: { configured: false, sent: 0, failed: 0 } });

  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const { data: pending } = await admin.from("notifications").select("id, user_id, category, title, body, link").is("pushed_at", null).gte("created_at", since).limit(200);
  const rows = (pending ?? []) as Array<{ id: string; user_id: string; category: string; title: string; body: string; link: string | null }>;
  if (rows.length === 0) return NextResponse.json({ ok: true, generated, push: { configured: true, sent: 0, failed: 0 } });

  const { data: prefRows } = await admin.from("user_preferences").select("user_id, push_enabled").eq("push_enabled", true);
  const enabled = new Set(((prefRows ?? []) as Array<{ user_id: string }>).map((p) => p.user_id));
  let sent = 0; let failed = 0; const doneIds: string[] = [];
  for (const n of rows) {
    if (!enabled.has(n.user_id)) { doneIds.push(n.id); continue; }
    const res = await sendPushToUser(n.user_id, { title: n.title, body: n.body, url: n.link ?? "/notifications", tag: n.category });
    sent += res.sent; failed += res.failed; doneIds.push(n.id);
  }
  if (doneIds.length) await admin.from("notifications").update({ pushed_at: new Date().toISOString() }).in("id", doneIds);
  return NextResponse.json({ ok: true, generated, push: { configured: true, candidates: rows.length, sent, failed } });
}

export async function GET(request: Request) { return run(request); }
export async function POST(request: Request) { return run(request); }
