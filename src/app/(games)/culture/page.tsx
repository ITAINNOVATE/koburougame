"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CULTURE_ITEMS, PARAKOU_LEXICON, CultureItem } from "@/lib/culture/culture-data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { 
  BookOpen, 
  Utensils, 
  Languages, 
  Sparkles, 
  Crown, 
  Scissors, 
  Volume2, 
  MapPin, 
  CheckCircle2 
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function CulturePage() {
  const [activeTab, setActiveTab] = useState<"all" | "gastronomie" | "langues" | "traditions" | "artisanat">("all");
  const [lexiconSearch, setLexiconSearch] = useState("");

  const filteredItems = CULTURE_ITEMS.filter(
    (item) => activeTab === "all" || item.category === activeTab
  );

  const filteredLexicon = PARAKOU_LEXICON.filter(
    (w) =>
      w.french.toLowerCase().includes(lexiconSearch.toLowerCase()) ||
      w.baatonu.toLowerCase().includes(lexiconSearch.toLowerCase()) ||
      w.dendi.toLowerCase().includes(lexiconSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      {/* BANNIÈRE CULTURE & SAVOIRS */}
      <div className="rounded-3xl bg-gradient-to-r from-orange-900 via-amber-900 to-koburou-green-950 text-white p-8 sm:p-12 shadow-xl border border-orange-800/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-amber-300">
            <BookOpen className="h-4 w-4" />
            <span>Culture & Savoirs du Borgou</span>
            <span className="text-white/40">|</span>
            <span className="text-amber-200">Patrimoine Vivant de Parakou</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight">
            Traditions, Gastronomie et Langues de la Cité
          </h1>
          <p className="text-amber-100 text-sm sm:text-base leading-relaxed">
            Plongez dans les trésors authentiques de Parakou : du secret de fabrication du Wagashi aux expressions quotidiennes en Baatonu et en Dendi, validées par des contributeurs locaux.
          </p>
        </div>
      </div>

      {/* SÉLECTEUR D'ONGLETS */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-3 overflow-x-auto no-scrollbar text-xs">
        <button
          onClick={() => setActiveTab("all")}
          className={cn(
            "px-4 py-2 rounded-xl font-bold transition whitespace-nowrap flex-shrink-0",
            activeTab === "all"
              ? "bg-koburou-green-800 text-white shadow-sm"
              : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
          )}
        >
          Tous les Savoirs
        </button>

        <button
          onClick={() => setActiveTab("gastronomie")}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold transition whitespace-nowrap flex-shrink-0",
            activeTab === "gastronomie"
              ? "bg-amber-600 text-white shadow-sm"
              : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
          )}
        >
          <Utensils className="h-3.5 w-3.5" />
          <span>Gastronomie du Borgou</span>
        </button>

        <button
          onClick={() => setActiveTab("langues")}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold transition whitespace-nowrap flex-shrink-0",
            activeTab === "langues"
              ? "bg-indigo-700 text-white shadow-sm"
              : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
          )}
        >
          <Languages className="h-3.5 w-3.5" />
          <span>Langues (Baatonu & Dendi)</span>
        </button>

        <button
          onClick={() => setActiveTab("traditions")}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold transition whitespace-nowrap flex-shrink-0",
            activeTab === "traditions"
              ? "bg-rose-700 text-white shadow-sm"
              : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
          )}
        >
          <Crown className="h-3.5 w-3.5" />
          <span>Fêtes & Traditions</span>
        </button>

        <button
          onClick={() => setActiveTab("artisanat")}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold transition whitespace-nowrap flex-shrink-0",
            activeTab === "artisanat"
              ? "bg-teal-700 text-white shadow-sm"
              : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
          )}
        >
          <Scissors className="h-3.5 w-3.5" />
          <span>Métiers & Artisanat</span>
        </button>
      </div>

      {/* SECTION LEXIQUE DES LANGUES SI ONGLET LANGUES OU ALL */}
      {(activeTab === "all" || activeTab === "langues") && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-koburou-green-950 font-display flex items-center gap-2">
                <Languages className="h-5 w-5 text-indigo-700" />
                <span>Lexique Bilingue : Baatonu & Dendi</span>
              </h2>
              <p className="text-xs text-gray-500">
                Les expressions de salutation et de courtoisie les plus usitées dans les ruelles de Parakou.
              </p>
            </div>
            <Badge variant="gold" size="sm">
              Guide Phonétique
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLexicon.map((word, idx) => (
              <Card key={idx} className="border-indigo-100 hover:border-indigo-300 transition shadow-sm">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                    <span className="font-bold text-sm text-koburou-green-950">
                      {word.french}
                    </span>
                    <Volume2 className="h-4 w-4 text-indigo-600" />
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 font-semibold">Baatonu :</span>
                      <span className="font-extrabold text-indigo-900">{word.baatonu}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 font-semibold">Dendi :</span>
                      <span className="font-extrabold text-amber-900">{word.dendi}</span>
                    </div>
                    <div className="pt-1 text-[10px] text-gray-400 italic">
                      Prononciation : {word.phonetic}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* CARTES CULTURELLES DÉTAILLÉES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className="border-koburou-green-900/10 shadow-card hover:shadow-card-hover overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative h-52 w-full">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 right-3">
                  <Badge variant="gold" size="sm" className="shadow-md">
                    {item.badgeTag}
                  </Badge>
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="text-[11px] font-bold text-koburou-green-700 uppercase tracking-wider">
                  {item.origin}
                </div>
                <h3 className="text-lg font-bold text-koburou-green-950 font-display">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-gray-600">
                  {item.subtitle}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed pt-1">
                  {item.description}
                </p>

                <div className="pt-3 space-y-1 border-t border-gray-100">
                  {item.details.map((d, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-gray-700">
                      <CheckCircle2 className="h-3.5 w-3.5 text-koburou-green-600 flex-shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
