module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        steel: {
          50: '#f6f7f8',
          100: '#eceef0',
          200: '#d6dade',
          300: '#b3bcc4',
          400: '#8a97a3',
          500: '#6b7785',
          600: '#56616e',
          700: '#47505c',
          800: '#3c434d',
          900: '#2f353d'
        },
        brand: {
          500: '#2f6f9c',
          600: '#285f86'
        }
      }
    },
  },
  plugins: [],
}
