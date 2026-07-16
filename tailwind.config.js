/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#080d27",
        mint: "#2bc7b6"
      },
      fontFamily: {
        sans: ["Manrope", "Arial", "sans-serif"]
      }
    },
  },
  plugins: [],
};
