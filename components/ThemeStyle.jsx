import { themeCss } from '@/lib/themeColors';

// بيحط ألوان الموقع في <head> (القيم بتتفلتر: hex صحيح بس)
export default function ThemeStyle({ colors }) {
  return <style dangerouslySetInnerHTML={{ __html: themeCss(colors) }} />;
}
