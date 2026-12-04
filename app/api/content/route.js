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
    let base = slugify(it[field]) || slugify(it[titleField]) || 'item';
    let s = base, n = 2;
    while (seen.has(s)) s = `${base}-${n++}`;
    it[field] = s;
    seen.add(s);
  }
}

export async function PUT(req) {
  const { error } = await guardApi(req, { limit: 20 });
  if (error) return error;

  const raw = await req.text();
  if (raw.length > 900_000) return NextResponse.json({ ok: false, error: 'Content is too large' }, { status: 413 });
  let body;
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 }); }

  const c = body?.content;
  if (c && typeof c === 'object') { fixSlugs(c.projects, 'slug', 'title'); fixSlugs(c.posts, 'slug', 'title'); fixSlugs(c.services, 'id', 'title'); }

  // whitelist: zod بيشيل أي حقل مش في الـ schema ويرفض أي لينك/ملف مش آمن
  const parsed = contentSchema.safeParse(c);
  if (!parsed.success) {
    const issues = parsed.error.issues.slice(0, 15).map((i) => ({ path: i.path.join('.'), message: i.message }));
    return NextResponse.json({ ok: false, error: 'Validation failed', issues }, { status: 400 });
  }
  const next = JSON.parse(JSON.stringify(parsed.data)); // Firestore مبيقبلش undefined

  try {
    const ref = adminDb().doc('content/site');
    const prev = (await ref.get()).data() ?? {};

    // الملفات الجديدة بس بتتفحص (الحجم + نوع المحتوى الحقيقي)
    if (r2Configured()) {
      const before = assetsIn(prev);
      const fresh = [...assetsIn(next).values()].filter((a) => !before.has(a.key));
      if (fresh.length > 80) return NextResponse.json({ ok: false, error: 'Too many new files in one save. Save in smaller steps.' }, { status: 400 });
      const problems = await verifyAssets(fresh);
      if (problems.length) return NextResponse.json({ ok: false, error: 'Validation failed', issues: problems.slice(0, 10).map((m) => ({ path: 'media', message: m })) }, { status: 400 });
    }

    await ref.set(next);
    revalidateTag('content');
    revalidatePath('/', 'layout');

    // امسح من R2 أي ملف اتشال من المحتوى. best-effort.
    let removed = 0;
    try {
      if (r2Configured()) {
        const used = assetsIn(next);
        const orphans = [...assetsIn(prev).keys()].filter((k) => !used.has(k));
        if (orphans.length) removed = await deleteAssets(orphans);
      }
    } catch { console.error('orphan cleanup failed'); }

    return NextResponse.json({ ok: true, removed });
  } catch {
    console.error('content save failed');
    return NextResponse.json({ ok: false, error: 'Save failed' }, { status: 500 });
  }
}
