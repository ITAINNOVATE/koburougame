"use client";

import React from "react";
import { IndividualRank } from "@/app/api/leaderboard/route";
import { getAvatarById } from "@/lib/avatars";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Badge } from "@/components/ui/Badge";
import { formatXP } from "@/lib/utils";
import { Crown, Sparkles, Flame, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface PodiumCardProps {
  topThree: IndividualRank[];
}

export function PodiumCard({ topThree }: PodiumCardProps) {
  if (!topThree || topThree.length < 3) return null;

  // Ordre podium visuel : 2ème (gauche), 1er (centre, plus haut), 3ème (droite)
  const first = topThree[0];
  const second = topThree[1];
  const third = topThree[2];

  const firstAvatar = getAvatarById(first.avatar_url);
  const secondAvatar = getAvatarById(second.avatar_url);
  const thirdAvatar = getAvatarById(third.avatar_url);

  return (
    <div className="pt-6 pb-2">
      <div className="grid grid-cols-3 gap-2 sm:gap-6 items-end max-w-2xl mx-auto">
        {/* 2ÈME PLACE (ARGENT) */}
        <div className="flex flex-col items-center text-center order-1 min-w-0">
          <div className="relative mb-2">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-slate-500 to-slate-700 flex items-center justify-center shadow-md border-2 border-white select-none text-white">
              <BrandIcon name={secondAvatar.iconName} className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            </div>
            <span className="absolute -bottom-2 inset-x-0 mx-auto w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-300 text-slate-800 font-extrabold text-[11px] sm:text-xs flex items-center justify-center border border-white shadow-sm">
              2
            </span>
          </div>

          <div className="font-bold text-xs sm:text-sm text-koburou-green-950 truncate max-w-full px-1">
            {second.username}
          </div>
          <div className="text-[10px] text-gray-500 font-medium truncate max-w-full px-1">
            #{second.district}
          </div>
          <div className="mt-1 font-extrabold text-[11px] sm:text-sm text-koburou-green-800 font-sans whitespace-nowrap">
            {formatXP(second.xp)} XP
          </div>

          {/* Piédestal Argent */}
          <div className="w-full mt-3 h-20 sm:h-24 bg-gradient-to-t from-slate-300 to-slate-100 rounded-t-2xl border-t-2 border-slate-400 flex items-center justify-center">
            <span className="text-slate-500 font-display font-black text-lg sm:text-2xl">
              2nd
            </span>
          </div>
        </div>

        {/* 1ÈRE PLACE (OR) */}
        <div className="flex flex-col items-center text-center order-2 -mt-6 min-w-0">
          <div className="relative mb-2">
            {/* Couronne dorée */}
            <Crown className="h-5 w-5 sm:h-8 sm:w-8 text-koburou-gold-500 drop-shadow-md mx-auto -mb-1 animate-bounce" />

            <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-koburou-gold-400 to-amber-600 flex items-center justify-center shadow-gold-glow border-4 border-white select-none text-koburou-green-950">
              <BrandIcon name={firstAvatar.iconName} className="h-8 w-8 sm:h-12 sm:w-12 text-koburou-green-950" />
            </div>
            <span className="absolute -bottom-2 inset-x-0 mx-auto w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-koburou-gold-500 text-koburou-dark-900 font-black text-xs sm:text-sm flex items-center justify-center border-2 border-white shadow-md">
              1
            </span>
          </div>

          <div className="font-extrabold text-xs sm:text-base text-koburou-green-950 truncate max-w-full px-1">
            {first.username}
          </div>
          <div className="text-[10px] sm:text-[11px] text-koburou-green-700 font-bold truncate max-w-full px-1">
            #{first.district}
          </div>
          <div className="mt-1 font-black text-xs sm:text-base text-koburou-gold-600 font-sans whitespace-nowrap">
            {formatXP(first.xp)} XP
          </div>

          {/* Piédestal Or */}
          <div className="w-full mt-3 h-28 sm:h-36 bg-gradient-to-t from-amber-300 via-amber-200 to-amber-100 rounded-t-2xl border-t-4 border-koburou-gold-400 flex flex-col items-center justify-center shadow-md">
            <span className="text-amber-700 font-display font-black text-xl sm:text-3xl">
              1er
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold text-amber-800 uppercase tracking-widest">
              Légende
            </span>
          </div>
        </div>

        {/* 3ÈME PLACE (BRONZE) */}
        <div className="flex flex-col items-center text-center order-3 min-w-0">
          <div className="relative mb-2">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center shadow-md border-2 border-white select-none text-white">
              <BrandIcon name={thirdAvatar.iconName} className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            </div>
            <span className="absolute -bottom-2 inset-x-0 mx-auto w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-800 text-amber-100 font-extrabold text-[11px] sm:text-xs flex items-center justify-center border border-white shadow-sm">
              3
            </span>
          </div>

          <div className="font-bold text-xs sm:text-sm text-koburou-green-950 truncate max-w-full px-1">
            {third.username}
          </div>
          <div className="text-[10px] text-gray-500 font-medium truncate max-w-full px-1">
            #{third.district}
          </div>
          <div className="mt-1 font-extrabold text-[11px] sm:text-sm text-koburou-green-800 font-sans whitespace-nowrap">
            {formatXP(third.xp)} XP
          </div>

          {/* Piédestal Bronze */}
          <div className="w-full mt-3 h-16 sm:h-20 bg-gradient-to-t from-amber-200 to-amber-100 rounded-t-2xl border-t-2 border-amber-500 flex items-center justify-center">
            <span className="text-amber-800 font-display font-black text-base sm:text-xl">
              3ème
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
