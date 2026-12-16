// ألوان الموقع: كل جزء له لون مستقل. الألوان القديمة (6) لسه مدعومة، واللي ناقص بيتحسب منها.
export const DEFAULT_COLORS = {
  background: '#FBF8F2', soft: '#F3ECDF', card: '#FFFFFF', border: '#E6DCC8',
  text: '#14130F',
  accent: '#CDA86C', accentText: '#7E5C2E',
  button: '#14130F', buttonText: '#FBF8F2', onAccent: '#14130F',
  headerBg: '#FBF8F2', headerText: '#14130F',
  heroText: '#FBF8F2', heroOverlay: '#14130F',
  dark: '#1D223F', bannerText: '#FBF8F2',
  footer: '#101116', footerText: '#FBF8F2', footerAccent: '#CDA86C',
};
export const COLOR_KEYS = Object.keys(DEFAULT_COLORS);
const LEGACY = ['background', 'soft', 'text', 'dark', 'footer', 'accent'];
const DEFAULT_GOLD = { 'gold-200': '#FBE6B3', 'gold-500': '#B8934F', 'gold-600': '#A57D47' };

export const COLOR_GROUPS = [
  { title: 'Page', hint: 'Backgrounds and borders of the main pages.', fields: [
    { key: 'background', label: 'Page background', hint: 'The main colour of the website.' },
    { key: 'soft', label: 'Soft sections', hint: 'Alternate sections.' },
    { key: 'card', label: 'Cards & input fields', hint: 'Boxes, cards and form fields.' },
    { key: 'border', label: 'Lines & borders', hint: 'Dividers and card outlines.' },
  ] },
  { title: 'Text', hint: 'Headings and paragraphs on the pages.', fields: [
    { key: 'text', label: 'Text colour', hint: 'Headings and paragraphs.' },
  ] },
  { title: 'Accent & links', hint: 'The highlight colour (the gold). Lighter and darker shades are made from the accent.', fields: [
    { key: 'accent', label: 'Accent colour', hint: 'Icons, highlights and accent buttons.' },
    { key: 'accentText', label: 'Accent text', hint: 'Small labels and links on the page background. Must be readable on it.' },
  ] },
  { title: 'Buttons', fields: [
    { key: 'button', label: 'Main button', hint: 'Background of the dark/solid buttons.' },
    { key: 'buttonText', label: 'Main button text', hint: 'Text inside the main button.' },
    { key: 'onAccent', label: 'Text on accent buttons', hint: 'Text inside the accent (gold) buttons.' },
  ] },
  { title: 'Header (menu bar)', hint: 'The bar at the top after the first screen.', fields: [
    { key: 'headerBg', label: 'Header background', hint: '' },
    { key: 'headerText', label: 'Header text', hint: 'Menu links.' },
  ] },
  { title: 'First screen (over the video)', hint: 'Text and shade that sit on top of the scroll video/image. Keep the text light and the shade dark so it stays readable.', fields: [
    { key: 'heroText', label: 'Text over the video', hint: '' },
    { key: 'heroOverlay', label: 'Shade over the video', hint: 'The dark gradient behind the text.' },
  ] },
  { title: 'Banner (call-to-action section)', fields: [
    { key: 'dark', label: 'Banner background', hint: '' },
    { key: 'bannerText', label: 'Banner text', hint: '' },
  ] },
  { title: 'Footer', fields: [
    { key: 'footer', label: 'Footer background', hint: '' },
    { key: 'footerText', label: 'Footer text', hint: 'Text, links and icons.' },
    { key: 'footerAccent', label: 'Footer highlights', hint: 'Column titles and hover colour.' },
  ] },
];
export const COLOR_FIELDS = COLOR_GROUPS.flatMap((g) => g.fields);

