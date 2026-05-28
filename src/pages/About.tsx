import PhilosophySection from '../sections/About/PhilosophySection';
import PhilosophySection2 from '../sections/About/PhilosophySection2';
import CallToAction from '../sections/Home/CallToAction';
import { ctaData2 } from '../data/ctaData'; 
import PersonalSection from '../sections/About/PersonalSection';
import HeroSection from '../sections/About/HeroSection2';
import Journey from '../sections/About/Journey';

const About = () => {
    return (
        <div className="w-full flex flex-col gap-12 ">


            
            <HeroSection />
            <PhilosophySection />
            <Journey />
            {/* <PhilosophySection2 /> */}
            <PersonalSection />
            <CallToAction data={ctaData2} />
        </div>
    );
};

export default About;
