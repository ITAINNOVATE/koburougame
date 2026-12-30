"use client";

import React from "react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex items-center justify-center bg-[#FCFBF7] text-[#0E1522] p-4 font-sans">
        <div className="max-w-md w-full rounded-3xl bg-white border border-emerald-900/10 shadow-xl p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold text-emerald-950">
            KOBUROU GAME — Récupération rapide
          </h1>
          <p className="text-sm text-gray-600">
            Une erreur inattendue a été interceptée pour éviter tout blocage. Cliquez ci-dessous pour reprendre immédiatement.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => reset()}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold text-sm transition"
            >
              Recharger l&apos;application
            </button>
            <a
              href="/"
              className="px-5 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold text-sm transition"
            >
              Retour à l&apos;accueil
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
