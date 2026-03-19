// src/app/pages/HomePage.tsx
import { SEO } from '../components/SEO';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Blog } from '../components/Blog';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';
import { Link } from 'react-router';
import { MapPin, ArrowRight } from 'lucide-react';

const cities = [
  { name: 'Bengaluru', slug: 'bengaluru', areas: 'Koramangala · Whitefield · Indiranagar', highlight: 'Pothole & monsoon damage specialists' },
  { name: 'Chennai',   slug: 'chennai',   areas: 'Anna Nagar · T. Nagar · OMR',            highlight: 'Coastal corrosion & AC experts' },
  { name: 'Hyderabad', slug: 'hyderabad', areas: 'Hitech City · Gachibowli · Banjara Hills', highlight: 'Summer heat & ORR breakdown service' },
  { name: 'Mumbai',    slug: 'mumbai',    areas: 'Andheri · Bandra · Powai · Thane',        highlight: 'Monsoon waterlogging rescue 24/7' },
];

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
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Doorstep Auto Repair — Now in 4 Cities
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Fiixup operates across India's major cities. Click your city for
              local service details, pricing, and coverage areas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cities.map((city) => (
              <Link
                key={city.slug}
                to={`/${city.slug}`}
                className="group p-6 border border-gray-200 rounded-xl hover:shadow-lg hover:border-blue-300 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors">
                      {city.name}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-sm text-gray-500 mb-3">{city.areas}</p>
                <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {city.highlight}
                </span>
              </Link>
            ))}
          </div>

          <p className="text-center text-gray-500 text-sm mt-8">
            More cities coming soon — Delhi, Pune, Kolkata & more 🚀
          </p>
        </div>
      </section>

      {/* Testimonials — H2: Trusted by Customers Across India */}
      <Testimonials />

      {/* Blog */}
      <Blog />

      {/* Contact — H2: Book Your Doorstep Auto Repair */}
      <Contact />
    </>
  );
}
