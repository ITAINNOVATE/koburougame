"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KoburouLogo } from "@/components/brand/KoburouLogo";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { useSound } from "@/context/SoundContext";
import { AvatarIcon } from "@/components/ui/BrandIcon";
import { formatXP, cn } from "@/lib/utils";
import {
  Sparkles,
  MapPin,
  HelpCircle,
  Camera,
  Swords,
  Trophy,
  User,
  Menu,
  X,
  Settings,
  Award,
  Volume2,
  VolumeX,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { profile, isAuthenticated } = useAuth();
  const { soundEnabled, toggleSound } = useSound();

  // Fermer le menu mobile lors d'un changement de page
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Bloquer le scroll du body lorsque le menu mobile est ouvert
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "/quiz", label: "Quiz Kobourou", icon: HelpCircle },
    { href: "/mystery", label: "Photo Mystère", icon: Camera },
    { href: "/explore", label: "Explore Parakou", icon: MapPin },
    { href: "/duels", label: "Duels", icon: Swords },
    { href: "/leaderboard", label: "Classements", icon: Trophy },
  ];

  const mobileExtraLinks = [
    { href: "/tournaments", label: "Tournois Officiels", icon: Award },
    { href: "/settings", label: "Paramètres", icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-koburou-green-900/10 bg-white/95 backdrop-blur-md shadow-sm pt-safe">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[76px] sm:h-[88px] flex items-center justify-between gap-2">
        {/* Logo officiel agrandi (sans fond) */}
        <div className="min-w-0 flex-shrink-0">
          <div className="sm:hidden">
            <KoburouLogo size="sm" variant="full" priority />
          </div>
          <div className="hidden sm:block">
            <KoburouLogo size="md" variant="full" priority />
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap",
                  isActive
                    ? "bg-koburou-green-100/80 text-koburou-green-900 shadow-sm"
                    : "text-gray-700 hover:text-koburou-green-800 hover:bg-koburou-sand-100"
                )}
              >
                <Icon className={cn("h-4 w-4 flex-shrink-0", isActive ? "text-koburou-green-700" : "text-gray-500")} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions Joueur & Auth — Desktop uniquement (évite le doublon sur tablette) */}
        <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            title={soundEnabled ? "Couper les sons du jeu" : "Activer les sons du jeu"}
            aria-label={soundEnabled ? "Couper les sons du jeu" : "Activer les sons du jeu"}
            className={cn(
              "h-9 w-9 rounded-xl border flex items-center justify-center transition",
              soundEnabled
                ? "bg-koburou-green-50 border-koburou-green-200 text-koburou-green-800 hover:bg-koburou-green-100"
                : "bg-gray-100 border-gray-200 text-gray-400 hover:text-gray-700"
            )}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {isAuthenticated && profile ? (
            <Link
              href="/dashboard"
              className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300 hover:border-koburou-gold-400 transition"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-koburou-green-700 to-koburou-green-900 flex items-center justify-center shadow-sm select-none">
                <AvatarIcon avatarId={profile.avatar_url} className="h-4 w-4 text-koburou-gold-300" />
              </div>
              <div className="flex flex-col text-left leading-none">
                <span className="text-xs font-bold text-koburou-green-950 max-w-[110px] truncate">
                  {profile.username}
                </span>
                <span className="text-[10px] text-koburou-gold-700 font-extrabold font-sans mt-0.5">
                  {formatXP(profile.xp)} XP
                </span>
              </div>
            </Link>
          ) : (
            <Link href="/login">
              <Button variant="outline" size="sm" leftIcon={<User className="h-4 w-4" />}>
                Connexion
              </Button>
            </Link>
          )}

          <Link href="/quiz">
            <Button variant="gold" size="sm" leftIcon={<Sparkles className="h-4 w-4" />}>
              Jouer
            </Button>
          </Link>
        </div>

        {/* Actions Mobile & Tablette (< lg) */}
        <div className="flex items-center gap-1.5 lg:hidden flex-shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Couper les sons" : "Activer les sons"}
            className={cn(
              "h-9 w-9 rounded-xl border flex items-center justify-center transition touch-manipulation",
              soundEnabled
                ? "bg-koburou-green-50 border-koburou-green-200 text-koburou-green-800"
                : "bg-gray-100 border-gray-200 text-gray-400"
            )}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {isAuthenticated && profile && (
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-koburou-sand-100 border border-koburou-sand-300 text-xs font-extrabold text-koburou-gold-700"
              aria-label="Mon tableau de bord"
            >
              <AvatarIcon avatarId={profile.avatar_url} className="h-3.5 w-3.5 text-koburou-green-800" />
              <span className="font-sans">{formatXP(profile.xp)}</span>
            </Link>
          )}

          <Link href="/quiz">
            <Button variant="gold" size="sm" className="px-3 h-9 text-xs">
              Jouer
            </Button>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="h-10 w-10 flex items-center justify-center rounded-xl text-gray-700 hover:bg-koburou-sand-200 active:bg-koburou-sand-300 transition touch-manipulation"
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Backdrop mobile pour fermer au clic extérieur */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 top-[76px] sm:top-[88px] bg-koburou-dark-950/50 backdrop-blur-sm z-30"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Dropdown Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden relative z-40 border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-1.5 shadow-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {navLinks.concat(mobileExtraLinks).map((link) => {
            const Icon = link.icon;
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 min-h-[48px] rounded-xl text-sm font-semibold transition-colors touch-manipulation",
                  isActive
                    ? "bg-koburou-green-100 text-koburou-green-900 font-bold"
                    : "text-gray-700 hover:bg-koburou-sand-100 active:bg-koburou-sand-200"
                )}
              >
                <Icon className="h-5 w-5 text-koburou-green-700 flex-shrink-0" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <div className="pt-4 mt-2 border-t border-gray-100 flex flex-col gap-2.5">
            {isAuthenticated && profile ? (
              <div className="space-y-2.5">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-koburou-green-700 to-koburou-green-900 flex items-center justify-center flex-shrink-0">
                    <AvatarIcon avatarId={profile.avatar_url} className="h-5 w-5 text-koburou-gold-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-koburou-green-950 truncate">
                      {profile.username}
                    </div>
                    <div className="text-xs text-koburou-gold-700 font-bold">
                      {formatXP(profile.xp)} XP • {profile.level}
                    </div>
                  </div>
                </Link>
                <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="block">
                  <Button variant="outline" className="w-full">
                    Mon Profil & Badges
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full text-xs">
                    Connexion
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full text-xs">
                    Inscription
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
