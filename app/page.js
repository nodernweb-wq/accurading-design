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

export async function generateMetadata() {
  const m = await metaFor('home');
  return { ...m, title: { absolute: m.title } };
}

export default async function Home() {
  const { home, site } = await getContent();
  return (
    <>
      <Hero hero={home.hero} site={site} />
      <Stats />
      <ServicesSection />
      <ProjectsSection />
      <WhyUs />
      <Testimonials />
      <ProcessSteps bg="bg-transparent" />
      <BlogPreview />
      <FaqSection />
      <CtaBand />
    </>
  );
}
