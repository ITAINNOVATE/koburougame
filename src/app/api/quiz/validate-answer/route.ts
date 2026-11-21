import { NextResponse } from "next/server";
import { QUESTIONS_DATABASE } from "@/lib/quiz/questions-data";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { questionId, selectedOptionId, timeTakenSeconds } = body;

    if (!questionId || !selectedOptionId) {
      return NextResponse.json(
        { error: "Paramètres questionId et selectedOptionId obligatoires." },
        { status: 400 }
      );
    }

    const question = QUESTIONS_DATABASE.find((q) => q.id === questionId);

    if (!question) {
      return NextResponse.json(
        { error: "Question introuvable dans la base de données." },
        { status: 404 }
      );
    }

    const correctOption = question.options.find((opt) => opt.isCorrect);
    const selectedOption = question.options.find((opt) => opt.id === selectedOptionId);

    const isCorrect = !!selectedOption?.isCorrect;

    let pointsEarned = 0;
    let speedBonus = 0;

    if (isCorrect) {
      pointsEarned = question.basePoints;

      // Bonus de rapidité : si répondu en moins de la moitié du temps imparti
      if (typeof timeTakenSeconds === "number" && timeTakenSeconds < question.timeLimitSeconds / 2) {
        speedBonus = Math.round(question.basePoints * 0.25);
        pointsEarned += speedBonus;
      }
    }

    return NextResponse.json({
      isCorrect,
      correctOptionId: correctOption?.id,
      correctOptionText: correctOption?.text,
      explanation: question.explanation,
      pointsEarned,
      speedBonus,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Erreur serveur lors de la validation." },
      { status: 500 }
    );
  }
}
