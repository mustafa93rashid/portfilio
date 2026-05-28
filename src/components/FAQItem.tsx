import { ChevronDown } from "lucide-react";
import type { FAQItem as FAQItemType } from "../data/faqsData";

interface FAQItemProps {
  item: FAQItemType;
}

const FAQItem = ({ item }: FAQItemProps) => {
  return (
    <details className="group overflow-hidden rounded-xl border border-border-dark bg-surface-dark/60 transition-all hover:border-primary/50 open:border-primary/50 open:bg-surface-dark/80">
      <summary className="flex cursor-pointer select-none items-center justify-between gap-4 p-6 font-medium text-white transition-colors">
        <span className="text-lg font-bold">{item.question}</span>

        <ChevronDown
          size={24}
          className="text-primary transition-transform duration-300 group-open:rotate-180"
        />
      </summary>

      <div className="border-t border-transparent px-6 pb-6 pt-0 leading-relaxed text-slate-400 group-open:border-border-dark/30 group-open:pt-4">
        {item.answer}
      </div>
    </details>
  );
};

export default FAQItem;