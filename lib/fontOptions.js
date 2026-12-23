// ملف بيانات خفيف: من غير أي import من next/font
// عشان الداشبورد (client component) يقدر يستورد منه بأمان.

// قايمة الخطوط اللي العميل يقدر يختار منها (بتتستخدم في الداشبورد والسيرفر)
export const FONT_OPTIONS = [
  { key: 'cormorant', label: 'Cormorant Garamond', kind: 'Elegant serif' },
  { key: 'playfair', label: 'Playfair Display', kind: 'High-contrast serif' },
  { key: 'lora', label: 'Lora', kind: 'Soft serif' },
  { key: 'baskerville', label: 'Libre Baskerville', kind: 'Classic serif' },
  { key: 'cinzel', label: 'Cinzel', kind: 'Capitals, Roman style' },
  { key: 'manrope', label: 'Manrope', kind: 'Modern sans' },
  { key: 'inter', label: 'Inter', kind: 'Clean sans' },
  { key: 'dmsans', label: 'DM Sans', kind: 'Geometric sans' },
  { key: 'poppins', label: 'Poppins', kind: 'Rounded geometric sans' },
  { key: 'montserrat', label: 'Montserrat', kind: 'Wide sans' },
  { key: 'jost', label: 'Jost', kind: 'Elegant geometric sans' },
];

export const FONT_KEYS = FONT_OPTIONS.map((f) => f.key);
export const DEFAULT_THEME = { headingFont: 'cormorant', bodyFont: 'manrope' };

// اسم الـ CSS variable لكل خط
export const fontVar = (key) => `--ff-${FONT_KEYS.includes(key) ? key : 'cormorant'}`;

// القيمة الجاهزة للاستخدام في style (بتستخدمها layout.js)
export const fontFamilyValue = (key) => `var(${fontVar(key)})`;

// ---------- الخطوط العربي ----------
export const ARABIC_FONT_OPTIONS = [
  { key: 'elmessiri', label: 'El Messiri · المسيري', kind: 'Elegant and light, luxury feel' },
  { key: 'notokufi', label: 'Noto Kufi Arabic · نوتو كوفي', kind: 'Clean modern Kufi' },
  { key: 'amiri', label: 'Amiri · الأميري', kind: 'Classic Naskh, formal' },
  { key: 'cairo', label: 'Cairo · القاهرة', kind: 'Modern, clear sans' },
  { key: 'plexarabic', label: 'IBM Plex Sans Arabic', kind: 'Neutral, professional sans' },
  { key: 'almarai', label: 'Almarai · المرعي', kind: 'Calm, easy to read' },
  { key: 'readex', label: 'Readex Pro', kind: 'Soft, very readable' },
  { key: 'tajawal', label: 'Tajawal · تجوال', kind: 'Current body font' },
  { key: 'reemkufi', label: 'Reem Kufi · ريم كوفي', kind: 'Current headings font (heavy Kufi)' },
];

export const AR_FONT_KEYS = ARABIC_FONT_OPTIONS.map((f) => f.key);
// الافتراضي = الخطوط الحالية، فأي موقع شغال مبيتغيرش لوحده
export const DEFAULT_AR_THEME = { arHeadingFont: 'reemkufi', arBodyFont: 'tajawal' };

export const arFontVar = (key) => `--ff-${AR_FONT_KEYS.includes(key) ? key : 'reemkufi'}`;
export const arFontValue = (key) => `var(${arFontVar(key)})`;