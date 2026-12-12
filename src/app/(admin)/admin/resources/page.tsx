"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { QUIZ_CATEGORIES } from "@/lib/quiz/questions-data";
import { QuizResource, ResourceKind } from "@/lib/admin/resources-store";
import { ResourceUploadModal } from "@/components/admin/ResourceUploadModal";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  FolderOpen,
  Upload,
  FileText,
  Image as ImageIcon,
  Music,
  Video,
  Link2,
  BookOpen,
  Search,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Clock,
  PlusCircle,
  Download,
} from "lucide-react";

function formatBytes(bytes?: number): string {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} Mo`;
}

const TYPE_META: Record<
  ResourceKind,
  { label: string; icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  document: { label: "Document", icon: FileText, color: "bg-blue-100 text-blue-800" },
  image: { label: "Image", icon: ImageIcon, color: "bg-emerald-100 text-emerald-800" },
  audio: { label: "Audio", icon: Music, color: "bg-purple-100 text-purple-800" },
  video: { label: "Vidéo", icon: Video, color: "bg-rose-100 text-rose-800" },
  link: { label: "Lien externe", icon: Link2, color: "bg-amber-100 text-amber-800" },
  note: { label: "Fiche culturelle", icon: BookOpen, color: "bg-teal-100 text-teal-800" },
};

export default function AdminResourcesPage() {
  const [resources, setResources] = useState<QuizResource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [feedback, setFeedback] = useState("");

  const loadResources = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/resources");
      const data = await res.json();
      setResources(data.resources || []);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadResources();
  }, []);

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(""), 3200);
  };

  const handleToggleStatus = async (resource: QuizResource) => {
    const nextStatus = resource.status === "validated" ? "draft" : "validated";
    try {
      const res = await fetch("/api/admin/resources", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: resource.id, status: nextStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setResources((prev) =>
          prev.map((r) => (r.id === resource.id ? data.resource : r))
        );
        showToast(
          nextStatus === "validated"
            ? "Document marqué comme validé."
            : "Document replacé en brouillon."
        );
      }
    } catch {
      alert("Erreur lors de la mise à jour du statut.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer définitivement ce document de la bibliothèque ?")) return;
    try {
      const res = await fetch(`/api/admin/resources?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setResources((prev) => prev.filter((r) => r.id !== id));
        showToast("Document supprimé de la bibliothèque.");
      }
    } catch {
      alert("Erreur lors de la suppression.");
    }
  };

  const filtered = resources.filter((r) => {
    const matchCat = selectedCategory === "all" || r.categorySlug === selectedCategory;
    const matchType = selectedType === "all" || r.resourceType === selectedType;
    const matchStatus = selectedStatus === "all" || r.status === selectedStatus;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      (r.authorSource || "").toLowerCase().includes(q) ||
      r.tags.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchType && matchStatus && matchSearch;
  });

  const getCategoryLabel = (slug: string) =>
    QUIZ_CATEGORIES.find((c) => c.slug === slug)?.name || slug;

  return (
    <div className="space-y-6">
      {/* EN-TÊTE */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="gold" size="sm">
              Base Documentaire Quiz
            </Badge>
            <span className="text-xs text-gray-500 font-semibold">
              {resources.length} ressource{resources.length > 1 ? "s" : ""}
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-koburou-green-950 font-display">
            Documents Utiles & Ressources
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Centralisez PDF, archives historiques, photos, audios et fiches sources pour créer et justifier vos questionnaires.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <Button
            variant="gold"
            size="sm"
            onClick={() => setIsUploadOpen(true)}
            className="font-bold text-xs flex-1 sm:flex-none"
            leftIcon={<Upload className="h-4 w-4" />}
          >
            Ajouter un Document
          </Button>
          <Link href="/admin/questions" className="flex-1 sm:flex-none">
            <Button
              variant="outline"
              size="sm"
              className="font-bold text-xs w-full"
              leftIcon={<PlusCircle className="h-4 w-4" />}
            >
              Banque de Questions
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

      {/* BARRE DE RECHERCHE & FILTRES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative lg:col-span-1">
          <Search className="h-4 w-4 absolute left-3.5 top-3 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un document, tag, auteur..."
            className="w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
        >
          <option value="all">Toutes les catégories</option>
          {QUIZ_CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
        >
          <option value="all">Tous les types</option>
          <option value="document">Documents (PDF, DOCX, CSV...)</option>
          <option value="image">Images & Photos</option>
          <option value="audio">Audio (Prononciations)</option>
          <option value="video">Vidéos</option>
          <option value="link">Liens externes</option>
          <option value="note">Fiches culturelles</option>
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
        >
          <option value="all">Tous les statuts</option>
          <option value="validated">Validés uniquement</option>
          <option value="draft">Brouillons uniquement</option>
        </select>
      </div>

      {/* GRILLE DES DOCUMENTS */}
      {isLoading ? (
        <div className="py-16 text-center text-sm text-gray-500 animate-pulse">
          Chargement de la bibliothèque documentaire...
        </div>
      ) : filtered.length === 0 ? (
        <Card className="p-10 text-center border-dashed border-2 border-gray-200">
          <FolderOpen className="h-10 w-10 text-gray-400 mx-auto mb-3" />
          <h3 className="font-bold text-koburou-green-950 text-base">
            Aucun document trouvé
          </h3>
          <p className="text-xs text-gray-500 mt-1 mb-4">
            Ajoutez vos premiers PDF, guides historiques, images de Parakou ou notes culturelles pour alimenter les quiz.
          </p>
          <Button
            variant="gold"
            size="sm"
            onClick={() => setIsUploadOpen(true)}
            leftIcon={<Upload className="h-4 w-4" />}
          >
            Importer un document
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((res) => {
            const meta = TYPE_META[res.resourceType] || TYPE_META.document;
            const Icon = meta.icon;
            const targetHref = res.fileUrl || res.externalUrl;

            return (
              <Card
                key={res.id}
                className="border-koburou-green-900/10 shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden"
              >
                <CardContent className="p-5 space-y-3">
                  {/* En-tête carte */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`p-2.5 rounded-xl flex-shrink-0 ${meta.color}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                            {meta.label}
                          </span>
                          <span className="text-gray-300">•</span>
                          <span className="text-[11px] font-semibold text-koburou-green-800 truncate">
                            {getCategoryLabel(res.categorySlug)}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-koburou-green-950 leading-snug mt-0.5">
                          {res.title}
                        </h3>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleStatus(res)}
                      title="Cliquer pour changer le statut"
                      className="flex-shrink-0"
                    >
                      <Badge
                        variant={res.status === "validated" ? "green" : "gold"}
                        size="sm"
                        className="cursor-pointer"
                      >
                        {res.status === "validated" ? (
                          <span className="flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            <span>Validé</span>
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>Brouillon</span>
                          </span>
                        )}
                      </Badge>
                    </button>
                  </div>

                  {/* Aperçu image ou audio si applicable */}
                  {res.resourceType === "image" && res.fileUrl && (
                    <div className="relative h-40 w-full rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={res.fileUrl}
                        alt={res.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {res.resourceType === "audio" && res.fileUrl && (
                    <audio controls src={res.fileUrl} className="w-full h-9" />
                  )}

                  {/* Description */}
                  {res.description && (
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                      {res.description}
                    </p>
                  )}

                  {/* Métadonnées fichier / source */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-500">
                    {res.authorSource && (
                      <span>
                        Source : <strong className="text-gray-700">{res.authorSource}</strong>
                      </span>
                    )}
                    {res.fileName && (
                      <span className="font-mono text-[10px] bg-koburou-sand-100 px-2 py-0.5 rounded-md truncate max-w-[200px]">
                        {res.fileName} {res.fileSizeBytes ? `(${formatBytes(res.fileSizeBytes)})` : ""}
                      </span>
                    )}
                  </div>

                  {/* Tags */}
                  {res.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {res.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-koburou-sand-100 text-koburou-green-900 border border-koburou-sand-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {targetHref && (
                        <a
                          href={targetHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          download={res.fileUrl ? res.fileName : undefined}
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-xs h-8"
                            leftIcon={
                              res.fileUrl ? (
                                <Download className="h-3.5 w-3.5" />
                              ) : (
                                <ExternalLink className="h-3.5 w-3.5" />
                              )
                            }
                          >
                            {res.fileUrl ? "Ouvrir / Télécharger" : "Ouvrir le lien"}
                          </Button>
                        </a>
                      )}

                      <Link href={`/admin/questions?resourceId=${encodeURIComponent(res.id)}&category=${encodeURIComponent(res.categorySlug)}`}>
                        <Button
                          variant="secondary"
                          size="sm"
                          className="text-xs h-8 font-bold"
                          leftIcon={<PlusCircle className="h-3.5 w-3.5" />}
                        >
                          Créer une question
                        </Button>
                      </Link>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDelete(res.id)}
                      className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition"
                      title="Supprimer ce document"
                      aria-label="Supprimer ce document"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* MODALE D'UPLOAD */}
      <ResourceUploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onSuccess={() => {
          loadResources();
          showToast("Nouveau document ajouté à la bibliothèque avec succès !");
        }}
      />
    </div>
  );
}
