import { SEO } from '../components/SEO';
import { About } from '../components/About';
import { Testimonials } from '../components/Testimonials';
import { Award, Users, ThumbsUp, Clock, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about fiixup - Bangalore's trusted 24/7 doorstep auto repair service. Certified technicians, transparent pricing, and quality service for cars and bikes."
        keywords="about fiixup, doorstep mechanic Bangalore, mobile auto repair, certified mechanics, car bike service"
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About fiixup</h1>
            <p className="text-xl text-gray-700">
              Revolutionizing auto care with 24/7 doorstep service across Bangalore
            </p>
          </div>
        </div>
      </section>

      {/* Main About Section */}
      <About />

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Our Story</h2>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-700 mb-6">
                fiixup was born from a simple observation: vehicle owners in Bangalore waste countless hours visiting garages, waiting for service, and dealing with unexpected repair bills. We knew there had to be a better way.
              </p>
              
              <p className="text-lg text-gray-700 mb-6">
                Founded in 2020, we started with a vision to bring professional auto repair services directly to people's doorsteps. What began as a small team of passionate mechanics has grown into Bangalore's most trusted doorstep auto service provider.
              </p>
              
              <p className="text-lg text-gray-700 mb-6">
                Today, we serve over 10,000 happy customers across Bangalore, providing 24/7 service for both cars and bikes. Our certified technicians are equipped with mobile workshops, genuine parts, and the expertise to handle any repair at your location.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-xl mb-2">Our Mission</h3>
                <p className="text-gray-600">
                  To make vehicle maintenance convenient, transparent, and accessible for every vehicle owner in Bangalore.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-xl mb-2">Our Vision</h3>
                <p className="text-gray-600">
                  To become India's leading doorstep auto service provider, setting new standards for quality and convenience.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ThumbsUp className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-xl mb-2">Our Values</h3>
                <p className="text-gray-600">
                  Honesty, quality, customer-first approach, and continuous innovation in everything we do.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What Sets Us Apart</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Certified Excellence</h3>
                  <p className="text-gray-600">
                    All our technicians are ASE certified with extensive training in both traditional and modern vehicle systems.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">True 24/7 Service</h3>
                  <p className="text-gray-600">
                    Not just customer support - we provide actual repair services round the clock, including emergencies.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Transparent Pricing</h3>
                  <p className="text-gray-600">
                    Detailed estimates before work begins. No hidden charges, no surprises - just honest pricing.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Genuine Parts</h3>
                  <p className="text-gray-600">
                    We use only authentic parts from trusted suppliers, backed by manufacturer warranties.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Complete Coverage</h3>
                  <p className="text-gray-600">
                    Every corner of Bangalore is covered. From Whitefield to Jayanagar, we're always nearby.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Digital Convenience</h3>
                  <p className="text-gray-600">
                    Easy online booking, real-time tracking, digital service history, and cashless payments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Team</h2>
            <p className="text-lg text-gray-700 mb-12">
              fiixup is powered by a team of 50+ certified technicians, support staff, and auto care experts. Each member is carefully selected, thoroughly trained, and passionate about providing exceptional service.
            </p>
            
            <div className="bg-blue-50 p-8 rounded-xl">
              <p className="text-xl font-semibold mb-4">Join Our Team</p>
              <p className="text-gray-700 mb-6">
                We're always looking for skilled technicians who share our commitment to quality and customer service.
              </p>
              <Link 
                to="/contact" 
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                View Career Opportunities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />
    </>
  );
}