/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#111111',
        teal: '#C6A15B',
        'ice-blue': '#F7F3E9',
        slate: '#333333',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(16, 44, 70, 0.10)',
      },
    },
  },
  plugins: [],
}
