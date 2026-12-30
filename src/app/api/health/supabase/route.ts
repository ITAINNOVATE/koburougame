import { NextResponse } from "next/server";
import { createServerSupabaseClient, getServerSupabaseEnv, isServerSupabaseConfigured } from "@/lib/supabase/server";

const CORE_TABLES = [
  "profiles",
  "categories",
  "questions",
  "question_options",
  "quiz_resources",
  "locations",
  "badges",
  "reports",
] as const;

export async function GET() {
  const { supabaseUrl } = getServerSupabaseEnv();

  if (!isServerSupabaseConfigured()) {
    return NextResponse.json({
      configured: false,
      connected: false,
      schemaReady: false,
      projectUrl: null,
      tables: [],
      message: "Variables NEXT_PUBLIC_SUPABASE_URL / clé publishable non configurées.",
    });
  }

  try {
    const supabase = await createServerSupabaseClient();

    const checks = await Promise.all(
      CORE_TABLES.map(async (table) => {
        const { count, error } = await supabase
          .from(table)
          .select("id", { count: "exact", head: true });

        return {
          table,
          exists: !error,
          rowCount: typeof count === "number" ? count : 0,
          errorCode: error?.code || null,
        };
      })
    );

    const existingCount = checks.filter((c) => c.exists).length;
    const schemaReady = existingCount === CORE_TABLES.length;
    const projectRef = supabaseUrl.replace("https://", "").split(".")[0];

    return NextResponse.json({
      configured: true,
      connected: true,
      schemaReady,
      projectRef,
      projectUrl: supabaseUrl,
      sqlEditorUrl: `https://supabase.com/dashboard/project/${projectRef}/sql/new`,
      tablesReadyCount: existingCount,
      tablesTotalCount: CORE_TABLES.length,
      tables: checks,
    });
  } catch (err: unknown) {
    return NextResponse.json({
      configured: true,
      connected: false,
      schemaReady: false,
      projectUrl: supabaseUrl,
      error: err instanceof Error ? err.message : "Erreur de connexion Supabase",
      tables: [],
    });
  }
}
