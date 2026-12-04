import { getContent } from '@/lib/content';
import { metaFor } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Container, R } from '@/components/ui';
import ProjectCard from '@/components/ProjectCard';
import CtaBand from '@/components/CtaBand';

export const generateMetadata = () => metaFor('portfolio');

export default async function PortfolioPage() {
  const { projects, pageHeroes } = await getContent();
  return (
    <>
      <PageHero {...pageHeroes.portfolio} />
      <Container className="py-14 md:py-20 mt-3">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <R key={p.slug} i={i % 3}><ProjectCard p={p} /></R>)}
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
