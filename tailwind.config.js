/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0d101a',
        surface: '#131a2c',
        'surface-elevated': '#192642',
        limestone: '#f6f6f1',
        'limestone-dim': 'rgba(246, 246, 241, 0.65)',
        'powder-sky': '#bad1de',
        'velvet-plum': '#3a0d29',
        gold: '#d5b23d',
        border: 'rgba(246, 246, 241, 0.12)',
      },
      fontFamily: {
        serif: ['"Bodoni Moda"', 'Cinzel', 'serif'],
        display: ['"Italiana"', '"Bodoni Moda"', 'serif'],
        script: ['"Pinyon Script"', '"Alex Brush"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.35em',
        'mega-wide': '0.8em',
      },
    },
  },
  plugins: [],
}
