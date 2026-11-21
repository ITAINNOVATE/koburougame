"use client";

import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { HelpCircle, MapPin, Camera, Swords, Trophy, ArrowRight } from "lucide-react";

interface ActivityItem {
  id: string;
  mode: "quiz" | "explore" | "mystery" | "duel";
  title: string;
  result: string;
  xpEarned: number;
  timeAgo: string;
}

export function RecentActivity() {
  const activities: ActivityItem[] = [
    {
      id: "act-1",
      mode: "quiz",
      title: "Quiz Histoire & Royaumes de Parakou",
      result: "5/5 bonnes réponses (100%)",
      xpEarned: 250,
      timeAgo: "Il y a 2 heures",
    },
    {
      id: "act-2",
      mode: "explore",
      title: "Exploration du Monument Kobourou",
      result: "Énigme GPS résolue",
      xpEarned: 150,
      timeAgo: "Hier",
    },
    {
      id: "act-3",
      mode: "mystery",
      title: "Photo Mystère : Gare OCBN de Parakou",
      result: "Découvert en 3 révélations",
      xpEarned: 120,
      timeAgo: "Il y a 2 jours",
    },
    {
      id: "act-4",
      mode: "duel",
      title: "Duel amical contre Karim229",
      result: "Victoire (850 pts vs 720 pts)",
      xpEarned: 180,
      timeAgo: "Il y a 3 jours",
    },
  ];

  const iconMap = {
    quiz: HelpCircle,
    explore: MapPin,
    mystery: Camera,
    duel: Swords,
  };

  const colorMap = {
    quiz: "text-emerald-700 bg-emerald-50",
    explore: "text-amber-700 bg-amber-50",
    mystery: "text-cyan-700 bg-cyan-50",
    duel: "text-rose-700 bg-rose-50",
  };

  return (
    <Card className="border-koburou-green-900/10 shadow-md">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-lg">Historique Récent</CardTitle>
          <CardDescription className="text-xs">
            Vos dernières parties et explorations culturelles enregistrées.
          </CardDescription>
        </div>
        <Link href="/profile" className="text-xs font-bold text-koburou-green-800 hover:underline flex items-center gap-1">
          <span>Tout voir</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="space-y-3 pt-1">
        {activities.map((item) => {
          const Icon = iconMap[item.mode];
          return (
            <div
              key={item.id}
              className="p-3 rounded-2xl border border-gray-100 hover:border-koburou-green-200 transition-colors flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${colorMap[item.mode]}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-koburou-green-950">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[11px] text-gray-500">
                    <span>{item.result}</span>
                    <span>•</span>
                    <span>{item.timeAgo}</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-extrabold text-koburou-green-800 bg-koburou-green-100/70 px-2 py-0.5 rounded-lg">
                  +{item.xpEarned} XP
                </span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
