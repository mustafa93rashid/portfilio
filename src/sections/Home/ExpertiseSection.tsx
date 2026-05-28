import { useState } from "react";
import { expertiseData } from "../../data/expertiseData";
import SectionTitle from "../../components/SectionTitle";
import Button from "../../components/Button";
import GenericCard from "../../components/GenericCard";
import { SectionWrapper } from "../../components/SectionWarpper";
import { ChevronDown, ChevronUp } from "lucide-react";

const ExpertiseSection = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? expertiseData : expertiseData.slice(0, 3);

  return (
    <SectionWrapper>
      <SectionTitle
        subtitle="Capabilities"
        title="Technical & Strategic Expertise"
        description="Delivering comprehensive digital solutions from complex backend architecture to pixel-perfect frontend interactions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item) => {
          const Icon = item.icon;

          return (
            <GenericCard
              key={item.id}
              icon={<Icon size={28} />}
              title={item.title}
              description={item.description}
              tags={item.tags}
            />
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <Button size="md" onClick={() => setShowAll(!showAll)}>
          {showAll ? (
            <>
              <span className="hidden md:block pr-2">See Less</span> <ChevronUp />
            </>
          ) : (
            <>
              <span className="hidden md:block pr-2">See More</span> <ChevronDown />
            </>
          )}
        </Button>
      </div>
    </SectionWrapper>
  );
};

export default ExpertiseSection;
