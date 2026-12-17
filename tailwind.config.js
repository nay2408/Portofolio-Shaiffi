/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: 'rgb(var(--cream) / <alpha-value>)',
        surface: {
          page: 'rgb(var(--surface-page) / <alpha-value>)',
          section: 'rgb(var(--surface-section) / <alpha-value>)',
          accent: 'rgb(var(--surface-accent) / <alpha-value>)',
          'accent-raised': 'rgb(var(--surface-accent-raised) / <alpha-value>)',
          card: 'rgb(var(--surface-card) / <alpha-value>)',
          raised: 'rgb(var(--surface-raised) / <alpha-value>)',
        },
        paper: {
          DEFAULT: 'rgb(var(--paper) / <alpha-value>)',
          card: 'rgb(var(--paper-card) / <alpha-value>)',
          ink: 'rgb(var(--paper-ink) / <alpha-value>)',
          muted: 'rgb(var(--paper-muted) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          soft: 'rgb(var(--accent-soft) / <alpha-value>)',
          dim: 'rgb(var(--accent-dim) / <alpha-value>)',
          hover: 'rgb(var(--accent-hover) / <alpha-value>)',
        },
        cyan: {
          DEFAULT: 'rgb(var(--cyan) / <alpha-value>)',
          soft: 'rgb(var(--cyan-soft) / <alpha-value>)',
          deep: 'rgb(var(--cyan-deep) / <alpha-value>)',
        },
        cream: 'rgb(var(--cream) / <alpha-value>)',
        cat: {
          manual: 'rgb(var(--cat-manual) / <alpha-value>)',
          'manual-deep': 'rgb(var(--cat-manual-deep) / <alpha-value>)',
          api: 'rgb(var(--cat-api) / <alpha-value>)',
          'api-deep': 'rgb(var(--cat-api-deep) / <alpha-value>)',
          automation: 'rgb(var(--cat-automation) / <alpha-value>)',
          'automation-deep': 'rgb(var(--cat-automation-deep) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['"Source Sans 3"', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['"Gilda Display"', 'Georgia', '"Times New Roman"', 'serif'],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.45s ease-out both',
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
