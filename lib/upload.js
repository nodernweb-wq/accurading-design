"use client";
import { MEDIA } from "@/lib/mediaConfig";

const toBlob = (canvas, type, q) =>
  new Promise((res) => canvas.toBlob(res, type, q));

// Upload the original file as is: no resize, no re-encoding
const MAX_SIDE = 2400; // أطول ضلع بعد الضغط
const KEEP_UNDER = 600 * 1024; // الصورة الأصغر من كده والمقاس مناسب بنسيبها زي ما هي

// بيصغّر الصورة وهي بتترفع (WebP بجودة عالية)، فبتتحمّل من R2 خفيفة من غير أي تحسين من Vercel
export async function compressImage(file, { format = "webp" } = {}) {
  if (!MEDIA.imageTypes.includes(file.type))
    throw new Error("Use JPG, PNG or WebP.");
  if (file.size > MEDIA.imageMaxMB * 1048576)
    throw new Error("Image is bigger than " + MEDIA.imageMaxMB + "MB.");
  if (format !== "webp") return file; // اللوجو والأيقونات وصورة المشاركة بتفضل زي ما هي
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size <= KEEP_UNDER) {
      bmp.close?.();
      return file;
    }
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    c.getContext("2d").drawImage(bmp, 0, 0, w, h);
    bmp.close?.();
    const out = await toBlob(c, "image/webp", 0.88);
    return out && out.type === "image/webp" && out.size < file.size
      ? out
      : file;
  } catch {
    return file;
  }
}
// poster تلقائي: بنسحب فريم من الفيديو على جهازك
export function captureVideoFrame(file, maxW = 1920) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.src = url;
    const finish = (fn, arg) => {
      URL.revokeObjectURL(url);
      fn(arg);
    };
    const timer = setTimeout(() => finish(reject, new Error("timeout")), 15000);
    v.onerror = () => {
      clearTimeout(timer);
      finish(reject, new Error("unreadable"));
    };
    v.onloadedmetadata = () => {
      v.currentTime = Math.min(1, (v.duration || 2) * 0.1);
    };
    v.onseeked = async () => {
      clearTimeout(timer);
      const w = Math.min(maxW, v.videoWidth || maxW);
      const h = Math.round((v.videoHeight || w) * (w / (v.videoWidth || w)));
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      c.getContext("2d").drawImage(v, 0, 0, w, h);
      const b =
        (await toBlob(c, "image/webp", 0.92)) ||
        (await toBlob(c, "image/jpeg", 0.92));
      b ? finish(resolve, b) : finish(reject, new Error("frame"));
    };
  });
}

const guessType = (blob) => {
  if (blob.type) return blob.type;
  const ext = (blob.name || "").split(".").pop()?.toLowerCase();
  return (
    { mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime" }[ext] || ""
  );
};

// رفع مباشر لـ Cloudflare R2 برابط مؤقت من السيرفر (الملف مبيعديش على Vercel)
export async function uploadAsset(blob, resourceType, csrf, onProgress) {
  const contentType = guessType(blob);
  const sign = await fetch("/api/media/sign", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-csrf-token": csrf },
    body: JSON.stringify({ kind: resourceType, contentType }),
  });
  if (!sign.ok)
    throw new Error(
      sign.status === 401 || sign.status === 403
        ? "Session expired. Reload the page and sign in again."
        : "Could not start the upload (file type not allowed?).",
    );
  const { uploadUrl, publicUrl } = await sign.json();

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", uploadUrl);
    xhr.setRequestHeader("Content-Type", contentType);
    xhr.upload.onprogress = (e) =>
      e.lengthComputable &&
      onProgress?.(Math.round((e.loaded / e.total) * 100));
    xhr.onerror = () =>
      reject(
        new Error(
          "Upload failed. Check the R2 CORS settings for this website.",
        ),
      );
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve(publicUrl)
        : reject(new Error("Upload was rejected by storage."));
    xhr.send(blob);
  });
}
// بنقرا الأبعاد الحقيقية للصورة أو الفيديو من المتصفح قبل الرفع
export function readMediaSize(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const done = (w, h) => {
      URL.revokeObjectURL(url);
      resolve(w && h ? { w, h } : null);
    };
    if (file.type.startsWith("video/")) {
      const v = document.createElement("video");
      v.preload = "metadata";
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
// بيحوّل أي لوجو (على خلفية بيضا أو سودا أو أي لون سادة، أو شفاف) لـ PNG أبيض بخلفية شفافة وحواف ناعمة
export async function toWatermark(file, maxW = 1600) {
  if (!MEDIA.imageTypes.includes(file.type))
    throw new Error("Use JPG, PNG or WebP.");
  if (file.size > MEDIA.imageMaxMB * 1048576)
    throw new Error("Image is bigger than " + MEDIA.imageMaxMB + "MB.");
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxW / bmp.width);
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(bmp, 0, 0, w, h);
  bmp.close?.();
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;

  let hasAlpha = false;
  for (let i = 3; i < d.length; i += 4)
    if (d[i] < 250) {
      hasAlpha = true;
      break;
    }

  if (!hasAlpha) {
    // الخلفية = متوسط ألوان الأركان الأربعة. أي بكسل بعيد عنها يبقى جزء من اللوجو
    const px = (x, y) => {
      const o = (y * w + x) * 4;
      return [d[o], d[o + 1], d[o + 2]];
    };
    const corners = [px(0, 0), px(w - 1, 0), px(0, h - 1), px(w - 1, h - 1)];
    const bg = [0, 1, 2].map((k) => corners.reduce((s, p) => s + p[k], 0) / 4);
    for (let i = 0; i < d.length; i += 4) {
      const dist = Math.max(
        Math.abs(d[i] - bg[0]),
        Math.abs(d[i + 1] - bg[1]),
        Math.abs(d[i + 2] - bg[2]),
      );
      const t = Math.min(1, Math.max(0, (dist - 24) / 96));
      d[i + 3] = Math.round(t * t * (3 - 2 * t) * 255); // انتقال ناعم عند الحواف
    }
  }
  // بنوزّع الشفافية على المدى الكامل: ملف شفافيته مخبّية جواه (زي 9%) كان بيضعّف إعداد Watermark visibility
  let maxA = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] > maxA) maxA = d[i];
  if (maxA > 0 && maxA < 250) {
    const k = 255 / maxA;
    for (let i = 3; i < d.length; i += 4)
      d[i] = Math.min(255, Math.round(d[i] * k));
  }
  for (let i = 0; i < d.length; i += 4) {
    d[i] = 255;
    d[i + 1] = 255;
    d[i + 2] = 255;
  }
  ctx.putImageData(img, 0, 0);

  const blob = await toBlob(c, "image/png");
  if (!blob) throw new Error("Could not process the image.");
  return blob;
}
