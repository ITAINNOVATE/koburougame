"use client";

import React, { useState, useRef } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { QUIZ_CATEGORIES } from "@/lib/quiz/questions-data";
import { QuizResource } from "@/lib/admin/resources-store";
import {
  FileSpreadsheet,
  Download,
  Upload,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";

interface BulkImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  resources: QuizResource[];
  onSuccess: (importedCount: number) => void;
}

const CSV_TEMPLATE = `\uFEFFcategorie;difficulte;question;optionA;optionB;optionC;optionD;bonne_reponse;explication;source
histoire-royaumes;facile;Quel grand axe routier traverse Parakou du Sud au Nord ?;La RNIE 2;La RNIE 7;L'autoroute côtière;La piste du fleuve;A;La Route Nationale Inter-États 2 (RNIE 2) relie Cotonou au Niger en passant par le cœur de Parakou.;Archives Explore Parakou
gastronomie;moyen;Avec quelle plante coagule-t-on traditionnellement le lait pour fabriquer le Wagashi ?;Le calotropis procera (arbre à soie);Le citron vert pressé;L'écorce de baobab;Les feuilles de manguier;A;La sève végétale du calotropis procera permet de cailler le lait frais de vache selon le savoir-faire peul.;Collectif Femmes Artisanes du Borgou
`;

export function BulkImportModal({
  isOpen,
  onClose,
  resources,
  onSuccess,
}: BulkImportModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [defaultCategory, setDefaultCategory] = useState(QUIZ_CATEGORIES[0].slug);
  const [resourceId, setResourceId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<{
    importedCount: number;
    skippedCount: number;
    errors: string[];
  } | null>(null);

  const handleDownloadTemplate = () => {
    const blob = new Blob([CSV_TEMPLATE], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "modele-questionnaire-koburou.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setReport(null);

    if (!selectedFile) {
      setError("Veuillez sélectionner un fichier .csv ou .json.");
      return;
    }

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("defaultCategory", defaultCategory);
      if (resourceId) formData.append("resourceId", resourceId);

      const res = await fetch("/api/admin/questions/import", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setIsLoading(false);

      if (data.success) {
        setReport({
          importedCount: data.importedCount,
          skippedCount: data.skippedCount || 0,
          errors: data.errors || [],
        });
        setSelectedFile(null);
        if (inputRef.current) inputRef.current.value = "";
        onSuccess(data.importedCount);
      } else {
        setError(data.error || "Impossible d'importer ce fichier.");
      }
    } catch {
      setIsLoading(false);
      setError("Erreur réseau lors de l'importation.");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Importer un Questionnaire (CSV / JSON)"
      description="Ajoutez plusieurs dizaines de questions en une seule fois depuis Excel ou un fichier JSON."
      maxWidth="lg"
    >
      <form onSubmit={handleImport} className="space-y-4 text-xs">
        {/* Modèle téléchargeable */}
        <div className="p-3.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="font-bold text-koburou-green-950">
              Besoin du format Excel / CSV ?
            </div>
            <p className="text-[11px] text-gray-600 mt-0.5">
              Colonnes : <code>categorie;difficulte;question;optionA;optionB;optionC;optionD;bonne_reponse;explication;source</code>
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDownloadTemplate}
            className="text-xs font-bold whitespace-nowrap flex-shrink-0"
            leftIcon={<Download className="h-3.5 w-3.5" />}
          >
            Modèle CSV
          </Button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 text-red-700 border border-red-200 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {report && (
          <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200 space-y-1.5">
            <div className="font-bold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>
                {report.importedCount} question{report.importedCount > 1 ? "s" : ""} importée
                {report.importedCount > 1 ? "s" : ""} avec succès !
              </span>
            </div>
            {report.skippedCount > 0 && (
              <div className="text-[11px] text-amber-800">
                {report.skippedCount} ligne(s) ignorée(s) : {report.errors.slice(0, 3).join(" • ")}
              </div>
            )}
          </div>
        )}

        {/* Options par défaut */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold uppercase text-gray-600 mb-1">
              Catégorie par défaut
            </label>
            <select
              value={defaultCategory}
              onChange={(e) => setDefaultCategory(e.target.value)}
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
            <label className="block font-bold uppercase text-gray-600 mb-1">
              Lier un document source (optionnel)
            </label>
            <select
              value={resourceId}
              onChange={(e) => setResourceId(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="">Aucun document lié</option>
              {resources.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Zone de sélection fichier */}
        <div>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.json,.txt"
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
            className="hidden"
          />

          {!selectedFile ? (
            <div
              onClick={() => inputRef.current?.click()}
              className="cursor-pointer rounded-2xl border-2 border-dashed border-gray-300 bg-white hover:border-koburou-green-500 p-6 text-center transition"
            >
              <FileSpreadsheet className="h-8 w-8 text-koburou-green-700 mx-auto mb-2" />
              <div className="font-bold text-sm text-koburou-green-950">
                Sélectionner votre fichier CSV ou JSON
              </div>
              <p className="text-[11px] text-gray-500 mt-1">
                Compatible Excel français (point-virgule ;) et CSV standard (virgule ,)
              </p>
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileSpreadsheet className="h-5 w-5 text-emerald-700 flex-shrink-0" />
                <span className="font-bold text-emerald-950 truncate">{selectedFile.name}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  if (inputRef.current) inputRef.current.value = "";
                }}
                className="p-1 rounded-lg hover:bg-emerald-100 text-emerald-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <div className="pt-2 flex flex-col-reverse sm:flex-row justify-end gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Fermer
          </Button>
          <Button
            type="submit"
            variant="gold"
            size="sm"
            isLoading={isLoading}
            disabled={!selectedFile}
            className="font-bold"
            leftIcon={<Upload className="h-4 w-4" />}
          >
            Lancer l&apos;importation
          </Button>
        </div>
      </form>
    </Modal>
  );
}
