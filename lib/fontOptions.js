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