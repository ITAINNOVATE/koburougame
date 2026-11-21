"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { 
  Swords, 
  Users, 
  Sparkles, 
  Key, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Trophy,
  AlertCircle
} from "lucide-react";

export default function DuelsHubPage() {
  const router = useRouter();
  const { profile } = useAuth();

  const [joinCode, setJoinCode] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [isFinding, setIsFinding] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const playerPayload = {
    id: profile?.id || "demo-player-001",
    username: profile?.username || "JoueurParakou",
    avatar_url: profile?.avatar_url || "guerrier-bariba",
    district: profile?.district || "Albarika",
  };

  const handleCreateDuel = async () => {
    setIsCreating(true);
    setErrorMessage("");
    try {
      const res = await fetch("/api/duels/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(playerPayload),
      });
      const data = await res.json();
      if (data.success && data.duelId) {
        router.push(`/duels/${data.duelId}`);
      } else {
        setErrorMessage(data.error || "Erreur création salon.");
      }
    } catch (e) {
      setErrorMessage("Erreur de connexion.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleJoinByCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCode.trim()) return;

    setIsJoining(true);
    setErrorMessage("");
    try {
      const res = await fetch("/api/duels/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...playerPayload,
          code: joinCode.trim(),
        }),
      });
      const data = await res.json();
      if (data.success && data.duelId) {
        router.push(`/duels/${data.duelId}`);
      } else {
        setErrorMessage(data.error || "Code invalide ou partie déjà commencée.");
      }
    } catch (e) {
      setErrorMessage("Erreur de connexion.");
    } finally {
      setIsJoining(false);
    }
  };

  const handleRandomMatch = async () => {
    setIsFinding(true);
    setErrorMessage("");
    try {
      const res = await fetch("/api/duels/random", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(playerPayload),
      });
      const data = await res.json();
      if (data.success && data.duelId) {
        router.push(`/duels/${data.duelId}`);
      } else {
        setErrorMessage(data.error || "Erreur matchmaking.");
      }
    } catch (e) {
      setErrorMessage("Erreur de connexion.");
    } finally {
      setIsFinding(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      {/* BANNIÈRE D'ACCUEIL DES DUELS */}
      <div className="rounded-3xl bg-gradient-to-r from-red-900 via-rose-900 to-koburou-dark-950 text-white p-8 sm:p-12 shadow-xl border border-red-800/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-rose-300">
            <Swords className="h-4 w-4" />
            <span>Arène Multijoueur en Direct</span>
            <span className="text-white/40">|</span>
            <span className="text-rose-200">Défis & Matchmaking</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight">
            Défiez vos Amis en Face-à-Face
          </h1>
          <p className="text-rose-100 text-sm sm:text-base leading-relaxed">
            Affrontez un adversaire en temps réel sur une série de questions synchronisées. Rapidité, précision et sang-froid détermineront le quartier vainqueur !
          </p>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* MODES D'ENGAGEMENT EN DUEL */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. MATCHMAKING RAPIDE */}
        <Card interactive className="border-rose-200 hover:border-rose-400 flex flex-col justify-between">
          <CardHeader>
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mb-3">
              <Zap className="h-6 w-6" />
            </div>
            <CardTitle className="text-lg">Partie Rapide</CardTitle>
            <CardDescription className="text-xs">
              Trouvez instantanément un adversaire connecté d'un autre quartier de Parakou.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Button
              variant="danger"
              size="md"
              onClick={handleRandomMatch}
              isLoading={isFinding}
              className="w-full font-bold text-xs"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Lancer le Matchmaking
            </Button>
          </CardContent>
        </Card>

        {/* 2. CRÉER UN SALON PRIVÉ */}
        <Card interactive className="border-amber-200 hover:border-koburou-gold-400 flex flex-col justify-between">
          <CardHeader>
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
              <Users className="h-6 w-6" />
            </div>
            <CardTitle className="text-lg">Créer un Salon Privé</CardTitle>
            <CardDescription className="text-xs">
              Générez un code unique (ex: KOB-742) et invitez un camarade ou collègue.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Button
              variant="gold"
              size="md"
              onClick={handleCreateDuel}
              isLoading={isCreating}
              className="w-full font-bold text-xs shadow-gold-glow"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Créer mon Salon
            </Button>
          </CardContent>
        </Card>

        {/* 3. REJOINDRE AVEC UN CODE */}
        <Card className="border-emerald-200 flex flex-col justify-between">
          <CardHeader>
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3">
              <Key className="h-6 w-6" />
            </div>
            <CardTitle className="text-lg">Rejoindre par Code</CardTitle>
            <CardDescription className="text-xs">
              Saisissez le code fourni par votre ami pour intégrer son salon.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <form onSubmit={handleJoinByCode} className="space-y-3">
              <input
                type="text"
                required
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
                placeholder="ex: KOB-742"
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 uppercase font-mono tracking-wider font-bold"
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={isJoining}
                className="w-full font-bold text-xs"
              >
                Rejoindre le Duel
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* RÈGLES DE JEU & FAIR-PLAY */}
      <div className="p-6 rounded-3xl bg-koburou-sand-100 border border-koburou-sand-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-koburou-green-900 text-koburou-gold-400 flex-shrink-0">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-koburou-green-950">
              Fair-Play & Chronométrage Synchronisé
            </h4>
            <p className="text-xs text-gray-600 max-w-xl">
              Chaque duel comporte 4 questions d'histoire et de culture de Parakou. Les bonnes réponses les plus rapides rapportent un bonus de vélocité.
            </p>
          </div>
        </div>

        <Badge variant="green" size="md">
          Chrono 15s / question
        </Badge>
      </div>
    </div>
  );
}
