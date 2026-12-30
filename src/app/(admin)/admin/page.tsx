"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { StatCard } from "@/components/admin/StatCard";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Users,
  HelpCircle,
  MapPin,
  AlertTriangle,
  ArrowRight,
  Plus,
  ShieldCheck,
  Activity,
  FolderOpen,
  Upload,
  Database,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

interface SupabaseHealth {
  configured: boolean;
  connected: boolean;
  schemaReady: boolean;
  projectRef?: string;
  projectUrl?: string;
  sqlEditorUrl?: string;
  tablesReadyCount?: number;
  tablesTotalCount?: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [dbHealth, setDbHealth] = useState<SupabaseHealth | null>(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const [statsRes, healthRes] = await Promise.all([
          fetch("/api/admin/stats"),
          fetch("/api/health/supabase"),
        ]);
        const [statsData, healthData] = await Promise.all([
          statsRes.json(),
          healthRes.json(),
        ]);
        setStats(statsData);
        setDbHealth(healthData);
      } catch (err) {
        console.error("Erreur stats:", err);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-8">
      {/* EN-TÊTE DU DASHBOARD */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <Badge variant="gold" size="sm">
              Explore Parakou • Back-Office
            </Badge>
            <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Système en direct</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-koburou-green-950 font-display">
            Tableau de Bord Administrateur
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Suivi des joueurs, banque de questions, documents sources et modération culturelle.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <Link href="/admin/resources" className="flex-1 sm:flex-none">
            <Button
              variant="gold"
              size="sm"
              className="font-bold text-xs w-full"
              leftIcon={<Upload className="h-4 w-4" />}
            >
              Ajouter un Document
            </Button>
          </Link>
          <Link href="/admin/questions" className="flex-1 sm:flex-none">
            <Button
              variant="primary"
              size="sm"
              className="font-bold text-xs w-full"
              leftIcon={<Plus className="h-4 w-4" />}
            >
              Nouvelle Question
            </Button>
          </Link>
        </div>
      </div>

      {/* STATUT CONNEXION BASE DE DONNÉES SUPABASE */}
      {dbHealth && (
        <div
          className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
            dbHealth.schemaReady
              ? "bg-emerald-50 border-emerald-200 text-emerald-950"
              : "bg-amber-50 border-amber-300 text-amber-950"
          }`}
        >
          <div className="flex items-start sm:items-center gap-3">
            <div
              className={`p-2.5 rounded-xl flex-shrink-0 ${
                dbHealth.schemaReady
                  ? "bg-emerald-600 text-white"
                  : "bg-amber-500 text-white"
              }`}
            >
              <Database className="h-5 w-5" />
            </div>
            <div className="text-xs">
              <div className="font-bold flex flex-wrap items-center gap-1.5">
                {dbHealth.schemaReady ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Supabase connecté et opérationnel ({dbHealth.projectRef})</span>
                  </>
                ) : (
                  <span>
                    Supabase connecté ({dbHealth.projectRef}) — Tables SQL à initialiser ({dbHealth.tablesReadyCount ?? 0}/{dbHealth.tablesTotalCount ?? 8})
                  </span>
                )}
              </div>
              <p className="text-[11px] opacity-80 mt-0.5">
                {dbHealth.schemaReady
                  ? "Toutes les tables PostgreSQL, politiques RLS et le stockage quiz-resources sont actifs."
                  : "Exécutez le fichier supabase/setup_complete.sql dans votre SQL Editor Supabase pour créer les tables."}
              </p>
            </div>
          </div>

          {!dbHealth.schemaReady && dbHealth.sqlEditorUrl && (
            <a
              href={dbHealth.sqlEditorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0"
            >
              <Button
                variant="gold"
                size="sm"
                className="text-xs font-bold"
                rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
              >
                Ouvrir SQL Editor Supabase
              </Button>
            </a>
          )}
        </div>
      )}

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Joueurs Enregistrés"
          value={stats?.playersCount ?? "184"}
          description="Comptes joueurs vérifiés"
          icon={Users}
          trend="+18% ce mois"
          colorClass="text-emerald-700 bg-emerald-100"
        />

        <StatCard
          title="Banque de Questions"
          value={stats?.questionsCount ?? "17"}
          description="Sur 5 catégories officielles"
          icon={HelpCircle}
          colorClass="text-blue-700 bg-blue-100"
        />

        <StatCard
          title="Documents & Ressources"
          value={stats?.resourcesCount ?? "4"}
          description="PDF, photos, audio et fiches sources"
          icon={FolderOpen}
          trend={`${stats?.validatedResourcesCount ?? 4} validés`}
          colorClass="text-amber-700 bg-amber-100"
        />

        <StatCard
          title="Signalements Joueurs"
          value={stats?.pendingReportsCount ?? "2"}
          description="À traiter en modération"
          icon={AlertTriangle}
          colorClass="text-rose-700 bg-rose-100"
        />
      </div>

      {/* PANNEAUX D'ACTIONS ET DE MODÉRATION RAPIDE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Résumé des Modules */}
        <Card className="lg:col-span-2 border-koburou-green-900/10 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Gestion des Modules Kobourou Game</CardTitle>
            <CardDescription className="text-xs">
              Accès rapide aux outils éditoriaux, documents sources et contenus validés.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <Link
              href="/admin/resources"
              className="p-4 rounded-2xl border border-koburou-gold-300 bg-koburou-gold-50/40 hover:border-koburou-gold-500 transition group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800">
                  <FolderOpen className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-amber-800 group-hover:translate-x-1 transition" />
              </div>
              <h4 className="font-bold text-sm text-koburou-green-950">Documents & Ressources</h4>
              <p className="text-xs text-gray-600 mt-0.5">
                Uploader PDF, guides historiques, photos, audios et fiches sources pour vos quiz.
              </p>
            </Link>

            <Link
              href="/admin/questions"
              className="p-4 rounded-2xl border border-gray-200 hover:border-koburou-green-400 hover:bg-koburou-sand-50 transition group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-koburou-green-800 group-hover:translate-x-1 transition" />
              </div>
              <h4 className="font-bold text-sm text-koburou-green-950">Banque de Questions</h4>
              <p className="text-xs text-gray-500 mt-0.5">
                Créer, éditer, importer en masse (CSV/JSON) et lier aux documents sources.
              </p>
            </Link>

            <Link
              href="/admin/locations"
              className="p-4 rounded-2xl border border-gray-200 hover:border-amber-400 hover:bg-koburou-sand-50 transition group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-2.5 rounded-xl bg-orange-100 text-orange-800">
                  <MapPin className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-orange-800 group-hover:translate-x-1 transition" />
              </div>
              <h4 className="font-bold text-sm text-koburou-green-950">Lieux & Missions GPS</h4>
              <p className="text-xs text-gray-500 mt-0.5">
                Ajouter des coordonnées, clés QR codes et énigmes de terrain.
              </p>
            </Link>

            <Link
              href="/admin/reports"
              className="p-4 rounded-2xl border border-gray-200 hover:border-rose-400 hover:bg-koburou-sand-50 transition group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-2.5 rounded-xl bg-rose-100 text-rose-800">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-rose-800 group-hover:translate-x-1 transition" />
              </div>
              <h4 className="font-bold text-sm text-koburou-green-950">File des Signalements</h4>
              <p className="text-xs text-gray-500 mt-0.5">
                Traiter les retours des joueurs sur les questions et la précision GPS.
              </p>
            </Link>

            <Link
              href="/leaderboard"
              className="sm:col-span-2 p-4 rounded-2xl border border-gray-200 hover:border-blue-400 hover:bg-koburou-sand-50 transition group flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-100 text-blue-800">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-koburou-green-950">Auditer les Classements</h4>
                  <p className="text-xs text-gray-500">
                    Vérifier les scores des quartiers, établissements et meilleurs joueurs.
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-800 group-hover:translate-x-1 transition flex-shrink-0" />
            </Link>
          </CardContent>
        </Card>

        {/* Info Écosystème & Conformité */}
        <Card className="border-koburou-green-900/10 shadow-sm bg-gradient-to-br from-koburou-green-950 to-koburou-green-900 text-white">
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-koburou-gold-400" />
              <CardTitle className="text-base text-white">Charte Explore Parakou</CardTitle>
            </div>
            <CardDescription className="text-xs text-emerald-200">
              Règles administratives et validation culturelle
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3 text-xs text-gray-200 leading-relaxed pt-1">
            <p>
              • <strong>Sources traçables :</strong> Chaque document ajouté dans la bibliothèque peut être rattaché aux questions qu&apos;il justifie.
            </p>
            <p>
              • <strong>Fidélité historique :</strong> Toutes les questions relatives aux rois Akpaki et aux traditions du Borgou sont validées par des contributeurs locaux.
            </p>
            <p>
              • <strong>Zéro photo générique :</strong> Les fiches de monuments doivent impérativement comporter des prises de vue réelles de Parakou.
            </p>
            <p>
              • <strong>Protection des mineurs :</strong> Aucun paiement réel ni mécanisme de hasard financier n&apos;est activé.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
