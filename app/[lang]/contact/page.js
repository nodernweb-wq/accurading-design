import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { getContent } from '@/lib/content';
import { waLink } from '@/lib/links';
import { metaFor } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Container, R } from '@/components/ui';
import ContactForm from '@/components/ContactForm';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return metaFor('contact', lang);
}

export default async function ContactPage({ params }) {
  const { lang } = await params;
  const { site, contact: d, ui } = await getContent(lang);
  const items = [
    { Icon: MessageCircle, label: ui.cWhatsapp, value: site.phone, href: waLink(site), external: true },
    { Icon: Phone, label: ui.cPhone, value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { Icon: Mail, label: ui.cEmail, value: site.email, href: `mailto:${site.email}` },
    { Icon: MapPin, label: ui.cStudio, value: site.address },
    { Icon: Clock, label: ui.cHours, value: site.hours },
  ];
  return (
    <>
      <PageHero eyebrow={d.eyebrow} title={d.title} text={d.text} />
      <Container className="grid gap-8 py-14 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <ul className="space-y-3">
          {items.map(({ Icon, label, value, href, external }, i) => {
            const body = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-200/70 text-gold-700"><Icon size={19} /></span>
                <span className="min-w-0"><span className="block text-[11px] font-bold uppercase tracking-wider text-ink/50">{label}</span><span className="block break-words text-sm font-semibold" dir="auto">{value}</span></span>
              </>
            );
            const cls = 'lift flex items-center gap-4 rounded-2xl border border-line bg-white p-4';
            return (
              <R as="li" key={label} i={i}>
                {href ? <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a> : <div className={cls}>{body}</div>}
              </R>
            );
          })}
        </ul>
        <R i={2}><ContactForm form={d.form} site={site} ui={ui} /></R>
      </Container>
    </>
  );
}
