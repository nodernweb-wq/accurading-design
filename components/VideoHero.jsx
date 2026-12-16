'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Play, X } from 'lucide-react';

export default function VideoHero({ video, cover, title, eyebrow, label = 'Watch the video', sizes }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${label}: ${title}`}
        className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-ink text-start sm:aspect-[16/9]"
      >
        {cover ? (
          <Image src={cover} alt="" fill priority sizes={sizes} quality={95} className="object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <video src={`${video}#t=0.5`} muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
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

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 md:p-8"
            onClick={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
            >
              <X size={20} />
            </button>
            <video src={video} controls autoPlay playsInline className="max-h-[90dvh] max-w-full rounded-2xl bg-black" />
          </div>,
          document.body
        )}
    </>
  );
}