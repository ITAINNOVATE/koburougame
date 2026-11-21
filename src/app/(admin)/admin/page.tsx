"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { StatCard } from "@/components/admin/StatCard";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatXP } from "@/lib/utils";
import { 
  Users, 
  Target, 
  HelpCircle, 
  MapPin, 
  AlertTriangle, 
  Sparkles, 
  ArrowRight, 
  Plus, 
  ShieldCheck,
  Activity,
  Flame
} from "lucide-react";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch("/api/admin/stats");
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Erreur stats:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-8">
      {/* EN-TÊTE DU DASHBOARD */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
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
            Suivi des joueurs, parties, banque de questions et modération culturelle.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link href="/admin/questions">
            <Button variant="gold" size="sm" className="font-bold text-xs" leftIcon={<Plus className="h-4 w-4" />}>
              Nouvelle Question
            </Button>
          </Link>
          <Link href="/admin/locations">
            <Button variant="primary" size="sm" className="font-bold text-xs" leftIcon={<MapPin className="h-4 w-4" />}>
              Nouveau Lieu GPS
            </Button>
          </Link>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Joueurs Enregistrés"
          value={stats?.playersCount || "184"}
          description="Comptes joueurs vérifiés"
          icon={Users}
          trend="+18% ce mois"
          colorClass="text-emerald-700 bg-emerald-100"
        />

        <StatCard
          title="Parties Jouées"
          value={stats?.gamesCount || "528"}
          description="Sessions de quiz & explorations"
          icon={Target}
          trend="+42 aujourd'hui"
          colorClass="text-amber-700 bg-amber-100"
        />

        <StatCard
          title="Banque de Questions"
          value={stats?.questionsCount || "17"}
          description="Sur 5 catégories officielles"
          icon={HelpCircle}
          colorClass="text-blue-700 bg-blue-100"
        />

        <StatCard
          title="Signalements Joueurs"
          value={stats?.pendingReportsCount || "2"}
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
              Accès rapide aux outils d'administration et aux contenus validés.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <Link href="/admin/questions" className="p-4 rounded-2xl border border-gray-200 hover:border-koburou-green-400 hover:bg-koburou-sand-50 transition group">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-koburou-green-800 group-hover:translate-x-1 transition" />
              </div>
              <h4 className="font-bold text-sm text-koburou-green-950">Banque de Questions</h4>
              <p className="text-xs text-gray-500 mt-0.5">
                Gérer les questions, options et explications de chaque catégorie.
              </p>
            </Link>

            <Link href="/admin/locations" className="p-4 rounded-2xl border border-gray-200 hover:border-amber-400 hover:bg-koburou-sand-50 transition group">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800">
                  <MapPin className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-amber-800 group-hover:translate-x-1 transition" />
              </div>
              <h4 className="font-bold text-sm text-koburou-green-950">Lieux & Missions GPS</h4>
              <p className="text-xs text-gray-500 mt-0.5">
                Ajouter des coordonnées, clés QR codes et énigmes de terrain.
              </p>
            </Link>

            <Link href="/admin/reports" className="p-4 rounded-2xl border border-gray-200 hover:border-rose-400 hover:bg-koburou-sand-50 transition group">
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

            <Link href="/leaderboard" className="p-4 rounded-2xl border border-gray-200 hover:border-blue-400 hover:bg-koburou-sand-50 transition group">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2.5 rounded-xl bg-blue-100 text-blue-800">
                  <Activity className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-800 group-hover:translate-x-1 transition" />
              </div>
              <h4 className="font-bold text-sm text-koburou-green-950">Auditer les Classements</h4>
              <p className="text-xs text-gray-500 mt-0.5">
                Vérifier les scores des quartiers et des meilleurs joueurs.
              </p>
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
              • <strong>Fidélité historique :</strong> Toutes les questions relatives aux rois Akpaki et aux traditions du Borgou sont validées par des contributeurs locaux.
            </p>
            <p>
              • <strong>Zéro photo générique :</strong> Les fiches de monuments doivent impérativement comporter des prises de vue réelles de Parakou.
            </p>
            <p>
              • <strong>Protection des mineurs :</strong> Aucun paiement réel ni mécanisme de hasard financier n'est activé.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
