export interface Project {
    id: string;
    title: string;
    category: string;
    categoryColor: string;
    description: string;
    technologies: string[];
    image: string;
    client: string;
    role: string;
    timeline: string;
    services: string;
    challenge: string;
    solutionPoints: { title: string; description: string }[];
    results: { label: string; value: string; description: string }[];
    showcaseImages?: string[];
}

export const projects: Project[] = [
    {
        id: "fintech-dashboard",
        title: "WealthFlow Dashboard",
        category: "Fintech",
        categoryColor: "primary",
        description: "A comprehensive financial analytics platform providing real-time data visualization for institutional investors. Features include dark mode support, live socket updates, and customizable widget layouts.",
        technologies: ["React", "D3.js", "TypeScript", "Tailwind"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6CEKpqxox-UXZNWyY51aOaf2cHafDMxiioEEhGfGYj4GLoSCuL-SNE_q06q8TvNcscGL5OJzKPyAxC0mjaI54cB5R95iyp9RqhuUY93Tp0xzi-LT3_5PpXumtzZYMauYcORHceVuh-iYi-xZ_oiUklyE6chNG7EtRn_0rYG_gXrMBxYNczjwWWhHCehfvmTfmbAVPCz1w5iiq1L4_QJZosCZzhVumSRWtgRYqlJatMIA0P_XV_NvFw-USMGCGY3KgH1OXPQsj2UY0",
        client: "Nexus Capital",
        role: "Lead Web Developer",
        timeline: "4 Months (2023)",
        services: "UI/UX, Frontend, API Integration",
        challenge: "The existing platform struggled with complex data visualization and high churn rates. Users found it difficult to navigate between different asset classes, and the loading times for real-time market data were causing significant friction. The goal was to simplify the user journey without sacrificing depth, creating a professional-grade tool that felt accessible to both casual investors and power users.",
        solutionPoints: [
            {
                title: "Real-time Performance",
                description: "Leveraged WebSocket integration for zero-latency market updates, ensuring traders have the most accurate data at all times.",
            },
            {
                title: "Modular Layout",
                description: "Created a customizable grid system where users can pin their most important assets and metrics to their personal dashboard.",
            },
            {
                title: "Military-Grade Security",
                description: "Integrated multi-factor authentication and end-to-end encryption for all transaction data and user communications.",
            }
        ],
        results: [
            { label: "Engagement", value: "+40%", description: "Increase in daily active users" },
            { label: "Load Times", value: "1.2s", description: "Average page load speed" },
            { label: "Conversion", value: "25%", description: "Boost in account upgrades" },
            { label: "Retention", value: "92%", description: "User satisfaction rate" }
        ],
        showcaseImages: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAxgUrdb4uP3lFWw7u4Hae1Cnt5cfjltxHViqpz-t3kEeqtBaEoBEbijFOP42K5y1QG04kseWG3kdjAPlO_i8cOrzA5I8bGGg96kUWnThcLM65W3q7GhmY0LegVcseehdP_grsVjeeRQzFU3mcqKlqqgg2HR3J5fKyK70kUG8sGcnlRloMScXGkJ6KzIIRKcJBJ4fIbEDQC0yGAuTyQzmDtcZMRiPemrT2qwV2y3nFTPHku79Su--QW_aYyEilhh8QRxBo6wXe7q8gA",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCiLgOTzsYqAOAAULC5o6nMrpWR_HfhuNAHw2RnLjp-2yS4vuCrwcJa1lT4s-Fr452_CO7IXFbm4TdZUUNqKDFDOb1J4rSpiigO9ZdB2UKv1x4US4ZOa76i21w3HQEBTu09w5wlnNfwJnvNaFO5Ob9tEA5advhtydDdOR7-QHlLZh58lX4_DMVUKNv9j55VtGoVzJaAfO9PASXFiIDLbxjFNx_b8kXmw4xYnJoGrPfe8BEHlvuNzHQwyvAHKbBdHRS5vIr5YmUufXIP",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDzMNxtJ9o7eizQwqBZ2bq6kIDxIy50Z1ApJKTVepcNDJCb1jS762UoQdqU6huKiv1D0Yp6n5YTj6stZphkL6IJAFWK8YM5vYkv5K9xW1wMle0Uu2N5qe2ebYQZtSCewIBHML1_Aw8PtC4II-Zd9C6ggo-RojX21YQrliU_pK-TKIuslM6nNNC2puKbFZST3qJIW59fQtQZc2GC5t9Js6DSQFiL-u5nf0PY9JOk4SoSwdfoaSMFCPMc7uFWLKdfLiRRMsEJgeFw6-JM"
        ]
    },
    {
        id: "lumina-fashion",
        title: "Lumina Fashion",
        category: "E-Commerce",
        categoryColor: "emerald",
        description: "A complete overhaul of the shopping experience focusing on conversion optimization and mobile responsiveness. Implemented headless architecture for lightning-fast page loads.",
        technologies: ["Next.js 14", "Shopify API", "Framer Motion"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlTtcu4hR4frYuGqSZ7OQ7-vFNBAeXNUAesYpxEPcgiSOGDmBDbnbBh4X01tFQjSa7NzkIDRGxq5VahdYj_qRY6jjJFLK6GmksCAb4wY5sWGSvtxROLmJpUTfi0N4MVHYrw-lM3VRxq29YlnAmrbN6EyvMJJG-GdwTltnOvAJiDEBx0r3kyXs4u1hxWpuoQ95k6vfaDK7fYkWGXZbnWytl6H4uTaQNxQXg5Ajl2L17Yy7hB5SAQpmJBpiZfme_0AwdWILylPdcxQqs",
        client: "Lumina Global",
        role: "Frontend Engineer",
        timeline: "6 Months (2023)",
        services: "Frontend, CMS Integration",
        challenge: "The brand's previous e-commerce site suffered from slow load times and a disjointed mobile experience, leading to high cart abandonment rates. They needed a premium, lightning-fast storefront.",
        solutionPoints: [
            {
                title: "Headless Architecture",
                description: "Separated the frontend from the Shopify backend using Next.js for instant page transitions and superior SEO.",
            },
            {
                title: "Immersive Interactions",
                description: "Implemented subtle micro-interactions and smooth page transitions using Framer Motion to elevate the premium feel.",
            }
        ],
        results: [
            { label: "Conversion", value: "+32%", description: "Increase in checkout completion" },
            { label: "Performance", value: "98/100", description: "Lighthouse mobile score" },
            { label: "Revenue", value: "+$1.2M", description: "Generated in first quarter" }
        ]
    },
    {
        id: "vitality-app",
        title: "Vitality App",
        category: "Health & Wellness",
        categoryColor: "orange",
        description: "Cross-platform mobile application for tracking fitness goals and nutritional intake. Features AI-powered meal suggestions and seamless integration with wearable devices.",
        technologies: ["Flutter", "Dart", "AWS Amplify"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAC3q9s4Fdg8p0tt8WNWDK9l0MiYwLnOy4czURduqXZhC4YpGDK2ptn6xM8D-QSu1uojpUvjg14mPL_gt0C4PChRocRsE77Bq4hWA_uRrb2QeRD2TrXuuVMUlQgVFnMHad8Ep58cluH8B4vZijF9lDsivxEqbw58KMbQksLqCxsnroGDDIKyMgzIIyuci8tIk1Gw6-Us4YFDqKQRgGdUMQBNb_d6SImIUmkVoqwe9wJ-xXRGyo_Wy20ukq6IL2h6pd4VBqpoTX_OoZx",
        client: "Vitality Health",
        role: "Mobile App Developer",
        timeline: "5 Months (2022)",
        services: "Mobile Development, App Design",
        challenge: "Creating a health tracking application that stood out in a saturated market required a unique, gamified approach to user motivation and retention.",
        solutionPoints: [
            {
                title: "AI Integrations",
                description: "Implemented a recommendation engine that suggests personalized meals based on user caloric intake and goals.",
            },
            {
                title: "Gamification",
                description: "Designed a reward system with achievements and streaks to encourage daily app usage and goal completion.",
            }
        ],
        results: [
            { label: "Downloads", value: "100k+", description: "In the first month of launch" },
            { label: "Session Time", value: "12m", description: "Average daily app usage" },
            { label: "Rating", value: "4.8/5", description: "Across both app stores" }
        ]
    },
    {
        id: "nexus-ui",
        title: "Nexus UI Kit",
        category: "Design System",
        categoryColor: "blue",
        description: "A scalable enterprise design system used by 20+ internal product teams. Includes a dedicated documentation site, Figma variables sync, and WCAG 2.1 AA compliance.",
        technologies: ["Storybook", "React", "Figma API"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGg-FDXz52OcUnmeAQ5KSWVX6XSvAIIM9XvgnA7-x4d5oxW_1t69ggSUMcr4W7cWJMu-bzG58pjoYolsqX3jwESXP891NXO-DsDJD64s6y0IHxsyQ99yx_2oi237JmALx2DDc7oqiYA6cc3krs0rfSTW9MSZk-MLlHdbMGr1hBCQjaeT2aAleuNSyRZLvfsKf1Sj2iVrkstWy7Eeh6vnQ9iPGLluw63_j6tzMnz1I1IpUH258TcTLo8cweUkExxl7MfS5_Uzt5DMd1",
        client: "Internal Ecosystem",
        role: "Design System Lead",
        timeline: "Ongoing",
        services: "UI Components, Documentation",
        challenge: "Inconsistencies across the company's various product lines led to slow development times and a disjointed brand experience for enterprise users.",
        solutionPoints: [
            {
                title: "Centralized Library",
                description: "Built a robust component library in React, ensuring WCAG 2.1 AA accessibility standards were built directly into the foundation.",
            },
            {
                title: "Automated Syncing",
                description: "Created scripts to automatically sync design tokens from Figma directly into the codebase's CSS variables.",
            }
        ],
        results: [
            { label: "Dev Time", value: "-45%", description: "Reduction in sprint cycles" },
            { label: "Consistency", value: "100%", description: "Unified brand language" },
            { label: "Adoption", value: "20+", description: "Teams actively using the system" }
        ]
    }
];
