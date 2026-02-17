import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      colors: {
        paper: 'var(--color-paper)',
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
        rule: 'var(--color-rule)',
        accent: 'var(--color-accent)',
      },
      fontFamily: {
        sans: ['Hanken Grotesk', 'Helvetica Neue', 'Helvetica', 'sans-serif'],
      },
    },
  },
} satisfies Config
