"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/links";
import { Container, Eyebrow, Btn } from "./ui";

// ---- إعدادات الـ scroll animation ----
const FRAME_COUNT = 240; // عدد الصور في public/hero-frames
const PLAY_END = 0.92; // الفيديو بيخلص عند 92% من الـ scroll والباقي بيثبت على آخر فريم
const START_EPS = 0.004; // أي scroll أكبر من كده بيخفي النص
const frameSrc = (i) => `/hero-frames/f_${String(i + 1).padStart(3, "0")}.webp`;

// الملف لازم يكون مرفوع من الداشبورد (رابط كامل)، وإلا بنرجع للـ scroll animation
const uploaded = (s) => typeof s === "string" && /^https?:\/\//.test(s);

// النص اللي فوق الخلفية (مشترك بين كل الأنواع)
function HeroCopy({ h, waHref }) {
  return (
    <Container>
      <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-start">
        <Eyebrow className="rise" style={{ "--i": 0 }}>
          {h.eyebrow}
        </Eyebrow>
        <h1
          className="rise mt-4 font-display text-[2.7rem] font-semibold leading-[1.02] tracking-tight text-herotext sm:text-6xl lg:text-7xl"
          style={{ "--i": 1 }}
        >
          {h.title[0]} <em className="gold-text pr-1 italic">{h.title[1]}</em>
        </h1>
        <p
          className="rise mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-herotext/90 md:mx-0 md:text-lg"
          style={{ "--i": 2 }}
        >
          {h.text}
        </p>
        <div
          className="rise mt-7 flex flex-wrap justify-center gap-3 md:justify-start"
          style={{ "--i": 3 }}
        >
          <Btn href={waHref} external variant="gold">
            <MessageCircle size={17} /> {h.primaryCta.label}
          </Btn>
          <a
            href={h.secondaryCta.href}
            className="inline-flex items-center gap-2 rounded-full border border-herotext/50 px-6 py-3 text-sm font-medium text-herotext transition-colors hover:border-gold-400 hover:text-gold-400"
          >
            {h.secondaryCta.label}
          </a>
        </div>
        <p className="rise mt-6 text-sm text-herotext/80" style={{ "--i": 4 }}>
          <span className="font-display font-bold text-herotext">
            {h.badge.title}
          </span>{" "}
          {h.badge.text}
        </p>
      </div>
    </Container>
  );
}

