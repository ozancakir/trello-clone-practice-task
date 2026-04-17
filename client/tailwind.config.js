/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        surface: {
          base: 'var(--surface-base)',
          DEFAULT: 'var(--surface-1)',
          raised: 'var(--surface-2)',
          elevated: 'var(--surface-3)',
          sunken: 'var(--surface-sunken)',
          overlay: 'var(--surface-overlay)',
        },
        content: {
          DEFAULT: 'var(--text-1)',
          secondary: 'var(--text-2)',
          muted: 'var(--text-3)',
          faint: 'var(--text-4)',
          inverse: 'var(--text-inverse)',
        },
        edge: {
          DEFAULT: 'var(--border-1)',
          strong: 'var(--border-2)',
          hover: 'var(--border-hover)',
        },
        neon: {
          indigo: '#6366f1',
          cyan: '#22d3ee',
          green: '#34d399',
          yellow: '#facc15',
          red: '#f87171',
          purple: '#a78bfa',
          orange: '#fb923c',
          pink: '#f472b6',
        },
      },
      boxShadow: {
        glow: '0 0 20px rgba(99, 102, 241, 0.15)',
        'glow-cyan': '0 0 20px rgba(34, 211, 238, 0.15)',
        'glow-lg': '0 0 40px rgba(99, 102, 241, 0.2)',
        neon: '0 0 5px rgba(99, 102, 241, 0.4), 0 0 20px rgba(99, 102, 241, 0.1)',
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
