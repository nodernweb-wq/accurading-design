import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getContent } from '@/lib/content';
import { lp } from '@/lib/i18n';
import { Container, Heading, R } from './ui';
import ServiceIcon from './ServiceIcon';

export default async function ServicesSection({ lang }) {
  const { home, services } = await getContent(lang);
  const d = home.services;
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow={d.eyebrow} title={d.title} />
          <R i={2}><Link href={d.link.href} className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-700 hover:underline">{d.link.label} <ArrowUpRight size={16} className="rtl:-scale-x-100" /></Link></R>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <R key={s.id} i={i}>
              <Link href={`${lp(lang, '/services')}#${s.id}`} className="lift block h-full rounded-3xl border border-line bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-200/70 text-gold-700"><ServiceIcon name={s.icon} /></span>
                <h3 className="mt-5 font-display text-2xl font-bold leading-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.short}</p>
              </Link>
            </R>
          ))}
        </div>
      </Container>
    </section>
  );
}
