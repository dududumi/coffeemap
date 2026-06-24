/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50:  '#fdf8f0',
          100: '#faecd8',
          200: '#f3d5ad',
          300: '#e9b87a',
          400: '#dd9445',
          500: '#d47c28',
          600: '#c5641e',
          700: '#a34c1a',
          800: '#833e1c',
          900: '#6a341a',
          950: '#3d1a0a',
        },
      },
      fontFamily: {
        sans: ['"Pretendard Variable"', 'Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
