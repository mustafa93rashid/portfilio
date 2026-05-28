import SectionTitle from "../../components/SectionTitle";
import { SectionWrapper } from "../../components/SectionWarpper";
import Carousel from "../../components/slider/Carousel";
import TestimonialCard from "./TestimonialCard";
import { testimonialsData } from "../../data/testimonialsData";

const TestimonialsSection = () => {
  return (
    <SectionWrapper>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[80px]" />

      <div className="relative z-10">
        <SectionTitle
          subtitle="Testimonials"
          title="What Partners & Clients Say"
          description="Real results from global clients and agencies who have experienced the impact of strategic design and performance-driven development."
        />

        <Carousel
          items={testimonialsData}
          renderItem={(testimonial) => (
            <TestimonialCard testimonial={testimonial} />
          )}
        />
      </div>
    </SectionWrapper>
  );
};

export default TestimonialsSection;