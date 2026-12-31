/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm bright hospitality surfaces (matches printed Annapurna menu)
        ivory: '#faf6f0',
        sand: '#f3ebe0',
        paper: '#fffdf9',
        // Primary heritage brand accent (royal maroon from logo)
        maroon: {
          DEFAULT: '#6b1c1c',
          dark: '#4d1313',
          soft: '#852828',
        },
        // Secondary pure-veg brand accent (deep tulsi green from menu badges)
        forest: {
          DEFAULT: '#1d4f38',
          dark: '#143928',
          soft: '#e8f1ec',
        },
        // Tasteful antique gold accent for dividers & stars
        brass: {
          DEFAULT: '#b8893f',
          light: '#d4ab66',
          soft: '#f6eddc',
        },
        // Accessible ink typography
        ink: '#231a15',
        taupe: '#685b50',
        borderline: '#e5dac9',
        // Aliases kept safe if referenced anywhere
        obsidian: '#faf6f0',
        onyx: '#fffdf9',
        charcoal: '#f3ebe0',
        copper: '#6b1c1c',
        amber: '#b8893f',
        gold: '#b8893f',
        cream: '#231a15',
        muted: '#685b50',
        line: '#e5dac9',
        veg: '#1d4f38',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -15px rgba(35, 26, 21, 0.10)',
        elevated: '0 22px 50px -24px rgba(77, 19, 19, 0.18)',
        card: '0 6px 24px -10px rgba(35, 26, 21, 0.08)',
      },
    },
  },
  plugins: [],
}
