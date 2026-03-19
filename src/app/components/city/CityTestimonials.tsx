// src/app/components/city/CityTestimonials.tsx
import { Star, MapPin } from 'lucide-react';
import type { CityData } from '../../data/cities';

interface Props {
  city: CityData;
}

export function CityTestimonials({ city }: Props) {
  return (
    <section id="testimonials" className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">

        <div className="text-center mb-16">
          {/* ── City-specific H2 ── */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {city.testimonialsHeading}
          </h2>
          {/* ── City-specific subtext ── */}
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {city.testimonialsSubtext}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {city.testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md flex flex-col">

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-gray-700 mb-4 flex-1">"{testimonial.text}"</p>

              {/* Reviewer info */}
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.vehicle}</p>
                {/* ── City area shown — strong local SEO signal ── */}
                <p className="text-sm text-blue-600 font-medium flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" />
                  {testimonial.area}
                </p>
                <p className="text-xs text-gray-400 mt-1">{testimonial.date}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Schema-ready review summary strip ── */}
        <div className="mt-12 bg-white rounded-xl p-6 flex flex-wrap items-center justify-center gap-8 shadow-sm">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">4.9/5</p>
            <div className="flex gap-0.5 justify-center my-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-gray-500">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">1,200+</p>
            <p className="text-sm text-gray-500">Reviews in {city.name}</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">98%</p>
            <p className="text-sm text-gray-500">Would Recommend</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">10,000+</p>
            <p className="text-sm text-gray-500">Vehicles Serviced in {city.name}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
