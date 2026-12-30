"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getAvatarById } from "@/lib/avatars";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Swords, Copy, Check, Users, Sparkles, MapPin } from "lucide-react";

interface DuelLobbyProps {
  duel: any;
  currentUserId: string;
}

export function DuelLobby({ duel, currentUserId }: DuelLobbyProps) {
  const [copied, setCopied] = useState(false);

  const creatorAvatar = getAvatarById(duel.creator.avatar_url);
  const opponentAvatar = duel.opponent ? getAvatarById(duel.opponent.avatar_url) : null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(duel.inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <Card className="border-koburou-green-900/15 shadow-xl text-center p-6 sm:p-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-red-700 text-white flex items-center justify-center mx-auto mb-4 shadow-md">
          <Swords className="h-8 w-8" />
        </div>

        <Badge variant="gold" size="sm" className="mb-2">
          Salon Multijoueur en Direct
        </Badge>

        <CardTitle className="text-2xl font-extrabold text-koburou-green-950 font-display">
          En Attente de l’Adversaire
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm text-gray-600 max-w-sm mx-auto pt-1">
          Partagez le code d'invitation ci-dessous avec un ami pour lancer le duel face-à-face sur Parakou.
        </CardDescription>

        {/* CODE D'INVITATION AVEC BOUTON COPIER */}
        <div className="my-6 p-4 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300 max-w-xs mx-auto space-y-2">
          <span className="text-[10px] uppercase font-extrabold tracking-widest text-gray-500 block">
            Code d'invitation privé
          </span>
          <div className="text-3xl font-black font-mono tracking-widest text-koburou-green-950">
            {duel.inviteCode}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyCode}
            className="w-full text-xs font-bold gap-1.5"
            leftIcon={copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          >
            {copied ? "Code copié !" : "Copier le code"}
          </Button>
        </div>

        {/* FACE-À-FACE DES JOUEURS DANS LE LOBBY */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 items-center">
          {/* Joueur 1 (Créateur) */}
          <div className="p-3 rounded-2xl bg-white border border-gray-200 flex flex-col items-center text-center space-y-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-koburou-green-700 to-koburou-green-900 flex items-center justify-center shadow-sm text-white">
              <BrandIcon name={creatorAvatar.iconName} className="h-6 w-6 text-white" />
            </div>
            <div className="font-bold text-xs text-koburou-green-950 truncate max-w-full px-1">
              {duel.creator.username}
            </div>
            <span className="text-[10px] text-koburou-green-700 font-semibold">
              #{duel.creator.district}
            </span>
            <Badge variant="green" size="sm" className="text-[10px]">
              Prêt ✓
            </Badge>
          </div>

          {/* Joueur 2 (Opposant ou en attente) */}
          <div className="p-3 rounded-2xl border flex flex-col items-center text-center space-y-1 bg-gray-50/70 border-dashed border-gray-300 min-w-0">
            {duel.opponent && opponentAvatar ? (
              <>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center shadow-sm text-white">
                  <BrandIcon name={opponentAvatar.iconName} className="h-6 w-6 text-white" />
                </div>
                <div className="font-bold text-xs text-koburou-green-950 truncate max-w-full px-1">
                  {duel.opponent.username}
                </div>
                <span className="text-[10px] text-amber-700 font-semibold">
                  #{duel.opponent.district}
                </span>
                <Badge variant="green" size="sm" className="text-[10px]">
                  Prêt ✓
                </Badge>
              </>
            ) : (
              <>
                <div className="w-12 h-12 rounded-xl bg-gray-200 text-gray-400 flex items-center justify-center text-xl animate-pulse">
                  ?
                </div>
                <div className="text-xs font-semibold text-gray-400">En attente...</div>
                <span className="text-[10px] text-gray-400">Adversaire</span>
                <span className="text-[10px] text-koburou-gold-700 font-bold animate-pulse">
                  Connexion...
                </span>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
