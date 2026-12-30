import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

export function getServerSupabaseEnv() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";

  return { supabaseUrl, supabaseKey };
}

export function isServerSupabaseConfigured(): boolean {
  const { supabaseUrl, supabaseKey } = getServerSupabaseEnv();
  return (
    Boolean(supabaseUrl) &&
    Boolean(supabaseKey) &&
    !supabaseUrl.includes("koburou-parakou-demo") &&
    !supabaseUrl.includes("your-project") &&
    !supabaseUrl.includes("placeholder.supabase.co")
  );
}

export async function createServerSupabaseClient() {
  const cookieStore = await cookies();
  const { supabaseUrl, supabaseKey } = getServerSupabaseEnv();
  const safeUrl = supabaseUrl || "https://placeholder.supabase.co";
  const safeKey = supabaseKey || "placeholder-anon-key";

  return createServerClient(safeUrl, safeKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: CookieOptions }>) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options as CookieOptions);
          });
        } catch {
          // Can be ignored if called from Server Component
        }
      },
    },
  });
}
