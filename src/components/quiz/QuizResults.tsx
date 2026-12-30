"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatXP } from "@/lib/utils";
import { useSound } from "@/context/SoundContext";
import { 
  Trophy, 
  Sparkles, 
  RotateCcw, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Award,
  Home
} from "lucide-react";

interface QuizResultsProps {
  categoryName: string;
  categorySlug: string;
  totalQuestions: number;
  correctCount: number;
  totalScore: number;
  timeSpentSeconds: number;
  onRetry: () => void;
}

export function QuizResults({
  categoryName,
  categorySlug,
  totalQuestions,
  correctCount,
  totalScore,
  timeSpentSeconds,
  onRetry,
}: QuizResultsProps) {
  const { playSound } = useSound();
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const isGreatScore = accuracy >= 80;

  useEffect(() => {
    let active = true;
    playSound(isGreatScore ? "victory" : "levelUp");
    import("canvas-confetti")
      .then((mod) => {
        if (!active) return;
        mod.default({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isGreatScore, playSound]);

  return (
    <div className="max-w-xl mx-auto py-8 px-4 animate-pop-in">
      <Card className="border-koburou-green-900/15 shadow-2xl overflow-hidden">
        {/* En-tête festif */}
        <div className="bg-gradient-to-br from-koburou-green-900 via-koburou-green-800 to-koburou-green-950 text-white p-8 text-center relative">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-koburou-gold-400 to-amber-600 flex items-center justify-center text-koburou-green-950 shadow-gold-glow mx-auto mb-4 border-2 border-white/40 animate-medal-bounce">
            {isGreatScore ? <Trophy className="h-10 w-10" /> : <Award className="h-10 w-10" />}
          </div>

          <Badge variant="gold" size="sm" className="mb-2">
            Session Terminée
          </Badge>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
            {isGreatScore ? "Félicitations Explorateur !" : "Bien joué pour vos efforts !"}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-200 mt-1">
            {categoryName}
          </p>
        </div>

        <CardContent className="p-6 sm:p-8 space-y-6">
          {/* CARTES DE SCORES */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
            <div className="p-4 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300">
              <div className="text-xs text-gray-500 mb-1">XP Gagnés</div>
              <div className="text-2xl font-black text-koburou-green-900 font-sans">
                +{formatXP(totalScore)}
              </div>
              <div className="text-[10px] text-koburou-gold-700 font-bold">Attribués au profil</div>
            </div>

            <div className="p-4 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300">
              <div className="text-xs text-gray-500 mb-1">Précision</div>
              <div className="text-2xl font-black text-koburou-green-900 font-sans">
                {accuracy}%
              </div>
              <div className="text-[10px] text-gray-500 font-medium">
                {correctCount}/{totalQuestions} justes
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300">
              <div className="text-xs text-gray-500 mb-1">Temps total</div>
              <div className="text-2xl font-black text-koburou-green-900 font-sans">
                {timeSpentSeconds}s
              </div>
              <div className="text-[10px] text-gray-500 font-medium">Chrono de partie</div>
            </div>
          </div>

          {/* BADGE OU BONUS SPÉCIAL */}
          {isGreatScore && (
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-koburou-gold-50 to-amber-50 border border-koburou-gold-300 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-koburou-gold-500 text-koburou-dark-900">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-koburou-green-950">
                  Bonus de Maîtrise Kobourou
                </h4>
                <p className="text-[11px] text-gray-600">
                  Votre score fait honneur aux savoirs de Parakou et propulse votre quartier au classement !
                </p>
              </div>
            </div>
          )}

          {/* ACTIONS */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              variant="gold"
              size="md"
              onClick={onRetry}
              className="flex-1 font-bold"
              leftIcon={<RotateCcw className="h-4 w-4" />}
            >
              Rejouer ce thème
            </Button>

            <Link href="/quiz" className="flex-1">
              <Button variant="outline" size="md" className="w-full">
                Autres thèmes
              </Button>
            </Link>

            <Link href="/dashboard" className="sm:w-auto">
              <Button variant="ghost" size="md" className="w-full" aria-label="Tableau de bord">
                <Home className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
