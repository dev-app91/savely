import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/** Client service_role — usage strictement serveur (cron, suppression de compte). Jamais importé côté client. */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createSupabaseClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
