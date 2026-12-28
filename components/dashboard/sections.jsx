"use client";
import { useEffect, useState } from "react";
import { useEd } from "./ctx";
import {
  Group,
  Text,
  Num,
  Check,
  Pick,
  StringList,
  List,
  Media,
  MultiUpload,
} from "./fields";
import StoragePanel from "./StoragePanel";
import { SOCIAL_PLATFORMS } from "@/lib/socialOptions";
import {
  PRESETS,
  COLOR_GROUPS,
  isHex,
  resolveColors,
  contrast,
} from "@/lib/themeColors";
import {
  FONT_OPTIONS,
  ARABIC_FONT_OPTIONS,
  DEFAULT_THEME,
  DEFAULT_AR_THEME,
  fontVar,
  arFontVar,
} from "@/lib/fontOptions";

const MEDIA_HINT =
  "Photos are optimized automatically. Videos: keep them under 30MB when possible.";
const PAGE_KEYS = [
  ["home", "Home"],
  ["services", "Services"],
  ["portfolio", "Projects"],
  ["pricing", "Pricing"],
  ["blog", "Journal"],
  ["about", "About"],
  ["contact", "Contact"],
];

// عنوان + وصف + لينك لقسم في الصفحة الرئيسية
const SectionHead = ({ base, label, link }) => (
  <Group title={label}>
    <Text path={`${base}.eyebrow`} label="Small label above the title" />
    <Text path={`${base}.title`} label="Title" />
    {link && (
      <>
        <Text path={`${base}.link.label`} label="Link text" />
        <Text
          path={`${base}.link.href`}
          label="Link address"
          hint="Example: /portfolio"
        />
      </>
    )}
  </Group>
);

