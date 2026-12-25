/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#070a10',
          900: '#0c111b',
          850: '#111827',
          800: '#161f30',
          700: '#1f2b40',
        },
      },
    },
  },
  plugins: [],
};
