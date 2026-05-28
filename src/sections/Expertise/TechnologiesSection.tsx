import SectionTitle from "../../components/SectionTitle";
import { technologiesData } from "../../data/technologiesData";
import { SectionWrapper } from "../../components/SectionWarpper";

const TechnologiesSection = () => {
  return (
    <SectionWrapper>
      <SectionTitle
        subtitle="Skills"
        title="Technologies & Tools"
        description="A curated stack of modern technologies and tools that power exceptional digital experiences."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {technologiesData.map((tech) => {
          const Icon = tech.icon;

          return (
            <div
              key={tech.name}
              className={`h-24 glass-card rounded-xl flex items-center justify-center group transition-all duration-300 cursor-default ${tech.bg}`}
            >
              <div className="flex flex-col items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                <Icon size={28} className="text-white" />
                <span className="text-xs font-mono font-medium text-white">
                  {tech.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default TechnologiesSection;