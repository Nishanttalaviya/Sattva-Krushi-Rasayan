export interface Product {
  id: number;
  name: string;
  category: 'herbicide' | 'fungicide' | 'insecticide' | 'pgr' | 'fertilizer';
  description: string;
  image: string;
  features: string[];
  crops: string[];
  brand?: string;
  technicalName?: string;
  packing?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
  subject: string;
}

export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  image: string;
}
