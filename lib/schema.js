import "server-only";
import { z } from "zod";
import { parseAsset } from "@/lib/r2";
import { SOCIAL_KEYS } from "@/lib/socialOptions";
import { FONT_KEYS, AR_FONT_KEYS } from "@/lib/fontOptions";
import { COLOR_KEYS } from "@/lib/themeColors";
const s = (max = 200) => z.string().trim().max(max);
const slug = z
  .string()
  .trim()
  .regex(/^[a-z0-9-]{0,80}$/, "Lowercase letters, numbers and dashes only");
const route = z
  .string()
  .trim()
  .regex(/^\/[a-z0-9/-]*$/, "Invalid path");
// لينكات آمنة بس: https / #section / مسار داخلي / mailto / tel (يمنع javascript: و data:)
const link = s(500).refine(
  (v) =>
    v === "" ||
    /^(#[\w-]*|\/(?!\/)\S*|https:\/\/\S+|mailto:\S+|tel:[+\d\s-]+)$/i.test(v),
  "Use https://, /page, #section, mailto: or tel:",
);
const https = s(500).refine(
  (v) => v === "" || /^https:\/\/\S+$/i.test(v),
  "Must start with https://",
);
// ميديا: مسار محلي في /images /videos، أو ملف مرفوع من الداشبورد على R2 بتاعنا
const media = s(700).refine(
  (v) =>
    v === "" ||
    (/^\/(images|videos)\/[\w./-]+$/.test(v) && !v.includes("..")) ||
    parseAsset(v) !== null,
  "Upload the file from the dashboard",
);
const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a colour like #CDA86C");
const arr = (item, max) => z.array(item).max(max);
const cta = z.object({ label: s(60), href: link });
const head = z.object({ eyebrow: s(80), title: s(160) });
const headLink = z.object({ eyebrow: s(80), title: s(160), link: cta });
const pg = z.object({ path: route, title: s(120), description: s(300) });
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD");

export const contentSchema = z.object({
  site: z.object({
    name: s(80).min(1),
    shortName: s(40),
    tagline: s(120),
    url: s(200).regex(/^https?:\/\/\S+$/, "Must start with https://"),
    description: s(400),
    keywords: arr(s(60), 20),
    email: z.string().trim().email().max(200),
    phone: z
      .string()
      .trim()
      .regex(/^[+\d\s-]{5,20}$/, "Digits only"),
    wa: z
      .string()
      .trim()
      .regex(/^\d{8,15}$/, "Digits only, with country code"),
    address: s(200),
    hours: s(200),
    areas: arr(s(60), 20),
    socials: z.object({ instagram: https, facebook: https }).optional(),
    social: arr(
      z.object({ platform: z.enum(SOCIAL_KEYS), url: https }),
      12,
    ).optional(),
    logo: media,
    seo: z.object({ og: media, favicon: media, apple: media }),
  }),
  theme: z
    .object({
      headingFont: z.enum(FONT_KEYS).optional(),
      bodyFont: z.enum(FONT_KEYS).optional(),
      arHeadingFont: z.enum(AR_FONT_KEYS).optional(),
      arBodyFont: z.enum(AR_FONT_KEYS).optional(),
      colors: z
        .object(Object.fromEntries(COLOR_KEYS.map((k) => [k, hex.optional()])))
        .optional(),
    })
    .optional(),
  i18n: z.object({ arabicEnabled: z.boolean() }).optional(),
  ui: z.record(z.string(), s(240)).optional(),
  assistant: z
    .object({
      enabled: z.boolean(),
      name: s(30),
      greeting: s(160),
      hint: s(160),
      menuTitle: s(60),
      side: z.enum(["left", "right"]),
      top: z.number().min(5).max(95),
      hideOnHero: z.boolean(),
      items: arr(z.object({ label: s(40), href: link }), 8),
    })
    .optional(),
  fab: z
    .object({
      enabled: z.boolean(),
      call: z.boolean(),
      side: z.enum(["left", "right"]),
      message: s(300),
      whatsappLabel: s(60),
      callLabel: s(60),
    })
    .partial()
    .optional(),
  nav: arr(z.object({ href: link, label: s(40) }), 12),
  headerCta: cta,
  pages: z.object({
    home: pg,
    services: pg,
    portfolio: pg,
    pricing: pg,
    blog: pg,
    about: pg,
    contact: pg,
  }),
  pageHeroes: z.object({
    services: z.object({
      eyebrow: s(80),
      title: s(160),
      text: s(300).optional(),
    }),
    portfolio: z.object({
      eyebrow: s(80),
      title: s(160),
      text: s(300).optional(),
    }),
    pricing: z.object({ eyebrow: s(80), title: s(160) }),
    blog: z.object({ eyebrow: s(80), title: s(160), text: s(300).optional() }),
  }),
  home: z.object({
    hero: z.object({
      eyebrow: s(80),
      title: z.tuple([s(80), s(80)]),
      text: s(400),
      primaryCta: z.object({ label: s(40) }),
      secondaryCta: cta,
      image: media.optional(),
      mode: z.enum(["scroll", "video", "image"]).optional(),
      video: media.optional(),
      poster: media.optional(),
            videoMobile: media.optional(),
      posterMobile: media.optional(),
      imageMobile: media.optional(),
      imageAlt: s(200),
      badge: z.object({ title: s(60), text: s(120) }),
      scrollHint: s(30).optional(),
    }),
    stats: arr(z.object({ value: s(40), label: s(80) }), 6),
    services: headLink,
    projects: headLink,
    blog: headLink,
    testimonials: head,
    process: head,
    faq: head,
    why: z.object({
      eyebrow: s(80),
      title: s(200),
      image: media,
      imageAlt: s(200),
      points: arr(s(300), 8),
      link: cta,
    }),
    cta: z.object({
      title: s(160),
      text: s(400),
      whatsapp: s(60),
      contact: cta,
      watermark: media.optional(),
      watermarkOpacity: z.number().min(1).max(40).optional(),
    }),
  }),
  services: arr(
    z.object({
      id: slug.min(1),
      icon: z.enum(["design", "finishing", "furniture", "management"]),
      title: s(80),
      short: s(300),
      long: s(800),
      points: arr(s(120), 10),
      image: media,
    }),
    12,
  ),
  projects: arr(
    z.object({
      slug: slug.min(1),
      title: s(100),
      type: s(40),
      location: s(80),
      area: s(30),
      scope: s(80),
      status: s(40),
      duration: s(40),
      summary: s(1500),
      image: media,
      imageSize: z
        .object({
          w: z.number().int().min(0).max(20000),
          h: z.number().int().min(0).max(20000),
        })
        .optional(),
      gallery: arr(media, 30),
    }),
    60,
  ),
  testimonials: arr(
    z.object({ name: s(80), project: s(120), text: s(600) }),
    12,
  ),
  process: arr(z.object({ title: s(100), text: s(300) }), 8),
  pricing: z.object({
    intro: s(500),
    tiers: arr(
      z.object({
        name: s(40),
        price: s(40),
        priceTo: s(40).optional(),
        unit: s(30),
        text: s(200),
        features: arr(s(100), 12),
        featured: z.boolean().optional(),
      }),
      4,
    ),
    designFee: z.object({
      label: s(80),
      price: s(40),
      priceTo: s(40).optional(),
      unit: s(30),
    }),
    notes: arr(s(300), 8),
    notes: arr(s(300), 8),
    cta: z.object({ title: s(120), text: s(300), button: s(40) }),
  }),
  faqs: arr(z.object({ q: s(200), a: s(1000) }), 30),
  posts: arr(
    z.object({
      slug: slug.min(1),
      title: s(160),
      date,
      readTime: s(30),
      excerpt: s(400),
      image: media,
      body: arr(
        z.object({
          t: z.enum(["p", "h2", "ul"]),
          text: s(3000).optional(),
          items: arr(s(400), 30).optional(),
        }),
        80,
      ),
    }),
    100,
  ),
  about: z.object({
    eyebrow: s(80),
    title: s(160),
    intro: s(500),
    image: media,
    imageAlt: s(200),
    story: arr(s(1500), 8),
    values: arr(z.object({ title: s(60), text: s(300) }), 6),
  }),
  contact: z.object({
    eyebrow: s(80),
    title: s(160),
    text: s(400),
    form: z.object({
      name: s(60),
      phone: s(60),
      service: s(80),
      area: s(80),
      message: s(100),
      services: arr(s(80), 12),
      submit: s(60),
      note: s(240),
    }),
  }),
  footer: z.object({
    blurb: s(300),
    servicesTitle: s(40),
    linksTitle: s(40),
    contactTitle: s(40),
    areasTitle: s(40),
    legal: s(100),
  }),
});
