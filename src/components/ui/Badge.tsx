import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "gold" | "green" | "level" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-koburou-sand-200 text-koburou-dark-900 border border-koburou-sand-300",
    gold: "bg-koburou-gold-100 text-koburou-gold-900 border border-koburou-gold-300 font-semibold",
    green: "bg-koburou-green-100 text-koburou-green-800 border border-koburou-green-300 font-medium",
    level: "bg-gradient-to-r from-koburou-green-700 to-koburou-green-900 text-white font-bold shadow-sm border border-koburou-green-600",
    outline: "border border-current text-koburou-green-700",
    danger: "bg-red-100 text-red-800 border border-red-200",
  };

  const sizeStyles = {
    sm: "px-2 py-0.5 text-[11px] rounded-md gap-1",
    md: "px-2.5 py-1 text-xs rounded-lg gap-1.5",
    lg: "px-3.5 py-1.5 text-sm rounded-xl gap-2",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center font-medium transition-colors select-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
