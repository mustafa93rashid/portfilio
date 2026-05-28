import SectionTitle from "../../components/SectionTitle"
import { SectionWrapper } from "../../components/SectionWarpper"
import { experienceData } from "../../data/experienceData"
import TimelineItem from "./TimelineItem"

const Journey = () => {
    return (
        <SectionWrapper>

            <div className="relative">
                <SectionTitle
                    subtitle="Experience"
                    title="The Journey"
                    description="A timeline of my professional growth and key milestones."
                />
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2" />

                {experienceData.map((item) => (
                    <TimelineItem key={item.id} item={item} />
                ))}
            </div>
        </SectionWrapper>
    )
}

export default Journey