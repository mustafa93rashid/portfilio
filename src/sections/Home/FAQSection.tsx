import SectionTitle from "../../components/SectionTitle";
import { SectionWrapper } from "../../components/SectionWarpper";
import FAQColumn from "../../components/FAQColumn";
import { faqsData } from "../../data/faqsData";

const FAQSection = () => {
  const midpoint = Math.ceil(faqsData.length / 2);

  const firstColumnItems = faqsData.slice(0, midpoint);
  const secondColumnItems = faqsData.slice(midpoint);

  return (
    <SectionWrapper>
      <SectionTitle
        subtitle="FAQ"
        title="Common Questions"
        description="Everything you need to know about my process, technologies, and how we can work together to achieve your business goals."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <FAQColumn items={firstColumnItems} />
        <FAQColumn items={secondColumnItems} />
      </div>
    </SectionWrapper>
  );
};

export default FAQSection;
