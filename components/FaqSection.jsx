import { ChevronDown } from 'lucide-react';
import { getContent } from '@/lib/content';
import { Container, Heading, R } from './ui';

export default async function FaqSection({ lang }) {
  const { home, faqs } = await getContent(lang);
  const d = home.faq;
  return (
    <section className="py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Heading eyebrow={d.eyebrow} title={d.title} />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <R key={f.q} i={i}>
              <details className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-start text-base font-bold md:text-lg">
                  {f.q}
                  <ChevronDown size={20} className="shrink-0 text-gold-600 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">{f.a}</p>
              </details>
            </R>
          ))}
        </div>
      </Container>
    </section>
  );
}
