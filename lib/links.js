// دوال بسيطة بتشتغل في السيرفر والمتصفح
export const waLink = (site, text = "Hello, I'd like to talk about my project.") =>
  `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`;
export const slugify = (v) => String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
export const absUrl = (site, u) => (/^https?:\/\//i.test(u || '') ? u : `${site.url}${u || ''}`);
