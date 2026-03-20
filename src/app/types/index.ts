// ─────────────────────────────────────────────────────────────────────────────
//  src/app/types/index.ts
//  Single source of truth for ALL TypeScript interfaces across the project.
//  Import from here everywhere — never redefine these types in other files.
// ─────────────────────────────────────────────────────────────────────────────

import type { LucideIcon } from 'lucide-react';

// ── Blog ──────────────────────────────────────────────────────────────────────

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  image: string;
  author: string;
  readTime: string;
}

// ── Cities ────────────────────────────────────────────────────────────────────

export interface FAQ {
  q: string;
  a: string;
}

export interface FAQCategory {
  category: string;
  faqs: FAQ[];
}

export interface CityTestimonial {
  name: string;
  rating: number;
  text: string;
  date: string;
  vehicle: string;
  area: string;
}

export interface CityServiceHighlight {
  title: string;
  description: string;
}

export interface CityData {
  slug: string;
  name: string;
  state: string;
  phone: string;
  whatsapp: string;
  email: string;
  areas: string[];
  heroTagline: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;

  // About section
  aboutHeading: string;
  aboutPara1: string;
  aboutPara2: string;
  aboutBullets: { heading: string; text: string }[];
  statsLabel: string;

  // Services section
  servicesSectionHeading: string;
  servicesSectionSubtext: string;
  carServicesHeading: string;
  bikeServicesHeading: string;
  cityServiceHighlights: CityServiceHighlight[];

  // Testimonials section
  testimonialsHeading: string;
  testimonialsSubtext: string;
  testimonials: CityTestimonial[];

  faqCategories: FAQCategory[];
}

// Lightweight version used only by CityCoverage component
export interface CoverageCity {
  name: string;
  slug: string;
  areas: string;
  highlight: string;
}

// ── Services ──────────────────────────────────────────────────────────────────

export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'car' | 'bike';
  icon: LucideIcon;
  tagline: string;
  description: string;
  price: string;
  duration: string;
  features: string[];
  faqs: FAQ[];
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

// ── SEO ───────────────────────────────────────────────────────────────────────

export interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  schema?: object | object[];
  noindex?: boolean;
}

// ── Shared UI ─────────────────────────────────────────────────────────────────

export interface Testimonial {
  name: string;
  rating: number;
  text: string;
  date: string;
  vehicle: string;
  area?: string;
}

export interface StatItem {
  icon: LucideIcon;
  value: string;
  label: string;
}

export interface StepItem {
  n: string;
  title: string;
  desc: string;
}
