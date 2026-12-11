import { getContent } from '@/lib/content';

export default async function sitemap() {
  const now = new Date();
  const langs = [];
  const en = await getContent('en');
  langs.push(['en', en]);
  if (en.i18n?.arabicEnabled) langs.push(['ar', await getContent('ar')]);
  return langs.flatMap(([lang, c]) => {
    const pre = lang === 'ar' ? '' : '';
    return [
      ...Object.values(c.pages).map((p) => ({ url: `${c.site.url}${p.path === '/' ? '' : p.path}`, lastModified: now, changeFrequency: 'monthly', priority: p.path === '/' || p.path === '/ar' ? 1 : 0.7 })),
      ...c.projects.map((p) => ({ url: `${c.site.url}${lang === 'ar' ? '/ar' : ''}/portfolio/${p.slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 })),
      ...c.posts.map((p) => ({ url: `${c.site.url}${lang === 'ar' ? '/ar' : ''}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly', priority: 0.5 })),
    ];
  });
}
