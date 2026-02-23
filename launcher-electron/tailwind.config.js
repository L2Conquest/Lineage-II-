import baseConfig from '../tailwind.config.js';

/** @type {import('tailwindcss').Config} */
export default {
  ...baseConfig,
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
    '../index.html',
    '../src/**/*.{js,ts,jsx,tsx}',
  ],
};

