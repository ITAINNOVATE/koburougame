"use client";

import React, { useState, useRef } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { QUIZ_CATEGORIES } from "@/lib/quiz/questions-data";
import { ResourceKind, ResourceStatus } from "@/lib/admin/resources-store";
import { Upload, FileText, Link2, BookOpen, X, AlertCircle, CheckCircle2 } from "lucide-react";

interface ResourceUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} Mo`;
}

export function ResourceUploadModal({
  isOpen,
  onClose,
  onSuccess,
}: ResourceUploadModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<"file" | "link" | "note">("file");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categorySlug, setCategorySlug] = useState(QUIZ_CATEGORIES[0].slug);
  const [authorSource, setAuthorSource] = useState("");
  const [externalUrl, setExternalUrl] = useState("");
  const [tags, setTags] = useState("");
  const [status, setStatus] = useState<ResourceStatus>("validated");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setAuthorSource("");
    setExternalUrl("");
    setTags("");
    setSelectedFile(null);
    setStatus("validated");
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFilePick = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError("Le fichier dépasse la limite autorisée de 10 Mo.");
      return;
    }
    setError("");
    setSelectedFile(file);
    if (!title.trim()) {
      const autoTitle = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ");
      setTitle(autoTitle);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Veuillez renseigner un titre.");
      return;
    }

    if (mode === "file" && !selectedFile) {
      setError("Veuillez sélectionner un document ou média à importer.");
      return;
    }

    if (mode === "link" && !externalUrl.trim()) {
      setError("Veuillez saisir une URL valide.");
      return;
    }

    if (mode === "note" && !description.trim()) {
      setError("Veuillez rédiger le contenu de la fiche documentaire.");
      return;
    }

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("categorySlug", categorySlug);
      formData.append("authorSource", authorSource.trim());
      formData.append("tags", tags);
      formData.append("status", status);

      if (mode === "file" && selectedFile) {
        formData.append("file", selectedFile);
      } else if (mode === "link") {
        formData.append("resourceType", "link" as ResourceKind);
        formData.append("externalUrl", externalUrl.trim());
      } else {
        formData.append("resourceType", "note" as ResourceKind);
      }

      const res = await fetch("/api/admin/resources", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setIsLoading(false);

      if (data.success) {
        resetForm();
        onSuccess();
        onClose();
      } else {
        setError(data.error || "Erreur lors de l'enregistrement.");
      }
    } catch {
      setIsLoading(false);
      setError("Erreur réseau lors de l'envoi.");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Ajouter un Document ou une Ressource"
      description="Enrichissez la base documentaire utilisée pour rédiger et vérifier les questionnaires."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-xl bg-red-50 text-red-700 border border-red-200 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Sélecteur de type d'ajout */}
        <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300">
          <button
            type="button"
            onClick={() => setMode("file")}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl font-bold transition ${
              mode === "file"
                ? "bg-white text-koburou-green-950 shadow-sm"
                : "text-gray-600 hover:text-koburou-green-900"
            }`}
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Fichier</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("link")}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl font-bold transition ${
              mode === "link"
                ? "bg-white text-koburou-green-950 shadow-sm"
                : "text-gray-600 hover:text-koburou-green-900"
            }`}
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>Lien URL</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("note")}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl font-bold transition ${
              mode === "note"
                ? "bg-white text-koburou-green-950 shadow-sm"
                : "text-gray-600 hover:text-koburou-green-900"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Fiche Texte</span>
          </button>
        </div>

        {/* Zone d'upload fichier */}
        {mode === "file" && (
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt,.md,.csv,.json,.xlsx,.jpg,.jpeg,.png,.webp,.mp3,.wav,.ogg,.mp4"
              onChange={(e) => handleFilePick(e.target.files?.[0])}
              className="hidden"
            />
            {!selectedFile ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFilePick(e.dataTransfer.files?.[0]);
                }}
                className={`cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition ${
                  isDragging
                    ? "border-koburou-gold-500 bg-koburou-gold-50"
                    : "border-gray-300 bg-koburou-sand-50 hover:border-koburou-green-500"
                }`}
              >
                <div className="w-11 h-11 rounded-2xl bg-koburou-green-100 text-koburou-green-800 flex items-center justify-center mx-auto mb-2">
                  <Upload className="h-5 w-5" />
                </div>
                <div className="font-bold text-koburou-green-950 text-sm">
                  Cliquez ou glissez un document ici
                </div>
                <p className="text-[11px] text-gray-500 mt-1">
                  PDF, DOCX, TXT, CSV, JSON, Images (JPG/PNG/WEBP), Audio (MP3/WAV) — max 10 Mo
                </p>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-xl bg-emerald-600 text-white flex-shrink-0">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-emerald-950 truncate">{selectedFile.name}</div>
                    <div className="text-[11px] text-emerald-700">
                      {formatFileSize(selectedFile.size)} • Prêt à être importé
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="p-1.5 rounded-lg text-emerald-800 hover:bg-emerald-100"
                  aria-label="Retirer le fichier"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Champ URL si mode lien */}
        {mode === "link" && (
          <div>
            <label className="block font-bold uppercase text-gray-600 mb-1">
              URL de la source officielle *
            </label>
            <input
              type="url"
              required
              value={externalUrl}
              onChange={(e) => setExternalUrl(e.target.value)}
              placeholder="https://exploreparakou.bj/archives/..."
              className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
        )}

        {/* Titre */}
        <div>
          <label className="block font-bold uppercase text-gray-600 mb-1">
            Titre du document / de la ressource *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="ex: Archives de la fête de la Gaani et généalogie des Akpaki"
            className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
          />
        </div>

        {/* Catégorie & Statut */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold uppercase text-gray-600 mb-1">
              Catégorie de Quiz associée
            </label>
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
            <label className="block font-bold uppercase text-gray-600 mb-1">
              Statut éditorial
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ResourceStatus)}
              className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="validated">Validé (utilisable dans les quiz)</option>
              <option value="draft">Brouillon (en cours de relecture)</option>
            </select>
          </div>
        </div>

        {/* Description / Contenu de la fiche */}
        <div>
          <label className="block font-bold uppercase text-gray-600 mb-1">
            {mode === "note" ? "Contenu détaillé de la fiche *" : "Description & points clés pour les questions"}
          </label>
          <textarea
            rows={mode === "note" ? 4 : 2}
            required={mode === "note"}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Résumez les informations historiques, dates, noms ou expressions à exploiter dans les questionnaires..."
            className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
          />
        </div>

        {/* Source & Mots-clés */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold uppercase text-gray-600 mb-1">
              Auteur / Contributeur / Source
            </label>
            <input
              type="text"
              value={authorSource}
              onChange={(e) => setAuthorSource(e.target.value)}
              placeholder="ex: Prof. Bio Chabi – UP Parakou"
              className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>

          <div>
            <label className="block font-bold uppercase text-gray-600 mb-1">
              Mots-clés (séparés par des virgules)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="ex: Akpaki, Borgou, 1930, Gaani"
              className="w-full p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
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
            leftIcon={<CheckCircle2 className="h-4 w-4" />}
          >
            Enregistrer dans la bibliothèque
          </Button>
        </div>
      </form>
    </Modal>
  );
}
