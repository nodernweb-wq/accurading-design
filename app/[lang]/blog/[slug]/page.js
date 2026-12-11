import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getContent } from '@/lib/content';
import { lp } from '@/lib/i18n';
import { absUrl } from '@/lib/links';
import { Container, Eyebrow } from '@/components/ui';
import Media from '@/components/Media';
import PostCard, { fmtDate } from '@/components/PostCard';
import CtaBand from '@/components/CtaBand';

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const { posts, site } = await getContent(lang);
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title, description: p.excerpt, alternates: { canonical: lp(lang, `/blog/${p.slug}`) },
    openGraph: { type: 'article', title: `${p.title} | ${site.name}`, description: p.excerpt, publishedTime: p.date, images: [{ url: p.image }] },
  };
}

export default async function PostPage({ params }) {
  const { lang, slug } = await params;
  const { posts, site, ui } = await getContent(lang);
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.excerpt, datePublished: p.date,
    image: absUrl(site, p.image), author: { '@type': 'Organization', name: site.name }, publisher: { '@type': 'Organization', name: site.name },
    mainEntityOfPage: `${site.url}/blog/${p.slug}`,
  };

  return (
    <>
      <article>
        <Container className="max-w-3xl pb-4 pt-10 md:pt-14">
          <Link href={lp(lang, '/blog')} className="press inline-flex items-center gap-2 text-sm font-bold text-gold-700 hover:underline"><ArrowLeft size={16} className="rtl:-scale-x-100" /> {ui.journalBack}</Link>
          <Eyebrow className="mt-6">{fmtDate(p.date, lang)} · {p.readTime}</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{p.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">{p.excerpt}</p>
        </Container>
        <Container className="max-w-4xl py-8"><Media src={p.image} alt={p.title} sizes="(min-width:896px) 860px, 92vw" priority className="aspect-[16/9] rounded-[2rem]" /></Container>
        <Container className="max-w-2xl pb-14">
          {p.body.map((b, i) =>
            b.t === 'h2' ? <h2 key={i} className="mt-10 font-display text-3xl font-bold">{b.text}</h2>
            : b.t === 'ul' ? <ul key={i} className="mt-4 list-disc space-y-2 ps-5 text-[16px] leading-relaxed text-ink/80 marker:text-gold-500">{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
            : <p key={i} className="mt-4 text-[16px] leading-[1.8] text-ink/80">{b.text}</p>
          )}
        </Container>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </article>

      {more.length > 0 && (
        <section className="bg-sand/50 py-14 md:py-20">
          <Container>
            <h2 className="font-display text-3xl font-bold">{ui.moreJournal}</h2>
            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{more.map((m) => <PostCard key={m.slug} p={m} lang={lang} />)}</div>
          </Container>
        </section>
      )}
      <div className="pt-16 md:pt-24"><CtaBand  lang={lang} /></div>
    </>
  );
}
