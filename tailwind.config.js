/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#f8f8f8',
        navy: {
          DEFAULT: '#011d3b',
          dark: '#001228',
          soft: '#0b2f57',
        },
        brand: {
          DEFAULT: '#e82027',
          dark: '#c4161c',
          light: '#fdecec',
        },
        ink: '#011d3b',
        muted: '#52627a',
        line: '#dde2e8',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
