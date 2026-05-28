import SectionTitle from "../../components/SectionTitle";
import { SectionWrapper } from "../../components/SectionWarpper";
import WorkflowCard from "../../components/WorkflowCard";
import { workflowData } from "../../data/workflowData";

const WorkflowSection = () => {
  return (
    <SectionWrapper>
      <SectionTitle
        subtitle="Workflow"
        title="The Strategic Process"
        description="Bridging the gap between aesthetic design and scalable code architecture. Delivering comprehensive digital solutions that look beautiful and perform flawlessly."
      />

      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="hidden lg:block absolute top-[2.5rem] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0" />

        {workflowData.map((item) => (
          <WorkflowCard key={item.id} item={item} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default WorkflowSection;