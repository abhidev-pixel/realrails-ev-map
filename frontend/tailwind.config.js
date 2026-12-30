/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dex: {
          bg: "#04060A",
          surface: "#080D14",
          border: "#1A2433",
          cyan: "#10B981",
          amber: "#F59E0B",
          indigo: "#34D399",
          tx: "#F8FAFC",
          tx2: "#94A3B8",
          tx3: "#64748B",
        },
      },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
        mono: ["monospace"],
      },
    },
  },
  plugins: [],
};