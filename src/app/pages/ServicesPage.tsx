// src/app/pages/ServicesPage.tsx
// Route: /services

import { Link } from 'react-router';
import { Car, Bike, Phone, CheckCircle, Clock, Shield, Award, ArrowRight } from 'lucide-react';
import { carServices, bikeServices } from '../data/services';
import { SEO } from '../components/SEO';

export function ServicesPage() {
  return (
    <>
      <SEO
        title="All Car & Bike Doorstep Repair Services in Bangalore | Fiixup"
        description="Browse all Fiixup doorstep auto repair services — car repair, bike service, oil change, AC service, brake repair, engine diagnostics & more. Certified techs. 24/7 available across Bangalore, Chennai, Hyderabad & Mumbai."
        keywords="car service Bangalore, bike service Bangalore, doorstep auto repair, mobile mechanic, 24/7 car repair, oil change, brake service, AC repair"
        url="https://fiixup.in/services"
      />

      {/* ═══════════════════════════════════
          HERO
      ═══════════════════════════════════ */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Doorstep Car & Bike Repair Services
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            From routine oil changes to emergency repairs — our certified technicians come
            to your home or office across Bangalore, Chennai, Hyderabad & Mumbai, 24/7.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact#contact-form"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Book a Service
            </Link>
            <a
              href="tel:+918722777367"
              className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          TRUST STRIP
      ═══════════════════════════════════ */}
      <section className="bg-white border-b border-gray-100 py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Clock,        label: '24/7 Service',        sub: 'Emergency & regular' },
              { icon: Award,        label: 'Certified Techs',     sub: 'Trained professionals' },
              { icon: Shield,       label: '30-Day Warranty',     sub: 'On all repairs' },
              { icon: CheckCircle,  label: 'Transparent Pricing', sub: 'No hidden charges' },
            ].map(({ icon: TIcon, label, sub }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <TIcon className="w-6 h-6 text-green-600 mb-1" />
                <p className="font-bold text-gray-900 text-sm">{label}</p>
                <p className="text-xs text-gray-500">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          CAR SERVICES
      ═══════════════════════════════════ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              <Car className="w-7 h-7 text-blue-600" />
              Car Services
            </h2>
          </div>
          <p className="text-gray-600 mb-8">
            Professional car repair & maintenance at your doorstep. All makes & models covered.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {carServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group p-6 border border-gray-200 rounded-xl hover:shadow-lg hover:border-blue-300 transition-all flex flex-col"
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="w-12 h-12 text-blue-600" />
                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all mt-1" />
                  </div>

                  {/* SEO: H3 with service name */}
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                    {service.shortTitle}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 flex-1">{service.tagline}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-blue-600 font-bold">From {service.price}</span>
                      <span className="text-gray-400 text-xs ml-2">· {service.duration}</span>
                    </div>
                    <span className="text-xs bg-green-50 text-green-700 font-semibold px-2 py-1 rounded-full">
                      24/7
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          BIKE SERVICES
      ═══════════════════════════════════ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              <Bike className="w-7 h-7 text-red-600" />
              Bike Services
            </h2>
          </div>
          <p className="text-gray-600 mb-8">
            Complete two-wheeler servicing & repair at your home or office. All brands covered.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikeServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group p-6 border border-gray-200 rounded-xl hover:shadow-lg hover:border-red-300 transition-all bg-white flex flex-col"
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="w-12 h-12 text-red-600" />
                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-red-600 group-hover:translate-x-1 transition-all mt-1" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors mb-2">
                    {service.shortTitle}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 flex-1">{service.tagline}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-red-600 font-bold">From {service.price}</span>
                      <span className="text-gray-400 text-xs ml-2">· {service.duration}</span>
                    </div>
                    <span className="text-xs bg-green-50 text-green-700 font-semibold px-2 py-1 rounded-full">
                      24/7
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { n: '1', title: 'Book Service',       desc: 'Call us or book online. Choose your time and location.' },
              { n: '2', title: 'We Come to You',     desc: 'Technician arrives at your doorstep with tools & parts.' },
              { n: '3', title: 'Expert Service',     desc: 'Professional diagnosis & repair done at your location.' },
              { n: '4', title: 'Drive Away Happy',   desc: '30-day warranty, digital receipt, and peace of mind.' },
            ].map(({ n, title, desc }) => (
              <div key={n} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-md">
                  {n}
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          WHY DOORSTEP
      ═══════════════════════════════════ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Doorstep Service?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Save Time',             desc: "No driving to a garage, waiting for hours, and driving back. We come to you while you work or relax." },
              { title: 'Avoid Traffic',          desc: "Why waste time in traffic when we can service your vehicle at your home or office?" },
              { title: 'Complete Transparency',  desc: "Watch the work being done. Understand exactly what's being fixed and why — no surprises." },
              { title: 'Emergency Ready',        desc: "Breakdown on the road? We provide 24/7 emergency service anywhere across our cities." },
              { title: 'Cost Effective',         desc: "Lower overhead means better prices for you without compromising on quality or parts." },
              { title: 'Safe & Secure',          desc: "Your vehicle stays with you. No need to leave it at an unfamiliar garage." },
            ].map(({ title, desc }) => (
              <div key={title} className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-1">{title}</h3>
                  <p className="text-gray-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          BOTTOM CTA
      ═══════════════════════════════════ */}
      <section className="py-16 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Not Sure What You Need?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Call us and describe the problem — we'll tell you exactly what service you need, with no obligation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact#contact-form"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors"
            >
              Book Service Now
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
