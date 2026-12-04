import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import { Container, R } from "@/components/ui";
import Media from "@/components/Media";
import CtaBand from "@/components/CtaBand";

export async function generateStaticParams() {
  const { projects } = await getContent();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { projects, site } = await getContent();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/portfolio/${p.slug}` },
    openGraph: {
      title: `${p.title} | ${site.name}`,
      description: p.summary,
      images: [{ url: p.image }],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const { projects } = await getContent();
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const facts = [
    ["Type", p.type],
    ["Location", p.location],
    ["Area", p.area],
    ["Scope", p.scope],
    ["Duration", p.duration],
    ["Status", p.status],
  ];

  return (
    <>
      <PageHero
        eyebrow={`${p.type} · ${p.location}`}
        title={p.title}
        text={p.summary}
      />
      <Container className="py-12 md:py-16 mt-3">
        <Media
          src={p.image}
          alt={`${p.title} main view`}
          sizes="(min-width:1152px) 1100px, 92vw"
          priority
          natural
          zoom
          className="rounded-[2rem]"
        />

        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-white p-4 md:p-5">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-gold-700">
                {k}
              </dt>
              <dd className="mt-1 text-sm font-semibold">{v}</dd>
            </div>
          ))}
        </dl>

        {p.gallery.length > 0 && (
          <div className="mt-10 columns-1 gap-4 md:columns-3">
            {p.gallery.map((g, n) => (
              <R key={g} i={n} className="mb-4 break-inside-avoid">
                <Media
                  src={g}
                  alt={`${p.title}, view ${n + 1}`}
                  sizes="(min-width:768px) 360px, 92vw"
                  natural
                  zoom
                  className="!mt-0 rounded-3xl"
                />
              </R>
            ))}
          </div>
        )}

        <nav
          aria-label="More projects"
          className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-6"
        >
          <Link
            href={`/portfolio/${prev.slug}`}
            className="press inline-flex items-center gap-2 text-sm font-bold hover:text-gold-700"
          >
            <ArrowLeft size={16} /> {prev.title}
          </Link>
          <Link
            href={`/portfolio/${next.slug}`}
            className="press inline-flex items-center gap-2 text-sm font-bold hover:text-gold-700"
          >
            {next.title} <ArrowRight size={16} />
          </Link>
        </nav>
      </Container>
      <CtaBand />
    </>
  );
}
