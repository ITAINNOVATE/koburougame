"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Erreur capturée par le bouclier Kobourou:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-koburou-sand-50">
      <div className="max-w-md w-full rounded-3xl bg-white border border-koburou-green-900/10 shadow-xl p-7 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <AlertTriangle className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-koburou-green-950 font-display">
            Oups ! Un petit imprévu est survenu
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Pas d&apos;inquiétude, votre progression reste en sécurité. Vous pouvez relancer cette page en un clic.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <Button
            variant="gold"
            size="md"
            onClick={() => reset()}
            className="flex-1 font-bold"
            leftIcon={<RotateCcw className="h-4 w-4" />}
          >
            Réessayer
          </Button>
          <Link href="/" className="flex-1">
            <Button
              variant="outline"
              size="md"
              className="w-full"
              leftIcon={<Home className="h-4 w-4" />}
            >
              Accueil
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
