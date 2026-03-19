// src/app/pages/CityPage.tsx
import { useParams, Navigate } from "react-router";
import { getCityBySlug } from "../data/cities";
import { CityHero } from "../components/city/CityHero";
import { CityContact } from "../components/city/CityContact";
import { Services } from "../components/Services";
import { Testimonials } from "../components/Testimonials";
import { About } from "../components/About";
import { SEO } from "../components/SEO";

export default function CityPage() {
  const { cityName } = useParams<{ cityName: string }>();
  const city = getCityBySlug(cityName ?? "");

  // If city slug doesn't exist → 404
  if (!city) return <Navigate to="/not-found" replace />;

  return (
    <>
      <SEO
        title={city.metaTitle}
        description={city.metaDescription}
        keywords={city.metaKeywords}
        url={`https://fiixup.vercel.app/city/${city.slug}`}
      />

      {/* Hero - city-specific tagline, phone, areas */}
      <CityHero city={city} />

      {/* Services - fully reused, no changes needed */}
      <Services />

      {/* About - fully reused */}
      <About />

      {/* Testimonials - fully reused */}
      <Testimonials />

      {/* Contact - city-specific phone, email, areas */}
      <CityContact city={city} />
    </>
  );
}
