import type { Config } from 'tailwindcss';
import { theme } from './lib/theme';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: theme.colors,
      borderRadius: theme.radius,
      boxShadow: theme.shadow,
      fontFamily: {
        sans: [...theme.font.sans],
        display: [...theme.font.display],
        arabic: [...theme.font.arabic],
      },
      maxWidth: { container: theme.layout.container },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.2, 0.7, 0.3, 1)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        rise: 'rise 420ms cubic-bezier(0.2, 0.7, 0.3, 1) both',
        'fade-in': 'fade-in 300ms ease both',
      },
    },
  },
  plugins: [],
};

export default config;
