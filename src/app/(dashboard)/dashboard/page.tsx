"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { PlayerCard } from "@/components/dashboard/PlayerCard";
import { DailyQuests } from "@/components/dashboard/DailyQuests";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { 
  Trophy, 
  HelpCircle, 
  MapPin, 
  Camera, 
  Swords, 
  Crown,
  Target, 
  Sparkles, 
  ArrowRight,
  UserCheck
} from "lucide-react";

export default function DashboardPage() {
  const { profile, isAuthenticated, loginAsDemoPlayer } = useAuth();

  if (!isAuthenticated || !profile) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 bg-koburou-pattern">
        <Card className="max-w-md w-full text-center p-8 border-koburou-green-900/15 shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-koburou-green-100 text-koburou-green-800 flex items-center justify-center mx-auto mb-4">
            <Crown className="h-8 w-8 text-koburou-green-800" />
          </div>
          <CardTitle className="text-2xl font-bold font-display text-koburou-green-950">
            Bienvenue sur votre Espace Joueur
          </CardTitle>
          <CardDescription className="pt-2 text-sm text-gray-600">
            Connectez-vous ou créez votre compte pour suivre votre niveau Kobourou, vos quêtes du jour et vos classements.
          </CardDescription>

          <div className="pt-6 space-y-3">
            <Link href="/login" className="block w-full">
              <Button variant="primary" size="lg" className="w-full font-bold">
                Se connecter
              </Button>
            </Link>
            <Link href="/register" className="block w-full">
              <Button variant="outline" size="md" className="w-full">
                Créer un compte (+100 XP)
              </Button>
            </Link>
            <div className="pt-2">
              <button
                onClick={loginAsDemoPlayer}
                className="text-xs font-bold text-koburou-gold-700 hover:text-koburou-gold-800 underline flex items-center justify-center gap-1 mx-auto"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Tester en 1 clic (Joueur Démo Parakou)</span>
              </button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const quickModes = [
    {
      title: "Quiz Kobourou",
      desc: "Histoire & Parakou",
      href: "/quiz",
      icon: HelpCircle,
      color: "bg-emerald-50 text-emerald-700 border-emerald-200",
      btnVariant: "primary" as const,
    },
    {
      title: "Photo Mystère",
      desc: "Photos réelles à deviner",
      href: "/mystery",
      icon: Camera,
      color: "bg-teal-50 text-teal-700 border-teal-200",
      btnVariant: "gold" as const,
    },
    {
      title: "Explore Parakou",
      desc: "Carte & Missions",
      href: "/explore",
      icon: MapPin,
      color: "bg-amber-50 text-amber-700 border-amber-200",
      btnVariant: "outline" as const,
    },
    {
      title: "Arène Duels",
      desc: "Défis en direct",
      href: "/duels",
      icon: Swords,
      color: "bg-rose-50 text-rose-700 border-rose-200",
      btnVariant: "outline" as const,
    },
    {
      title: "Classements",
      desc: "Quartiers & Écoles",
      href: "/leaderboard",
      icon: Trophy,
      color: "bg-yellow-50 text-yellow-700 border-yellow-200",
      btnVariant: "outline" as const,
    },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* CARTE JOUEUR PRINCIPALE */}
      <PlayerCard profile={profile} />

      {/* STATISTIQUES RAPIDES */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-koburou-green-900/10 shadow-sm">
          <div className="flex items-center justify-between text-gray-500 mb-1">
            <span className="text-xs font-semibold">Parties Jouées</span>
            <Target className="h-4 w-4 text-koburou-green-600" />
          </div>
          <div className="text-2xl font-extrabold text-koburou-green-950 font-display">
            {profile.games_played}
          </div>
          <div className="text-[11px] text-gray-500">Modes solo & duels</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-koburou-green-900/10 shadow-sm">
          <div className="flex items-center justify-between text-gray-500 mb-1">
            <span className="text-xs font-semibold">Taux de Victoire</span>
            <Trophy className="h-4 w-4 text-koburou-gold-500" />
          </div>
          <div className="text-2xl font-extrabold text-koburou-green-950 font-display">
            {profile.games_played > 0
              ? `${Math.round((profile.total_victories / profile.games_played) * 100)}%`
              : "0%"}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold">
            {profile.total_victories} victoires homologuées
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-koburou-green-900/10 shadow-sm">
          <div className="flex items-center justify-between text-gray-500 mb-1">
            <span className="text-xs font-semibold">Rang Quartier</span>
            <MapPin className="h-4 w-4 text-amber-600" />
          </div>
          <div className="text-2xl font-extrabold text-koburou-green-950 font-display">
            #3
          </div>
          <div className="text-[11px] text-gray-500">
            Sur {profile.district || "Parakou"}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-koburou-green-900/10 shadow-sm">
          <div className="flex items-center justify-between text-gray-500 mb-1">
            <span className="text-xs font-semibold">Badges Débloqués</span>
            <Sparkles className="h-4 w-4 text-koburou-gold-500" />
          </div>
          <div className="text-2xl font-extrabold text-koburou-green-950 font-display">
            4 / 8
          </div>
          <div className="text-[11px] text-koburou-gold-700 font-semibold">
            50% de la collection
          </div>
        </div>
      </div>

      {/* ACCÈS DIRECT AUX MODES DE JEU */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-koburou-green-950 font-display">
            Lancer un Mode de Jeu
          </h3>
          <span className="text-xs text-gray-500">Expérience certifiée Explore Parakou</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {quickModes.map((mode) => {
            const Icon = mode.icon;
            return (
              <Link key={mode.title} href={mode.href} className="group">
                <div
                  className={`p-3.5 sm:p-4 rounded-2xl border transition-all h-full flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 ${mode.color}`}
                >
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-white/80 w-fit shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="font-bold text-sm text-koburou-green-950">
                      {mode.title}
                    </div>
                    <div className="text-xs text-gray-600">{mode.desc}</div>
                  </div>

                  <div className="pt-3 flex items-center text-xs font-bold text-koburou-green-800 group-hover:text-koburou-gold-700 gap-1">
                    <span>Jouer</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* MISSIONS DU JOUR ET HISTORIQUE RÉCENT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <DailyQuests />
        <RecentActivity />
      </div>
    </div>
  );
}
