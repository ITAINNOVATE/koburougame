"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { MYSTERY_CHALLENGES, MysteryChallenge } from "@/lib/mystery/mystery-data";
import { useAuth } from "@/context/AuthContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatXP } from "@/lib/utils";
import { 
  Camera, 
  HelpCircle, 
  Eye, 
  Sparkles, 
  CheckCircle2, 
  RotateCcw, 
  ArrowRight,
  Lightbulb,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function MysteryPhotoPage() {
  const { profile, updateProfile } = useAuth();

  const [currentIndex, setCurrentIndex] = useState(0);
  const challenge: MysteryChallenge = MYSTERY_CHALLENGES[currentIndex] || MYSTERY_CHALLENGES[0];

  // Grille de 16 tuiles (4x4)
  const totalTiles = 16;
  const [unveiledTiles, setUnveiledTiles] = useState<number[]>([]);
  const [unlockedHints, setUnlockedHints] = useState<number[]>([]);
  const [guessInput, setGuessInput] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorFeedback, setErrorFeedback] = useState("");
  const [scoreWon, setScoreWon] = useState(0);
  const [imgError, setImgError] = useState(false);

  // Dévoiler automatiquement 2 tuiles aléatoires au démarrage pour donner une amorce
  useEffect(() => {
    setUnveiledTiles([Math.floor(Math.random() * 8), Math.floor(8 + Math.random() * 8)]);
    setUnlockedHints([]);
    setGuessInput("");
    setIsSuccess(false);
    setErrorFeedback("");
    setImgError(false);
  }, [currentIndex]);

  // Calcul dynamique des points restants
  const currentPoints = Math.max(
    challenge.basePoints - unveiledTiles.length * 10 - unlockedHints.length * 20,
    50
  );

  const handleUnveilTile = (specificIndex?: number) => {
    if (unveiledTiles.length >= totalTiles || isSuccess) return;

    if (typeof specificIndex === "number" && !unveiledTiles.includes(specificIndex)) {
      setUnveiledTiles((prev) => [...prev, specificIndex]);
      return;
    }

    const remaining = Array.from({ length: totalTiles }, (_, i) => i).filter(
      (idx) => !unveiledTiles.includes(idx)
    );

    if (remaining.length > 0) {
      const randomIdx = remaining[Math.floor(Math.random() * remaining.length)];
      setUnveiledTiles((prev) => [...prev, randomIdx]);
    }
  };

  const handleUnlockHint = (hintIndex: number) => {
    if (!unlockedHints.includes(hintIndex) && !isSuccess) {
      setUnlockedHints((prev) => [...prev, hintIndex]);
    }
  };

  const handleSubmitGuess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guessInput.trim() || isSuccess) return;

    setErrorFeedback("");
    const cleanGuess = guessInput.trim().toLowerCase();

    const isMatch = challenge.acceptedAnswers.some((ans) =>
      cleanGuess.includes(ans.toLowerCase())
    );

    if (isMatch) {
      setIsSuccess(true);
      setScoreWon(currentPoints);
      // Révéler toutes les tuiles
      setUnveiledTiles(Array.from({ length: totalTiles }, (_, i) => i));

      import("canvas-confetti")
        .then((mod) => mod.default({ particleCount: 80, spread: 70, origin: { y: 0.6 } }))
        .catch(() => {});

      // Enregistrer l'XP
      if (profile) {
        await updateProfile({
          xp: profile.xp + currentPoints,
          games_played: profile.games_played + 1,
          total_victories: profile.total_victories + 1,
        });
      }
    } else {
      setErrorFeedback("Ce n'est pas la bonne réponse. Dévoilez une autre tuile ou demandez un indice culturel !");
    }
  };

  const handleNextChallenge = () => {
    if (currentIndex + 1 < MYSTERY_CHALLENGES.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      {/* BANNIÈRE MODE PHOTO MYSTÈRE */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-900 via-cyan-900 to-koburou-green-950 text-white p-6 sm:p-8 shadow-xl border border-teal-700/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-teal-300">
            <Camera className="h-4 w-4" />
            <span>Mode Photo Mystère de Parakou</span>
            <span>•</span>
            <span>Défi #{currentIndex + 1}/{MYSTERY_CHALLENGES.length}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
            {challenge.title}
          </h1>
          <p className="text-xs sm:text-sm text-teal-100 max-w-lg">
            Une photo authentique de Parakou est cachée derrière les tuiles. Identifiez le lieu avant qu'elle ne soit entièrement dévoilée pour maximiser vos points d'XP !
          </p>
        </div>

        <div className="w-full sm:w-auto bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 flex sm:block items-center justify-between sm:text-right flex-shrink-0">
          <div className="text-[11px] text-teal-200 uppercase font-bold tracking-wider">
            Points en jeu
          </div>
          <div className="text-2xl sm:text-3xl font-black text-koburou-gold-400 font-sans">
            +{currentPoints} XP
          </div>
        </div>
      </div>

      {/* ZONE CENTRALE : PHOTO FLOUÉE AVEC TUILES RECOVRANTES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
        {/* Cadre de l'image mystère */}
        <div className="space-y-3 max-w-md mx-auto w-full md:max-w-none">
          <div className="relative w-full aspect-square rounded-3xl overflow-hidden border-4 border-koburou-green-900/20 shadow-2xl bg-black">
            {/* Image réelle de Parakou avec fallback anti-crash si hors-ligne */}
            {imgError ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-koburou-green-900 to-koburou-green-950 text-koburou-gold-300 p-6 text-center">
                <Camera className="h-10 w-10 mb-2 opacity-60" />
                <span className="text-xs font-bold">Image temporairement indisponible — utilisez les indices !</span>
              </div>
            ) : (
              <Image
                src={challenge.imageUrl}
                alt="Photo Mystère"
                fill
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover"
                onError={() => setImgError(true)}
              />
            )}

            {/* Grille de 16 tuiles masquantes */}
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
              {Array.from({ length: totalTiles }, (_, i) => {
                const isUnveiled = unveiledTiles.includes(i);
                return (
                  <div
                    key={i}
                    onClick={() => !isUnveiled && handleUnveilTile(i)}
                    className={cn(
                      "transition-all duration-300 border border-white/20 flex items-center justify-center font-bold text-xs select-none touch-manipulation",
                      isUnveiled
                        ? "bg-transparent opacity-0 pointer-events-none"
                        : "bg-koburou-green-900/95 text-koburou-gold-300 hover:bg-koburou-green-800 active:bg-koburou-green-700 cursor-pointer shadow-inner"
                    )}
                  >
                    {!isUnveiled && <Eye className="h-4 w-4 opacity-40" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 px-1">
            <span>
              Tuiles dévoilées : <strong>{unveiledTiles.length}/{totalTiles}</strong>
            </span>
            {!isSuccess && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleUnveilTile()}
                className="text-xs font-bold gap-1"
                leftIcon={<Eye className="h-3.5 w-3.5" />}
              >
                Dévoiler (-10 pts)
              </Button>
            )}
          </div>
        </div>

        {/* Formulaire de réponse & Indices */}
        <div className="space-y-4">
          <Card className="border-koburou-green-900/10 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Quelle est cette merveille ?</CardTitle>
              <CardDescription className="text-xs">
                Saisissez le nom du lieu, monument ou bâtiment de Parakou.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 pt-1">
              {errorFeedback && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>{errorFeedback}</span>
                </div>
              )}

              {isSuccess ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-2 animate-in fade-in">
                  <div className="flex items-center gap-2 font-bold text-sm text-emerald-800">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span>Bravo ! Vous avez trouvé ! (+{scoreWon} XP)</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    {challenge.description}
                  </p>
                  <p className="text-xs text-koburou-green-900 font-semibold italic">
                    {challenge.historicalContext}
                  </p>
                  <div className="pt-2">
                    <Button
                      variant="gold"
                      size="sm"
                      onClick={handleNextChallenge}
                      className="w-full font-bold text-xs"
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                    >
                      Photo mystère suivante
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitGuess} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={guessInput}
                    onChange={(e) => setGuessInput(e.target.value)}
                    placeholder="ex: Monument Kobourou, Marché Arzèkè..."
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
              )}
            </CardContent>
          </Card>

          {/* TIROIR DES INDICES PROGRESSIFS */}
          <Card className="border-koburou-green-900/10 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-koburou-gold-500" />
                <CardTitle className="text-sm">Indices Culturels Explore Parakou</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 pt-1">
              {challenge.hints.map((hint, i) => {
                const isUnlocked = unlockedHints.includes(i) || isSuccess;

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
