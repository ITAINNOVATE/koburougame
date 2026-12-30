"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { QUIZ_CATEGORIES, getClientQuestionsForCategory } from "@/lib/quiz/questions-data";
import { useAuth } from "@/context/AuthContext";
import { useSound } from "@/context/SoundContext";
import { CircularTimer } from "@/components/quiz/CircularTimer";
import { OptionButton } from "@/components/quiz/OptionButton";
import { ExplanationBanner } from "@/components/quiz/ExplanationBanner";
import { QuizResults } from "@/components/quiz/QuizResults";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { ArrowLeft, Sparkles, HelpCircle, Check, AlertCircle } from "lucide-react";

export default function ActiveQuizPage() {
  const params = useParams();
  const router = useRouter();
  const categorySlug = params.categorySlug as string;

  const { user, profile, updateProfile } = useAuth();
  const { playSound } = useSound();
  const [floatingXp, setFloatingXp] = useState<{ id: number; amount: number } | null>(null);

  const category = QUIZ_CATEGORIES.find((c) => c.slug === categorySlug);
  const [questions, setQuestions] = useState(() =>
    category ? getClientQuestionsForCategory(categorySlug) : []
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [validationResult, setValidationResult] = useState<{
    isCorrect: boolean;
    correctOptionId: string;
    explanation: string;
    sourceReference?: string;
    resourceUrl?: string;
    pointsEarned: number;
    speedBonus: number;
  } | null>(null);

  // Ref pour savoir si le joueur a déjà commencé à interagir (évite d'écraser les questions en plein jeu)
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    if (!category) return;
    const controller = new AbortController();
    fetch(`/api/quiz/questions?categorySlug=${encodeURIComponent(categorySlug)}`, {
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (
          !controller.signal.aborted &&
          !hasInteractedRef.current &&
          data &&
          Array.isArray(data.questions) &&
          data.questions.length > 0
        ) {
          setQuestions(data.questions);
        }
      })
      .catch(() => {
        // Fallback local instantané déjà affiché
      });
    return () => {
      controller.abort();
    };
  }, [category, categorySlug]);

  // Chronomètre
  const [timeLeft, setTimeLeft] = useState(20);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const questionStartTimeRef = useRef<number>(Date.now());

  // Score et statistiques de session
  const [sessionScore, setSessionScore] = useState(0);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [isSessionComplete, setIsSessionComplete] = useState(false);
  const sessionStartTimeRef = useRef<number>(Date.now());
  const [totalSessionDuration, setTotalSessionDuration] = useState(0);

  const currentQuestion = questions[currentIndex];

  // Gestion du chronomètre par question
  useEffect(() => {
    if (!currentQuestion || isSessionComplete || validationResult) return;

    setTimeLeft(currentQuestion.timeLimitSeconds);
    questionStartTimeRef.current = Date.now();

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleTimeout();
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
  }, [currentIndex, isSessionComplete, validationResult]);

  // Si le temps expire avant de répondre
  const handleTimeout = () => {
    if (!currentQuestion) return;
    hasInteractedRef.current = true;
    handleValidate(selectedOptionId || undefined, true);
  };

  const handleSelectOption = (optionId: string) => {
    if (validationResult || isValidating) return;
    hasInteractedRef.current = true;
    setValidationError(null);
    setSelectedOptionId(optionId);
    playSound("click");
  };

  const handleValidate = async (optionToValidate?: string, isTimeOut = false) => {
    const chosenOptionId = optionToValidate ?? selectedOptionId ?? undefined;
    if ((!chosenOptionId && !isTimeOut) || !currentQuestion || isValidating || validationResult) return;

    hasInteractedRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);
    setIsValidating(true);
    setValidationError(null);

    const timeTaken = Math.max(
      Math.round((Date.now() - questionStartTimeRef.current) / 1000),
      1
    );

    try {
      const res = await fetch("/api/quiz/validate-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: currentQuestion.id,
          selectedOptionId: chosenOptionId,
          timeTakenSeconds: isTimeOut ? currentQuestion.timeLimitSeconds : timeTaken,
          isTimeout: isTimeOut,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setValidationResult(data);

      if (data.isCorrect) {
        playSound("correct");
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          try { navigator.vibrate(35); } catch {}
        }
        setSessionScore((prev) => prev + data.pointsEarned);
        setCorrectAnswersCount((prev) => prev + 1);
        setFloatingXp({ id: Date.now(), amount: data.pointsEarned });
      } else {
        playSound("wrong");
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          try { navigator.vibrate([30, 40, 30]); } catch {}
        }
      }
    } catch (err) {
      console.error("Erreur validation:", err);
      setValidationError(
        "Connexion momentanément instable. Cliquez sur « Valider ma réponse » pour réessayer."
      );
    } finally {
      setIsValidating(false);
    }
  };

  const handleNextQuestion = async () => {
    if (currentIndex + 1 < questions.length) {
      setSelectedOptionId(null);
      setValidationResult(null);
      setValidationError(null);
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Fin de partie !
      const durationSeconds = Math.max(
        Math.round((Date.now() - sessionStartTimeRef.current) / 1000),
        1
      );
      setTotalSessionDuration(durationSeconds);

      try {
        await fetch("/api/quiz/complete-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user?.id || "demo-player",
            categorySlug,
            score: sessionScore,
            questionsTotal: questions.length,
            questionsCorrect: correctAnswersCount,
            durationSeconds,
          }),
        });

        // Mise à jour de l'XP sur le profil local/connecté
        if (profile) {
          await updateProfile({
            xp: profile.xp + sessionScore,
            games_played: profile.games_played + 1,
            total_victories:
              correctAnswersCount >= Math.ceil(questions.length / 2)
                ? profile.total_victories + 1
                : profile.total_victories,
          });
        }
      } catch (err) {
        console.error("Erreur enregistrement fin session:", err);
      }

      setIsSessionComplete(true);
    }
  };

  const handleRetry = () => {
    hasInteractedRef.current = false;
    sessionStartTimeRef.current = Date.now();
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setValidationResult(null);
    setValidationError(null);
    setSessionScore(0);
    setCorrectAnswersCount(0);
    setIsSessionComplete(false);
  };

  if (!category) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-6">
          <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-2" />
          <CardTitle>Catégorie Introuvable</CardTitle>
          <div className="pt-4">
            <Link href="/quiz">
              <Button variant="primary">Retour aux catégories</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  if (isSessionComplete) {
    return (
      <QuizResults
        categoryName={category.name}
        categorySlug={category.slug}
        totalQuestions={questions.length}
        correctCount={correctAnswersCount}
        totalScore={sessionScore}
        timeSpentSeconds={totalSessionDuration}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-6">
      {/* BARRE DE PROGRESSION & CHRONOMÈTRE EN-TÊTE */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/quiz"
          className="p-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-100 transition"
          aria-label="Quitter le quiz"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>

        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-gray-700">
            <span>
              Question {currentIndex + 1} sur {questions.length}
            </span>
            <span className="relative text-koburou-green-800">
              Score : {sessionScore} pts
              {floatingXp && (
                <span
                  key={floatingXp.id}
                  className="pointer-events-none absolute -top-6 right-0 px-2 py-0.5 rounded-full bg-koburou-gold-500 text-koburou-dark-900 font-black text-[11px] shadow-md animate-float-xp whitespace-nowrap"
                >
                  +{floatingXp.amount} XP
                </span>
              )}
            </span>
          </div>
          <Progress
            value={((currentIndex + 1) / questions.length) * 100}
            variant="gradient"
            size="sm"
          />
        </div>

        {/* Chronomètre circulaire */}
        <CircularTimer
          timeLeft={timeLeft}
          totalTime={currentQuestion?.timeLimitSeconds || 20}
          size={56}
          strokeWidth={5}
        />
      </div>

      {/* CARTE DE QUESTION ACTIVE */}
      {currentQuestion && (
        <Card
          key={currentQuestion.id}
          className="border-koburou-green-900/15 shadow-xl overflow-hidden animate-pop-in"
        >
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="gold" size="sm">
                {category.name}
              </Badge>
              <Badge
                variant={
                  currentQuestion.difficulty === "facile"
                    ? "green"
                    : currentQuestion.difficulty === "moyen"
                    ? "gold"
                    : "danger"
                }
                size="sm"
              >
                {currentQuestion.difficulty}
              </Badge>
            </div>

            <CardTitle className="text-lg sm:text-2xl font-extrabold text-koburou-green-950 font-display leading-snug">
              {currentQuestion.questionText}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4 pt-2">
            {/* LISTE DES OPTIONS */}
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOptionId === option.id;
                const isOptionCorrect = validationResult
                  ? validationResult.correctOptionId === option.id
                  : null;

                return (
                  <OptionButton
                    key={option.id}
                    index={idx}
                    text={option.text}
                    isSelected={isSelected}
                    isCorrect={isOptionCorrect}
                    showResult={!!validationResult}
                    disabled={!!validationResult || isValidating}
                    onClick={() => handleSelectOption(option.id)}
                  />
                );
              })}
            </div>

            {/* ERREUR RÉSEAU SI VALIDATION ÉCHOUÉE */}
            {validationError && !validationResult && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* BOUTON DE VALIDATION (SI PAS ENCORE VALIDÉ) */}
            {!validationResult && (
              <div className="pt-2">
                <Button
                  variant="gold"
                  size="lg"
                  disabled={!selectedOptionId || isValidating}
                  isLoading={isValidating}
                  onClick={() => handleValidate()}
                  className="w-full font-bold shadow-gold-glow"
                  rightIcon={<Check className="h-5 w-5" />}
                >
                  Valider ma réponse
                </Button>
              </div>
            )}

            {/* BANNIÈRE D'EXPLICATION CULTURELLE (APRÈS VALIDATION) */}
            {validationResult && (
              <ExplanationBanner
                isCorrect={validationResult.isCorrect}
                explanation={validationResult.explanation}
                sourceReference={validationResult.sourceReference}
                resourceUrl={validationResult.resourceUrl}
                pointsEarned={validationResult.pointsEarned}
                speedBonus={validationResult.speedBonus}
                onNext={handleNextQuestion}
                isLastQuestion={currentIndex + 1 === questions.length}
              />
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
