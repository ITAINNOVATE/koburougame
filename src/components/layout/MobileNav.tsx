"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, HelpCircle, Camera, MapPin, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  const tabs = [
    { href: "/", label: "Accueil", icon: Home },
    { href: "/quiz", label: "Quiz", icon: HelpCircle },
    { href: "/mystery", label: "Mystère", icon: Camera },
    { href: "/explore", label: "Explorer", icon: MapPin },
    { href: "/dashboard", label: "Profil", icon: User },
  ];

  return (
    <nav
      aria-label="Navigation principale mobile"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-koburou-green-900/10 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-safe"
    >
      <div className="grid grid-cols-5 h-16 items-stretch px-1 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href) ||
                (tab.href === "/dashboard" &&
                  (pathname.startsWith("/profile") || pathname.startsWith("/settings")));

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "relative flex flex-col items-center justify-center py-1.5 transition-colors select-none touch-manipulation active:scale-95",
                isActive
                  ? "text-koburou-green-800 font-bold"
                  : "text-gray-500 hover:text-koburou-green-700"
              )}
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-koburou-gold-500" />
              )}
              <div
                className={cn(
                  "p-1.5 rounded-xl transition-all",
                  isActive && "bg-koburou-green-100 text-koburou-green-800"
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-[10px] leading-none mt-1 tracking-tight truncate max-w-full px-0.5">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
