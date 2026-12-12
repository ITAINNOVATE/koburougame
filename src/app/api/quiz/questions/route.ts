import { NextResponse } from "next/server";
import { getAllAdminQuestions } from "@/lib/admin/admin-store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categorySlug = searchParams.get("categorySlug");

  const allQuestions = getAllAdminQuestions();
  const filtered = categorySlug
    ? allQuestions.filter((q) => q.categorySlug === categorySlug)
    : allQuestions;

  // Sécurité anti-triche : ne jamais exposer `isCorrect` au client !
  const safeQuestions = filtered.map((q) => ({
    id: q.id,
    categorySlug: q.categorySlug,
    difficulty: q.difficulty,
    questionText: q.questionText,
    timeLimitSeconds: q.timeLimitSeconds,
    basePoints: q.basePoints,
    mediaUrl: q.mediaUrl,
    options: q.options.map((opt) => ({
      id: opt.id,
      text: opt.text,
    })),
  }));

  return NextResponse.json({
    questions: safeQuestions,
    total: safeQuestions.length,
  });
}
