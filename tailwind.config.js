/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // مأخوذة من اللوجو: ذهبي + أسود + كحلي، والخلفيات light
        ivory: '#FBF8F2', sand: '#F3ECDF', line: '#E6DCC8',
        ink: '#14130F', navy: '#1D223F', night: '#101116',
        gold: { 200: '#FBE6B3', 400: '#CDA86C', 500: '#B8934F', 600: '#A57D47', 700: '#7E5C2E' },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
