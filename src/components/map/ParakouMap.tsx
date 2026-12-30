"use client";

import React, { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { ExplorePlace } from "@/lib/explore/locations-data";

interface ParakouMapProps {
  locations: ExplorePlace[];
  selectedLocation: ExplorePlace | null;
  onSelectLocation: (loc: ExplorePlace) => void;
  userCoords: { lat: number; lng: number } | null;
  discoveredIds: string[];
}

export default function ParakouMap({
  locations,
  selectedLocation,
  onSelectLocation,
  userCoords,
  discoveredIds,
}: ParakouMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leafletRef = useRef<any>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersLayerRef = useRef<any>(null);
  const onSelectRef = useRef(onSelectLocation);
  const [mapReady, setMapReady] = useState(false);

  // Garder le callback à jour sans recréer la carte
  useEffect(() => {
    onSelectRef.current = onSelectLocation;
  }, [onSelectLocation]);

  // 1. Initialisation UNIQUE de Leaflet (zéro reconstruction de tuiles, anti-crash Strict Mode)
  useEffect(() => {
    const container = mapContainerRef.current as (HTMLDivElement & { _leaflet_id?: number }) | null;
    if (!container) return;

    let isMounted = true;

    async function initMap() {
      try {
        const L = (await import("leaflet")).default;
        if (!isMounted || !mapContainerRef.current) return;

        const el = mapContainerRef.current as HTMLDivElement & { _leaflet_id?: number };
        // Protège contre "Map container is already initialized" en React 19 Strict Mode
        if (el._leaflet_id) {
          delete el._leaflet_id;
        }

        leafletRef.current = L;

        const map = L.map(el, {
          center: [9.34, 2.62],
          zoom: 14,
          zoomControl: true,
          preferCanvas: true,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> | Explore Parakou',
          maxZoom: 19,
          keepBuffer: 2,
          updateWhenIdle: true,
        }).addTo(map);

        markersLayerRef.current = L.layerGroup().addTo(map);
        mapInstanceRef.current = map;
        setMapReady(true);
      } catch (err) {
        console.error("Erreur initialisation carte Leaflet:", err);
      }
    }

    initMap();

    return () => {
      isMounted = false;
      setMapReady(false);
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch {
          // Ignorer si déjà démonté
        }
        mapInstanceRef.current = null;
        markersLayerRef.current = null;
      }
    };
  }, []);

  // 2. Mise à jour légère des marqueurs uniquement (instantané, sans recharger les tuiles)
  useEffect(() => {
    const L = leafletRef.current;
    const layer = markersLayerRef.current;
    if (!mapReady || !L || !layer) return;

    layer.clearLayers();
    const discoveredSet = new Set(discoveredIds);

    locations.forEach((loc) => {
      const isDiscovered = discoveredSet.has(loc.id);

      const customIcon = L.divIcon({
        className: "custom-koburou-marker",
        html: `
          <div style="
            background: ${isDiscovered ? "#10B981" : "#064E3B"};
            color: ${isDiscovered ? "#064E3B" : "#F59E0B"};
            border: 3px solid ${isDiscovered ? "#F59E0B" : "#FFFFFF"};
            width: 38px;
            height: 38px;
            border-radius: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            cursor: pointer;
            transform: translate(-50%, -50%);
          ">
            ${
              isDiscovered
                ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
                : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>'
            }
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
      });

      const marker = L.marker([loc.latitude, loc.longitude], {
        icon: customIcon,
      });

      marker.on("click", () => {
        onSelectRef.current(loc);
      });

      marker.addTo(layer);
    });

    if (userCoords) {
      const userIcon = L.divIcon({
        className: "user-position-marker",
        html: `
          <div style="
            background: #3B82F6;
            border: 3px solid #FFFFFF;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            box-shadow: 0 0 15px #3B82F6;
            transform: translate(-50%, -50%);
          "></div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      L.marker([userCoords.lat, userCoords.lng], { icon: userIcon })
        .bindPopup("Votre position actuelle à Parakou")
        .addTo(layer);
    }
  }, [mapReady, locations, userCoords, discoveredIds]);

  // 3. Centrage fluide si un lieu est sélectionné
  useEffect(() => {
    if (mapReady && mapInstanceRef.current && selectedLocation) {
      mapInstanceRef.current.setView(
        [selectedLocation.latitude, selectedLocation.longitude],
        16,
        { animate: true }
      );
    }
  }, [mapReady, selectedLocation]);

  return (
    <div className="relative w-full h-[380px] sm:h-[520px] lg:h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-koburou-green-900/20 shadow-xl z-0 bg-koburou-sand-100">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
}
