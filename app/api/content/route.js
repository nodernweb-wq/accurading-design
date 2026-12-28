import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { adminDb } from '@/lib/firebase-admin';
import { guardApi } from '@/lib/security';
import { contentSchema } from '@/lib/schema';
import { assetsIn, deleteAssets, verifyAssets, r2Configured } from '@/lib/r2';
import { slugify } from '@/lib/links';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// slug فاضي = بيتولّد من العنوان، وبيتأكد إنه فريد
function fixSlugs(list, field, titleField) {
  if (!Array.isArray(list)) return;
  const seen = new Set();
  for (const it of list) {
    const base = slugify(it[field]) || slugify(it[titleField]) || 'item';
    let s = base, n = 2;
    while (seen.has(s)) s = `${base}-${n++}`;
    it[field] = s;
    seen.add(s);
  }
}
const prep = (c) => { if (c && typeof c === 'object') { fixSlugs(c.projects, 'slug', 'title'); fixSlugs(c.posts, 'slug', 'title'); fixSlugs(c.services, 'id', 'title'); } };
const mergeMaps = (...maps) => { const m = new Map(); for (const x of maps) for (const [k, v] of x) m.set(k, v); return m; };

export async function PUT(req) {
  const { error } = await guardApi(req, { limit: 20 });
  if (error) return error;

  const raw = await req.text();
  if (raw.length > 1_800_000) return NextResponse.json({ ok: false, error: 'Content is too large' }, { status: 413 });
  let body;
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 }); }

  const en = body?.content;
  const ar = body?.contentAr && typeof body.contentAr === 'object' ? body.contentAr : null;
  prep(en); prep(ar);
  if (ar) { delete ar.theme; delete ar.i18n; } // الألوان والخطوط وإعدادات اللغة من الإنجليزي بس
      if (ar?.home?.hero) { for (const k of ['mode', 'video', 'videoMobile', 'poster', 'posterMobile', 'image', 'imageMobile']) delete ar.home.hero[k]; }

  // whitelist: zod بيشيل أي حقل مش في الـ schema ويرفض أي لينك/ملف مش آمن
  const issues = [];
  const pe = contentSchema.safeParse(en);
  if (!pe.success) issues.push(...pe.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })));
  const pa = ar ? contentSchema.safeParse(ar) : null;
  if (pa && !pa.success) issues.push(...pa.error.issues.map((i) => ({ path: `ar.${i.path.join('.')}`, message: i.message })));
  if (issues.length) return NextResponse.json({ ok: false, error: 'Validation failed', issues: issues.slice(0, 15) }, { status: 400 });

  const nextEn = JSON.parse(JSON.stringify(pe.data)); // Firestore مبيقبلش undefined
  const nextAr = pa ? JSON.parse(JSON.stringify(pa.data)) : null;
  if (JSON.stringify(nextEn).length > 900_000 || (nextAr && JSON.stringify(nextAr).length > 900_000)) {
    return NextResponse.json({ ok: false, error: 'Content is too large' }, { status: 413 });
  }

  try {
    const db = adminDb();
    const prevEn = (await db.doc('content/site').get()).data() ?? {};
    const prevAr = (await db.doc('content/site_ar').get()).data() ?? {};

    // الملفات الجديدة بس بتتفحص (الحجم + نوع المحتوى الحقيقي)
    if (r2Configured()) {
      const before = mergeMaps(assetsIn(prevEn), assetsIn(prevAr));
      const fresh = [...mergeMaps(assetsIn(nextEn), nextAr ? assetsIn(nextAr) : new Map()).values()].filter((a) => !before.has(a.key));
      if (fresh.length > 80) return NextResponse.json({ ok: false, error: 'Too many new files in one save. Save in smaller steps.' }, { status: 400 });
      const problems = await verifyAssets(fresh);
      if (problems.length) return NextResponse.json({ ok: false, error: 'Validation failed', issues: problems.slice(0, 10).map((m) => ({ path: 'media', message: m })) }, { status: 400 });
    }

    await db.doc('content/site').set(nextEn);
    if (nextAr) await db.doc('content/site_ar').set(nextAr);
    revalidateTag('content');
    revalidatePath('/', 'layout');

    // امسح من R2 أي ملف اتشال من المحتوى (من اللغتين). best-effort.
    let removed = 0;
    try {
      if (r2Configured()) {
        const used = mergeMaps(assetsIn(nextEn), assetsIn(nextAr ?? prevAr));
        const orphans = [...mergeMaps(assetsIn(prevEn), assetsIn(prevAr)).keys()].filter((k) => !used.has(k));
        if (orphans.length) removed = await deleteAssets(orphans);
      }
    } catch { console.error('orphan cleanup failed'); }

    return NextResponse.json({ ok: true, removed });
  } catch {
    console.error('content save failed');
    return NextResponse.json({ ok: false, error: 'Save failed' }, { status: 500 });
  }
}
