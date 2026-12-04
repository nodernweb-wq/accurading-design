import Image from 'next/image';
import { isVideo } from '@/lib/media';

// صورة أو فيديو (بيتعرف من الامتداد). خلفية sand لحد ما الملف يتحمل.
export default function Media({ src, alt, sizes, priority = false, className = '' }) {
  return (
    <div className={`relative mt-3 overflow-hidden bg-sand ${className}`}>
      {isVideo(src) ? (
        <video src={`${src}#t=0.001`} controls playsInline preload="metadata" aria-label={alt} className="h-full w-full object-cover" />
      ) : (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      )}
    </div>
  );
}
