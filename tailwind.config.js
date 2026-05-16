/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 20px 80px rgba(86, 88, 234, 0.18)",
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(96, 165, 250, 0.16), transparent 36%), radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.18), transparent 28%), linear-gradient(180deg, #040612 0%, #080d20 100%)'
      },
      colors: {
        surface: "#0c1120",
        surface2: "#111828",
        accent: "#7c3aed",
        accentSoft: "#8b5cf6",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
