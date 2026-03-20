// ─────────────────────────────────────────────────────────────────────────────
//  src/app/components/shared/index.tsx
//
//  All small, reusable presentational components that were copy-pasted across
//  the codebase. Import from here to avoid duplication.
//
//  Components:
//    AccordionItem       — used in CityPage, FAQPage, ServiceDetailPage
//    FormToast           — used in Contact, CityContact
//    ServiceCard         — used in Services, CityServices, ServicesPage
//    TestimonialCard     — used in Testimonials, CityTestimonials
//    StepCard            — used in About, ServicesPage, ServiceDetailPage
//    TrustStrip          — used in ServicesPage, ServiceDetailPage
//    SectionHeading      — used everywhere for H2 + subtext pattern
//    StarRating          — used in TestimonialCard, ServiceDetailPage
//    CTASection          — blue/red bottom CTA used on every page
// ─────────────────────────────────────────────────────────────────────────────

import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router';
import type { ServiceData } from '../../types';

// ── AccordionItem ─────────────────────────────────────────────────────────────
// Replaces the identical accordion pattern in CityPage.tsx, FAQPage.tsx,
// and ServiceDetailPage.tsx (3 separate implementations, now 1).

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function AccordionItem({ question, answer, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        {isOpen
          ? <ChevronUp   className="w-5 h-5 text-blue-600 flex-shrink-0" />
          : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
      </button>
      {isOpen && (
        <div className="px-5 pb-5 pt-3 text-gray-600 leading-relaxed border-t border-gray-100">
          {answer}
        </div>
      )}
    </div>
  );
}

// ── StarRating ────────────────────────────────────────────────────────────────
// Replaces [...Array(rating)].map(...<Star>) pattern copied 4+ times.

export function StarRating({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <div className="flex gap-0.5">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className={`${cls} fill-yellow-400 text-yellow-400`} />
      ))}
    </div>
  );
}

// ── TestimonialCard ───────────────────────────────────────────────────────────
// Replaces identical card markup in Testimonials.tsx and CityTestimonials.tsx.

interface TestimonialCardProps {
  name: string;
  rating: number;
  text: string;
  vehicle: string;
  area?: string;
  date: string;
  showArea?: boolean;
}

export function TestimonialCard({ name, rating, text, vehicle, area, date, showArea = false }: TestimonialCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col">
      <StarRating rating={rating} />
      <p className="text-gray-700 my-4 flex-1">"{text}"</p>
      <div className="border-t pt-4">
        <p className="font-semibold text-gray-900">{name}</p>
        <p className="text-sm text-gray-500">{vehicle}</p>
        {showArea && area && (
          <p className="text-sm text-blue-600 font-medium flex items-center gap-1 mt-1">
            {area}
          </p>
        )}
        <p className="text-xs text-gray-400 mt-1">{date}</p>
      </div>
    </div>
  );
}

// ── SectionHeading ────────────────────────────────────────────────────────────
// Replaces the repeated text-center mb-16 / H2 / subtext pattern.

interface SectionHeadingProps {
  heading: string;
  subtext?: string;
  className?: string;
}

