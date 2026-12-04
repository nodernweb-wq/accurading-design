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
} from 'next/font/google';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], display: 'swap', preload: true, weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--ff-cormorant' });
const playfair = Playfair_Display({ subsets: ['latin'], display: 'swap', preload: false, style: ['normal', 'italic'], variable: '--ff-playfair' });
const lora = Lora({ subsets: ['latin'], display: 'swap', preload: false, style: ['normal', 'italic'], variable: '--ff-lora' });
const baskerville = Libre_Baskerville({ subsets: ['latin'], display: 'swap', preload: false, weight: ['400', '700'], variable: '--ff-baskerville' });
const cinzel = Cinzel({ subsets: ['latin'], display: 'swap', preload: false, variable: '--ff-cinzel' });
const manrope = Manrope({ subsets: ['latin'], display: 'swap', preload: true, variable: '--ff-manrope' });
const inter = Inter({ subsets: ['latin'], display: 'swap', preload: false, variable: '--ff-inter' });
const dmsans = DM_Sans({ subsets: ['latin'], display: 'swap', preload: false, variable: '--ff-dmsans' });
const poppins = Poppins({ subsets: ['latin'], display: 'swap', preload: false, weight: ['400', '500', '600', '700', '800'], variable: '--ff-poppins' });
const montserrat = Montserrat({ subsets: ['latin'], display: 'swap', preload: false, variable: '--ff-montserrat' });
const jost = Jost({ subsets: ['latin'], display: 'swap', preload: false, variable: '--ff-jost' });

export const fonts = [
  cormorant,
  playfair,
  lora,
  baskerville,
  cinzel,
  manrope,
  inter,
  dmsans,
  poppins,
  montserrat,
  jost,
];

export const fontClassName = fonts.map((f) => f.variable).join(' ');