// ─────────────────────────────────────────────────────────────────────────────
//  src/app/pages/FAQPage.tsx  (optimized)
//
//  Changes:
//  - Uses shared AccordionItem component (eliminates duplicate accordion JSX)
//  - Uses useAccordion hook (eliminates duplicate state)
//  - Uses PageHero and CTASection shared components
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react';
import { Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { SEO, faqSchema } from '../components/SEO';
import { AccordionItem, PageHero, CTASection } from '../components/shared';
import { useAccordion } from '../hooks';
import cities from '../data/cities';
import type { FAQCategory } from '../types';
import { MAIN_PHONE, MAIN_PHONE_DISPLAY } from '../lib';

const generalFaqCategories: FAQCategory[] = [
  {
    category: 'General',
    faqs: [
      { q: 'What is Fiixup?', a: 'Fiixup is a 24/7 doorstep car and bike repair service operating across major Indian cities. Our certified technicians come to your home, office, or wherever your vehicle is.' },
      { q: 'Which cities do you currently operate in?', a: 'We currently operate in Bengaluru, Chennai, Hyderabad, and Mumbai — with more cities coming soon!' },
      { q: 'How quickly can a technician arrive?', a: 'Our technicians typically arrive within 30–60 minutes. For emergency breakdowns, we prioritise arrival within 30 minutes.' },
      { q: 'What are your service hours?', a: 'We are available 24/7, 365 days a year including public holidays and weekends.' },
    ],
  },
  {
    category: 'Booking & Pricing',
    faqs: [
      { q: 'How do I book a service?', a: "You can book via our website contact form, call your city's number, or WhatsApp us. We'll confirm your booking within minutes." },
      { q: 'Is there a call-out / visit charge?', a: 'We charge a minimal visit fee which is waived if you proceed with the service. No hidden charges — pricing is shared upfront.' },
      { q: 'Do you provide a quote before starting work?', a: 'Yes, our technician will diagnose the issue and provide a transparent quote before starting any repair.' },
      { q: 'What payment methods do you accept?', a: 'We accept UPI (GPay, PhonePe, Paytm), cash, debit/credit cards, and net banking.' },
    ],
  },
  {
    category: 'Car Services',
    faqs: [
      { q: 'Which car brands do you service?', a: 'We service all popular car brands including Maruti Suzuki, Hyundai, Honda, Tata, Toyota, Kia, MG, Mahindra, Ford, Volkswagen, Skoda, and more.' },
      { q: 'Can you service my car under warranty?', a: 'We use OEM parts and follow manufacturer service schedules, but servicing with us may affect your dealer warranty. We recommend checking your warranty terms.' },
      { q: 'Do you carry spare parts in your vehicle?', a: 'Yes, our service vans are stocked with common parts. For rare or model-specific parts, we source them same-day.' },
      { q: 'Can you perform major engine repairs at my doorstep?', a: 'We handle most repairs at your doorstep. For very major engine overhauls, we may need to tow the vehicle to our workshop.' },
    ],
  },
  {
    category: 'Bike Services',
    faqs: [
      { q: 'Which bike brands do you service?', a: 'We service all popular two-wheeler brands including Honda, Bajaj, TVS, Royal Enfield, Yamaha, Suzuki, Hero, KTM, and more.' },
      { q: 'Do you service scooters as well?', a: 'Yes, we service all scooters including Honda Activa, TVS Jupiter, Suzuki Access, Yamaha Fascino, and more.' },
      { q: 'Can you replace bike tyres at my home?', a: 'Yes, we carry portable tyre-changing equipment for doorstep tyre replacement and balancing.' },
      { q: 'How often should I service my bike?', a: 'Every 3,000–5,000 km or every 3 months, whichever comes first, depending on your model and usage.' },
    ],
  },
  {
    category: 'Quality & Warranty',
    faqs: [
      { q: 'Is there a warranty on your repairs?', a: 'Yes, all repairs come with a 30-day service warranty. If the same issue recurs within 30 days, we fix it free of charge.' },
      { q: 'Are your technicians certified?', a: 'Yes, all Fiixup technicians are certified and have a minimum of 3 years of hands-on experience in auto repair.' },
      { q: 'Do you use genuine spare parts?', a: 'We use genuine OEM parts wherever available, or high-quality aftermarket alternatives. Part details are shared with you before fitting.' },
      { q: "What if I'm not satisfied with the service?", a: "Customer satisfaction is our priority. If you're not satisfied, contact us within 30 days and we'll resolve the issue at no extra charge." },
    ],
  },
];

export default function FAQPage() {
  const { toggle, isOpen } = useAccordion<string>();
  const allFaqs = generalFaqCategories.flatMap((cat) => cat.faqs);

  return (
    <>
      <SEO
        title="FAQ — Doorstep Car & Bike Repair | Fiixup"
        description="Frequently asked questions about Fiixup's doorstep auto repair service."
        url="/faq"
        schema={faqSchema(allFaqs)}
      />

      <PageHero
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about Fiixup's doorstep car and bike repair service."
      />

      {/* City-specific FAQ links */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-600 font-semibold mb-6 flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4 text-blue-600" />
            Looking for FAQs specific to your city?
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {cities.map((city) => (
              <Link
                key={city.slug}
                to={`/${city.slug}#faq`}
                className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 font-semibold px-5 py-2.5 rounded-full hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all text-sm"
              >
                <MapPin className="w-3.5 h-3.5" />
                FAQs for {city.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* General FAQ sections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">General FAQs</h2>

          {generalFaqCategories.map((cat) => (
            <div key={cat.category} className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                {cat.category}
              </h3>
              <div className="space-y-3">
                {cat.faqs.map((faq, i) => {
                  const key = `${cat.category}-${i}`;
                  return (
                    <AccordionItem
                      key={key}
                      question={faq.q}
                      answer={faq.a}
                      isOpen={isOpen(key)}
                      onToggle={() => toggle(key)}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        heading="Still Have Questions?"
        subtext="Our team is available 24/7 to answer any questions you have."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        phone={MAIN_PHONE}
        bgClass="bg-blue-600"
      />
    </>
  );
}
