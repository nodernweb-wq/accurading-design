import { Container, Btn } from '@/components/ui';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="font-display text-7xl font-bold text-gold-500">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold">This page could not be found</h1>
      <p className="mt-3 text-ink/65">The page may have moved. Head back to the homepage or see our projects.</p>
      <div className="mt-7 flex justify-center gap-3"><Btn href="/" variant="dark">Home</Btn><Btn href="/portfolio" variant="ghost">Projects</Btn></div>
    </Container>
  );
}
