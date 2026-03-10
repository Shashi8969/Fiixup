import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    rating: 5,
    text: 'Amazing doorstep service! My car broke down near Koramangala and fiixup arrived within 30 minutes. Fixed the issue right there. Highly recommended!',
    date: 'March 2026',
    vehicle: 'Car Owner',
  },
  {
    name: 'Priya Sharma',
    rating: 5,
    text: 'Best bike service in Bangalore! They came to my office in Whitefield for regular servicing. Professional work and reasonable pricing.',
    date: 'February 2026',
    vehicle: 'Bike Owner',
  },
  {
    name: 'Arjun Reddy',
    rating: 5,
    text: 'Called them at 2 AM for an emergency. They were there in no time and got my car running. True 24/7 service! Thank you fiixup!',
    date: 'March 2026',
    vehicle: 'Car Owner',
  },
  {
    name: 'Sneha Patel',
    rating: 5,
    text: 'Transparent pricing and excellent service. The mechanic explained everything clearly. Will definitely use fiixup for all my bike maintenance.',
    date: 'January 2026',
    vehicle: 'Bike Owner',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what Bangalore residents say about our doorstep service.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.vehicle}</p>
                <p className="text-sm text-gray-500">{testimonial.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}