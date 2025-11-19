/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neo-white': '#f0f0f0',
        'neo-yellow': '#FAFF00', // Bright Lemon Yellow
        'neo-pink': '#FF00FF',   // Magenta/Hot Pink
        'neo-cyan': '#00FFFF',   // Cyan
        'neo-black': '#000000',
      },
      boxShadow: {
        'neo': '4px 4px 0px 0px rgba(0,0,0,1)',
        'neo-hover': '0px 0px 0px 0px rgba(0,0,0,1)', // For the "click" effect
      },
      fontFamily: {
        'mono': ['"Space Mono"', 'monospace'],
        'sans': ['"Inter"', 'sans-serif'],
      },
      translate: {
        'box': '4px',
      }
    },
  },
  plugins: [],
}
