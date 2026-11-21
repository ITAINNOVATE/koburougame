"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { DuelLobby } from "@/components/duels/DuelLobby";
import { DuelArena } from "@/components/duels/DuelArena";
import { DuelResults } from "@/components/duels/DuelResults";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AlertCircle } from "lucide-react";

export default function ActiveDuelRoomPage() {
  const params = useParams();
  const router = useRouter();
  const duelId = params.duelId as string;

  const { profile, updateProfile } = useAuth();
  const currentUserId = profile?.id || "demo-player-001";

  const [duelState, setDuelState] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchDuelState = async () => {
    try {
      const res = await fetch(`/api/duels/state?duelId=${duelId}&userId=${currentUserId}`);
      const data = await res.json();
      if (data.success && data.duel) {
        setDuelState(data.duel);
      } else {
        setError(data.error || "Partie de duel introuvable.");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDuelState();

    // Polling régulier pour synchronisation temps réel
    pollIntervalRef.current = setInterval(() => {
      fetchDuelState();
    }, 1500);

    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
    };
  }, [duelId, currentUserId]);

  const handleAnswerSubmit = async (selectedOptionId: string, timeTaken: number) => {
    try {
      const res = await fetch("/api/duels/submit-round", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          duelId,
          userId: currentUserId,
          selectedOptionId,
          timeTakenSeconds: timeTaken,
        }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.duel) {
          setDuelState(data.duel);
        }
        // Si duel terminé, mettre à jour le profil du joueur
        if (data.duel?.status === "finished" && profile) {
          const isWinner = data.duel.winnerId === currentUserId;
          await updateProfile({
            xp: profile.xp + data.pointsEarned,
            games_played: profile.games_played + 1,
            total_victories: isWinner ? profile.total_victories + 1 : profile.total_victories,
          });
        }
        return data;
      }
    } catch (e) {
      console.error(e);
    }
    return null;
  };

  if (isLoading && !duelState) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="text-center space-y-2 animate-pulse text-gray-500 font-bold text-sm">
          Connexion au salon de duel de Parakou...
        </div>
      </div>
    );
  }

  if (error || !duelState) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-6">
          <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-2" />
          <CardTitle>Salon Introuvable</CardTitle>
          <p className="text-xs text-gray-500 mt-2 mb-4">{error || "Cette partie n'existe plus ou est expirée."}</p>
          <Button variant="primary" size="sm" onClick={() => router.push("/duels")}>
            Retourner aux Duels
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {duelState.status === "waiting" && (
        <DuelLobby duel={duelState} currentUserId={currentUserId} />
      )}

      {duelState.status === "active" && (
        <DuelArena
          duel={duelState}
          currentUserId={currentUserId}
          onAnswerSubmit={handleAnswerSubmit}
        />
      )}

      {duelState.status === "finished" && (
        <DuelResults duel={duelState} currentUserId={currentUserId} />
      )}
    </div>
  );
}
