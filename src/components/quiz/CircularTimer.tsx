"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CircularTimerProps {
  timeLeft: number;
  totalTime: number;
  size?: number;
  strokeWidth?: number;
}

export function CircularTimer({
  timeLeft,
  totalTime,
  size = 64,
  strokeWidth = 6,
}: CircularTimerProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(timeLeft / totalTime, 0), 1);
  const strokeDashoffset = circumference - progress * circumference;

  const isCritical = timeLeft <= 5;
  const isWarning = timeLeft <= 10 && !isCritical;

  const strokeColor = isCritical
    ? "#DC2626" // Rouge vif
    : isWarning
    ? "#D97706" // Ambre/Orange
    : "#059669"; // Vert émeraude

  return (
    <div
      className={cn(
        "relative flex items-center justify-center transition-transform",
        isCritical && "scale-105 animate-pulse"
      )}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Cercle d'arrière-plan */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Arc de progression animé */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-300 ease-linear"
        />
      </svg>

      <span
        className={cn(
          "absolute font-extrabold font-sans text-sm select-none",
          isCritical
            ? "text-red-600 font-display text-base"
            : isWarning
            ? "text-amber-600"
            : "text-koburou-green-900"
        )}
      >
        {Math.max(Math.ceil(timeLeft), 0)}s
      </span>
    </div>
  );
}
