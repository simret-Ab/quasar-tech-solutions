/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        deep: {
          surface: '#0b1020',
          panel: '#111827',
          accent: '#a78bfa',
          accent2: '#818cf8',
          text: '#f8fafc',
          subtext: '#cbd5e1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
