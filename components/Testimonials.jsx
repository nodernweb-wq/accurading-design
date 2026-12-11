import { Quote } from 'lucide-react';
import { getContent } from '@/lib/content';
import { Container, Heading, R } from './ui';

export default async function Testimonials({ lang }) {
  const { home, testimonials } = await getContent(lang);
  const d = home.testimonials;
  return (
    <section className="bg-sand/50 py-16 md:py-24">
      <Container>
        <Heading eyebrow={d.eyebrow} title={d.title} center />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <R key={i} i={i}>
              <figure className="h-full rounded-3xl border border-line bg-white p-6">
                <Quote size={26} className="text-gold-400" aria-hidden="true" />
                <blockquote className="mt-4 text-[15px] leading-relaxed text-ink/80">{t.text}</blockquote>
                <figcaption className="mt-5 border-t border-line pt-4">
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-ink/55">{t.project}</p>
                </figcaption>
              </figure>
            </R>
          ))}
        </div>
      </Container>
    </section>
  );
}
