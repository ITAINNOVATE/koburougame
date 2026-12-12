"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ServerQuestion, QUIZ_CATEGORIES } from "@/lib/quiz/questions-data";
import { QuizResource } from "@/lib/admin/resources-store";
import { QuestionFormModal } from "@/components/admin/QuestionFormModal";
import { BulkImportModal } from "@/components/admin/BulkImportModal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Plus,
  Trash2,
  Search,
  CheckCircle2,
  Upload,
  Download,
  Pencil,
  FileText,
  FolderOpen,
} from "lucide-react";

function AdminQuestionsContent() {
  const searchParams = useSearchParams();
  const initialResourceParam = searchParams.get("resourceId") || "";
  const initialCategoryParam = searchParams.get("category") || "";

  const [questions, setQuestions] = useState<ServerQuestion[]>([]);
  const [resources, setResources] = useState<QuizResource[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<ServerQuestion | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState("");

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [qRes, rRes] = await Promise.all([
        fetch("/api/admin/questions"),
        fetch("/api/admin/resources"),
      ]);
      const qData = await qRes.json();
      const rData = await rRes.json();
      setQuestions(qData.questions || []);
      setResources(rData.resources || []);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Si on arrive depuis /admin/resources avec ?resourceId=..., ouvrir directement le formulaire lié
  useEffect(() => {
    if (initialResourceParam) {
      setEditingQuestion(null);
      setIsModalOpen(true);
    }
  }, [initialResourceParam]);

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(""), 3200);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer cette question de la banque ?")) return;

    try {
      const res = await fetch(`/api/admin/questions?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setQuestions((prev) => prev.filter((q) => q.id !== id));
        showToast("Question supprimée avec succès.");
      }
    } catch {
      alert("Erreur lors de la suppression.");
    }
  };

  const handleExportCsv = () => {
    const header = "categorie;difficulte;question;optionA;optionB;optionC;optionD;bonne_reponse;explication;source";
    const letters = ["A", "B", "C", "D"];
    const escapeCell = (val: string) => `"${(val || "").replace(/"/g, '""')}"`;

    const rows = filtered.map((q) => {
      const correctIdx = Math.max(
        q.options.findIndex((o) => o.isCorrect),
        0
      );
      return [
        q.categorySlug,
        q.difficulty,
        escapeCell(q.questionText),
        escapeCell(q.options[0]?.text || ""),
        escapeCell(q.options[1]?.text || ""),
        escapeCell(q.options[2]?.text || ""),
        escapeCell(q.options[3]?.text || ""),
        letters[correctIdx] || "A",
        escapeCell(q.explanation),
        escapeCell(q.sourceReference || ""),
      ].join(";");
    });

    const csv = `\uFEFF${header}\n${rows.join("\n")}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `banque-questions-koburou-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filtered = questions.filter((q) => {
    const matchCat = selectedCategory === "all" || q.categorySlug === selectedCategory;
    const term = search.toLowerCase();
    const matchSearch =
      !term ||
      q.questionText.toLowerCase().includes(term) ||
      q.explanation.toLowerCase().includes(term) ||
      (q.sourceReference || "").toLowerCase().includes(term);
    return matchCat && matchSearch;
  });

  const getResourceTitle = (resourceId?: string) => {
    if (!resourceId) return null;
    return resources.find((r) => r.id === resourceId)?.title || null;
  };

  return (
    <div className="space-y-6">
      {/* EN-TÊTE */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-koburou-green-950 font-display">
            Banque de Questions des Quiz
          </h1>
          <p className="text-xs text-gray-500">
            {questions.length} questions enregistrées • Synchronisées directement avec le jeu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <Button
            variant="gold"
            size="sm"
            onClick={() => {
              setEditingQuestion(null);
              setIsModalOpen(true);
            }}
            className="font-bold text-xs flex-1 sm:flex-none"
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Ajouter
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsImportOpen(true)}
            className="font-bold text-xs flex-1 sm:flex-none"
            leftIcon={<Upload className="h-4 w-4" />}
          >
            Importer CSV / JSON
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            className="font-bold text-xs"
            leftIcon={<Download className="h-4 w-4" />}
          >
            Exporter
          </Button>

          <Link href="/admin/resources">
            <Button
              variant="secondary"
              size="sm"
              className="font-bold text-xs"
              leftIcon={<FolderOpen className="h-4 w-4" />}
            >
              Documents ({resources.length})
            </Button>
          </Link>
        </div>
      </div>

      {feedback && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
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
                <th className="py-3 px-4">Énoncé & Source</th>
                <th className="py-3 px-4">Catégorie</th>
                <th className="py-3 px-4">Difficulté</th>
                <th className="py-3 px-4 text-center">Points</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-gray-500">
                    Chargement des questions...
                  </td>
                </tr>
              ) : (
                filtered.map((q) => {
                  const resTitle = getResourceTitle(q.resourceId);
                  return (
                    <tr key={q.id} className="hover:bg-koburou-sand-50 transition">
                      <td className="py-3.5 px-4 font-medium text-koburou-green-950 max-w-md">
                        <div>{q.questionText}</div>
                        <div className="text-[11px] text-gray-400 italic line-clamp-1 mt-0.5">
                          {q.explanation}
                        </div>
                        {(resTitle || q.sourceReference) && (
                          <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200">
                            <FileText className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate max-w-[240px]">
                              {resTitle || q.sourceReference}
                            </span>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-gray-700 capitalize whitespace-nowrap">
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
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingQuestion(q);
                              setIsModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-koburou-green-700 hover:bg-koburou-green-50 transition"
                            title="Modifier la question"
                            aria-label="Modifier la question"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(q.id)}
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition"
                            title="Supprimer la question"
                            aria-label="Supprimer la question"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* MODALE D'AJOUT / MODIFICATION */}
      <QuestionFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingQuestion(null);
        }}
        resources={resources}
        initialQuestion={editingQuestion}
        defaultResourceId={initialResourceParam}
        defaultCategorySlug={initialCategoryParam}
        onSuccess={(wasEdit) => {
          loadData();
          showToast(
            wasEdit
              ? "Question modifiée et synchronisée avec le jeu !"
              : "Nouvelle question ajoutée et disponible dans les quiz !"
          );
        }}
      />

      {/* MODALE D'IMPORT EN MASSE CSV / JSON */}
      <BulkImportModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        resources={resources}
        onSuccess={(count) => {
          loadData();
          showToast(`${count} question(s) importée(s) avec succès !`);
        }}
      />
    </div>
  );
}

export default function AdminQuestionsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-gray-500">
          Chargement de la banque de questions...
        </div>
      }
    >
      <AdminQuestionsContent />
    </Suspense>
  );
}
