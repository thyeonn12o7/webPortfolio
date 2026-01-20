import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4F46E5", // Indigo 600
          cyan: "#00b9d1",
        },
        secondary: "#1E293B", // Slate 800
        background: {
          DEFAULT: "#F8FAFC", // Slate 50
          dark: "#121212",
          darker: "#0a0c0c",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          dark: "#1b2628",
        },
        terminal: {
          dark: "#1b2628",
          border: "#395256",
        },
        success: "#10B981", // Emerald 500
        destructive: "#F43F5E", // Rose 500
        "text-dim": "#9ab8bc",
        "border-color": "#27383a",
        "accent-magenta": "#FF00FF",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        sans: ["Pretendard", "Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;
