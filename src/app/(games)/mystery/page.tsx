"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import {
  MYSTERY_CHALLENGES,
  MysteryChallenge,
  isMysteryAnswerMatch,
} from "@/lib/mystery/mystery-data";
import { useAuth } from "@/context/AuthContext";
import { useSound } from "@/context/SoundContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Camera,
  Eye,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  AlertCircle,
  MapPin,
  ExternalLink,
  ListChecks,
  SkipForward,
  Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";

const SOLVED_STORAGE_KEY = "koburou_solved_mysteries";

export default function MysteryPhotoPage() {
  const { profile, updateProfile } = useAuth();
  const { playSound } = useSound();

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SOLVED_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setSolvedIds(parsed);
      }
    } catch {
      // Navigation privée
    }
  }, []);

  const filteredChallenges = useMemo(
    () =>
      categoryFilter === "all"
        ? MYSTERY_CHALLENGES
        : MYSTERY_CHALLENGES.filter((c) => c.category === categoryFilter),
    [categoryFilter]
  );

  const safeIndex = currentIndex < filteredChallenges.length ? currentIndex : 0;
  const challenge: MysteryChallenge = filteredChallenges[safeIndex] || MYSTERY_CHALLENGES[0];

  // Grille de 16 tuiles (4x4)
  const totalTiles = 16;
  const [unveiledTiles, setUnveiledTiles] = useState<number[]>([2, 13]);
  const [unlockedHints, setUnlockedHints] = useState<number[]>([]);
  const [showChoices, setShowChoices] = useState(false);
  const [guessInput, setGuessInput] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [wasRevealed, setWasRevealed] = useState(false);
  const [errorFeedback, setErrorFeedback] = useState("");
  const [scoreWon, setScoreWon] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Réinitialiser l'état à chaque changement de défi
  useEffect(() => {
    setUnveiledTiles([
      Math.floor(Math.random() * 8),
      Math.floor(8 + Math.random() * 8),
    ]);
    setUnlockedHints([]);
    setShowChoices(false);
    setGuessInput("");
    setIsSuccess(false);
    setWasRevealed(false);
    setErrorFeedback("");
    setImgError(false);
    setElapsedSeconds(0);
  }, [challenge.id]);

  // Chronomètre léger de défi
  useEffect(() => {
    if (isSuccess || wasRevealed) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isSuccess, wasRevealed, challenge.id]);

  // Calcul dynamique des points en jeu
  const currentPoints = Math.max(
    challenge.basePoints -
      Math.max(0, unveiledTiles.length - 2) * 10 -
      unlockedHints.length * 20 -
      (showChoices ? 25 : 0),
    50
  );

  const speedBonus = elapsedSeconds <= 25 ? 30 : 0;

  const handleUnveilTile = (specificIndex?: number) => {
    if (unveiledTiles.length >= totalTiles || isSuccess || wasRevealed) return;

    if (typeof specificIndex === "number" && !unveiledTiles.includes(specificIndex)) {
      playSound("tile");
      setUnveiledTiles((prev) => [...prev, specificIndex]);
      return;
    }

    const remaining = Array.from({ length: totalTiles }, (_, i) => i).filter(
      (idx) => !unveiledTiles.includes(idx)
    );

    if (remaining.length > 0) {
      playSound("tile");
      const randomIdx = remaining[Math.floor(Math.random() * remaining.length)];
      setUnveiledTiles((prev) => [...prev, randomIdx]);
    }
  };

  const handleUnlockHint = (hintIndex: number) => {
    if (!unlockedHints.includes(hintIndex) && !isSuccess && !wasRevealed) {
      playSound("click");
      setUnlockedHints((prev) => [...prev, hintIndex]);
    }
  };

  const completeWithSuccess = async () => {
    const totalWon = currentPoints + speedBonus;
    playSound("victory");
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try { navigator.vibrate([40, 30, 60]); } catch {}
    }
    setIsSuccess(true);
    setScoreWon(totalWon);
    setUnveiledTiles(Array.from({ length: totalTiles }, (_, i) => i));

    if (!solvedIds.includes(challenge.id)) {
      const updated = [...solvedIds, challenge.id];
      setSolvedIds(updated);
      try {
        window.localStorage.setItem(SOLVED_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignorer
      }

      if (profile) {
        await updateProfile({
          xp: profile.xp + totalWon,
          games_played: profile.games_played + 1,
          total_victories: profile.total_victories + 1,
        });
      }
    }

    import("canvas-confetti")
      .then((mod) => mod.default({ particleCount: 75, spread: 70, origin: { y: 0.6 } }))
      .catch(() => {});
  };

  const checkAnswer = async (answerText: string) => {
    if (!answerText.trim() || isSuccess || wasRevealed) return;
    setErrorFeedback("");

    if (isMysteryAnswerMatch(answerText, challenge)) {
      await completeWithSuccess();
    } else {
      playSound("wrong");
      setErrorFeedback(
        "Ce n'est pas encore ça ! Dévoilez une tuile, révélez un indice culturel ou affichez les 4 propositions."
      );
    }
  };

  const handleSubmitGuess = async (e: React.FormEvent) => {
    e.preventDefault();
    await checkAnswer(guessInput);
  };

  const handleRevealSolution = () => {
    setWasRevealed(true);
    setErrorFeedback("");
    setUnveiledTiles(Array.from({ length: totalTiles }, (_, i) => i));
  };

  const handleNextChallenge = () => {
    if (safeIndex + 1 < filteredChallenges.length) {
      setCurrentIndex(safeIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const filterTabs = [
    { id: "all", label: `Toutes (${MYSTERY_CHALLENGES.length})` },
    { id: "monument", label: "Monuments" },
    { id: "patrimoine", label: "Patrimoine" },
    { id: "culture", label: "Culture & Terroir" },
    { id: "lieu", label: "Lieux de Vie" },
  ];

  const isFinishedCard = isSuccess || wasRevealed;

  const shuffledQuickChoices = useMemo(() => {
    const arr = [...challenge.quickChoices];
    let seed = 0;
    for (let i = 0; i < challenge.id.length; i++) {
      seed = (seed * 31 + challenge.id.charCodeAt(i)) >>> 0;
    }
    for (let i = arr.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [challenge.id, challenge.quickChoices]);

  return (
    <div className="min-h-screen py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-6 sm:space-y-8">
      {/* BANNIÈRE MODE PHOTO MYSTÈRE */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-900 via-cyan-900 to-koburou-green-950 text-white p-6 sm:p-8 shadow-xl border border-teal-700/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-teal-300">
              <Camera className="h-3.5 w-3.5" />
              <span>Photos Réelles de Parakou</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-koburou-gold-500/20 text-xs font-bold text-koburou-gold-300">
              Défi #{safeIndex + 1}/{filteredChallenges.length}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-200">
              ✓ {solvedIds.length}/{MYSTERY_CHALLENGES.length} résolus
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
            {challenge.title}
          </h1>
          <p className="text-xs sm:text-sm text-teal-100 max-w-xl leading-relaxed">
            {challenge.mysteryQuestion}
          </p>
        </div>

        <div className="w-full sm:w-auto bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 flex sm:block items-center justify-between sm:text-right flex-shrink-0 gap-3">
          <div>
            <div className="text-[11px] text-teal-200 uppercase font-bold tracking-wider">
              Points en jeu
            </div>
            <div className="text-2xl sm:text-3xl font-black text-koburou-gold-400 font-sans">
              +{currentPoints} XP
            </div>
          </div>
          <div className="inline-flex items-center gap-1 text-[11px] text-emerald-200 font-semibold mt-1">
            <Timer className="h-3.5 w-3.5" />
            <span>{elapsedSeconds}s</span>
            {speedBonus > 0 && !isFinishedCard && (
              <span className="text-koburou-gold-300">(+{speedBonus} rapide)</span>
            )}
          </div>
        </div>
      </div>

      {/* FILTRES & SÉLECTEUR RAPIDE DE DÉFI */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0 text-xs">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setCategoryFilter(tab.id);
                setCurrentIndex(0);
              }}
              className={cn(
                "px-3 py-2 rounded-xl font-bold whitespace-nowrap transition-all flex-shrink-0",
                categoryFilter === tab.id
                  ? "bg-koburou-green-800 text-white shadow-sm"
                  : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Pastilles numérotées pour sauter directement à n'importe quelle photo */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {filteredChallenges.map((item, idx) => {
            const isSolved = solvedIds.includes(item.id);
            const isCurrent = idx === safeIndex;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                title={item.title}
                className={cn(
                  "w-8 h-8 rounded-xl text-xs font-extrabold flex items-center justify-center flex-shrink-0 transition border",
                  isCurrent
                    ? "bg-koburou-gold-500 text-koburou-dark-900 border-koburou-gold-600 shadow-sm"
                    : isSolved
                    ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-koburou-sand-100"
                )}
              >
                {isSolved ? "✓" : idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* ZONE CENTRALE : PHOTO RÉELLE DE PARAKOU AVEC TUILES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
        {/* Cadre de l'image mystère */}
        <div className="space-y-3 max-w-md mx-auto w-full md:max-w-none">
          <div className="relative w-full aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden border-4 border-koburou-green-900/20 shadow-2xl bg-koburou-green-950">
            {imgError ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-koburou-green-900 to-koburou-green-950 text-koburou-gold-300 p-6 text-center">
                <Camera className="h-10 w-10 mb-2 opacity-60" />
                <span className="text-xs font-bold">
                  Image temporairement indisponible — utilisez les indices culturels !
                </span>
              </div>
            ) : (
              <Image
                src={challenge.imageUrl}
                alt={isFinishedCard ? challenge.officialAnswer : "Photo Mystère de Parakou"}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover"
                onError={() => setImgError(true)}
              />
            )}

            {/* Grille de 16 tuiles masquantes */}
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
              {Array.from({ length: totalTiles }, (_, i) => {
                const isUnveiled = unveiledTiles.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Dévoiler la case ${i + 1}`}
                    onClick={() => !isUnveiled && handleUnveilTile(i)}
                    className={cn(
                      "transition-all duration-300 border border-white/20 flex items-center justify-center font-bold text-xs select-none touch-manipulation",
                      isUnveiled
                        ? "bg-transparent opacity-0 pointer-events-none"
                        : "bg-koburou-green-900/95 text-koburou-gold-300 hover:bg-koburou-green-800 active:bg-koburou-green-700 cursor-pointer shadow-inner"
                    )}
                  >
                    {!isUnveiled && <Eye className="h-4 w-4 opacity-40" />}
                  </button>
                );
              })}
            </div>

            {/* Badge difficulté en coin */}
            <div className="absolute top-3 left-3 z-10 pointer-events-none">
              <Badge
                variant={
                  challenge.difficulty === "facile"
                    ? "green"
                    : challenge.difficulty === "moyen"
                    ? "gold"
                    : "danger"
                }
                size="sm"
              >
                Niveau {challenge.difficulty}
              </Badge>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 px-1">
            <span>
              Tuiles dévoilées : <strong>{unveiledTiles.length}/{totalTiles}</strong>
            </span>
            {!isFinishedCard && (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleUnveilTile()}
                  className="text-xs font-bold gap-1"
                  leftIcon={<Eye className="h-3.5 w-3.5" />}
                >
                  Dévoiler (-10 pts)
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Formulaire de réponse & Indices */}
        <div className="space-y-4">
          <Card className="border-koburou-green-900/10 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Votre Identification</CardTitle>
              <CardDescription className="text-xs">
                Tapez le nom du lieu, monument, fête ou produit de Parakou (les accents sont facultatifs).
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 pt-1">
              {errorFeedback && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 animate-shake">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>{errorFeedback}</span>
                </div>
              )}

              {isFinishedCard ? (
                <div
                  className={cn(
                    "p-4 rounded-2xl border space-y-2.5 animate-pop-in",
                    isSuccess
                      ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                      : "bg-amber-50 border-amber-300 text-amber-950"
                  )}
                >
                  <div className="flex items-center gap-2 font-extrabold text-sm">
                    <CheckCircle2
                      className={cn(
                        "h-5 w-5 flex-shrink-0",
                        isSuccess ? "text-emerald-600" : "text-amber-600"
                      )}
                    />
                    <span>
                      {isSuccess
                        ? `Bravo ! C'est bien : ${challenge.officialAnswer} (+${scoreWon} XP)`
                        : `Réponse vérifiée : ${challenge.officialAnswer}`}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-koburou-green-800 bg-white/80 px-2.5 py-1 rounded-lg">
                    <MapPin className="h-3.5 w-3.5 text-koburou-gold-600" />
                    <span>{challenge.locationLabel}</span>
                  </div>

                  <p className="text-xs text-gray-800 leading-relaxed">
                    {challenge.description}
                  </p>
                  <p className="text-xs text-koburou-green-900 font-semibold italic">
                    {challenge.historicalContext}
                  </p>

                  <div className="flex items-center justify-between pt-1 text-[11px] text-gray-600 border-t border-black/10">
                    <span>Source : {challenge.sourceCredit}</span>
                    <a
                      href={challenge.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-koburou-green-800 hover:underline"
                    >
                      <span>Vérifier</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="pt-2">
                    <Button
                      variant="gold"
                      size="sm"
                      onClick={handleNextChallenge}
                      className="w-full font-bold text-xs"
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                    >
                      Photo mystère suivante ({safeIndex + 1}/{filteredChallenges.length})
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <form onSubmit={handleSubmitGuess} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={guessInput}
                      onChange={(e) => setGuessInput(e.target.value)}
                      placeholder="Ex : Place Bio Guéra, Wagashi, Palais Royal, Gaani..."
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-koburou-green-600"
                    />
                    <Button
                      type="submit"
                      variant="gold"
                      size="md"
                      className="w-full font-bold text-xs shadow-gold-glow"
                      leftIcon={<Sparkles className="h-4 w-4" />}
                    >
                      Proposer ma réponse
                    </Button>
                  </form>

                  {/* Mode QCM optionnel pour les familles / visiteurs */}
                  {!showChoices ? (
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setShowChoices(true)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold text-koburou-green-800 hover:text-koburou-gold-700"
                      >
                        <ListChecks className="h-3.5 w-3.5" />
                        <span>Afficher 4 propositions (-25 pts)</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleRevealSolution}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500 hover:text-gray-800"
                      >
                        <SkipForward className="h-3.5 w-3.5" />
                        <span>Voir la réponse</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2 pt-2 border-t border-gray-100">
                      <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        Choisissez la bonne réponse :
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {shuffledQuickChoices.map((choice) => (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => checkAnswer(choice)}
                            className="p-2.5 rounded-xl border border-koburou-green-900/15 bg-koburou-sand-50 hover:bg-koburou-gold-50 hover:border-koburou-gold-400 text-left text-xs font-bold text-koburou-green-950 transition"
                          >
                            {choice}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* TIROIR DES INDICES PROGRESSIFS */}
          <Card className="border-koburou-green-900/10 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-koburou-gold-500" />
                <CardTitle className="text-sm">Indices Culturels Vérifiés</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 pt-1">
              {challenge.hints.map((hint, i) => {
                const isUnlocked = unlockedHints.includes(i) || isFinishedCard;

                return (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border text-xs transition ${
                      isUnlocked
                        ? "bg-amber-50/70 border-amber-200 text-amber-950 font-medium"
                        : "bg-gray-50 border-gray-200 text-gray-400"
                    }`}
                  >
                    {isUnlocked ? (
                      <p>{hint}</p>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span>Indice #{i + 1} verrouillé</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUnlockHint(i)}
                          className="text-[11px] font-bold text-amber-700 hover:text-amber-800"
                        >
                          Révéler (-20 pts)
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
