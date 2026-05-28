import PhilosophyCard from "../../components/PhilosophyCard";
import { philosophyData } from "../../data/philosophyData2";
import { SectionWrapper } from "../../components/SectionWarpper";

const PhilosophySection2 = () => {
  return (
    <SectionWrapper>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

        {philosophyData.map((item) => (
          <PhilosophyCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}

      </div>
    </SectionWrapper>
  );
};

export default PhilosophySection2;