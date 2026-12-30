"use client";

import React from "react";
import { IndividualRank } from "@/app/api/leaderboard/route";
import { getAvatarById } from "@/lib/avatars";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Badge } from "@/components/ui/Badge";
import { formatXP } from "@/lib/utils";
import { Flame, MapPin, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeaderboardTableProps {
  ranks: IndividualRank[];
  currentUserId?: string;
}

export function LeaderboardTable({ ranks, currentUserId }: LeaderboardTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-koburou-green-900/10 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-koburou-sand-100 text-xs uppercase tracking-wider text-gray-600 font-bold border-b border-gray-200">
            <tr>
              <th scope="col" className="py-3.5 pl-4 pr-2 text-center w-14">
                Rang
              </th>
              <th scope="col" className="py-3.5 px-4">
                Joueur
              </th>
              <th scope="col" className="py-3.5 px-4 hidden sm:table-cell">
                Quartier
              </th>
              <th scope="col" className="py-3.5 px-4 hidden md:table-cell">
                Niveau
              </th>
              <th scope="col" className="py-3.5 px-4 text-center hidden sm:table-cell">
                <span className="inline-flex items-center justify-center gap-1">
                  <span>Série</span>
                  <Flame className="h-3.5 w-3.5 text-amber-500" />
                </span>
              </th>
              <th scope="col" className="py-3.5 pr-6 pl-4 text-right">
                Points XP
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {ranks.map((player) => {
              const isCurrentUser = player.id === currentUserId;
              const avatar = getAvatarById(player.avatar_url);

              return (
                <tr
                  key={player.id}
                  className={cn(
                    "transition-colors hover:bg-koburou-sand-50",
                    isCurrentUser && "bg-koburou-gold-50/70 font-semibold ring-1 ring-koburou-gold-300"
                  )}
                >
                  {/* RANG */}
                  <td className="py-4 pl-4 pr-2 text-center font-display font-extrabold text-sm text-gray-700">
                    #{player.rank}
                  </td>

                  {/* JOUEUR & AVATAR */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center flex-shrink-0 shadow-sm text-white",
                          avatar.bgColor
                        )}
                      >
                        <BrandIcon name={avatar.iconName} className="h-4 w-4 text-white" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-koburou-green-950 flex items-center gap-1.5">
                          <span className="truncate max-w-[125px] sm:max-w-none">{player.username}</span>
                          {isCurrentUser && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-koburou-gold-400 text-koburou-dark-900 font-bold flex-shrink-0">
                              Vous
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-gray-500 sm:hidden">
                          #{player.district}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* QUARTIER */}
                  <td className="py-4 px-4 hidden sm:table-cell">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-koburou-green-800 bg-koburou-green-50 px-2 py-0.5 rounded-lg border border-koburou-green-200">
                      <MapPin className="h-3 w-3 text-koburou-green-600" />
                      <span>#{player.district}</span>
                    </span>
                  </td>

                  {/* NIVEAU */}
                  <td className="py-4 px-4 hidden md:table-cell">
                    <Badge variant="green" size="sm">
                      {player.level}
                    </Badge>
                  </td>

                  {/* SÉRIE */}
                  <td className="py-4 px-4 text-center hidden sm:table-cell">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg">
                      <Flame className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                      <span>{player.streak_days}j</span>
                    </span>
                  </td>

                  {/* POINTS XP */}
                  <td className="py-4 pr-6 pl-4 text-right">
                    <span className="font-extrabold text-sm text-koburou-green-900 font-sans">
                      {formatXP(player.xp)} XP
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
