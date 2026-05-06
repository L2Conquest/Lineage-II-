/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'Times New Roman', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        gold: '#C0392B',
        'gold-dark': '#922B21',
        'gold-light': '#E74C3C',
        dark: '#0a0a0a',
        'dark-2': '#1a1a1a',
        'dark-3': '#2a2a2a',
        cream: '#e7e0d0',
        'cream-light': '#f6eddc',
      },
      backgroundImage: {
        'overlay-video': 'none',
        'progress-fill':
          'linear-gradient(90deg, rgba(192, 57, 43, 0.8), rgba(231, 76, 60, 0.9))',
        'nav-underline': 'linear-gradient(90deg, #E74C3C, #ff9999)',
      },
    },
  },
  plugins: [],
};
