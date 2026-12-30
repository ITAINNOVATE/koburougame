"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";

interface OptionButtonProps {
  index: number;
  text: string;
  isSelected: boolean;
  isCorrect?: boolean | null;
  showResult: boolean;
  disabled: boolean;
  onClick: () => void;
}

export function OptionButton({
  index,
  text,
  isSelected,
  isCorrect,
  showResult,
  disabled,
  onClick,
}: OptionButtonProps) {
  const letters = ["A", "B", "C", "D"];
  const letter = letters[index] || String(index + 1);

  let containerStyles = "border-gray-200 bg-white hover:border-koburou-green-400 hover:bg-koburou-green-50/50";
  let letterStyles = "bg-koburou-sand-200 text-koburou-green-950";

  if (isSelected && !showResult) {
    containerStyles = "border-koburou-gold-500 bg-koburou-gold-50 ring-2 ring-koburou-gold-400 shadow-md";
    letterStyles = "bg-koburou-gold-500 text-koburou-dark-900";
  }

  if (showResult) {
    if (isCorrect) {
      containerStyles = "border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500 shadow-sm animate-pop-in";
      letterStyles = "bg-emerald-600 text-white";
    } else if (isSelected && !isCorrect) {
      containerStyles = "border-red-500 bg-red-50 text-red-950 ring-2 ring-red-400 shadow-sm animate-shake";
      letterStyles = "bg-red-600 text-white";
    } else {
      containerStyles = "border-gray-200 bg-gray-50/60 opacity-60";
      letterStyles = "bg-gray-200 text-gray-500";
    }
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "w-full text-left p-3.5 sm:p-4 min-h-[54px] rounded-2xl border-2 transition-all duration-200 flex items-center justify-between gap-3 text-sm font-semibold select-none cursor-pointer disabled:cursor-default touch-manipulation active:scale-[0.99]",
        containerStyles
      )}
    >
      <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
        <span
          className={cn(
            "w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0 transition-colors shadow-sm",
            letterStyles
          )}
        >
          {letter}
        </span>
        <span className="leading-snug text-sm font-medium break-words">{text}</span>
      </div>

      {showResult && (
        <div className="flex-shrink-0">
          {isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
          {isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-500" />}
        </div>
      )}
    </button>
  );
}
