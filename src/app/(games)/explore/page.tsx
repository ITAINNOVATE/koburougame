"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  PARAKOU_LOCATIONS,
  EXPLORATION_CIRCUITS,
  ExplorePlace,
  ExplorationCircuit,
} from "@/lib/explore/locations-data";
import { LocationModal } from "@/components/explore/LocationModal";
import { useAuth } from "@/context/AuthContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import {
  Compass,
  MapPin,
  Map,
  List,
  CheckCircle2,
  Navigation,
  Crosshair,
  Award,
  Target,
  QrCode,
  HelpCircle,
  Sparkles,
  Flag,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Import dynamique du composant Leaflet sans SSR
const ParakouMap = dynamic(() => import("@/components/map/ParakouMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[380px] sm:h-[520px] rounded-3xl bg-koburou-sand-200 border-2 border-koburou-green-900/10 flex items-center justify-center text-sm font-semibold text-gray-500 animate-pulse">
      Chargement de la carte de Parakou...
    </div>
  ),
});

const DISCOVERED_KEY = "koburou_discovered_places";
const CLAIMED_CIRCUITS_KEY = "koburou_claimed_circuits";

export default function ExplorePage() {
  const { profile, updateProfile } = useAuth();

  const [viewMode, setViewMode] = useState<"missions" | "map" | "list">("missions");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLocation, setSelectedLocation] = useState<ExplorePlace | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<"details" | "gps" | "qr" | "riddle">("details");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lieux & missions validés
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const [claimedCircuitIds, setClaimedCircuitIds] = useState<string[]>([]);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsActive, setGpsActive] = useState(false);
  const [gpsMessage, setGpsMessage] = useState<string | null>(null);
  const [circuitNotice, setCircuitNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DISCOVERED_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setDiscoveredIds(parsed);
      }
      const savedCircuits = window.localStorage.getItem(CLAIMED_CIRCUITS_KEY);
      if (savedCircuits) {
        const parsed = JSON.parse(savedCircuits);
        if (Array.isArray(parsed)) setClaimedCircuitIds(parsed);
      }
    } catch {
      // Navigation privée
    }
  }, []);

  const handleOpenLocation = useCallback(
    (loc: ExplorePlace, initialTab: "details" | "gps" | "qr" | "riddle" = "details") => {
      setSelectedLocation(loc);
      setModalInitialTab(initialTab);
      setIsModalOpen(true);
    },
    []
  );

  const handleUnlockSuccess = useCallback(
    async (locationId: string, points: number) => {
      if (!discoveredIds.includes(locationId)) {
        const updated = [...discoveredIds, locationId];
        setDiscoveredIds(updated);
        try {
          window.localStorage.setItem(DISCOVERED_KEY, JSON.stringify(updated));
        } catch {
          // Ignorer
        }

        if (profile) {
          await updateProfile({
            xp: profile.xp + points,
          });
        }
      }
    },
    [discoveredIds, profile, updateProfile]
  );

  const handleClaimCircuitBonus = async (circuit: ExplorationCircuit) => {
    if (claimedCircuitIds.includes(circuit.id)) return;
    const isComplete = circuit.locationIds.every((id) => discoveredIds.includes(id));
    if (!isComplete) return;

    const updated = [...claimedCircuitIds, circuit.id];
    setClaimedCircuitIds(updated);
    try {
      window.localStorage.setItem(CLAIMED_CIRCUITS_KEY, JSON.stringify(updated));
    } catch {
      // Ignorer
    }

    if (profile) {
      await updateProfile({ xp: profile.xp + circuit.bonusXp });
    }

    setCircuitNotice(
      `Parcours « ${circuit.title} » récompensé ! +${circuit.bonusXp} XP bonus attribués (${circuit.badgeLabel}).`
    );
    setTimeout(() => setCircuitNotice(null), 5000);
  };

  const handleToggleGPS = () => {
    setGpsMessage(null);
    if (!gpsActive) {
      if (typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            setUserCoords({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            });
            setGpsActive(true);
          },
          () => {
            setGpsMessage(
              "Géolocalisation indisponible. Vous pouvez valider toutes les missions via les énigmes culturelles ou les QR codes !"
            );
          },
          { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
        );
      } else {
        setGpsMessage("Votre navigateur ne prend pas en charge le GPS. Utilisez les énigmes ou codes QR !");
      }
    } else {
      setUserCoords(null);
      setGpsActive(false);
    }
  };

  const categories = [
    { id: "all", label: "Toutes les Missions" },
    { id: "monument", label: "Monuments" },
    { id: "culture", label: "Patrimoine" },
    { id: "histoire", label: "Histoire Royale" },
    { id: "gastronomie", label: "Marchés & Terroir" },
    { id: "nature", label: "Nature" },
  ];

  const filteredLocations = useMemo(
    () =>
      PARAKOU_LOCATIONS.filter(
        (loc) => selectedCategory === "all" || loc.category === selectedCategory
      ),
    [selectedCategory]
  );

  const discoveryPercentage = Math.round(
    (discoveredIds.length / PARAKOU_LOCATIONS.length) * 100
  );

  const totalMissionXpAvailable = PARAKOU_LOCATIONS.reduce((sum, l) => sum + l.points_reward, 0);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* BANNIÈRE D'ACCUEIL EXPLORE PARAKOU + MISSIONS */}
      <div className="rounded-3xl bg-gradient-to-r from-koburou-green-900 via-koburou-green-800 to-koburou-green-950 text-white p-6 sm:p-10 shadow-xl border border-koburou-green-700/50 relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-koburou-gold-300">
              <Compass className="h-4 w-4 text-koburou-gold-400" />
              <span>Explore Parakou • Carte & Missions de Terrain</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold font-display leading-tight">
              Accomplissez les Missions d&apos;Exploration de Parakou
            </h1>
            <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
              Partez à la conquête des <strong>{PARAKOU_LOCATIONS.length} sites emblématiques</strong> de Parakou. Chaque mission peut être validée sur place par <strong>GPS</strong>, par <strong>Code QR</strong> ou à distance en résolvant <strong>l&apos;énigme officielle</strong>.
            </p>

            {/* Progression globale des missions */}
            <div className="pt-2 max-w-md space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-200">
                <span>
                  Missions validées : {discoveredIds.length} / {PARAKOU_LOCATIONS.length}
                </span>
                <span className="font-bold text-koburou-gold-300">{discoveryPercentage}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden border border-white/20">
                <div
                  className="h-full bg-gradient-to-r from-koburou-gold-400 to-amber-300 rounded-full transition-all duration-700"
                  style={{ width: `${discoveryPercentage}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:w-72 flex-shrink-0">
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-center">
              <div className="text-2xl font-black text-koburou-gold-400 font-sans">
                {PARAKOU_LOCATIONS.length}
              </div>
              <div className="text-[11px] text-emerald-100 font-semibold">Missions Lieux</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-center">
              <div className="text-2xl font-black text-koburou-gold-400 font-sans">
                {EXPLORATION_CIRCUITS.length}
              </div>
              <div className="text-[11px] text-emerald-100 font-semibold">Parcours Bonus</div>
            </div>
            <div className="col-span-2 p-3 rounded-2xl bg-koburou-gold-500/20 border border-koburou-gold-400/30 text-center">
              <div className="text-xs font-bold text-koburou-gold-300">
                Jusqu&apos;à +{totalMissionXpAvailable + 1000} XP à remporter
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* NOTIFICATIONS INLINE */}
      {circuitNotice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <Award className="h-5 w-5 text-emerald-600 flex-shrink-0" />
          <span>{circuitNotice}</span>
        </div>
      )}

      {gpsMessage && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-3">
          <span>{gpsMessage}</span>
          <button
            onClick={() => setGpsMessage(null)}
            className="font-bold text-amber-800 hover:underline flex-shrink-0"
          >
            Fermer
          </button>
        </div>
      )}

      {/* BARRE D'ONGLETS : MISSIONS | CARTE | FICHES + FILTRES */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Sélecteur de vue principal */}
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300 w-full sm:w-auto">
            <button
              onClick={() => setViewMode("missions")}
              className={cn(
                "flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition",
                viewMode === "missions"
                  ? "bg-koburou-green-800 text-white shadow-sm"
                  : "text-gray-600 hover:text-koburou-green-950"
              )}
            >
              <Target className="h-4 w-4" />
              <span>Missions ({PARAKOU_LOCATIONS.length})</span>
            </button>
            <button
              onClick={() => setViewMode("map")}
              className={cn(
                "flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition",
                viewMode === "map"
                  ? "bg-koburou-green-800 text-white shadow-sm"
                  : "text-gray-600 hover:text-koburou-green-950"
              )}
            >
              <Map className="h-4 w-4" />
              <span>Carte</span>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition",
                viewMode === "list"
                  ? "bg-koburou-green-800 text-white shadow-sm"
                  : "text-gray-600 hover:text-koburou-green-950"
              )}
            >
              <List className="h-4 w-4" />
              <span>Fiches</span>
            </button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleToggleGPS}
            className={cn(
              "text-xs font-bold gap-1.5",
              gpsActive && "border-blue-600 text-blue-700 bg-blue-50"
            )}
            leftIcon={<Crosshair className="h-4 w-4 text-blue-600" />}
          >
            {gpsActive ? "GPS Actif" : "Activer mon GPS (facultatif)"}
          </Button>
        </div>

        {/* Filtres de catégories */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "px-3 py-2 rounded-xl font-bold whitespace-nowrap transition-all flex-shrink-0",
                selectedCategory === cat.id
                  ? "bg-koburou-gold-500 text-koburou-dark-900 shadow-sm"
                  : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* VUE 1 : MISSIONS D'EXPLORATION INTÉGRÉES */}
      {viewMode === "missions" && (
        <div className="space-y-8">
          {/* Parcours Thématiques Multi-Lieux */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-extrabold text-koburou-green-950 font-display flex items-center gap-2">
                <Flag className="h-5 w-5 text-koburou-gold-600" />
                <span>Parcours Thématiques Bonus</span>
              </h2>
              <span className="text-xs text-gray-500 font-semibold">
                Complétez les étapes pour gagner l&apos;XP bonus
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EXPLORATION_CIRCUITS.map((circuit) => {
                const doneCount = circuit.locationIds.filter((id) =>
                  discoveredIds.includes(id)
                ).length;
                const total = circuit.locationIds.length;
                const pct = Math.round((doneCount / total) * 100);
                const isCompleted = doneCount === total;
                const isClaimed = claimedCircuitIds.includes(circuit.id);

                return (
                  <Card
                    key={circuit.id}
                    className={cn(
                      "border transition",
                      isCompleted
                        ? "border-emerald-400 bg-emerald-50/40"
                        : "border-koburou-green-900/10"
                    )}
                  >
                    <CardContent className="p-5 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Badge variant={isCompleted ? "green" : "gold"} size="sm">
                            {circuit.badgeLabel}
                          </Badge>
                          <h3 className="text-sm font-extrabold text-koburou-green-950 mt-2">
                            {circuit.title}
                          </h3>
                          <p className="text-[11px] text-gray-500 mt-0.5">{circuit.subtitle}</p>
                        </div>
                        <span className="text-xs font-black text-koburou-gold-700 whitespace-nowrap">
                          +{circuit.bonusXp} XP
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-bold text-gray-600">
                          <span>
                            {doneCount}/{total} étapes validées
                          </span>
                          <span>{pct}%</span>
                        </div>
                        <Progress value={pct} variant="gradient" size="sm" />
                      </div>

                      {isCompleted && !isClaimed ? (
                        <Button
                          variant="gold"
                          size="sm"
                          onClick={() => handleClaimCircuitBonus(circuit)}
                          className="w-full text-xs font-bold"
                          leftIcon={<Sparkles className="h-3.5 w-3.5" />}
                        >
                          Réclamer +{circuit.bonusXp} XP bonus
                        </Button>
                      ) : isClaimed ? (
                        <div className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Bonus réclamé</span>
                        </div>
                      ) : null}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Liste des Missions de Terrain par Lieu */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-koburou-green-950 font-display flex items-center gap-2">
              <Target className="h-5 w-5 text-koburou-green-700" />
              <span>Missions par Lieu de Parakou</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredLocations.map((loc) => {
                const isDiscovered = discoveredIds.includes(loc.id);

                return (
                  <Card
                    key={loc.id}
                    className={cn(
                      "overflow-hidden border transition hover:shadow-lg flex flex-col",
                      isDiscovered
                        ? "border-emerald-300 bg-emerald-50/30"
                        : "border-koburou-green-900/10"
                    )}
                  >
                    <div className="flex flex-col sm:flex-row flex-1">
                      <div className="relative w-full sm:w-44 h-40 sm:h-auto flex-shrink-0 bg-koburou-green-950">
                        <Image
                          src={loc.image_url}
                          alt={loc.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 176px"
                          className="object-cover"
                        />
                        <div className="absolute top-2.5 left-2.5">
                          <Badge
                            variant={
                              loc.missionDifficulty === "facile"
                                ? "green"
                                : loc.missionDifficulty === "moyen"
                                ? "gold"
                                : "danger"
                            }
                            size="sm"
                          >
                            {loc.missionDifficulty}
                          </Badge>
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-koburou-green-700 flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              <span>{loc.districtName}</span>
                            </span>
                            {isDiscovered ? (
                              <Badge variant="green" size="sm">
                                Validée
                              </Badge>
                            ) : (
                              <Badge variant="gold" size="sm">
                                +{loc.points_reward} XP
                              </Badge>
                            )}
                          </div>

                          <h3 className="text-base font-extrabold text-koburou-green-950 font-display leading-snug">
                            {loc.missionTitle}
                          </h3>
                          <div className="text-xs font-bold text-koburou-green-800">{loc.name}</div>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {loc.missionObjective}
                          </p>
                        </div>

                        {/* Boutons directs vers la validation de mission */}
                        {isDiscovered ? (
                          <div className="pt-2 border-t border-emerald-200/70 flex items-center justify-between">
                            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                              <CheckCircle2 className="h-4 w-4" />
                              <span>Mission accomplie</span>
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleOpenLocation(loc, "details")}
                              className="text-xs"
                            >
                              Voir la fiche
                            </Button>
                          </div>
                        ) : (
                          <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center gap-2">
                            <Button
                              variant="gold"
                              size="sm"
                              onClick={() => handleOpenLocation(loc, "riddle")}
                              className="text-xs font-bold flex-1"
                              leftIcon={<HelpCircle className="h-3.5 w-3.5" />}
                            >
                              Énigme
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleOpenLocation(loc, "gps")}
                              className="text-xs font-bold"
                              leftIcon={<Navigation className="h-3.5 w-3.5" />}
                            >
                              GPS
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleOpenLocation(loc, "qr")}
                              className="text-xs font-bold"
                              leftIcon={<QrCode className="h-3.5 w-3.5" />}
                            >
                              QR
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* VUE 2 : CARTE INTERACTIVE */}
      {viewMode === "map" && (
        <div className="space-y-4">
          <ParakouMap
            locations={filteredLocations}
            selectedLocation={selectedLocation}
            onSelectLocation={(loc) => handleOpenLocation(loc, "details")}
            userCoords={userCoords}
            discoveredIds={discoveredIds}
          />

          <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 px-2 gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-md bg-koburou-green-900 border border-white inline-block shadow-sm" />
                <span>Mission à accomplir</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-md bg-emerald-500 border border-koburou-gold-400 inline-block shadow-sm" />
                <span>Mission validée</span>
              </span>
            </div>
            <p className="text-[11px] italic">
              Cliquez sur un marqueur pour consulter l&apos;histoire et lancer sa mission.
            </p>
          </div>
        </div>
      )}

      {/* VUE 3 : GRILLE DE FICHES */}
      {viewMode === "list" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredLocations.map((loc) => {
            const isDiscovered = discoveredIds.includes(loc.id);

            return (
              <Card
                key={loc.id}
                interactive
                onClick={() => handleOpenLocation(loc, "details")}
                className={cn(
                  "overflow-hidden flex flex-col justify-between group",
                  isDiscovered && "border-emerald-300 ring-1 ring-emerald-200/50"
                )}
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden bg-koburou-green-950">
                    <Image
                      src={loc.image_url}
                      alt={loc.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2.5 right-2.5">
                      {isDiscovered ? (
                        <Badge variant="green" size="sm">
                          Validée
                        </Badge>
                      ) : (
                        <Badge variant="gold" size="sm">
                          +{loc.points_reward} XP
                        </Badge>
                      )}
                    </div>
                  </div>

                  <CardHeader className="p-4 pb-2">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-koburou-green-700 mb-1">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{loc.districtName}</span>
                    </div>
                    <CardTitle className="text-base group-hover:text-koburou-gold-700 transition-colors">
                      {loc.name}
                    </CardTitle>
                    <CardDescription className="text-xs line-clamp-2 pt-1">
                      {loc.description}
                    </CardDescription>
                  </CardHeader>
                </div>

                <CardContent className="p-4 pt-2 border-t border-gray-100 mt-2">
                  <div className="flex items-center justify-between text-xs font-bold text-koburou-green-800">
                    <span>{isDiscovered ? "Consulter la fiche" : "Lancer la mission"}</span>
                    <Navigation className="h-3.5 w-3.5 text-koburou-gold-600" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* MODALE D'INTERACTION & VALIDATION DE MISSION */}
      <LocationModal
        location={selectedLocation}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isDiscovered={selectedLocation ? discoveredIds.includes(selectedLocation.id) : false}
        onUnlockSuccess={handleUnlockSuccess}
        initialTab={modalInitialTab}
      />
    </div>
  );
}
