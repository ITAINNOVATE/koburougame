import { NextResponse } from "next/server";
import {
  getAllAdminQuestions,
  addAdminQuestion,
  updateAdminQuestion,
  deleteAdminQuestion,
} from "@/lib/admin/admin-store";
import { ServerQuestion } from "@/lib/quiz/questions-data";

export async function GET() {
  const questions = getAllAdminQuestions();
  return NextResponse.json({
    questions,
    total: questions.length,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      categorySlug,
      difficulty,
      questionText,
      explanation,
      options,
      points,
      timeLimitSeconds,
      resourceId,
      sourceReference,
      mediaUrl,
    } = body;

    if (!categorySlug || !questionText || !Array.isArray(options) || options.length < 2) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires et au moins 2 options." },
        { status: 400 }
      );
    }

    const hasCorrect = options.some((o: { isCorrect?: boolean }) => !!o.isCorrect);
    if (!hasCorrect) {
      return NextResponse.json(
        { error: "Veuillez désigner au moins une bonne réponse." },
        { status: 400 }
      );
    }

    const now = Date.now();
    const newQuestion: ServerQuestion = {
      id: `q-adm-${now}`,
      categorySlug,
      difficulty: difficulty || "moyen",
      questionText: String(questionText).trim(),
      explanation: String(explanation || "Explication ajoutée par l'administrateur éditorial.").trim(),
      timeLimitSeconds: Number(timeLimitSeconds) || 20,
      basePoints: Number(points) || 50,
      resourceId: resourceId || undefined,
      sourceReference: sourceReference ? String(sourceReference).trim() : undefined,
      mediaUrl: mediaUrl ? String(mediaUrl).trim() : undefined,
      options: options.map((opt: { text: string; isCorrect?: boolean }, idx: number) => ({
        id: `opt-adm-${now}-${idx}`,
        text: String(opt.text).trim(),
        isCorrect: !!opt.isCorrect,
      })),
    };

    addAdminQuestion(newQuestion);

    return NextResponse.json(
      {
        success: true,
        question: newQuestion,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de l'ajout de la question." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const {
      id,
      categorySlug,
      difficulty,
      questionText,
      explanation,
      options,
      points,
      timeLimitSeconds,
      resourceId,
      sourceReference,
      mediaUrl,
    } = body;

    if (!id) {
      return NextResponse.json({ error: "Identifiant de question requis." }, { status: 400 });
    }

    const updated = updateAdminQuestion(id, {
      ...(categorySlug ? { categorySlug } : {}),
      ...(difficulty ? { difficulty } : {}),
      ...(questionText ? { questionText: String(questionText).trim() } : {}),
      ...(explanation !== undefined ? { explanation: String(explanation).trim() } : {}),
      ...(points ? { basePoints: Number(points) } : {}),
      ...(timeLimitSeconds ? { timeLimitSeconds: Number(timeLimitSeconds) } : {}),
      resourceId: resourceId || undefined,
      sourceReference: sourceReference ? String(sourceReference).trim() : undefined,
      mediaUrl: mediaUrl ? String(mediaUrl).trim() : undefined,
      ...(Array.isArray(options) && options.length >= 2
        ? {
            options: options.map((opt: { id?: string; text: string; isCorrect?: boolean }, idx: number) => ({
              id: opt.id || `opt-adm-${Date.now()}-${idx}`,
              text: String(opt.text).trim(),
              isCorrect: !!opt.isCorrect,
            })),
          }
        : {}),
    });

    if (!updated) {
      return NextResponse.json({ error: "Question introuvable." }, { status: 404 });
    }

    return NextResponse.json({ success: true, question: updated });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la modification de la question." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Identifiant id requis." }, { status: 400 });
    }

    deleteAdminQuestion(id);

    return NextResponse.json({ success: true, deletedId: id });
  } catch {
    return NextResponse.json({ error: "Erreur suppression" }, { status: 500 });
  }
}
