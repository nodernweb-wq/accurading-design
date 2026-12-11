import { getContent } from '@/lib/content';
import { metaFor } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Container, R } from '@/components/ui';
import PostCard from '@/components/PostCard';
import CtaBand from '@/components/CtaBand';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return metaFor('blog', lang);
}

export default async function BlogPage({ params }) {
  const { lang } = await params;
  const { posts, pageHeroes } = await getContent(lang);
  return (
    <>
      <PageHero {...pageHeroes.blog} />
      <Container className="py-14 md:py-20">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => <R key={p.slug} i={i % 3}><PostCard p={p} lang={lang} /></R>)}
        </div>
      </Container>
      <CtaBand  lang={lang} />
    </>
  );
}
