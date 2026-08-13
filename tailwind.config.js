/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f9f5',
          100: '#e3f0e7',
          500: '#8dbc9a',
          600: '#6fa57e',
          700: '#4d805c',
          800: '#2d573c',
          900: '#1a3c34',
        }
      }
    },
  },
  plugins: [],
}
