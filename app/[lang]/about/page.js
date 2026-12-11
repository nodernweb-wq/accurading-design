import { getContent } from '@/lib/content';
import { metaFor } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Container, R } from '@/components/ui';
import Media from '@/components/Media';
import ProcessSteps from '@/components/ProcessSteps';
import CtaBand from '@/components/CtaBand';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return metaFor('about', lang);
}

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const { about: d } = await getContent(lang);
  return (
    <>
      <PageHero eyebrow={d.eyebrow} title={d.title} text={d.intro} />
      <Container className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
        <R><Media src={d.image} alt={d.imageAlt} sizes="(min-width:1024px) 520px, 92vw" className="aspect-[4/5] rounded-[2rem]" /></R>
        <div className="space-y-5">
          {d.story.map((s, i) => <R key={i} i={i} as="p" className="text-[16px] leading-[1.8] text-ink/75">{s}</R>)}
        </div>
      </Container>
      <section className="bg-sand/50 py-14 md:py-20">
        <Container className="grid gap-5 md:grid-cols-3">
          {d.values.map((v, i) => (
            <R key={v.title} i={i} className="rounded-3xl border border-line bg-white p-6">
              <h3 className="font-display text-2xl font-bold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{v.text}</p>
            </R>
          ))}
        </Container>
      </section>
      <ProcessSteps bg="bg-transparent" lang={lang} />
      <CtaBand  lang={lang} />
    </>
  );
}
