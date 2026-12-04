import { getContent } from '@/lib/content';

export default async function sitemap() {
  const { site, pages, projects, posts } = await getContent();
  const now = new Date();
  return [
    ...Object.values(pages).map((p) => ({ url: `${site.url}${p.path === '/' ? '' : p.path}`, lastModified: now, changeFrequency: 'monthly', priority: p.path === '/' ? 1 : 0.7 })),
    ...projects.map((p) => ({ url: `${site.url}/portfolio/${p.slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly', priority: 0.5 })),
  ];
}
