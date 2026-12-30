"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { PodiumCard } from "@/components/leaderboard/PodiumCard";
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable";
import { DistrictLeaderboard } from "@/components/leaderboard/DistrictLeaderboard";
import { SchoolLeaderboard } from "@/components/leaderboard/SchoolLeaderboard";
import { IndividualRank, DistrictRank, SchoolRank } from "@/app/api/leaderboard/route";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatXP } from "@/lib/utils";
import { 
  Trophy, 
  MapPin, 
  School, 
  Users, 
  Sparkles, 
  Calendar, 
  ShieldCheck,
  Flame,
  Layers
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function LeaderboardPage() {
  const { profile } = useAuth();

  const [activeTab, setActiveTab] = useState<"individual" | "district" | "school">("individual");
  const [period, setPeriod] = useState<"all" | "month" | "week" | "day">("all");
  const [isLoading, setIsLoading] = useState(true);

  const [individualData, setIndividualData] = useState<IndividualRank[]>([]);
  const [districtData, setDistrictData] = useState<DistrictRank[]>([]);
  const [schoolData, setSchoolData] = useState<SchoolRank[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchLeaderboard() {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/leaderboard?type=${activeTab}&period=${period}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (controller.signal.aborted) return;

        if (activeTab === "individual") {
          setIndividualData(json.data || []);
        } else if (activeTab === "district") {
          setDistrictData(json.data || []);
        } else if (activeTab === "school") {
          setSchoolData(json.data || []);
        }
      } catch (err: any) {
        if (err?.name !== "AbortError") {
          console.error("Erreur chargement classements:", err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchLeaderboard();
    return () => {
      controller.abort();
    };
  }, [activeTab, period]);

  const topThree = individualData.slice(0, 3);
  const remainingPlayers = individualData.slice(3);

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
      {/* EN-TÊTE PRINCIPAL */}
      <div className="rounded-3xl bg-gradient-to-r from-koburou-green-900 via-koburou-green-800 to-koburou-green-950 text-white p-8 sm:p-10 shadow-xl border border-koburou-green-700/50 relative overflow-hidden">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-koburou-gold-300">
            <Trophy className="h-4 w-4 text-koburou-gold-400" />
            <span>Classements Officiels Kobourou Game</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight">
            Les Grands Champions de Parakou
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
            Consultez les scores individuels certifiés, soutenez les couleurs de votre quartier et portez haut votre université ou collège du Borgou.
          </p>

          {/* Rang du joueur connecté si présent */}
          {profile && (
            <div className="pt-2 flex items-center gap-3">
              <div className="bg-koburou-gold-500/20 border border-koburou-gold-400/40 px-3.5 py-1.5 rounded-xl text-xs text-koburou-gold-300 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span>Votre score : <strong>{formatXP(profile.xp)} XP</strong></span>
                <span>•</span>
                <span>Rang : <strong>#{profile.district ? "Top 5" : "Top 10"}</strong></span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SÉLECTEUR D'ONGLETS & PÉRIODES */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 border-b border-gray-200 pb-4">
        {/* Onglets principaux */}
        <div className="flex items-center gap-1 sm:gap-2 p-1.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab("individual")}
            className={cn(
              "flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
              activeTab === "individual"
                ? "bg-white text-koburou-green-950 shadow-sm"
                : "text-gray-600 hover:text-koburou-green-900"
            )}
          >
            <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
            <span>Joueurs</span>
          </button>

          <button
            onClick={() => setActiveTab("district")}
            className={cn(
              "flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
              activeTab === "district"
                ? "bg-white text-koburou-green-950 shadow-sm"
                : "text-gray-600 hover:text-koburou-green-900"
            )}
          >
            <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-koburou-green-700 flex-shrink-0" />
            <span>Quartiers</span>
          </button>

          <button
            onClick={() => setActiveTab("school")}
            className={cn(
              "flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
              activeTab === "school"
                ? "bg-white text-koburou-green-950 shadow-sm"
                : "text-gray-600 hover:text-koburou-green-900"
            )}
          >
            <School className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-700 flex-shrink-0" />
            <span>Écoles</span>
          </button>
        </div>

        {/* Périodes de classement */}
        <div className="flex items-center gap-1.5 text-xs overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
          {(["all", "month", "week", "day"] as const).map((p) => {
            const labels = {
              all: "Général",
              month: "Ce mois",
              week: "Semaine",
              day: "Aujourd'hui",
            };
            return (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "px-3 py-2 rounded-xl font-bold transition-colors whitespace-nowrap flex-shrink-0",
                  period === p
                    ? "bg-koburou-green-800 text-white shadow-sm"
                    : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
                )}
              >
                {labels[p]}
              </button>
            );
          })}
        </div>
      </div>

      {/* CONTENU DU CLASSEMENT SELON L'ONGLET ACTIF */}
      {isLoading ? (
        <div className="py-20 text-center text-sm font-semibold text-gray-500 animate-pulse">
          Chargement des classements certifiés...
        </div>
      ) : activeTab === "individual" ? (
        <div className="space-y-8">
          {/* PODIUM DES 3 PREMIERS */}
          {topThree.length >= 3 && <PodiumCard topThree={topThree} />}

          {/* TABLEAU DES RANGS SUIVANTS */}
          <div className="space-y-3">
            <h3 className="font-bold text-base text-koburou-green-950 font-display">
              Suite du Tableau d'Honneur
            </h3>
            <LeaderboardTable
              ranks={remainingPlayers}
              currentUserId={profile?.id}
            />
          </div>
        </div>
      ) : activeTab === "district" ? (
        <DistrictLeaderboard districts={districtData} />
      ) : (
        <SchoolLeaderboard schools={schoolData} />
      )}
    </div>
  );
}
