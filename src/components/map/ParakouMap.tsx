"use client";

import React, { useEffect, useRef } from "react";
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
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Dynamically load leaflet on client
    let isMounted = true;

    async function initMap() {
      const L = (await import("leaflet")).default;

      if (!isMounted || !mapContainerRef.current) return;

      // Nettoyer si déjà initialisé
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      // Centre de Parakou : Monument Kobourou [9.3366, 2.6167]
      const map = L.map(mapContainerRef.current, {
        center: [9.3400, 2.6200],
        zoom: 14,
        zoomControl: true,
      });

      mapInstanceRef.current = map;

      // Tuiles OpenStreetMap optimisées
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Explore Parakou',
        maxZoom: 19,
      }).addTo(map);

      // Création des marqueurs de lieux
      locations.forEach((loc) => {
        const isDiscovered = discoveredIds.includes(loc.id);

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
              ${isDiscovered ? "✓" : "🏛️"}
            </div>
          `,
          iconSize: [38, 38],
          iconAnchor: [19, 19],
        });

        const marker = L.marker([loc.latitude, loc.longitude], {
          icon: customIcon,
        }).addTo(map);

        marker.on("click", () => {
          onSelectLocation(loc);
        });

        markersRef.current.push(marker);
      });

      // Si géolocalisation de l'utilisateur activée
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
              animation: pulse 2s infinite;
              transform: translate(-50%, -50%);
            "></div>
          `,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        });

        L.marker([userCoords.lat, userCoords.lng], { icon: userIcon })
          .addTo(map)
          .bindPopup("Votre position actuelle à Parakou");
      }
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [locations, userCoords, discoveredIds]);

  // Centrage si un lieu est sélectionné
  useEffect(() => {
    if (mapInstanceRef.current && selectedLocation) {
      mapInstanceRef.current.setView(
        [selectedLocation.latitude, selectedLocation.longitude],
        16,
        { animate: true }
      );
    }
  }, [selectedLocation]);

  return (
    <div className="relative w-full h-[380px] sm:h-[520px] lg:h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-koburou-green-900/20 shadow-xl z-0">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
}
