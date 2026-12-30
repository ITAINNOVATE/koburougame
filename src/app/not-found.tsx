import React from "react";
import Link from "next/link";
import { Compass, Home, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full rounded-3xl bg-white border border-koburou-green-900/10 shadow-xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-koburou-green-100 text-koburou-green-800 flex items-center justify-center mx-auto">
          <Compass className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-koburou-gold-700">
            Erreur 404
          </div>
          <h1 className="text-2xl font-extrabold text-koburou-green-950 font-display">
            Page introuvable à Parakou
          </h1>
          <p className="text-sm text-gray-600">
            Ce chemin ne mène à aucun quartier connu de KOBUROU GAME. Reprenez la route vers le quiz ou l&apos;accueil !
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <Link href="/" className="flex-1">
            <Button variant="primary" size="md" className="w-full font-bold" leftIcon={<Home className="h-4 w-4" />}>
              Accueil
            </Button>
          </Link>
          <Link href="/quiz" className="flex-1">
            <Button variant="gold" size="md" className="w-full font-bold" leftIcon={<HelpCircle className="h-4 w-4" />}>
              Jouer au Quiz
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
