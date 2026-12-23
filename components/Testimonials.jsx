import { Quote } from "lucide-react";
import { getContent } from "@/lib/content";
import { Container, Heading, R } from "./ui";
import TestimonialsCarousel from "./TestimonialsCarousel";
export default async function Testimonials({ lang }) {
  const { home, testimonials } = await getContent(lang);
  const d = home.testimonials;
  return (
    <section className="bg-sand/50 py-16 md:py-24">
      <Container>
        <Heading eyebrow={d.eyebrow} title={d.title} center />
        <TestimonialsCarousel items={testimonials} />
      </Container>
    </section>
  );
}
