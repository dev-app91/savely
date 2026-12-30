import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  let supabase: ReturnType<typeof createClient>;
  try { supabase = createClient(); } catch { redirect("/login"); }
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Génère (de façon idempotente) les notifications d'échéance pour l'utilisateur connecté.
  try { await supabase.rpc("generate_notifications"); } catch { /* la migration 0003 n'est peut-être pas encore appliquée */ }
  const { count } = await supabase.from("notifications").select("id", { count: "exact", head: true }).eq("is_read", false);

  return (
    <AppShell userEmail={user.email ?? ""} fullName={typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : ""} unreadCount={count ?? 0}>
      {children}
    </AppShell>
  );
}
