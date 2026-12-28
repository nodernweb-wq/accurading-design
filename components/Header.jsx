"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import LangSwitch from "./LangSwitch";

export default function Header({ site, nav, headerCta, lang = "en", arabicEnabled = false, langLabel = "العربية" }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false); // false = شفاف فوق الـ hero
  const path = usePathname();
  const home = lang === "ar" ? "/ar" : "/";

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  // شفاف طول ما الـ hero على الشاشة، وصلب بعد ما تعدّيه
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero || hero.dataset.hero === "media") {
      setSolid(true);
      return;
    } // الصفحات اللي مفيهاش hero
    const onScroll = () => setSolid(hero.getBoundingClientRect().bottom <= 84);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  const light = !solid && !open; // نص فاتح فوق الصورة
  const active = (href) =>
    href === "/" || href === "/ar" ? path === href : path.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        light
          ? "border-transparent bg-transparent"
          : "border-line/70 bg-header/85 backdrop-blur-md"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-4 md:h-[84px] md:gap-4 md:px-6">
        <Link href={home} className="flex min-w-0 shrink items-center" aria-label={`${site.name} home`}>
          <span className="relative block h-[62px] w-[230px] max-w-full sm:h-[64px] sm:w-[260px] md:h-[78px] md:w-[320px]">
            <Image
              src={site.logo}
              alt={site.name}
              fill
              sizes="(max-width: 640px) 230px, 320px"
              priority
              className="object-contain object-left rtl:object-right"
            />
          </span>
        </Link>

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
                      ? "text-herotext/85 hover:text-gold-400"
                      : "text-headertext/75 hover:text-gold-700"
                }`}
              >
                {n.label}
              </Link>
            ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LangSwitch
            lang={lang}
            enabled={arabicEnabled}
            label={langLabel}
            className={`press rounded-full border px-4 py-2 text-sm font-semibold ${
              light
                ? "border-herotext/40 text-herotext hover:bg-herotext/10"
                : "border-line text-headertext hover:bg-sand"
            }`}
          />
          <Link
            href={headerCta.href}
            className={`press rounded-full px-6 py-2.5 text-sm font-bold ${
              light
                ? "bg-herotext text-heroover hover:bg-gold-400"
                : "bg-button text-buttontext hover:bg-button/85"
            }`}
          >
            {headerCta.label}
          </Link>
        </div>

        {/* موبايل: زرار اللغة جنب أيقونة المنيو */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LangSwitch
            lang={lang}
            enabled={arabicEnabled}
            label={langLabel}
            className={`press grid h-11 place-items-center rounded-full border px-4 text-sm font-semibold ${
              light
                ? "border-herotext/40 text-herotext hover:bg-herotext/10"
                : "border-line text-headertext hover:bg-sand"
            }`}
          />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`press grid h-11 w-11 place-items-center rounded-full border ${
              light
                ? "border-herotext/40 bg-transparent text-herotext"
                : "border-line bg-card text-headertext"
            }`}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        data-open={open}
        aria-hidden={!open}
        className="menu absolute inset-x-0 top-full border-b border-line bg-header px-5 pb-5 pt-2 text-headertext shadow-xl lg:hidden"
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
          className="press mt-4 block rounded-full bg-button px-6 py-3.5 text-center text-sm font-bold text-buttontext"
        >
          {headerCta.label}
        </Link>
      </nav>
    </header>
  );
}