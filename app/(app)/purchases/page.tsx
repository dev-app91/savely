import { createClient } from "@/lib/supabase/server";
import { PurchasesClient } from "./purchases-client";
import type { Profile, Purchase, SavedDocument } from "@/lib/types";

export const metadata = { title: "Achats" };
export const dynamic = "force-dynamic";

export default async function PurchasesPage({ searchParams }: { searchParams: { new?: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const [purchases, docs, profile] = await Promise.all([
    supabase.from("purchases").select("*").order("purchase_date", { ascending: false }).order("created_at", { ascending: false }),
    supabase.from("documents").select("*").order("created_at", { ascending: false }),
    supabase.from("profiles").select("currency").eq("id", user.id).maybeSingle()
  ]);
  return <PurchasesClient userId={user.id} initialPurchases={(purchases.data ?? []) as Purchase[]} initialDocuments={(docs.data ?? []) as SavedDocument[]} currency={(profile.data as Pick<Profile, "currency"> | null)?.currency ?? "EUR"} openNew={searchParams.new === "1"} />;
}
