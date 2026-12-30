"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { KOBUROU_LEVELS, PARAKOU_DISTRICTS } from "@/types";
import { KOBUROU_AVATARS, getAvatarById } from "@/lib/avatars";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { formatXP } from "@/lib/utils";
import { 
  User, 
  MapPin, 
  School, 
  Trophy, 
  ShieldCheck, 
  Sparkles, 
  Edit3, 
  Check, 
  LogOut, 
  Lock, 
  CheckCircle2,
  Calendar,
  Layers
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const router = useRouter();
  const { profile, isAuthenticated, updateProfile, logout } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(profile?.username || "");
  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [district, setDistrict] = useState(profile?.district || PARAKOU_DISTRICTS[0]);
  const [schoolOrOrg, setSchoolOrOrg] = useState(profile?.school_or_org || "");
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || "guerrier-bariba");
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  if (!isAuthenticated || !profile) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-6">
          <CardTitle>Veuillez vous connecter</CardTitle>
          <CardDescription className="pt-2">
            Votre profil de jeu est accessible après identification.
          </CardDescription>
          <div className="pt-4">
            <Link href="/login">
              <Button variant="primary" className="w-full">
                Aller à la connexion
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const currentAvatar = getAvatarById(avatarUrl);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveLoading(true);
    setSaveMessage("");

    const res = await updateProfile({
      username,
      full_name: fullName,
      district,
      school_or_org: schoolOrOrg,
      avatar_url: avatarUrl,
    });

    setSaveLoading(false);
    if (!res.error) {
      setSaveMessage("Profil mis à jour avec succès !");
      setIsEditing(false);
      setTimeout(() => setSaveMessage(""), 3000);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const badges = [
    {
      code: "PASSPORT_KOOB",
      name: "Passeport Kobourou",
      desc: "Premiers pas dans la cité",
      icon: "Compass",
      isUnlocked: profile.xp >= 0,
      xpNeeded: 0,
    },
    {
      code: "CURIEUX_PARAKOU",
      name: "Curieux de Parakou",
      desc: "Avoir atteint le niveau 2",
      icon: "MapPin",
      isUnlocked: profile.xp >= 500,
      xpNeeded: 500,
    },
    {
      code: "PISTEUR_TRADITIONS",
      name: "Pisteur des Traditions",
      desc: "Énigmes de terrain Explore Parakou",
      icon: "Search",
      isUnlocked: profile.xp >= 1500,
      xpNeeded: 1500,
    },
    {
      code: "FIERTE_BORGOU",
      name: "Fierté du Borgou",
      desc: "Quartier représenté en duel",
      icon: "Award",
      isUnlocked: profile.xp >= 4000,
      xpNeeded: 4000,
    },
    {
      code: "GARDIEN_CITE",
      name: "Gardien de la Cité",
      desc: "Maîtrise de l'histoire royale Akpaki",
      icon: "Shield",
      isUnlocked: profile.xp >= 10000,
      xpNeeded: 10000,
    },
    {
      code: "ETOILE_SUPREME",
      name: "Étoile Suprême de Parakou",
      desc: "Rang ultime de Légende Kobourou",
      icon: "Crown",
      isUnlocked: profile.xp >= 25000,
      xpNeeded: 25000,
    },
    {
      code: "EXPERT_ARZEKE",
      name: "Prince d'Arzèkè",
      desc: "Score parfait sur le Marché International",
      icon: "Coins",
      isUnlocked: true,
      xpNeeded: 1000,
    },
    {
      code: "CHAMPION_WAGASHI",
      name: "Connaisseur du Wagashi",
      desc: "Quiz gastronomie du Borgou maîtrisé",
      icon: "Utensils",
      isUnlocked: true,
      xpNeeded: 1200,
    },
  ];

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      {saveMessage && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* EN-TÊTE DU PROFIL & ÉDITION */}
      <Card className="border-koburou-green-900/15 shadow-lg overflow-hidden">
        <div className="min-h-[124px] sm:h-32 bg-gradient-to-r from-koburou-green-900 via-koburou-green-800 to-koburou-green-950 p-4 sm:p-6 pb-14 sm:pb-6 flex flex-wrap items-start justify-between gap-2.5 text-white relative">
          <Badge variant="gold" size="sm" className="font-bold">
            Membre Explore Parakou
          </Badge>
          <div className="flex flex-wrap items-center gap-2">
            {!isEditing ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 text-xs"
                leftIcon={<Edit3 className="h-3.5 w-3.5" />}
              >
                Modifier
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(false)}
                className="text-white hover:bg-white/10 text-xs"
              >
                Annuler
              </Button>
            )}
            <Button
              variant="danger"
              size="sm"
              onClick={handleLogout}
              className="text-xs"
              leftIcon={<LogOut className="h-3.5 w-3.5" />}
            >
              Sortir
            </Button>
          </div>
        </div>

        <CardContent className="relative pt-0 px-4 sm:px-8 pb-6 sm:pb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3.5 sm:gap-5 -mt-12 sm:-mt-16 mb-6">
            <div
              className={cn(
                "w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br flex items-center justify-center shadow-xl border-4 border-white select-none flex-shrink-0 text-white",
                currentAvatar.bgColor
              )}
            >
              <BrandIcon name={currentAvatar.iconName} className="h-10 w-10 sm:h-12 sm:w-12 text-white" />
            </div>

            <div className="space-y-1 min-w-0 w-full">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-3xl font-extrabold text-koburou-green-950 font-display break-words">
                  {profile.username}
                </h1>
                <Badge variant="green" size="md">
                  {profile.level}
                </Badge>
              </div>
              <p className="text-xs text-gray-500 font-medium break-all sm:break-normal">
                {profile.email} • Inscrit le {new Date(profile.created_at).toLocaleDateString("fr-FR")}
              </p>
            </div>
          </div>

          {!isEditing ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-gray-100">
              <div className="p-3.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                  <MapPin className="h-3.5 w-3.5 text-koburou-green-700" />
                  <span className="font-semibold">Quartier d'attache</span>
                </div>
                <div className="font-bold text-koburou-green-950 text-sm">
                  #{profile.district || "Non spécifié"}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                  <School className="h-3.5 w-3.5 text-koburou-gold-600" />
                  <span className="font-semibold">Établissement / Org</span>
                </div>
                <div className="font-bold text-koburou-green-950 text-sm truncate">
                  {profile.school_or_org || "Non spécifié"}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                  <Trophy className="h-3.5 w-3.5 text-amber-600" />
                  <span className="font-semibold">Total Points XP</span>
                </div>
                <div className="font-bold text-koburou-green-950 text-sm">
                  {formatXP(profile.xp)} XP
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-6 pt-4 border-t border-gray-100">
              {/* Choix d'avatar */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                  Changer d'Avatar Kobourou
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {KOBUROU_AVATARS.map((av) => (
                    <div
                      key={av.id}
                      onClick={() => setAvatarUrl(av.id)}
                      className={cn(
                        "cursor-pointer p-2.5 rounded-xl border text-center transition-all select-none",
                        avatarUrl === av.id
                          ? "border-koburou-gold-500 bg-koburou-gold-50 shadow-sm"
                          : "border-gray-200 hover:border-koburou-green-300 bg-white"
                      )}
                    >
                      <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br mx-auto mb-1.5 flex items-center justify-center text-white", av.bgColor)}>
                        <BrandIcon name={av.iconName} className="h-5 w-5 text-white" />
                      </div>
                      <div className="text-[11px] font-bold text-koburou-green-950 truncate">
                        {av.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Pseudonyme
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Nom Complet (Optionnel)
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="block w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Quartier de Parakou
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="block w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white"
                  >
                    {PARAKOU_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Établissement / Organisation
                  </label>
                  <input
                    type="text"
                    value={schoolOrOrg}
                    onChange={(e) => setSchoolOrOrg(e.target.value)}
                    placeholder="ex: Université de Parakou (UP)"
                    className="block w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(false)}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  variant="gold"
                  size="md"
                  isLoading={saveLoading}
                  className="font-bold"
                  leftIcon={<Check className="h-4 w-4" />}
                >
                  Enregistrer les modifications
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>

      {/* SECTION LES 6 NIVEAUX KOBUROU */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-koburou-green-950 font-display flex items-center gap-2">
            <Layers className="h-5 w-5 text-koburou-green-700" />
            <span>Paliers & Niveaux de Maîtrise</span>
          </h2>
          <span className="text-xs text-gray-500">6 rangs officiels certifiés</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {KOBUROU_LEVELS.map((lvl) => {
            const isReached = profile.xp >= lvl.minXp;
            const isCurrent = profile.level === lvl.level;

            return (
              <div
                key={lvl.level}
                className={cn(
                  "p-4 rounded-2xl border transition-all flex items-start gap-3.5",
                  isCurrent
                    ? "border-koburou-gold-500 bg-koburou-gold-50/60 shadow-md ring-2 ring-koburou-gold-400"
                    : isReached
                    ? "border-emerald-200 bg-emerald-50/40"
                    : "border-gray-200 bg-gray-50 opacity-60"
                )}
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-base flex-shrink-0 shadow-sm",
                    isCurrent
                      ? "bg-koburou-gold-500 text-koburou-dark-900"
                      : isReached
                      ? "bg-koburou-green-700 text-white"
                      : "bg-gray-200 text-gray-400"
                  )}
                >
                  {lvl.levelNumber}
                </div>

                <div className="space-y-1 w-full">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-xs sm:text-sm text-koburou-green-950">
                      {lvl.level}
                    </h3>
                    {isCurrent ? (
                      <Badge variant="gold" size="sm">
                        En cours
                      </Badge>
                    ) : isReached ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-gray-400" />
                    )}
                  </div>
                  <div className="text-[11px] font-semibold text-koburou-green-800">
                    Dès {formatXP(lvl.minXp)} XP
                  </div>
                  <p className="text-[11px] text-gray-500 leading-snug">
                    {lvl.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* GALERIE DES BADGES */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-koburou-green-950 font-display flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-koburou-gold-500" />
            <span>Galerie des Badges d'Honneur</span>
          </h2>
          <span className="text-xs text-gray-500">
            {badges.filter((b) => b.isUnlocked).length} / {badges.length} débloqués
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.code}
              className={cn(
                "p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-between",
                badge.isUnlocked
                  ? "border-koburou-gold-300 bg-white shadow-sm hover:shadow-md"
                  : "border-gray-200 bg-gray-50/70 opacity-60"
              )}
            >
              <div className="relative mb-2">
                <div
                  className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm",
                    badge.isUnlocked
                      ? "bg-gradient-to-br from-koburou-gold-100 to-amber-100 border border-koburou-gold-300 text-koburou-green-900"
                      : "bg-gray-200 text-gray-500"
                  )}
                >
                  <BrandIcon name={badge.icon} className="h-7 w-7" />
                </div>
                {!badge.isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Lock className="h-5 w-5 text-gray-600" />
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-bold text-xs text-koburou-green-950 mb-0.5">
                  {badge.name}
                </h4>
                <p className="text-[10px] text-gray-500 leading-tight">
                  {badge.desc}
                </p>
              </div>

              <div className="pt-2">
                {badge.isUnlocked ? (
                  <Badge variant="green" size="sm">
                    Débloqué ✓
                  </Badge>
                ) : (
                  <Badge variant="default" size="sm">
                    {formatXP(badge.xpNeeded)} XP
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