export function SectionHeading({ heading, subtext, className = '' }: SectionHeadingProps) {
  return (
    <div className={`text-center mb-16 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">{heading}</h2>
      {subtext && (
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtext}</p>
      )}
    </div>
  );
}

// ── StepCard ──────────────────────────────────────────────────────────────────
// Replaces the numbered step card used in About, ServicesPage, ServiceDetailPage.

interface StepCardProps {
  n: string;
  title: string;
  desc: string;
  accentClass?: string; // bg-blue-600, bg-red-600, etc.
}

export function StepCard({ n, title, desc, accentClass = 'bg-blue-600' }: StepCardProps) {
  return (
    <div className="text-center">
      <div className={`w-14 h-14 ${accentClass} text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-md`}>
        {n}
      </div>
      <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  );
}

// ── FormToast ─────────────────────────────────────────────────────────────────
// Replaces the identical success/error toast markup in Contact.tsx & CityContact.tsx.

interface FormToastProps {
  show: boolean;
  type: 'success' | 'error';
}

export function FormToast({ show, type }: FormToastProps) {
  if (!show) return null;
  const isSuccess = type === 'success';
  return (
    <div className={`fixed bottom-6 right-6 ${isSuccess ? 'bg-green-500' : 'bg-red-500'} text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50`}>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        {isSuccess
          ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />}
      </svg>
      {isSuccess ? 'Service request sent successfully!' : 'Failed to send. Please try again.'}
    </div>
  );
}

// ── ServiceCard ───────────────────────────────────────────────────────────────
// Replaces duplicated service card in Services.tsx, CityServices.tsx,
// and ServicesPage.tsx. Supports both the simple (home page) and detailed
// (services page, with price/duration) variant.

interface ServiceCardProps {
  service: ServiceData;
  variant?: 'simple' | 'detailed';
}

export function ServiceCard({ service, variant = 'simple' }: ServiceCardProps) {
  const isCar = service.category === 'car';
  const accent = isCar
    ? { text: 'text-blue-600', border: 'hover:border-blue-300', hover: 'group-hover:text-blue-600', arrow: 'group-hover:text-blue-600' }
    : { text: 'text-red-600',  border: 'hover:border-red-300',  hover: 'group-hover:text-red-600',  arrow: 'group-hover:text-red-600'  };
  const Icon = service.icon;

  return (
    <Link
      to={`/services/${service.slug}`}
      className={`group p-6 border border-gray-200 rounded-xl hover:shadow-lg ${accent.border} transition-all flex flex-col`}
    >
      <Icon className={`w-12 h-12 ${accent.text} mb-4`} />
      <h3 className={`text-xl font-semibold mb-2 ${accent.hover} transition-colors`}>
        {service.shortTitle}
      </h3>
      <p className="text-gray-600 text-sm flex-1">{service.tagline}</p>

      {variant === 'detailed' && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-4">
          <div>
            <span className={`${accent.text} font-bold`}>From {service.price}</span>
            <span className="text-gray-400 text-xs ml-2">· {service.duration}</span>
          </div>
          <span className="text-xs bg-green-50 text-green-700 font-semibold px-2 py-1 rounded-full">24/7</span>
        </div>
      )}

      {variant === 'simple' && (
        <span className={`inline-block mt-3 ${accent.text} text-sm font-semibold group-hover:underline`}>
          Learn more →
        </span>
      )}
    </Link>
  );
}

// ── TrustStrip ────────────────────────────────────────────────────────────────
// Replaces the repeated trust badge row in ServicesPage & ServiceDetailPage.

interface TrustStripItem {
  icon: LucideIcon;
  label: string;
  sub?: string;
}

interface TrustStripProps {
  items: TrustStripItem[];
  variant?: 'row' | 'grid';
}

export function TrustStrip({ items, variant = 'row' }: TrustStripProps) {
  if (variant === 'grid') {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {items.map(({ icon: TIcon, label, sub }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <TIcon className="w-6 h-6 text-green-600 mb-1" />
            <p className="font-bold text-gray-900 text-sm">{label}</p>
            {sub && <p className="text-xs text-gray-500">{sub}</p>}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-8 text-center">
      {items.map(({ icon: TIcon, label }) => (
        <div key={label} className="flex items-center gap-2">
          <TIcon className="w-5 h-5 text-green-600" />
          <span className="text-sm font-semibold text-gray-700">{label}</span>
        </div>
      ))}
    </div>
  );
}

// ── CTASection ────────────────────────────────────────────────────────────────
// Replaces the identical blue/red CTA block at the bottom of every page.

interface CTASectionProps {
  heading: string;
  subtext: string;
  primaryLabel?: string;
  primaryTo?: string;
  phone?: string;
  bgClass?: string;
}

export function CTASection({
  heading,
  subtext,
  primaryLabel = 'Book Service Now',
  primaryTo = '/contact#contact-form',
  phone,
  bgClass = 'bg-blue-600',
}: CTASectionProps) {
  return (
    <section className={`py-16 ${bgClass} text-white text-center`}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">{heading}</h2>
        <p className="text-white/80 mb-8 text-lg">{subtext}</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to={primaryTo}
            className="bg-white text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            {primaryLabel}
          </Link>
          {phone && (
            <a
              href={`tel:${phone}`}
              className="bg-black/20 text-white border border-white/30 px-8 py-3 rounded-lg font-bold hover:bg-black/30 transition-colors"
            >
              📞 {phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

// ── PageHero ──────────────────────────────────────────────────────────────────
// Replaces the identical gradient hero section used at the top of every
// static page: AboutPage, BlogPage, ContactPage, ServicesPage, FAQPage.

interface PageHeroProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function PageHero({ title, subtitle, children }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{title}</h1>
          {subtitle && <p className="text-xl text-gray-700">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
