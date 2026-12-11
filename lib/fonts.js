import {
  Cormorant_Garamond,
  Playfair_Display,
  Lora,
  Libre_Baskerville,
  Cinzel,
  Manrope,
  Inter,
  DM_Sans,
  Poppins,
  Montserrat,
  Jost,
  Reem_Kufi,
  Tajawal,
} from "next/font/google";

// ملاحظة: next/font بيطلب object literal ثابت، يعني ممنوع spread أو متغيرات في الخيارات.
// preload شغال للخطين الافتراضيين بس (Cormorant + Manrope)، والباقي preload: false.

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--ff-cormorant",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  style: ["normal", "italic"],
  variable: "--ff-playfair",
});

const lora = Lora({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  style: ["normal", "italic"],
  variable: "--ff-lora",
});

const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "700"],
  variable: "--ff-baskerville",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--ff-cinzel",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--ff-manrope",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--ff-inter",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--ff-dmsans",
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "500", "600", "700", "800"],
  variable: "--ff-poppins",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--ff-montserrat",
});

const jost = Jost({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--ff-jost",
});

// خطوط النسخة العربية (بتتحمّل بس في صفحات /ar)
const reemKufi = Reem_Kufi({
  subsets: ["arabic", "latin"],
  display: "swap",
  preload: false,
  weight: ["400", "500", "600", "700"],
  variable: "--ff-reemkufi",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  display: "swap",
  preload: false,
  weight: ["300", "400", "500", "700", "800"],
  variable: "--ff-tajawal",
});

const fonts = [
  cormorant,
  playfair,
  lora,
  baskerville,
  cinzel,
  manrope,
  inter,
  dmSans,
  poppins,
  montserrat,
  jost,
  reemKufi,
  tajawal,
];

// بيتحط على <html> عشان كل الـ variables تتعرّف
export const fontClassName = fonts.map((f) => f.variable).join(" ");
