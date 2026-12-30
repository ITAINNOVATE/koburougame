import { NextResponse } from "next/server";
import { getAllAdminQuestions } from "@/lib/admin/admin-store";
import { getResourceById } from "@/lib/admin/resources-store";
import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";
import { withTimeout } from "@/lib/supabase/timeout";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { questionId, selectedOptionId, timeTakenSeconds, isTimeout } = body;

    if (!questionId || (!selectedOptionId && !isTimeout)) {
      return NextResponse.json(
        { error: "Paramètres questionId et selectedOptionId obligatoires." },
        { status: 400 }
      );
    }

    const timedOutWithoutAnswer = Boolean(isTimeout && !selectedOptionId);

    // 1. Validation serveur directe sur Supabase si ID UUID (avec timeout 2,5s)
    if (isServerSupabaseConfigured() && /^[0-9a-f-]{36}$/i.test(questionId)) {
      try {
        const supabase = await createServerSupabaseClient();
        const { data: qRow, error } = await withTimeout(
          supabase
            .from("questions")
            .select(
              "id, explanation, points, time_limit_seconds, source_reference, quiz_resources(title, file_url, external_url), question_options(id, option_text, is_correct)"
            )
            .eq("id", questionId)
            .single(),
          2500
        );

        if (!error && qRow) {
          const opts =
            (qRow.question_options as Array<{
              id: string;
              option_text: string;
              is_correct: boolean;
            }>) || [];
          const correctOption = opts.find((o) => o.is_correct);
          const selectedOption = selectedOptionId
            ? opts.find((o) => o.id === selectedOptionId)
            : undefined;
          const isCorrect = !timedOutWithoutAnswer && Boolean(selectedOption?.is_correct);

          const basePoints = Number(qRow.points || 50);
          const timeLimit = Number(qRow.time_limit_seconds || 20);
          let pointsEarned = 0;
          let speedBonus = 0;

          if (isCorrect) {
            pointsEarned = basePoints;
            if (typeof timeTakenSeconds === "number" && timeTakenSeconds < timeLimit / 2) {
              speedBonus = Math.round(basePoints * 0.25);
              pointsEarned += speedBonus;
            }
          }

          const linkedRes = qRow.quiz_resources as
            | { title?: string; file_url?: string; external_url?: string }
            | null;

          return NextResponse.json({
            isCorrect,
            correctOptionId: correctOption?.id,
            correctOptionText: correctOption?.option_text,
            explanation: qRow.explanation,
            sourceReference: qRow.source_reference || linkedRes?.title,
            resourceUrl: linkedRes?.file_url || linkedRes?.external_url,
            pointsEarned,
            speedBonus,
          });
        }
      } catch {
        // Fallback local si Supabase lent ou indisponible
      }
    }

    // 2. Validation locale
    const question = getAllAdminQuestions().find((q) => q.id === questionId);

    if (!question) {
      return NextResponse.json(
        { error: "Question introuvable dans la base de données." },
        { status: 404 }
      );
    }

    const correctOption = question.options.find((opt) => opt.isCorrect);
    const selectedOption = selectedOptionId
      ? question.options.find((opt) => opt.id === selectedOptionId)
      : undefined;

    const isCorrect = !timedOutWithoutAnswer && Boolean(selectedOption?.isCorrect);

    let pointsEarned = 0;
    let speedBonus = 0;

    if (isCorrect) {
      pointsEarned = question.basePoints;

      if (
        typeof timeTakenSeconds === "number" &&
        timeTakenSeconds < question.timeLimitSeconds / 2
      ) {
        speedBonus = Math.round(question.basePoints * 0.25);
        pointsEarned += speedBonus;
      }
    }

    const linkedResource = question.resourceId ? getResourceById(question.resourceId) : undefined;

    return NextResponse.json({
      isCorrect,
      correctOptionId: correctOption?.id,
      correctOptionText: correctOption?.text,
      explanation: question.explanation,
      sourceReference: question.sourceReference || linkedResource?.title,
      resourceUrl: linkedResource?.fileUrl || linkedResource?.externalUrl,
      pointsEarned,
      speedBonus,
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur lors de la validation." },
      { status: 500 }
    );
  }
}
