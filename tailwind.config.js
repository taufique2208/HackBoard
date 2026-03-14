/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        void: "#0a0b0f",
        surface: "#111318",
        panel: "#181c24",
        border: "#252a35",
        amber: {
          400: "#fbbf24",
          500: "#f59e0b",
        },
        slate: {
          400: "#94a3b8",
          500: "#64748b",
        }
      }
    },
  },
  plugins: [],
}
