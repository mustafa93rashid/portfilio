
import ServicesSection from '../sections/Expertise/ServicesSection';
import TechnologiesSection from '../sections/Expertise/TechnologiesSection';
import CallToAction from '../sections/Home/CallToAction';
import { ctaData3 } from '../data/ctaData';
import WorkflowSection from '../sections/Expertise/WorkflowSection';
import Hero3 from '../sections/Expertise/Hero3';

const Expertise = () => {
    return (
        <div className="w-full flex flex-col gap-12 ">
            <Hero3 />
            <ServicesSection />
            <WorkflowSection />
            <TechnologiesSection />
            <CallToAction data={ctaData3} />
        </div>
    );
};

export default Expertise;
