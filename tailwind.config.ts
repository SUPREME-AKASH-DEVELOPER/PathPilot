import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { sign: "#5a209f", leaf: "#7233c4", tar: "#1d1b21", mist: "var(--mist)", ink: "var(--ink)", soft: "var(--soft)", rule: "var(--rule)", stone: "#f0bfcf", night: "#1d1420" },
      textColor: { sign: "var(--link)" },
      fontFamily: { sans: ["Overpass Variable", "Mukta", "system-ui", "sans-serif"], hindi: ["Mukta", "Overpass Variable", "sans-serif"] },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
} satisfies Config;
