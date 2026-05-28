import HeroSection from '../sections/Home/HeroSection';
import ExpertiseSection from '../sections/Home/ExpertiseSection';
import ProjectsSection from '../sections/Home/ProjectsSection';
import TestimonialsSection from '../sections/Testimonial/TestimonialsSection';
import FAQSection from '../sections/Home/FAQSection';
import CallToAction from '../sections/Home/CallToAction';
import { ctaData } from '../data/ctaData';

const Home = () => {
    return (
        <div className="w-full flex flex-col gap-24 ">
            <HeroSection />
            <ExpertiseSection />
            <ProjectsSection />
            <TestimonialsSection />
            <FAQSection />
            <CallToAction data={ctaData} />
        </div>
    );
};

export default Home;
