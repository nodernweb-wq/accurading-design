import { getContent } from '@/lib/content';
import { Container, R } from './ui';

export default async function Stats({ lang }) {
  const { home } = await getContent(lang);
  return (
    <section aria-label="Highlights" className="border-y border-line bg-sand/50">
      <Container className="grid grid-cols-2 gap-y-6 py-7 md:grid-cols-4 md:py-9">
        {home.stats.map((s, i) => (
          <R key={s.label} i={i} className="px-3 text-center md:border-s md:border-line md:first:border-s-0">
            <p className="font-display text-2xl font-bold md:text-3xl">{s.value}</p>
            <p className="mt-1 text-xs text-ink/65 md:text-sm">{s.label}</p>
          </R>
        ))}
      </Container>
    </section>
  );
}
