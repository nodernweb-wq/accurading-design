/** @type {import('tailwindcss').Config} */
// الألوان بقت متغيرات CSS (من الداشبورد). الصيغة دي بتخلي /50 /85 ... تفضل شغالة.
const c = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: c("ivory"),
        sand: c("sand"),
        line: c("line"),
        ink: c("ink"),
        navy: c("navy"),
        night: c("night"),
        card: c("card"),
        onaccent: c("onaccent"),
        button: c("button"),
        buttontext: c("buttontext"),
        header: c("header"),
        headertext: c("headertext"),
        herotext: c("herotext"),
        heroover: c("heroover"),
        bannertext: c("bannertext"),
        footertext: c("footertext"),
        footeraccent: c("footeraccent"),
        gold: {
          200: c("gold-200"),
          400: c("gold-400"),
          500: c("gold-500"),
          600: c("gold-600"),
          700: c("gold-700"),
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
