import { NextResponse } from "next/server";
import { ACTIVE_DUELS, getClientDuelState } from "@/lib/duels/duel-engine";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { duelId, userId, selectedOptionId, timeTakenSeconds } = body;

    const duel = ACTIVE_DUELS.get(duelId);

    if (!duel) {
      return NextResponse.json({ error: "Duel introuvable." }, { status: 404 });
    }

    const currentQuestion = duel.questions[duel.currentQuestionIndex];
    if (!currentQuestion) {
      return NextResponse.json({ error: "Aucune question active." }, { status: 400 });
    }

    const isCreator = duel.creator.id === userId;
    const player = isCreator ? duel.creator : duel.opponent;

    if (!player) {
      return NextResponse.json({ error: "Joueur non membre de ce duel." }, { status: 403 });
    }

    const correctOption = currentQuestion.options.find((o) => o.isCorrect);
    const isCorrect = correctOption?.id === selectedOptionId;

    let pointsEarned = 0;
    if (isCorrect) {
      pointsEarned = currentQuestion.basePoints;
      // Bonus de rapidité
      if (typeof timeTakenSeconds === "number" && timeTakenSeconds < 10) {
        pointsEarned += 25;
      }
      player.score += pointsEarned;
    }

    player.hasAnsweredCurrent = true;

    // Simuler le score de l'adversaire s'il n'a pas encore répondu
    const opponent = isCreator ? duel.opponent : duel.creator;
    if (opponent && !opponent.hasAnsweredCurrent) {
      // Chance de bonne réponse de l'adversaire (70%)
      const opponentCorrect = Math.random() < 0.7;
      if (opponentCorrect) {
        opponent.score += currentQuestion.basePoints;
      }
      opponent.hasAnsweredCurrent = true;
    }

    // Passer à la question suivante ou terminer
    if (duel.currentQuestionIndex + 1 < duel.questions.length) {
      duel.currentQuestionIndex += 1;
      duel.creator.hasAnsweredCurrent = false;
      if (duel.opponent) duel.opponent.hasAnsweredCurrent = false;
    } else {
      // Duel terminé ! Déterminer le vainqueur
      duel.status = "finished";
      const oppScore = duel.opponent ? duel.opponent.score : 0;
      if (duel.creator.score > oppScore) {
        duel.winnerId = duel.creator.id;
      } else if (oppScore > duel.creator.score) {
        duel.winnerId = duel.opponent?.id || null;
      } else {
        duel.winnerId = "draw"; // Égalité
      }
    }

    const updatedState = getClientDuelState(duel, userId);

    return NextResponse.json({
      success: true,
      isCorrect,
      correctOptionId: correctOption?.id,
      pointsEarned,
      explanation: currentQuestion.explanation,
      duel: updatedState,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Erreur enregistrement tour" }, { status: 500 });
  }
}
