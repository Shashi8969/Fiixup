// src/app/components/SEO.tsx
// Full SEO component — handles meta, OG, Twitter, canonical, and JSON-LD schema
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  schema?: object | object[];  // Pass any JSON-LD schema — single or array
  noindex?: boolean;           // Set true on /not-found, /city/not-found etc.
}

const BASE_URL = 'https://fiixup.in';
const DEFAULT_IMAGE = `${BASE_URL}/assets/og-image.webp`;

export function SEO({
  title,
  description,
  keywords = 'doorstep car repair India, bike repair at home, mobile mechanic, 24/7 auto repair, car service Bengaluru, bike repair Chennai, mechanic Hyderabad, car repair Mumbai',
  image = DEFAULT_IMAGE,
  url = BASE_URL,
  type = 'website',
  schema,
  noindex = false,
}: SEOProps) {
  const canonical = url.startsWith('http') ? url : `${BASE_URL}${url}`;

  return (
    <Helmet>
      {/* ── Basic ── */}
      <title>{title}</title>
      <meta name="description"  content={description} />
      <meta name="keywords"     content={keywords} />
      <meta name="robots"       content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      <meta name="author"       content="Fiixup" />
      <link rel="canonical"     href={canonical} />

      {/* ── Open Graph ── */}
      <meta property="og:title"       content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image"       content={image} />
      <meta property="og:url"         content={canonical} />
      <meta property="og:type"        content={type} />
      <meta property="og:site_name"   content="Fiixup" />
      <meta property="og:locale"      content="en_IN" />

      {/* ── Twitter Card ── */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:site"        content="@fiixup" />
      <meta name="twitter:title"       content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image"       content={image} />

      {/* ── JSON-LD Schema (per-page) ── */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(schema) ? schema : schema)}
        </script>
      )}
    </Helmet>
  );
}

// ─────────────────────────────────────────────────────
//  SCHEMA HELPERS — import and use in any page
// ─────────────────────────────────────────────────────

/** BreadcrumbList schema — pass array of { name, url } */
export function breadcrumbSchema(crumbs: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: crumb.url.startsWith('http') ? crumb.url : `${BASE_URL}${crumb.url}`,
    })),
  };
}

/** FAQPage schema — pass array of { q, a } */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

/** Service schema — for individual service pages */
export function serviceSchema({
  name,
  description,
  url,
  price,
}: {
  name: string;
  description: string;
  url: string;
  price: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${BASE_URL}${url}`,
    provider: {
      '@type': 'AutoRepair',
      name: 'Fiixup',
      url: BASE_URL,
      telephone: '+918722777367',
    },
    areaServed: ['Bengaluru', 'Chennai', 'Hyderabad', 'Mumbai'],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price,
      availability: 'https://schema.org/InStock',
    },
  };
}

/** LocalBusiness schema — for city pages */
export function localBusinessSchema({
  cityName,
  phone,
  url,
  areas,
}: {
  cityName: string;
  phone: string;
  url: string;
  areas: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: `Fiixup ${cityName} — Doorstep Car & Bike Repair`,
    description: `24/7 doorstep car and bike repair service in ${cityName}. Certified technicians at your home or office across ${areas.slice(0, 3).join(', ')}.`,
    url: `${BASE_URL}${url}`,
    telephone: phone,
    email: `${cityName.toLowerCase()}@fiixup.in`,
    openingHours: 'Mo-Su 00:00-24:00',
    areaServed: { '@type': 'City', name: cityName },
    priceRange: '₹₹',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1200',
      bestRating: '5',
    },
  };
}
