"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KoburouLogo } from "@/components/brand/KoburouLogo";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useAuth } from "@/context/AuthContext";
import { getAvatarById } from "@/lib/avatars";
import { formatXP } from "@/lib/utils";
import { 
  Sparkles, 
  MapPin, 
  HelpCircle, 
  Camera, 
  BookOpen, 
  Swords, 
  Trophy, 
  User, 
  Menu, 
  X,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { profile, isAuthenticated } = useAuth();

  const userAvatar = profile ? getAvatarById(profile.avatar_url || "guerrier-bariba") : null;

  const navLinks = [
    { href: "/quiz", label: "Quiz Kobourou", icon: HelpCircle },
    { href: "/explore", label: "Explore Parakou", icon: MapPin },
    { href: "/mystery", label: "Photo Mystère", icon: Camera },
    { href: "/culture", label: "Culture & Savoirs", icon: BookOpen },
    { href: "/duels", label: "Duels", icon: Swords },
    { href: "/leaderboard", label: "Classements", icon: Trophy },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-koburou-green-900/10 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Logo */}
        <KoburouLogo size="md" variant="full" />

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-150",
                  isActive
                    ? "bg-koburou-green-100/80 text-koburou-green-900 shadow-sm"
                    : "text-gray-700 hover:text-koburou-green-800 hover:bg-koburou-sand-100"
                )}
              >
                <Icon className={cn("h-4 w-4", isActive ? "text-koburou-green-700" : "text-gray-500")} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions Joueur & Auth */}
        <div className="hidden sm:flex items-center gap-3">
          {isAuthenticated && profile ? (
            <Link href="/dashboard" className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-koburou-sand-100 border border-koburou-sand-300 hover:border-koburou-gold-400 transition">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-koburou-green-700 to-koburou-green-900 flex items-center justify-center text-sm shadow-xs select-none">
                {userAvatar?.iconSvg || "👑"}
              </div>
              <div className="flex flex-col text-left leading-none">
                <span className="text-xs font-bold text-koburou-green-950">
                  {profile.username}
                </span>
                <span className="text-[10px] text-koburou-gold-700 font-extrabold font-sans mt-0.5">
                  {formatXP(profile.xp)} XP • {profile.level}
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

        {/* Hamburger Mobile Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/quiz">
            <Button variant="gold" size="sm" className="px-3">
              Jouer
            </Button>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-gray-700 hover:bg-koburou-sand-200 transition"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium",
                  isActive
                    ? "bg-koburou-green-100 text-koburou-green-900 font-bold"
                    : "text-gray-700 hover:bg-koburou-sand-100"
                )}
              >
                <Icon className="h-5 w-5 text-koburou-green-700" />
                <span>{link.label}</span>
              </Link>
            );
          })}
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-2.5">
            {isAuthenticated && profile ? (
              <div className="space-y-2">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-xl bg-koburou-sand-100"
                >
                  <div className="text-2xl">{userAvatar?.iconSvg}</div>
                  <div>
                    <div className="text-sm font-bold text-koburou-green-950">
                      {profile.username}
                    </div>
                    <div className="text-xs text-koburou-gold-700 font-bold">
                      {formatXP(profile.xp)} XP ({profile.level})
                    </div>
                  </div>
                </Link>
                <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full text-xs">
                    Mon Profil & Badges
                  </Button>
                </Link>
              </div>
            ) : (
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full">
                  Espace Joueur / Connexion
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
