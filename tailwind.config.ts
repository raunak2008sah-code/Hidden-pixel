import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#030712',
        midnight: '#07111f',
        panel: 'rgba(9, 20, 35, 0.72)',
        cyan: '#34d6ff',
        electric: '#4f8cff',
        violet: '#8b5cf6',
        mint: '#53f5c7',
        warning: '#f8c14a',
        danger: '#ff5c7a'
      },
      boxShadow: {
        glow: '0 0 34px rgba(52, 214, 255, 0.22)',
        violet: '0 0 40px rgba(139, 92, 246, 0.2)'
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif'
        ]
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        rise: 'rise 420ms ease-out both'
      }
    }
  },
  plugins: []
};

export default config;
