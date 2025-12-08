import { Project, SocialLink, Service, ExpertiseItem, TimelineItem, EducationItem, LanguageItem } from './types';

export const PORTFOLIO_OWNER = "Lamine Kaouane";

export const PROJECTS: Project[] = [
  {
    id: '01',
    slug: 'lumina-finance',
    title: 'Lumina Finance',
    client: 'Lumina Capital',
    category: 'Fintech Interface',
    industry: 'Finance',
    status: 'Finished',
    description: 'High-frequency trading platform overhaul.',
    year: '2024',
    image: 'https://picsum.photos/1200/800?random=1',
    images: [
      'https://picsum.photos/800/600?random=10', 
      'https://picsum.photos/800/600?random=11',
      'https://picsum.photos/800/600?random=101'
    ],
    services: ['UI Design', 'Frontend Development', 'Design System'],
    technologies: ['React', 'TypeScript', 'WebGL', 'WebSocket'],
    methodologies: ['Atomic Design', 'Agile', 'User Testing'],
    metrics: [
      { label: 'Latency Reduced', value: '-40ms' },
      { label: 'User Error Rate', value: '-12%' },
      { label: 'Data Points/Sec', value: '50k+' }
    ],
    challenge: 'Lumina Capital required a redesign of their core execution algorithms dashboard. The existing solution suffered from latency issues and poor information hierarchy, causing trade errors.',
    solution: 'We implemented a strict data-grid system using monospaced typography for maximum legibility. A new dark mode palette was engineered to reduce eye strain during 12-hour trading shifts. The frontend was rebuilt with WebGL for real-time plotting.',
    process: [
      { step: '01', description: 'Trader Interviews & Shadowing' },
      { step: '02', description: 'Information Architecture & Wireframing' },
      { step: '03', description: 'High-Fidelity Dark Mode UI' },
      { step: '04', description: 'React Component Integration' }
    ]
  },
  {
    id: '02',
    slug: 'aesop-archive',
    title: 'Aesop Archive',
    client: 'Aesop',
    category: 'E-Commerce',
    industry: 'Retail',
    status: 'Finished',
    description: 'Minimalist e-commerce experience.',
    year: '2023',
    image: 'https://picsum.photos/1200/800?random=2',
    images: [
      'https://picsum.photos/800/600?random=12', 
      'https://picsum.photos/800/600?random=13',
      'https://picsum.photos/800/600?random=102'
    ],
    services: ['UX Strategy', 'Headless Development'],
    technologies: ['Next.js', 'Shopify Storefront API', 'Framer Motion'],
    methodologies: ['Headless Commerce', 'Component-Driven Dev'],
    metrics: [
      { label: 'Page Load Speed', value: '0.4s' },
      { label: 'Time on Site', value: '+45%' },
      { label: 'Conversion Rate', value: '+2.1%' }
    ],
    challenge: 'Aesop needed a digital archive to showcase discontinued collections without cluttering their main store. The goal was purely brand storytelling and archival preservation.',
    solution: 'We built a standalone headless site that emphasizes texture and narrative. Large typography and slow-scrolling interactions mimic the physical pace of their retail stores.',
    process: [
      { step: '01', description: 'Brand Asset Audit' },
      { step: '02', description: 'UX Prototyping' },
      { step: '03', description: 'Headless CMS Setup' },
      { step: '04', description: 'Animation Tuning' }
    ]
  },
  {
    id: '03',
    slug: 'mono-type',
    title: 'Mono Type',
    client: 'Monotype Foundry',
    category: 'Typography Specimen',
    industry: 'Technology',
    status: 'Finished',
    description: 'Interactive type specimen.',
    year: '2023',
    image: 'https://picsum.photos/1200/800?random=3',
    images: [
      'https://picsum.photos/800/600?random=14', 
      'https://picsum.photos/800/600?random=15'
    ],
    services: ['Creative Coding', 'Typography'],
    technologies: ['HTML5 Canvas', 'Variable Fonts', 'JavaScript'],
    methodologies: ['Generative Design', 'Prototyping'],
    metrics: [
      { label: 'Engagement', value: 'High' },
      { label: 'Social Shares', value: '1.2k' }
    ],
    challenge: 'Demonstrating the capabilities of a new variable font family in a way that feels organic and playful, rather than purely technical.',
    solution: 'An interactive playground where user input directly deforms the typography. We used a physics engine to give the letters weight and collision properties.',
    process: [
      { step: '01', description: 'Font Analysis' },
      { step: '02', description: 'Canvas Physics Engine' },
      { step: '03', description: 'Interaction Design' }
    ]
  },
  {
    id: '04',
    slug: 'orbit-systems',
    title: 'Orbit Systems',
    client: 'Orbit SaaS',
    category: 'Design System',
    industry: 'Technology',
    status: 'Coming Soon',
    description: 'Comprehensive design system architecture.',
    year: '2022',
    image: 'https://picsum.photos/1200/800?random=4',
    images: [],
    services: ['Design Operations', 'System Architecture'],
    technologies: ['Figma', 'Storybook', 'React'],
    methodologies: ['Atomic Design', 'Tokenization'],
    metrics: [
      { label: 'Dev Efficiency', value: '+60%' },
      { label: 'UI Consistency', value: '100%' }
    ],
    challenge: 'Scaling a UI across 12 different products with a fragmented team of 40 developers.',
    solution: 'A centralized token-based design system. We automated the handoff process from Figma to React, reducing UI bugs by 60%.',
    process: [
      { step: '01', description: 'UI Inventory' },
      { step: '02', description: 'Token Definition' },
      { step: '03', description: 'Component Library Build' }
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 'operations-research',
    title: 'Operations Research',
    shortDescription: 'Optimization algorithms and decision support systems.',
    fullDescription: 'Leveraging mathematical modeling to solve complex operational challenges. I design algorithms that optimize logistics, supply chain flows, and resource allocation for maximum efficiency.',
    features: ['Linear Programming', 'Simulation', 'Network Optimization', 'Decision Support']
  },
  {
    id: 'data-science',
    title: 'Data Science',
    shortDescription: 'Turning raw data into actionable strategic insights.',
    fullDescription: 'From data cleaning to advanced visualization. I build pipelines that transform unstructured datasets into clear, KPI-driven dashboards using Python, SQL, and Power BI.',
    features: ['Data Modeling', 'Predictive Analytics', 'KPI Development', 'Visualization']
  },
  {
    id: 'creative-branding',
    title: 'Creative Branding',
    shortDescription: 'Visual identity and digital design for modern brands.',
    fullDescription: 'Bridging the gap between analytical structure and visual aesthetics. I create coherent brand identities and digital experiences that communicate value clearly and effectively.',
    features: ['Visual Identity', 'UI Design', 'Brand Strategy', 'Digital Assets']
  }
];

export const BIO = `I am an analytical and creative professional with experience spanning operations research, data science, logistics coordination, and branding. I specialize in turning complex operational challenges into structured, scalable solutions—while also bringing a strong creative eye for visual identity and digital design.`;

export const EXPERIENCE: TimelineItem[] = [
  { role: 'Sales & Operations Coordinator', company: 'Aquaplaque (Plafond System)' },
  { role: 'Sales Coordinator', company: 'SARL K-Motors (Toyota)' },
  { role: 'Operations Research Engineer', company: 'NCC Environment' },
  { role: 'Engineer in Charge of Studies', company: 'Numilog' },
  { role: 'Owner & Co-Founder', company: 'Sneakerz Nation' },
  { role: 'Operations Research Intern', company: 'BRENCO (City Locker algorithm)' },
  { role: 'Brand Designer & Creative Consultant', company: 'Freelance' }
];

export const EDUCATION: EducationItem[] = [
  { degree: "Master’s degree in Operations Research", institution: "USTHB" },
  { degree: "Bachelor's degree in Operations Research", institution: "USTHB" },
  { degree: "IBM Data Science Coursework", institution: "Ongoing" },
  { degree: "Additional applied industry training", institution: "Optimization and decision systems" }
];

export const CERTIFICATIONS: string[] = [
  "Python Data Associate – DataCamp",
  "Lean Six Sigma Yellow Belt – Management & Strategy Institute",
  "Microsoft Power BI Fundamentals",
  "Problem-Solving Mastery – Zero to Mastery Academy"
];

export const EXPERTISE: ExpertiseItem[] = [
  {
    category: 'Technical Skills',
    items: ['Python', 'Power BI', 'Excel (Advanced)', 'Cplex', 'Matlab', 'R', 'SQL', 'Linear Programming', 'Simulation', 'Data Visualization']
  },
  {
    category: 'Process Skills',
    items: ['Operations Research', 'Lean Six Sigma', 'Process Mapping & Analysis', 'Workflow Optimization', 'Data Modeling', 'KPI Development', 'Performance Engineering']
  },
  {
    category: 'Soft Skills',
    items: ['Problem Solving', 'Analytical Thinking', 'Communication', 'Leadership', 'Creativity', 'Adaptability', 'Collaboration']
  }
];

export const LANGUAGES: LanguageItem[] = [
  { language: 'Arabic', proficiency: 'Native' },
  { language: 'English', proficiency: 'Advanced' },
  { language: 'French', proficiency: 'Advanced' }
];

export const SOCIALS: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Twitter / X', href: 'https://x.com' },
  { label: 'Instagram', href: 'https://instagram.com' }
];