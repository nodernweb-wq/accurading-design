import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase-admin';
import { guardApi } from '@/lib/security';
import { assetsIn, deleteAssets, listUploads, r2Configured } from '@/lib/r2';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const GRACE_MS = 60 * 60 * 1000; // مبنمسحش ملف عمره أقل من ساعة

export async function POST(req) {
  const { error } = await guardApi(req, { limit: 10 });
  if (error) return error;
  if (!r2Configured()) return NextResponse.json({ ok: false, error: 'Storage is not configured' }, { status: 503 });
  const { dryRun = true } = await req.json().catch(() => ({}));
  try {
    const saved = (await adminDb().doc('content/site').get()).data() ?? {};
    const used = assetsIn(saved);
    const all = await listUploads();
    const unused = all.filter((a) => !used.has(a.key) && Date.now() - a.modified > GRACE_MS);
    const sum = (l) => l.reduce((n, a) => n + a.bytes, 0);
    const res = { ok: true, total: all.length, totalBytes: sum(all), unused: unused.length, unusedBytes: sum(unused), deleted: 0 };
    if (dryRun === false && unused.length) res.deleted = await deleteAssets(unused.map((a) => a.key));
    return NextResponse.json(res);
  } catch { return NextResponse.json({ ok: false, error: 'Cleanup failed' }, { status: 500 }); }
}
