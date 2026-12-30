import { createClient } from "@/lib/supabase/server";
import type { Profile, UserPreferences } from "@/lib/types";
import { SettingsClient } from "./settings-client";

export const metadata = { title: "Paramètres" };
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const [p, pref] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase.from("user_preferences").select("*").eq("user_id", user.id).maybeSingle()
  ]);
  const profile = (p.data as Profile | null) ?? { id: user.id, full_name: (user.user_metadata?.full_name as string | undefined) ?? "", currency: "EUR", created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
  const prefs = (pref.data as UserPreferences | null) ?? { user_id: user.id, push_enabled: false, notify_payments: true, notify_returns: true, notify_warranties: true, notify_documents: true, notify_promotions: false, notify_savings: true, reminder_days: 7 };
  return <SettingsClient userId={user.id} email={user.email ?? ""} initialProfile={profile} initialPrefs={prefs} pushPublicKey={process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? null} />;
}
