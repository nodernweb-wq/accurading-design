import { getContent } from '@/lib/content';
// metadata لكل صفحة من المحتوى (Firestore أو data.js)
export async function metaFor(key) {
  const { pages } = await getContent();
  const p = pages[key];
  return { title: p.title, description: p.description, alternates: { canonical: p.path } };
}
