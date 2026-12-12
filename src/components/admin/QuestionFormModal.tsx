"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { QUIZ_CATEGORIES, ServerQuestion } from "@/lib/quiz/questions-data";
import { QuizResource } from "@/lib/admin/resources-store";
import { Plus, Check, FileText } from "lucide-react";

interface QuestionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (isEdit: boolean) => void;
  resources: QuizResource[];
  initialQuestion?: ServerQuestion | null;
  defaultResourceId?: string;
  defaultCategorySlug?: string;
}

export function QuestionFormModal({
  isOpen,
  onClose,
  onSuccess,
  resources,
  initialQuestion = null,
  defaultResourceId = "",
  defaultCategorySlug = "",
}: QuestionFormModalProps) {
  const isEditing = !!initialQuestion;

  const [categorySlug, setCategorySlug] = useState(QUIZ_CATEGORIES[0].slug);
  const [difficulty, setDifficulty] = useState("moyen");
  const [questionText, setQuestionText] = useState("");
  const [explanation, setExplanation] = useState("");
  const [points, setPoints] = useState(75);
  const [timeLimitSeconds, setTimeLimitSeconds] = useState(20);
  const [resourceId, setResourceId] = useState("");
  const [sourceReference, setSourceReference] = useState("");
  const [options, setOptions] = useState([
    { text: "", isCorrect: true },
    { text: "", isCorrect: false },
    { text: "", isCorrect: false },
    { text: "", isCorrect: false },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    if (initialQuestion) {
      setCategorySlug(initialQuestion.categorySlug);
      setDifficulty(initialQuestion.difficulty);
      setQuestionText(initialQuestion.questionText);
      setExplanation(initialQuestion.explanation);
      setPoints(initialQuestion.basePoints);
      setTimeLimitSeconds(initialQuestion.timeLimitSeconds || 20);
      setResourceId(initialQuestion.resourceId || "");
      setSourceReference(initialQuestion.sourceReference || "");
      const mapped = initialQuestion.options.map((o) => ({
        text: o.text,
        isCorrect: o.isCorrect,
      }));
      while (mapped.length < 4) {
        mapped.push({ text: "", isCorrect: false });
      }
      setOptions(mapped.slice(0, 4));
    } else {
      setCategorySlug(defaultCategorySlug || QUIZ_CATEGORIES[0].slug);
      setDifficulty("moyen");
      setQuestionText("");
      setExplanation("");
      setPoints(75);
      setTimeLimitSeconds(20);
      setResourceId(defaultResourceId || "");
      setSourceReference("");
      setOptions([
        { text: "", isCorrect: true },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
      ]);
    }
  }, [isOpen, initialQuestion, defaultResourceId, defaultCategorySlug]);

  const handleDifficultyChange = (newDiff: string) => {
    setDifficulty(newDiff);
    if (!isEditing) {
      const defaults: Record<string, number> = {
        facile: 50,
        moyen: 75,
        difficile: 100,
        expert: 125,
      };
      if (defaults[newDiff]) setPoints(defaults[newDiff]);
    }
  };

  const handleOptionTextChange = (index: number, text: string) => {
    setOptions((prev) =>
      prev.map((opt, i) => (i === index ? { ...opt, text } : opt))
    );
  };

  const handleSetCorrect = (index: number) => {
    setOptions((prev) =>
      prev.map((opt, i) => ({ ...opt, isCorrect: i === index }))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!questionText.trim()) {
      setError("Veuillez saisir l'énoncé de la question.");
      return;
    }

    if (options.some((opt) => !opt.text.trim())) {
      setError("Veuillez renseigner le texte des 4 options.");
      return;
    }

    setIsLoading(true);
    try {
      const payload = {
        ...(isEditing ? { id: initialQuestion?.id } : {}),
        categorySlug,
        difficulty,
        questionText: questionText.trim(),
        explanation: explanation.trim(),
        points,
        timeLimitSeconds,
        resourceId: resourceId || undefined,
        sourceReference: sourceReference.trim() || undefined,
        options,
      };

      const res = await fetch("/api/admin/questions", {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setIsLoading(false);

      if (data.success) {
        onSuccess(isEditing);
        onClose();
      } else {
        setError(data.error || "Erreur enregistrement.");
      }
    } catch {
      setIsLoading(false);
      setError("Erreur réseau.");
    }
  };

  const selectedResource = resources.find((r) => r.id === resourceId);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Modifier la Question" : "Ajouter une Question de Quiz"}
      description="Rédigez l'énoncé, choisissez la bonne réponse et liez un document de référence si disponible."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="sm:col-span-2 lg:col-span-2">
            <label className="block font-bold uppercase text-gray-600 mb-1">Catégorie</label>
            <select
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              {QUIZ_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold uppercase text-gray-600 mb-1">Difficulté</label>
            <select
              value={difficulty}
              onChange={(e) => handleDifficultyChange(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="facile">Facile (50 pts)</option>
              <option value="moyen">Moyen (75 pts)</option>
              <option value="difficile">Difficile (100 pts)</option>
              <option value="expert">Expert (125 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold uppercase text-gray-600 mb-1">Chrono (sec)</label>
            <input
              type="number"
              min={10}
              max={60}
              value={timeLimitSeconds}
              onChange={(e) => setTimeLimitSeconds(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
        </div>

        {/* Liaison avec la bibliothèque de documents utiles */}
        <div className="p-3.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300 space-y-2.5">
          <div className="flex items-center gap-1.5 font-bold text-koburou-green-950">
            <FileText className="h-4 w-4 text-koburou-gold-600" />
            <span>Document utile & Source de référence (Optionnel)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase text-gray-600 mb-1">
                Document issu de la bibliothèque
              </label>
              <select
                value={resourceId}
                onChange={(e) => setResourceId(e.target.value)}
                className="w-full p-2 rounded-xl border border-gray-300 bg-white"
              >
                <option value="">Aucun document lié</option>
                {resources.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-gray-600 mb-1">
                Précision / Page / Contributeur
              </label>
              <input
                type="text"
                value={sourceReference}
                onChange={(e) => setSourceReference(e.target.value)}
                placeholder="ex: Dossier Akpaki p. 4 – Comité Culturel"
                className="w-full p-2 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>

          {selectedResource && (
            <div className="text-[11px] text-koburou-green-800 bg-white px-3 py-1.5 rounded-xl border border-koburou-green-200">
              Lié à : <strong>{selectedResource.title}</strong> ({selectedResource.authorSource || "Explore Parakou"})
            </div>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase text-gray-600 mb-1">
            Énoncé de la Question *
          </label>
          <textarea
            required
            rows={2}
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="ex: Quel célèbre chef de résistance a mené la bataille contre les troupes coloniales dans le Borgou ?"
            className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
          />
        </div>

        {/* Options de réponses */}
        <div className="space-y-2">
          <label className="block font-bold uppercase text-gray-600">
            4 Options de Réponse (Cochez la bonne réponse) :
          </label>
          {options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="radio"
                name="correctOption"
                checked={opt.isCorrect}
                onChange={() => handleSetCorrect(i)}
                className="h-4 w-4 text-koburou-green-700 cursor-pointer flex-shrink-0"
                title="Cocher pour définir comme bonne réponse"
              />
              <span className="font-bold text-gray-500 w-4 flex-shrink-0">
                {String.fromCharCode(65 + i)}.
              </span>
              <input
                type="text"
                required
                value={opt.text}
                onChange={(e) => handleOptionTextChange(i, e.target.value)}
                placeholder={`Option ${String.fromCharCode(65 + i)}`}
                className={`flex-1 min-w-0 p-2 rounded-xl border ${
                  opt.isCorrect ? "border-emerald-500 bg-emerald-50/50" : "border-gray-300 bg-white"
                }`}
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block font-bold uppercase text-gray-600 mb-1">
            Explication Culturelle (affichée après réponse) *
          </label>
          <textarea
            required
            rows={2}
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="Détaillez le contexte historique ou patrimonial de Parakou..."
            className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
          />
        </div>

        <div className="pt-2 flex flex-col-reverse sm:flex-row justify-end gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Annuler
          </Button>
          <Button
            type="submit"
            variant="gold"
            size="sm"
            isLoading={isLoading}
            className="font-bold"
            leftIcon={isEditing ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          >
            {isEditing ? "Enregistrer les modifications" : "Enregistrer la question"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
