import { Code2, PenTool, Gauge, Brush } from 'lucide-react';

export const expertiseData = [
  {
    id: 1,
    title: 'Frontend Development',
    description:
      'Building scalable component systems with React, Next.js, and TypeScript. Focusing on maintainability and performance.',
    icon: Code2,
    tags: ['React', 'Next.js', 'Tailwind']
  },
  {
    id: 2,
    title: 'UI/UX & Strategy',
    description:
      'Designing intuitive and visually engaging user interfaces with a user-centered approach, including research, wireframing, high-fidelity prototyping in Figma, and conversion optimization.',
    icon: PenTool,
    tags: ['UI Design', 'Figma', 'Prototyping', 'User Testing']
  },
  {
    id: 3,
    title: 'Technical Capabilities',
    description:
      'Deep optimization for Core Web Vitals, SEO, accessibility (WCAG), and server-side rendering strategies.',
    icon: Gauge,
    tags: ['SEO', 'Performance', 'A11y']
  },
  {
    id: 4,
    title: 'Graphic Design',
    description:
      'Translating brand values into cohesive visual systems and memorable identities.',
    icon: Brush,
    tags: ['Branding', 'Identity', 'Visual System']
  }
];