import Link from 'next/link';
import { lp, dateLocale } from '@/lib/i18n';
import Media from './Media';

export const fmtDate = (d, lang = 'en') => new Date(d).toLocaleDateString(dateLocale(lang), { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function PostCard({ p, lang }) {
  return (
    <Link href={lp(lang, `/blog/${p.slug}`)} className="zoom group block">
      <Media src={p.image} alt={p.title} sizes="(min-width:1024px) 360px, (min-width:640px) 46vw, 92vw" className="aspect-[16/10] rounded-3xl" />
      <p className="mt-4 text-xs text-ink/55">{fmtDate(p.date, lang)} · {p.readTime}</p>
      <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight group-hover:text-gold-700">{p.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.excerpt}</p>
    </Link>
  );
}
