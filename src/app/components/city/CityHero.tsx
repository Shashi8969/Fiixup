// src/app/components/city/CityHero.tsx
// Reuses your Hero layout — only swaps city-specific text & phone
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { CheckCircle, MapPin } from "lucide-react";
import { Link } from "react-router";
import type { CityData } from "../../data/cities";

interface Props {
  city: CityData;
}

export function CityHero({ city }: Props) {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-blue-100 py-12 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left content */}
          <div className="space-y-6">
            {/* City badge — swaps city name */}
            <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
              <MapPin className="w-4 h-4" />
              {city.heroTagline}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              24/7 Doorstep Auto Repair Service in {city.name}
            </h1>

            <p className="text-lg text-gray-700">
              Professional car and bike repair at your doorstep in {city.name},{" "}
              {city.state}. Quality service, honest pricing, and reliable repairs
              anywhere in {city.name}, anytime.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>24/7 Emergency Service Available in {city.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>
                  Doorstep Service Across {city.name} —{" "}
                  {city.areas.slice(0, 3).join(", ")} & more
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Both Car &amp; Bike Service</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Certified Technicians</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to={`/city/${city.slug}/contact`}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Book Service Now
              </Link>
              <a
                href={`tel:${city.phone}`}
                className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Right — same image + inline form (reused as-is) */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl h-150 w-full">
              <ImageWithFallback
                src="/assets/Car_mechanic_700x1049.webp"
                alt={`Professional mechanic in ${city.name}`}
                className="w-full h-full object-cover"
                fetchPriority="high"
              />
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <form className="bg-white bg-opacity-80 p-6 rounded-xl shadow-lg w-[90%] max-w-lg">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Repair at Your Doorstep in {city.name} — Book Now!
                </h2>
                <label
                  htmlFor="mobile"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Enter Mobile Number
                </label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  placeholder={city.phone}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 mb-4"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Request Service
                </button>
              </form>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-yellow-400 text-gray-900 p-6 rounded-xl shadow-lg">
              <p className="text-3xl font-bold">20+</p>
              <p className="text-sm">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
