import { theme as t } from './src/theme.config.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: t.colors,
      fontFamily: t.fonts,
    },
  },
  plugins: [],
}
