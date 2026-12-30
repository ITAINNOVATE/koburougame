"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useSound } from "@/context/SoundContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { 
  Bell, 
  Volume2, 
  Vibrate, 
  ShieldCheck, 
  Trash2, 
  ArrowLeft, 
  Check, 
  Smartphone,
  Info
} from "lucide-react";

export default function SettingsPage() {
  const { profile, logout } = useAuth();
  const { soundEnabled, setSoundEnabled, playSound } = useSound();

  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    playSound("correct");
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="text-xs font-bold text-koburou-green-800 hover:underline flex items-center gap-1.5"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Retour au tableau de bord</span>
        </Link>
        <Badge variant="gold" size="sm">
          Paramètres & Préférences
        </Badge>
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-koburou-green-950 font-display">
          Paramètres du Jeu
        </h1>
        <p className="text-sm text-gray-600">
          Gérez l’expérience sonore, les vibrations haptiques et la confidentialité de votre compte.
        </p>
      </div>

      {saveSuccess && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
          <Check className="h-5 w-5 text-emerald-600" />
          <span>Préférences enregistrées avec succès !</span>
        </div>
      )}

      {/* PRÉFÉRENCES DE JEU */}
      <Card className="border-koburou-green-900/10 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Expérience en Jeu</CardTitle>
          <CardDescription>
            Optimisez le confort visuel et audio lors de vos parties de Quiz et Duels.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-koburou-green-100 text-koburou-green-800">
                <Volume2 className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-koburou-green-950">Effets Sonores</h4>
                <p className="text-xs text-gray-500">Bruitages de validation, décompte et victoires</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              className="h-5 w-5 rounded text-koburou-green-700 focus:ring-koburou-green-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
                <Vibrate className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-koburou-green-950">Retour Haptique (Vibreur)</h4>
                <p className="text-xs text-gray-500">Légère vibration tactile sur smartphone</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={hapticEnabled}
              onChange={(e) => setHapticEnabled(e.target.checked)}
              className="h-5 w-5 rounded text-koburou-green-700 focus:ring-koburou-green-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-100 text-blue-800">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-koburou-green-950">Rappels de Missions</h4>
                <p className="text-xs text-gray-500">Notifications pour maintenir votre série active</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
              className="h-5 w-5 rounded text-koburou-green-700 focus:ring-koburou-green-500 cursor-pointer"
            />
          </div>

          <div className="pt-2">
            <Button variant="gold" size="sm" onClick={handleSave} className="font-bold">
              Enregistrer les préférences
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* SÉCURITÉ & CONFIDENTIALITÉ */}
      <Card className="border-koburou-green-900/10 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Confidentialité & Données</CardTitle>
          <CardDescription>
            Contrôlez l'exposition de votre profil sur les classements publics.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="p-3.5 rounded-xl bg-koburou-green-50 text-koburou-green-900 text-xs flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-koburou-green-700 flex-shrink-0" />
            <span>
              Conformité avec les règles de protection des mineurs : aucun chat privé ouvert entre inconnus, pas de publicité ciblée intrusive et conservation minimale des données.
            </span>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100">
            <div>
              <h4 className="text-sm font-bold text-gray-700">Déconnexion de cet appareil</h4>
              <p className="text-xs text-gray-500">Fermer votre session locale</p>
            </div>
            <Button variant="outline" size="sm" onClick={logout} className="text-xs">
              Se déconnecter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* INFORMATIONS APPLICATION */}
      <div className="p-4 rounded-2xl bg-koburou-sand-100 text-center text-xs text-gray-500 space-y-1">
        <div className="font-bold text-koburou-green-950">
          KOBUROU GAME v1.0.0 — PWA Ready
        </div>
        <div>Plateforme officielle portée par l’écosystème Explore Parakou</div>
        <div>Borgou, République du Bénin</div>
      </div>
    </div>
  );
}
