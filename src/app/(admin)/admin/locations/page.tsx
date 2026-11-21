"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ExplorePlace } from "@/lib/explore/locations-data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MapPin, QrCode, Compass, Plus, CheckCircle2 } from "lucide-react";

export default function AdminLocationsPage() {
  const [locations, setLocations] = useState<ExplorePlace[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchLocations() {
      try {
        const res = await fetch("/api/admin/locations");
        const data = await res.json();
        setLocations(data.locations || []);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
    fetchLocations();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-koburou-green-950 font-display">
            Lieux & Missions d'Exploration
          </h1>
          <p className="text-xs text-gray-500">
            {locations.length} hauts lieux vérifiés avec coordonnées GPS et clés QR officielles.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {locations.map((loc) => (
          <Card key={loc.id} className="border-koburou-green-900/10 shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row">
              <div className="relative h-32 sm:h-auto sm:w-36 flex-shrink-0">
                <Image
                  src={loc.image_url}
                  alt={loc.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-4 space-y-1.5 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-koburou-green-700">
                    {loc.districtName}
                  </span>
                  <Badge variant="green" size="sm">
                    +{loc.points_reward} XP
                  </Badge>
                </div>

                <h3 className="font-bold text-sm text-koburou-green-950">{loc.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2">{loc.description}</p>

                <div className="pt-2 flex flex-wrap items-center gap-3 text-[11px] text-gray-600 border-t border-gray-100">
                  <span className="flex items-center gap-1 font-mono">
                    <Compass className="h-3.5 w-3.5 text-koburou-gold-600" />
                    <span>{loc.latitude.toFixed(4)}°, {loc.longitude.toFixed(4)}°</span>
                  </span>
                  <span className="flex items-center gap-1 font-mono font-bold text-koburou-green-900">
                    <QrCode className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{loc.qr_code_key}</span>
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
