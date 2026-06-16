export interface Project {
  id: string; // url slug
  title: string;
  client: string;
  category: string;
  description: string;
  coverImage: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  gallery: string[];
  technologies: string[];
  results: string;
  url?: string;
  featured?: boolean;
}

export interface AdminSettings {
  whatsappNumber: string;
  emailAddress: string;
  facebookUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  fullDetails: string;
  features: string[];
  icon: string; // Lucide icon name
}

export interface FAQItem {
  question: string;
  answer: string;
}
