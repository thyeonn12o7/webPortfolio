import React from "react";
import clsx from "clsx";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass";
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = "default", className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          // Base styles
          "rounded-xl p-6 transition-all duration-300",

          // Variant styles
          {
            // Default variant
            "bg-surface border border-border-color shadow-md hover:shadow-lg":
              variant === "default",

            // Glassmorphism variant
            "glass-morphism bg-white/10 backdrop-blur-md": variant === "glass",
          },

          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
