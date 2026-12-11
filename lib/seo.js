import { getContent } from '@/lib/content';
import { lp } from '@/lib/i18n';

// metadata لكل صفحة (بلغة الصفحة) + روابط اللغة التانية لو العربي شغال
export async function metaFor(key, lang = 'en') {
  const { pages, i18n } = await getContent(lang);
  const p = pages[key];
  const base = lang === 'ar' ? p.path.replace(/^\/ar/, '') || '/' : p.path;
  const alternates = { canonical: p.path };
  if (i18n?.arabicEnabled) alternates.languages = { en: base, ar: lp('ar', base), 'x-default': base };
  return { title: p.title, description: p.description, alternates };
}
