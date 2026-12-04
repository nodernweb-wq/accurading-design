import { getContent } from '@/lib/content';
import { metaFor } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Container, R } from '@/components/ui';
import PostCard from '@/components/PostCard';
import CtaBand from '@/components/CtaBand';

export const generateMetadata = () => metaFor('blog');

export default async function BlogPage() {
  const { posts, pageHeroes } = await getContent();
  return (
    <>
      <PageHero {...pageHeroes.blog} />
      <Container className="py-14 md:py-20 mt-3">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => <R key={p.slug} i={i % 3}><PostCard p={p} /></R>)}
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
