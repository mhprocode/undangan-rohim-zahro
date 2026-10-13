export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: '#ffffff',
        alabaster: '#f0f4fb',
        ivory: '#e8eef8',
        pearl: '#d6e2f5',
        charcoal: {
          900: '#0d1b2a',
          800: '#1b2d45',
          700: '#2c4163',
          600: '#4a6487',
          500: '#6b86a8'
        },
        gold: {
          50:  '#eef4ff',
          100: '#daeaff',
          200: '#b3d1ff',
          300: '#80b3f8',
          400: '#4d90f0',
          500: '#2563eb',
          600: '#1a4fc7',
          700: '#1240a0',
          800: '#0d3280',
          900: '#092468'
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
