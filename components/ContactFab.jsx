import { Phone, MessageCircle } from 'lucide-react';

// أزرار ثابتة: واتساب فوق واتصال تحته. الأرقام من إعدادات الموقع (General & contact)
export default function ContactFab({ cfg, site }) {
  if (!cfg?.enabled) return null;
  const wa = String(site.wa || '').replace(/\D/g, '');
  const tel = String(site.phone || '').replace(/[^\d+]/g, '');
  const href = `https://wa.me/${wa}${cfg.message ? `?text=${encodeURIComponent(cfg.message)}` : ''}`;
  const side = cfg.side === 'left' ? 'left-4' : 'right-4';
  const base = 'press grid h-14 w-14 place-items-center rounded-full shadow-lg ring-1 ring-black/10 transition-transform hover:scale-105 active:scale-95';

  return (
    <div className={`fixed z-40 flex flex-col gap-3 ${side}`} style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 16px)' }}>
      {wa && (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={cfg.whatsappLabel} title={cfg.whatsappLabel} className={`${base} bg-[#25D366] text-white`}>
          <MessageCircle size={26} />
        </a>
      )}
      {cfg.call && tel && (
        <a href={`tel:${tel}`} aria-label={cfg.callLabel} title={cfg.callLabel} className={`${base} bg-button text-buttontext`}>
          <Phone size={22} />
        </a>
      )}
    </div>
  );
}