import { NextResponse } from "next/server";
import {
  getAllAdminQuestions,
  addAdminQuestion,
  updateAdminQuestion,
  deleteAdminQuestion,
} from "@/lib/admin/admin-store";
import { ServerQuestion } from "@/lib/quiz/questions-data";
import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";
import { QuestionDifficulty } from "@/types";

async function fetchSupabaseQuestions(): Promise<ServerQuestion[] | null> {
  if (!isServerSupabaseConfigured()) return null;
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("questions")
      .select(
        "id, difficulty, question_text, explanation, time_limit_seconds, points, resource_id, source_reference, media_url, categories(slug), question_options(id, option_text, is_correct)"
      )
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error || !Array.isArray(data)) return null;

    return data.map((row: Record<string, unknown>) => {
      const cat = row.categories as { slug?: string } | null;
      const opts = (row.question_options as Array<{ id: string; option_text: string; is_correct: boolean }>) || [];
      return {
        id: String(row.id),
        categorySlug: cat?.slug || "histoire-royaumes",
        difficulty: (row.difficulty as QuestionDifficulty) || "moyen",
        questionText: String(row.question_text || ""),
        explanation: String(row.explanation || ""),
        timeLimitSeconds: Number(row.time_limit_seconds || 20),
        basePoints: Number(row.points || 50),
        resourceId: row.resource_id ? String(row.resource_id) : undefined,
        sourceReference: row.source_reference ? String(row.source_reference) : undefined,
        mediaUrl: row.media_url ? String(row.media_url) : undefined,
        options: opts.map((o) => ({
          id: String(o.id),
          text: String(o.option_text),
          isCorrect: Boolean(o.is_correct),
        })),
      };
    });
  } catch {
    return null;
  }
}

export async function GET() {
  const dbQuestions = await fetchSupabaseQuestions();
  if (dbQuestions && dbQuestions.length > 0) {
    return NextResponse.json({
      questions: dbQuestions,
      total: dbQuestions.length,
      storageSource: "supabase",
    });
  }

  const questions = getAllAdminQuestions();
  return NextResponse.json({
    questions,
    total: questions.length,
    storageSource: "local",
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

    // Tenter l'insertion réelle dans Supabase PostgreSQL
    if (isServerSupabaseConfigured()) {
      try {
        const supabase = await createServerSupabaseClient();
        const { data: catRow } = await supabase
          .from("categories")
          .select("id")
          .eq("slug", categorySlug)
          .single();

        if (catRow?.id) {
          const { data: insertedQ, error: qErr } = await supabase
            .from("questions")
            .insert({
              category_id: catRow.id,
              difficulty: difficulty || "moyen",
              question_text: String(questionText).trim(),
              explanation: String(explanation || "Explication validée par Explore Parakou.").trim(),
              time_limit_seconds: Number(timeLimitSeconds) || 20,
              points: Number(points) || 50,
              resource_id: resourceId && /^[0-9a-f-]{36}$/i.test(resourceId) ? resourceId : null,
              source_reference: sourceReference ? String(sourceReference).trim() : null,
              media_url: mediaUrl ? String(mediaUrl).trim() : null,
              is_active: true,
            })
            .select("id")
            .single();

          if (!qErr && insertedQ?.id) {
            const optionRows = options.map((opt: { text: string; isCorrect?: boolean }) => ({
              question_id: insertedQ.id,
              option_text: String(opt.text).trim(),
              is_correct: !!opt.isCorrect,
            }));

            const { data: insertedOpts } = await supabase
              .from("question_options")
              .insert(optionRows)
              .select("id, option_text, is_correct");

            const created: ServerQuestion = {
              id: insertedQ.id,
              categorySlug,
              difficulty: difficulty || "moyen",
              questionText: String(questionText).trim(),
              explanation: String(explanation || "").trim(),
              timeLimitSeconds: Number(timeLimitSeconds) || 20,
              basePoints: Number(points) || 50,
              resourceId: resourceId || undefined,
              sourceReference: sourceReference ? String(sourceReference).trim() : undefined,
              mediaUrl: mediaUrl ? String(mediaUrl).trim() : undefined,
              options: (insertedOpts || []).map((o) => ({
                id: String(o.id),
                text: String(o.option_text),
                isCorrect: Boolean(o.is_correct),
              })),
            };

            return NextResponse.json(
              { success: true, question: created, storageSource: "supabase" },
              { status: 201 }
            );
          }
        }
      } catch {
        // Fallback local si RLS admin non connecté ou tables non migrées
      }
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
        storageSource: "local",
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

    if (isServerSupabaseConfigured() && /^[0-9a-f-]{36}$/i.test(id)) {
      try {
        const supabase = await createServerSupabaseClient();
        const updates: Record<string, unknown> = {};
        if (difficulty) updates.difficulty = difficulty;
        if (questionText) updates.question_text = String(questionText).trim();
        if (explanation !== undefined) updates.explanation = String(explanation).trim();
        if (points) updates.points = Number(points);
        if (timeLimitSeconds) updates.time_limit_seconds = Number(timeLimitSeconds);
        updates.resource_id = resourceId && /^[0-9a-f-]{36}$/i.test(resourceId) ? resourceId : null;
        updates.source_reference = sourceReference ? String(sourceReference).trim() : null;

        if (categorySlug) {
          const { data: catRow } = await supabase
            .from("categories")
            .select("id")
            .eq("slug", categorySlug)
            .single();
          if (catRow?.id) updates.category_id = catRow.id;
        }

        const { error: updErr } = await supabase.from("questions").update(updates).eq("id", id);
        if (!updErr) {
          if (Array.isArray(options) && options.length >= 2) {
            await supabase.from("question_options").delete().eq("question_id", id);
            await supabase.from("question_options").insert(
              options.map((opt: { text: string; isCorrect?: boolean }) => ({
                question_id: id,
                option_text: String(opt.text).trim(),
                is_correct: !!opt.isCorrect,
              }))
            );
          }
          return NextResponse.json({ success: true, id, storageSource: "supabase" });
        }
      } catch {
        // Fallback local
      }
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

    return NextResponse.json({ success: true, question: updated, storageSource: "local" });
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

    if (isServerSupabaseConfigured() && /^[0-9a-f-]{36}$/i.test(id)) {
      try {
        const supabase = await createServerSupabaseClient();
        const { error } = await supabase.from("questions").delete().eq("id", id);
        if (!error) {
          return NextResponse.json({ success: true, deletedId: id, storageSource: "supabase" });
        }
      } catch {
        // Fallback local
      }
    }

    deleteAdminQuestion(id);

    return NextResponse.json({ success: true, deletedId: id, storageSource: "local" });
  } catch {
    return NextResponse.json({ error: "Erreur suppression" }, { status: 500 });
  }
}
