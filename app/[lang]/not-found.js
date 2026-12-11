'use client';
import { usePathname } from 'next/navigation';
import { Container, Btn } from '@/components/ui';
import { UI_EN, UI_AR } from '@/lib/arabicBase';
import { lp } from '@/lib/i18n';

// صفحة 404 بلغة الصفحة (بتتعرف من الرابط)
export default function NotFound() {
  const path = usePathname() || '/';
  const lang = path === '/ar' || path.startsWith('/ar/') ? 'ar' : 'en';
  const ui = lang === 'ar' ? UI_AR : UI_EN;
  return (
    <Container className="py-28 text-center">
      <p className="font-display text-7xl font-bold text-gold-500">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold">{ui.notFoundTitle}</h1>
      <p className="mt-3 text-ink/65">{ui.notFoundText}</p>
      <div className="mt-7 flex justify-center gap-3"><Btn href={lp(lang, '/')} variant="dark">{ui.home}</Btn><Btn href={lp(lang, '/portfolio')} variant="ghost">{ui.projects}</Btn></div>
    </Container>
  );
}