function SocialPick({ path }) {
  const { get, set } = useEd();
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-ink/70">
        Platform
      </span>
      <select
        className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm"
        value={get(path) ?? "instagram"}
        onChange={(e) => set(path, e.target.value)}
      >
        {SOCIAL_PLATFORMS.map((p) => (
          <option key={p.key} value={p.key}>
            {p.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function General() {
  const { lang } = useEd();
  const en = lang === "en";
  return (
    <>
      {!en && (
        <p className="rounded-2xl bg-amber-100 p-3 text-xs font-medium text-amber-900">
          The website address, email, phone, WhatsApp, social icons and logo are
          shared with the English site. Edit those in English.
        </p>
      )}
      <Group
        title="Business details"
        hint="Shown across the website and used for search engines."
      >
        <Text path="site.name" label="Business name" />
        <Text path="site.shortName" label="Short name" />
        <Text path="site.tagline" label="Tagline" />
        <Text
          path="site.description"
          label="Description (SEO)"
          multiline
          hint="Around 150 characters."
        />
        <StringList path="site.keywords" label="Keywords" max={20} />
        {en && (
          <Text
            path="site.url"
            label="Website address"
            placeholder="https://www.accurading-design.com"
          />
        )}
      </Group>
      <Group title="Contact & social">
        {en && (
          <>
            <Text path="site.email" label="Email" />
            <Text path="site.phone" label="Phone number" />
            <Text
              path="site.wa"
              label="WhatsApp number"
              hint="Digits only, with country code, no +. Example: 201055003322"
            />
          </>
        )}
        <Text path="site.address" label="Address" />
        <Text path="site.hours" label="Working hours" />
        <StringList path="site.areas" label="Areas you serve" max={20} />
        {en && (
          <List
            path="site.social"
            label="Social media icons (shown in the footer)"
            hint="Add as many as you like, in the order you want."
            max={12}
            make={() => ({ platform: "instagram", url: "" })}
            title={(it) =>
              SOCIAL_PLATFORMS.find((p) => p.key === it.platform)?.label ||
              "New icon"
            }
          >
            {(p) => (
              <>
                <SocialPick path={`${p}.platform`} />
                <Text path={`${p}.url`} label="Link" placeholder="https://…" />
              </>
            )}
          </List>
        )}
      </Group>
      {en && (
        <Group
          title="Logo & share images"
          hint="What people see when your link is shared and in the browser tab."
        >
          <Media
            path="site.logo"
            label="Logo"
            maxW={800}
            format="png"
            alpha
            hint="Wide logo with a transparent background works best."
          />
          <Media
            path="site.seo.og"
            label="Social preview image (1200×630)"
            maxW={1200}
            format="jpeg"
          />
          <Media
            path="site.seo.favicon"
            label="Favicon (square)"
            maxW={256}
            format="png"
            alpha
          />
          <Media
            path="site.seo.apple"
            label="Apple touch icon (180×180)"
            maxW={180}
            format="png"
          />
        </Group>
      )}
    </>
  );
}

function Header() {
  return (
    <>
      <Group title="Top-right button">
        <Text path="headerCta.label" label="Button text" />
        <Text
          path="headerCta.href"
          label="Button link"
          hint="Example: /contact"
        />
      </Group>
      <Group
        title="Menu links"
        hint="Links shown in the website menu, in this order."
      >
        <List
          path="nav"
          label="Links"
          max={12}
          make={() => ({ label: "", href: "/" })}
          title={(it) => it.label || "New link"}
        >
          {(p) => (
            <>
              <Text path={`${p}.label`} label="Label" />
              <Text
                path={`${p}.href`}
                label="Address"
                hint="Example: /services"
              />
            </>
          )}
        </List>
      </Group>
    </>
  );
}

function PageSeo() {
  return (
    <>
      {PAGE_KEYS.map(([k, name]) => (
        <Group
          key={k}
          title={name}
          hint="Title and description shown on Google and when the page is shared."
        >
          <Text path={`pages.${k}.title`} label="Page title" />
          <Text
            path={`pages.${k}.description`}
            label="Description"
            multiline
            rows={2}
          />
        </Group>
      ))}
    </>
  );
}

const HERO_MODES = [
  {
    key: "scroll",
    title: "Scroll animation",
    text: "The original: the background plays like a video as the visitor scrolls.",
  },
  {
    key: "video",
    title: "Video",
    text: "A video that plays automatically (muted, looping) when the visitor opens the website.",
  },
  { key: "image", title: "Image", text: "One still image." },
];

function HeroBackground() {
  const { get, set } = useEd();
  const mode = get("home.hero.mode") ?? "scroll";
  return (
    <Group
      title="First screen background"
      hint="What visitors see behind the headline when they open the website. This choice is shared by the English and Arabic websites."
    >
      <div role="radiogroup" aria-label="Background type" className="grid gap-2 sm:grid-cols-3">
        {HERO_MODES.map((m) => (
          <button
            key={m.key}
            type="button"
            role="radio"
            aria-checked={mode === m.key}
            onClick={() => set("home.hero.mode", m.key)}
            className={`press rounded-2xl border p-3 text-start ${mode === m.key ? "border-ink bg-ink text-ivory" : "border-line bg-white hover:bg-sand"}`}
          >
            <span className="block text-sm font-bold">{m.title}</span>
            <span className={`mt-1 block text-[11px] leading-snug ${mode === m.key ? "text-ivory/75" : "text-ink/60"}`}>{m.text}</span>
          </button>
        ))}
      </div>

      {mode === "video" && (
        <>
          <Media
            path="home.hero.video"
            posterPath="home.hero.poster"
            allow="video"
            label="Video for large screens (computer & tablet)"
            hint="A landscape video, for example 1920×1080, in MP4. Keep it short (10 to 20 seconds) and under 15MB. It plays without sound. A cover image is created automatically and shown while it loads."
          />
          <Media
            path="home.hero.videoMobile"
            posterPath="home.hero.posterMobile"
            allow="video"
            label="Video for phones (optional)"
            hint="A portrait video, for example 1080×1920, under 10MB. If you skip it, the large-screen video is used on phones too (and gets cropped on the sides)."
          />
          <p className="rounded-xl bg-amber-100 p-3 text-xs font-medium text-amber-900">
            Until a video is uploaded, the scroll animation is shown.
          </p>
        </>
      )}
      {mode === "image" && (
        <>
          <Media
            path="home.hero.image"
            label="Image for large screens (computer & tablet)"
            hint="A landscape photo, at least 1920px wide. Keep the important part in the middle."
          />
          <Media
            path="home.hero.imageMobile"
            label="Image for phones (optional)"
            hint="A portrait photo, for example 1080×1920. If you skip it, the large-screen image is used on phones too (and gets cropped on the sides)."
          />
          <p className="rounded-xl bg-amber-100 p-3 text-xs font-medium text-amber-900">
            Until an image is uploaded, the scroll animation is shown.
          </p>
        </>
      )}
      {mode === "scroll" && (
        <p className="rounded-xl bg-sand p-3 text-xs text-ink/70">
          The scroll animation frames are part of the design and are managed by your developer.
        </p>
      )}
      {mode !== "scroll" && (
        <p className="text-[11px] text-ink/50">Screens narrower than 768px (phones) get the phone version. Everything else gets the large-screen version.</p>
      )}
    </Group>
  );
}
function HomeHero() {
  return (
    <>
      <HeroBackground />
      <Group
        title="Home: first screen text"
        hint="The headline and buttons shown on top of the background."
      >
        <Text path="home.hero.eyebrow" label="Small label" />
        <Text path="home.hero.title.0" label="Headline (first line)" />
        <Text path="home.hero.title.1" label="Headline (highlighted line)" />
        <Text path="home.hero.text" label="Paragraph" multiline rows={3} />
        <Text path="home.hero.primaryCta.label" label="WhatsApp button text" />
        <Text path="home.hero.secondaryCta.label" label="Second button text" />
        <Text
          path="home.hero.secondaryCta.href"
          label="Second button link"
          hint="Example: /portfolio"
        />
        <Text path="home.hero.badge.title" label="Small note: bold part" />
        <Text path="home.hero.badge.text" label="Small note: text" />
        <Text path="home.hero.scrollHint" label="Scroll hint" />
        <Text
          path="home.hero.imageAlt"
          label="Image description (accessibility & SEO)"
        />
      </Group>
    </>
  );
}
function HomeSections() {
  return (
    <>
      <Group title="Highlights strip">
        <List
          path="home.stats"
          label="Items"
          max={6}
          make={() => ({ value: "", label: "" })}
          title={(it) => it.value || "New item"}
        >
          {(p) => (
            <>
              <Text path={`${p}.value`} label="Big text" />
              <Text path={`${p}.label`} label="Small text" />
            </>
          )}
        </List>
      </Group>
      <SectionHead base="home.services" label="Services section" link />
      <SectionHead base="home.projects" label="Projects section" link />
      <Group title="Why us section">
        <Text path="home.why.eyebrow" label="Small label" />
        <Text path="home.why.title" label="Title" />
        <StringList path="home.why.points" label="Points" max={8} multiline />
        <Media path="home.why.image" label="Image" maxW={1400} />
        <Text path="home.why.imageAlt" label="Image description" />
        <Text path="home.why.link.label" label="Link text" />
        <Text path="home.why.link.href" label="Link address" />
      </Group>
      <SectionHead base="home.testimonials" label="Testimonials section" />
      <SectionHead base="home.process" label="Process section" />
      <SectionHead base="home.blog" label="Journal section" link />
      <SectionHead base="home.faq" label="FAQ section" />
      <Group title="Bottom call-to-action banner (all pages)">
        <Text path="home.cta.title" label="Title" />
        <Text path="home.cta.text" label="Text" multiline rows={2} />
        <Text path="home.cta.whatsapp" label="WhatsApp button text" />
        <Text path="home.cta.contact.label" label="Second button text" />
        <Text path="home.cta.contact.href" label="Second button link" />
        <Media
          path="home.cta.watermark"
          label="Watermark (part of your icon, shown faintly in the banner)"
          watermark
          hint="Upload your logo on any plain background (white, black or transparent). It is converted automatically into a clean white watermark. Leave empty for no watermark."
        />
        <Num
          path="home.cta.watermarkOpacity"
          label="Watermark visibility (%)"
          min={1}
          max={40}
          hint="Around 9 is subtle. Higher is stronger."
        />
      </Group>
    </>
  );
}

function Services() {
  return (
    <>
      <Group title="Services page header">
        <Text path="pageHeroes.services.eyebrow" label="Small label" />
        <Text path="pageHeroes.services.title" label="Title" />
        <Text path="pageHeroes.services.text" label="Text" multiline rows={2} />
      </Group>
      <Group title="Services">
        <List
          path="services"
          label="Services"
          max={12}
          make={() => ({
            id: "",
            icon: "design",
            title: "",
            short: "",
            long: "",
            points: [],
            image: "",
          })}
          title={(it) => it.title || "New service"}
        >
          {(p) => (
            <>
              <Text path={`${p}.title`} label="Title" />
              <Pick
                path={`${p}.icon`}
                label="Icon"
                options={["design", "finishing", "furniture", "management"]}
              />
              <Text
                path={`${p}.short`}
                label="Short description (cards)"
                multiline
                rows={2}
              />
              <Text
                path={`${p}.long`}
                label="Full description (services page)"
                multiline
                rows={4}
              />
              <StringList path={`${p}.points`} label="Bullet points" max={10} />
              <Media path={`${p}.image`} label="Image" maxW={1400} />
              <Text
                path={`${p}.id`}
                label="Link id"
                hint="Leave empty to generate from the title."
              />
            </>
          )}
        </List>
      </Group>
    </>
  );
}

function Projects() {
  return (
    <>
      <Group title="Projects page header">
        <Text path="pageHeroes.portfolio.eyebrow" label="Small label" />
        <Text path="pageHeroes.portfolio.title" label="Title" />
        <Text
          path="pageHeroes.portfolio.text"
          label="Text"
          multiline
          rows={2}
        />
      </Group>
      <Group title="Projects" hint="Each project gets its own page.">
        <List
          path="projects"
          label="Projects"
          max={60}
          make={() => ({
            slug: "",
            title: "",
            type: "",
            location: "",
            area: "",
            scope: "",
            status: "Delivered",
            duration: "",
            summary: "",
            image: "",
            imageSize: { w: 0, h: 0 },
            gallery: [],
          })}
          title={(it) => it.title || "New project"}
        >
          {(p) => (
            <>
              <Text path={`${p}.title`} label="Project name" />
              <div className="grid gap-3 sm:grid-cols-2">
                <Text
                  path={`${p}.type`}
                  label="Type"
                  placeholder="Apartment, Villa…"
                />
                <Text path={`${p}.location`} label="Location" />
                <Text path={`${p}.area`} label="Area" placeholder="198 m²" />
                <Text
                  path={`${p}.scope`}
                  label="Scope"
                  placeholder="Design & finishing"
                />
                <Text
                  path={`${p}.status`}
                  label="Status"
                  placeholder="Delivered"
                />
                <Text
                  path={`${p}.duration`}
                  label="Duration"
                  placeholder="5 months"
                />
              </div>
              <Text
                path={`${p}.summary`}
                label="Project description"
                multiline
                rows={8}
                maxLength={1500}
                hint="Shown under the project title."
              />
              <Media
                path={`${p}.image`}
                sizePath={`${p}.imageSize`}
                label="Cover image"
                maxW={1600}
              />
              <MultiUpload
                path={`${p}.gallery`}
                max={30}
                asString
                allow="any"
              />
              <List
                path={`${p}.gallery`}
                label="Gallery (photos or videos)"
                max={30}
                make={() => ""}
                title={(_, i) => `Item ${i + 1}`}
              >
                {(g) => (
                  <Media path={g} allow="any" maxW={1600} hint={MEDIA_HINT} />
                )}
              </List>
              <Text
                path={`${p}.slug`}
                label="Page address"
                hint="Leave empty to generate from the name. Changing it later changes the project's link."
              />
            </>
          )}
        </List>
      </Group>
    </>
  );
}

function Testimonials() {
  return (
    <Group title="Testimonials" hint="Use real client reviews only.">
      <List
        path="testimonials"
        label="Reviews"
        max={12}
        make={() => ({ name: "", project: "", text: "" })}
        title={(it) => it.name || "New review"}
      >
        {(p) => (
          <>
            <Text path={`${p}.name`} label="Client name" />
            <Text path={`${p}.project`} label="Project" />
            <Text path={`${p}.text`} label="Review" multiline rows={4} />
          </>
        )}
      </List>
    </Group>
  );
}

function Process() {
  return (
    <Group title="How we work (steps)">
      <List
        path="process"
        label="Steps"
        max={8}
        make={() => ({ title: "", text: "" })}
        title={(it, i) => `${i + 1}. ${it.title}`}
      >
        {(p) => (
          <>
            <Text path={`${p}.title`} label="Title" />
            <Text path={`${p}.text`} label="Text" multiline rows={2} />
          </>
        )}
      </List>
    </Group>
  );
}

function Pricing() {
  return (
    <>
      <Group title="Pricing page">
        <Text path="pageHeroes.pricing.eyebrow" label="Small label" />
        <Text path="pageHeroes.pricing.title" label="Title" />
        <Text path="pricing.intro" label="Intro text" multiline rows={3} />
      </Group>
      <Group title="Levels">
        <List
          path="pricing.tiers"
          label="Levels"
          max={4}
          make={() => ({
            name: "",
            price: "",
            priceTo: "",
            unit: "per m²",
            text: "",
            features: [],
            featured: false,
          })}
          title={(it) => it.name || "New level"}
        >
          {(p) => (
            <>
              <Text path={`${p}.name`} label="Name" />
              <div className="grid gap-3 sm:grid-cols-2">
                <Text
                  path={`${p}.price`}
                  label="Price from"
                  placeholder="EGP 12,000"
                />
                <Text
                  path={`${p}.priceTo`}
                  label="Price to (optional)"
                  placeholder="EGP 18,000"
                />
              </div>
              <p className="-mt-2 text-[11px] text-ink/50">
                Shown as a range, because the price changes from project to
                project. Leave "Price to" empty to show a single price.
              </p>
              <Text path={`${p}.unit`} label="Unit" placeholder="per m²" />
              <Text
                path={`${p}.text`}
                label="Short description"
                multiline
                rows={2}
              />
              <StringList
                path={`${p}.features`}
                label="What's included"
                max={12}
              />
              <Check
                path={`${p}.featured`}
                label="Highlight this level (Most chosen)"
              />
            </>
          )}
        </List>
      </Group>
      <Group title="Design fee & notes">
        <Text path="pricing.designFee.label" label="Label" />
        <Text path="pricing.designFee.price" label="Price from" />
        <Text path="pricing.designFee.priceTo" label="Price to (optional)" />
        <Text path="pricing.designFee.unit" label="Unit" />
        <StringList
          path="pricing.notes"
          label="Notes under the table"
          max={8}
          multiline
        />
      </Group>
      <Group title="Pricing banner">
        <Text path="pricing.cta.title" label="Title" />
        <Text path="pricing.cta.text" label="Text" multiline rows={2} />
        <Text path="pricing.cta.button" label="Button text" />
      </Group>
    </>
  );
}

function Faq() {
  return (
    <Group title="Frequently asked questions">
      <List
        path="faqs"
        label="Questions"
        max={30}
        make={() => ({ q: "", a: "" })}
        title={(it) => it.q || "New question"}
      >
        {(p) => (
          <>
            <Text path={`${p}.q`} label="Question" />
            <Text path={`${p}.a`} label="Answer" multiline rows={3} />
          </>
        )}
      </List>
    </Group>
  );
}

function Block({ path }) {
  const { get, set } = useEd();
  const t = get(`${path}.t`);
  return (
    <>
      <label className="block">
        <span className="mb-1 block text-xs font-semibold text-ink/70">
          Block type
        </span>
        <select
          className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm"
          value={t}
          onChange={(e) => set(`${path}.t`, e.target.value)}
        >
          <option value="p">Paragraph</option>
          <option value="h2">Heading</option>
          <option value="ul">Bullet list</option>
        </select>
      </label>
      {t === "ul" ? (
        <StringList path={`${path}.items`} label="List items" max={30} />
      ) : (
        <Text
          path={`${path}.text`}
          label={t === "h2" ? "Heading" : "Paragraph"}
          multiline={t !== "h2"}
          rows={4}
        />
      )}
    </>
  );
}

function Journal() {
  return (
    <>
      <Group title="Journal page header">
        <Text path="pageHeroes.blog.eyebrow" label="Small label" />
        <Text path="pageHeroes.blog.title" label="Title" />
        <Text path="pageHeroes.blog.text" label="Text" multiline rows={2} />
      </Group>
      <Group title="Articles" hint="Each article gets its own page.">
        <List
          path="posts"
          label="Articles"
          max={100}
          make={() => ({
            slug: "",
            title: "",
            date: new Date().toISOString().slice(0, 10),
            readTime: "3 min read",
            excerpt: "",
            image: "",
            body: [{ t: "p", text: "" }],
          })}
          title={(it) => it.title || "New article"}
        >
          {(p) => (
            <>
              <Text path={`${p}.title`} label="Title" />
              <div className="grid gap-3 sm:grid-cols-2">
                <Text path={`${p}.date`} label="Date" type="date" />
                <Text
                  path={`${p}.readTime`}
                  label="Reading time"
                  placeholder="4 min read"
                />
              </div>
              <Text
                path={`${p}.excerpt`}
                label="Short summary"
                multiline
                rows={2}
              />
              <Media path={`${p}.image`} label="Cover image" maxW={1600} />
              <List
                path={`${p}.body`}
                label="Article content"
                max={80}
                make={() => ({ t: "p", text: "" })}
                title={(it, i) =>
                  `${i + 1}. ${it.t === "h2" ? "Heading" : it.t === "ul" ? "List" : "Paragraph"}`
                }
              >
                {(b) => <Block path={b} />}
              </List>
              <Text
                path={`${p}.slug`}
                label="Page address"
                hint="Leave empty to generate from the title."
              />
            </>
          )}
        </List>
      </Group>
    </>
  );
}

function About() {
  return (
    <>
      <Group title="About page">
        <Text path="about.eyebrow" label="Small label" />
        <Text path="about.title" label="Title" />
        <Text path="about.intro" label="Intro" multiline rows={3} />
        <StringList
          path="about.story"
          label="Story paragraphs"
          max={8}
          multiline
        />
        <Media path="about.image" label="Image" maxW={1400} />
        <Text path="about.imageAlt" label="Image description" />
      </Group>
      <Group title="Values">
        <List
          path="about.values"
          label="Values"
          max={6}
          make={() => ({ title: "", text: "" })}
          title={(it) => it.title || "New value"}
        >
          {(p) => (
            <>
              <Text path={`${p}.title`} label="Title" />
              <Text path={`${p}.text`} label="Text" multiline rows={2} />
            </>
          )}
        </List>
      </Group>
    </>
  );
}

function Contact() {
  return (
    <>
      <Group title="Contact page">
        <Text path="contact.eyebrow" label="Small label" />
        <Text path="contact.title" label="Title" />
        <Text path="contact.text" label="Text" multiline rows={2} />
      </Group>
      <Group
        title="Contact form"
        hint="The form opens WhatsApp with the visitor's details. Nothing is stored."
      >
        <Text path="contact.form.name" label="Name field" />
        <Text path="contact.form.phone" label="Phone field" />
        <Text path="contact.form.service" label="Service field" />
        <StringList
          path="contact.form.services"
          label="Service options"
          max={12}
        />
        <Text path="contact.form.area" label="Unit field" />
        <Text path="contact.form.message" label="Message field" />
        <Text path="contact.form.submit" label="Button text" />
        <Text
          path="contact.form.note"
          label="Note under the button"
          multiline
          rows={2}
        />
      </Group>
    </>
  );
}

function Footer() {
  return (
    <Group title="Footer">
      <Text path="footer.blurb" label="About text" multiline rows={2} />
      <Text path="footer.servicesTitle" label="Services column title" />
      <Text path="footer.linksTitle" label="Links column title" />
      <Text path="footer.contactTitle" label="Contact column title" />
      <Text path="footer.areasTitle" label="Areas title" />
      <Text path="footer.legal" label="Copyright text" />
    </Group>
  );
}

function FontPick({ path, label, fallback, options = FONT_OPTIONS }) {
  const { get, set } = useEd();
  const v = get(path) ?? fallback;
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-ink/70">
        {label}
      </span>
      <select
        className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm"
        value={v}
        onChange={(e) => set(path, e.target.value)}
      >
        {options.map((f) => (
          <option key={f.key} value={f.key}>
            {f.label} ({f.kind})
          </option>
        ))}
      </select>
    </label>
  );
}

function Fonts() {
  const { get } = useEd();
  const h = get("theme.headingFont") ?? DEFAULT_THEME.headingFont;
  const b = get("theme.bodyFont") ?? DEFAULT_THEME.bodyFont;
  const ah = get("theme.arHeadingFont") ?? DEFAULT_AR_THEME.arHeadingFont;
  const ab = get("theme.arBodyFont") ?? DEFAULT_AR_THEME.arBodyFont;
  return (
    <>
      <Group
        title="English fonts"
        hint="Pick one font for headings and one for body text. This applies to the English website."
      >
        <FontPick
          path="theme.headingFont"
          label="Headings font"
          fallback={DEFAULT_THEME.headingFont}
        />
        <FontPick
          path="theme.bodyFont"
          label="Body text font"
          fallback={DEFAULT_THEME.bodyFont}
        />
      </Group>
      <Group title="English preview">
        <div className="rounded-2xl border border-line bg-white p-5">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700"
            style={{ fontFamily: `var(${fontVar(b)})` }}
          >
            Interior design & finishing
          </p>
          <h4
            className="mt-2 text-4xl font-semibold leading-tight"
            style={{ fontFamily: `var(${fontVar(h)})` }}
          >
            Quiet luxury, built with precision.
          </h4>
          <p
            className="mt-3 max-w-md text-sm leading-relaxed text-ink/70"
            style={{ fontFamily: `var(${fontVar(b)})` }}
          >
            From the first site visit to the day you receive your keys: design,
            a clear bill of quantities and daily supervised execution.
          </p>
        </div>
        <p className="text-[11px] text-ink/50">
          Some fonts look best only in capitals or at larger sizes. Check the
          website after saving.
        </p>
      </Group>

      <Group
        title="Arabic fonts"
        hint="Applies to the Arabic website (pages under /ar). For a lighter, more elegant look try El Messiri or Noto Kufi Arabic for headings."
      >
        <FontPick
          path="theme.arHeadingFont"
          label="Arabic headings font"
          fallback={DEFAULT_AR_THEME.arHeadingFont}
          options={ARABIC_FONT_OPTIONS}
        />
        <FontPick
          path="theme.arBodyFont"
          label="Arabic body text font"
          fallback={DEFAULT_AR_THEME.arBodyFont}
          options={ARABIC_FONT_OPTIONS}
        />
      </Group>
      <Group title="Arabic preview">
        <div dir="rtl" className="rounded-2xl border border-line bg-white p-5">
          <p
            className="text-xs font-bold text-gold-700"
            style={{ fontFamily: `var(${arFontVar(ab)})` }}
          >
            تصميم داخلي وتشطيب فاخر
          </p>
          <h4
            className="mt-2 text-4xl leading-tight"
            style={{ fontFamily: `var(${arFontVar(ah)})`, fontWeight: 500 }}
          >
            منازل حقيقية، صممناها وسلمناها
          </h4>
          <p
            className="mt-3 max-w-md text-sm leading-loose text-ink/70"
            style={{ fontFamily: `var(${arFontVar(ab)})` }}
          >
            من أول زيارة للموقع لحد يوم استلام المفتاح: تصميم، ومقايسة واضحة،
            وتنفيذ بإشراف هندسي يومي.
          </p>
        </div>
        <p className="text-[11px] text-ink/50">
          The fonts are shared by the whole Arabic website. Save, then check a
          page under /ar.
        </p>
      </Group>
    </>
  );
}

function Languages() {
  const { get, hasAr, createAr } = useEd();
  const on = Boolean(get("i18n.arabicEnabled"));
  return (
    <>
      <Group
        title="Arabic version"
        hint="Add an Arabic version of the whole website (right-to-left, pages under /ar). You can turn it off at any time without losing what you wrote."
      >
        <Check
          path="i18n.arabicEnabled"
          label="Show the Arabic version on the website (adds a language button in the menu)"
        />
        {on && !hasAr && (
          <p className="rounded-xl bg-amber-100 p-3 text-xs font-medium text-amber-900">
            Arabic is on, but you have not created the Arabic content yet.
            Visitors will see English text with Arabic labels. Create it below,
            then translate.
          </p>
        )}
        {!on && hasAr && (
          <p className="rounded-xl bg-sand p-3 text-xs text-ink/70">
            Arabic is off. The Arabic pages are hidden, and your Arabic content
            is saved and ready for when you turn it on.
          </p>
        )}
      </Group>
      <Group
        title={hasAr ? "Edit the Arabic content" : "Create the Arabic content"}
      >
        {hasAr ? (
          <p className="text-sm text-ink/75">
            Use the <b>English | العربية</b> buttons at the top of the dashboard
            to switch between languages. Every section works the same way in
            both.
          </p>
        ) : (
          <>
            <p className="text-sm text-ink/75">
              This makes a copy of your English content with the Arabic menu,
              buttons and section titles already written. Then you translate the
              rest (projects, prices, articles…) from each section. Nothing is
              shown to visitors until you turn Arabic on.
            </p>
            <button
              type="button"
              onClick={createAr}
              className="press rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-ivory"
            >
              Create the Arabic version
            </button>
          </>
        )}
        <ul className="list-disc space-y-1 ps-5 text-xs text-ink/60">
          <li>
            Phone, email, social icons and the logo are shared. Change them once
            in English.
          </li>
          <li>
            Keep the "page address" of each project and article the same in both
            languages, so the language button finds the matching page.
          </li>
          <li>
            Anything you add in English (a new project or article) must also be
            added in Arabic to appear there.
          </li>
        </ul>
      </Group>
    </>
  );
}

function ColorField({ k, label, hint }) {
  const { get, set } = useEd();
  const colors = resolveColors(get("theme.colors"));
  const v = colors[k];
  const [draft, setDraft] = useState(v);
  useEffect(() => setDraft(v), [v]);
  // أول تعديل بيثبّت كل الألوان، فكل لون يبقى مستقل بعد كده
  const commit = (x) => {
    setDraft(x);
    if (isHex(x)) set("theme.colors", { ...colors, [k]: x.toLowerCase() });
  };
  return (
    <div className="flex items-center gap-3">
      <input
        type="color"
        aria-label={label}
        value={isHex(v) ? v : "#000000"}
        onChange={(e) => commit(e.target.value)}
        className="h-11 w-14 shrink-0 cursor-pointer rounded-lg border border-line bg-white p-1"
      />
      <label className="min-w-0 flex-1">
        <span className="mb-1 block text-xs font-semibold text-ink/70">
          {label}
        </span>
        <input
          value={draft}
          onChange={(e) => commit(e.target.value)}
          maxLength={7}
          spellCheck={false}
          className="w-full rounded-xl border border-line bg-white px-3 py-2 font-mono text-sm uppercase outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30"
        />
        {hint && (
          <span className="mt-1 block text-[11px] text-ink/50">{hint}</span>
        )}
      </label>
    </div>
  );
}

function Badge({ ratio, label }) {
  const ok = ratio >= 4.5;
  return (
    <li
      className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-xs ${ok ? "bg-green-100 text-green-900" : "bg-red-100 text-red-900"}`}
    >
      <span>{label}</span>
      <b>
        {ratio.toFixed(1)} : 1 {ok ? "✓ readable" : "⚠ hard to read"}
      </b>
    </li>
  );
}

function Colors() {
  const { get, set } = useEd();
  const c = resolveColors(get("theme.colors"));
  return (
    <>
      <Group
        title="Colour presets"
        hint="Start from a ready palette, then fine-tune each part below. Changes apply to both languages after you save."
      >
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => set("theme.colors", resolveColors(p.colors))}
              className="press flex items-center gap-2 rounded-full border border-ink/20 bg-white px-3.5 py-2 text-xs font-bold hover:bg-sand"
            >
              <span className="flex">
                {["background", "dark", "accent"].map((k) => (
                  <span
                    key={k}
                    className="-ms-1 h-4 w-4 rounded-full border border-white first:ms-0"
                    style={{ background: resolveColors(p.colors)[k] }}
                  />
                ))}
              </span>
              {p.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => set("theme.colors", undefined)}
            className="press rounded-full border border-ink/20 px-3.5 py-2 text-xs font-bold hover:bg-sand"
          >
            Reset to original
          </button>
        </div>
      </Group>

      {COLOR_GROUPS.map((g) => (
        <Group key={g.title} title={g.title} hint={g.hint}>
          {g.fields.map((f) => (
            <ColorField key={f.key} k={f.key} label={f.label} hint={f.hint} />
          ))}
        </Group>
      ))}

      <Group
        title="Readability check"
        hint="Text should stay above 4.5 : 1 against its background to be comfortable to read."
      >
        <ul className="space-y-2">
          <Badge
            ratio={contrast(c.text, c.background)}
            label="Text on the page background"
          />
          <Badge
            ratio={contrast(c.text, c.soft)}
            label="Text on soft sections"
          />
          <Badge ratio={contrast(c.text, c.card)} label="Text on cards" />
          <Badge
            ratio={contrast(c.accentText, c.background)}
            label="Accent text on the page background"
          />
          <Badge
            ratio={contrast(c.buttonText, c.button)}
            label="Main button text"
          />
          <Badge
            ratio={contrast(c.onAccent, c.accent)}
            label="Text on accent buttons"
          />
          <Badge
            ratio={contrast(c.headerText, c.headerBg)}
            label="Header text"
          />
          <Badge
            ratio={contrast(c.heroText, c.heroOverlay)}
            label="Text over the first-screen video"
          />
          <Badge ratio={contrast(c.bannerText, c.dark)} label="Banner text" />
          <Badge ratio={contrast(c.footerText, c.footer)} label="Footer text" />
          <Badge
            ratio={contrast(c.footerAccent, c.footer)}
            label="Footer highlights"
          />
        </ul>
      </Group>

      <Group title="Preview">
        <div
          className="overflow-hidden rounded-2xl border"
          style={{ background: c.background, borderColor: c.border }}
        >
          <div
            className="flex items-center justify-between px-4 py-3 text-xs font-bold"
            style={{
              background: c.headerBg,
              color: c.headerText,
              borderBottom: `1px solid ${c.border}`,
            }}
          >
            <span>Menu bar</span>
            <span
              className="rounded-full px-3 py-1"
              style={{ background: c.button, color: c.buttonText }}
            >
              Book
            </span>
          </div>
          <div className="p-5">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: c.accentText }}
            >
              Interior design
            </p>
            <h4
              className="mt-2 font-display text-3xl font-semibold"
              style={{ color: c.text }}
            >
              Quiet luxury, built with precision.
            </h4>
            <p className="mt-2 text-sm" style={{ color: c.text, opacity: 0.7 }}>
              From the first visit to the day you receive your keys.
            </p>
            <span
              className="mt-4 inline-block rounded-full px-5 py-2 text-xs font-bold"
              style={{ background: c.accent, color: c.onAccent }}
            >
              Chat on WhatsApp
            </span>
          </div>
          <div className="p-4" style={{ background: c.soft }}>
            <div
              className="rounded-xl p-3 text-sm"
              style={{
                background: c.card,
                color: c.text,
                border: `1px solid ${c.border}`,
              }}
            >
              A soft section with a card
            </div>
          </div>
          <div
            className="p-5 text-center"
            style={{ background: c.dark, color: c.bannerText }}
          >
            <p className="font-display text-xl">
              Have a unit that needs finishing?
            </p>
          </div>
          <div
            className="p-4 text-center text-xs"
            style={{ background: c.footer, color: c.footerText }}
          >
            <b style={{ color: c.footerAccent }}>EXPLORE</b> · Footer
          </div>
        </div>
      </Group>
    </>
  );
}
const UI_LABELS = [
  ["skip", "Skip-to-content link"],
  ["home", '"Home" button (404 page)'],
  ["projects", '"Projects" button (404 page)'],
  ["notFoundTitle", "404 page title"],
  ["notFoundText", "404 page text"],
  ["mostChosen", "Badge on the highlighted price level"],
  ["journalBack", "Back link on an article"],
  ["moreJournal", "Title above more articles"],
  ["moreProjects", "Project navigation (accessibility)"],
  ["fType", "Project detail: Type"],
  ["fLocation", "Project detail: Location"],
  ["fArea", "Project detail: Area"],
  ["fScope", "Project detail: Scope"],
  ["fDuration", "Project detail: Duration"],
  ["fStatus", "Project detail: Status"],
  ["cWhatsapp", "Contact page: WhatsApp"],
  ["cPhone", "Contact page: Phone"],
  ["cEmail", "Contact page: Email"],
  ["cStudio", "Contact page: Studio"],
  ["cHours", "Contact page: Hours"],
  ["formError", "Contact form: error message"],
  ["waHello", "WhatsApp message: greeting ({name} = visitor name)"],
  ["waPhone", "WhatsApp message: Phone"],
  ["waService", "WhatsApp message: Service"],
  ["waUnit", "WhatsApp message: Unit"],
  ["waNotes", "WhatsApp message: Notes"],
  ["langSwitch", "Language button text"],
];

function UiLabels() {
  return (
    <Group
      title="Small labels"
      hint="Short texts used around the website. Edit them separately for each language."
    >
      {UI_LABELS.map(([k, label]) => (
        <Text key={k} path={`ui.${k}`} label={label} />
      ))}
    </Group>
  );
}

function AssistantSettings() {
  return (
    <>
      <Group
        title="Assistant robot"
        hint="A small engineer robot that follows visitors on every page. Visitors can drag it anywhere on the screen."
      >
        <Check path="assistant.enabled" label="Show the robot on the website" />
        <Text path="assistant.name" label="Robot name" />
        <Text
          path="assistant.greeting"
          label="Greeting (shown when the website opens)"
        />
        <Text path="assistant.hint" label="Greeting second line" />
        <Text path="assistant.menuTitle" label="Small title above the menu" />
        <Pick
          path="assistant.side"
          label="Starts on the"
          options={["right", "left"]}
        />
        <Num
          path="assistant.top"
          label="Starting height (% from the top)"
          min={5}
          max={95}
        />
        <Check
          path="assistant.hideOnHero"
          label="Hide it while the visitor scrolls through the first-screen video"
        />
      </Group>
      <Group
        title="Menu bubbles"
        hint="What appears around the robot when it is tapped. Use #whatsapp as the link to open WhatsApp."
      >
        <List
          path="assistant.items"
          label="Bubbles"
          max={8}
          make={() => ({ label: "", href: "/" })}
          title={(it) => it.label || "New bubble"}
        >
          {(p) => (
            <>
              <Text path={`${p}.label`} label="Text" />
              <Text
                path={`${p}.href`}
                label="Link"
                hint="Examples: /services, /contact, #whatsapp, https://…"
              />
            </>
          )}
        </List>
      </Group>
    </>
  );
}
function ContactButtons() {
  return (
    <Group
      title="Contact buttons"
      hint="Round buttons fixed on the corner of every page: WhatsApp (opens the chat directly) and an optional call button under it. The numbers come from General & contact."
    >
      <Check
        path="fab.enabled"
        label="Show the contact buttons on the website"
      />
      <Check
        path="fab.call"
        label="Show the call button under the WhatsApp button"
      />
      <Pick
        path="fab.side"
        label="Side of the screen"
        options={["right", "left"]}
      />
      <Text
        path="fab.message"
        label="WhatsApp message (already typed when the visitor opens the chat)"
        multiline
        rows={2}
      />
      <Text
        path="fab.whatsappLabel"
        label="WhatsApp button name (for screen readers)"
      />
      <Text
        path="fab.callLabel"
        label="Call button name (for screen readers)"
      />
    </Group>
  );
}
export const SECTIONS = [
  { id: "general", label: "General & contact", Comp: General },
  { id: "languages", label: "Languages (Arabic)", Comp: Languages },
  { id: "colors", label: "Colours", Comp: Colors },
  { id: "header", label: "Header & menu", Comp: Header },
  { id: "seo", label: "Page titles (SEO)", Comp: PageSeo },
  { id: "hero", label: "Home: first screen", Comp: HomeHero },
  { id: "home", label: "Home: sections", Comp: HomeSections },
  { id: "services", label: "Services", Comp: Services },
  { id: "projects", label: "Projects", Comp: Projects },
  { id: "testimonials", label: "Testimonials", Comp: Testimonials },
  { id: "process", label: "How we work", Comp: Process },
  { id: "pricing", label: "Pricing", Comp: Pricing },
  { id: "faq", label: "FAQ", Comp: Faq },
  { id: "journal", label: "Journal (blog)", Comp: Journal },
  { id: "about", label: "About", Comp: About },
  { id: "contact", label: "Contact page", Comp: Contact },
  { id: "footer", label: "Footer", Comp: Footer },
  { id: "labels", label: "Small labels", Comp: UiLabels },
  { id: "contactfab", label: "Contact buttons", Comp: ContactButtons },
  { id: "fonts", label: "Fonts", Comp: Fonts },
  { id: "storage", label: "Media storage", Comp: StoragePanel },
];
