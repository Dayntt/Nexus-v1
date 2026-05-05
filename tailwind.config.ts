import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        app: {
          bg: "#0B0F14",
          panel: "#111827",
          panelSoft: "#151D2B",
          border: "#1F2937",
          muted: "#94A3B8",
          primary: "#3B82F6",
        },
      },
      boxShadow: {
        soft: "0 20px 70px rgba(0, 0, 0, 0.34)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
} satisfies Config;
