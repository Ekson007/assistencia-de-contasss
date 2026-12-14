import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        card: { DEFAULT: token('card'), elevated: token('card-elevated'), foreground: token('foreground') },
        popover: { DEFAULT: token('card-elevated'), foreground: token('foreground') },
        primary: { DEFAULT: token('primary'), solid: token('primary-solid'), text: token('primary-text'), foreground: token('primary-foreground') },
        muted: { DEFAULT: token('card'), foreground: token('muted-foreground') },
        border: token('border'),
        ring: token('ring'),
        success: token('success'),
        danger: token('danger'),
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Sora Variable"', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { lg: 'var(--radius)', md: 'calc(var(--radius) - 4px)', sm: 'calc(var(--radius) - 8px)' },
      boxShadow: {
        pill: '0 10px 30px -8px rgb(0 0 0 / 0.65), 0 0 0 1px rgb(255 255 255 / 0.04) inset',
        fab: '0 12px 28px -6px hsl(221 83% 53% / 0.55)',
        card: '0 1px 0 0 rgb(255 255 255 / 0.04) inset, 0 8px 24px -12px rgb(0 0 0 / 0.6)',
      },
    },
  },
  plugins: [animate],
} satisfies Config;
