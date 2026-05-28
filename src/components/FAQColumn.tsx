import FAQItem from "./FAQItem";
import type { FAQItem as FAQItemType } from "../data/faqsData";

interface FAQColumnProps {
  items: FAQItemType[];
}

const FAQColumn = ({ items }: FAQColumnProps) => {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => (
        <FAQItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default FAQColumn;