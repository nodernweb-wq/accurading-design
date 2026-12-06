import 'server-only';
import { unstable_cache } from 'next/cache';
import * as d from '@/lib/data';
import { adminDb, firebaseConfigured } from '@/lib/firebase-admin';
import { DEFAULT_ASSISTANT } from '@/lib/assistantDefaults';

// نصوص كانت مكتوبة جوه الصفحات، بقت قابلة للتعديل من الداشبورد
const PAGE_HEROES = {
  services: { eyebrow: 'Services', title: 'Design, build and manage, under one roof', text: 'Pick one service or let us run the whole project. Either way you get one accountable team.' },
  portfolio: { eyebrow: 'Projects', title: 'Homes we designed and delivered', text: 'A selection of apartments, duplexes and villas, from first concept to final handover.' },
  pricing: { eyebrow: 'Pricing', title: 'Clear levels, clear prices' },
  blog: { eyebrow: 'Journal', title: 'Guides before you finish', text: 'Practical advice on finishing, materials, budgets and design.' },
};

// القيم الافتراضية = lib/data.js (بتتستخدم لو Firestore لسه فاضي أو مش متظبط)
export function defaults() {
  return structuredClone({
    site: d.site, nav: d.nav, headerCta: d.headerCta, pages: d.pages, home: d.home, services: d.services, projects: d.projects,
    testimonials: d.testimonials, process: d.process, pricing: d.pricing, faqs: d.faqs, posts: d.posts, about: d.about,
    contact: d.contact, footer: d.footer, pageHeroes: d.pageHeroes ?? PAGE_HEROES, assistant: DEFAULT_ASSISTANT,
  });
}

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const merge = (def, val) => {
  if (Array.isArray(def)) return Array.isArray(val) ? val : def;
  if (isObj(def)) {
    const out = { ...def };
    if (isObj(val)) for (const k of Object.keys(val)) out[k] = k in def ? merge(def[k], val[k]) : val[k];
    return out;
  }
  return val ?? def;
};

// قيم جديدة لمحتوى قديم: قايمة السوشيال من site.socials، والعلامة المائية الافتراضية
function normalize(c) {
  const s = c.site ?? {};
  if (!Array.isArray(s.social)) {
    s.social = Object.entries(s.socials ?? {}).filter(([, url]) => url).map(([platform, url]) => ({ platform, url }));
  }
  const cta = c.home?.cta;
  if (cta) {
    if (cta.watermark === undefined) cta.watermark = '/images/watermark.jpg';
    if (cta.watermarkOpacity === undefined) cta.watermarkOpacity = 9;
  }
  return c;
}

async function read() {
  if (!firebaseConfigured()) return normalize(defaults()); // قبل ما تظبط Firebase
  const snap = await adminDb().doc('content/site').get(); // لو فشل بيرمي error (الكاش مش بيخزن فشل)
  return normalize(snap.exists ? merge(defaults(), snap.data()) : defaults());
}

const cached = unstable_cache(read, ['site-content'], { tags: ['content'], revalidate: 3600 });

// لو Firebase فيه مشكلة: الموقع يفضل شغال بالمحتوى الافتراضي، والخطأ يتسجل في Vercel Logs
export async function getContent() {
  try {
    return await cached();
  } catch (e) {
    console.error('[content] Firestore read failed:', e?.message || e);
    return normalize(defaults());
  }
}

export const getContentFresh = read; // للداشبورد (بدون كاش)
