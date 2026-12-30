import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface KoburouLogoProps {
  className?: string;
  variant?: "full" | "icon" | "minimal";
  size?: "sm" | "md" | "lg" | "xl";
  light?: boolean;
  /** Utilise la version avec fond blanc (idéale pour cartes claires, authentification, etc.) */
  withBackground?: boolean;
  priority?: boolean;
}

export function KoburouLogo({
  className,
  variant = "full",
  size = "md",
  light = false,
  withBackground = false,
  priority = false,
}: KoburouLogoProps) {
  if (variant === "icon") {
    const iconPx = {
      sm: 32,
      md: 42,
      lg: 56,
      xl: 72,
    }[size];

    return (
      <Link
        href="/"
        aria-label="KOBUROU GAME — Accueil"
        className={cn("inline-flex items-center group select-none flex-shrink-0", className)}
      >
        <Image
          src="/images/logos/koburou-emblem.png"
          alt="Emblème KOBUROU GAME"
          width={iconPx}
          height={iconPx}
          priority={priority}
          className={cn(
            "object-contain transition-transform duration-200 group-hover:scale-105",
            light && "drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
          )}
        />
      </Link>
    );
  }

  // Ratio officiel 3:1 (960x320 transparent / 1200x400 fond blanc)
  const heightClasses = {
    sm: "h-11 sm:h-12",
    md: "h-14 sm:h-16",
    lg: "h-16 sm:h-20",
    xl: "h-24 sm:h-32",
  }[size];

  const src = withBackground
    ? "/images/logos/koburou-logo-bg.png"
    : "/images/logos/koburou-logo-transparent.png";

  return (
    <Link
      href="/"
      aria-label="KOBUROU GAME by Explore Parakou — Accueil"
      className={cn("inline-flex items-center group select-none flex-shrink-0", className)}
    >
      <div
        className={cn(
          "relative inline-flex items-center transition-transform duration-200 group-hover:scale-[1.02]",
          withBackground &&
            "bg-white rounded-2xl px-3.5 py-2 shadow-md border border-koburou-green-900/10"
        )}
      >
        <Image
          src={src}
          alt="KOBUROU GAME by Explore Parakou"
          width={withBackground ? 1200 : 960}
          height={withBackground ? 400 : 320}
          priority={priority}
          sizes={
            size === "xl"
              ? "(max-width: 640px) 240px, 300px"
              : size === "lg"
              ? "(max-width: 640px) 180px, 220px"
              : size === "md"
              ? "160px"
              : "130px"
          }
          className={cn(
            "w-auto object-contain",
            heightClasses,
            light && !withBackground && "drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          )}
        />
      </div>
    </Link>
  );
}
