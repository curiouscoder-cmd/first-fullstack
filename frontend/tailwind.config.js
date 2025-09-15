/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Lavender primary palette
        primary: {
          50:  '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },
        // Peach accent palette
        accent: {
          50:  '#fff1f0',
          100: '#ffe4e1',
          200: '#ffd8d1',
          300: '#ffc2b5',
          400: '#ffa48f',
          500: '#f59e7d',
          600: '#ed7d59',
          700: '#e16342',
        },
      },
    },
  },
  plugins: [],
}
