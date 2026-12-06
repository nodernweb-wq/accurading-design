// القيم الافتراضية للروبوت المساعد (العميل بيعدّلها من الداشبورد)
export const DEFAULT_ASSISTANT = {
  enabled: true,
  name: 'Archie',
  greeting: "Hi! I'm Archie, your design assistant.",
  hint: 'Tap me to see what you can explore.',
  menuTitle: 'Where to?',
  side: 'right', // right | left
  top: 72, // مكان البداية: % من أعلى الشاشة
  hideOnHero: true, // يختفي أثناء الـ scroll بتاع فيديو الـ hero
  items: [
    { label: 'Our services', href: '/services' },
    { label: 'Projects', href: '/portfolio' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Journal', href: '/blog' },
    { label: 'Chat on WhatsApp', href: '#whatsapp' }, // #whatsapp = بيفتح واتساب الشركة
    { label: 'Contact us', href: '/contact' },
  ],
};
