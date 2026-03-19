// src/app/components/Footer.tsx
import { Facebook, Twitter, Instagram, MapPin } from 'lucide-react';
import { Link } from 'react-router';

const cities = [
  { name: 'Bengaluru', slug: 'bengaluru' },
  { name: 'Chennai',   slug: 'chennai'   },
  { name: 'Hyderabad', slug: 'hyderabad' },
  { name: 'Mumbai',    slug: 'mumbai'    },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <img src="/assets/logo.webp" alt="Fiixup" className="h-12 mb-4 brightness-0 invert" />
            <p className="text-sm leading-relaxed mb-4">
              India's 24/7 doorstep car and bike repair service. Certified technicians,
              transparent pricing, and reliable repairs at your home or office.
            </p>
            <div className="flex gap-4">
              <button className="hover:text-blue-400 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="hover:text-blue-400 transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="hover:text-blue-400 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Car Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Car Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services/car-general-repair"     className="hover:text-blue-400 transition-colors">General Car Repair</Link></li>
              <li><Link to="/services/car-brake-service"      className="hover:text-blue-400 transition-colors">Brake Service</Link></li>
              <li><Link to="/services/car-oil-change"         className="hover:text-blue-400 transition-colors">Oil Change</Link></li>
              <li><Link to="/services/car-engine-diagnostics" className="hover:text-blue-400 transition-colors">Engine Diagnostics</Link></li>
              <li><Link to="/services/car-ac-service"         className="hover:text-blue-400 transition-colors">AC Service</Link></li>
              <li><Link to="/services/car-battery-electrical" className="hover:text-blue-400 transition-colors">Battery & Electrical</Link></li>
            </ul>
          </div>

          {/* Bike Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Bike Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services/bike-general-service"     className="hover:text-blue-400 transition-colors">Bike General Service</Link></li>
              <li><Link to="/services/bike-engine-repair"       className="hover:text-blue-400 transition-colors">Engine Repair</Link></li>
              <li><Link to="/services/bike-electrical-repair"   className="hover:text-blue-400 transition-colors">Electrical Works</Link></li>
              <li><Link to="/services/bike-brake-clutch"        className="hover:text-blue-400 transition-colors">Brake & Clutch</Link></li>
              <li><Link to="/services/bike-parts-replacement"   className="hover:text-blue-400 transition-colors">Parts Replacement</Link></li>
              <li><Link to="/services/bike-regular-maintenance" className="hover:text-blue-400 transition-colors">Regular Maintenance</Link></li>
            </ul>
          </div>

          {/* Cities + Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Cities</span>
            </h4>
            <ul className="space-y-2 text-sm mb-6">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link to={`/${c.slug}`} className="hover:text-blue-400 transition-colors">
                    Fiixup {c.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about"   className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/blog"    className="hover:text-blue-400 transition-colors">Blog</Link></li>
              <li><Link to="/faq"     className="hover:text-blue-400 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; 2026 Fiixup. All rights reserved. | Doorstep Auto Repair Across India</p>
          <p>
            <strong className="text-gray-300">24/7:</strong> +91 87227 77367 &nbsp;|&nbsp;
            <strong className="text-gray-300">Email:</strong> support@fiixup.com
          </p>
        </div>
      </div>
    </footer>
  );
}
