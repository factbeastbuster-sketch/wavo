import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': 'var(--bg-base)',
        'bg-surface': 'var(--bg-surface)',
        'bg-elevated': 'var(--bg-elevated)',
        'bg-hover': 'var(--bg-hover)',
        'bg-active': 'var(--bg-active)',
        'border-dim': 'var(--border-dim)',
        'border-base': 'var(--border-base)',
        'border-strong': 'var(--border-strong)',
        'border-bright': 'var(--border-bright)',
        'border-white': 'var(--border-white)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
        'text-disabled': 'var(--text-disabled)',
        'green': 'var(--green)',
        'yellow': 'var(--yellow)',
        'red': 'var(--red)',
        'blue': 'var(--blue)',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Geist Sans', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'Geist Mono', 'monospace'],
      },
      fontSize: {
        'xs': 'var(--text-xs)',
        'sm': 'var(--text-sm)',
        'base': 'var(--text-base)',
        'md': 'var(--text-md)',
        'lg': 'var(--text-lg)',
        'xl': 'var(--text-xl)',
        '2xl': 'var(--text-2xl)',
        '3xl': 'var(--text-3xl)',
        '4xl': 'var(--text-4xl)',
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
      },
      borderRadius: {
        DEFAULT: '6px',
        lg: '8px',
      },
      transitionDuration: {
        DEFAULT: '150ms',
        slow: '300ms',
      },
    },
  },
  plugins: [],
} satisfies Config;