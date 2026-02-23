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
        gold: '#C68F32',
        'gold-dark': '#A67C2A',
        'gold-light': '#D9A852',
        dark: '#0a0a0a',
        'dark-2': '#1a1a1a',
        'dark-3': '#2a2a2a',
        cream: '#e7e0d0',
        'cream-light': '#f6eddc',
      },
      backgroundImage: {
        'overlay-video':
          'radial-gradient(circle at center, rgba(252, 183, 85, 0.12), transparent 50%), linear-gradient(to bottom, rgba(5, 5, 7, 0.45), rgba(5, 5, 7, 0.65))',
        'progress-fill':
          'linear-gradient(90deg, rgba(198, 143, 50, 0.8), rgba(252, 183, 85, 0.9))',
        'nav-underline': 'linear-gradient(90deg, #fcb755, #ffe3aa)',
      },
    },
  },
  plugins: [],
};
