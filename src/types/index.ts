export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  features: string[];
  benefits: string[];
  image: string;
  category: 'electrical' | 'security' | 'automation' | 'networking';
}

export interface Project {
  id: string;
  name: string;
  location: string;
  description: string;
  images: string[];
  services: string[];
  category: 'commercial' | 'residential' | 'industrial';
  featured: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  website: string;
  whatsapp: string;
  address: string;
}
