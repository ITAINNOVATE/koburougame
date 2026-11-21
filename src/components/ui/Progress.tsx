import React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0 to 100
  max?: number;
  variant?: "green" | "gold" | "gradient";
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Progress({
  value,
  max = 100,
  variant = "gradient",
  showLabel = false,
  size = "md",
  className,
  ...props
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const heightMap = {
    sm: "h-2",
    md: "h-3",
    lg: "h-4",
  };

  const fillStyles = {
    green: "bg-koburou-green-600",
    gold: "bg-koburou-gold-500",
    gradient: "bg-gradient-to-r from-koburou-green-600 via-koburou-gold-500 to-koburou-gold-400",
  };

  return (
    <div className={cn("w-full space-y-1.5", className)} {...props}>
      {showLabel && (
        <div className="flex justify-between text-xs font-semibold text-gray-700">
          <span>Progression</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div
        className={cn(
          "w-full overflow-hidden rounded-full bg-koburou-sand-200 border border-koburou-sand-300/60 p-0.5",
          heightMap[size]
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out shadow-sm",
            fillStyles[variant]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
