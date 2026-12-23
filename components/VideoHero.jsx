'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

// true = أول ما يدوس تشغيل الفيديو يفتح fullscreen كامل. false = يكبر جوه الصفحة بأبعاده
const FULLSCREEN_ON_PLAY = true;

export default function VideoHero({ video, cover, title, eyebrow, label = 'Watch the video', sizes }) {
  const boxRef = useRef(null);
  const vRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [ratio, setRatio] = useState(null); // عرض / طول الفيديو الحقيقي
  const r = ratio || 16 / 9;

  // التشغيل بيتم جوه الضغطة نفسها، فالمتصفح بيسمح بيه من أول مرة (حتى على iPhone)
  const start = () => {
    const v = vRef.current;
    if (!v) return;
    setStarted(true);
    v.currentTime = 0;
    v.muted = false;
    v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    if (FULLSCREEN_ON_PLAY) {
      try { (v.requestFullscreen?.() ?? v.webkitEnterFullscreen?.())?.catch?.(() => {}); } catch {}
    } else {
      boxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const onEnded = () => {
    setStarted(false);
    if (vRef.current) vRef.current.currentTime = 0;
  };

  return (
    <div
      ref={boxRef}
      className="relative mx-auto select-none overflow-hidden rounded-[2rem] bg-black [-webkit-touch-callout:none]"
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
          const { videoWidth: w, videoHeight: h } = e.currentTarget;
          if (w && h) setRatio(w / h);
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
          <Image src={cover} alt="" fill priority draggable={false} sizes={sizes} quality={95} className="object-cover transition-transform duration-700 group-hover:scale-105" />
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