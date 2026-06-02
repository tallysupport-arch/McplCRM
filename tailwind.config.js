/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pucho: {
          dark: '#111834',
          purple: '#8b5cf6',
          blue: '#3b82f6',
          light: '#f8f9fc',
        },
        accent: {
          green: '#A0D296',
          greenText: '#5A7C60',
        }
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(139, 92, 246, 0.15)',
        'subtle': '0 2px 10px rgba(0,0,0,0.05)',
        'card': '0px 10px 10px rgba(0,0,0,0.02)',
        'card-hover': '0px 20px 25px rgba(0,0,0,0.05)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      }
    },
  },
  plugins: [],
}
