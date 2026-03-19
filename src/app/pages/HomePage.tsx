// src/app/pages/HomePage.tsx
import { SEO } from '../components/SEO';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Blog } from '../components/Blog';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';
import { CityCoverage } from '../components/CityCoverage';

// Homepage-specific JSON-LD schema
const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'Fiixup — Doorstep Car & Bike Repair',
  description: '24/7 doorstep car and bike repair service across India. Certified technicians at your home or office.',
  url: 'https://fiixup.in',
  telephone: '+918722777367',
  email: 'support@fiixup.com',
  openingHours: 'Mo-Su 00:00-24:00',
  areaServed: ['Bengaluru', 'Chennai', 'Hyderabad', 'Mumbai'],
  priceRange: '₹₹',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '10000',
    bestRating: '5',
  },
};

export function HomePage() {
  return (
    <>
      <SEO
        title="Fiixup — 24/7 Doorstep Car & Bike Repair Service in India"
        description="India's trusted 24/7 doorstep car and bike repair service. Certified mechanics at your home or office in Bengaluru, Chennai, Hyderabad & Mumbai. Honest pricing. Book now."
        keywords="doorstep car repair India, bike repair at home, mobile mechanic, 24/7 auto repair, car service Bengaluru, bike repair Chennai, mechanic Hyderabad, car repair Mumbai"
        url="https://fiixup.in"
        schema={homeSchema}
      />

      {/* Hero — H1 lives here */}
      <Hero />

      {/* Services — H2: Doorstep Car & Bike Repair Services */}
      <Services />

      {/* About — H2: India's Trusted Doorstep Auto Repair */}
      <About />

      {/* ── City coverage section ── */}
      <CityCoverage />
      {/* Testimonials — H2: Trusted by Customers Across India */}
      <Testimonials />

      {/* Blog */}
      <Blog />

      {/* Contact — H2: Book Your Doorstep Auto Repair */}
      <Contact />
    </>
  );
}
