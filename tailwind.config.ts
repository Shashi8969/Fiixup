import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      fontFamily: {
        nunito: ["Nunito", "system-ui", "sans-serif"], // ✅ removed extra fallback
      },

      // ✅ Keep ONLY animations you actually use
      keyframes: {
        carBounce: {
          from: { transform: "translateY(0px)" },
          to: { transform: "translateY(-3px)" },
        },
        cloudDrift: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(720px)" },
        },
      },

      animation: {
        car: "carBounce 0.3s ease-in-out infinite alternate",
        cloud: "cloudDrift 14s linear infinite",
      },
    },
  },

  plugins: [],
} satisfies Config;