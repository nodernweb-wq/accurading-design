'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn, ZoomOut } from 'lucide-react';

const MIN = 1;
const MAX = 6;
const clamp = (v) => Math.min(MAX, Math.max(MIN, v));

export default function Lightbox({ src, alt, onClose }) {
  const [t, setT] = useState({ s: 1, x: 0, y: 0 });
  const pts = useRef(new Map());
  const lastDist = useRef(0);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const scaleBy = (f) =>
    setT((p) => {
      const s = clamp(p.s * f);
      return s === 1 ? { s: 1, x: 0, y: 0 } : { ...p, s };
    });

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      lastDist.current = Math.hypot(a.x - b.x, a.y - b.y);
    }
  };

  const onPointerMove = (e) => {
    const prev = pts.current.get(e.pointerId);
    if (!prev) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (lastDist.current) scaleBy(d / lastDist.current);
      lastDist.current = d;
    } else if (pts.current.size === 1 && t.s > 1) {
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      setT((p) => ({ ...p, x: p.x + dx, y: p.y + dy }));
    }
  };

  const onPointerUp = (e) => {
    pts.current.delete(e.pointerId);
    lastDist.current = 0;
  };

  const btn =
    'grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute right-4 top-4 z-10 flex gap-2">
        <button type="button" aria-label="Zoom out" className={btn} onClick={() => scaleBy(1 / 1.4)}><ZoomOut size={20} /></button>
        <button type="button" aria-label="Zoom in" className={btn} onClick={() => scaleBy(1.4)}><ZoomIn size={20} /></button>
        <button type="button" aria-label="Close" className={btn} onClick={onClose}><X size={20} /></button>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        onWheel={(e) => scaleBy(e.deltaY < 0 ? 1.15 : 1 / 1.15)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={() => setT((p) => (p.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 }))}
        style={{
          transform: `translate(${t.x}px, ${t.y}px) scale(${t.s})`,
          touchAction: 'none',
          cursor: t.s > 1 ? 'grab' : 'zoom-in',
        }}
        className="max-h-[100dvh] max-w-full select-none object-contain transition-transform duration-100 ease-out"
      />
    </div>,
    document.body
  );
}