'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';

const W = 64, H = 78, STEP = 46, EDGE = 8, KEY = 'assistant-pos-v1';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const CSS = `
@keyframes ast-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes ast-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes ast-pulse{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes ast-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
@keyframes ast-bubble{from{opacity:0;transform:translateY(6px) scale(.96)}to{opacity:1;transform:none}}
.ast-float{animation:ast-float 3.2s ease-in-out infinite}
.ast-eye{transform-box:fill-box;transform-origin:center;animation:ast-blink 4.5s infinite}
.ast-led{animation:ast-pulse 1.6s ease-in-out infinite}
.ast-pop{animation:ast-pop .32s cubic-bezier(.23,1,.32,1) both}
.ast-bubble{animation:ast-bubble .4s cubic-bezier(.23,1,.32,1) both}
@media (prefers-reduced-motion:reduce){.ast-float,.ast-eye,.ast-led{animation:none}.ast-pop,.ast-bubble{animation-duration:.01s}}
`;

// روبوت مهندس: خوذة ذهبية + شاشة وش + جسم كحلي (ألوان اللوجو)
function Robot() {
  return (
    <svg viewBox="0 0 64 78" width={W} height={H} aria-hidden="true" className="ast-float block drop-shadow-[0_6px_10px_rgba(16,17,22,0.35)]">
      <line x1="32" y1="6" x2="32" y2="13" strokeWidth="2" className="stroke-navy" />
      <circle className="ast-led fill-gold-200" cx="32" cy="4.5" r="3" />
      <path d="M12 27C12 13 52 13 52 27Z" className="fill-gold-400" />
      <rect x="28" y="13" width="8" height="13" rx="2" className="fill-gold-200" />
      <rect x="8" y="25" width="48" height="5" rx="2.5" className="fill-gold-600" />
      <circle cx="10" cy="43" r="3" className="fill-gold-400" /><circle cx="54" cy="43" r="3" className="fill-gold-400" />
      <rect x="12" y="29" width="40" height="28" rx="11" strokeWidth="2.5" className="fill-ivory stroke-navy" />
      <rect x="17" y="34" width="30" height="18" rx="7" className="fill-navy" />
      <ellipse className="ast-eye fill-gold-200" cx="26" cy="42" rx="2.8" ry="3.6" />
      <ellipse className="ast-eye fill-gold-200" cx="38" cy="42" rx="2.8" ry="3.6" />
      <path d="M27 47.5Q32 51 37 47.5" strokeWidth="1.8" fill="none" strokeLinecap="round" className="stroke-gold-200" />
      <rect x="9" y="60" width="8" height="13" rx="4" strokeWidth="2" className="fill-ivory stroke-navy" />
      <rect x="47" y="60" width="8" height="13" rx="4" strokeWidth="2" className="fill-ivory stroke-navy" />
      <rect x="55" y="52" width="3.5" height="24" rx="1.2" strokeWidth="1" className="fill-gold-400 stroke-gold-600" />
      <rect x="18" y="59" width="28" height="17" rx="7" className="fill-navy" />
      <rect x="25" y="64" width="14" height="3" rx="1.5" className="fill-gold-400" />
      <rect x="28" y="69" width="8" height="2" rx="1" opacity=".6" className="fill-gold-200" />
    </svg>
  );
}

