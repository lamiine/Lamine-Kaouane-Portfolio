export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  year: string;
  image: string;
  images?: string[];
  services?: string[];
  industry?: string;
  status?: 'Finished' | 'Coming Soon';
  client?: string;
  technologies?: string[];
  methodologies?: string[];
  challenge?: string;
  solution?: string;
  metrics?: { label: string; value: string }[];
  process?: { step: string; title: string; description: string; image?: string; keywords?: string[] }[];
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}
