"use client";

import React from "react";
import { DistrictRank } from "@/app/api/leaderboard/route";
import { Badge } from "@/components/ui/Badge";
import { formatXP } from "@/lib/utils";
import { MapPin, Users, Award, Trophy } from "lucide-react";

interface DistrictLeaderboardProps {
  districts: DistrictRank[];
}

export function DistrictLeaderboard({ districts }: DistrictLeaderboardProps) {
  const maxXP = districts.length > 0 ? districts[0].total_xp : 1;

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl bg-gradient-to-r from-koburou-green-900 to-koburou-green-800 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
        <div>
          <h3 className="font-bold text-base sm:text-lg font-display flex items-center gap-2">
            <Trophy className="h-5 w-5 text-koburou-gold-400" />
            <span>Fierté des Quartiers de Parakou</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Les points d'XP de chaque habitant s'accumulent pour faire triompher leur quartier.
          </p>
        </div>
        <Badge variant="gold" size="sm">
          {districts.length} Quartiers en compétition
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {districts.map((d) => {
          const percentage = Math.round((d.total_xp / maxXP) * 100);

          return (
            <div
              key={d.district}
              className="p-4 rounded-2xl border border-gray-200 bg-white hover:border-koburou-gold-400 transition-all shadow-sm space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-xl flex items-center justify-center font-display font-black text-xs ${
                      d.rank === 1
                        ? "bg-koburou-gold-500 text-koburou-dark-900"
                        : d.rank === 2
                        ? "bg-slate-300 text-slate-800"
                        : d.rank === 3
                        ? "bg-amber-700 text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    #{d.rank}
                  </span>
                  <div>
                    <h4 className="font-bold text-sm text-koburou-green-950 flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-koburou-green-700" />
                      <span>Quartier {d.district}</span>
                    </h4>
                    <div className="text-[11px] text-gray-500 flex items-center gap-2">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{d.player_count} joueurs actifs</span>
                      </span>
                      <span>•</span>
                      <span>Champion : <strong className="text-koburou-green-900">{d.top_player}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-black text-koburou-green-900 font-sans">
                    {formatXP(d.total_xp)} XP
                  </div>
                  <div className="text-[10px] text-koburou-gold-700 font-semibold">
                    {d.badge_count} badges collectés
                  </div>
                </div>
              </div>

              {/* JAUGE VISUELLE DE FORCE DU QUARTIER */}
              <div className="w-full bg-koburou-sand-200 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-koburou-green-600 via-koburou-gold-500 to-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
