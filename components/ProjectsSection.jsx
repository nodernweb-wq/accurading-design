import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getContent } from '@/lib/content';
import { Container, Heading, R } from './ui';
import ProjectCard from './ProjectCard';

export default async function ProjectsSection({ lang }) {
  const { home, projects } = await getContent(lang);
  const d = home.projects;
  return (
    <section className="bg-sand/50 py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow={d.eyebrow} title={d.title} />
          <R i={2}><Link href={d.link.href} className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-700 hover:underline">{d.link.label} <ArrowUpRight size={16} className="rtl:-scale-x-100" /></Link></R>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((p, i) => <R key={p.slug} i={i % 3}><ProjectCard p={p} lang={lang} /></R>)}
        </div>
      </Container>
    </section>
  );
}
