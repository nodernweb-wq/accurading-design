import { NextResponse } from 'next/server';
import { guardApi } from '@/lib/security';
import { signUpload, r2Configured } from '@/lib/r2';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// بيرجّع رابط رفع مؤقت (دقيقتين) لنوع مسموح بس، والاسم بيتحدد من السيرفر
export async function POST(req) {
  const { error } = await guardApi(req, { limit: 120 });
  if (error) return error;
  if (!r2Configured()) return NextResponse.json({ ok: false, error: 'Storage is not configured' }, { status: 503 });
  const { kind, contentType } = await req.json().catch(() => ({}));
  const signed = await signUpload(kind, contentType);
  if (!signed) return NextResponse.json({ ok: false, error: 'File type not allowed' }, { status: 400 });
  return NextResponse.json({ ok: true, ...signed });
}
