export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  year: string;
  image: string;
  link?: string;
  content?: string;
  images?: string[];
  services?: string[];
  industry?: string;
  status?: 'Finished' | 'Coming Soon';
  
  // Dossier specific fields
  client?: string;
  technologies?: string[];
  methodologies?: string[];
  challenge?: string;
  solution?: string;
  metrics?: { label: string; value: string }[]; // Key Performance Indicators
  process?: { step: string; title: string; description: string; image?: string; keywords?: string[] }[];
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  icon?: string;
}

export interface ExpertiseItem {
  category: string;
  items: string[];
}

export interface TimelineItem {
  role: string;
  company: string;
  year?: string; // Optional if not provided in source
}

export interface EducationItem {
  degree: string;
  institution: string;
  year?: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export enum SectionId {
  HERO = 'hero',
  WORK = 'work',
  ABOUT = 'about',
  CONTACT = 'contact'
}