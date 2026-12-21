let r2Host = null;
try { r2Host = new URL(process.env.R2_PUBLIC_URL).hostname; } catch {}
const dev = process.env.NODE_ENV !== 'production';
const optimize = process.env.IMAGE_OPTIMIZE === 'on';
const media = r2Host ? ` https://${r2Host}` : '';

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
 images: {
  unoptimized: !optimize,
  formats: ['image/avif', 'image/webp'],
  qualities: [75, 80, 95],
  deviceSizes: [640, 1080, 1920],
  minimumCacheTTL: 31536000,
  remotePatterns: r2Host ? [{ protocol: 'https', hostname: r2Host, pathname: '/uploads/**' }] : [],
},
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
