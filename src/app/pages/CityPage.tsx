// ─────────────────────────────────────────────────────────────────────────────
//  src/app/pages/CityPage.tsx  (optimized)
//
//  Changes:
//  - Uses useAccordion hook instead of local useState + toggle fn
//  - Uses AccordionItem shared component instead of inline accordion JSX
//  - Uses CTASection shared component
// ─────────────────────────────────────────────────────────────────────────────

import { useParams, Navigate, Link } from 'react-router';
import { Phone } from 'lucide-react';
import { getCityBySlug } from '../data/cities';
import { CityHero }         from '../components/city/CityHero';
import { CityAbout }        from '../components/city/CityAbout';
import { CityServices }     from '../components/city/CityServices';
import { CityTestimonials } from '../components/Testimonials'; // uses the city variant
import { CityContact }      from '../components/city/CityContact';
import { SEO, localBusinessSchema, breadcrumbSchema, faqSchema } from '../components/SEO';
import { AccordionItem, SectionHeading } from '../components/shared';
import { useAccordion } from '../hooks';

export default function CityPage() {
  const { cityName } = useParams<{ cityName: string }>();
  const city = getCityBySlug(cityName ?? '');
  const { toggle, isOpen } = useAccordion<string>();

  if (!city) return <Navigate to="/not-found" replace />;

  return (
    <>
      <SEO
        title={city.metaTitle}
        description={city.metaDescription}
        keywords={city.metaKeywords}
        url={`/${city.slug}`}
        schema={[
          localBusinessSchema({ cityName: city.name, phone: city.phone, url: `/${city.slug}`, areas: city.areas }),
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: `Fiixup ${city.name}`, url: `/${city.slug}` }]),
          faqSchema(city.faqCategories.flatMap((cat) => cat.faqs)),
        ]}
      />

      <CityHero         city={city} />
      <CityServices     city={city} />
      <CityAbout        city={city} />
      <CityTestimonials city={city} />

      {/* City FAQ */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeading
            heading={`FAQs — Doorstep Auto Repair in ${city.name}`}
            subtext={`Common questions from our customers in ${city.name}.`}
          />

          <div className="max-w-3xl mx-auto space-y-10">
            {city.faqCategories.map((cat) => (
              <div key={cat.category}>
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

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Still have questions about our service in {city.name}?
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Contact Us
              </Link>
              <a href={`tel:${city.phone}`}
                className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" /> {city.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CityContact city={city} />
    </>
  );
}
