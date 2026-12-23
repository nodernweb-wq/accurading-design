'use client';
import { useState } from 'react';
import Image from 'next/image';
import { isVideo } from '@/lib/media';
import Lightbox from './Lightbox';
import { useLightbox } from './LightboxProvider';

// الصور الأطول من 4:5 بتتعرض كاملة على خلفية مموهة (عشان صفوف الـ grid تفضل مترتبة).
// exact = الإطار بنسبة الصورة بالظبط من غير أي حد (للجاليري)
const MIN_RATIO = 0.8;
const MAX_RATIO = 2.4;

export default function AutoRatioImage({ src, alt, w, h, sizes, priority = false, className = '', zoom = false, exact = false }) {
  const lb = useLightbox();
  const [natural, setNatural] = useState(null);
  const [open, setOpen] = useState(false);
  const known = w > 0 && h > 0;
  const width = known ? w : natural?.w;
  const height = known ? h : natural?.h;
  const real = width && height ? width / height : 4 / 3;
  const frame = exact ? real : Math.min(MAX_RATIO, Math.max(MIN_RATIO, real));
  const clamped = !exact && Math.abs(frame - real) > 0.01;

  const openZoom = () => { if (!lb?.open(src)) setOpen(true); };

  if (isVideo(src)) {
    return (
      <div className={`relative overflow-hidden bg-sand ${className}`} style={{ aspectRatio: known ? `${w} / ${h}` : '16 / 9' }}>
        <video
          src={`${src}#t=0.001`}
          controls={zoom}
          muted={!zoom}
          playsInline
          preload="metadata"
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()}
          aria-label={alt}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  const img = (
    <>
      {clamped && (
        <Image src={src} alt="" aria-hidden fill sizes="120px" quality={75} draggable={false} data-pin-nopin="true" className="scale-125 object-cover opacity-70 blur-2xl" />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={95}
        priority={priority}
        draggable={false}
        data-pin-nopin="true"
        className={clamped ? 'relative object-contain' : 'object-cover'}
        onLoad={(e) => {
          if (!known) setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight });
        }}
      />
    </>
  );

  return (
    <div className={`relative overflow-hidden bg-sand ${className}`} style={{ aspectRatio: frame }}>
      {zoom ? (
        <button type="button" onClick={openZoom} aria-label={`Open ${alt}`} className="absolute inset-0 block h-full w-full cursor-zoom-in">
          {img}
        </button>
      ) : (
        img
      )}
      {open && <Lightbox images={[src]} alt={alt} onClose={() => setOpen(false)} />}
    </div>
  );
}