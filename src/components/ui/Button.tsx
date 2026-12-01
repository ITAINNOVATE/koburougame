import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none rounded-xl touch-manipulation";

    const variantStyles = {
      primary:
        "bg-koburou-green-700 text-white hover:bg-koburou-green-800 focus-visible:ring-koburou-green-600 shadow-md hover:shadow-green-glow border border-koburou-green-600/30",
      secondary:
        "bg-koburou-green-100 text-koburou-green-900 hover:bg-koburou-green-200 focus-visible:ring-koburou-green-500",
      gold:
        "bg-gradient-to-r from-koburou-gold-500 to-koburou-gold-600 text-koburou-dark-900 font-bold hover:from-koburou-gold-400 hover:to-koburou-gold-500 shadow-md hover:shadow-gold-glow border border-koburou-gold-400/40 focus-visible:ring-koburou-gold-500",
      outline:
        "border-2 border-koburou-green-700 text-koburou-green-800 hover:bg-koburou-green-50 focus-visible:ring-koburou-green-600",
      ghost:
        "text-koburou-dark-900 hover:bg-koburou-sand-200 focus-visible:ring-koburou-green-600",
      danger:
        "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500 shadow-sm",
    };

    const sizeStyles = {
      sm: "min-h-[38px] px-3.5 py-2 text-xs gap-1.5",
      md: "min-h-[44px] px-5 py-2.5 text-sm gap-2",
      lg: "min-h-[52px] px-6 sm:px-7 py-3 text-base font-semibold gap-2.5 rounded-2xl",
      icon: "h-10 w-10 p-0",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {isLoading ? (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
