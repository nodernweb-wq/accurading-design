'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function TestimonialsCarousel({ items }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [scrollable, setScrollable] = useState(true);

  // بنحسب أنهي كارت عند بداية الشريط (شغال في العربي كمان)
  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = [...el.children];
    const rtl = getComputedStyle(el).direction === 'rtl';
    const box = el.getBoundingClientRect();
    let best = 0;
    let bestD = Infinity;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const d = Math.abs(rtl ? r.right - box.right : r.left - box.left);
      if (d < bestD) { bestD = d; best = i; }
    });
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft);
    const end = pos >= max - 4;
    setScrollable(max > 4);
    setAtStart(pos < 4);
    setAtEnd(end);
    setActive(end ? cards.length - 1 : best);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
    measure();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [measure, items.length]);

  const goTo = (i) => {
    const card = trackRef.current?.children[Math.max(0, Math.min(items.length - 1, i))];
    card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  };

  const arrow = 'press grid h-11 w-11 place-items-center rounded-full border border-line bg-card transition hover:bg-sand disabled:pointer-events-none disabled:opacity-35';

  return (
    <div className="mt-10">
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Testimonials"
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((t, i) => (
          <figure
            key={i}
            aria-label={`${i + 1} / ${items.length}`}
            className="flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-3xl border border-line bg-card p-6 sm:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)]"
          >
            <div>
              <Quote size={28} className="text-gold-400" fill="currentColor" aria-hidden="true" />
              <blockquote className="mt-4 text-[15px] leading-relaxed">{t.text}</blockquote>
            </div>
            <figcaption className="mt-6">
              <p className="text-sm font-bold">{t.name}</p>
              <p className="text-xs text-ink/60">{t.project}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {scrollable && items.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous" disabled={atStart} onClick={() => goTo(active - 1)} className={arrow}>
            <ChevronLeft size={20} className="rtl:-scale-x-100" />
          </button>
          <div className="flex items-center">
            {items.map((_, i) => (
              <button key={i} type="button" aria-label={`${i + 1} / ${items.length}`} aria-current={i === active} onClick={() => goTo(i)} className="grid h-8 w-5 place-items-center">
                <span className={`block h-2 rounded-full transition-all duration-200 ${i === active ? 'w-5 bg-gold-700' : 'w-2 bg-ink/25'}`} />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next" disabled={atEnd} onClick={() => goTo(active + 1)} className={arrow}>
            <ChevronRight size={20} className="rtl:-scale-x-100" />
          </button>
        </div>
      )}
    </div>
  );
}