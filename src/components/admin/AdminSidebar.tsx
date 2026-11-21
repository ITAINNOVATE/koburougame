"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KoburouLogo } from "@/components/brand/KoburouLogo";
import { Badge } from "@/components/ui/Badge";
import { 
  LayoutDashboard, 
  HelpCircle, 
  MapPin, 
  AlertTriangle, 
  Users, 
  ArrowLeft, 
  ShieldCheck, 
  Shield, 
  Sparkles,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const pathname = usePathname();
  const [activeRole, setActiveRole] = useState<"super_admin" | "editorial_admin" | "moderator">("super_admin");
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/admin", label: "Vue d'ensemble", icon: LayoutDashboard },
    { href: "/admin/questions", label: "Banque de Questions", icon: HelpCircle },
    { href: "/admin/locations", label: "Lieux & Missions", icon: MapPin },
    { href: "/admin/reports", label: "Signalements", icon: AlertTriangle },
  ];

  return (
    <>
      {/* Mobile Top Toggle */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-koburou-green-950 text-white border-b border-koburou-green-800">
        <KoburouLogo size="sm" variant="minimal" light />
        <div className="flex items-center gap-2">
          <Badge variant="gold" size="sm">
            Espace Admin
          </Badge>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 rounded-lg bg-white/10 text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Sidebar Desktop & Mobile Drawer */}
      <aside
        className={cn(
          "w-64 bg-koburou-dark-950 text-white flex flex-col justify-between p-5 border-r border-gray-800 z-30 transition-transform lg:translate-x-0",
          mobileOpen
            ? "fixed inset-y-0 left-0 translate-x-0"
            : "hidden lg:flex min-h-screen"
        )}
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <KoburouLogo size="md" variant="full" light />
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-semibold text-koburou-gold-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Back-Office Sécurisé</span>
            </div>
          </div>

          {/* Rôle Actif / Sélecteur RBAC */}
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">
              Rôle Actif (Simulation RBAC) :
            </span>
            <select
              value={activeRole}
              onChange={(e) => setActiveRole(e.target.value as any)}
              className="w-full bg-koburou-dark-900 border border-gray-700 text-xs rounded-xl px-2.5 py-1.5 text-white focus:outline-none focus:border-koburou-gold-400 cursor-pointer"
            >
              <option value="super_admin">Super Administrateur</option>
              <option value="editorial_admin">Administrateur Éditorial</option>
              <option value="moderator">Modérateur</option>
            </select>
          </div>

          {/* Liens de Navigation */}
          <nav className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive =
                link.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all",
                    isActive
                      ? "bg-koburou-gold-500 text-koburou-dark-900 font-bold shadow-md"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Retour au site joueur */}
        <div className="pt-6 border-t border-gray-800 space-y-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour à l'Espace Joueur</span>
          </Link>
          <div className="text-[10px] text-gray-500">
            KOBUROU GAME • Explore Parakou
          </div>
        </div>
      </aside>
    </>
  );
}