export default function Assistant({ cfg, wa }) {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  const [vp, setVp] = useState({ w: 0, h: 0 });
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [open, setOpen] = useState(false);
  const [greet, setGreet] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);
  const frac = useRef(null); // آخر مكان كنسبة من الشاشة (عشان يفضل مظبوط لو الشاشة اتغيرت)

  // أول مكان: من الإعدادات أو آخر مكان المستخدم حرّكه ليه
  useEffect(() => {
    const apply = () => {
      const w = window.innerWidth, h = window.innerHeight;
      setVp({ w, h });
      if (!frac.current) {
        let f = null;
        try { f = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
        if (!f || typeof f.fx !== 'number' || typeof f.fy !== 'number') {
          f = { fx: (cfg.side === 'left' ? 14 : w - W - 14) / w, fy: ((cfg.top / 100) * h - H / 2) / h };
        }
        frac.current = f;
      }
      setPos({ x: clamp(frac.current.fx * w, EDGE, w - W - EDGE), y: clamp(frac.current.fy * h, EDGE, h - H - EDGE) });
    };
    apply();
    setReady(true);
    window.addEventListener('resize', apply);
    return () => window.removeEventListener('resize', apply);
  }, [cfg.side, cfg.top]);

  // التحية: مرة واحدة في كل زيارة
  useEffect(() => {
    if (!ready) return;
    let seen = false;
    try { seen = sessionStorage.getItem('assistant-greeted') === '1'; } catch {}
    if (seen) return;
    const t1 = setTimeout(() => { setGreet(true); try { sessionStorage.setItem('assistant-greeted', '1'); } catch {} }, 1000);
    const t2 = setTimeout(() => setGreet(false), 9000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [ready]);

  // يختفي أثناء الـ scroll بتاع فيديو الـ hero (الصفحة الرئيسية بس)، ويرجع بعد ما يخلص
  useEffect(() => {
    const hero = (path === '/' || path === '/ar') && cfg.hideOnHero ? document.getElementById('top') : null;
    if (!hero) { setHidden(false); return; }
    const onScroll = () => setHidden(window.scrollY > 24 && hero.getBoundingClientRect().bottom > window.innerHeight * 1.02);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path, cfg.hideOnHero, ready]);

  useEffect(() => { if (hidden) { setOpen(false); setGreet(false); } }, [hidden]);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open]);

  // ---- السحب (ماوس ولمس) ----
  const onDown = useCallback((e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y, moved: false, last: pos };
  }, [pos]);
  const onMove = useCallback((e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 6) return;
    if (!d.moved) { d.moved = true; setDragging(true); setOpen(false); setGreet(false); }
    d.last = { x: clamp(d.ox + dx, EDGE, window.innerWidth - W - EDGE), y: clamp(d.oy + dy, EDGE, window.innerHeight - H - EDGE) };
    setPos(d.last);
  }, []);
  const onUp = useCallback(() => {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    if (!d) return;
    if (d.moved) {
      frac.current = { fx: d.last.x / window.innerWidth, fy: d.last.y / window.innerHeight };
      try { localStorage.setItem(KEY, JSON.stringify(frac.current)); } catch {}
    } else { setGreet(false); setOpen((v) => !v); }
  }, []);

  if (!cfg.enabled || !ready) return null;

  // ---- شكل القايمة حوالين الروبوت (قوس بيفتح ناحية نص الشاشة) ----
  const cx = pos.x + W / 2, cy = pos.y + H / 2;
  const dir = cx < vp.w / 2 ? 1 : -1;
  const items = (cfg.items || []).slice(0, 8);
  const hasTitle = Boolean(cfg.menuTitle);
  const total = Math.max(0, (items.length - 1) * STEP + 40);
  const top = clamp(cy - total / 2, EDGE + (hasTitle ? 34 : 0), Math.max(EDGE, vp.h - total - EDGE));
  const R = Math.max(total / 2 + 28, 120);
  const at = (i) => {
    const y = top + i * STEP;
    const dy = y + 20 - cy;
    return { y, x: cx + dir * Math.sqrt(Math.max(R * R - dy * dy, 72 * 72)) };
  };
  const anchor = (x, y) => ({ position: 'fixed', left: x, top: y, transform: dir < 0 ? 'translateX(-100%)' : 'none' });

  const pillCls = 'inline-flex h-10 items-center whitespace-nowrap rounded-full bg-ivory px-4 text-sm font-semibold text-ink shadow-lg ring-1 ring-ink/10 transition-colors hover:bg-gold-200';
  const Item = ({ item }) => {
    const href = item.href === '#whatsapp' ? wa : item.href;
    const close = () => setOpen(false);
    if (href.startsWith('/')) return <Link href={href} onClick={close} className={pillCls}>{item.label}</Link>;
    return <a href={href} onClick={close} className={pillCls} {...(/^https?:/i.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{item.label}</a>;
  };

  const bubbleMax = Math.min(240, Math.max(150, dir > 0 ? vp.w - cx - 48 : cx - 48));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {open && <div className="fixed inset-0 z-[59]" onPointerDown={() => setOpen(false)} aria-hidden="true" />}

      <div className={`transition-opacity duration-300 ${hidden ? 'pointer-events-none opacity-0' : 'opacity-100'}`} inert={hidden}>
        {open && (
          <nav aria-label={`${cfg.name} menu`} className="z-[60]">
            {hasTitle && (
              <div style={{ ...anchor(at(0).x - dir * 0, top - 34), zIndex: 60 }}>
                <span className="ast-pop inline-block rounded-full bg-button/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-buttontext">{cfg.menuTitle}</span>
              </div>
            )}
            {items.map((item, i) => {
              const p = at(i);
              return (
                <div key={`${item.label}-${i}`} style={{ ...anchor(p.x, p.y), zIndex: 60 }}>
                  <div className="ast-pop" style={{ animationDelay: `${i * 45}ms` }}><Item item={item} /></div>
                </div>
              );
            })}
          </nav>
        )}

        {greet && !open && (
          <div className="ast-bubble z-[60] rounded-2xl bg-ivory p-3 pe-8 text-ink shadow-xl ring-1 ring-ink/10"
            style={{ position: 'fixed', top: clamp(cy - 34, EDGE, vp.h - 110), maxWidth: bubbleMax, ...(dir > 0 ? { left: cx + 40 } : { right: vp.w - (cx - 40) }) }}>
            <button type="button" onClick={() => { setGreet(false); setOpen(true); }} className="block text-start">
              <p className="text-sm font-bold leading-snug">{cfg.greeting}</p>
              <p className="mt-0.5 text-xs text-ink/65">{cfg.hint}</p>
            </button>
            <button type="button" aria-label="Dismiss" onClick={() => setGreet(false)} className="absolute end-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full text-ink/50 hover:bg-ink/10"><X size={13} /></button>
          </div>
        )}

        <button
          type="button"
          aria-label={`${cfg.name}, website assistant. ${open ? 'Close' : 'Open'} menu`}
          aria-expanded={open}
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
          onClick={(e) => { if (e.detail === 0) { setGreet(false); setOpen((v) => !v); } }} // تفعيل من الكيبورد
          className="fixed left-0 top-0 z-[61] select-none rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
          style={{ width: W, height: H, transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`, touchAction: 'none', cursor: dragging ? 'grabbing' : 'grab' }}
        >
          <Robot />
        </button>
      </div>
    </>
  );
}
