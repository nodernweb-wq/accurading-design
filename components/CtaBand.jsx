import { MessageCircle } from "lucide-react";
import { getContent } from "@/lib/content";
import { waLink } from "@/lib/links";
import { Container, R, Btn } from "./ui";

export default async function CtaBand({ title, text, contact = true, lang }) {
  const { home, site } = await getContent(lang);
  const d = home.cta;
  const wm = d.watermark;
  return (
    <section className="px-5 pb-16 md:px-8 md:pb-24">
      <Container className="!px-0">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center text-bannertext md:px-12 md:py-20">
          {wm ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={wm}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                className="block h-auto select-none w-[260px] md:w-[360px]"
                style={{
                  // ملف JPG قديم (خلفية بيضا): بنقلبه عشان الخلفية تختفي. الـ PNG الجاي من الداشبورد أبيض وشفاف وبيتعرض زي ما هو
                  ...(/\.jpe?g(\?.*)?$/i.test(wm)
                    ? { filter: "invert(1)", mixBlendMode: "screen" }
                    : {}),
                  opacity: (d.watermarkOpacity ?? 9) / 100,
                }}
              />
            </div>
          ) : (
            <>
              <span
                aria-hidden="true"
                className="absolute -end-16 -top-16 h-64 w-64 rounded-full border border-gold-400/30"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-24 -start-10 h-72 w-72 rounded-full border border-gold-400/20"
              />
            </>
          )}
          <R
            as="h2"
            className="relative mx-auto max-w-2xl font-display text-4xl font-semibold leading-[1.05] md:text-5xl"
          >
            {title ?? d.title}
          </R>
          <R
            i={1}
            as="p"
            className="relative mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-bannertext/70"
          >
            {text ?? d.text}
          </R>
          <R
            i={2}
            className="relative mt-8 flex flex-wrap justify-center gap-3"
          >
            <Btn href={waLink(site)} external variant="gold">
              <MessageCircle size={17} /> {d.whatsapp}
            </Btn>
            {contact && (
              <Btn href={d.contact.href} variant="outline-light">
                {d.contact.label}
              </Btn>
            )}
          </R>
        </div>
      </Container>
    </section>
  );
}
