import { join } from 'path';

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    join(__dirname, './src/**/*.{js,ts,jsx,tsx,mdx}')
  ],
  theme: {
    extend: {
      colors: {
        background: '#111111', // Very Dark Blackish
        primary: {
          DEFAULT: '#D4AF37', // Gold
          gold: '#FFD700',
          hover: '#B8860B', // Dark Gold
        },
        secondary: {
          DEFAULT: '#F5F5F5', // Cream / Warm Grey
        },
        text: {
          DEFAULT: '#EAEAEA', // Off White
        },
      },
    },
  },
  plugins: [],
};

export default config; 