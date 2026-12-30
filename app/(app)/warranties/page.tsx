import { createClient } from "@/lib/supabase/server";
import { WarrantiesClient } from "./warranties-client";
import type { Purchase, ReturnDeadline, Warranty } from "@/lib/types";

export const metadata = { title: "Garanties & retours" };
export const dynamic = "force-dynamic";

export default async function WarrantiesPage({ searchParams }: { searchParams: { tab?: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const [w, r, p] = await Promise.all([
    supabase.from("warranties").select("*").order("end_date", { ascending: true, nullsFirst: false }),
    supabase.from("return_deadlines").select("*").order("deadline_date", { ascending: true }),
    supabase.from("purchases").select("*").order("purchase_date", { ascending: false })
  ]);
  return <WarrantiesClient userId={user.id} initialWarranties={(w.data ?? []) as Warranty[]} initialReturns={(r.data ?? []) as ReturnDeadline[]} purchases={(p.data ?? []) as Purchase[]} initialTab={searchParams.tab === "retours" ? "returns" : "warranties"} />;
}
