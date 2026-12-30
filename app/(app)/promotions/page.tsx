import { createClient } from "@/lib/supabase/server";
import { buildSavingsSuggestions } from "@/lib/savings";
import type { Profile, Promotion, Subscription } from "@/lib/types";
import { PromotionsClient } from "./promotions-client";

export const metadata = { title: "Promotions & économies" };
export const dynamic = "force-dynamic";

export default async function PromotionsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const [promos, subs, profile] = await Promise.all([
    supabase.from("promotions").select("*").order("created_at", { ascending: true }),
    supabase.from("subscriptions").select("*"),
    supabase.from("profiles").select("currency").eq("id", user.id).maybeSingle()
  ]);
  const currency = (profile.data as Pick<Profile, "currency"> | null)?.currency ?? "EUR";
  const suggestions = buildSavingsSuggestions({ subscriptions: (subs.data ?? []) as Subscription[], currency });
  return <PromotionsClient promotions={(promos.data ?? []) as Promotion[]} rulesSuggestions={suggestions} currency={currency} />;
}
