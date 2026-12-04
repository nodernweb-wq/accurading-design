import { getContent } from '@/lib/content';
export default async function robots() {
  const { site } = await getContent();
  return { rules: { userAgent: '*', allow: '/', disallow: ['/dashboard', '/api'] }, sitemap: `${site.url}/sitemap.xml` };
}
