"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, HelpCircle, MapPin, Swords, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  const tabs = [
    { href: "/", label: "Accueil", icon: Home },
    { href: "/quiz", label: "Quiz", icon: HelpCircle },
    { href: "/explore", label: "Explorer", icon: MapPin },
    { href: "/duels", label: "Duels", icon: Swords },
    { href: "/dashboard", label: "Profil", icon: User },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-koburou-green-900/10 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe">
      <div className="grid grid-cols-5 h-16 items-center px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center py-1 transition-colors select-none",
                isActive
                  ? "text-koburou-green-800 font-bold"
                  : "text-gray-500 hover:text-koburou-green-700"
              )}
            >
              <div
                className={cn(
                  "p-1 rounded-xl transition-all",
                  isActive && "bg-koburou-green-100 text-koburou-green-800 scale-110"
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
