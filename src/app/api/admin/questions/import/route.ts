import { NextResponse } from "next/server";
import { addManyAdminQuestions } from "@/lib/admin/admin-store";
import { QUIZ_CATEGORIES, ServerQuestion } from "@/lib/quiz/questions-data";
import { QuestionDifficulty } from "@/types";

const VALID_CATEGORIES = new Set(QUIZ_CATEGORIES.map((c) => c.slug));
const VALID_DIFFICULTIES = new Set<QuestionDifficulty>(["facile", "moyen", "difficile", "expert"]);

// Parse une ligne CSV en gérant les guillemets et les séparateurs ; ou ,
function parseCsvLine(line: string, delimiter: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function resolveCorrectIndex(raw: string): number {
  const clean = raw.trim().toUpperCase();
  if (clean === "A" || clean === "1") return 0;
  if (clean === "B" || clean === "2") return 1;
  if (clean === "C" || clean === "3") return 2;
  if (clean === "D" || clean === "4") return 3;
  return 0;
}

function defaultPointsForDifficulty(diff: QuestionDifficulty): number {
  switch (diff) {
    case "facile":
      return 50;
    case "moyen":
      return 75;
    case "difficile":
      return 100;
    case "expert":
      return 125;
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const defaultCategory = String(formData.get("defaultCategory") || "histoire-royaumes");
    const resourceId = String(formData.get("resourceId") || "").trim() || undefined;

    if (!file || !(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { error: "Veuillez sélectionner un fichier CSV ou JSON à importer." },
        { status: 400 }
      );
    }

    const rawText = (await file.text()).replace(/^\uFEFF/, "").trim();
    const fileName = file.name.toLowerCase();

    const imported: ServerQuestion[] = [];
    const errors: string[] = [];
    const baseTimestamp = Date.now();

    if (fileName.endsWith(".json")) {
      let parsed: unknown;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        return NextResponse.json(
          { error: "Le fichier JSON est invalide (erreur de syntaxe)." },
          { status: 400 }
        );
      }

      const items = Array.isArray(parsed)
        ? parsed
        : (parsed as { questions?: unknown[] })?.questions;

      if (!Array.isArray(items)) {
        return NextResponse.json(
          { error: "Le fichier JSON doit contenir un tableau de questions." },
          { status: 400 }
        );
      }

      items.forEach((rawItem, idx) => {
        const item = rawItem as Record<string, unknown>;
        const qText = String(item.questionText || item.question || "").trim();
        const cat = String(item.categorySlug || item.categorie || defaultCategory).trim();
        const diffRaw = String(item.difficulty || item.difficulte || "moyen").toLowerCase() as QuestionDifficulty;
        const difficulty: QuestionDifficulty = VALID_DIFFICULTIES.has(diffRaw) ? diffRaw : "moyen";
        const explanation = String(item.explanation || item.explication || "Explication validée par Explore Parakou.").trim();
        const sourceReference = item.sourceReference ? String(item.sourceReference).trim() : undefined;

        const rawOptions = Array.isArray(item.options) ? item.options : [];
        if (!qText || rawOptions.length < 2) {
          errors.push(`Entrée #${idx + 1} ignorée : énoncé ou options manquants.`);
          return;
        }

        const normalizedOptions = rawOptions.map((o, optIdx) => {
          const optObj = o as Record<string, unknown>;
          return {
            id: `opt-imp-${baseTimestamp}-${idx}-${optIdx}`,
            text: String(optObj.text || optObj.option || "").trim(),
            isCorrect: !!optObj.isCorrect,
          };
        });

        if (!normalizedOptions.some((o) => o.isCorrect)) {
          normalizedOptions[0].isCorrect = true;
        }

        imported.push({
          id: `q-imp-${baseTimestamp}-${idx}`,
          categorySlug: VALID_CATEGORIES.has(cat) ? cat : defaultCategory,
          difficulty,
          questionText: qText,
          explanation,
          timeLimitSeconds: Number(item.timeLimitSeconds) || 20,
          basePoints: Number(item.basePoints || item.points) || defaultPointsForDifficulty(difficulty),
          resourceId,
          sourceReference,
          options: normalizedOptions,
        });
      });
    } else if (fileName.endsWith(".csv") || fileName.endsWith(".txt")) {
      const lines = rawText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);

      if (lines.length < 2) {
        return NextResponse.json(
          { error: "Le fichier CSV doit contenir une ligne d'en-tête et au moins une question." },
          { status: 400 }
        );
      }

      // Détecter automatiquement le séparateur (; très courant sur Excel français, sinon ,)
      const headerLine = lines[0];
      const delimiter = (headerLine.match(/;/g) || []).length >= (headerLine.match(/,/g) || []).length ? ";" : ",";

      // Colonnes attendues : categorie;difficulte;question;optionA;optionB;optionC;optionD;bonne_reponse;explication;source
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i], delimiter);
        if (cols.length < 8) {
          errors.push(`Ligne ${i + 1} ignorée : nombre de colonnes insuffisant (${cols.length}/8 minimum).`);
          continue;
        }

        const [
          rawCat,
          rawDiff,
          qText,
          optA,
          optB,
          optC,
          optD,
          rawCorrect,
          rawExplanation,
          rawSource,
        ] = cols;

        if (!qText || !optA || !optB) {
          errors.push(`Ligne ${i + 1} ignorée : question ou options A/B vides.`);
          continue;
        }

        const cat = VALID_CATEGORIES.has(rawCat) ? rawCat : defaultCategory;
        const diffClean = rawDiff.toLowerCase() as QuestionDifficulty;
        const difficulty: QuestionDifficulty = VALID_DIFFICULTIES.has(diffClean) ? diffClean : "moyen";
        const correctIdx = resolveCorrectIndex(rawCorrect || "A");

        const optionTexts = [optA, optB, optC, optD].filter(Boolean);
        const options = optionTexts.map((text, optIdx) => ({
          id: `opt-csv-${baseTimestamp}-${i}-${optIdx}`,
          text,
          isCorrect: optIdx === Math.min(correctIdx, optionTexts.length - 1),
        }));

        imported.push({
          id: `q-csv-${baseTimestamp}-${i}`,
          categorySlug: cat,
          difficulty,
          questionText: qText,
          explanation: rawExplanation || "Explication validée par Explore Parakou.",
          timeLimitSeconds: 20,
          basePoints: defaultPointsForDifficulty(difficulty),
          resourceId,
          sourceReference: rawSource || undefined,
          options,
        });
      }
    } else {
      return NextResponse.json(
        { error: "Format non supporté. Utilisez un fichier .csv ou .json." },
        { status: 400 }
      );
    }

    if (imported.length === 0) {
      return NextResponse.json(
        {
          error: "Aucune question valide trouvée dans le fichier.",
          details: errors,
        },
        { status: 400 }
      );
    }

    addManyAdminQuestions(imported);

    return NextResponse.json({
      success: true,
      importedCount: imported.length,
      skippedCount: errors.length,
      errors,
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur lors de l'importation du questionnaire." },
      { status: 500 }
    );
  }
}
