/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#11100e',
        onyx: '#181613',
        charcoal: '#211e1a',
        copper: '#d6b88a',
        amber: '#e5cea6',
        gold: '#e8d4ae',
        cream: '#f6f2eb',
        muted: '#b4aba0',
        line: '#2a2620',
        spice: '#c48f6b',
        veg: '#89a889',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 10px 30px -12px rgba(214,184,138,0.28)',
        card: '0 16px 40px -24px rgba(0,0,0,0.65)',
      },
    },
  },
  plugins: [],
}
