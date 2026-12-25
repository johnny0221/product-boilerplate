import "server-only";
import { createClient } from "@supabase/supabase-js";

// Bypasses RLS. Callers must authorize the operation and scope queries to the verified user.
export function createAdminClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key?.startsWith("sb_secret_")) {
    throw new Error("Missing SUPABASE_URL or invalid SUPABASE_SECRET_KEY");
  }

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
