/**
 * Design tokens. Tailwind reads this file, and components read the same values
 * through Tailwind classes or `theme` directly, so a colour is defined once.
 */
export const theme = {
  colors: {
    primary: {
      50: '#eef6f3',
      100: '#d7ebe4',
      200: '#b0d7ca',
      300: '#7fbca9',
      400: '#4f9c86',
      500: '#2f806a',
      600: '#226655',
      700: '#1c5245',
      800: '#183f37',
      900: '#14332d',
    },
    accent: {
      100: '#fdf0d8',
      200: '#f9dda9',
      300: '#f1c471',
      400: '#e6a83c',
      500: '#cf8f20',
    },
    ink: {
      DEFAULT: '#17211d',
      soft: '#3d4b45',
      muted: '#6d7b75',
    },
    surface: {
      DEFAULT: '#ffffff',
      sunken: '#f5f2ec',
      raised: '#faf7f1',
    },
    line: '#e5e0d6',
    success: '#2f855a',
    danger: '#bf3b2c',
    warning: '#b07715',
    info: '#2b6cb0',
  },
  radius: {
    sm: '8px',
    md: '12px',
    lg: '18px',
    xl: '26px',
    pill: '999px',
  },
  shadow: {
    card: '0 1px 2px rgba(23, 33, 29, 0.05), 0 10px 26px -16px rgba(23, 33, 29, 0.25)',
    lift: '0 2px 4px rgba(23, 33, 29, 0.06), 0 24px 48px -24px rgba(23, 33, 29, 0.35)',
    header: '0 1px 0 rgba(23, 33, 29, 0.06)',
  },
  font: {
    sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
    display: ['var(--font-manrope)', 'var(--font-inter)', 'sans-serif'],
    arabic: ['var(--font-cairo)', 'system-ui', 'sans-serif'],
  },
  layout: {
    container: '1200px',
    header: '76px',
  },
  transition: {
    fast: '150ms ease',
    base: '220ms ease',
    slow: '420ms cubic-bezier(0.2, 0.7, 0.3, 1)',
  },
} as const;

export type Theme = typeof theme;
