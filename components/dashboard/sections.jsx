"use client";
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
import { FONT_OPTIONS, DEFAULT_THEME, fontVar } from "@/lib/fontOptions";
import { buildGoogleFontsUrl } from "@/lib/googleFontUrl";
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

function General() {
  return (
    <>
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
        <Text
          path="site.url"
          label="Website address"
          placeholder="https://accuradingdesign.com"
        />
      </Group>
      <Group title="Contact & social">
        <Text path="site.email" label="Email" />
        <Text path="site.phone" label="Phone number" />
        <Text
          path="site.wa"
          label="WhatsApp number"
          hint="Digits only, with country code, no +. Example: 201055003322"
        />
        <Text path="site.address" label="Address" />
        <Text path="site.hours" label="Working hours" />
        <StringList path="site.areas" label="Areas you serve" max={20} />
        <Text
          path="site.socials.instagram"
          label="Instagram link"
          placeholder="https://…"
        />
        <Text
          path="site.socials.facebook"
          label="Facebook link"
          placeholder="https://…"
        />
      </Group>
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

function HomeHero() {
  return (
    <Group
      title="Home: first screen"
      hint="The scroll animation frames are part of the design and are managed by your developer. Everything written on top of it is editable here."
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
                label="Short description"
                multiline
                rows={3}
              />
              <Media path={`${p}.image`} label="Cover image" maxW={1600} />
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
              <Text
                path={`${p}.price`}
                label="Price"
                placeholder="EGP 12,000"
              />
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
        <Text path="pricing.designFee.price" label="Price" />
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

function FontPick({ path, customPath, label, fallback }) {
  const { get, set } = useEd();
  const v = get(path) ?? fallback;

  return (
    <div className="space-y-2">
      <label className="block">
        <span className="mb-1 block text-xs font-semibold text-ink/70">
          {label}
        </span>
        <select
          className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm"
          value={v}
          onChange={(e) => set(path, e.target.value)}
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f.key} value={f.key}>
              {f.label} {f.kind ? `(${f.kind})` : ""}
            </option>
          ))}
          <option value="custom">
            Custom Google Font (type any font name)
          </option>
        </select>
      </label>

      {v === "custom" && (
        <Text
          path={customPath}
          label="Exact Google Font name"
          placeholder="Example: Cairo or Plus Jakarta Sans"
          hint="Copy the exact font name from fonts.google.com"
        />
      )}
    </div>
  );
}

function Fonts() {
  const { get } = useEd();
  const hKey = get("theme.headingFont") ?? DEFAULT_THEME.headingFont;
  const bKey = get("theme.bodyFont") ?? DEFAULT_THEME.bodyFont;
  const hCustom = (get("theme.customHeadingFont") ?? "").trim();
  const bCustom = (get("theme.customBodyFont") ?? "").trim();

  const hFont =
    hKey === "custom" && hCustom
      ? `"${hCustom.replace(/"/g, "")}", sans-serif`
      : `var(${fontVar(hKey)})`;

  const bFont =
    bKey === "custom" && bCustom
      ? `"${bCustom.replace(/"/g, "")}", sans-serif`
      : `var(${fontVar(bKey)})`;

  const previewFontsUrl = buildGoogleFontsUrl([
    hKey === "custom" ? hCustom : "",
    bKey === "custom" ? bCustom : "",
  ]);

  return (
    <>
      {previewFontsUrl && <link rel="stylesheet" href={previewFontsUrl} />}
      <Group
        title="Fonts"
        hint="Pick one font for headings and one for body text. The change applies to the whole website after you save."
      >
        <FontPick
          path="theme.headingFont"
          customPath="theme.customHeadingFont"
          label="Headings font"
          fallback={DEFAULT_THEME.headingFont}
        />
        <FontPick
          path="theme.bodyFont"
          customPath="theme.customBodyFont"
          label="Body text font"
          fallback={DEFAULT_THEME.bodyFont}
        />
      </Group>
      <Group title="Preview">
        <div className="rounded-2xl border border-line bg-white p-5">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700"
            style={{ fontFamily: bFont }}
          >
            Interior design & finishing
          </p>
          <h4
            className="mt-2 text-4xl font-semibold leading-tight"
            style={{ fontFamily: hFont }}
          >
            Quiet luxury, built with precision.
          </h4>
          <p
            className="mt-3 max-w-md text-sm leading-relaxed text-ink/70"
            style={{ fontFamily: bFont }}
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
    </>
  );
}
export const SECTIONS = [
  { id: "general", label: "General & contact", Comp: General },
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
  { id: "fonts", label: "Fonts", Comp: Fonts },
  { id: "storage", label: "Media storage", Comp: StoragePanel },
];
