import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Users, ThumbsUp, Clock } from 'lucide-react';
import { Link } from 'react-router';

const stats = [
  { icon: Users, value: '10,000+', label: 'Happy Customers' },
  { icon: Clock, value: '24/7', label: 'Service Available' },
  { icon: ThumbsUp, value: '98%', label: 'Customer Satisfaction' },
  { icon: Award, value: '100%', label: 'Bangalore Coverage' },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose fiixup?</h2>
            <p className="text-lg text-gray-700 mb-6">
              fiixup brings the workshop to your doorstep! We're Bangalore's trusted 24/7 mobile auto repair service for both cars and bikes. No more waiting at garages - our certified technicians come to you, whether you're at home, office, or stranded on the road.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              We believe in transparent pricing, honest diagnostics, and quality service. With state-of-the-art mobile equipment and genuine parts, we ensure your vehicle receives professional care wherever you are in Bangalore.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold mb-1">24/7 Doorstep Service</h4>
                  <p className="text-gray-600">We come to you anytime, anywhere in Bangalore. Emergency breakdowns? We're just a call away.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold mb-1">Certified Technicians</h4>
                  <p className="text-gray-600">Our team is trained and certified to handle both car and bike repairs with expertise.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold mb-1">Transparent Pricing</h4>
                  <p className="text-gray-600">No hidden charges. Get detailed estimates before we start any work.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1631720040176-0d789a643a78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvJTIwcmVwYWlyJTIwZ2FyYWdlfGVufDF8fHx8MTc3MzA3NjU2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Auto repair garage"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center">
              <stat.icon className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}