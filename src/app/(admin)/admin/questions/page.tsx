"use client";

import React, { useState, useEffect } from "react";
import { ServerQuestion, QUIZ_CATEGORIES } from "@/lib/quiz/questions-data";
import { QuestionFormModal } from "@/components/admin/QuestionFormModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Plus, Trash2, Search, Filter, HelpCircle, CheckCircle2 } from "lucide-react";

export default function AdminQuestionsPage() {
  const [questions, setQuestions] = useState<ServerQuestion[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState("");

  const loadQuestions = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/questions");
      const data = await res.json();
      setQuestions(data.questions || []);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer cette question de la banque ?")) return;

    try {
      const res = await fetch(`/api/admin/questions?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setQuestions((prev) => prev.filter((q) => q.id !== id));
        setFeedback("Question supprimée avec succès.");
        setTimeout(() => setFeedback(""), 2500);
      }
    } catch (e) {
      alert("Erreur lors de la suppression.");
    }
  };

  const filtered = questions.filter((q) => {
    const matchCat = selectedCategory === "all" || q.categorySlug === selectedCategory;
    const matchSearch =
      q.questionText.toLowerCase().includes(search.toLowerCase()) ||
      q.explanation.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* EN-TÊTE */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-koburou-green-950 font-display">
            Banque de Questions des Quiz
          </h1>
          <p className="text-xs text-gray-500">
            {questions.length} questions enregistrées dans le patrimoine Explore Parakou.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          onClick={() => setIsModalOpen(true)}
          className="font-bold text-xs"
          leftIcon={<Plus className="h-4 w-4" />}
        >
          Ajouter une Question
        </Button>
      </div>

      {feedback && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{feedback}</span>
        </div>
      )}

      {/* RECHERCHE & FILTRE */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 absolute left-3.5 top-3 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par mot-clé (ex: Akpaki, Wagashi, Gaani, Arzèkè)..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-300 bg-white"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white sm:w-64"
        >
          <option value="all">Toutes les catégories</option>
          {QUIZ_CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* TABLEAU DES QUESTIONS */}
      <Card className="border-koburou-green-900/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-koburou-sand-100 uppercase tracking-wider text-gray-600 font-bold border-b border-gray-200">
              <tr>
                <th className="py-3 px-4">Énoncé</th>
                <th className="py-3 px-4">Catégorie</th>
                <th className="py-3 px-4">Difficulté</th>
                <th className="py-3 px-4 text-center">Points</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((q) => (
                <tr key={q.id} className="hover:bg-koburou-sand-50 transition">
                  <td className="py-3.5 px-4 font-medium text-koburou-green-950 max-w-md">
                    <div>{q.questionText}</div>
                    <div className="text-[11px] text-gray-400 italic line-clamp-1 mt-0.5">
                      {q.explanation}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-gray-700 capitalize">
                      {q.categorySlug.replace("-", " ")}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={
                        q.difficulty === "facile"
                          ? "green"
                          : q.difficulty === "moyen"
                          ? "gold"
                          : "danger"
                      }
                      size="sm"
                    >
                      {q.difficulty}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-center font-bold text-koburou-green-900">
                    +{q.basePoints}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleDelete(q.id)}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition"
                      title="Supprimer la question"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* MODALE D'AJOUT */}
      <QuestionFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          loadQuestions();
          setFeedback("Nouvelle question enregistrée avec succès !");
          setTimeout(() => setFeedback(""), 3000);
        }}
      />
    </div>
  );
}
