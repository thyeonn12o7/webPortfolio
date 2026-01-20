import React from "react";
import clsx from "clsx";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "destructive";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", className, disabled, children, ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={clsx(
          // Base styles
          "inline-flex items-center justify-center font-bold transition-all duration-300",
          "rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed",

          // Variant styles
          {
            // Primary variant
            "bg-primary-cyan text-background-dark hover:bg-white hover:scale-105 shadow-md hover:shadow-lg focus:ring-primary-cyan":
              variant === "primary" && !disabled,

            // Secondary variant
            "bg-secondary text-white hover:bg-slate-700 hover:scale-105 shadow-md hover:shadow-lg focus:ring-secondary":
              variant === "secondary" && !disabled,

            // Destructive variant
            "bg-destructive text-white hover:bg-rose-600 hover:scale-105 shadow-md hover:shadow-lg focus:ring-destructive":
              variant === "destructive" && !disabled,
          },

          // Size styles
          {
            "px-3 py-1.5 text-xs": size === "sm",
            "px-4 py-2 text-sm": size === "md",
            "px-6 py-3 text-base": size === "lg",
          },

          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
