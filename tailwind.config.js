import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F6',
        ink: '#1C1917',
        brand: {
          DEFAULT: '#2A59FF',
          dark: '#1E44D6',
          soft: '#EEF2FF',
        },
        sun: {
          DEFAULT: '#F5C24B',
          soft: '#FEF6E1',
        },
      },
      fontFamily: {
        sans: ['"Manrope Variable"', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Newsreader Variable"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(28, 25, 23, 0.04), 0 1px 3px rgba(28, 25, 23, 0.03)',
        lift: '0 12px 32px -12px rgba(28, 25, 23, 0.16), 0 4px 10px -4px rgba(28, 25, 23, 0.06)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: ['light'],
    logs: false,
  },
};
