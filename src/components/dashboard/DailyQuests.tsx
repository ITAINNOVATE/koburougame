"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { Sparkles, CheckCircle2, Circle, ArrowRight, Gift } from "lucide-react";
import confetti from "canvas-confetti";

interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  current: number;
  total: number;
  href: string;
  isClaimed: boolean;
}

export function DailyQuests() {
  const { profile, updateProfile } = useAuth();

  const [quests, setQuests] = useState<Quest[]>([
    {
      id: "quest-1",
      title: "Maître des Rois de Parakou",
      description: "Répondre à 3 questions sur la dynastie des Akpaki",
      xpReward: 75,
      current: 3,
      total: 3,
      href: "/quiz",
      isClaimed: false,
    },
    {
      id: "quest-2",
      title: "Exploration du Marché Arzèkè",
      description: "Consulter la fiche culturelle et localiser le carrefour",
      xpReward: 50,
      current: 1,
      total: 1,
      href: "/explore",
      isClaimed: false,
    },
    {
      id: "quest-3",
      title: "Fierté du Borgou en Duel",
      description: "Défier un ami ou un joueur de Parakou en duel",
      xpReward: 100,
      current: 0,
      total: 1,
      href: "/duels",
      isClaimed: false,
    },
  ]);

  const [claimingId, setClaimingId] = useState<string | null>(null);

  const handleClaim = async (quest: Quest) => {
    if (quest.isClaimed || quest.current < quest.total || !profile) return;

    setClaimingId(quest.id);

    try {
      // Déclencher confettis joyeux
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
      } catch (e) {}

      // Mettre à jour le profil avec l'XP gagné
      await updateProfile({
        xp: profile.xp + quest.xpReward,
      });

      // Marquer la quête comme réclamée
      setQuests((prev) =>
        prev.map((q) => (q.id === quest.id ? { ...q, isClaimed: true } : q))
      );
    } finally {
      setClaimingId(null);
    }
  };

  return (
    <Card className="border-koburou-green-900/10 shadow-md">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg">Missions Quotidiennes</CardTitle>
            <Badge variant="gold" size="sm" className="gap-1">
              <Sparkles className="h-3 w-3" />
              <span>Reset 00h00</span>
            </Badge>
          </div>
          <CardDescription className="text-xs">
            Accomplissez ces défis du jour pour accélérer votre montée de niveau.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-1">
        {quests.map((quest) => {
          const isCompleted = quest.current >= quest.total;

          return (
            <div
              key={quest.id}
              className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                quest.isClaimed
                  ? "bg-gray-50 border-gray-200 opacity-75"
                  : isCompleted
                  ? "bg-koburou-gold-50/60 border-koburou-gold-300"
                  : "bg-white border-gray-200 hover:border-koburou-green-300"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {quest.isClaimed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  ) : isCompleted ? (
                    <Gift className="h-5 w-5 text-koburou-gold-600 animate-bounce" />
                  ) : (
                    <Circle className="h-5 w-5 text-gray-300" />
                  )}
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs sm:text-sm font-bold text-koburou-green-950">
                      {quest.title}
                    </h4>
                    <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-koburou-green-100 text-koburou-green-800 whitespace-nowrap">
                      +{quest.xpReward} XP
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500">{quest.description}</p>
                </div>
              </div>

              <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0">
                <span className="text-xs font-bold text-gray-600">
                  {quest.current}/{quest.total}
                </span>

                {quest.isClaimed ? (
                  <Badge variant="default" size="sm">
                    Réclamé ✓
                  </Badge>
                ) : isCompleted ? (
                  <Button
                    size="sm"
                    variant="gold"
                    onClick={() => handleClaim(quest)}
                    isLoading={claimingId === quest.id}
                    className="font-bold text-xs"
                  >
                    Réclamer
                  </Button>
                ) : (
                  <Link href={quest.href}>
                    <Button size="sm" variant="outline" className="text-xs">
                      Participer
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
