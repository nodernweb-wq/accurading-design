const dev = process.env.NODE_ENV !== 'production';

// دومينات ملفات R2 العامة: الجديد (R2_PUBLIC_URL) + القديم (R2_LEGACY_URL، ممكن أكتر من واحد بفاصلة)
const origins = [process.env.R2_PUBLIC_URL, ...(process.env.R2_LEGACY_URL || '').split(',')]
  .map((u) => (u || '').trim())
  .filter(Boolean)
  .map((u) => { try { return new URL(u).origin; } catch { return ''; } })
  .filter(Boolean);
const media = origins.length ? ` ${[...new Set(origins)].join(' ')}` : '';

// CSP: 'unsafe-inline' للسكريبت لازم عشان Next بيحقن inline scripts.
// لو ضفت خدمة خارجية (Analytics مثلاً) ضيف دومينها هنا.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  `img-src 'self' data: blob:${media}`,
  `media-src 'self' blob:${media}`,
  "font-src 'self' https://fonts.gstatic.com",
  "connect-src 'self' https://*.r2.cloudflarestorage.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com",
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
].join('; ');

/** @type {import('next').NextConfig} */
export default {
  serverExternalPackages: ['firebase-admin'],
  // الصور بتتخدم زي ما هي من R2 (من غير Vercel Image Optimization)
  images: { unoptimized: true },
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      { source: '/:path*', headers: [
        { key: 'Content-Security-Policy', value: csp },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
      ] },
      { source: '/dashboard/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
    ];
  },
};