// ألوان الموقع: الداشبورد بيحفظ 6 ألوان بس، والباقي (الدرجات) بيتحسب منها.
export const DEFAULT_COLORS = { background: '#FBF8F2', soft: '#F3ECDF', text: '#14130F', dark: '#1D223F', footer: '#101116', accent: '#CDA86C' };
const DEFAULT_TOKENS = {
  ivory: '#FBF8F2', sand: '#F3ECDF', line: '#E6DCC8', ink: '#14130F', navy: '#1D223F', night: '#101116',
  'gold-200': '#FBE6B3', 'gold-400': '#CDA86C', 'gold-500': '#B8934F', 'gold-600': '#A57D47', 'gold-700': '#7E5C2E',
};
export const COLOR_FIELDS = [
  { key: 'background', label: 'Page background', hint: 'The main light colour of the website.' },
  { key: 'soft', label: 'Soft background', hint: 'Alternate sections and cards.' },
  { key: 'text', label: 'Text colour', hint: 'Headings and paragraphs.' },
  { key: 'dark', label: 'Dark sections', hint: 'Call-to-action banner and dark buttons.' },
  { key: 'footer', label: 'Footer background', hint: 'The very dark footer.' },
  { key: 'accent', label: 'Accent colour', hint: 'Buttons, highlights and icons (the gold). Darker and lighter shades are made from it automatically.' },
];
export const PRESETS = [
  { name: 'Gold & navy (default)', colors: DEFAULT_COLORS },
  { name: 'Forest & brass', colors: { background: '#F6F5EF', soft: '#EAE8DC', text: '#14201A', dark: '#1F3A2E', footer: '#0E1913', accent: '#C2A25F' } },
  { name: 'Burgundy & rose gold', colors: { background: '#FBF6F3', soft: '#F2E6E0', text: '#1E1214', dark: '#4A1F2B', footer: '#1E0D12', accent: '#C9967A' } },
  { name: 'Ocean & sand', colors: { background: '#F8F7F3', soft: '#EDEAE0', text: '#10202B', dark: '#12324A', footer: '#0A1A26', accent: '#C7A46B' } },
  { name: 'Charcoal & copper', colors: { background: '#F7F5F2', soft: '#ECE8E3', text: '#1A1A1A', dark: '#2B2B2E', footer: '#151517', accent: '#B87333' } },
];

export const isHex = (v) => typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const A = rgb(a), B = rgb(b);
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};
const pick = (v, d) => (isHex(v) ? v.toLowerCase() : d.toLowerCase());

// كل الدرجات (hex) من الألوان الستة
export function tokensFor(colors = {}) {
  const c = {};
  for (const k of Object.keys(DEFAULT_COLORS)) c[k] = pick(colors?.[k], DEFAULT_COLORS[k]);
  const t = { ...DEFAULT_TOKENS, ivory: c.background, sand: c.soft, ink: c.text, navy: c.dark, night: c.footer };
  if (c.background !== DEFAULT_COLORS.background.toLowerCase() || c.soft !== DEFAULT_COLORS.soft.toLowerCase() || c.text !== DEFAULT_COLORS.text.toLowerCase()) {
    t.line = mix(c.soft, c.text, 0.1);
  }
  if (c.accent !== DEFAULT_COLORS.accent.toLowerCase()) {
    t['gold-200'] = mix(c.accent, '#ffffff', 0.62);
    t['gold-400'] = c.accent;
    t['gold-500'] = mix(c.accent, '#000000', 0.1);
    t['gold-600'] = mix(c.accent, '#000000', 0.22);
    t['gold-700'] = mix(c.accent, '#000000', 0.4);
  }
  return t;
}

// CSS بيتحط في <head>: متغيرات الألوان + تعديل الأماكن اللي كانت مكتوبة بـ hex في globals.css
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
