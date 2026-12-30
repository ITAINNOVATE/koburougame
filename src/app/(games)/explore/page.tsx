"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { PARAKOU_LOCATIONS, ExplorePlace } from "@/lib/explore/locations-data";
import { LocationModal } from "@/components/explore/LocationModal";
import { useAuth } from "@/context/AuthContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { formatXP } from "@/lib/utils";
import { 
  Compass, 
  MapPin, 
  Map, 
  List, 
  Sparkles, 
  CheckCircle2, 
  Navigation, 
  Lock, 
  Search,
  Crosshair,
  Award
} from "lucide-react";
import { cn } from "@/lib/utils";

// Import dynamique du composant Leaflet sans SSR
const ParakouMap = dynamic(() => import("@/components/map/ParakouMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] sm:h-[600px] rounded-3xl bg-koburou-sand-200 border-2 border-koburou-green-900/10 flex items-center justify-center text-sm font-semibold text-gray-500 animate-pulse">
      Chargement de la carte de Parakou...
    </div>
  ),
});

export default function ExplorePage() {
  const { profile, updateProfile } = useAuth();

  const [viewMode, setViewMode] = useState<"map" | "list">("map");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLocation, setSelectedLocation] = useState<ExplorePlace | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lieux découverts (sauvegardés dans le profil ou localStorage)
  const [discoveredIds, setDiscoveredIds] = useState<string[]>(["loc-01"]); // Monument Kobourou découvert par défaut pour onboarding
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsActive, setGpsActive] = useState(false);
  const [gpsMessage, setGpsMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("koburou_discovered_places");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setDiscoveredIds(parsed);
      }
    } catch {
      // Navigation privée ou localStorage indisponible
    }
  }, []);

  const handleOpenLocation = useCallback((loc: ExplorePlace) => {
    setSelectedLocation(loc);
    setIsModalOpen(true);
  }, []);

  const handleUnlockSuccess = useCallback(async (locationId: string, points: number) => {
    if (!discoveredIds.includes(locationId)) {
      const updated = [...discoveredIds, locationId];
      setDiscoveredIds(updated);
      try {
        window.localStorage.setItem("koburou_discovered_places", JSON.stringify(updated));
      } catch {
        // Ignorer si stockage plein/privé
      }

      // Mettre à jour l'XP du profil
      if (profile) {
        await updateProfile({
          xp: profile.xp + points,
        });
      }
    }
  }, [discoveredIds, profile, updateProfile]);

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
              "Géolocalisation indisponible. Vous pouvez continuer librement via les énigmes culturelles et QR codes !"
            );
          },
          { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
        );
      } else {
        setGpsMessage("Votre navigateur ne prend pas en charge le GPS. Utilisez les énigmes culturelles !");
      }
    } else {
      setUserCoords(null);
      setGpsActive(false);
    }
  };

  const categories = [
    { id: "all", label: "Tous les Lieux" },
    { id: "monument", label: "Monuments" },
    { id: "culture", label: "Culture & Rites" },
    { id: "histoire", label: "Histoire Royale" },
    { id: "gastronomie", label: "Gastronomie & Marchés" },
    { id: "nature", label: "Nature & Forêts" },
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

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* BANNIÈRE D'ACCUEIL EXPLORE PARAKOU */}
      <div className="rounded-3xl bg-gradient-to-r from-koburou-green-900 via-koburou-green-800 to-koburou-green-950 text-white p-6 sm:p-10 shadow-xl border border-koburou-green-700/50 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-koburou-gold-300">
            <Compass className="h-4 w-4 text-koburou-gold-400" />
            <span>Mode Explore Parakou</span>
            <span className="text-white/40">|</span>
            <span className="text-emerald-200">Carte & Missions de Terrain</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold font-display leading-tight">
            Parcourez la Ville. Résolvez les Mystères.
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
            Localisez les 8 hauts lieux incontournables de Parakou. Validez votre passage par <strong>présence GPS sur place</strong>, par <strong>code QR</strong> ou en résolvant <strong>l’énigme culturelle</strong> associée.
          </p>

          {/* Progression d'exploration */}
          <div className="pt-2 max-w-md space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-200">
              <span>Lieux découverts : {discoveredIds.length} / {PARAKOU_LOCATIONS.length}</span>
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
      </div>

      {/* COMMANDES DE NAVIGATION & FILTRES */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
        {/* Filtres de catégories */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0 text-xs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "px-3 py-2 rounded-xl font-bold whitespace-nowrap transition-all flex-shrink-0",
                selectedCategory === cat.id
                  ? "bg-koburou-green-800 text-white shadow-sm"
                  : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Boutons d'affichage et GPS */}
        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={handleToggleGPS}
            className={cn(
              "text-xs font-bold gap-1.5 flex-1 sm:flex-none",
              gpsActive && "border-blue-600 text-blue-700 bg-blue-50"
            )}
            leftIcon={<Crosshair className="h-4 w-4 text-blue-600" />}
          >
            {gpsActive ? "GPS Actif ✓" : "Activer mon GPS"}
          </Button>

          <div className="flex items-center p-1 rounded-xl bg-koburou-sand-100 border border-koburou-sand-300 flex-shrink-0">
            <button
              onClick={() => setViewMode("map")}
              className={cn(
                "p-2 rounded-lg text-xs font-bold transition",
                viewMode === "map"
                  ? "bg-white text-koburou-green-950 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              )}
              title="Vue Carte"
              aria-label="Vue Carte"
            >
              <Map className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "p-2 rounded-lg text-xs font-bold transition",
                viewMode === "list"
                  ? "bg-white text-koburou-green-950 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              )}
              title="Vue Fiches"
              aria-label="Vue Fiches"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* MESSAGE GPS INLINE NON BLOQUANT */}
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

      {/* VUE CARTE OU VUE LISTE */}
      {viewMode === "map" ? (
        <div className="space-y-4">
          <ParakouMap
            locations={filteredLocations}
            selectedLocation={selectedLocation}
            onSelectLocation={handleOpenLocation}
            userCoords={userCoords}
            discoveredIds={discoveredIds}
          />

          <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 px-2 gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-md bg-koburou-green-900 border border-white inline-block shadow-sm" />
                <span>Monument à découvrir</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-md bg-emerald-500 border border-koburou-gold-400 inline-block shadow-sm" />
                <span>Lieu découvert & validé</span>
              </span>
            </div>
            <p className="text-[11px] italic">
              Cliquez sur un marqueur pour consulter l'histoire et débloquer la mission.
            </p>
          </div>
        </div>
      ) : (
        /* VUE GRILLE DE FICHES */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredLocations.map((loc) => {
            const isDiscovered = discoveredIds.includes(loc.id);

            return (
              <div
                key={loc.id}
                onClick={() => handleOpenLocation(loc)}
                className={cn(
                  "cursor-pointer group rounded-3xl border-2 transition-all duration-300 overflow-hidden bg-white shadow-card hover:shadow-card-hover flex flex-col justify-between",
                  isDiscovered
                    ? "border-emerald-300/80 hover:border-emerald-500"
                    : "border-gray-200 hover:border-koburou-gold-400"
                )}
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src={loc.image_url}
                      alt={loc.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3">
                      {isDiscovered ? (
                        <Badge variant="green" size="sm" className="shadow-md">
                          Découvert ✓
                        </Badge>
                      ) : (
                        <Badge variant="gold" size="sm" className="shadow-md">
                          +{loc.points_reward} XP
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center gap-1 text-[11px] text-koburou-green-700 font-semibold">
                      <MapPin className="h-3 w-3" />
                      <span>{loc.districtName}</span>
                    </div>
                    <h3 className="font-bold text-sm text-koburou-green-950 group-hover:text-koburou-gold-600 transition-colors line-clamp-1">
                      {loc.name}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2">
                      {loc.description}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-koburou-green-800 pt-3">
                  <span>{isDiscovered ? "Consulter la fiche" : "Débloquer ce lieu"}</span>
                  <Compass className="h-4 w-4 text-koburou-gold-600 transition-transform group-hover:rotate-45" />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL DE PRÉSENTATION ET VALIDATION */}
      <LocationModal
        location={selectedLocation}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isDiscovered={selectedLocation ? discoveredIds.includes(selectedLocation.id) : false}
        onUnlockSuccess={handleUnlockSuccess}
      />
    </div>
  );
}
