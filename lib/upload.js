'use client';
import { MEDIA } from '@/lib/mediaConfig';

const toBlob = (canvas, type, q) => new Promise((res) => canvas.toBlob(res, type, q));

// Upload the original file as is: no resize, no re-encoding
export async function compressImage(file) {
  if (!MEDIA.imageTypes.includes(file.type)) throw new Error('Use JPG, PNG or WebP.');
  if (file.size > MEDIA.imageMaxMB * 1048576) throw new Error('Image is bigger than ' + MEDIA.imageMaxMB + 'MB.');
  return file;
}

// poster تلقائي: بنسحب فريم من الفيديو على جهازك
export function captureVideoFrame(file, maxW = 1920) {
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
      const b = (await toBlob(c, 'image/webp', 0.92)) || (await toBlob(c, 'image/jpeg', 0.92));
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
// بنقرا الأبعاد الحقيقية للصورة أو الفيديو من المتصفح قبل الرفع
export function readMediaSize(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const done = (w, h) => { URL.revokeObjectURL(url); resolve(w && h ? { w, h } : null); };
    if (file.type.startsWith('video/')) {
      const v = document.createElement('video');
      v.preload = 'metadata';
      v.onloadedmetadata = () => done(v.videoWidth, v.videoHeight);
      v.onerror = () => done(0, 0);
      v.src = url;
    } else {
      const im = new Image();
      im.onload = () => done(im.naturalWidth, im.naturalHeight);
      im.onerror = () => done(0, 0);
      im.src = url;
    }
  });
}
