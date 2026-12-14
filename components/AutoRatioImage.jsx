'use client';
import { useState } from 'react';
import Image from 'next/image';
import { isVideo } from '@/lib/media';
import Lightbox from './Lightbox';

// بيعرض الصورة بنسبتها الحقيقية من غير قص.
// zoom = الضغط على الصورة يفتحها كبيرة في مودل
export default function AutoRatioImage({ src, alt, w, h, sizes, priority = false, className = '', zoom = false }) {
  const [natural, setNatural] = useState(null);
  const [open, setOpen] = useState(false);
  const known = w > 0 && h > 0;
  const width = known ? w : natural?.w;
  const height = known ? h : natural?.h;
  const ratio = width && height ? `${width} / ${height}` : '4 / 3';

  if (isVideo(src)) {
    return (
      <div className={`relative overflow-hidden bg-sand ${className}`} style={{ aspectRatio: known ? `${w} / ${h}` : '16 / 9' }}>
        <video
          src={`${src}#t=0.001`}
          controls={zoom}
          muted={!zoom}
          playsInline
          preload="metadata"
          aria-label={alt}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const img = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={95}
      priority={priority}
      className="object-cover"
      onLoad={(e) => {
        if (!known) setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight });
      }}
    />
  );

  return (
    <div className={`relative overflow-hidden bg-sand ${className}`} style={{ aspectRatio: ratio }}>
      {zoom ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open ${alt}`}
          className="absolute inset-0 block h-full w-full cursor-zoom-in"
        >
          {img}
        </button>
      ) : (
        img
      )}
      {open && <Lightbox src={src} alt={alt} onClose={() => setOpen(false)} />}
    </div>
  );
}