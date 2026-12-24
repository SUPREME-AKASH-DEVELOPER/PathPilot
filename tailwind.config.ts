import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { sign: "#00573D", leaf: "#007A55", tar: "#2B3135", mist: "#EFF4F2", sky: "#CFE4EC", ink: "#12211B", soft: "#475850", rule: "#C6D3CD", stone: "#F2B705" },
      fontFamily: { sans: ["Overpass Variable", "Mukta", "system-ui", "sans-serif"], hindi: ["Mukta", "Overpass Variable", "sans-serif"] },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
} satisfies Config;
