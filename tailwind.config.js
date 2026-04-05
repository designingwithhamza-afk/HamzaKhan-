/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        surface: '#111111',
        card: '#161616',
        accent: '#FF4D00',
        border: '#222222',
        muted: '#666666',
        'muted-light': '#888888',
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'line-extend': 'lineExtend 2s ease-in-out infinite',
      },
      keyframes: {
        lineExtend: {
          '0%, 100%': { height: '20px' },
          '50%': { height: '40px' },
        },
      },
    },
  },
  plugins: [],
}
