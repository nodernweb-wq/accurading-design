import { getContent } from '@/lib/content';
import { metaFor } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Container, R } from '@/components/ui';
import ProjectCard from '@/components/ProjectCard';
import CtaBand from '@/components/CtaBand';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return metaFor('portfolio', lang);
}

export default async function PortfolioPage({ params }) {
  const { lang } = await params;
  const { projects, pageHeroes } = await getContent(lang);
  return (
    <>
      <PageHero {...pageHeroes.portfolio} />
      <Container className="py-14 md:py-20">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <R key={p.slug} i={i % 3}><ProjectCard p={p} lang={lang} /></R>)}
        </div>
      </Container>
      <CtaBand  lang={lang} />
    </>
  );
}
