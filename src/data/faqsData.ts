export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: 1,
    question: "What is your typical project timeline?",
    answer: "Typically 4-8 weeks depending on complexity.",
  },
  {
    id: 2,
    question: "Do you offer post-launch support?",
    answer: "Yes, I provide ongoing maintenance and performance monitoring.",
  },
  {
    id: 3,
    question: "What technologies do you specialize in?",
    answer: "I focus on React, Next.js, TypeScript, and modern design systems.",
  },
  {
    id: 4,
    question: "How do we get started?",
    answer: "Use the Start a Project button to book an initial strategy call.",
  },
  {
    id: 5,
    question: "Do you work with global clients?",
    answer: "Yes, I work remotely with clients and agencies worldwide.",
  },
  {
    id: 6,
    question: "Can you help with brand identity?",
    answer: "Absolutely, I offer full-service design including logos and visual systems.",
  },
];