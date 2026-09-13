/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: '#ffffff',
        alabaster: '#faf9f6',
        ivory: '#f5f3ee',
        pearl: '#f0ece3',
        charcoal: {
          900: '#1a1c1e',
          800: '#2c3034',
          700: '#3f444a',
          600: '#5a6068',
          500: '#757c85'
        },
        gold: {
          50: '#fbf9f2',
          100: '#f6f1df',
          200: '#ebe1ba',
          300: '#dfce90',
          400: '#d1b866',
          500: '#c5a059',
          600: '#ad8542',
          700: '#8c6734',
          800: '#72522e',
          900: '#5e4329'
        }
      },
      fontFamily: {
        italiana: ['Italiana', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        playfair: ['Playfair Display', 'serif'],
        script: ['Pinyon Script', 'cursive'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        arabic: ['Amiri', 'serif']
      },
      animation: {
        'fade-in': 'fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'zoom-in-soft': 'zoomInSoft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'spin-slow': 'spin 18s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        zoomInSoft: {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        }
      }
    },
  },
  plugins: [],
}
