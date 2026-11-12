/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Logo-derived Luxury Editorial Palette
        editorial: {
          bg: '#FAF9F6',          // Warm Alabaster / Ivory Canvas
          tint: '#F2EFEB',        // Soft Warm Grey Tint
          card: '#FFFFFF',        // Pure White Cards
          charcoal: '#1E1E22',    // Deep Charcoal / Onyx Headings
          muted: '#636369',       // Refined Body Text
          
          // Official Logo Colors
          grey: {
            DEFAULT: '#737373',   // Exact Logo Matte Grey
            light: '#9E9EA4',
            dark: '#3A3A3E',
            border: '#E2DFD8',
          },
          gold: {
            DEFAULT: '#B89248',   // Rich Warm Satin Gold (for contrasting bands)
            vibrant: '#F1CD63',   // Exact Logo Radiant Gold
            light: '#E8D298',
            dark: '#94722E',
            accent: '#D4AF37',
            banner: '#B58F47',    // Exact section band tone
          }
        },
        salon: {
          dark: '#141417',
          gold: '#F1CD63',
          grey: '#737373',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cinzel"', 'serif'],
        sans: ['"Montserrat"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(0, 0, 0, 0.08)',
        'luxury': '0 20px 40px -15px rgba(184, 146, 72, 0.25)',
      }
    },
  },
  plugins: [],
}
