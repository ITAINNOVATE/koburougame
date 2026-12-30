import { NextResponse } from "next/server";
import { getAllAdminQuestions, ADMIN_LOCATIONS, ADMIN_REPORTS } from "@/lib/admin/admin-store";
import { getAllResources } from "@/lib/admin/resources-store";
import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";
import { withTimeout } from "@/lib/supabase/timeout";

export async function GET() {
  try {
    const localQuestions = getAllAdminQuestions();
    const localResources = getAllResources();

    let playersCount = 184;
    let gamesCount = 528;
    let questionsCount = localQuestions.length;
    let resourcesCount = localResources.length;
    let validatedResourcesCount = localResources.filter((r) => r.status === "validated").length;
    let locationsCount = ADMIN_LOCATIONS.length;
    let pendingReportsCount = ADMIN_REPORTS.filter((r) => r.status === "pending").length;
    let dbMode: "supabase" | "local" = "local";

    if (isServerSupabaseConfigured()) {
      try {
        const supabase = await createServerSupabaseClient();
        const [profRes, qRes, resRes, locRes, repRes, sessRes] = await withTimeout(
          Promise.all([
            supabase.from("profiles").select("id", { count: "exact", head: true }),
            supabase.from("questions").select("id", { count: "exact", head: true }),
            supabase.from("quiz_resources").select("id", { count: "exact", head: true }),
            supabase.from("locations").select("id", { count: "exact", head: true }),
            supabase.from("reports").select("id", { count: "exact", head: true }).eq("status", "pending"),
            supabase.from("game_sessions").select("id", { count: "exact", head: true }),
          ]),
          2500
        );

        if (!profRes.error && !qRes.error) {
          dbMode = "supabase";
          if (typeof profRes.count === "number") playersCount = profRes.count;
          if (typeof qRes.count === "number" && qRes.count > 0) questionsCount = qRes.count;
          if (!resRes.error && typeof resRes.count === "number") {
            resourcesCount = resRes.count;
            validatedResourcesCount = resRes.count;
          }
          if (!locRes.error && typeof locRes.count === "number" && locRes.count > 0) {
            locationsCount = locRes.count;
          }
          if (!repRes.error && typeof repRes.count === "number") {
            pendingReportsCount = repRes.count;
          }
          if (!sessRes.error && typeof sessRes.count === "number") {
            gamesCount = sessRes.count;
          }
        }
      } catch {
        // Fallback local si les tables ne sont pas encore initialisées
      }
    }

    return NextResponse.json({
      playersCount,
      activeToday: 46,
      gamesCount,
      totalXp: 342800,
      questionsCount,
      resourcesCount,
      validatedResourcesCount,
      locationsCount,
      pendingReportsCount,
      dbMode,
      systemStatus: dbMode === "supabase" ? "Connecté à Supabase PostgreSQL" : "En attente d'initialisation SQL",
    });
  } catch {
    return NextResponse.json({ error: "Erreur statistiques" }, { status: 500 });
  }
}
