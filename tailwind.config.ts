import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        sel: '#F4F0E8',      // Blanc Sel
        poivre: '#1B1A18',   // Noir Poivre
        ration: '#5A6E3A',   // Vert Ration
        glow: '#9DBE5A',     // Glow olive
        ash: '#8A857C',      // gris
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        tighter2: '-0.035em',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        soft: '0 18px 50px -18px rgba(27,26,24,0.25)',
        glow: '0 0 0 1px rgba(157,190,90,0.4), 0 16px 40px -12px rgba(90,110,58,0.45)',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
