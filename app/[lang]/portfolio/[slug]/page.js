import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getContent } from "@/lib/content";
import { lp } from "@/lib/i18n";
import { isVideo } from "@/lib/media";
import PageHero from "@/components/PageHero";
import { Container, R } from "@/components/ui";
import AutoRatioImage from "@/components/AutoRatioImage";
import VideoHero from "@/components/VideoHero";
import LightboxProvider from "@/components/LightboxProvider";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const { projects, site } = await getContent(lang);
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const desc = (p.summary || "").replace(/\s+/g, " ").trim().slice(0, 160);
  return {
    title: p.title,
    description: desc,
    alternates: { canonical: lp(lang, `/portfolio/${p.slug}`) },
    openGraph: {
      title: `${p.title} | ${site.name}`,
      description: desc,
      images: [{ url: p.image }],
    },
  };
}
export default async function ProjectPage({ params }) {
  const { lang, slug } = await params;
  const { projects, ui } = await getContent(lang);
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const facts = [
    [ui.fType, p.type],
    [ui.fLocation, p.location],
    [ui.fArea, p.area],
    [ui.fScope, p.scope],
    [ui.fDuration, p.duration],
    [ui.fStatus, p.status],
  ];

  // أول فيديو في الجاليري = الـ hero. لو موجود، الغلاف بيبقى خلفيته وبينزل أول الجاليري
  const heroVideo = p.gallery.find(isVideo);
  const gallery = heroVideo
    ? [p.image, ...p.gallery.filter((g) => g !== heroVideo)]
    : p.gallery;
  const watch = lang === "ar" ? "شاهد الفيديو" : "Watch the video";

  // كل صور المشروع (من غير الفيديوهات) بالترتيب، عشان السحب بينهم في المودل
  const lightboxImages = [...new Set([p.image, ...p.gallery])].filter(
    (s) => s && !isVideo(s),
  );

  return (
    <>
      <PageHero
        eyebrow={`${p.type} · ${p.location}`}
        title={p.title}
        text={p.summary}
      />
      <LightboxProvider images={lightboxImages} alt={p.title}>
        <Container className="py-12 md:py-16">
          {heroVideo ? (
            <VideoHero
              video={heroVideo}
              cover={p.image}
              w={p.imageSize?.w}
              h={p.imageSize?.h}
              title={p.title}
              eyebrow={`${p.type} · ${p.location}`}
              label={watch}
              sizes="(min-width:1152px) 1100px, 92vw"
            />
          ) : (
            <AutoRatioImage
              src={p.image}
              alt={`${p.title} main view`}
              w={p.imageSize?.w}
              h={p.imageSize?.h}
              sizes="(min-width:1152px) 1100px, 92vw"
              priority
              zoom
              className="rounded-[2rem]"
            />
          )}

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-card p-4 md:p-5">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-gold-700">
                  {k}
                </dt>
                <dd className="mt-1 text-sm font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          {gallery.length > 0 && (
            <div className="mt-10 columns-1 gap-4 md:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
              {gallery.map((g, n) => (
                <R key={g} i={n % 3}>
                  <AutoRatioImage
                    src={g}
                    alt={`${p.title}, view ${n + 1}`}
                    sizes="(min-width:768px) 360px, 92vw"
                    zoom
                    exact
                    priority={n < 3}
                    className="rounded-3xl"
                  />
                </R>
              ))}
            </div>
          )}

          <nav
            aria-label={ui.moreProjects}
            className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-6"
          >
            <Link
              href={lp(lang, `/portfolio/${prev.slug}`)}
              className="press inline-flex items-center gap-2 text-sm font-bold hover:text-gold-700"
            >
              <ArrowLeft size={16} className="rtl:-scale-x-100" /> {prev.title}
            </Link>
            <Link
              href={lp(lang, `/portfolio/${next.slug}`)}
              className="press inline-flex items-center gap-2 text-sm font-bold hover:text-gold-700"
            >
              {next.title} <ArrowRight size={16} className="rtl:-scale-x-100" />
            </Link>
          </nav>
        </Container>
      </LightboxProvider>
      <CtaBand lang={lang} />
    </>
  );
}
