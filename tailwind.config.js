/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        shine: {
          "0%": { transform: "translateX(-200%)" },
          "50%": { transform: "translateX(200%)" },
          "100%": { transform: "translateX(-200%)" },
        },
      },
      animation: {
        shine: "shine 6s linear infinite",
      },
    },
  },
  plugins: [],
};

