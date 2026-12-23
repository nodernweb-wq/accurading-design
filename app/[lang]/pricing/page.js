import { Check } from 'lucide-react';
import { getContent } from '@/lib/content';
import { metaFor } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Container, R } from '@/components/ui';
import CtaBand from '@/components/CtaBand';
import { priceText } from '@/lib/price';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return metaFor('pricing', lang);
}

export default async function PricingPage({ params }) {
  const { lang } = await params;
  const { pricing: d, pageHeroes, ui } = await getContent(lang);
  return (
    <>
      <PageHero eyebrow={pageHeroes.pricing.eyebrow} title={pageHeroes.pricing.title} text={d.intro} />
      <Container className="py-14 md:py-20">
        <div className="grid gap-5 lg:grid-cols-3">
          {d.tiers.map((t, i) => (
            <R key={t.name} i={i}>
              <div className={`relative h-full rounded-[2rem] border p-7 ${t.featured ? 'border-gold-400 bg-button text-buttontext shadow-2xl lg:-my-3' : 'border-line bg-card'}`}>
                {t.featured && <span className="absolute end-6 top-6 rounded-full bg-gold-400 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-onaccent">{ui.mostChosen}</span>}
                <h2 className="font-display text-3xl font-bold">{t.name}</h2>
                <p className={`mt-1 text-sm ${t.featured ? 'text-buttontext/65' : 'text-ink/60'}`}>{t.text}</p>
                <p className="mt-6"><span className={`font-display font-bold ${t.priceTo ? 'text-3xl' : 'text-4xl'}`}>{priceText(t.price, t.priceTo)}</span> <span className={`text-sm ${t.featured ? 'text-buttontext/60' : 'text-ink/55'}`}>{t.unit}</span></p>
                <ul className="mt-6 space-y-3 text-sm">
                  {t.features.map((f) => <li key={f} className="flex items-center gap-3"><Check size={16} className={t.featured ? 'text-gold-400' : 'text-gold-600'} strokeWidth={2.5} /> {f}</li>)}
                </ul>
              </div>
            </R>
          ))}
        </div>

        <R className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-card px-6 py-5">
          <p className="text-sm font-bold">{d.designFee.label}</p>
          <p><span className="font-display text-2xl font-bold">{priceText(d.designFee.price, d.designFee.priceTo)}</span> <span className="text-sm text-ink/55">{d.designFee.unit}</span></p>
        </R>
        <ul className="mt-6 space-y-1.5 text-xs text-ink/55">{d.notes.map((n) => <li key={n}>• {n}</li>)}</ul>
      </Container>
      <CtaBand title={d.cta.title} text={d.cta.text} lang={lang} />
    </>
  );
}