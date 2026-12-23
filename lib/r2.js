import "server-only";
import crypto from "node:crypto";
import {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
  GetObjectCommand,
  DeleteObjectsCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { MEDIA } from "@/lib/mediaConfig";

const base = () => (process.env.R2_PUBLIC_URL || "").replace(/\/+$/, "");
const legacy = () =>
  (process.env.R2_LEGACY_URL || "")
    .split(",")
    .map((s) => s.trim().replace(/\/+$/, ""))
    .filter(Boolean);
const Bucket = () => process.env.R2_BUCKET;
export const r2Configured = () =>
  Boolean(
    process.env.R2_ACCOUNT_ID &&
    process.env.R2_ACCESS_KEY_ID &&
    process.env.R2_SECRET_ACCESS_KEY &&
    process.env.R2_BUCKET &&
    base(),
  );

let _c;
const client = () =>
  (_c ??= new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    },
    // R2 مبيدعمش checksum الافتراضي في نسخ الـ SDK الجديدة
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  }));

const EXT = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

// رابط رفع مؤقت (دقيقتين) باسم عشوائي من السيرفر
export async function signUpload(kind, contentType) {
  const ok =
    kind === "image"
      ? MEDIA.imageTypes
      : kind === "video"
        ? MEDIA.videoTypes
        : [];
  if (!ok.includes(contentType)) return null;
  const key = `uploads/${kind}s/${crypto.randomUUID()}.${EXT[contentType]}`;
  const uploadUrl = await getSignedUrl(
    client(),
    new PutObjectCommand({
      Bucket: Bucket(),
      Key: key,
      ContentType: contentType,
    }),
    { expiresIn: 120 },
  );
  return { uploadUrl, key, publicUrl: `${base()}/${key}` };
}

// رابط الملف لازم يكون من الدومين بتاعنا وفولدر uploads وباسم سليم
export function parseAsset(url) {
  if (typeof url !== 'string') return null;
  const b = [base(), ...legacy()].find((x) => x && url.startsWith(`${x}/uploads/`));
  if (!b) return null;
  const key = url.slice(b.length + 1);
  const m =
    /^uploads\/(images|videos)\/[0-9a-f-]{36}\.(webp|jpg|png|mp4|webm|mov)$/.exec(
      key,
    );
  return m ? { key, kind: m[1] === "images" ? "image" : "video" } : null;
}

export function assetsIn(value, map = new Map()) {
  if (typeof value === "string") {
    const a = parseAsset(value);
    if (a) map.set(a.key, a);
  } else if (Array.isArray(value)) value.forEach((v) => assetsIn(v, map));
  else if (value && typeof value === "object")
    Object.values(value).forEach((v) => assetsIn(v, map));
  return map;
}

// فحص الملفات الجديدة بعد الرفع: الحجم + أول bytes (magic bytes) تطابق النوع
const starts = (b, sig, off = 0) => sig.every((x, i) => b[off + i] === x);
const SNIFF = {
  webp: (b) =>
    starts(b, [0x52, 0x49, 0x46, 0x46]) &&
    starts(b, [0x57, 0x45, 0x42, 0x50], 8),
  jpg: (b) => starts(b, [0xff, 0xd8, 0xff]),
  png: (b) => starts(b, [0x89, 0x50, 0x4e, 0x47]),
  mp4: (b) => starts(b, [0x66, 0x74, 0x79, 0x70], 4),
  mov: (b) =>
    starts(b, [0x66, 0x74, 0x79, 0x70], 4) ||
    starts(b, [0x6d, 0x6f, 0x6f, 0x76], 4),
  webm: (b) => starts(b, [0x1a, 0x45, 0xdf, 0xa3]),
};
export async function verifyAssets(assets) {
  const problems = [];
  for (let i = 0; i < assets.length; i += 8) {
    await Promise.all(
      assets.slice(i, i + 8).map(async (a) => {
        try {
          const head = await client().send(
            new HeadObjectCommand({ Bucket: Bucket(), Key: a.key }),
          );
          const max =
            (a.kind === "image" ? MEDIA.imageMaxMB : MEDIA.videoMaxMB) *
            1048576;
          if ((head.ContentLength ?? 0) > max)
            return problems.push(`${a.key}: file is too large`);
          const r = await client().send(
            new GetObjectCommand({
              Bucket: Bucket(),
              Key: a.key,
              Range: "bytes=0-15",
            }),
          );
          const bytes = await r.Body.transformToByteArray();
          const ext = a.key.split(".").pop();
          if (!SNIFF[ext]?.(bytes))
            problems.push(`${a.key}: file content does not match its type`);
        } catch {
          problems.push(`${a.key}: file not found in storage`);
        }
      }),
    );
  }
  return problems;
}

export async function deleteAssets(keys) {
  let n = 0;
  for (let i = 0; i < keys.length; i += 500) {
    const chunk = keys.slice(i, i + 500);
    await client().send(
      new DeleteObjectsCommand({
        Bucket: Bucket(),
        Delete: { Objects: chunk.map((Key) => ({ Key })), Quiet: true },
      }),
    );
    n += chunk.length;
  }
  return n;
}

export async function listUploads() {
  const out = [];
  let token;
  for (let page = 0; page < 10; page++) {
    const r = await client().send(
      new ListObjectsV2Command({
        Bucket: Bucket(),
        Prefix: "uploads/",
        ContinuationToken: token,
      }),
    );
    for (const o of r.Contents ?? [])
      out.push({
        key: o.Key,
        bytes: o.Size ?? 0,
        modified: o.LastModified?.getTime() ?? 0,
      });
    token = r.NextContinuationToken;
    if (!token) break;
  }
  return out;
}
