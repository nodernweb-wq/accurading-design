'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

// true = على الموبايل أول ما يدوس تشغيل الفيديو يفتح بملء الشاشة. false = يشتغل جوه الكارت
const FULLSCREEN_ON_PHONES = true;
const PHONE = '(max-width: 639px)';
// حدود نسبة الكارت (عرض / طول). قلّل MAX لو الغلاف عريض جداً والكارت طالع رفيع على الموبايل
const MIN_RATIO = 0.5;
const MAX_RATIO = 2.4;
const clampR = (x) => Math.min(MAX_RATIO, Math.max(MIN_RATIO, x));

export default function VideoHero({ video, cover, w, h, title, eyebrow, label = 'Watch the video', sizes }) {
  const boxRef = useRef(null);
  const vRef = useRef(null);
  const fsRef = useRef(false); // إحنا اللي دخّلنا الفيديو fullscreen
  const [started, setStarted] = useState(false);
  const [inline, setInline] = useState(false); // بيشتغل جوه الكارت (مش fullscreen)
  const [vRatio, setVRatio] = useState(null); // نسبة الفيديو الحقيقية
  const [cRatio, setCRatio] = useState(w > 0 && h > 0 ? w / h : null); // نسبة الغلاف

  // قبل التشغيل: نسبة الغلاف. وهو بيشتغل جوه الكارت: نسبة الفيديو (من غير أشرطة سودا)
  const r = clampR(started && inline && vRatio ? vRatio : (cRatio ?? vRatio ?? 16 / 9));

  // رجوع للغلاف (لما الفيديو يخلص أو يقفل الـ fullscreen)
  const reset = () => {
    fsRef.current = false;
    try { screen.orientation?.unlock?.(); } catch {}
    const v = vRef.current;
    if (v) { v.pause(); v.currentTime = 0; }
    setStarted(false);
    setInline(false);
  };

  // التشغيل بيتم جوه الضغطة نفسها، فالمتصفح بيسمح بيه من أول مرة (حتى على iPhone)
  const start = () => {
    const v = vRef.current;
    if (!v) return;
    const phone = FULLSCREEN_ON_PHONES && window.matchMedia(PHONE).matches;
    setStarted(true);
    setInline(!phone);
    v.currentTime = 0;
    v.muted = false;
    v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });

    if (!phone) {
      boxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const fallback = () => { fsRef.current = false; setInline(true); };
    fsRef.current = true;
    try {
      const p = v.requestFullscreen?.(); // أندرويد والمتصفحات العادية
      if (p) {
        p.then(() => { if ((vRatio ?? 16 / 9) > 1) screen.orientation?.lock?.('landscape')?.catch?.(() => {}); })
          .catch(fallback);
      } else if (v.webkitEnterFullscreen) {
        v.webkitEnterFullscreen(); // iPhone
      } else {
        fallback();
      }
    } catch { fallback(); }
  };

  const onEnded = () => {
    reset();
    if (document.fullscreenElement) document.exitFullscreen?.().catch?.(() => {});
  };

  // لما العميل يقفل الـ fullscreen بإيده: نرجع للغلاف
  useEffect(() => {
    const v = vRef.current;
    if (!v) return;
    const onFs = () => {
      const active = document.fullscreenElement || document.webkitFullscreenElement;
      if (!active && fsRef.current) reset();
    };
    document.addEventListener('fullscreenchange', onFs);
    document.addEventListener('webkitfullscreenchange', onFs);
    v.addEventListener('webkitendfullscreen', reset); // iPhone
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      document.removeEventListener('webkitfullscreenchange', onFs);
      v.removeEventListener('webkitendfullscreen', reset);
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className="relative mx-auto select-none overflow-hidden rounded-[2rem] bg-black [-webkit-touch-callout:none]"
      // العرض مايخلّيش الارتفاع يعدّي 88% من الشاشة (مهم للغلاف الطويل)
      style={{ aspectRatio: r, width: `min(100%, calc(88dvh * ${r}))` }}
    >
      <video
        ref={vRef}
        src={cover ? video : `${video}#t=0.1`}
        controls={started}
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        disableRemotePlayback
        playsInline
        preload="metadata"
        onLoadedMetadata={(e) => {
          const { videoWidth: vw, videoHeight: vh } = e.currentTarget;
          if (vw && vh) setVRatio(vw / vh);
        }}
        onEnded={onEnded}
        onContextMenu={(e) => e.preventDefault()}
        aria-label={title}
        className="absolute inset-0 h-full w-full bg-black object-contain"
      />

      <button
        type="button"
        onClick={start}
        tabIndex={started ? -1 : 0}
        aria-hidden={started}
        aria-label={`${label}: ${title}`}
        className={`group absolute inset-0 block text-start transition-opacity duration-300 ${started ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      >
        {cover && (
          <Image
            src={cover}
            alt=""
            fill
            priority
            draggable={false}
            data-pin-nopin="true"
            sizes={sizes}
            quality={95}
            onLoad={(e) => {
              const { naturalWidth: nw, naturalHeight: nh } = e.currentTarget;
              if (!cRatio && nw && nh) setCRatio(nw / nh);
            }}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        <span className="absolute inset-x-0 bottom-0 block p-6 md:p-10">
          {eyebrow && <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-white/70">{eyebrow}</span>}
          <span className="mt-2 block font-display text-3xl font-semibold leading-tight text-white md:text-5xl">{title}</span>
          <span className="mt-6 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-gold-400 text-gold-400 transition group-hover:bg-gold-400 group-hover:text-ink md:h-16 md:w-16">
              <Play size={22} className="ms-0.5 fill-current" />
            </span>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-white">{label}</span>
          </span>
        </span>
      </button>
    </div>
  );
}