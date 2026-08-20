/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        gold: '#FFD700',
        'gold-light': '#FFF3B0',

        dark: {
          100: '#111827',
          200: '#1F2937',
        },
      },
    },
  },
  plugins: [],
};