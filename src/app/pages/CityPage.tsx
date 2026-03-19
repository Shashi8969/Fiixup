// src/app/pages/CityPage.tsx
import { useParams, Navigate, Link } from "react-router";
import { useState } from "react";
import { getCityBySlug } from "../data/cities";
import { CityHero } from "../components/city/CityHero";
import { CityAbout } from "../components/city/CityAbout";
import { CityServices } from "../components/city/CityServices";
import { CityTestimonials } from "../components/city/CityTestimonials";
import { CityContact } from "../components/city/CityContact";
import { SEO, localBusinessSchema, breadcrumbSchema, faqSchema } from '../components/SEO';
import { ChevronDown, ChevronUp, Phone } from "lucide-react";

export default function CityPage() {
  const { cityName } = useParams<{ cityName: string }>();
  const city = getCityBySlug(cityName ?? "");
  const [openItem, setOpenItem] = useState<string | null>(null);

  if (!city) return <Navigate to="/not-found" replace />;

  const toggle = (key: string) =>
    setOpenItem(openItem === key ? null : key);

  return (
    <>
      <SEO
        title={city.metaTitle}
        description={city.metaDescription}
        keywords={city.metaKeywords}
        url={`/${city.slug}`}
        schema={[
          // LocalBusiness — star ratings in Google search results
          localBusinessSchema({
            cityName: city.name,
            phone: city.phone,
            url: `/${city.slug}`,
            areas: city.areas,
          }),
          // Breadcrumb — shows Home > Bengaluru in Google
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: `Fiixup ${city.name}`, url: `/${city.slug}` },
          ]),
          // FAQ schema — city FAQs appear in "People Also Ask" on Google
          faqSchema(
            city.faqCategories.flatMap((cat) => cat.faqs)
          ),
        ]}
      />
      {/* Hero — city name, phone, areas */}
      <CityHero city={city} />

      {/* Services — city H2, H3s, internal links to /services/* */}
      <CityServices city={city} />

      {/* About — city H2, paragraphs, highlights */}
      <CityAbout city={city} />

      {/* Testimonials — city reviews with area names */}
      <CityTestimonials city={city} />

      {/* City FAQ */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              FAQs — Doorstep Auto Repair in {city.name}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Common questions from our customers in {city.name}.
            </p>
          </div>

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
                      <div key={key} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                        <button
                          onClick={() => toggle(key)}
                          className="w-full flex items-center justify-between p-5 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                        >
                          <span>{faq.q}</span>
                          {openItem === key
                            ? <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                            : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
                        </button>
                        {openItem === key && (
                          <div className="px-5 pb-5 pt-3 text-gray-600 leading-relaxed border-t border-gray-100">
                            {faq.a}
                          </div>
                        )}
                      </div>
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
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Contact Us
              </Link>
              <a
                href={`tel:${city.phone}`}
                className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" /> {city.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact — city phone, email, areas */}
      <CityContact city={city} />
    </>
  );
}
