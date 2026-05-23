import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // deep cognitive void — faintly violet-black
        void: {
          950: "#05060b",
          900: "#0a0a14",
          800: "#10101f",
          700: "#17182c",
          600: "#22233f",
          500: "#2e3056",
        },
        // magenta-rose — the PRIMARY signal: a claim staked in the mind
        ion: {
          600: "#e11d6b",
          500: "#ff2d75",
          400: "#ff5c93",
          300: "#ff8fb5",
        },
        // cyan — perception / live signal / data
        cyan: {
          600: "#0fb5d6",
          500: "#22d3ee",
          400: "#5ce4f5",
          300: "#9bf0fb",
        },
        // violet — abstraction / memory / the symbolic
        plasma: {
          600: "#7c3aed",
          500: "#9b5cff",
          400: "#b98cff",
          300: "#d4bcff",
        },
        // light text on void — cool neutral
        ghost: {
          50: "#f7f5fb",
          100: "#ece9f6",
          200: "#cfc9e2",
          300: "#a59ec2",
          500: "#736c92",
          700: "#473f62",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"Space Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Sans SC"', "sans-serif"],
      },
      boxShadow: {
        ioncard: "inset 0 1px 0 rgba(255,143,181,0.08), 0 24px 60px -28px rgba(0,0,0,0.92)",
        glow: "0 0 40px -8px rgba(255,45,117,0.55)",
        glowcyan: "0 0 36px -8px rgba(34,211,238,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
