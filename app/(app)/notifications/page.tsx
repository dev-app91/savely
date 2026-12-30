import { createClient } from "@/lib/supabase/server";
import type { AppNotification } from "@/lib/types";
import { NotificationsClient } from "./notifications-client";

export const metadata = { title: "Notifications" };
export const dynamic = "force-dynamic";

export default async function NotificationsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(150);
  return <NotificationsClient userId={user.id} initialNotifications={(data ?? []) as AppNotification[]} />;
}
