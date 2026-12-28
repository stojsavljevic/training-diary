/* Used only by `npm run vendor`, which writes graph/vendor/tailwind.css */
module.exports = {
  content: [__dirname + '/index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'] },
      colors: { surface: '#0b0f17', card: '#111827', cardAlt: '#161f33', borderSubtle: '#1f2937' }
    }
  }
};
