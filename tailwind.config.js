/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#000000',
        surface: '#070E18',
        border: '#162538',
        accent: '#4686B7',
        accent2: '#88C1ED',
        muted: '#7F8FA4',
        'text-primary': '#E6EEF6',
      },
      fontFamily: {
        sans: ['Inter', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Inter', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        syne: ['Inter', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
