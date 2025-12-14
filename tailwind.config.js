/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#ffffff', // primary: white
          accent: '#89cff0', // secondary: baby blue
          muted: '#64748b', // secondary: grey
        },
      },
      boxShadow: {
        card: '0 25px 70px rgba(15, 23, 42, 0.20)',
        soft: '0 20px 60px rgba(15, 23, 42, 0.12)',
      },
    },
  },
  plugins: [],
}

