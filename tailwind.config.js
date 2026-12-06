/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        crimson: "rgb(var(--crimson) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        pine: "rgb(var(--pine) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["Fraunces", "Iowan Old Style", "Palatino Linotype", "Palatino", "serif"],
        sans: ["Source Sans 3", "Source Sans Pro", "Segoe UI", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 rgb(var(--line)), 0 18px 40px -28px rgb(0 0 0 / 0.45)",
      },
    },
  },
  plugins: [],
};
