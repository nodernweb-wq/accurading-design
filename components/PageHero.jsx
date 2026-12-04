import { Container, Eyebrow } from './ui';

export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="border-b border-line bg-sand/40 mt-4">
      <Container className="py-14 md:py-20">
        {eyebrow && <Eyebrow className="rise" style={{ '--i': 0 }}>{eyebrow}</Eyebrow>}
        <h1 className="rise mt-3 max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-6xl" style={{ '--i': 1 }}>{title}</h1>
        {text && <p className="rise mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/70 md:text-lg" style={{ '--i': 2 }}>{text}</p>}
      </Container>
    </section>
  );
}
