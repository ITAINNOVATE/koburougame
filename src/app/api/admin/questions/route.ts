import { NextResponse } from "next/server";
import { ADMIN_QUESTIONS, addAdminQuestion, deleteAdminQuestion } from "@/lib/admin/admin-store";
import { ServerQuestion } from "@/lib/quiz/questions-data";

export async function GET() {
  return NextResponse.json({
    questions: ADMIN_QUESTIONS,
    total: ADMIN_QUESTIONS.length,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { categorySlug, difficulty, questionText, explanation, options, points } = body;

    if (!categorySlug || !questionText || !options || options.length < 2) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires et au moins 2 options." },
        { status: 400 }
      );
    }

    const newQuestion: ServerQuestion = {
      id: `q-adm-${Date.now()}`,
      categorySlug,
      difficulty: difficulty || "moyen",
      questionText,
      explanation: explanation || "Explication ajoutée par l'administrateur éditorial.",
      timeLimitSeconds: 20,
      basePoints: points || 50,
      options: options.map((opt: any, idx: number) => ({
        id: `opt-adm-${Date.now()}-${idx}`,
        text: opt.text,
        isCorrect: !!opt.isCorrect,
      })),
    };

    addAdminQuestion(newQuestion);

    return NextResponse.json({
      success: true,
      question: newQuestion,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Erreur lors de l'ajout de la question." },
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
  } catch (err: any) {
    return NextResponse.json({ error: "Erreur suppression" }, { status: 500 });
  }
}
