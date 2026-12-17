import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#faf7f2",
        ink: "#1c1917",
        muted: "#78716c",
        accent: "#b45309",
        "accent-soft": "#fef3c7",
        line: "#e7e5e4",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(28,25,23,.04), 0 8px 24px rgba(28,25,23,.06)",
        card: "0 2px 6px rgba(28,25,23,.05), 0 12px 32px rgba(28,25,23,.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
