import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import SocialIcon from './SocialIcon';
import { socialLabel } from '@/lib/socialOptions';
import { getContent } from '@/lib/content';
import { lp } from '@/lib/i18n';
import { Container } from './ui';

export default async function Footer({ lang }) {
  const { site, nav, services, footer: f } = await getContent(lang);
  // قايمة السوشيال من الداشبورد (والقديم site.socials كاحتياط)
  const social = (Array.isArray(site.social) ? site.social : Object.entries(site.socials ?? {}).map(([platform, url]) => ({ platform, url }))).filter((s) => s.url);
  const h = 'text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400';
  const a = 'text-sm text-ivory/70 transition-colors hover:text-gold-200';
  return (
    <footer className="bg-night text-ivory">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-16">
        <div>
          <Link href={lp(lang, '/')} className="flex items-center gap-3">
            {/* <span className="relative h-11 w-11 overflow-hidden rounded-full bg-ink ring-1 ring-gold-400/40">
              <Image src={site.logo} alt="" fill sizes="44px" className="object-cover" />
            </span> */}
            <span className="font-display text-2xl font-bold">{site.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/65">{f.blurb}</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {social.map((s, i) => (
              <a key={`${s.platform}-${i}`} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={socialLabel(s.platform)} className="press grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:border-gold-400 hover:text-gold-200"><SocialIcon platform={s.platform} size={16} /></a>
            ))}
          </div>
        </div>

        <div>
          <p className={h}>{f.servicesTitle}</p>
          <ul className="mt-4 space-y-2.5">{services.map((s) => <li key={s.id}><Link href={`${lp(lang, '/services')}#${s.id}`} className={a}>{s.title}</Link></li>)}</ul>
        </div>

        <div>
          <p className={h}>{f.linksTitle}</p>
          <ul className="mt-4 space-y-2.5">{nav.map((n) => <li key={n.href}><Link href={n.href} className={a}>{n.label}</Link></li>)}</ul>
        </div>

        <div>
          <p className={h}>{f.contactTitle}</p>
          <ul className="mt-4 space-y-3 text-sm text-ivory/70">
            <li className="flex gap-2.5"><Phone size={16} className="mt-0.5 shrink-0 text-gold-400" /><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-gold-200">{site.phone}</a></li>
            <li className="flex gap-2.5"><Mail size={16} className="mt-0.5 shrink-0 text-gold-400" /><a href={`mailto:${site.email}`} className="break-all hover:text-gold-200">{site.email}</a></li>
            <li className="flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" />{site.address}</li>
          </ul>
          <p className={`${h} mt-6`}>{f.areasTitle}</p>
          <p className="mt-3 text-sm text-ivory/70">{site.areas.join(' · ')}</p>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-xs text-ivory/45">© {new Date().getFullYear()} {site.name}. {f.legal}</div>
    </footer>
  );
}
