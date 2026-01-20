import React from "react";
import clsx from "clsx";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "expert" | "advanced" | "intermediate" | "basic" | "default";
  children: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "default", className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={clsx(
          // Base styles - Pill shape
          "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold transition-all duration-200",
          "hover:scale-105 cursor-default",

          // Variant styles
          {
            // Expert level
            "bg-indigo-100 text-indigo-700 border border-indigo-300":
              variant === "expert",

            // Advanced level
            "bg-primary-cyan/10 text-primary-cyan border border-primary-cyan/30":
              variant === "advanced",

            // Intermediate level
            "bg-blue-100 text-blue-700 border border-blue-300":
              variant === "intermediate",

            // Basic level
            "bg-gray-100 text-gray-700 border border-gray-300":
              variant === "basic",

            // Default (for tech tags without proficiency)
            "bg-slate-100 text-slate-700 border border-slate-300":
              variant === "default",
          },

          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
