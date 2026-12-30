"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatXP } from "@/lib/utils";
import { useSound } from "@/context/SoundContext";
import { Swords, Trophy, Sparkles, ArrowRight, Home, RotateCcw, Award, Handshake } from "lucide-react";

interface DuelResultsProps {
  duel: any;
  currentUserId: string;
}

export function DuelResults({ duel, currentUserId }: DuelResultsProps) {
  const { playSound } = useSound();
  const isCreator = duel.creator.id === currentUserId;
  const me = isCreator ? duel.creator : duel.opponent;
  const opp = isCreator ? duel.opponent : duel.creator;

  const isWinner = duel.winnerId === currentUserId;
  const isDraw = duel.winnerId === "draw";

  useEffect(() => {
    playSound(isWinner ? "victory" : "levelUp");
    if (!isWinner) return;
    let active = true;
    import("canvas-confetti")
      .then((mod) => {
        if (!active) return;
        mod.default({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isWinner, playSound]);

  return (
    <div className="max-w-xl mx-auto space-y-6 animate-pop-in">
      <Card className="border-koburou-green-900/15 shadow-2xl overflow-hidden text-center">
        <div
          className={`p-8 text-white ${
            isWinner
              ? "bg-gradient-to-br from-koburou-gold-500 via-amber-600 to-amber-700"
              : isDraw
              ? "bg-gradient-to-br from-koburou-green-800 to-koburou-green-950"
              : "bg-gradient-to-br from-gray-700 to-gray-900"
          }`}
        >
          <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto mb-3 border-2 border-white/40 shadow-lg text-white animate-medal-bounce">
            {isWinner ? (
              <Trophy className="h-10 w-10" />
            ) : isDraw ? (
              <Handshake className="h-10 w-10" />
            ) : (
              <Award className="h-10 w-10" />
            )}
          </div>

          <Badge variant="gold" size="sm" className="mb-2">
            Duel Parakois Terminé
          </Badge>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
            {isWinner
              ? "Victoire Éclatante !"
              : isDraw
              ? "Égalité Parfaite !"
              : "Bien combattu !"}
          </h2>
          <p className="text-xs sm:text-sm text-white/80 mt-1">
            {isWinner
              ? `Vous avez fait triompher l'honneur de #${me?.district} !`
              : `Une confrontation intense entre quartiers de Parakou.`}
          </p>
        </div>

        <CardContent className="p-6 sm:p-8 space-y-6">
          {/* COMPARATIF DES SCORES */}
          <div className="grid grid-cols-2 gap-4">
            <div className={`p-4 rounded-2xl border ${isWinner ? "bg-amber-50 border-amber-300" : "bg-gray-50 border-gray-200"}`}>
              <div className="text-xs text-gray-500">Votre score</div>
              <div className="text-2xl font-black text-koburou-green-950 font-sans mt-0.5">
                {formatXP(me?.score || 0)} pts
              </div>
              <div className="text-[10px] font-bold text-koburou-green-800">
                #{me?.district}
              </div>
            </div>

            <div className={`p-4 rounded-2xl border ${!isWinner && !isDraw ? "bg-amber-50 border-amber-300" : "bg-gray-50 border-gray-200"}`}>
              <div className="text-xs text-gray-500">Adversaire</div>
              <div className="text-2xl font-black text-koburou-green-950 font-sans mt-0.5">
                {formatXP(opp?.score || 0)} pts
              </div>
              <div className="text-[10px] font-bold text-gray-600">
                #{opp?.district}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300 text-xs text-gray-700 flex items-center justify-between">
            <span className="font-semibold">Gain d'expérience (XP) :</span>
            <span className="font-black text-koburou-green-900 font-sans text-sm">
              +{formatXP(me?.score || 0)} XP
            </span>
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link href="/duels" className="flex-1">
              <Button variant="gold" size="md" className="w-full font-bold" leftIcon={<RotateCcw className="h-4 w-4" />}>
                Rejouer un duel
              </Button>
            </Link>
            <Link href="/leaderboard" className="flex-1">
              <Button variant="outline" size="md" className="w-full">
                Voir les classements
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
