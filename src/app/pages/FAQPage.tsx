// src/app/pages/FAQPage.tsx
import { useState } from 'react';
import { ChevronDown, ChevronUp, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { SEO } from '../components/SEO';
import cities from '../data/cities';

const generalFaqCategories = [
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
  const [openItem, setOpenItem] = useState<string | null>(null);
  const toggle = (key: string) => setOpenItem(openItem === key ? null : key);

  return (
    <>
      <SEO
        title="FAQ — Doorstep Car & Bike Repair | Fiixup"
        description="Frequently asked questions about Fiixup's doorstep auto repair service. Learn about booking, pricing, warranty, car & bike services across Bengaluru, Chennai, Hyderabad & Mumbai."
        keywords="Fiixup FAQ, car repair FAQ, doorstep auto service questions, bike repair FAQ"
        url="https://fiixup.in/faq"
      />

      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Everything you need to know about Fiixup's doorstep car and bike repair service.
          </p>
        </div>
      </section>

      {/* ── City-specific FAQ links ── */}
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

      {/* ── General FAQ Sections ── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">

          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            General FAQs
          </h2>

          {generalFaqCategories.map((cat) => (
            <div key={cat.category} className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                {cat.category}
              </h3>
              <div className="space-y-3">
                {cat.faqs.map((faq, i) => {
                  const key = `${cat.category}-${i}`;
                  return (
                    <div
                      key={key}
                      className="border border-gray-200 rounded-xl overflow-hidden"
                    >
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
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Our team is available 24/7 to answer any questions you have.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="tel:+918722777367"
              className="bg-red-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-600 transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> +91 87227 77367
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
