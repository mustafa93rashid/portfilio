import { philosophyData } from "../../data/philosophyData";
import GenericCard from "../../components/GenericCard";
import SectionTitle from "../../components/SectionTitle";
import { SectionWrapper } from "../../components/SectionWarpper";

const PhilosophySection = () => {
  return (
    <SectionWrapper>
      <SectionTitle
        subtitle="My Values"
        title="The Philosophy"
        description="My core principles for building high-impact digital products."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {philosophyData.map((item) => {
          const Icon = item.icon;

          return (
            <GenericCard
              key={item.id}
              icon={<Icon size={28} />}
              title={item.title}
              description={item.description}
            />
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default PhilosophySection;