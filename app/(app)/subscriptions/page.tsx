import { createClient } from "@/lib/supabase/server";
import { SubscriptionsClient } from "./subscriptions-client";
import type { Profile, Subscription, SubscriptionPayment } from "@/lib/types";

export const metadata = { title: "Abonnements" };
export const dynamic = "force-dynamic";

export default async function SubscriptionsPage({ searchParams }: { searchParams: { new?: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const [subs, pays, profile] = await Promise.all([
    supabase.from("subscriptions").select("*").order("created_at", { ascending: false }),
    supabase.from("subscription_payments").select("*").order("paid_at", { ascending: false }),
    supabase.from("profiles").select("currency").eq("id", user.id).maybeSingle()
  ]);
  return <SubscriptionsClient userId={user.id} initialSubscriptions={(subs.data ?? []) as Subscription[]} initialPayments={(pays.data ?? []) as SubscriptionPayment[]} currency={(profile.data as Pick<Profile, "currency"> | null)?.currency ?? "EUR"} openNew={searchParams.new === "1"} />;
}
