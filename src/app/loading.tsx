import React from "react";

export default function Loading() {
  return (
    <div className="min-h-[60vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 animate-pulse">
      <div className="h-40 sm:h-48 rounded-3xl bg-koburou-green-900/15" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="h-44 rounded-2xl bg-koburou-sand-200/80" />
        <div className="h-44 rounded-2xl bg-koburou-sand-200/80" />
        <div className="h-44 rounded-2xl bg-koburou-sand-200/80" />
      </div>
    </div>
  );
}
