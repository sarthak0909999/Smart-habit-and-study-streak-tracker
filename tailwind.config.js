/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ivory: '#F2F0E9',
        charcoal: '#171916',
        sage: {
          DEFAULT: '#8D9B83',
          soft: '#E5E9DF',
          mid: '#A9B79F',
          deep: '#5F7055',
        },
        stone: {
          DEFAULT: '#D9D5CB',
          soft: '#EBE8E0',
        },
        indigo: {
          DEFAULT: '#6366F1',
          mid: '#4F46E5',
          light: '#C7D2FE',
        },
      },
      blur: {
        '3xl': '96px',
        '4xl': '128px',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,25,22,0.04), 0 12px 32px -16px rgba(23,25,22,0.14)',
        'card-dark': '0 1px 0 rgba(255,255,255,0.04), 0 12px 32px -16px rgba(0,0,0,0.6)',
        'card-soft': '0 1px 2px rgba(23,25,22,0.03), 0 6px 18px -12px rgba(23,25,22,0.12)',
        lift: '0 2px 4px rgba(23,25,22,0.05), 0 18px 40px -18px rgba(23,25,22,0.22)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.125rem',
        '3xl': '1.5rem',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'grow-y': {
          '0%': { transform: 'scaleY(0)' },
          '100%': { transform: 'scaleY(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 240ms cubic-bezier(0.22,1,0.36,1) both',
        'grow-y': 'grow-y 620ms cubic-bezier(0.22,1,0.36,1) both',
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};