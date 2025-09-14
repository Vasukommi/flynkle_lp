/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './js/**/*.js'],
  safelist: ['opacity-100', 'translate-y-0'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effaff',
          100: '#def4ff',
          200: '#b6e7ff',
          300: '#86d6ff',
          400: '#4ec1ff',
          500: '#11a2ff',
          600: '#007fe0',
          700: '#0063b3',
          800: '#084f8b',
          900: '#0b426f',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.08)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.2)',
      },
      keyframes: {
        feed: {
          '0%, 45%': { transform: 'translateY(0)' },
          '55%': { transform: 'translateY(-48px)' },
          '100%': { transform: 'translateY(0)' },
        },
        subtlePulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.01)' },
        },
      },
      animation: {
        feed: 'feed 14s ease-in-out infinite',
        subtlePulseOnce: 'subtlePulse 600ms ease-in-out 1',
      },
    },
  },
};

