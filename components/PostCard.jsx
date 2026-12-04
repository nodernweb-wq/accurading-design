import Link from 'next/link';
import Media from './Media';

export const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function PostCard({ p }) {
  return (
    <Link href={`/blog/${p.slug}`} className="zoom group block mt-3">
      <Media src={p.image} alt={p.title} sizes="(min-width:1024px) 360px, (min-width:640px) 46vw, 92vw" className="aspect-[16/10] rounded-3xl" />
      <p className="mt-4 text-xs text-ink/55">{fmtDate(p.date)} · {p.readTime}</p>
      <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight group-hover:text-gold-700">{p.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.excerpt}</p>
    </Link>
  );
}
