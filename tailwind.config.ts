import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        nunito: ["Nunito", "ui-rounded", "system-ui", "sans-serif"],
      },
      keyframes: {
        cloudDrift:   { from: { transform: "translateX(0)" }, to: { transform: "translateX(720px)" } },
        dashMove:     { from: { backgroundPosition: "0 0" }, to: { backgroundPosition: "-48px 0" } },
        carBounce:    { from: { transform: "translateY(0px) rotate(-0.5deg)" }, to: { transform: "translateY(-3px) rotate(0.5deg)" } },
        carSway:      { "0%,100%": { left: "28%" }, "50%": { left: "32%" } },
        speedFade:    { from: { opacity: "0.7", transform: "scaleX(1)" }, to: { opacity: "0.2", transform: "scaleX(0.6)" } },
        barrierPulse: { from: { transform: "scale(1) rotate(-2deg)" }, to: { transform: "scale(1.08) rotate(2deg)" } },
        puffOut:      { "0%": { transform: "translate(0,0) scale(1)", opacity: "0.6" }, "100%": { transform: "translate(-20px,-12px) scale(2.5)", opacity: "0" } },
      },
      animation: {
        cloud1:     "cloudDrift 14s linear infinite",
        cloud2:     "cloudDrift 20s linear -7s infinite",
        dash:       "dashMove 0.4s linear infinite",
        car:        "carBounce 0.3s ease-in-out infinite alternate, carSway 2.5s ease-in-out infinite",
        speedlines: "speedFade 0.4s ease-in-out infinite alternate",
        barrier:    "barrierPulse 1s ease-in-out infinite alternate",
        barrier2:   "barrierPulse 1s ease-in-out 0.3s infinite alternate",
        puff1:      "puffOut 0.6s ease-out infinite",
        puff2:      "puffOut 0.6s ease-out 0.2s infinite",
        puff3:      "puffOut 0.6s ease-out 0.4s infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;