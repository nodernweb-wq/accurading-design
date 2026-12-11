import { NextResponse } from 'next/server';

// 1) الداشبورد: فلتر أولي بس (التحقق الحقيقي في السيرفر)
// 2) الإنجليزي من غير بادئة (/services) بيتحوّل داخلياً لـ /en/services
//    والعربي بيفضل /ar/...
export function middleware(req) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/dashboard')) {
    if (pathname !== '/dashboard/login' && !req.cookies.has('session')) return NextResponse.redirect(new URL('/dashboard/login', req.url));
    const res = NextResponse.next();
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  }

  if (pathname === '/ar' || pathname.startsWith('/ar/')) return NextResponse.next();

  if (pathname === '/en' || pathname.startsWith('/en/')) { // مفيش نسختين لنفس الصفحة
    const url = req.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en/, '') || '/';
    return NextResponse.redirect(url, 308);
  }

  const url = req.nextUrl.clone();
  url.pathname = `/en${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ['/((?!_next/|api/|.*\\..*).*)'] };
