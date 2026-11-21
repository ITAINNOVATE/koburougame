"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { QUIZ_CATEGORIES } from "@/lib/quiz/questions-data";
import { Plus, Check, Trash2 } from "lucide-react";

interface QuestionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function QuestionFormModal({
  isOpen,
  onClose,
  onSuccess,
}: QuestionFormModalProps) {
  const [categorySlug, setCategorySlug] = useState(QUIZ_CATEGORIES[0].slug);
  const [difficulty, setDifficulty] = useState("moyen");
  const [questionText, setQuestionText] = useState("");
  const [explanation, setExplanation] = useState("");
  const [points, setPoints] = useState(75);
  const [options, setOptions] = useState([
    { text: "", isCorrect: true },
    { text: "", isCorrect: false },
    { text: "", isCorrect: false },
    { text: "", isCorrect: false },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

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
      setError("Veuillez renseigner le texte de toutes les options.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categorySlug,
          difficulty,
          questionText: questionText.trim(),
          explanation: explanation.trim(),
          points,
          options,
        }),
      });

      const data = await res.json();
      setIsLoading(false);

      if (data.success) {
        onSuccess();
        onClose();
        // Reset form
        setQuestionText("");
        setExplanation("");
      } else {
        setError(data.error || "Erreur enregistrement.");
      }
    } catch (err) {
      setIsLoading(false);
      setError("Erreur réseau.");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Ajouter une Question de Quiz" maxWidth="lg">
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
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
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="facile">Facile (50 pts)</option>
              <option value="moyen">Moyen (75 pts)</option>
              <option value="difficile">Difficile (100 pts)</option>
              <option value="expert">Expert (125 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold uppercase text-gray-600 mb-1">Points attribués</label>
            <input
              type="number"
              value={points}
              onChange={(e) => setPoints(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-gray-300"
            />
          </div>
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
            className="w-full p-2.5 rounded-xl border border-gray-300"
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
                className="h-4 w-4 text-koburou-green-700 cursor-pointer"
                title="Cocher pour définir comme bonne réponse"
              />
              <span className="font-bold text-gray-500 w-4">{String.fromCharCode(65 + i)}.</span>
              <input
                type="text"
                required
                value={opt.text}
                onChange={(e) => handleOptionTextChange(i, e.target.value)}
                placeholder={`Option ${String.fromCharCode(65 + i)}`}
                className={`flex-1 p-2 rounded-xl border ${
                  opt.isCorrect ? "border-emerald-500 bg-emerald-50/50" : "border-gray-300"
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
            className="w-full p-2.5 rounded-xl border border-gray-300"
          />
        </div>

        <div className="pt-2 flex justify-end gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Annuler
          </Button>
          <Button
            type="submit"
            variant="gold"
            size="sm"
            isLoading={isLoading}
            className="font-bold"
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Enregistrer la question
          </Button>
        </div>
      </form>
    </Modal>
  );
}
