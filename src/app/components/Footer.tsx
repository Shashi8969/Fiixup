// src/app/components/Footer.tsx
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail, Car, Bike } from 'lucide-react';
import { Link } from 'react-router';

const cities = [
  { name: 'Bengaluru', slug: 'bengaluru' },
  { name: 'Chennai',   slug: 'chennai'   },
  { name: 'Hyderabad', slug: 'hyderabad' },
  { name: 'Mumbai',    slug: 'mumbai'    },
];

const carServices = [
  { label: 'General Car Repair',   slug: 'car-general-repair'     },
  { label: 'Brake Service',        slug: 'car-brake-service'       },
  { label: 'Oil Change',           slug: 'car-oil-change'          },
  { label: 'Engine Diagnostics',   slug: 'car-engine-diagnostics'  },
  { label: 'AC Service',           slug: 'car-ac-service'          },
  { label: 'Battery & Electrical', slug: 'car-battery-electrical'  },
];

const bikeServices = [
  { label: 'Bike General Service', slug: 'bike-general-service'    },
  { label: 'Engine Repair',        slug: 'bike-engine-repair'      },
  { label: 'Electrical Works',     slug: 'bike-electrical-repair'  },
  { label: 'Brake & Clutch',       slug: 'bike-brake-clutch'       },
  { label: 'Parts Replacement',    slug: 'bike-parts-replacement'  },
  { label: 'Regular Maintenance',  slug: 'bike-regular-maintenance'},
];

const quickLinks = [
  { label: 'About Us',     to: '/about'    },
  { label: 'All Services', to: '/services' },
  { label: 'Blog',         to: '/blog'     },
  { label: 'FAQ',          to: '/faq'      },
  { label: 'Contact',      to: '/contact'  },
];

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">

      {/* ══════════════════════════════════════
          TOP SECTION — Brand + Contact
      ══════════════════════════════════════ */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            {/* Logo + tagline */}
            <div>
              <img src="/assets/logo.webp" alt="Fiixup" className="h-10 mb-3 brightness-0 invert" />
              <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
                India's 24/7 doorstep car & bike repair service.
                Certified technicians at your home or office.
              </p>
            </div>

            {/* Contact + Social */}
            <div className="flex flex-col sm:flex-row gap-6 sm:items-center">
              <div className="space-y-2 text-sm">
                <a href="tel:+918722777367"
                  className="flex items-center gap-2 text-white font-semibold hover:text-blue-400 transition-colors">
                  <Phone className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  +91 87227 77367
                </a>
                <a href="mailto:support@fiixup.com"
                  className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                  <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  support@fiixup.com
                </a>
              </div>

              <div className="flex gap-2">
                {[
                  { href: 'https://facebook.com/fiixup',  label: 'Facebook',  Icon: Facebook, hover: 'hover:bg-blue-600'  },
                  { href: 'https://twitter.com/fiixup',   label: 'Twitter',   Icon: Twitter,  hover: 'hover:bg-sky-500'   },
                  { href: 'https://instagram.com/fiixup', label: 'Instagram', Icon: Instagram,hover: 'hover:bg-pink-600'  },
                ].map(({ href, label, Icon, hover }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer"
                    aria-label={label}
                    className={`w-9 h-9 rounded-lg bg-gray-800 ${hover} flex items-center justify-center transition-colors`}>
                    <Icon className="w-4 h-4 text-white" />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          MIDDLE SECTION — Links grid
          Mobile:  2 cols (services | cities+quick)
          Desktop: 4 cols (car | bike | cities | quick)
      ══════════════════════════════════════ */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {/* ── CAR SERVICES ── */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Car className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">
                Car Services
              </h4>
            </div>
            <ul className="space-y-3">
              {carServices.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}
                    className="text-sm text-gray-400 hover:text-white transition-colors leading-snug">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── BIKE SERVICES ── */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Bike className="w-4 h-4 text-red-400 flex-shrink-0" />
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">
                Bike Services
              </h4>
            </div>
            <ul className="space-y-3">
              {bikeServices.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}
                    className="text-sm text-gray-400 hover:text-white transition-colors leading-snug">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── CITIES ── */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <MapPin className="w-4 h-4 text-green-400 flex-shrink-0" />
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">
                Cities
              </h4>
            </div>
            <ul className="space-y-3">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link to={`/${c.slug}`}
                    className="text-sm text-gray-400 hover:text-white transition-colors">
                    Fiixup {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── QUICK LINKS ── */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* ══════════════════════════════════════
          BOTTOM BAR
      ══════════════════════════════════════ */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-600">
          <p>&copy; 2026 Fiixup. All rights reserved. | Doorstep Auto Repair Across India</p>
          <p className="text-center">
            Available 24/7 · Bengaluru · Chennai · Hyderabad · Mumbai
          </p>
        </div>
      </div>

    </footer>
  );
}