export const PRESETS = [
  { name: 'Gold & navy (default)', colors: DEFAULT_COLORS },
  { name: 'Forest & brass', colors: { background: '#F6F5EF', soft: '#EAE8DC', text: '#14201A', dark: '#1F3A2E', footer: '#0E1913', accent: '#C2A25F' } },
  { name: 'Burgundy & rose gold', colors: { background: '#FBF6F3', soft: '#F2E6E0', text: '#1E1214', dark: '#4A1F2B', footer: '#1E0D12', accent: '#C9967A' } },
  { name: 'Ocean & sand', colors: { background: '#F8F7F3', soft: '#EDEAE0', text: '#10202B', dark: '#12324A', footer: '#0A1A26', accent: '#C7A46B' } },
  { name: 'Charcoal & copper', colors: { background: '#F7F5F2', soft: '#ECE8E3', text: '#1A1A1A', dark: '#2B2B2E', footer: '#151517', accent: '#B87333' } },
  { name: 'Dark mode', colors: {
    background: '#0F1115', soft: '#171A21', card: '#1C2028', border: '#2A2F3A', text: '#F2EEE6',
    accent: '#D6B16F', accentText: '#E3C58C', button: '#F2EEE6', buttonText: '#0F1115', onAccent: '#14130F',
    headerBg: '#0F1115', headerText: '#F2EEE6', heroText: '#FBF8F2', heroOverlay: '#000000',
    dark: '#1B2033', bannerText: '#F2EEE6', footer: '#0A0B0E', footerText: '#E9E4DA', footerAccent: '#D6B16F',
  } },
];

export const isHex = (v) => typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const A = rgb(a), B = rgb(b);
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};

// بيرجّع الألوان كلها كاملة: اللي محفوظ يتاخد زي ما هو، واللي ناقص بيتحسب من الألوان القديمة
export function resolveColors(colors = {}) {
  const g = (k) => (isHex(colors?.[k]) ? colors[k].toLowerCase() : null);
  const D = (k) => DEFAULT_COLORS[k].toLowerCase();
  const c = {};
  for (const k of LEGACY) c[k] = g(k) ?? D(k);
  const baseChanged = c.background !== D('background') || c.soft !== D('soft') || c.text !== D('text');
  const accentChanged = c.accent !== D('accent');
  return {
    ...c,
    card: g('card') ?? D('card'),
    border: g('border') ?? (baseChanged ? mix(c.soft, c.text, 0.1) : D('border')),
    accentText: g('accentText') ?? (accentChanged ? mix(c.accent, '#000000', 0.4) : D('accentText')),
    button: g('button') ?? c.text,
    buttonText: g('buttonText') ?? c.background,
    onAccent: g('onAccent') ?? c.text,
    headerBg: g('headerBg') ?? c.background,
    headerText: g('headerText') ?? c.text,
    heroText: g('heroText') ?? c.background,
    heroOverlay: g('heroOverlay') ?? c.text,
    bannerText: g('bannerText') ?? c.background,
    footerText: g('footerText') ?? c.background,
    footerAccent: g('footerAccent') ?? c.accent,
  };
}

// كل الدرجات (hex)
export function tokensFor(colors = {}) {
  const r = resolveColors(colors);
  const changed = r.accent !== DEFAULT_COLORS.accent.toLowerCase();
  return {
    ivory: r.background, sand: r.soft, card: r.card, line: r.border, ink: r.text, navy: r.dark, night: r.footer,
    'gold-200': changed ? mix(r.accent, '#ffffff', 0.62) : DEFAULT_GOLD['gold-200'],
    'gold-400': r.accent,
    'gold-500': changed ? mix(r.accent, '#000000', 0.1) : DEFAULT_GOLD['gold-500'],
    'gold-600': changed ? mix(r.accent, '#000000', 0.22) : DEFAULT_GOLD['gold-600'],
    'gold-700': r.accentText,
    onaccent: r.onAccent, button: r.button, buttontext: r.buttonText,
    header: r.headerBg, headertext: r.headerText,
    herotext: r.heroText, heroover: r.heroOverlay,
    bannertext: r.bannerText, footertext: r.footerText, footeraccent: r.footerAccent,
  };
}

// CSS بيتحط في <head>
export function themeCss(colors) {
  const t = tokensFor(colors);
  const vars = Object.entries(t).map(([k, v]) => `--c-${k}:${rgb(v).join(' ')}`).join(';');
  return `:root{${vars}}html body{background-color:rgb(var(--c-ivory));color:rgb(var(--c-ink))}html ::selection{background:rgb(var(--c-gold-200))}html .gold-text{background-image:linear-gradient(120deg,rgb(var(--c-gold-700)),rgb(var(--c-gold-500)) 45%,rgb(var(--c-gold-700)))}`;
}

// نسبة التباين (WCAG): 4.5 فأكتر مريحة للقراءة
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export function contrast(a, b) {
  if (!isHex(a) || !isHex(b)) return 0;
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}