import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface KoburouLogoProps {
  className?: string;
  variant?: "full" | "icon" | "minimal";
  size?: "sm" | "md" | "lg" | "xl";
  light?: boolean;
}

export function KoburouLogo({
  className,
  variant = "full",
  size = "md",
  light = false,
}: KoburouLogoProps) {
  const sizeMap = {
    sm: "h-7 w-auto",
    md: "h-9 w-auto",
    lg: "h-12 w-auto",
    xl: "h-16 w-auto",
  };

  const iconSizes = {
    sm: 28,
    md: 36,
    lg: 48,
    xl: 64,
  };

  const px = iconSizes[size];

  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5 group select-none", className)}>
      {/* Emblème Kobourou (Stèle + Soleil doré d'Afrique + Flèches de l'Union) */}
      <div className="relative flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
        <svg
          width={px}
          height={px}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-md"
        >
          {/* Disque de fond lumineux */}
          <circle cx="32" cy="32" r="30" fill="url(#goldGradient)" />

          {/* Anneau protecteur vert émeraude */}
          <circle cx="32" cy="32" r="27.5" stroke="#064E3B" strokeWidth="2.5" />

          {/* Stèle centrale Kobourou (Monument emblématique de Parakou) */}
          <path
            d="M32 10L36 28H28L32 10Z"
            fill="#064E3B"
          />
          <path
            d="M32 12L34.5 27H29.5L32 12Z"
            fill="#10B981"
          />

          {/* Flèche gauche */}
          <path
            d="M20 18L27 34H21L17 21L20 18Z"
            fill="#065F46"
          />

          {/* Flèche droite */}
          <path
            d="M44 18L47 21L43 34H37L44 18Z"
            fill="#065F46"
          />

          {/* Socle du monument et remparts stylisés */}
          <rect x="18" y="34" width="28" height="6" rx="2" fill="#064E3B" />
          <rect x="22" y="40" width="20" height="4" rx="1.5" fill="#D97706" />
          <rect x="16" y="44" width="32" height="6" rx="2.5" fill="#047857" />

          {/* Étoile de la découverte au sommet */}
          <polygon
            points="32,6 33.5,9.5 37,10 34.3,12.3 35,16 32,14 29,16 29.7,12.3 27,10 30.5,9.5"
            fill="#FEF08A"
          />

          {/* Dégradés */}
          <defs>
            <linearGradient id="goldGradient" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FBBF24" />
              <stop offset="0.5" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Titre & Slogan */}
      {variant !== "icon" && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "font-extrabold tracking-tight font-display uppercase",
                size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : size === "xl" ? "text-3xl" : "text-xl",
                light ? "text-white" : "text-koburou-green-900"
              )}
            >
              KOBUROU
            </span>
            <span
              className={cn(
                "font-black tracking-wider uppercase px-1.5 py-0.5 rounded text-xs",
                "bg-koburou-gold-500 text-koburou-dark-900 font-sans shadow-sm"
              )}
            >
              GAME
            </span>
          </div>
          {variant === "full" && (
            <span
              className={cn(
                "text-[10px] tracking-widest uppercase font-medium",
                light ? "text-emerald-200" : "text-koburou-green-700"
              )}
            >
              Explore Parakou
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
