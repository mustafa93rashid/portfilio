export interface ExperienceItem {
  id: number;
  period: string;
  title: string;
  company: string;
  description: string;
  side: "left" | "right";
  highlighted?: boolean;
}

export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    period: "2026 — Present",
    title: "Backend Training Node.js",
    company: "focal x",
    description:
      "Specializing in server-side development, database architecture, and building robust APIs using Node.js at focal x.",
    side: "left",
    highlighted: true,
  },
  {
    id: 2,
    period: "2025 — 2026",
    title: "UI/UX",
    company: "focal x",
    description:
      "Deep dive into user experience design, interface aesthetics, and user-centric problem solving at focal x.",
    side: "right",
  },
  {
    id: 3,
    period: "2024 — 2025",
    title: "Front-End Web Development",
    company: "focal x",
    description:
      "Building responsive, performant web applications with modern frontend technologies at focal x.",
    side: "left",
  },
  {
    id: 4,
    period: "2017 — Present",
    title: "Media Buyer",
    company: "Freelancer",
    description:
      "Strategic ad placement and campaign optimization across digital platforms to maximize ROI for various clients.",
    side: "right",
  },
      {
    id: 6,
    period: "2021 — 2023",
    title: "Master of Computer Engineering",
    company: "Islamic Azad University",
    description:
      "Gained a strong technical foundation in computer science principles, hardware architecture, and software engineering.",
    side: "left",
  },
  {
    id: 5,
    period: "2017 — 2023",
    title: "Graphic Designer",
    company: "Freelancer",
    description:
      "Creating visual identities, branding materials, and digital assets for a diverse range of international freelance clients.",
    side: "right",
  },

  {
    id: 6,
    period: "2012 — 2016",
    title: "Bachelor of Computer Engineering",
    company: "University of Diyala",
    description:
      "Gained a strong technical foundation in computer science principles, hardware architecture, and software engineering.",
    side: "left",
  },
];