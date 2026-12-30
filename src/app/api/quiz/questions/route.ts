import { NextResponse } from "next/server";
import { getAllAdminQuestions } from "@/lib/admin/admin-store";
import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";
import { withTimeout } from "@/lib/supabase/timeout";

interface SafeQuestionItem {
  id: string;
  categorySlug: string;
  difficulty: string;
  questionText: string;
  timeLimitSeconds: number;
  basePoints: number;
  mediaUrl?: string;
  options: Array<{ id: string; text: string }>;
}

// Cache serveur mémoire (60s) pour éviter un aller-retour Supabase à chaque chargement de quiz
const QUESTIONS_CACHE_TTL_MS = 60_000;
let supabaseQuestionsCache: {
  data: SafeQuestionItem[];
  expiresAt: number;
} | null = null;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function withShuffledOptions(items: SafeQuestionItem[]): SafeQuestionItem[] {
  return items.map((q) => ({
    ...q,
    options: shuffleArray(q.options),
  }));
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categorySlug = searchParams.get("categorySlug");
  const bypassCache = searchParams.get("fresh") === "1";

  // 1. Lire depuis Supabase (avec cache mémoire 60s et timeout 2,5s — sans JAMAIS sélectionner `is_correct`)
  if (isServerSupabaseConfigured()) {
    try {
      const now = Date.now();
      let cachedAll =
        !bypassCache && supabaseQuestionsCache && supabaseQuestionsCache.expiresAt > now
          ? supabaseQuestionsCache.data
          : null;

      if (!cachedAll) {
        const supabase = await createServerSupabaseClient();
        const { data, error } = await withTimeout(
          supabase
            .from("questions")
            .select(
              "id, difficulty, question_text, time_limit_seconds, points, media_url, categories!inner(slug), question_options(id, option_text)"
            )
            .eq("is_active", true),
          2500
        );

        if (!error && Array.isArray(data) && data.length > 0) {
          cachedAll = data.map((row: Record<string, unknown>) => {
            const cat = row.categories as { slug?: string } | null;
            const opts = (row.question_options as Array<{ id: string; option_text: string }>) || [];
            return {
              id: String(row.id),
              categorySlug: cat?.slug || "histoire-royaumes",
              difficulty: String(row.difficulty || "moyen"),
              questionText: String(row.question_text || ""),
              timeLimitSeconds: Number(row.time_limit_seconds || 20),
              basePoints: Number(row.points || 50),
              mediaUrl: row.media_url ? String(row.media_url) : undefined,
              options: opts.map((opt) => ({
                id: String(opt.id),
                text: String(opt.option_text),
              })),
            };
          });

          supabaseQuestionsCache = {
            data: cachedAll,
            expiresAt: now + QUESTIONS_CACHE_TTL_MS,
          };
        }
      }

      if (cachedAll && cachedAll.length > 0) {
        const filtered = categorySlug
          ? cachedAll.filter((q) => q.categorySlug === categorySlug)
          : cachedAll;

        if (filtered.length > 0) {
          return NextResponse.json(
            {
              questions: withShuffledOptions(filtered),
              total: filtered.length,
              storageSource: "supabase",
            },
            {
              headers: {
                "Cache-Control": "private, no-store",
              },
            }
          );
        }
      }
    } catch {
      // Fallback local instantané si timeout ou indisponibilité réseau
    }
  }

  // 2. Fallback local (strictement expurgé de `isCorrect`)
  const allQuestions = getAllAdminQuestions();
  const filtered = categorySlug
    ? allQuestions.filter((q) => q.categorySlug === categorySlug)
    : allQuestions;

  const safeQuestions: SafeQuestionItem[] = filtered.map((q) => ({
    id: q.id,
    categorySlug: q.categorySlug,
    difficulty: q.difficulty,
    questionText: q.questionText,
    timeLimitSeconds: q.timeLimitSeconds,
    basePoints: q.basePoints,
    mediaUrl: q.mediaUrl,
    options: shuffleArray(
      q.options.map((opt) => ({
        id: opt.id,
        text: opt.text,
      }))
    ),
  }));

  return NextResponse.json(
    {
      questions: safeQuestions,
      total: safeQuestions.length,
      storageSource: "local",
    },
    {
      headers: {
        "Cache-Control": "private, no-store",
      },
    }
  );
}
