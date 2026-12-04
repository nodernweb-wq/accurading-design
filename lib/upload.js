'use client';
import { MEDIA } from '@/lib/mediaConfig';

const toBlob = (canvas, type, q) => new Promise((res) => canvas.toBlob(res, type, q));

// ضغط الصورة على جهازك قبل الرفع: أقصى عرض + WebP (بيشيل أي محتوى مخفي في الملف كمان)
export async function compressImage(file, { maxW = 1600, alpha = false, format = 'webp' } = {}) {
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch { throw new Error('Could not read this image. Use JPG, PNG or WebP.'); }
  const scale = Math.min(1, maxW / bmp.width);
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  canvas.getContext('2d').drawImage(bmp, 0, 0, w, h);
  bmp.close?.();
  let blob = null;
  if (format === 'webp') {
    blob = await toBlob(canvas, 'image/webp', 0.82);
    if (blob?.type !== 'image/webp') blob = null;
  }
  if (!blob) blob = await toBlob(canvas, format === 'png' || (format === 'webp' && alpha) ? 'image/png' : 'image/jpeg', 0.85);
  if (!blob) throw new Error('Image processing failed.');
  if (blob.size > MEDIA.imageMaxMB * 1048576) throw new Error(`Image is still bigger than ${MEDIA.imageMaxMB}MB after compression.`);
  return blob;
}

// poster تلقائي: بنسحب فريم من الفيديو على جهازك
export function captureVideoFrame(file, maxW = 720) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
    const finish = (fn, arg) => { URL.revokeObjectURL(url); fn(arg); };
    const timer = setTimeout(() => finish(reject, new Error('timeout')), 15000);
    v.onerror = () => { clearTimeout(timer); finish(reject, new Error('unreadable')); };
    v.onloadedmetadata = () => { v.currentTime = Math.min(1, (v.duration || 2) * 0.1); };
    v.onseeked = async () => {
      clearTimeout(timer);
      const w = Math.min(maxW, v.videoWidth || maxW);
      const h = Math.round((v.videoHeight || w) * (w / (v.videoWidth || w)));
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(v, 0, 0, w, h);
      const b = (await toBlob(c, 'image/webp', 0.8)) || (await toBlob(c, 'image/jpeg', 0.85));
      b ? finish(resolve, b) : finish(reject, new Error('frame'));
    };
  });
}

const guessType = (blob) => {
  if (blob.type) return blob.type;
  const ext = (blob.name || '').split('.').pop()?.toLowerCase();
  return { mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime' }[ext] || '';
};

// رفع مباشر لـ Cloudflare R2 برابط مؤقت من السيرفر (الملف مبيعديش على Vercel)
export async function uploadAsset(blob, resourceType, csrf, onProgress) {
  const contentType = guessType(blob);
  const sign = await fetch('/api/media/sign', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-csrf-token': csrf }, body: JSON.stringify({ kind: resourceType, contentType }),
  });
  if (!sign.ok) throw new Error(sign.status === 401 || sign.status === 403 ? 'Session expired. Reload the page and sign in again.' : 'Could not start the upload (file type not allowed?).');
  const { uploadUrl, publicUrl } = await sign.json();

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', uploadUrl);
    xhr.setRequestHeader('Content-Type', contentType);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(Math.round((e.loaded / e.total) * 100));
    xhr.onerror = () => reject(new Error('Upload failed. Check the R2 CORS settings for this website.'));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve(publicUrl) : reject(new Error('Upload was rejected by storage.')));
    xhr.send(blob);
  });
}
