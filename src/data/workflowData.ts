import { Search, PenTool, Braces, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface WorkflowItem {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const workflowData: WorkflowItem[] = [
  {
    id: 1,
    title: "Discovery & Strategy",
    description:
      "Research, User Mapping, and Technical Discovery to align project goals.",
    icon: Search,
  },
  {
    id: 2,
    title: "UX & Design Systems",
    description:
      "Wireframing, UI Prototyping, and Brand Alignment for visual consistency.",
    icon: PenTool,
  },
  {
    id: 3,
    title: "Development",
    description:
      "Clean code, React/Next.js implementation, and Speed Optimization.",
    icon: Braces,
  },
  {
    id: 4,
    title: "Testing & Launch",
    description:
      "QA, SEO audit, and seamless deployment to production environment.",
    icon: Rocket,
  },
];