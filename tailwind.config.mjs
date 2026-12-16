import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette dérivée du logo Endurall (dégradé bleu → violet → orange)
        brand: {
          blue: '#2f43a8',
          indigo: '#4a4fc4',
          violet: '#a35ddb',
          orange: '#1f7378',
          red: '#c45fc9',
          ink: '#0b1220', // texte sombre
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, #1f7378 0%, #2f43a8 50%, #a35ddb 100%)',
        'brand-gradient-soft':
          'linear-gradient(135deg, rgba(31,115,120,0.08) 0%, rgba(47,67,168,0.08) 50%, rgba(163,93,219,0.08) 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [typography],
};
