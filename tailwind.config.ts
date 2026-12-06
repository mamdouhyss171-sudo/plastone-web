import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--card)",
        border: "var(--border)",
        ink: "var(--text-primary)",
        muted: "var(--text-muted)",
        terracotta: "var(--accent-primary)",
        "terracotta-soft": "var(--accent-primary-soft)",
        forest: "var(--accent-secondary)",
        "forest-soft": "var(--accent-secondary-soft)",
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "var(--font-ibm-arabic)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "var(--font-ibm-arabic)", "system-ui", "sans-serif"],
        arabic: ["var(--font-ibm-arabic)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        architectural: "0 1px 2px rgba(20, 22, 25, 0.04), 0 12px 32px -12px rgba(20, 22, 25, 0.12)",
        "architectural-dark": "0 1px 2px rgba(0, 0, 0, 0.35), 0 16px 40px -12px rgba(0, 0, 0, 0.55)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
