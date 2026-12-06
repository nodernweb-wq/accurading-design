import './globals.css';
import { getContent } from '@/lib/content';
import { absUrl, waLink } from '@/lib/links';
import { DEFAULT_ASSISTANT } from '@/lib/assistantDefaults';
import Assistant from '@/components/Assistant';
import { fontClassName } from '@/lib/fonts';
import { fontVar, DEFAULT_THEME } from '@/lib/fontOptions';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteShell from '@/components/SiteShell';
import RevealObserver from '@/components/RevealObserver';

export const viewport = { themeColor: '#FBF8F2', width: 'device-width', initialScale: 1 };

export async function generateMetadata() {
  const { site } = await getContent();
  let base;
  try { base = new URL(site.url); } catch { base = new URL('http://localhost:3000'); }
  const og = absUrl(site, site.seo.og);
  return {
    metadataBase: base,
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.description,
    keywords: site.keywords,
    openGraph: { type: 'website', siteName: site.name, locale: 'en_US', url: site.url, title: site.name, description: site.description, images: [{ url: og, width: 1200, height: 630, alt: site.name }] },
    twitter: { card: 'summary_large_image', title: site.name, description: site.description, images: [og] },
    icons: { icon: site.seo.favicon, apple: site.seo.apple },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children }) {
  const { site, nav, headerCta, theme, assistant } = await getContent();
  const heading = theme?.headingFont ?? DEFAULT_THEME.headingFont;
  const body = theme?.bodyFont ?? DEFAULT_THEME.bodyFont;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness',
    name: site.name, url: site.url, image: absUrl(site, site.seo.og), logo: absUrl(site, site.logo),
    description: site.description, email: site.email, telephone: site.phone,
    address: { '@type': 'PostalAddress', streetAddress: site.address },
    areaServed: site.areas, sameAs: (Array.isArray(site.social) ? site.social.map((s) => s.url) : Object.values(site.socials ?? {})).filter(Boolean),
  };
  return (
    <html lang="en" className={fontClassName} style={{ '--font-display': `var(${fontVar(heading)})`, '--font-sans': `var(${fontVar(body)})` }}>
      <body className="font-sans">
        <SiteShell header={<Header site={site} nav={nav} headerCta={headerCta} />} footer={<Footer />} extras={<Assistant cfg={{ ...DEFAULT_ASSISTANT, ...(assistant ?? {}) }} wa={waLink(site)} />}>{children}</SiteShell>
        <RevealObserver />
        {/* نهرّب "<" عشان المحتوى مايقفلش الـ script (XSS) */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
