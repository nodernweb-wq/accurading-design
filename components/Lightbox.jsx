'use client';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const MAX_SCALE = 6;
const MAX_DOTS = 7;
const DISMISS_DIST = 110; // السحب لفوق/تحت أكتر من كده (بكسل) يقفل
const DISMISS_SPEED = 0.6; // أو سحبة سريعة (بكسل/ملّي ثانية)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// images = كل الصور، start = رقم الصورة اللي اتفتحت. src لوحدها لسه شغالة (صورة واحدة)
export default function Lightbox({ images, src, start = 0, alt = '', onClose }) {
  const list = useMemo(() => (images?.length ? images : [src]), [images, src]);
  const n = list.length;
  const [idx, setIdx] = useState(() => clamp(start, 0, n - 1));

  const idxRef = useRef(idx);
  const rootRef = useRef(null);
  const bgRef = useRef(null); // الخلفية السودا (بتفتح وانت بتسحب)
  const uiRef = useRef(null); // الأزرار والنقط (بتختفي وانت بتسحب)
  const trackRef = useRef(null);
  const imgs = useRef([]);
  const z = useRef({ s: 1, x: 0, y: 0 }); // الزوم بتاع الصورة الحالية
  const dragX = useRef(0); // السحب الأفقي (بين الصور)
  const dragY = useRef(0); // السحب الرأسي (للقفل)
  const closing = useRef(false);
  const pts = useRef(new Map()); // الصوابع الموجودة على الشاشة
  const g = useRef({ mode: 'none' });
  const lastTap = useRef({ t: 0, x: 0, y: 0 });

  const W = () => rootRef.current?.clientWidth || window.innerWidth;
  const H = () => rootRef.current?.clientHeight || window.innerHeight;

  // كل الحركة بتتعمل مباشرة على الـ DOM (من غير React re-render) عشان تبقى ناعمة
  const paintTrack = (animate) => {
    const el = trackRef.current;
    if (!el) return;
    el.style.transition = animate ? 'transform 320ms cubic-bezier(.22,.8,.24,1)' : 'none';
    el.style.transform = `translate3d(${-idxRef.current * W() + dragX.current}px,${dragY.current}px,0)`;
  };
  const paintChrome = (animate) => {
    const t = animate ? 'opacity 220ms ease' : 'none';
    const dy = Math.abs(dragY.current);
    if (bgRef.current) {
      bgRef.current.style.transition = t;
      bgRef.current.style.opacity = String(1 - Math.min(1, dy / (H() * 0.4)) * 0.85);
    }
    if (uiRef.current) {
      uiRef.current.style.transition = t;
      uiRef.current.style.opacity = String(Math.max(0, 1 - dy / 90));
    }
  };
  const paintImg = (animate) => {
    const el = imgs.current[idxRef.current];
    if (!el) return;
    const { s, x, y } = z.current;
    el.style.transition = animate ? 'transform 220ms ease-out' : 'none';
    el.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
  };
  const limits = (s) => {
    const el = imgs.current[idxRef.current];
    if (!el) return { mx: 0, my: 0 };
    return { mx: Math.max(0, (el.offsetWidth * s - W()) / 2), my: Math.max(0, (el.offsetHeight * s - H()) / 2) };
  };
  const setZoom = (s, x, y, animate) => {
    s = clamp(s, 1, MAX_SCALE);
    const { mx, my } = limits(s);
    z.current = s === 1 ? { s: 1, x: 0, y: 0 } : { s, x: clamp(x, -mx, mx), y: clamp(y, -my, my) };
    paintImg(animate);
  };
  const goTo = (i, animate = true) => {
    const next = clamp(i, 0, n - 1);
    z.current = { s: 1, x: 0, y: 0 };
    paintImg(false);
    idxRef.current = next;
    dragX.current = 0;
    dragY.current = 0;
    setIdx(next);
    paintTrack(animate);
  };
  const toggleZoom = (px, py) => {
    if (z.current.s > 1) return setZoom(1, 0, 0, true);
    const s = 2.5;
    setZoom(s, -(px - W() / 2) * (s - 1), -(py - H() / 2) * (s - 1), true);
  };

  // قفل بحركة: الصورة بتطلع لفوق أو لتحت والخلفية بتختفي
  const dismiss = (dir) => {
    if (closing.current) return;
    closing.current = true;
    const el = trackRef.current;
    if (el) {
      el.style.transition = 'transform 240ms cubic-bezier(.4,0,1,1)';
      el.style.transform = `translate3d(${-idxRef.current * W()}px,${dir * H()}px,0)`;
    }
    if (bgRef.current) { bgRef.current.style.transition = 'opacity 240ms ease'; bgRef.current.style.opacity = '0'; }
    if (uiRef.current) { uiRef.current.style.transition = 'opacity 120ms ease'; uiRef.current.style.opacity = '0'; }
    setTimeout(onClose, 230);
  };

  // ---------- اللمس ----------
  const onDown = (e) => {
    if (closing.current || e.target.closest('button, [data-ui]')) return;
    rootRef.current.setPointerCapture?.(e.pointerId);
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 1) {
      g.current = {
        mode: 'tap', sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY,
        lt: performance.now(), v: 0, vy: 0, onImg: e.target.tagName === 'IMG',
      };
    } else if (pts.current.size === 2) {
      if (dragX.current || dragY.current) { dragX.current = 0; dragY.current = 0; paintTrack(true); paintChrome(true); }
      const [a, b] = [...pts.current.values()];
      g.current = {
        mode: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, s0: z.current.s,
        mx0: (a.x + b.x) / 2, my0: (a.y + b.y) / 2, x0: z.current.x, y0: z.current.y,
      };
    }
  };

  const onMove = (e) => {
    const prev = pts.current.get(e.pointerId);
    if (!prev) return;
    const cur = { x: e.clientX, y: e.clientY };
    pts.current.set(e.pointerId, cur);
    const gs = g.current;

    // تكبير بصباعين: النقطة اللي بين الصباعين هي اللي بتفضل ثابتة
    if (gs.mode === 'pinch' && pts.current.size >= 2) {
      const [a, b] = [...pts.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const s = clamp(gs.s0 * (d / gs.d0), 1, MAX_SCALE);
      const k = s / gs.s0;
      const cx = W() / 2, cy = H() / 2;
      setZoom(s, mx - cx - (gs.mx0 - cx - gs.x0) * k, my - cy - (gs.my0 - cy - gs.y0) * k, false);
      return;
    }
    if (pts.current.size !== 1) return;

    // الصورة مكبّرة: صباع واحد = تحريك الصورة
    if (z.current.s > 1) {
      g.current = { ...gs, mode: 'pan' };
      setZoom(z.current.s, z.current.x + (cur.x - prev.x), z.current.y + (cur.y - prev.y), false);
      return;
    }

    // الصورة عادية: أفقي = بين الصور، رأسي = قفل
    if (gs.mode === 'tap') {
      const ax = Math.abs(cur.x - gs.sx), ay = Math.abs(cur.y - gs.sy);
      if (ax < 8 && ay < 8) return;
      g.current = { ...gs, mode: ax > ay ? 'swipe' : 'dismiss' };
    }
    const m = g.current.mode;
    const now = performance.now();
    if (m === 'swipe') {
      let dx = cur.x - g.current.sx;
      const atEdge = (idxRef.current === 0 && dx > 0) || (idxRef.current === n - 1 && dx < 0);
      if (atEdge) dx *= 0.35; // مقاومة عند أول وآخر صورة
      dragX.current = dx;
      g.current.v = (cur.x - g.current.lx) / Math.max(1, now - g.current.lt);
      g.current.lx = cur.x;
      g.current.lt = now;
      paintTrack(false);
    } else if (m === 'dismiss') {
      const dy = cur.y - g.current.sy;
      dragY.current = dy;
      g.current.vy = (cur.y - g.current.ly) / Math.max(1, now - g.current.lt);
      g.current.ly = cur.y;
      g.current.lt = now;
      paintTrack(false);
      paintChrome(false);
    }
  };

  const onUp = (e) => {
    if (!pts.current.has(e.pointerId)) return;
    pts.current.delete(e.pointerId);
    const gs = g.current;

    if (gs.mode === 'pinch') {
      if (pts.current.size < 2) {
        if (z.current.s < 1.05) setZoom(1, 0, 0, true);
        g.current = { mode: pts.current.size === 1 ? 'pan' : 'none' };
      }
      return;
    }
    if (pts.current.size > 0) return;

    if (gs.mode === 'swipe') {
      const w = W();
      const d = dragX.current;
      let t = idxRef.current;
      if ((d < -w * 0.2 || gs.v < -0.45) && t < n - 1) t++;
      else if ((d > w * 0.2 || gs.v > 0.45) && t > 0) t--;
      goTo(t);
    } else if (gs.mode === 'dismiss') {
      const dy = dragY.current;
      const fast = Math.abs(dy) > 30 && gs.vy * dy > 0 && Math.abs(gs.vy) > DISMISS_SPEED;
      if (Math.abs(dy) > DISMISS_DIST || fast) {
        dismiss(dy >= 0 ? 1 : -1);
      } else {
        dragY.current = 0;
        paintTrack(true);
        paintChrome(true);
      }
    } else if (gs.mode === 'tap') {
      const now = performance.now();
      const lt = lastTap.current;
      const dbl = now - lt.t < 300 && Math.hypot(e.clientX - lt.x, e.clientY - lt.y) < 30;
      lastTap.current = { t: dbl ? 0 : now, x: e.clientX, y: e.clientY };
      if (dbl) toggleZoom(e.clientX, e.clientY);
      else if (!gs.onImg && z.current.s === 1) onClose(); // ضغطة بره الصورة تقفل
    }
    g.current = { mode: 'none' };
  };

  // ---------- أول رسم + الأحداث العامة ----------
  useLayoutEffect(() => {
    paintTrack(false);
    const onResize = () => { setZoom(1, 0, 0, false); paintTrack(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // عجلة الماوس / pinch على التراك باد (للكمبيوتر)
  useEffect(() => {
    const el = rootRef.current;
    const onWheel = (e) => {
      e.preventDefault();
      const s0 = z.current.s;
      const s = clamp(s0 * Math.exp(-e.deltaY * (e.ctrlKey ? 0.02 : 0.0015)), 1, MAX_SCALE);
      const k = s / s0;
      const cx = W() / 2, cy = H() / 2;
      setZoom(s, e.clientX - cx - (e.clientX - cx - z.current.x) * k, e.clientY - cy - (e.clientY - cy - z.current.y) * k, false);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') goTo(idxRef.current + 1);
      else if (e.key === 'ArrowLeft') goTo(idxRef.current - 1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  // ---------- النقط ----------
  const first = n <= MAX_DOTS ? 0 : clamp(idx - Math.floor(MAX_DOTS / 2), 0, n - MAX_DOTS);
  const dots = Array.from({ length: Math.min(n, MAX_DOTS) }, (_, k) => first + k);
  const circle = 'pointer-events-auto grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25';

  return createPortal(
    <div
      ref={rootRef}
      dir="ltr"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[100] select-none overflow-hidden"
      style={{ touchAction: 'none' }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <div ref={bgRef} className="absolute inset-0 bg-black/95" />

      <div ref={trackRef} className="relative flex h-full will-change-transform">
        {list.map((s, i) => (
          <div key={i} className="relative flex h-full w-full shrink-0 items-center justify-center overflow-hidden">
            {/* بنحمّل الصورة الحالية واللي جنبها بس */}
            {Math.abs(i - idx) <= 1 && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={(el) => { imgs.current[i] = el; }}
                src={s}
                alt={i === idx ? alt : ''}
                draggable={false}
                data-pin-nopin="true"
                onContextMenu={(e) => e.preventDefault()}
                className="max-h-full max-w-full select-none object-contain will-change-transform"
              />
            )}
          </div>
        ))}
      </div>

      {/* الأزرار والنقط: بتختفي وانت بتسحب للقفل */}
      <div ref={uiRef} className="pointer-events-none absolute inset-0">
        <button type="button" aria-label="Close" onClick={onClose} className={`${circle} absolute right-3`} style={{ top: 'calc(env(safe-area-inset-top, 0px) + 12px)' }}>
          <X size={20} />
        </button>

        {n > 1 && (
          <span data-ui className="pointer-events-auto absolute left-4 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur" style={{ top: 'calc(env(safe-area-inset-top, 0px) + 20px)' }}>
            {idx + 1} / {n}
          </span>
        )}

        {n > 1 && idx > 0 && (
          <button type="button" aria-label="Previous" onClick={() => goTo(idx - 1)} className={`${circle} absolute left-4 top-1/2 hidden -translate-y-1/2 md:grid`}><ChevronLeft size={22} /></button>
        )}
        {n > 1 && idx < n - 1 && (
          <button type="button" aria-label="Next" onClick={() => goTo(idx + 1)} className={`${circle} absolute right-4 top-1/2 hidden -translate-y-1/2 md:grid`}><ChevronRight size={22} /></button>
        )}

        {n > 1 && (
          <div data-ui className="pointer-events-auto absolute left-1/2 flex -translate-x-1/2 items-center rounded-full bg-black/20 px-1" style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 4px)' }}>
            {dots.map((i, k) => {
              const edge = n > MAX_DOTS && ((k === 0 && first > 0) || (k === MAX_DOTS - 1 && first + MAX_DOTS < n));
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Photo ${i + 1} of ${n}`}
                  aria-current={i === idx}
                  onClick={() => goTo(i, Math.abs(i - idx) <= 1)}
                  className="grid h-6 w-5 place-items-center"
                >
                  <span className={`block rounded-full transition-all duration-200 ${i === idx ? 'h-1.5 w-1.5 bg-white/90' : `h-1 w-1 bg-white/40 ${edge ? 'scale-75' : ''}`}`} />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}