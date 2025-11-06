import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9edff',
          200: '#bfe0ff',
          300: '#9fd0ff',
          400: '#76bcff',
          500: '#459fff',
          600: '#2e7fe6',
          700: '#2263b4',
          800: '#1d4e8c',
          900: '#1c4574',
        },
        accent: {
          500: '#22c55e',
        },
      },
      boxShadow: {
        glow: '0 10px 30px rgba(69,159,255,0.35)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config
