import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

export async function DELETE() {
  let supabase: ReturnType<typeof createClient>;
  try { supabase = createClient(); } catch { return NextResponse.json({ message: "Supabase n'est pas configuré." }, { status: 503 }); }
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ message: "Connexion requise." }, { status: 401 });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ message: "La suppression de compte nécessite SUPABASE_SERVICE_ROLE_KEY côté serveur. Ajoute cette variable dans Vercel puis réessaie." }, { status: 503 });

  // Suppression best-effort des fichiers privés de l'utilisateur dans le bucket « documents ».
  try {
    for (const folder of ["imports", "receipts", "invoices", "photos"]) {
      const prefix = `${user.id}/${folder}`;
      const { data: files } = await admin.storage.from("documents").list(prefix, { limit: 1000 });
      const paths = ((files ?? []) as Array<{ name: string }>).map((f) => `${prefix}/${f.name}`);
      if (paths.length) await admin.storage.from("documents").remove(paths);
    }
  } catch { /* les fichiers orphelins ne bloquent pas la suppression du compte */ }

  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) return NextResponse.json({ message: "La suppression du compte a échoué côté serveur. Réessaie." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
