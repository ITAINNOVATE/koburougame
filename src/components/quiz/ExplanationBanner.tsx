"use client";

import React from "react";
import { Sparkles, CheckCircle, AlertTriangle, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ExplanationBannerProps {
  isCorrect: boolean;
  explanation: string;
  pointsEarned: number;
  speedBonus: number;
  onNext: () => void;
  isLastQuestion: boolean;
}

export function ExplanationBanner({
  isCorrect,
  explanation,
  pointsEarned,
  speedBonus,
  onNext,
  isLastQuestion,
}: ExplanationBannerProps) {
  return (
    <div
      className={`rounded-2xl p-5 border-2 transition-all animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-3 ${
        isCorrect
          ? "bg-emerald-50/90 border-emerald-300 text-emerald-950"
          : "bg-amber-50/90 border-amber-300 text-amber-950"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {isCorrect ? (
            <div className="flex items-center gap-1.5 font-bold text-emerald-800 text-sm">
              <CheckCircle className="h-5 w-5 text-emerald-600" />
              <span>Excellente réponse !</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 font-bold text-amber-800 text-sm">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <span>Réponse inexacte</span>
            </div>
          )}
        </div>

        {isCorrect && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-black px-2 py-0.5 rounded-lg bg-emerald-200 text-emerald-900">
              +{pointsEarned} pts
            </span>
            {speedBonus > 0 && (
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-koburou-gold-300 text-koburou-dark-900 flex items-center gap-0.5">
                <Sparkles className="h-3 w-3" />
                <span>+Rapide</span>
              </span>
            )}
          </div>
        )}
      </div>

      <div className="text-xs sm:text-sm text-gray-800 leading-relaxed flex items-start gap-2.5">
        <BookOpen className="h-4 w-4 text-koburou-green-700 flex-shrink-0 mt-0.5" />
        <p>{explanation}</p>
      </div>

      <div className="pt-2 flex justify-end">
        <Button
          variant={isCorrect ? "primary" : "gold"}
          size="sm"
          onClick={onNext}
          className="font-bold text-xs"
        >
          {isLastQuestion ? "Voir les résultats finaux" : "Question suivante →"}
        </Button>
      </div>
    </div>
  );
}
