import { getContent } from '@/lib/content';
import { Container, Heading, R } from './ui';

export default async function ProcessSteps({ bg = 'bg-sand/50', lang }) {
  const { home, process } = await getContent(lang);
  const d = home.process;
  return (
    <section className={`${bg} py-16 md:py-24`}>
      <Container>
        <Heading eyebrow={d.eyebrow} title={d.title} />
        <ol className="mt-10 grid gap-8 md:grid-cols-4">
          {process.map((s, i) => (
            <R as="li" key={s.title} i={i} className="border-t-2 border-gold-400 pt-5">
              <span className="font-display text-4xl font-bold text-gold-500">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 font-display text-2xl font-bold leading-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.text}</p>
            </R>
          ))}
        </ol>
      </Container>
    </section>
  );
}
