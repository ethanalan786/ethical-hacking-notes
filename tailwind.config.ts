import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#151515",
        panel: "#1d1d1d",
        panel2: "#262626",
        border: "#333333",
        accent: "#60a5fa",
        accent2: "#93c5fd",
        warn: "#f59e0b",
        danger: "#f43f5e",
        ok: "#34d399",
        muted: "#a3a3a3",
        // Part 5 (scan notes) theme
        sea: "#0e2a3a",
        foam: "#f2fbf9",
        coral: "#ff6b57",
        sun: "#ffc233",
        kelp: "#1fa87a",
        mist: "#d9eeea",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"],
        head: ["var(--font-fredoka)", "sans-serif"],
        body: ["var(--font-nunito)", "sans-serif"],
      },
      keyframes: {
        pop: {
          "0%": { opacity: "0", transform: "translateX(-24px) scale(.8)" },
          "100%": { opacity: "1", transform: "none" },
        },
        popR: {
          "0%": { opacity: "0", transform: "translateX(24px) scale(.8)" },
          "100%": { opacity: "1", transform: "none" },
        },
        ping2: {
          "0%": { transform: "scale(.2)", opacity: ".9" },
          "100%": { transform: "scale(1)", opacity: "0" },
        },
        fill: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        bob: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        pop: "pop .5s ease-out both",
        popR: "popR .5s ease-out both",
        ping2: "ping2 2.4s ease-out infinite",
        bob: "bob 2.2s ease-in-out infinite",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(96,165,250,0.15), 0 8px 30px rgba(96,165,250,0.08)",
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
    },
  },
  plugins: [],
};
export default config;
