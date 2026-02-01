/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'gold': '#C68F32',
        'gold-dark': '#A67C2A',
        'gold-light': '#D9A852',
        'dark': '#0a0a0a',
        'dark-2': '#1a1a1a',
        'dark-3': '#2a2a2a',
      },
    },
  },
  plugins: [],
}
