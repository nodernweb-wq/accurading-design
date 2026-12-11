import { Check } from 'lucide-react';
import { getContent } from '@/lib/content';
import { metaFor } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Container, R } from '@/components/ui';
import Media from '@/components/Media';
import ServiceIcon from '@/components/ServiceIcon';
import ProcessSteps from '@/components/ProcessSteps';
import CtaBand from '@/components/CtaBand';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return metaFor('services', lang);
}

export default async function ServicesPage({ params }) {
  const { lang } = await params;
  const { services, pageHeroes } = await getContent(lang);
  return (
    <>
      <PageHero {...pageHeroes.services} />
      <Container className="space-y-16 py-14 md:space-y-24 md:py-20">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <R className={i % 2 ? 'lg:order-2' : ''}><Media src={s.image} alt={s.title} sizes="(min-width:1024px) 520px, 92vw" className="aspect-[4/3] rounded-[2rem]" /></R>
            <div>
              <R i={1}><span className="grid h-12 w-12 place-items-center rounded-full bg-gold-200/70 text-gold-700"><ServiceIcon name={s.icon} /></span></R>
              <R i={2} as="h2" className="mt-4 font-display text-4xl font-semibold leading-tight">{s.title}</R>
              <R i={3} as="p" className="mt-3 text-[15px] leading-relaxed text-ink/70">{s.long}</R>
              <ul className="mt-5 space-y-2.5">
                {s.points.map((p) => (
                  <R as="li" key={p} i={4} className="flex items-center gap-3 text-sm text-ink/80">
                    <Check size={16} className="shrink-0 text-gold-600" strokeWidth={2.5} /> {p}
                  </R>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </Container>
      <ProcessSteps  lang={lang} />
      <div className="pt-16 md:pt-24"><CtaBand  lang={lang} /></div>
    </>
  );
}
