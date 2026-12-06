'use client';
import { usePathname } from 'next/navigation';

// الهيدر والفوتر والروبوت للموقع بس، مش للداشبورد
export default function SiteShell({ header, footer, extras, children }) {
  const path = usePathname();
  if (path.startsWith('/dashboard')) return <>{children}</>;
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">Skip to content</a>
      {header}
      <main id="main">{children}</main>
      {footer}
      {extras}
    </>
  );
}
