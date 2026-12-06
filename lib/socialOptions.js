// المنصات المتاحة في أيقونات السوشيال (الفوتر + الداشبورد)
export const SOCIAL_PLATFORMS = [
  { key: 'instagram', label: 'Instagram' }, { key: 'facebook', label: 'Facebook' }, { key: 'tiktok', label: 'TikTok' },
  { key: 'youtube', label: 'YouTube' }, { key: 'x', label: 'X (Twitter)' }, { key: 'linkedin', label: 'LinkedIn' },
  { key: 'pinterest', label: 'Pinterest' }, { key: 'snapchat', label: 'Snapchat' }, { key: 'behance', label: 'Behance' },
  { key: 'whatsapp', label: 'WhatsApp' }, { key: 'telegram', label: 'Telegram' },
];
export const SOCIAL_KEYS = SOCIAL_PLATFORMS.map((p) => p.key);
export const socialLabel = (k) => SOCIAL_PLATFORMS.find((p) => p.key === k)?.label ?? k;
