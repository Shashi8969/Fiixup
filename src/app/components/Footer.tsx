// src/app/components/Footer.tsx
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router';

const cities = [
  { name: 'Bengaluru', slug: 'bengaluru' },
  { name: 'Chennai',   slug: 'chennai'   },
  { name: 'Hyderabad', slug: 'hyderabad' },
  { name: 'Mumbai',    slug: 'mumbai'    },
];

const carServices = [
  { label: 'General Car Repair',  slug: 'car-general-repair'     },
  { label: 'Brake Service',       slug: 'car-brake-service'       },
  { label: 'Oil Change',          slug: 'car-oil-change'          },
  { label: 'Engine Diagnostics',  slug: 'car-engine-diagnostics'  },
  { label: 'AC Service',          slug: 'car-ac-service'          },
  { label: 'Battery & Electrical',slug: 'car-battery-electrical'  },
];

const bikeServices = [
  { label: 'Bike General Service', slug: 'bike-general-service'    },
  { label: 'Engine Repair',        slug: 'bike-engine-repair'      },
  { label: 'Electrical Works',     slug: 'bike-electrical-repair'  },
  { label: 'Brake & Clutch',       slug: 'bike-brake-clutch'       },
  { label: 'Parts Replacement',    slug: 'bike-parts-replacement'  },
  { label: 'Regular Maintenance',  slug: 'bike-regular-maintenance'},
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">

      {/* ── Main footer grid ── */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">

          {/* ── Brand — full width on mobile, 2 cols on lg ── */}
          <div className="lg:col-span-2">
            <img src="/assets/logo.webp" alt="Fiixup" className="h-12 mb-4 brightness-0 invert" />
            <p className="text-sm leading-relaxed text-gray-400 mb-5 max-w-sm">
              India's 24/7 doorstep car and bike repair service. Certified technicians,
              transparent pricing, and reliable repairs at your home or office.
            </p>

            {/* Contact info */}
            <div className="space-y-2 mb-5 text-sm">
              <a href="tel:+918722777367" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                <Phone className="w-4 h-4 text-blue-500 flex-shrink-0" />
                +91 87227 77367
              </a>
              <a href="mailto:support@fiixup.com" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                support@fiixup.com
              </a>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              <a href="https://facebook.com/fiixup" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://twitter.com/fiixup" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-sky-500 flex items-center justify-center transition-colors"
                aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/fiixup" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-pink-600 flex items-center justify-center transition-colors"
                aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* ── Services — 2 columns on mobile, 1 each on lg ── */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Our Services
            </h4>

            {/* 2-col grid on all sizes — fills empty space on mobile */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-0">

              {/* Car services column */}
              <div>
                <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                  🚗 Car
                </p>
                <ul className="space-y-2">
                  {carServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="text-sm text-gray-400 hover:text-blue-400 transition-colors leading-snug block"
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bike services column */}
              <div>
                <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                  🏍️ Bike
                </p>
                <ul className="space-y-2">
                  {bikeServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="text-sm text-gray-400 hover:text-red-400 transition-colors leading-snug block"
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* ── Cities + Quick Links — side by side on mobile ── */}
          <div className="col-span-1">

            {/* Cities */}
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-blue-400" /> Cities
            </h4>
            <ul className="space-y-2 text-sm mb-6">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/${c.slug}`}
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Quick Links */}
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about"   className="text-gray-400 hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/services"className="text-gray-400 hover:text-blue-400 transition-colors">All Services</Link></li>
              <li><Link to="/blog"    className="text-gray-400 hover:text-blue-400 transition-colors">Blog</Link></li>
              <li><Link to="/faq"     className="text-gray-400 hover:text-blue-400 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>&copy; 2026 Fiixup. All rights reserved. | Doorstep Auto Repair Across India</p>
          <p className="text-center">
            Available 24/7 · Bengaluru · Chennai · Hyderabad · Mumbai
          </p>
        </div>
      </div>

    </footer>
  );
}
