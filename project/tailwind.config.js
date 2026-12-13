/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#070B1A',
        surface: '#0E1530',
        primary: {
          DEFAULT: '#3B82F6',
          soft: '#60A5FA',
          deep: '#1D4ED8',
        },
        cyan: {
          DEFAULT: '#22D3EE',
        },
        violet: {
          DEFAULT: '#8B5CF6',
        },
        heading: '#F8FAFC',
        body: '#94A3B8',
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        content: '75rem',
      },
    },
  },
  plugins: [],
};
