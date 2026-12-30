"use client";

import React, { useState, useEffect, useRef } from "react";
import { CircularTimer } from "@/components/quiz/CircularTimer";
import { OptionButton } from "@/components/quiz/OptionButton";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getAvatarById } from "@/lib/avatars";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { formatXP } from "@/lib/utils";
import { useSound } from "@/context/SoundContext";
import { Swords, Flame, Sparkles, Check, AlertCircle } from "lucide-react";

interface DuelArenaProps {
  duel: any;
  currentUserId: string;
  onAnswerSubmit: (selectedOptionId: string, timeTaken: number) => Promise<any>;
}

export function DuelArena({ duel, currentUserId, onAnswerSubmit }: DuelArenaProps) {
  const { playSound } = useSound();
  const isCreator = duel.creator.id === currentUserId;
  const me = isCreator ? duel.creator : duel.opponent;
  const opp = isCreator ? duel.opponent : duel.creator;

  const myAvatar = getAvatarById(me?.avatar_url || "guerrier-bariba");
  const oppAvatar = getAvatarById(opp?.avatar_url || "reine-kobourou");

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [roundResult, setRoundResult] = useState<{
    isCorrect: boolean;
    correctOptionId: string;
    pointsEarned: number;
    explanation: string;
  } | null>(null);

  const [timeLeft, setTimeLeft] = useState(15);
  const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setTimeLeft(15);
    startTimeRef.current = Date.now();
    setSelectedOptionId(null);
    setRoundResult(null);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          return 0;
        }
        const next = prev - 1;
        if (next <= 5 && next > 0) {
          playSound("tick");
        }
        return next;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [duel.currentQuestionIndex]);

  const handleSelectOption = (optId: string) => {
    if (roundResult || isValidating) return;
    playSound("click");
    setSelectedOptionId(optId);
  };

  const handleValidate = async () => {
    if (!selectedOptionId || isValidating || roundResult) return;

    if (timerRef.current) clearInterval(timerRef.current);
    setIsValidating(true);

    const timeTaken = Math.max(Math.round((Date.now() - startTimeRef.current) / 1000), 1);

    try {
      const res = await onAnswerSubmit(selectedOptionId, timeTaken);
      if (res) {
        playSound(res.isCorrect ? "correct" : "wrong");
        setRoundResult(res);
      }
    } finally {
      setIsValidating(false);
    }
  };

  const currentQ = duel.currentQuestion;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* TABLEAU DES SCORES FACE-À-FACE (Responsive Mobile 360px+) */}
      <div className="rounded-3xl bg-koburou-dark-950 text-white p-3.5 sm:p-6 shadow-xl border border-gray-800 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
        {/* Vous */}
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1.5 sm:gap-3 min-w-0 text-center sm:text-left">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-koburou-green-600 to-koburou-green-900 flex items-center justify-center shadow-sm border border-emerald-400 flex-shrink-0 text-white">
            <BrandIcon name={myAvatar.iconName} className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
          </div>
          <div className="min-w-0 w-full">
            <div className="font-bold text-xs sm:text-sm text-white flex items-center justify-center sm:justify-start gap-1">
              <span className="truncate max-w-[90px] sm:max-w-[130px]">{me?.username}</span>
              <span className="hidden sm:inline text-[10px] px-1 rounded bg-koburou-gold-400 text-koburou-dark-900 font-extrabold flex-shrink-0">
                Vous
              </span>
            </div>
            <div className="text-[10px] text-emerald-300 font-semibold truncate">
              #{me?.district}
            </div>
            <div className="text-sm sm:text-lg font-black text-koburou-gold-400 font-sans mt-0.5 whitespace-nowrap">
              {formatXP(me?.score || 0)} pts
            </div>
          </div>
        </div>

        {/* Écart & Chronomètre */}
        <div className="flex flex-col items-center flex-shrink-0 px-1">
          <CircularTimer
            timeLeft={timeLeft}
            totalTime={15}
            size={48}
            strokeWidth={5}
          />
          <span className="text-[10px] uppercase font-bold text-gray-400 mt-1 whitespace-nowrap">
            Q{duel.currentQuestionIndex + 1}/{duel.totalQuestions}
          </span>
        </div>

        {/* Adversaire */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-1.5 sm:gap-3 min-w-0 text-center sm:text-right">
          <div className="min-w-0 w-full">
            <div className="font-bold text-xs sm:text-sm text-white truncate max-w-[100px] sm:max-w-[140px] mx-auto sm:ml-auto sm:mr-0">
              {opp?.username || "Adversaire"}
            </div>
            <div className="text-[10px] text-amber-300 font-semibold truncate">
              #{opp?.district || "Parakou"}
            </div>
            <div className="text-sm sm:text-lg font-black text-koburou-gold-400 font-sans mt-0.5 whitespace-nowrap">
              {formatXP(opp?.score || 0)} pts
            </div>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-600 to-red-800 flex items-center justify-center shadow-sm border border-amber-400 flex-shrink-0 text-white">
            <BrandIcon name={oppAvatar.iconName} className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
          </div>
        </div>
      </div>

      {/* QUESTION DU TOUR */}
      {currentQ && (
        <Card className="border-koburou-green-900/15 shadow-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between mb-1">
              <Badge variant="gold" size="sm">
                Duel en Direct
              </Badge>
              <span className="text-xs font-bold text-koburou-green-800">
                +{currentQ.basePoints} pts en jeu
              </span>
            </div>

            <CardTitle className="text-base sm:text-xl font-extrabold text-koburou-green-950 font-display">
              {currentQ.questionText}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4 pt-1">
            <div className="grid grid-cols-1 gap-2.5">
              {currentQ.options.map((opt: any, idx: number) => {
                const isSelected = selectedOptionId === opt.id;
                const isOptionCorrect = roundResult
                  ? roundResult.correctOptionId === opt.id
                  : null;

                return (
                  <OptionButton
                    key={opt.id}
                    index={idx}
                    text={opt.text}
                    isSelected={isSelected}
                    isCorrect={isOptionCorrect}
                    showResult={!!roundResult}
                    disabled={!!roundResult || isValidating}
                    onClick={() => handleSelectOption(opt.id)}
                  />
                );
              })}
            </div>

            {!roundResult && (
              <Button
                variant="gold"
                size="md"
                disabled={!selectedOptionId || isValidating}
                isLoading={isValidating}
                onClick={handleValidate}
                className="w-full font-bold shadow-gold-glow mt-2"
                rightIcon={<Check className="h-4 w-4" />}
              >
                Envoyer ma réponse au duel
              </Button>
            )}

            {roundResult && (
              <div
                className={`p-3.5 rounded-2xl border text-xs leading-relaxed animate-in fade-in ${
                  roundResult.isCorrect
                    ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                    : "bg-red-50 border-red-300 text-red-950"
                }`}
              >
                <div className="font-bold mb-1">
                  {roundResult.isCorrect ? "Bravo ! Réponse correcte (+points)" : "Oups ! Réponse inexacte"}
                </div>
                <p className="text-gray-700">{roundResult.explanation}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
