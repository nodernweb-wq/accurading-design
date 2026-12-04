// =====================================================================
//  كل محتوى الموقع هنا (نصوص، صور، لينكات، أسعار، مقالات، مشروعات).
//  ⚠️ كل النصوص والأرقام عينات. غيّر أي حاجة عليها [REPLACE] بالمعلومات
//  الحقيقية قبل النشر (الأسعار، الضمان، التقييمات، الأرقام، التواصل).
//  الصور: حطها في public/images بنفس الأسماء، أو غيّر الأسماء من هنا.
// =====================================================================
const img = (f) => `/images/${f}`;

/* ---------------- Site ---------------- */
export const site = {
  name: 'Accurading Design',
  shortName: 'Accurading',
  tagline: 'Interior design & luxury finishing',
  url: 'https://accurading-design.com', // [REPLACE]
  description:
    'Accurading Design is an interior design and luxury finishing studio. We design, build and manage apartments and villas from first concept to final handover.', // [REPLACE]
  keywords: ['interior design', 'luxury finishing', 'apartment finishing', 'villa design', 'turnkey interiors', 'Accurading Design'],
  email: 'hello@accurading-design.com', // [REPLACE]
  phone: '+20 100 000 0000', // [REPLACE]
  wa: '201000000000', // [REPLACE] رقم واتساب بالصيغة الدولية بدون +
  address: 'Cairo, Egypt', // [REPLACE]
  hours: 'Sun – Thu: 9 AM – 5 PM · Fri & Sat: Closed', // [REPLACE]
  areas: ['New Cairo', 'Fifth Settlement', 'Sheikh Zayed', '6th of October'], // [REPLACE]
  socials: {
    instagram: 'https://www.instagram.com/', // [REPLACE]
    facebook: 'https://www.facebook.com/', // [REPLACE]
  },
  logo: img('logo.png'),
  seo: { og: img('seo/og.jpg'), favicon: img('seo/favicon.png'), apple: img('seo/apple-touch-icon.png') },
};
export const waLink = (text = "Hello, I'd like to talk about my project.") =>
  `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Projects' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Journal' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];
export const headerCta = { label: 'Book a consultation', href: '/contact' };

/* ---------------- SEO لكل صفحة ---------------- */
export const pages = {
  home: { path: '/', title: 'Accurading Design | Interior Design & Luxury Finishing', description: site.description },
  services: { path: '/services', title: 'Services', description: 'Interior design, luxury finishing, furniture and joinery, and full project management under one roof.' },
  portfolio: { path: '/portfolio', title: 'Projects', description: 'A selection of apartments and villas designed and delivered by Accurading Design.' },
  pricing: { path: '/pricing', title: 'Pricing', description: 'Transparent pricing for design and finishing, with clear levels to match your budget.' },
  blog: { path: '/blog', title: 'Journal', description: 'Guides on finishing, materials, budgeting and design from the Accurading Design team.' },
  about: { path: '/about', title: 'About', description: 'Meet the studio behind Accurading Design and how we work.' },
  contact: { path: '/contact', title: 'Contact', description: 'Book a site visit or send us your project details.' },
};

/* ---------------- Home ---------------- */
export const home = {
  hero: {
    eyebrow: 'Interior design & luxury finishing',
    title: ['Quiet luxury,', 'built with precision.'],
    text: 'From the first site visit to the day you receive your keys: design, a clear bill of quantities, daily-supervised execution and a written warranty.', // [REPLACE]
    primaryCta: { label: 'Chat on WhatsApp' }, // بيفتح واتساب
    secondaryCta: { label: 'View our projects', href: '/portfolio' },
    image: img('hero.jpg'),
    imageAlt: 'A finished living room designed by Accurading Design',
    badge: { title: 'Design + build', text: 'One team, one point of contact' },
  },
  stats: [ // [REPLACE]
    { value: '12 months', label: 'Written warranty' },
    { value: 'Full BOQ', label: 'Quantities before work starts' },
    { value: '1 manager', label: 'Responsible for your project' },
    { value: '4–6 months', label: 'Typical delivery time' },
  ],
  services: { eyebrow: 'Services', title: 'Everything your home needs, under one roof', link: { label: 'All services', href: '/services' } },
  projects: { eyebrow: 'Projects', title: 'Real homes, designed and delivered by us', link: { label: 'All projects', href: '/portfolio' } },
  testimonials: { eyebrow: 'Testimonials', title: 'What our clients say' },
  process: { eyebrow: 'How we work', title: 'Four clear steps from visit to keys' },
  why: {
    eyebrow: 'Why us',
    title: 'Real luxury is in the details nobody sees',
    image: img('why.jpg'),
    imageAlt: 'Close-up of finishing details in an Accurading Design project',
    points: [ // [REPLACE]
      'Transparent pricing: a bill of quantities with items, quantities and materials before you commit.',
      'Daily engineering supervision with photo progress reports, so you always know where we are.',
      'Specialised crews for every trade: gypsum, painting, electrical, joinery and kitchens.',
      'A written warranty against execution defects.',
    ],
    link: { label: 'Pricing & finishing levels', href: '/pricing' },
  },
  blog: { eyebrow: 'Journal', title: 'A guide before you finish', link: { label: 'All articles', href: '/blog' } },
  faq: { eyebrow: 'FAQ', title: 'Before you contact us' },
  cta: {
    title: 'Have a unit that needs finishing?',
    text: 'Send us the area and location. We will book a site visit and come back with a concept and a clear bill of quantities.',
    whatsapp: 'Chat on WhatsApp',
    contact: { label: 'Book a consultation', href: '/contact' },
  },
};

/* ---------------- Services ---------------- */
// icon: design | finishing | furniture | management
export const services = [
  {
    id: 'design', icon: 'design', title: 'Interior Design',
    short: '2D and 3D design that starts from how you live: space planning, lighting, materials and colour.',
    long: 'We start from your lifestyle, not from a catalogue. You receive a complete design package: layouts, 3D visuals, material boards and execution drawings that are ready for the site.',
    points: ['Space planning and layouts', '3D visualisation', 'Lighting and electrical plans', 'Material and colour selection', 'Execution drawings'],
    image: img('services/design.jpg'),
  },
  {
    id: 'finishing', icon: 'finishing', title: 'Luxury Finishing',
    short: 'From first fix to handover: electrical, plumbing, HVAC, gypsum, plastering, painting, flooring and walls.',
    long: 'Complete finishing with selected materials and daily engineering supervision. Every trade is handled by a specialised crew and checked before the next stage starts.',
    points: ['First fix: electrical, plumbing, HVAC', 'Gypsum board, plastering and painting', 'Flooring and wall finishes', 'Doors, windows and aluminium', 'Final snagging and handover'],
    image: img('services/finishing.jpg'),
  },
  {
    id: 'furniture', icon: 'furniture', title: 'Furniture & Decor',
    short: 'Furniture and fittings made to measure: kitchens, wardrobes, joinery, decor and the final accessories.',
    long: 'Custom pieces designed for the exact dimensions of your space, so the joinery, lighting and furniture all look like one idea.',
    points: ['Custom kitchens', 'Wardrobes and dressing rooms', 'Joinery and wall panelling', 'Loose furniture and decor', 'Curtains and accessories'],
    image: img('services/furniture.jpg'),
  },
  {
    id: 'management', icon: 'management', title: 'Project Management',
    short: 'One project manager responsible for schedule, cost and quality, with regular photo reports.',
    long: 'You should not have to manage ten contractors. One manager owns the schedule, the budget and the quality, and reports to you with photos at every milestone.',
    points: ['One accountable project manager', 'Written schedule and milestones', 'Cost control against the BOQ', 'Regular photo reports', 'Contractor and supplier coordination'],
    image: img('services/management.jpg'),
  },
];

/* ---------------- Projects ---------------- */
const gallery = (slug) => [1, 2, 3].map((n) => img(`projects/${slug}-${n}.jpg`));
export const projects = [ // [REPLACE] كل المشروعات عينات
  { slug: 'the-penthouse', title: 'The Penthouse', type: 'Apartment', location: 'New Cairo', area: '198 m²', scope: 'Design & finishing', status: 'Delivered', duration: '5 months',
    summary: 'A bright penthouse with open living spaces, warm timber and brushed brass details.', image: img('projects/the-penthouse.jpg'), gallery: gallery('the-penthouse') },
  { slug: 'garden-villa', title: 'Garden Villa', type: 'Villa', location: 'Sheikh Zayed', area: '420 m²', scope: 'Design & finishing', status: 'Delivered', duration: '8 months',
    summary: 'A family villa that opens to the garden, with a calm palette and generous natural light.', image: img('projects/garden-villa.jpg'), gallery: gallery('garden-villa') },
  { slug: 'modern-apartment', title: 'Modern Apartment', type: 'Apartment', location: 'Fifth Settlement', area: '185 m²', scope: 'Design & finishing', status: 'Delivered', duration: '5 months',
    summary: 'Clean lines, concealed storage and layered lighting in a compact family apartment.', image: img('projects/modern-apartment.jpg'), gallery: gallery('modern-apartment') },
  { slug: 'family-duplex', title: 'Family Duplex', type: 'Duplex', location: 'New Cairo', area: '260 m²', scope: '3D design & full finishing', status: 'Final handover', duration: '6 months',
    summary: 'A two-level home planned around a double-height living room and a custom staircase.', image: img('projects/family-duplex.jpg'), gallery: gallery('family-duplex') },
  { slug: 'townhouse-lounge', title: 'Townhouse Lounge', type: 'Townhouse', location: '6th of October', area: '300 m²', scope: '3D design', status: 'Design phase', duration: 'In design',
    summary: 'A layered lounge with a feature wall, concealed lighting and tactile natural materials.', image: img('projects/townhouse-lounge.jpg'), gallery: gallery('townhouse-lounge') },
  { slug: 'studio-loft', title: 'Studio Loft', type: 'Apartment', location: 'Cairo', area: '110 m²', scope: 'Design & finishing', status: 'Delivered', duration: '4 months',
    summary: 'A compact loft where joinery does the heavy lifting and every square metre earns its place.', image: img('projects/studio-loft.jpg'), gallery: gallery('studio-loft') },
];

/* ---------------- Testimonials ---------------- */
export const testimonials = [ // [REPLACE] بتقييمات العملاء الحقيقية فقط
  { name: 'Client name', project: 'Apartment, New Cairo', text: 'Replace this with a real client review. Keep it short and specific: what they valued and how the project went.' },
  { name: 'Client name', project: 'Villa, Sheikh Zayed', text: 'Replace this with a real client review. Keep it short and specific: what they valued and how the project went.' },
  { name: 'Client name', project: 'Duplex, New Cairo', text: 'Replace this with a real client review. Keep it short and specific: what they valued and how the project went.' },
];

/* ---------------- Process ---------------- */
export const process = [
  { title: 'We listen first', text: 'A site visit, and a conversation about how you live and what you want to spend.' },
  { title: 'Design and a clear BOQ', text: '3D design and a bill of quantities with items, quantities and materials, before you pay for any execution.' },
  { title: 'Execution under daily supervision', text: 'One project manager, a written schedule and photo reports at every stage.' },
  { title: 'Handover and warranty', text: 'A final walk-through together, followed by a written warranty against execution defects.' },
];

/* ---------------- Pricing ---------------- */
export const pricing = {
  intro: 'Prices depend on area, condition of the unit and the level of finishing. These figures are a starting guide; your exact price comes with a bill of quantities after the site visit.',
  tiers: [ // [REPLACE] كل الأرقام عينات
    { name: 'Premium', price: 'EGP X,XXX', unit: 'per m²', text: 'Quality finishing with well-chosen standard materials.', features: ['Space planning', 'Standard materials', 'Daily supervision', 'Written warranty'] },
    { name: 'Luxury', price: 'EGP XX,XXX', unit: 'per m²', text: 'Upgraded materials, custom joinery and a stronger lighting plan.', features: ['3D design', 'Upgraded materials', 'Custom joinery', 'Lighting design', 'Written warranty'], featured: true },
    { name: 'Signature', price: 'EGP XX,XXX', unit: 'per m²', text: 'Our highest level: bespoke details and imported materials.', features: ['Full design package', 'Bespoke details', 'Imported materials', 'Furniture and decor', 'Written warranty'] },
  ],
  designFee: { label: 'Interior design fee', price: 'EGP XXX', unit: 'per m²' },
  notes: ['Prices exclude furniture and appliances unless stated in your quotation.', 'The final price is confirmed in a written bill of quantities.'],
  cta: { title: 'Want an exact number?', text: 'Send us your unit details and we will prepare a quotation.', button: 'Request a quotation' },
};

/* ---------------- FAQ ---------------- */
export const faqs = [ // [REPLACE]
  { q: 'Which areas do you work in?', a: 'Mainly New Cairo, Fifth Settlement, Sheikh Zayed and 6th of October, including projects inside major compounds.' },
  { q: 'How much does design cost?', a: 'Design fees are charged per square metre, and execution is priced per level of finishing. See the pricing page for a starting guide, then we send an exact quotation after the site visit.' },
  { q: 'How long does execution take?', a: 'Typically 4 to 6 months depending on area, condition of the unit and finishing level. The schedule is written into your agreement.' },
  { q: 'Do you offer a warranty?', a: 'Yes. Every project includes a written warranty against execution defects.' },
  { q: 'Can you work inside a compound?', a: 'Yes. We handle the compound approvals and permits required before work starts.' },
];

/* ---------------- Blog ---------------- */
// body: { t: 'p' | 'h2' | 'ul', text | items }
export const posts = [ // [REPLACE] مقالات تجريبية
  { slug: 'apartment-finishing-stages', title: 'Apartment finishing stages, in the right order', date: '2026-10-02', readTime: '5 min read',
    excerpt: 'Finishing goes wrong when stages happen out of order. Here is the sequence we follow on every project.', image: img('blog/apartment-finishing-stages.jpg'),
    body: [
      { t: 'p', text: 'Most delays and extra costs come from doing trades in the wrong order. A clear sequence protects both your schedule and your budget.' },
      { t: 'h2', text: '1. Design and approvals' },
      { t: 'p', text: 'Lock the layout, lighting and materials before any demolition. Changes on paper cost nothing; changes on site cost a lot.' },
      { t: 'h2', text: '2. First fix' },
      { t: 'ul', items: ['Demolition and masonry', 'Electrical, plumbing and HVAC routes', 'Testing before closing walls'] },
      { t: 'h2', text: '3. Surfaces' },
      { t: 'p', text: 'Plastering, gypsum ceilings and waterproofing come next, followed by flooring and wall finishes.' },
      { t: 'h2', text: '4. Final fix and snagging' },
      { t: 'p', text: 'Painting, doors, joinery, sanitary ware and lighting are installed last, then the whole unit is inspected item by item.' },
    ] },
  { slug: 'choosing-finishing-level', title: 'How to choose your finishing level', date: '2026-09-18', readTime: '4 min read',
    excerpt: 'Premium, luxury or signature? What actually changes between levels, and where your money matters most.', image: img('blog/choosing-finishing-level.jpg'),
    body: [
      { t: 'p', text: 'The right level is the one that puts the budget where you will notice it every day.' },
      { t: 'h2', text: 'Spend on what you touch' },
      { t: 'p', text: 'Flooring, kitchen, bathrooms and lighting shape daily life far more than decorative extras.' },
      { t: 'h2', text: 'Save where it is hidden' },
      { t: 'p', text: 'Standard materials behind finished surfaces are often fine, as long as the workmanship is right.' },
    ] },
  { slug: 'planning-your-budget', title: 'Planning your finishing budget without surprises', date: '2026-09-05', readTime: '4 min read',
    excerpt: 'A fixed bill of quantities, a contingency line and clear change rules keep the final cost close to the quote.', image: img('blog/planning-your-budget.jpg'),
    body: [
      { t: 'p', text: 'Surprises usually come from vague scope, not from bad luck.' },
      { t: 'ul', items: ['Ask for a bill of quantities with items and quantities', 'Add a contingency of 5–10%', 'Agree how changes are priced before work starts'] },
    ] },
  { slug: 'lighting-layers', title: 'Lighting in layers: the quiet secret of luxury interiors', date: '2026-08-21', readTime: '3 min read',
    excerpt: 'Ambient, task and accent lighting working together makes the same room feel completely different.', image: img('blog/lighting-layers.jpg'),
    body: [
      { t: 'p', text: 'A single ceiling light flattens a room. Layers give it depth.' },
      { t: 'ul', items: ['Ambient: soft general light', 'Task: where you read, cook or work', 'Accent: highlights for art, textures and niches'] },
    ] },
];

/* ---------------- About ---------------- */
export const about = {
  eyebrow: 'About us',
  title: 'A design studio that also builds',
  intro: 'Accurading Design brings design and execution into one team, so the room you approve on paper is the room you receive.', // [REPLACE]
  image: img('about.jpg'),
  imageAlt: 'The Accurading Design team at work on site',
  story: [ // [REPLACE]
    'We started with a simple frustration: beautiful designs that lost their quality once they reached the site. So we built a studio where the designers and the people who build sit at the same table.',
    'Today we design and deliver apartments and villas, with one project manager accountable for the schedule, the budget and the result.',
  ],
  values: [
    { title: 'Precision', text: 'Measured drawings, written quantities and checked work at every stage.' },
    { title: 'Transparency', text: 'You see the scope, the cost and the progress. No surprises.' },
    { title: 'Craft', text: 'Specialised crews and carefully chosen materials, down to the smallest detail.' },
  ],
};

/* ---------------- Contact ---------------- */
export const contact = {
  eyebrow: 'Contact',
  title: 'Tell us about your project',
  text: 'Send us your unit details. We reply on working days and book a site visit.',
  form: {
    name: 'Your name', phone: 'Phone number', service: 'What do you need?', area: 'Unit area and location', message: 'Anything else we should know?',
    services: ['Interior design', 'Luxury finishing', 'Furniture & decor', 'Full project management', 'Not sure yet'],
    submit: 'Send on WhatsApp',
    note: 'This opens WhatsApp with your details filled in. Nothing is stored on our website.',
  },
};

/* ---------------- Footer ---------------- */
export const footer = {
  blurb: 'Interior design, luxury finishing and project management for apartments and villas.',
  servicesTitle: 'Services', linksTitle: 'Explore', contactTitle: 'Contact', areasTitle: 'Areas we serve',
  legal: 'All rights reserved.',
};
