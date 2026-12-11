import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import ProcessSteps from '@/components/ProcessSteps';
import BlogPreview from '@/components/BlogPreview';
import FaqSection from '@/components/FaqSection';
import CtaBand from '@/components/CtaBand';
import { getContent } from '@/lib/content';
import { metaFor } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = await metaFor('home', lang);
  return { ...m, title: { absolute: m.title } };
}

export default async function Home({ params }) {
  const { lang } = await params;
  const { home, site } = await getContent(lang);
  return (
    <>
      <Hero hero={home.hero} site={site} />
      <Stats lang={lang} />
      <ServicesSection lang={lang} />
      <ProjectsSection lang={lang} />
      <WhyUs lang={lang} />
      <Testimonials lang={lang} />
      <ProcessSteps bg="bg-transparent" lang={lang} />
      <BlogPreview lang={lang} />
      <FaqSection lang={lang} />
      <CtaBand lang={lang} />
    </>
  );
}
