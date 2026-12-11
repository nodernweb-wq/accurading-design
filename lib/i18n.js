// دوال اللغة (بحتة: شغالة في السيرفر والمتصفح)
export const LANGS = ['en', 'ar'];
export const isLang = (l) => LANGS.includes(l);
export const dirOf = (lang) => (lang === 'ar' ? 'rtl' : 'ltr');
// لينك داخلي حسب اللغة: العربي بيبدأ بـ /ar والإنجليزي من غير بادئة
export const lp = (lang, path = '/') => (lang === 'ar' ? (path === '/' ? '/ar' : `/ar${path}`) : path);
export const dateLocale = (lang) => (lang === 'ar' ? 'ar-EG' : 'en-GB');
