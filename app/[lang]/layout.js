import '../globals.css';
import { notFound } from 'next/navigation';
import { getContent } from '@/lib/content';
import { absUrl } from '@/lib/links';
import { DEFAULT_FAB } from '@/lib/fab';
import { fontClassName } from '@/lib/fonts';
import { fontFamilyValue, arFontValue, DEFAULT_THEME, DEFAULT_AR_THEME } from '@/lib/fontOptions';
import { LANGS, isLang, dirOf } from '@/lib/i18n';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteShell from '@/components/SiteShell';
import RevealObserver from '@/components/RevealObserver';
import ContactFab from '@/components/ContactFab';
import ThemeStyle from '@/components/ThemeStyle';

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateViewport({ params }) {
  const { lang } = await params;
  const c = await getContent(isLang(lang) ? lang : 'en');
  // viewportFit: cover = الصفحة تمتد تحت شريط Safari والـ notch
  return { themeColor: c.theme?.colors?.background ?? '#FBF8F2', width: 'device-width', initialScale: 1, viewportFit: 'cover' };
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { site } = await getContent(lang);
  let base;
  try { base = new URL(site.url); } catch { base = new URL('http://localhost:3000'); }
  const og = absUrl(site, site.seo.og);
  return {
    metadataBase: base,
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.description,
    keywords: site.keywords,
    openGraph: { type: 'website', siteName: site.name, locale: lang === 'ar' ? 'ar_EG' : 'en_US', url: site.url, title: site.name, description: site.description, images: [{ url: og, width: 1200, height: 630, alt: site.name }] },
    twitter: { card: 'summary_large_image', title: site.name, description: site.description, images: [og] },
    icons: { icon: site.seo.favicon, apple: site.seo.apple },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { site, nav, headerCta, theme, fab, ui, i18n } = await getContent(lang);
  if (lang === 'ar' && !i18n?.arabicEnabled) notFound(); // العربي متقفل من الداشبورد

  // العربي بيستخدم الخطوط اللي العميل اختارها (الافتراضي: Reem Kufi للعناوين، Tajawal للنص)
  const display = lang === 'ar' ? arFontValue(theme?.arHeadingFont ?? DEFAULT_AR_THEME.arHeadingFont) : fontFamilyValue(theme?.headingFont ?? DEFAULT_THEME.headingFont);
  const sans = lang === 'ar' ? arFontValue(theme?.arBodyFont ?? DEFAULT_AR_THEME.arBodyFont) : fontFamilyValue(theme?.bodyFont ?? DEFAULT_THEME.bodyFont);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', inLanguage: lang,
    name: site.name, url: site.url, image: absUrl(site, site.seo.og), logo: absUrl(site, site.logo),
    description: site.description, email: site.email, telephone: site.phone,
    address: { '@type': 'PostalAddress', streetAddress: site.address },
    areaServed: site.areas, sameAs: (Array.isArray(site.social) ? site.social.map((s) => s.url) : Object.values(site.socials ?? {})).filter(Boolean),
  };
  return (
    <html lang={lang} dir={dirOf(lang)} className={fontClassName} style={{ '--font-display': display, '--font-sans': sans }}>
      <head><ThemeStyle colors={theme?.colors} /></head>
      <body className="font-sans">
        <SiteShell
          skip={ui.skip}
          header={<Header site={site} nav={nav} headerCta={headerCta} lang={lang} arabicEnabled={Boolean(i18n?.arabicEnabled)} langLabel={ui.langSwitch} />}
          footer={<Footer lang={lang} />}
          extras={<ContactFab cfg={{ ...DEFAULT_FAB, ...(fab ?? {}) }} site={site} />}
        >
          {children}
        </SiteShell>
        <RevealObserver />
        {/* نهرّب "<" عشان المحتوى مايقفلش الـ script (XSS) */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}