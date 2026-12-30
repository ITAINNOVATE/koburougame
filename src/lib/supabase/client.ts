import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;

export function getSupabaseEnv() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";

  return { supabaseUrl, supabaseKey };
}

export function isSupabaseConfigured(): boolean {
  const { supabaseUrl, supabaseKey } = getSupabaseEnv();
  return (
    Boolean(supabaseUrl) &&
    Boolean(supabaseKey) &&
    !supabaseUrl.includes("koburou-parakou-demo") &&
    !supabaseUrl.includes("your-project") &&
    !supabaseUrl.includes("placeholder.supabase.co")
  );
}

export function createClient(): SupabaseClient {
  if (typeof window !== "undefined" && browserClient) {
    return browserClient;
  }

  const { supabaseUrl, supabaseKey } = getSupabaseEnv();
  const safeUrl = supabaseUrl || "https://placeholder.supabase.co";
  const safeKey = supabaseKey || "placeholder-anon-key";

  const client = createBrowserClient(safeUrl, safeKey);

  if (typeof window !== "undefined") {
    browserClient = client;
  }

  return client;
}
