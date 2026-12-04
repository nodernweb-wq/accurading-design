import "server-only";
import { unstable_cache } from "next/cache";
import * as d from "@/lib/data";
import { adminDb, firebaseConfigured } from "@/lib/firebase-admin";

// نصوص كانت مكتوبة جوه الصفحات، بقت قابلة للتعديل من الداشبورد
const PAGE_HEROES = {
  services: {
    eyebrow: "Services",
    title: "Design, build and manage, under one roof",
    text: "Pick one service or let us run the whole project. Either way you get one accountable team.",
  },
  portfolio: {
    eyebrow: "Projects",
    title: "Homes we designed and delivered",
    text: "A selection of apartments, duplexes and villas, from first concept to final handover.",
  },
  pricing: { eyebrow: "Pricing", title: "Clear levels, clear prices" },
  blog: {
    eyebrow: "Journal",
    title: "Guides before you finish",
    text: "Practical advice on finishing, materials, budgets and design.",
  },
};

export function defaults() {
  return structuredClone({
    site: d.site,
    theme: d.theme ?? { headingFont: 'cormorant', bodyFont: 'manrope', customHeadingFont: '', customBodyFont: '' },
    nav: d.nav,
    headerCta: d.headerCta,
    pages: d.pages,
    home: d.home,
    services: d.services,
    projects: d.projects,
    testimonials: d.testimonials,
    process: d.process,
    pricing: d.pricing,
    faqs: d.faqs,
    posts: d.posts,
    about: d.about,
    contact: d.contact,
    footer: d.footer,
    pageHeroes: d.pageHeroes ?? PAGE_HEROES,
  });
}

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
const merge = (def, val) => {
  if (Array.isArray(def)) return Array.isArray(val) ? val : def;
  if (isObj(def)) {
    const out = { ...def };
    if (isObj(val))
      for (const k of Object.keys(val))
        out[k] = k in def ? merge(def[k], val[k]) : val[k];
    return out;
  }
  return val ?? def;
};

async function read() {
  if (!firebaseConfigured()) return defaults(); // قبل ما تظبط Firebase
  const snap = await adminDb().doc("content/site").get(); // لو فشل بيرمي error (الكاش مش بيخزن فشل)
  return snap.exists ? merge(defaults(), snap.data()) : defaults();
}
export const getContentFresh = read; // للداشبورد (بدون كاش)
export const getContent = unstable_cache(read, ["site-content"], {
  tags: ["content"],
  revalidate: 3600,
});
