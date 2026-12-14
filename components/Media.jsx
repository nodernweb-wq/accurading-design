'use client';
import { useState } from 'react';
import Image from 'next/image';
import { isVideo } from '@/lib/media';
import Lightbox from './Lightbox';

// صورة أو فيديو (بيتعرف من الامتداد). natural = أبعاد الكارت زي الصورة، zoom = الضغط يفتحها كبيرة
export default function Media({ src, alt, sizes, priority = false, className = '', natural = false, zoom = false }) {
  const [open, setOpen] = useState(false);

  if (isVideo(src)) {
    return (
      <div className={`relative mt-3 overflow-hidden bg-sand ${className}`}>
        <video
          src={`${src}#t=0.001`}
          controls
          playsInline
          preload="metadata"
          aria-label={alt}
          className={natural ? 'block h-auto w-full' : 'h-full w-full object-cover'}
        />
      </div>
    );
  }

  const img = natural ? (
    <Image
      src={src}
      alt={alt}
      width={0}
      height={0}
      sizes={sizes}
      quality={95}
      priority={priority}
      style={{ width: '100%', height: 'auto' }}
      className="block"
    />
  ) : (
    <Image src={src} alt={alt} fill sizes={sizes} quality={95} priority={priority} className="object-cover" />
  );

  return (
    <div className={`relative mt-3 overflow-hidden bg-sand ${className}`}>
      {zoom ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open ${alt}`}
          className={`block w-full cursor-zoom-in ${natural ? '' : 'absolute inset-0 h-full'}`}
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