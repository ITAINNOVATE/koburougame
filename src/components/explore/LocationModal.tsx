"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ExplorePlace } from "@/lib/explore/locations-data";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  QrCode, 
  Compass, 
  HelpCircle, 
  AlertCircle,
  Navigation
} from "lucide-react";

interface LocationModalProps {
  location: ExplorePlace | null;
  isOpen: boolean;
  onClose: () => void;
  isDiscovered: boolean;
  onUnlockSuccess: (locationId: string, points: number) => void;
  initialTab?: "details" | "gps" | "qr" | "riddle";
}

export function LocationModal({
  location,
  isOpen,
  onClose,
  isDiscovered,
  onUnlockSuccess,
  initialTab = "details",
}: LocationModalProps) {
  const [activeTab, setActiveTab] = useState<"details" | "gps" | "qr" | "riddle">(initialTab);
  const [qrCodeInput, setQrCodeInput] = useState("");
  const [riddleAnswer, setRiddleAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; isError: boolean } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(isDiscovered ? "details" : initialTab);
      setStatusMessage(null);
      setQrCodeInput("");
      setRiddleAnswer("");
    }
  }, [isOpen, location?.id, initialTab, isDiscovered]);

  if (!location) return null;

  const handleValidateGPS = () => {
    if (!navigator.geolocation) {
      setStatusMessage({ text: "La géolocalisation n'est pas supportée par votre navigateur.", isError: true });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch("/api/explore/validate-mission", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              locationId: location.id,
              method: "gps",
              userLat: pos.coords.latitude,
              userLon: pos.coords.longitude,
            }),
          });
          const data = await res.json();
          setIsLoading(false);

          if (data.success) {
            triggerConfetti();
            setStatusMessage({ text: data.message, isError: false });
            onUnlockSuccess(location.id, location.points_reward);
          } else {
            setStatusMessage({ text: data.message, isError: true });
          }
        } catch (err) {
          setIsLoading(false);
          setStatusMessage({ text: "Erreur de validation réseau.", isError: true });
        }
      },
      (error) => {
        setIsLoading(false);
        setStatusMessage({
          text: "Autorisation GPS refusée. Vous pouvez utiliser l'énigme ou le code QR sans activer la géolocalisation.",
          isError: true,
        });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleValidateQR = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qrCodeInput.trim()) return;

    setIsLoading(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/explore/validate-mission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locationId: location.id,
          method: "qr_code",
          qrCodeKey: qrCodeInput.trim(),
        }),
      });
      const data = await res.json();
      setIsLoading(false);

      if (data.success) {
        triggerConfetti();
        setStatusMessage({ text: data.message, isError: false });
        onUnlockSuccess(location.id, location.points_reward);
      } else {
        setStatusMessage({ text: data.message, isError: true });
      }
    } catch (err) {
      setIsLoading(false);
      setStatusMessage({ text: "Erreur serveur.", isError: true });
    }
  };

  const handleValidateRiddle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!riddleAnswer.trim()) return;

    setIsLoading(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/explore/validate-mission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locationId: location.id,
          method: "riddle",
          userAnswer: riddleAnswer.trim(),
        }),
      });
      const data = await res.json();
      setIsLoading(false);

      if (data.success) {
        triggerConfetti();
        setStatusMessage({ text: data.message, isError: false });
        onUnlockSuccess(location.id, location.points_reward);
      } else {
        setStatusMessage({ text: data.message, isError: true });
      }
    } catch (err) {
      setIsLoading(false);
      setStatusMessage({ text: "Erreur serveur.", isError: true });
    }
  };

  const triggerConfetti = () => {
    import("canvas-confetti")
      .then((mod) => mod.default({ particleCount: 70, spread: 60, origin: { y: 0.6 } }))
      .catch(() => {});
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={location.name} maxWidth="lg">
      <div className="space-y-4">
        {/* Photo réelle du lieu */}
        <div className="relative h-44 sm:h-56 w-full rounded-2xl overflow-hidden shadow-md">
          <Image
            src={location.image_url}
            alt={location.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2 text-white">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-koburou-gold-300 font-semibold mb-1">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="truncate">{location.districtName}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-display leading-tight">{location.name}</h3>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {isDiscovered ? (
                <Badge variant="green" size="sm">
                  Découvert ✓
                </Badge>
              ) : (
                <Badge variant="gold" size="sm">
                  +{location.points_reward} XP
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Message de statut */}
        {statusMessage && (
          <div
            className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
              statusMessage.isError
                ? "bg-red-50 text-red-800 border-red-200"
                : "bg-emerald-50 text-emerald-800 border-emerald-200"
            }`}
          >
            {statusMessage.isError ? (
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Onglets d'action (Défilement tactile fluide sur mobile) */}
        <div className="flex items-center gap-1.5 border-b border-gray-100 pb-2.5 text-xs overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab("details")}
            className={`px-3 py-2 rounded-xl font-bold transition whitespace-nowrap flex-shrink-0 ${
              activeTab === "details"
                ? "bg-koburou-green-100 text-koburou-green-900"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Histoire & Récit
          </button>
          {!isDiscovered && (
            <>
              <button
                onClick={() => setActiveTab("gps")}
                className={`px-3 py-2 rounded-xl font-bold transition whitespace-nowrap flex-shrink-0 ${
                  activeTab === "gps"
                    ? "bg-koburou-green-100 text-koburou-green-900"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Proximité GPS
              </button>
              <button
                onClick={() => setActiveTab("riddle")}
                className={`px-3 py-2 rounded-xl font-bold transition whitespace-nowrap flex-shrink-0 ${
                  activeTab === "riddle"
                    ? "bg-koburou-green-100 text-koburou-green-900"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Énigme
              </button>
              <button
                onClick={() => setActiveTab("qr")}
                className={`px-3 py-2 rounded-xl font-bold transition whitespace-nowrap flex-shrink-0 ${
                  activeTab === "qr"
                    ? "bg-koburou-green-100 text-koburou-green-900"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Code QR
              </button>
            </>
          )}
        </div>

        {/* CONTENU ONGLETS */}
        {activeTab === "details" && (
          <div className="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <p>{location.description}</p>
            <div className="p-3.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300 space-y-1">
              <span className="text-[11px] font-bold text-koburou-green-900 uppercase tracking-wider block">
                Fait Historique Explore Parakou :
              </span>
              <p className="text-xs text-gray-600 italic">{location.historicalFact}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
              <span>Coordonnées GPS vérifiées :</span>
              <span className="font-mono font-bold text-koburou-green-900">
                {location.latitude.toFixed(4)}° N, {location.longitude.toFixed(4)}° E
              </span>
            </div>
          </div>
        )}

        {activeTab === "gps" && !isDiscovered && (
          <div className="space-y-4 p-4 rounded-2xl bg-koburou-sand-100 text-center">
            <div className="w-12 h-12 rounded-2xl bg-koburou-green-700 text-white flex items-center justify-center mx-auto shadow-sm">
              <Navigation className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-koburou-green-950">
                Validation par Présence Réelle
              </h4>
              <p className="text-xs text-gray-600 max-w-sm mx-auto">
                Rendez-vous sur les lieux à Parakou et cliquez ci-dessous pour valider la découverte (rayon de 250m requis).
              </p>
            </div>
            <Button
              variant="gold"
              size="md"
              isLoading={isLoading}
              onClick={handleValidateGPS}
              className="font-bold text-xs"
              leftIcon={<Compass className="h-4 w-4" />}
            >
              Vérifier ma position actuelle
            </Button>
          </div>
        )}

        {activeTab === "riddle" && !isDiscovered && (
          <form onSubmit={handleValidateRiddle} className="space-y-3 p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-amber-800 text-xs font-bold">
                <HelpCircle className="h-4 w-4" />
                <span>Énigme pour joueurs sans GPS :</span>
              </div>
              <p className="text-xs text-gray-800 font-medium italic p-2 bg-white rounded-xl border border-amber-100">
                « {location.riddle_hint} »
              </p>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                Votre réponse
              </label>
              <input
                type="text"
                required
                value={riddleAnswer}
                onChange={(e) => setRiddleAnswer(e.target.value)}
                placeholder="ex: Monument Kobourou"
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isLoading}
              className="w-full font-bold text-xs"
            >
              Valider l'énigme (+{location.points_reward} XP)
            </Button>
          </form>
        )}

        {activeTab === "qr" && !isDiscovered && (
          <form onSubmit={handleValidateQR} className="space-y-3 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
                <QrCode className="h-4 w-4" />
                <span>Code QR sur le site :</span>
              </div>
              <p className="text-xs text-gray-600">
                Entrez la clé gravée sur la plaque officielle Explore Parakou ou le code de mission (ex: <code>{location.qr_code_key}</code>).
              </p>
            </div>
            <input
              type="text"
              required
              value={qrCodeInput}
              onChange={(e) => setQrCodeInput(e.target.value)}
              placeholder="ex: KOB-MONUMENT-001"
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white uppercase font-mono"
            />
            <Button
              type="submit"
              variant="gold"
              size="sm"
              isLoading={isLoading}
              className="w-full font-bold text-xs"
            >
              Valider le code QR (+{location.points_reward} XP)
            </Button>
          </form>
        )}
      </div>
    </Modal>
  );
}
