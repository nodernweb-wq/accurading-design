import Link from 'next/link';
import { Check, ArrowUpRight } from 'lucide-react';
import { getContent } from '@/lib/content';
import { Container, Eyebrow, R } from './ui';
import Media from './Media';

export default async function WhyUs({ lang }) {
  const { home } = await getContent(lang);
  const d = home.why;
  return (
    <section className="py-16 md:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <R><Media src={d.image} alt={d.imageAlt} sizes="(min-width:1024px) 520px, 92vw" className="aspect-[4/5] rounded-[2rem]" /></R>
        <div>
          <R><Eyebrow>{d.eyebrow}</Eyebrow></R>
          <R i={1} as="h2" className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">{d.title}</R>
          <ul className="mt-7 space-y-4">
            {d.points.map((p, i) => (
              <R as="li" key={p} i={i + 2} className="flex gap-3.5 text-[15px] leading-relaxed text-ink/75">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-200 text-gold-700"><Check size={14} strokeWidth={2.5} /></span>
                {p}
              </R>
            ))}
          </ul>
          <R i={6} className="mt-7"><Link href={d.link.href} className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-700 hover:underline">{d.link.label} <ArrowUpRight size={16} className="rtl:-scale-x-100" /></Link></R>
        </div>
      </Container>
    </section>
  );
}
