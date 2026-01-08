/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette PyFlow extraite du Design System
        slate: {
          950: '#020617', // Background principal
          900: '#0f172a', // Surfaces
          800: '#1e293b', // Cards
          700: '#334155', // Borders
          300: '#cbd5e1', // Texte principal
          400: '#94a3b8', // Texte secondaire
        },
        cyan: {
          500: '#06b6d4',
          400: '#22d3ee', // Highlights, Focus
        },
        purple: {
          600: '#9333ea', // IA Features
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'], // Pour l'éditeur de code
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(90deg, #2563eb 0%, #0891b2 100%)', // Blue -> Cyan
        'gradient-creative': 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)', // Purple -> Pink
        'gradient-text': 'linear-gradient(90deg, #60a5fa 0%, #22d3ee 50%, #60a5fa 100%)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(34, 211, 238, 0.3)', // Glow effet néon
      }
    },
  },
  plugins: [],
}