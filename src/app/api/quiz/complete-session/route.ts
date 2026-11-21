import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { KOBUROU_LEVELS, KoburouLevel } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      userId,
      categorySlug,
      score,
      questionsTotal,
      questionsCorrect,
      durationSeconds,
    } = body;

    const xpEarned = Math.round(Number(score || 0));
    const accuracy = questionsTotal > 0 ? (questionsCorrect / questionsTotal) * 100 : 0;

    const unlockedBadges: string[] = [];
    if (accuracy === 100) {
      unlockedBadges.push("Score Parfait Kobourou");
    }

    try {
      const supabase = await createServerSupabaseClient();
      if (userId && !userId.startsWith("demo-")) {
        // Enregistrer la session dans game_sessions
        await supabase.from("game_sessions").insert({
          user_id: userId,
          game_mode: "quiz",
          score: score,
          xp_earned: xpEarned,
          questions_total: questionsTotal,
          questions_correct: questionsCorrect,
          duration_seconds: durationSeconds,
        });

        // Enregistrer la transaction XP
        await supabase.from("xp_transactions").insert({
          user_id: userId,
          amount: xpEarned,
          source_type: "quiz",
          description: `Quiz réussi : ${categorySlug} (${questionsCorrect}/${questionsTotal} justes)`,
        });
      }
    } catch (dbErr) {
      // Ignorer si en mode local démo sans table active
    }

    return NextResponse.json({
      success: true,
      xpEarned,
      accuracy,
      unlockedBadges,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Erreur enregistrement session." },
      { status: 500 }
    );
  }
}
