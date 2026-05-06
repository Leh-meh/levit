/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#09090B",
        card: "#111113",
        accent: "#7C3AED",
        gold: "#D4AF37",
        soft: "#E4E4E7",
      },
    },
  },
  plugins: [],
};
