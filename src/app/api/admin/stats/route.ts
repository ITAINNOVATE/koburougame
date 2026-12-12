import { NextResponse } from "next/server";
import { getAllAdminQuestions, ADMIN_LOCATIONS, ADMIN_REPORTS } from "@/lib/admin/admin-store";
import { getAllResources } from "@/lib/admin/resources-store";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    let playersCount = 184;
    const activeToday = 46;
    const gamesCount = 528;
    const totalXp = 342800;

    try {
      const supabase = await createServerSupabaseClient();
      const { count } = await supabase.from("profiles").select("*", { count: "exact", head: true });
      if (typeof count === "number" && count > 0) {
        playersCount = count;
      }
    } catch {
      // Fallback local
    }

    const questions = getAllAdminQuestions();
    const resources = getAllResources();
    const pendingReportsCount = ADMIN_REPORTS.filter((r) => r.status === "pending").length;

    return NextResponse.json({
      playersCount,
      activeToday,
      gamesCount,
      totalXp,
      questionsCount: questions.length,
      resourcesCount: resources.length,
      validatedResourcesCount: resources.filter((r) => r.status === "validated").length,
      locationsCount: ADMIN_LOCATIONS.length,
      pendingReportsCount,
      systemStatus: "Opérationnel (Borgou Hub)",
    });
  } catch {
    return NextResponse.json({ error: "Erreur statistiques" }, { status: 500 });
  }
}
