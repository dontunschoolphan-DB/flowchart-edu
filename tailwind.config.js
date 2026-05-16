/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
      boxShadow: {
        'neo': '4px 4px 0px 0px black',
        'neo-hover': '2px 2px 0px 0px black',
        'neo-pressed': '0px 0px 0px 0px black',
      },
      colors: {
        // Neubrutalism สี
        'neo-purple': '#9b8afe',
        'neo-green': '#c6f665',
        'neo-red': '#c92a42',
        'neo-orange': '#fab16d',
      },
    },
  },
  plugins: [],
}