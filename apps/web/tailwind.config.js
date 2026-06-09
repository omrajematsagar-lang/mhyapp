module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        nova: {
          50: '#eef6ff',
          100: '#d8e7ff',
          500: '#3b82f6',
          900: '#0b1120'
        }
      }
    }
  },
  plugins: []
};
