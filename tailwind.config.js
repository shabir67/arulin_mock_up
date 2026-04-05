/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#0D9488',
        secondary: '#F59E0B',
        accent: '#E85D30',
        success: '#16A34A',
        surface: '#FAFAF5',
      },
    },
  },
  plugins: [],
}
