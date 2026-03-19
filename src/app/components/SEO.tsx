// src/app/components/SEO.tsx
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  schema?: object; // Optional JSON-LD schema for rich results
}

export function SEO({
  title,
  description,
  keywords = 'doorstep car repair, bike service at home, mobile mechanic India, 24/7 auto repair, car repair Bengaluru, bike repair Chennai, doorstep mechanic Hyderabad, car service Mumbai',
  image = '/assets/og-image.webp',
  url = 'https://fiixup.in',
  type = 'website',
  schema,
}: SEOProps) {

  // Default LocalBusiness schema — overridden per page if schema prop is passed
  const defaultSchema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: 'Fiixup — Doorstep Car & Bike Repair',
    description: 'India\'s 24/7 doorstep car and bike repair service across Bengaluru, Chennai, Hyderabad & Mumbai.',
    url: 'https://fiixup.in',
    telephone: '+918722777367',
    email: 'support@fiixup.com',
    openingHours: 'Mo-Su 00:00-24:00',
    areaServed: ['Bengaluru', 'Chennai', 'Hyderabad', 'Mumbai'],
    priceRange: '₹₹',
    image: 'https://fiixup.in/assets/logo.webp',
    sameAs: [
      'https://www.instagram.com/fiixup',
      'https://www.facebook.com/fiixup',
    ],
  };

  const activeSchema = schema ?? defaultSchema;

  return (
    <Helmet>
      {/* ── Basic ── */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Fiixup" />
      <link rel="canonical" href={url} />

      {/* ── Open Graph ── */}
      <meta property="og:title"       content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image"       content={image} />
      <meta property="og:url"         content={url} />
      <meta property="og:type"        content={type} />
      <meta property="og:site_name"   content="Fiixup" />
      <meta property="og:locale"      content="en_IN" />

      {/* ── Twitter Card ── */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image"       content={image} />
      <meta name="twitter:site"        content="@fiixup" />

      {/* ── JSON-LD Schema ── */}
      <script type="application/ld+json">
        {JSON.stringify(activeSchema)}
      </script>
    </Helmet>
  );
}
