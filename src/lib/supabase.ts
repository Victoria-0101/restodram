import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * NOTE:
 * Next.js can evaluate modules during build/prerender. To avoid hard-crashing
 * builds when env vars aren’t present yet, we create a client with empty values.
 * Calls will fail gracefully at runtime until env vars are set.
 */
export const supabase = createClient(supabaseUrl ?? "", supabaseAnonKey ?? "");

export function assertSupabaseEnv() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing Supabase env. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }
}

