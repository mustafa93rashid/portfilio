export type Project = {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  category: 'Web Apps' | 'Marketing Sites' | 'Design Systems'
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'YourBank | Digtal Bank',
    description:
      'A modern, user-friendly digital banking platform designed to provide a seamless and secure banking experience.',
    image:
      './assets/images/selectedworks/yourbank.png',
    tags: ['React', 'CSS'],
    category: 'Web Apps',
  },
  {
    id: 2,
    title: 'Estatein | Real Estate Platform',
    description:
      'A modern, user-friendly real estate platform designed to provide a seamless and secure real estate experience.',
    image:
      './assets/images/selectedworks/Estatein.png',
    tags: ['React', 'Tailwind', 'TypeScript', 'Firebase',  'State Management', 'AI Chatbot','Dark & Light Mode'  ],
    category: 'Web Apps',
  },
  {
    id: 3,
    title: 'Estatein Dashboard',
    description:
      'Secure Estatein Dashboard management system with real-time appointment scheduling and telemedicine integration.',
    image:
      './assets/images/selectedworks/EstateinDashborad.png',
    tags: ['React', 'Tailwind', 'TypeScript', 'Firebase',  'State Management', 'Dark & Light Mode'  ],
    category: 'Web Apps',
  },
  {
    id: 4,
    title: 'Tours to Tuscany',
    description:
      'A modern, user-friendly tours to tuscany platform designed to provide a seamless and secure tours to tuscany experience.',
    image:
      './assets/images/selectedworks/Tucsany.png',
    tags: ['Next.js', 'Tailwind', 'TypeScript', 'AI Chatbot'],
    category: 'Web Apps',
  },
  {
    id: 5,
    title: 'The Blog',
    description:
      'The Blog is a modern, user-friendly blog platform designed to provide a seamless and secure blog experience.',
    image:
      './assets/images/selectedworks/Theblog.png',
    tags: ['React', 'Tailwind', 'TypeScript', 'State Management', 'Dark & Light Mode'],
    category: 'Web Apps',
  },
  {
    id: 6,
    title: 'Flora',
    description:
      'Flora is a modern, user-friendly flora platform designed to provide a seamless and secure flora experience.',
    image:
      './assets/images/selectedworks/flora.png',
    tags: ['React', 'CSS'],
    category: 'Web Apps',
  },
  {
    id: 7,
    title: 'Little Learners',
    description:
      'Little Learners is a modern, user-friendly little learners platform designed to provide a seamless and secure little learners experience.',
    image:
      './assets/images/selectedworks/Little.png',
    tags: ['React', 'CSS'],
    category: 'Web Apps',
  },
]