// ---------------------------------------------------------------
// النوع 1: الأنيميشن القديم (صور بتتحرك مع الـ scroll)
// ---------------------------------------------------------------
function HeroScroll({ hero: h, site }) {
  const waHref = waLink(site);
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const barRef = useRef(null);
  // 'start' = أول فريم | 'scrolling' = أثناء الـ scroll | 'end' = آخر فريم
  const [phase, setPhase] = useState("start");

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const bar = barRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const frames = new Array(FRAME_COUNT).fill(null);
    let cw = 0,
      ch = 0;
    let target = 0,
      current = 0;
    let raf = 0,
      cancelled = false,
      lastPhase = "start";

    // ---- الرسم على canvas (نفس سلوك object-fit: cover) ----
    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.round(stage.clientWidth * dpr);
      ch = Math.round(stage.clientHeight * dpr);
      canvas.width = cw;
      canvas.height = ch;
    };

    const drawCover = (img, alpha) => {
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const hh = img.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - hh) / 2, w, hh);
    };

    const draw = () => {
      if (!cw) return;
      const f = current * (FRAME_COUNT - 1);
      const i = Math.floor(f);
      const t = f - i;
      let a = frames[i];
      // لو الصورة لسه ما حمّلتش، استخدم أقرب صورة قبلها
      if (!a)
        for (let k = i; k >= 0; k--)
          if (frames[k]) {
            a = frames[k];
            break;
          }
      if (!a) return;
      drawCover(a, 1);
      // دمج مع الفريم اللي بعده عشان الحركة تبقى ناعمة بين الصور
      const b = frames[Math.min(i + 1, FRAME_COUNT - 1)];
      if (b && t > 0.02) drawCover(b, t);
      ctx.globalAlpha = 1;
    };

    // ---- تحميل الصور: الأولى أولاً وبعدها الباقي ----
    const load = (i) =>
      new Promise((resolve) => {
        const img = new window.Image(); // window.Image لأن Image مستورد من next/image
        img.decoding = "async";
        img.onload = () => {
          frames[i] = img;
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameSrc(i);
      });

    (async () => {
      await load(0);
      if (!cancelled) draw();
      const queue = Array.from({ length: FRAME_COUNT - 1 }, (_, k) => k + 1);
      const worker = async () => {
        while (queue.length && !cancelled) {
          const i = queue.shift();
          await load(i);
          if (Math.abs(i - Math.floor(current * (FRAME_COUNT - 1))) <= 2)
            draw();
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
    })();

    // ---- الـ scroll ----
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - stage.offsetHeight;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      target = Math.min(1, p / PLAY_END);
      current += (target - current) * (reduce ? 1 : 0.14);
      if (Math.abs(target - current) < 0.0004) current = target;

      draw();
      if (bar) bar.style.transform = `scaleX(${current})`;

      const next =
        p <= START_EPS
          ? "start"
          : target >= 1 && current >= 0.999
            ? "end"
            : "scrolling";
      if (next !== lastPhase) {
        lastPhase = next;
        setPhase(next);
      }

      if (current !== target) raf = requestAnimationFrame(update);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      sizeCanvas();
      draw();
      kick();
    };

    sizeCanvas();
    update();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // النص بيظهر على أول فريم وآخر فريم بس
  const showText = phase !== "scrolling";

  return (
    <section id="top" ref={sectionRef} className="relative h-[560vh]">
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden bg-heroover">
        {/* الصورة الأولى كـ poster (مهمة للـ LCP) والـ canvas فوقها */}
        <div className="settle absolute inset-0">
          <Image
            src={frameSrc(0)}
            alt={h.imageAlt}
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover"
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
          />
        </div>

        {/* فلتر dark: ظاهر على أول فريم بس، وبيختفي أول ما تعمل scroll */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-heroover/85 via-heroover/45 to-transparent transition-opacity duration-500 ${
            phase === "start" ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* النص: في النص على الموبايل، وتحت على الشاشات الكبيرة */}
        <div
          aria-hidden={!showText}
          className={`absolute inset-0 flex items-center pt-16 transition-[opacity,transform,visibility] duration-500 md:items-end md:pb-32 md:pt-0 ${
            showText
              ? "visible translate-y-0 opacity-100"
              : "pointer-events-none invisible translate-y-4 opacity-0"
          }`}
        >
          <div className="w-full">
            <HeroCopy h={h} waHref={waHref} />
          </div>
        </div>

        {/* مؤشر الـ scroll: بيظهر مع أول فريم بس */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-xs text-herotext transition-opacity duration-300 md:bottom-10 ${
            phase === "start" ? "opacity-100" : "opacity-0"
          }`}
        >
          <span>{h.scrollHint ?? "Scroll"}</span>
          <span className="relative block h-12 w-px overflow-hidden bg-herotext/30">
            <span className="cue-dot absolute left-0 top-0 block h-5 w-px bg-gold-400" />
          </span>
        </div>

        {/* خط تقدم رفيع تحت */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-herotext/10"
        >
          <div
            ref={barRef}
            className="h-full origin-left rtl:origin-right bg-gold-400"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------
// النوع 2 و3: فيديو بيشتغل لوحده، أو صورة ثابتة. نسخة للموبايل ونسخة للشاشات الكبيرة
// ---------------------------------------------------------------
const PHONE = "(max-width: 767px)";

// أي نسخة ناقصة بتاخد الأخرى، فكفاية يترفع واحد
function pair(desktop, mobile) {
  const d = uploaded(desktop) ? desktop : null;
  const m = uploaded(mobile) ? mobile : null;
  return { desktop: d ?? m, mobile: m ?? d };
}

// صورة بنسختين: المتصفح بيحمّل واحدة بس (من غير أي تحسين من Vercel)
function Art({ desktop, mobile, alt = "", priority = false }) {
  return (
    <picture>
      {mobile && mobile !== desktop && <source media={PHONE} srcSet={mobile} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={desktop}
        alt={alt}
        draggable={false}
        data-pin-nopin="true"
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </picture>
  );
}

function HeroMedia({ hero: h, site, kind, media, poster }) {
  const waHref = waLink(site);
  const vRef = useRef(null);
  const [src, setSrc] = useState(null);

  // الفيديو: بنختار نسخة الموبايل أو الشاشات الكبيرة بعد التحميل (فمحدش بينزّل النسختين)
  useEffect(() => {
    if (kind !== "video") return;
    const mq = window.matchMedia(PHONE);
    const pick = () => setSrc(mq.matches ? media.mobile : media.desktop);
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, [kind, media.desktop, media.mobile]);

  // الفيديو بيقف لو الزائر مفعّل "تقليل الحركة"، أو لما الـ hero يخرج من الشاشة (توفير بطارية)
  useEffect(() => {
    const v = vRef.current;
    if (!v || !src) return;
    v.defaultMuted = true;
    v.muted = true; // لازم muted عشان المتصفح يسمح بالتشغيل التلقائي
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.1 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return (
    <section id="top" data-hero="media" className="relative h-svh min-h-[34rem] overflow-hidden bg-heroover">
      {kind === "video" ? (
        <>
          {/* صورة الغلاف تحت الفيديو: بتظهر لحد ما الفيديو يتحمّل */}
          {poster.desktop && <Art desktop={poster.desktop} mobile={poster.mobile} priority />}
          <video
            ref={vRef}
            src={src ?? undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload noplaybackrate"
            onContextMenu={(e) => e.preventDefault()}
            aria-label={h.imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </>
      ) : (
        <div className="settle absolute inset-0">
          <Art desktop={media.desktop} mobile={media.mobile} alt={h.imageAlt} priority />
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-heroover/85 via-heroover/45 to-transparent"
      />

      <div className="absolute inset-0 flex items-center pt-16 md:items-end md:pb-28 md:pt-0">
        <div className="w-full">
          <HeroCopy h={h} waHref={waHref} />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-xs text-herotext md:bottom-10"
      >
        <span>{h.scrollHint ?? "Scroll"}</span>
        <span className="relative block h-12 w-px overflow-hidden bg-herotext/30">
          <span className="cue-dot absolute left-0 top-0 block h-5 w-px bg-gold-400" />
        </span>
      </div>
    </section>
  );
}

// بيختار حسب إعداد الداشبورد. لو النوع فيديو/صورة والملف لسه ما اترفعش: بنرجع للـ scroll animation
export default function Hero(props) {
  const h = props.hero;
  if (h?.mode === "video") {
    const media = pair(h.video, h.videoMobile);
    if (media.desktop) {
      return <HeroMedia {...props} kind="video" media={media} poster={pair(h.poster, h.posterMobile)} />;
    }
  }
  if (h?.mode === "image") {
    const media = pair(h.image, h.imageMobile);
    if (media.desktop) return <HeroMedia {...props} kind="image" media={media} poster={{}} />;
  }
  return <HeroScroll {...props} />;
}