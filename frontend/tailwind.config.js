/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: 'var(--color-white)',
        surface: 'var(--color-surface)',
        bg: 'var(--color-bg)',
        text: 'var(--color-text)',
        border: 'var(--color-border)',
        beige: '#F5F5DC',
        sand: '#f3eadf',
        'sand-surface': '#fff6e8',
        'sand-border': '#e6d8c4',
        'sand-strong': '#d8c5aa'
      },
    },
  },
  plugins: [],
}

