import React from "react";
import Link from "next/link";
import { KoburouLogo } from "@/components/brand/KoburouLogo";
import { MapPin, Heart, ShieldCheck, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-koburou-dark-900 text-white pt-14 pb-24 lg:pb-14 border-t-4 border-koburou-gold-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo & Vision */}
          <div className="md:col-span-2 space-y-4">
            <KoburouLogo size="lg" variant="full" light />
            <p className="text-gray-300 text-sm max-w-md leading-relaxed">
              <strong>KOBUROU GAME</strong> est la plateforme ludique officielle d’immersion culturelle, de découverte touristique et de compétition de la ville de Parakou, initiée par l’écosystème <strong>Explore Parakou</strong>.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-koburou-green-900/80 border border-koburou-green-700/50 text-xs text-emerald-300">
              <Sparkles className="h-3.5 w-3.5 text-koburou-gold-400" />
              <span>La ville se découvre. Le savoir se joue.</span>
            </div>
          </div>

          {/* Modes de jeu */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase text-koburou-gold-400 font-display">
              Modes de Jeu
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/quiz" className="hover:text-koburou-gold-300 transition">
                  Quiz Kobourou
                </Link>
              </li>
              <li>
                <Link href="/mystery" className="hover:text-koburou-gold-300 transition">
                  Photo Mystère
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-koburou-gold-300 transition">
                  Explore Parakou (Carte & Missions)
                </Link>
              </li>
              <li>
                <Link href="/duels" className="hover:text-koburou-gold-300 transition">
                  Duels Multijoueur
                </Link>
              </li>
              <li>
                <Link href="/tournaments" className="hover:text-koburou-gold-300 transition">
                  Tournois Officiels
                </Link>
              </li>
            </ul>
          </div>

          {/* Communauté & Écosystème */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase text-koburou-gold-400 font-display">
              Explore Parakou
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/leaderboard" className="hover:text-koburou-gold-300 transition">
                  Classements & Quartiers
                </Link>
              </li>
              <li>
                <a
                  href="https://exploreparakou.vercel.app/culture.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-koburou-gold-300 transition"
                >
                  Portail Culture Explore Parakou
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-koburou-gold-300 transition">
                  Espace Administration
                </Link>
              </li>
              <li className="flex items-center gap-2 text-xs text-emerald-300 pt-2">
                <MapPin className="h-4 w-4 text-koburou-gold-400 flex-shrink-0" />
                <span>Parakou, Borgou, République du Bénin</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre inférieure */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} KOBUROU GAME — Explore Parakou. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-koburou-green-400" />
              Protection des mineurs & fair-play
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
