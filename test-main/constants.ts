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
      { step: '01', title: 'Research', description: 'Conducted trader interviews and shadowing sessions to understand workflow pain points and data visualization needs.', image: 'https://picsum.photos/800/500?random=201', keywords: ['User Research', 'Interviews', 'Pain Points'] },
      { step: '02', title: 'Architecture', description: 'Developed information architecture and wireframes focusing on data hierarchy and quick-access trading actions.', image: 'https://picsum.photos/800/500?random=202', keywords: ['Wireframes', 'IA', 'Data Hierarchy'] },
      { step: '03', title: 'Design', description: 'Created high-fidelity dark mode UI optimized for 12-hour trading sessions with reduced eye strain.', image: 'https://picsum.photos/800/500?random=203', keywords: ['UI Design', 'Dark Mode', 'High-Fidelity'] },
      { step: '04', title: 'Development', description: 'Built React component library with WebGL integration for real-time data plotting and WebSocket feeds.', image: 'https://picsum.photos/800/500?random=204', keywords: ['React', 'WebGL', 'Components'] }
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
      { step: '01', title: 'Audit', description: 'Comprehensive brand asset audit to catalog discontinued collections and identify storytelling opportunities.', image: 'https://picsum.photos/800/500?random=205', keywords: ['Brand Audit', 'Assets', 'Storytelling'] },
      { step: '02', title: 'Prototype', description: 'UX prototyping with focus on texture and narrative-driven scroll interactions.', image: 'https://picsum.photos/800/500?random=206', keywords: ['UX', 'Prototyping', 'Interactions'] },
      { step: '03', title: 'Build', description: 'Headless CMS setup with Shopify Storefront API for seamless content management.', image: 'https://picsum.photos/800/500?random=207', keywords: ['Headless CMS', 'Shopify', 'API'] },
      { step: '04', title: 'Polish', description: 'Animation tuning to match the physical pace of Aesop retail stores.', image: 'https://picsum.photos/800/500?random=208', keywords: ['Animation', 'Motion', 'Polish'] }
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
      { step: '01', title: 'Analysis', description: 'Deep font analysis to understand variable font capabilities and axis ranges.', image: 'https://picsum.photos/800/500?random=209', keywords: ['Typography', 'Variable Fonts', 'Analysis'] },
      { step: '02', title: 'Engine', description: 'Built custom canvas physics engine giving letters weight and collision properties.', image: 'https://picsum.photos/800/500?random=210', keywords: ['Physics', 'Canvas', 'Animation'] },
      { step: '03', title: 'Interaction', description: 'Designed playful interaction patterns where user input deforms typography in real-time.', image: 'https://picsum.photos/800/500?random=211', keywords: ['Interaction', 'Real-time', 'Playful'] }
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
      { step: '01', title: 'Inventory', description: 'Complete UI inventory across 12 products to identify patterns and inconsistencies.', image: 'https://picsum.photos/800/500?random=212', keywords: ['UI Audit', 'Patterns', 'Inventory'] },
      { step: '02', title: 'Tokens', description: 'Token definition system for colors, spacing, typography ensuring cross-product consistency.', image: 'https://picsum.photos/800/500?random=213', keywords: ['Design Tokens', 'Colors', 'Typography'] },
      { step: '03', title: 'Library', description: 'Built centralized React component library with automated Figma-to-code handoff.', image: 'https://picsum.photos/800/500?random=214', keywords: ['React', 'Components', 'Figma'] }
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 'visual-identity',
    title: 'Visual Identity',
    shortDescription: 'Complete visual identity systems for distinctive brands.',
    fullDescription: 'Developing cohesive brand identities from the ground up. I craft logos, define color palettes, select typography, and create comprehensive brand guidelines that ensure consistency across all touchpoints. Deliverables are tailored to each product and its specific needs.',
    features: ['Logo Design', 'Color Palettes', 'Typography Systems', 'Brand Guidelines', 'Iconography', 'Patterns', 'Catalogs', 'Stationery Design', 'Business Cards', 'Letterheads', 'Signage', 'Vehicle Wraps', 'Merchandise']
  },
  {
    id: 'packaging',
    title: 'Packaging',
    shortDescription: 'Distinctive packaging design that stands out on the shelf.',
    fullDescription: 'Creating packaging that captures attention and communicates your brand story. From concept to production-ready files, I design packaging solutions that protect your product while elevating your brand presence.',
    features: ['Product Packaging', 'Box Design', 'Label Design', 'Bag Design', 'Bottle & Container Design', 'Gift Packaging', 'Food Packaging', 'Retail Packaging', 'Eco-Friendly Packaging', 'Luxury Packaging', 'Shipping Boxes', 'Packaging Mockups']
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    shortDescription: 'Print and digital assets that communicate with clarity.',
    fullDescription: 'Creating impactful visual materials for both print and digital media. From business cards and brochures to social media graphics and presentations, I design assets that reinforce your brand message.',
    features: ['Print Design', 'Marketing Collateral', 'Social Media Graphics', 'Presentations', 'Brochures', 'Flyers', 'Posters', 'Banners', 'Business Cards', 'Invitations', 'Menus', 'Annual Reports', 'Infographics', 'Email Templates', 'Newsletter Design']
  },
  {
    id: 'brand-strategy',
    title: 'Brand Strategy',
    shortDescription: 'Strategic positioning and visual direction for your brand.',
    fullDescription: 'Defining your brand\'s unique positioning, voice, and visual direction. I help you understand your audience and craft a strategy that differentiates you in the market while staying true to your core values.',
    features: ['Brand Positioning', 'Visual Direction', 'Audience Research', 'Competitive Analysis']
  },
  {
    id: 'ai-image-prompting',
    title: 'AI Image Prompting',
    shortDescription: 'Custom AI-generated visuals through expert prompt engineering.',
    fullDescription: 'Leveraging cutting-edge AI tools to create unique, high-quality visuals for your brand. I craft precise prompts to generate images that match your vision, from product concepts to marketing materials and social media content.',
    features: ['AI Image Generation', 'Prompt Engineering', 'Concept Visualization', 'Product Mockups', 'Social Media Visuals', 'Marketing Imagery', 'Brand Asset Creation', 'Style Consistency', 'Batch Generation', 'Image Refinement']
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
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lamiine/' },
  { label: 'WhatsApp', href: 'https://wa.me/213770333726' },
  { label: 'Email', href: 'mailto:lamine.kaou@gmail.com' }
];