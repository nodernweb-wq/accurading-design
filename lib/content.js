import "server-only";
import { unstable_cache } from "next/cache";
import * as d from "@/lib/data";
import { adminDb, firebaseConfigured } from "@/lib/firebase-admin";
import { DEFAULT_ASSISTANT } from "@/lib/assistantDefaults";
import { UI_EN, createArabicFrom } from "@/lib/arabicBase";
import { lp } from "@/lib/i18n";
import { DEFAULT_FAB } from "@/lib/fab";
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

// القيم الافتراضية (الإنجليزي) = lib/data.js
export function defaults() {
  return structuredClone({
    site: d.site,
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
    pageHeroes: PAGE_HEROES,
    assistant: DEFAULT_ASSISTANT,
    fab: DEFAULT_FAB,
    ui: UI_EN,
    i18n: { arabicEnabled: false },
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

function normalize(c) {
  const s = c.site ?? {};
  if (!Array.isArray(s.social))
    s.social = Object.entries(s.socials ?? {})
      .filter(([, url]) => url)
      .map(([platform, url]) => ({ platform, url }));
  const cta = c.home?.cta;
  if (cta) {
    if (cta.watermark === undefined) cta.watermark = "/images/watermark.jpg";
    if (cta.watermarkOpacity === undefined) cta.watermarkOpacity = 9;
  }
  c.ui = { ...UI_EN, ...(c.ui ?? {}) };
  return c;
}

// بيانات مشتركة بين اللغتين: بتتاخد من الإنجليزي
const SHARED_SITE = [
  "url",
  "email",
  "phone",
  "wa",
  "social",
  "socials",
  "logo",
];
const HERO_SHARED = ['mode', 'video', 'videoMobile', 'poster', 'posterMobile', 'image', 'imageMobile'];
function overlayShared(ar, en) {
  ar.theme = en.theme;
  ar.i18n = en.i18n;
  ar.site = { ...(ar.site ?? {}) };
  for (const k of SHARED_SITE)
    if (en.site?.[k] !== undefined) ar.site[k] = en.site[k];
  // خلفية الـ hero (النوع والفيديو والصورة) مشتركة بين اللغتين
    // خلفية الـ hero (النوع والفيديو والصورة، للموبايل والشاشات الكبيرة) مشتركة بين اللغتين
  const hero = { ...(ar.home?.hero ?? {}) };
  for (const k of HERO_SHARED) hero[k] = en.home?.hero?.[k];
  ar.home = { ...(ar.home ?? {}), hero };
  return ar;
}

// العربي: كل لينك داخلي بيبدأ بـ /ar
function localize(node, lang) {
  if (lang !== "ar") return node;
  const walk = (v, key) => {
    if (typeof v === "string")
      return (key === "href" || key === "path") &&
        v.startsWith("/") &&
        !v.startsWith("//")
        ? lp("ar", v)
        : v;
    if (Array.isArray(v)) return v.map((x) => walk(x, key));
    if (v && typeof v === "object")
      return Object.fromEntries(
        Object.entries(v).map(([k, x]) => [k, walk(x, k)]),
      );
    return v;
  };
  return walk(node);
}

async function readDoc(id) {
  const snap = await adminDb().doc(`content/${id}`).get();
  return snap.exists ? snap.data() : null;
}
async function readEn() {
  if (!firebaseConfigured()) return normalize(defaults());
  const data = await readDoc("site");
  return normalize(data ? merge(defaults(), data) : defaults());
}
async function readAr(en) {
  let ar = createArabicFrom(en);
  if (firebaseConfigured()) {
    const data = await readDoc("site_ar");
    if (data) ar = merge(ar, data);
  }
  return normalize(overlayShared(ar, en));
}

async function read(lang = "en") {
  const en = await readEn(); // لو فشل بيرمي error (الكاش مش بيخزن فشل)
  return lang === "ar" ? localize(await readAr(en), "ar") : en;
}

const cached = unstable_cache(read, ["site-content"], {
  tags: ["content"],
  revalidate: 3600,
});

// لو Firebase فيه مشكلة: الموقع يفضل شغال بالمحتوى الافتراضي، والخطأ يتسجل في Vercel Logs
export async function getContent(lang = "en") {
  try {
    return await cached(lang === "ar" ? "ar" : "en");
  } catch (e) {
    console.error("[content] Firestore read failed:", e?.message || e);
    const en = normalize(defaults());
    return lang === "ar"
      ? localize(normalize(overlayShared(createArabicFrom(en), en)), "ar")
      : en;
  }
}

// للداشبورد (بدون كاش): الشجرتين، والعربي null لو لسه ما اتعملش
export async function getEditorContent() {
  const en = await readEn();
  let ar = null;
  if (firebaseConfigured()) {
    const data = await readDoc("site_ar");
    if (data) {
      ar = normalize(merge(createArabicFrom(en), data));
      delete ar.theme;
      delete ar.i18n;
    }
  }
  return { en, ar };
}
export const getContentFresh = readEn;
