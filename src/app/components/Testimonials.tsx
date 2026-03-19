// src/app/components/Testimonials.tsx
import { Star, MapPin } from 'lucide-react';

// General testimonials — spread across multiple cities for national SEO
const testimonials = [
  {
    name: 'Rajesh Kumar',
    rating: 5,
    text: 'Amazing service! My car broke down near Koramangala and Fiixup arrived within 25 minutes. Fixed on the spot. Highly recommended!',
    date: 'March 2026',
    vehicle: 'Car Owner',
    area: 'Bengaluru',
  },
  {
    name: 'Priya Sharma',
    rating: 5,
    text: 'Best doorstep bike service I\'ve used. They came to my office in Chennai for regular servicing. Professional work and honest pricing.',
    date: 'February 2026',
    vehicle: 'Bike Owner',
    area: 'Chennai',
  },
  {
    name: 'Arjun Reddy',
    rating: 5,
    text: 'Called at 2 AM in Hyderabad for an emergency — they were there in 30 minutes and got my car running. True 24/7 service!',
    date: 'March 2026',
    vehicle: 'Car Owner',
    area: 'Hyderabad',
  },
  {
    name: 'Sneha Desai',
    rating: 5,
    text: 'My Activa got waterlogged in Mumbai rains. Fiixup came immediately and saved the engine. Couldn\'t be more grateful!',
    date: 'January 2026',
    vehicle: 'Bike Owner',
    area: 'Mumbai',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">

        {/* ── Heading ── */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Customers Across India
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From Bengaluru to Mumbai — thousands of car and bike owners rely on Fiixup
            for fast, professional doorstep repair service.
          </p>
        </div>

        {/* ── Review cards ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white p-6 rounded-xl shadow-md flex flex-col">
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 flex-1">"{t.text}"</p>
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{t.name}</p>
                <p className="text-sm text-gray-500">{t.vehicle}</p>
                <p className="text-sm text-blue-600 font-medium flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" /> {t.area}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{t.date}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Rating summary ── */}
        <div className="mt-12 bg-white rounded-xl p-6 flex flex-wrap items-center justify-center gap-10 shadow-sm max-w-3xl mx-auto">
          <div className="text-center">
            <p className="text-4xl font-bold text-gray-900">4.9</p>
            <div className="flex gap-0.5 justify-center my-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-gray-500">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-gray-900">10,000+</p>
            <p className="text-sm text-gray-500">Vehicles Serviced</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-gray-900">98%</p>
            <p className="text-sm text-gray-500">Would Recommend</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-gray-900">4</p>
            <p className="text-sm text-gray-500">Cities Covered</p>
          </div>
        </div>

      </div>
    </section>
  );
}
