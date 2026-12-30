"use client";

import React from "react";
import Link from "next/link";
import { UserProfile, KOBUROU_LEVELS } from "@/types";
import { getAvatarById } from "@/lib/avatars";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { formatXP } from "@/lib/utils";
import { MapPin, School, Flame, Award, ArrowRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlayerCardProps {
  profile: UserProfile;
}

export function PlayerCard({ profile }: PlayerCardProps) {
  const avatar = getAvatarById(profile.avatar_url || "guerrier-bariba");

  // Calcul du niveau et de la progression vers le prochain niveau
  const currentLevelIndex = KOBUROU_LEVELS.findIndex((l) => l.level === profile.level);
  const currentLevel = KOBUROU_LEVELS[currentLevelIndex !== -1 ? currentLevelIndex : 0];
  const nextLevel = KOBUROU_LEVELS[currentLevelIndex + 1] || null;

  const xpCurrentLevelBase = currentLevel.minXp;
  const xpNextLevelThreshold = nextLevel ? nextLevel.minXp : currentLevel.minXp + 5000;
  const xpNeeded = Math.max(xpNextLevelThreshold - profile.xp, 0);

  const levelProgress = nextLevel
    ? Math.min(
        Math.max(
          ((profile.xp - xpCurrentLevelBase) / (xpNextLevelThreshold - xpCurrentLevelBase)) * 100,
          0
        ),
        100
      )
    : 100;

  return (
    <div className="rounded-3xl bg-gradient-to-br from-koburou-green-900 via-koburou-green-800 to-koburou-green-950 text-white p-5 sm:p-8 shadow-xl border border-koburou-green-700/40 relative overflow-hidden">
      {/* Halo lumineux de fond */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-koburou-gold-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
        {/* Avatar + Infos principales */}
        <div className="flex items-start sm:items-center gap-3.5 sm:gap-5 w-full md:w-auto min-w-0">
          <div className="relative group flex-shrink-0">
            <div
              className={cn(
                "w-16 h-16 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg border-2 border-koburou-gold-400 select-none text-white",
                avatar.bgColor
              )}
            >
              <BrandIcon name={avatar.iconName} className="h-8 w-8 sm:h-12 sm:w-12 text-white" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-koburou-gold-500 text-koburou-dark-900 font-extrabold text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full shadow-md font-sans">
              Niv. {currentLevel.levelNumber}
            </div>
          </div>

          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <h2 className="text-lg sm:text-2xl font-bold font-display tracking-tight text-white truncate max-w-full">
                {profile.username}
              </h2>
              <Badge variant="gold" size="sm">
                {profile.level}
              </Badge>
              {profile.role === "super_admin" && (
                <Badge variant="danger" size="sm">
                  Super Admin
                </Badge>
              )}
            </div>

            <p className="text-xs text-emerald-200 font-medium">
              {avatar.name} • {avatar.title}
            </p>

            <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs text-gray-300 pt-1">
              {profile.district && (
                <span className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg">
                  <MapPin className="h-3.5 w-3.5 text-koburou-gold-400 flex-shrink-0" />
                  <span>#{profile.district}</span>
                </span>
              )}

              {profile.school_or_org && (
                <span className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg max-w-full">
                  <School className="h-3.5 w-3.5 text-emerald-300 flex-shrink-0" />
                  <span className="truncate max-w-[140px] sm:max-w-[180px]">{profile.school_or_org}</span>
                </span>
              )}

              <span className="flex items-center gap-1 bg-amber-500/20 text-amber-300 px-2 py-1 rounded-lg font-bold">
                <Flame className="h-3.5 w-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />
                <span>{profile.streak_days}j de suite</span>
              </span>
            </div>
          </div>
        </div>

        {/* Action Voir Profil / Badges */}
        <div className="w-full md:w-auto flex flex-col sm:flex-row md:flex-col gap-2.5">
          <Link href="/profile" className="w-full">
            <Button
              variant="gold"
              size="sm"
              className="w-full font-bold shadow-gold-glow"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Voir Profil & Badges
            </Button>
          </Link>
          <Link href="/quiz" className="w-full">
            <Button
              variant="outline"
              size="sm"
              className="w-full border-white/30 text-white hover:bg-white/10"
              leftIcon={<Award className="h-4 w-4 text-koburou-gold-400" />}
            >
              Lancer une partie
            </Button>
          </Link>
        </div>
      </div>

      {/* JAUGE DE PROGRESSION D'XP VERS LE PROCHAIN NIVEAU */}
      <div className="mt-6 pt-6 border-t border-white/15 space-y-2">
        <div className="flex flex-wrap items-center justify-between text-xs gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-emerald-200">Total Expérience :</span>
            <span className="font-extrabold text-koburou-gold-300 text-sm font-sans">
              {formatXP(profile.xp)} XP
            </span>
          </div>

          <div className="text-gray-300 text-[11px]">
            {nextLevel ? (
              <span>
                Plus que <strong className="text-koburou-gold-300">{formatXP(xpNeeded)} XP</strong> pour devenir{" "}
                <strong className="text-white">{nextLevel.level}</strong> (Niv. {nextLevel.levelNumber})
              </span>
            ) : (
              <span className="text-koburou-gold-300 font-bold">
                Rang Ultime atteint : Légende Kobourou !
              </span>
            )}
          </div>
        </div>

        <div className="w-full bg-white/10 rounded-full h-3.5 p-0.5 border border-white/20">
          <div
            className="h-full rounded-full bg-gradient-to-r from-koburou-gold-500 via-amber-400 to-yellow-300 transition-all duration-700 ease-out shadow-sm"
            style={{ width: `${Math.round(levelProgress)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
