"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { QUIZ_CATEGORIES } from "@/lib/quiz/questions-data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  Crown,
  MapPin,
  Coins,
  Utensils,
  BookOpen,
  Sparkles,
  ArrowRight,
  Timer,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

export default function QuizCategoriesPage() {
  const [liveCounts, setLiveCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("/api/quiz/questions")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.questions)) {
          const counts: Record<string, number> = {};
          for (const q of data.questions) {
            counts[q.categorySlug] = (counts[q.categorySlug] || 0) + 1;
          }
          setLiveCounts(counts);
        }
      })
      .catch(() => {});
  }, []);

  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Crown,
    MapPin,
    Coins,
    Utensils,
    BookOpen,
  };

  const totalQuestions = QUIZ_CATEGORIES.reduce(
    (acc, c) => acc + (liveCounts[c.slug] ?? c.question_count ?? 0),
    0
  );

  return (
    <div className="min-h-screen py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 sm:space-y-10">
      {/* BANNIÈRE D'ACCUEIL DU MODE QUIZ */}
      <div className="rounded-3xl bg-gradient-to-r from-koburou-green-900 via-koburou-green-800 to-koburou-green-950 text-white p-6 sm:p-12 shadow-xl border border-koburou-green-700/50 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-koburou-gold-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Moteur de Quiz Officiel Kobourou • {totalQuestions} Questions Vérifiées</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight">
            Le Savoir se Joue. Choisissez Votre Thème.
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
            Testez vos connaissances sur le royaume des Akpaki, le Musée de Plein Air, la Place Bio Guéra, le Marché Arzèkè, le Sokuru, le Wagashi et les expressions en Baatonu ou Dendi. Contenus vérifiés d&apos;après <strong>Explore Parakou</strong> et la <strong>Mairie de Parakou</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 pt-2 text-xs text-gray-300">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Timer className="h-4 w-4 text-koburou-gold-400" />
              <span>Chronomètre 20s / question</span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              <span>Validation serveur anti-triche</span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Bonus de rapidité inclus</span>
            </span>
          </div>
        </div>
      </div>

      {/* GRILLE DES CATÉGORIES */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-koburou-green-950 font-display">
            Thématiques Disponibles
          </h2>
          <span className="text-xs text-gray-500 font-semibold">
            {QUIZ_CATEGORIES.length} catégories • {totalQuestions} questions
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {QUIZ_CATEGORIES.map((category) => {
            const Icon = iconMap[category.icon] || HelpCircle;
            const count = liveCounts[category.slug] ?? category.question_count ?? 0;

            return (
              <Link key={category.id} href={`/quiz/${category.slug}`} className="group">
                <Card interactive className="h-full flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="p-3.5 rounded-2xl text-white shadow-md transition-transform group-hover:scale-105"
                        style={{ backgroundColor: category.color }}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="gold" size="sm">
                        {count} Question{count > 1 ? "s" : ""}
                      </Badge>
                    </div>

                    <CardTitle className="text-xl group-hover:text-koburou-gold-600 transition-colors">
                      {category.name}
                    </CardTitle>
                    <CardDescription className="pt-2 text-sm leading-relaxed">
                      {category.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="pt-2">
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-koburou-green-800 group-hover:text-koburou-gold-700">
                      <span>Lancer la partie</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
