/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5a4',
        accent: '#06b6d4',
      }
    },
  },
  plugins: [],
}
