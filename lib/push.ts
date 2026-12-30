import webpush from "web-push";
import { createAdminClient } from "./supabase/admin";

export function isPushConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);
}

export interface PushPayload { title: string; body: string; url?: string; tag?: string; }

export async function sendPushToUser(userId: string, payload: PushPayload): Promise<{ sent: number; failed: number; configured: boolean }> {
  if (!isPushConfigured()) return { sent: 0, failed: 0, configured: false };
  const admin = createAdminClient();
  if (!admin) return { sent: 0, failed: 0, configured: false };
  const pub = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY as string;
  const priv = process.env.VAPID_PRIVATE_KEY as string;
  const subject = process.env.VAPID_SUBJECT || "mailto:contact@example.com";
  webpush.setVapidDetails(subject, pub, priv);
  const { data } = await admin.from("push_subscriptions").select("id, endpoint, p256dh, auth").eq("user_id", userId);
  const subs = (data ?? []) as Array<{ id: string; endpoint: string; p256dh: string; auth: string }>;
  let sent = 0; let failed = 0;
  for (const sub of subs) {
    try {
      await webpush.sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, JSON.stringify(payload));
      sent += 1;
    } catch (err) {
      failed += 1;
      const status = (err as { statusCode?: number }).statusCode;
      if (status === 404 || status === 410) await admin.from("push_subscriptions").delete().eq("id", sub.id);
    }
  }
  return { sent, failed, configured: true };
}
