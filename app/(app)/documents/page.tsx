import { createClient } from "@/lib/supabase/server";
import { DocumentsClient } from "./documents-client";
import type { Profile, Purchase, SavedDocument } from "@/lib/types";

export const metadata = { title: "Documents" };
export const dynamic = "force-dynamic";

export default async function DocumentsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const [docs, purchases, profile] = await Promise.all([
    supabase.from("documents").select("*").order("created_at", { ascending: false }),
    supabase.from("purchases").select("*").order("purchase_date", { ascending: false }),
    supabase.from("profiles").select("currency").eq("id", user.id).maybeSingle()
  ]);
  return <DocumentsClient userId={user.id} initialDocuments={(docs.data ?? []) as SavedDocument[]} purchases={(purchases.data ?? []) as Purchase[]} currency={(profile.data as Pick<Profile, "currency"> | null)?.currency ?? "EUR"} />;
}
