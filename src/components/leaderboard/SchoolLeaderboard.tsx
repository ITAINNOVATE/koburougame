"use client";

import React from "react";
import { SchoolRank } from "@/app/api/leaderboard/route";
import { Badge } from "@/components/ui/Badge";
import { formatXP } from "@/lib/utils";
import { School, Users, GraduationCap, Trophy } from "lucide-react";

interface SchoolLeaderboardProps {
  schools: SchoolRank[];
}

export function SchoolLeaderboard({ schools }: SchoolLeaderboardProps) {
  const maxXP = schools.length > 0 ? schools[0].total_xp : 1;

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
        <div>
          <h3 className="font-bold text-base sm:text-lg font-display flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-koburou-gold-400" />
            <span>Tournoi des Établissements & Universités</span>
          </h3>
          <p className="text-xs text-blue-100">
            L'excellence académique et la culture générale portées par la jeunesse étudiante de Parakou.
          </p>
        </div>
        <Badge variant="gold" size="sm">
          Universités & Lycées
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {schools.map((s) => {
          const percentage = Math.round((s.total_xp / maxXP) * 100);

          return (
            <div
              key={s.school_name}
              className="p-4 rounded-2xl border border-gray-200 bg-white hover:border-blue-400 transition-all shadow-xs space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-xl flex items-center justify-center font-display font-black text-xs ${
                      s.rank === 1
                        ? "bg-koburou-gold-500 text-koburou-dark-900"
                        : s.rank === 2
                        ? "bg-slate-300 text-slate-800"
                        : s.rank === 3
                        ? "bg-amber-700 text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    #{s.rank}
                  </span>
                  <div>
                    <h4 className="font-bold text-sm text-koburou-green-950 flex items-center gap-1.5">
                      <School className="h-4 w-4 text-blue-700" />
                      <span>{s.school_name}</span>
                    </h4>
                    <div className="text-[11px] text-gray-500 flex items-center gap-2">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{s.student_count} élèves / étudiants</span>
                      </span>
                      <span>•</span>
                      <span>Major : <strong className="text-koburou-green-900">{s.top_student}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-black text-koburou-green-900 font-sans">
                    {formatXP(s.total_xp)} XP
                  </div>
                </div>
              </div>

              <div className="w-full bg-blue-50 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-500"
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
