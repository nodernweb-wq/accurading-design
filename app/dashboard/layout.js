import '../globals.css';
import { fontClassName } from '@/lib/fonts';
import ThemeStyle from '@/components/ThemeStyle';

export const metadata = { title: 'Dashboard', robots: { index: false, follow: false } };

// الداشبورد ليه root layout خاص بيه (ثابت بالألوان الافتراضية والإنجليزي)
export default function DashboardLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={fontClassName} style={{ '--font-display': 'var(--ff-cormorant)', '--font-sans': 'var(--ff-manrope)' }}>
      <head><ThemeStyle /></head>
      <body className="font-sans"><div className="min-h-screen bg-sand text-ink">{children}</div></body>
    </html>
  );
}
