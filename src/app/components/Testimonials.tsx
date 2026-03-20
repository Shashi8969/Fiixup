// ─────────────────────────────────────────────────────────────────────────────
//  src/app/components/Testimonials.tsx  (optimized)
//
//  Changes: uses shared TestimonialCard, StarRating, SectionHeading
// ─────────────────────────────────────────────────────────────────────────────

import { Star } from 'lucide-react';
import { TestimonialCard, SectionHeading } from './shared';

const testimonials = [
  { name: 'Rajesh Kumar', rating: 5, text: 'Amazing service! My car broke down near Koramangala and Fiixup arrived within 25 minutes. Fixed on the spot. Highly recommended!', date: 'March 2026', vehicle: 'Car Owner', area: 'Bengaluru' },
  { name: 'Priya Sharma',  rating: 5, text: "Best doorstep bike service I've used. They came to my office in Chennai for regular servicing. Professional work and honest pricing.", date: 'February 2026', vehicle: 'Bike Owner', area: 'Chennai' },
  { name: 'Arjun Reddy',  rating: 5, text: 'Called at 2 AM in Hyderabad for an emergency — they were there in 30 minutes and got my car running. True 24/7 service!', date: 'March 2026', vehicle: 'Car Owner', area: 'Hyderabad' },
  { name: 'Sneha Desai',  rating: 5, text: "My Activa got waterlogged in Mumbai rains. Fiixup came immediately and saved the engine. Couldn't be more grateful!", date: 'January 2026', vehicle: 'Bike Owner', area: 'Mumbai' },
];

const stats = [
  { value: '4.9', label: 'Average Rating', isRating: true },
  { value: '10,000+', label: 'Vehicles Serviced' },
  { value: '98%', label: 'Would Recommend' },
  { value: '4', label: 'Cities Covered' },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-12 bg-blue-50">
      <div className="container mx-auto px-4">
        <SectionHeading
          heading="Trusted by Customers Across India"
          subtext="From Bengaluru to Mumbai — thousands of car and bike owners rely on Fiixup for fast, professional doorstep repair service."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} showArea />
          ))}
        </div>

        <div className="mt-12 bg-white rounded-xl p-6 flex flex-wrap items-center justify-center gap-10 shadow-sm max-w-3xl mx-auto">
          {stats.map(({ value, label, isRating }) => (
            <div key={label} className="text-center">
              <p className="text-4xl font-bold text-gray-900">{value}</p>
              {isRating && (
                <div className="flex gap-0.5 justify-center my-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              )}
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { CityData } from '../types';

interface Props {
  city: CityData;
}

export function CityTestimonials({ city }: Props) {
  const stats = [
    { value: '4.9/5', label: 'Average Rating' },
    { value: '1,200+', label: `Reviews in ${city.name}` },
    { value: '98%', label: 'Would Recommend' },
    { value: '10,000+', label: `Vehicles Serviced in ${city.name}` },
  ];

  return (
    <section id="testimonials" className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <SectionHeading
          heading={city.testimonialsHeading}
          subtext={city.testimonialsSubtext}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {city.testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} showArea />
          ))}
        </div>

        <div className="mt-12 bg-white rounded-xl p-6 flex flex-wrap items-center justify-center gap-8 shadow-sm">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
