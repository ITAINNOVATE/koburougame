"use client";

import React, { useState } from "react";
import Link from "next/link";
import { OFFICIAL_TOURNAMENTS, Tournament } from "@/lib/tournaments/tournament-data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { 
  Trophy, 
  Calendar, 
  Users, 
  Award, 
  ShieldCheck, 
  Building2, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function TournamentsPage() {
  const [registeredTournaments, setRegisteredTournaments] = useState<string[]>([]);
  const [notification, setNotification] = useState("");

  const handleRegister = (tournId: string, title: string) => {
    if (!registeredTournaments.includes(tournId)) {
      setRegisteredTournaments((prev) => [...prev, tournId]);
      setNotification(`Inscription confirmée pour le ${title} !`);
      setTimeout(() => setNotification(""), 3500);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      {/* BANNIÈRE TOURNOIS */}
      <div className="rounded-3xl bg-gradient-to-r from-yellow-900 via-amber-900 to-koburou-green-950 text-white p-8 sm:p-12 shadow-xl border border-yellow-700/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-koburou-gold-300">
            <Trophy className="h-4 w-4" />
            <span>Compétitions Collectives & Tournois Officiels</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight">
            Les Grands Défis de la Cité des Kobourou
          </h1>
          <p className="text-amber-100 text-sm sm:text-base leading-relaxed">
            Participez aux compétitions trimestrielles inter-quartiers et inter-établissements parrainées par la mairie et les acteurs économiques de Parakou. Remportez des distinctions d’honneur pour votre communauté !
          </p>
        </div>
      </div>

      {notification && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* LISTE DES TOURNOIS ENREGISTRÉS */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-koburou-green-950 font-display">
            Tournois Disponibles & Calendrier
          </h2>
          <span className="text-xs text-gray-500 font-semibold">
            {OFFICIAL_TOURNAMENTS.length} tournois programmés
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OFFICIAL_TOURNAMENTS.map((tourn) => {
            const isRegistered = registeredTournaments.includes(tourn.id);

            return (
              <Card key={tourn.id} className="border-koburou-green-900/15 shadow-card hover:shadow-card-hover flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="gold" size="sm">
                        {tourn.edition}
                      </Badge>
                      <span className="text-xs font-bold text-koburou-green-700 flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        <span>{tourn.participantsCount} / {tourn.maxParticipants} inscrits</span>
                      </span>
                    </div>

                    <CardTitle className="text-xl">{tourn.title}</CardTitle>
                    <CardDescription className="text-xs pt-1 text-gray-500">
                      Organisé par <strong>{tourn.organizer}</strong> • Sponsor : <strong>{tourn.sponsorName}</strong>
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4 pt-1">
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Calendar className="h-4 w-4 text-koburou-gold-600" />
                      <span>Du {new Date(tourn.startDate).toLocaleDateString("fr-FR")} au {new Date(tourn.endDate).toLocaleDateString("fr-FR")}</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200 text-xs text-amber-950 space-y-1">
                      <div className="font-bold flex items-center gap-1.5 text-amber-900">
                        <Award className="h-4 w-4 text-amber-600" />
                        <span>Récompenses d'Excellence :</span>
                      </div>
                      <p className="text-[11px] leading-relaxed">{tourn.prizesDescription}</p>
                    </div>

                    <div className="space-y-1 text-xs text-gray-600">
                      <div className="font-bold text-koburou-green-950">Règles du Tournoi :</div>
                      {tourn.rules.map((rule, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-[11px]">
                          <span>•</span>
                          <span>{rule}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </div>

                <div className="p-5 pt-0 border-t border-gray-100 flex items-center justify-between pt-4">
                  <span className="text-[11px] text-gray-500">
                    Pour : {tourn.targetAudience}
                  </span>

                  {isRegistered ? (
                    <Badge variant="green" size="md">
                      Inscrit ✓
                    </Badge>
                  ) : (
                    <Button
                      variant="gold"
                      size="sm"
                      onClick={() => handleRegister(tourn.id, tourn.title)}
                      className="font-bold text-xs"
                    >
                      S'inscrire au Tournoi
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* CADRE DE MONÉTISATION ÉTHIQUE & PARTENARIATS LOCAUX */}
      <div className="rounded-3xl bg-koburou-sand-100 border border-koburou-sand-300 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <Building2 className="h-6 w-6 text-koburou-green-800" />
          <h3 className="text-lg font-bold text-koburou-green-950 font-display">
            Monétisation Éthique & Partenariats Locaux de Parakou
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-gray-700">
          <div className="p-4 rounded-2xl bg-white border border-gray-200 space-y-1">
            <h4 className="font-bold text-koburou-green-950">Défis Sponsorisés Locaux</h4>
            <p className="text-gray-500">
              Valorisation des artisans du marché Arzèkè, hôtels et restaurants traditionnels de Parakou via des quêtes culturelles.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-gray-200 space-y-1">
            <h4 className="font-bold text-koburou-green-950">Partenariats Scolaires</h4>
            <p className="text-gray-500">
              Formules éducatives mises à disposition des collèges et lycées pour des journées d'immersion patrimoniale.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-gray-200 space-y-1">
            <h4 className="font-bold text-koburou-green-950">Protection des Joueurs</h4>
            <p className="text-gray-500">
              Strict respect de la vie privée des mineurs, aucune publicité invasive, aucun mécanisme de pari ou d'aléa financier.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
