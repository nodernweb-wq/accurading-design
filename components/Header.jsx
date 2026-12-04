"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Link from "next/link";
export default function Header({ site, nav, headerCta }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false); // false = شفاف فوق الـ hero
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  // شفاف طول ما الـ hero على الشاشة، وصلب بعد ما تعدّيه
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) {
      setSolid(true);
      return;
    } // الصفحات اللي مفيهاش hero
    const onScroll = () => setSolid(hero.getBoundingClientRect().bottom <= 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  const light = !solid && !open; // نص أبيض فوق الصورة
  const active = (href) =>
    href === "/" ? path === "/" : path.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        light
          ? "border-transparent bg-transparent"
          : "border-line/70 bg-ivory/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-[72px] md:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${site.name} home`}
        >
          <span className="relative block h-9 w-36 sm:h-10 sm:w-44">
            <Image
              src={site.logo}
              alt={site.name}
              fill
              sizes="(max-width: 640px) 144px, 176px"
              priority
              className="object-contain object-left"
            />
          </span>
        </Link>
        {/* <span className="leading-none">
            <span className={`block font-display text-xl font-bold tracking-tight transition-colors duration-300 ${light ? 'text-ivory' : ''}`}>
              {site.name}
            </span>
            <span className={`mt-0.5 hidden text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 sm:block ${light ? 'text-ivory/70' : 'text-ink/55'}`}>
              {site.tagline}
            </span>
          </span> */}

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav
            .filter((n) => n.href !== headerCta.href)
            .map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={`text-sm font-semibold transition-colors duration-150 ${
                  active(n.href)
                    ? light
                      ? "text-gold-400"
                      : "text-gold-700"
                    : light
                      ? "text-ivory/85 hover:text-gold-400"
                      : "text-ink/75 hover:text-gold-700"
                }`}
              >
                {n.label}
              </Link>
            ))}
        </nav>

        <Link
          href={headerCta.href}
          className={`press hidden rounded-full px-6 py-2.5 text-sm font-bold lg:inline-block ${
            light
              ? "bg-ivory text-ink hover:bg-gold-400"
              : "bg-ink text-ivory hover:bg-navy"
          }`}
        >
          {headerCta.label}
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`press grid h-11 w-11 place-items-center rounded-full border lg:hidden ${
            light
              ? "border-ivory/40 bg-transparent text-ivory"
              : "border-line bg-white text-ink"
          }`}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        data-open={open}
        aria-hidden={!open}
        className="menu absolute inset-x-0 top-full border-b border-line bg-ivory px-5 pb-5 pt-2 shadow-xl lg:hidden"
      >
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            tabIndex={open ? 0 : -1}
            aria-current={active(n.href) ? "page" : undefined}
            className={`block border-b border-line/60 py-3.5 text-base font-semibold ${active(n.href) ? "text-gold-700" : ""}`}
          >
            {n.label}
          </Link>
        ))}
        <Link
          href={headerCta.href}
          tabIndex={open ? 0 : -1}
          className="press mt-4 block rounded-full bg-ink px-6 py-3.5 text-center text-sm font-bold text-ivory"
        >
          {headerCta.label}
        </Link>
      </nav>
    </header>
  );
}
