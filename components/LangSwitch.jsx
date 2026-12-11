'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// زر تبديل اللغة: بيودّي لنفس الصفحة بالنسخة التانية
export default function LangSwitch({ lang, enabled, label, className = '' }) {
  const path = usePathname() || '/';
  if (!enabled) return null;
  const other = lang === 'ar' ? 'en' : 'ar';
  const target = lang === 'ar' ? path.replace(/^\/ar(?=\/|$)/, '') || '/' : `/ar${path === '/' ? '' : path}`;
  return <Link href={target} hrefLang={other} lang={other} className={className}>{label}</Link>;
}
