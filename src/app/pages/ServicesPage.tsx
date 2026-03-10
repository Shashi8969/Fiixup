import { SEO } from '../components/SEO';
import { Services } from '../components/Services';
import { Contact } from '../components/Contact';
import { CheckCircle, Clock, Shield, Award } from 'lucide-react';

export function ServicesPage() {
  return (
    <>
      <SEO
        title="Our Services"
        description="Comprehensive car and bike repair services at your doorstep in Bangalore. Oil change, brake service, engine diagnostics, AC repair, and more. 24/7 availability."
        keywords="car service Bangalore, bike repair, oil change, brake service, engine repair, AC service, doorstep mechanic"
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-700 mb-8">
              Professional auto care for cars and bikes, delivered to your doorstep across Bangalore
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="font-semibold">24/7 Available</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="font-semibold">Warranty Backed</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="font-semibold">Certified Techs</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <CheckCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="font-semibold">Quality Parts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <Services />

      {/* Service Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">How It Works</h2>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <h3 className="font-semibold text-xl mb-2">Book Service</h3>
                <p className="text-gray-600">
                  Call us or book online. Choose your preferred time and location.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <h3 className="font-semibold text-xl mb-2">We Come to You</h3>
                <p className="text-gray-600">
                  Our technician arrives at your location with all necessary tools and parts.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <h3 className="font-semibold text-xl mb-2">Expert Service</h3>
                <p className="text-gray-600">
                  Professional diagnosis and repair completed at your doorstep.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  4
                </div>
                <h3 className="font-semibold text-xl mb-2">Drive Away Happy</h3>
                <p className="text-gray-600">
                  Get back on the road with complete peace of mind and warranty coverage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Doorstep Service */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Choose Doorstep Service?</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Save Time</h3>
                  <p className="text-gray-600">
                    No need to drive to a garage, wait for hours, and drive back. We come to you while you work or relax.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Avoid Traffic</h3>
                  <p className="text-gray-600">
                    Bangalore's traffic is legendary. Why waste time when we can service your vehicle at your location?
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Complete Transparency</h3>
                  <p className="text-gray-600">
                    Watch the work being done. Ask questions. Understand exactly what's being fixed and why.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Emergency Ready</h3>
                  <p className="text-gray-600">
                    Breakdown on the road? We provide 24/7 emergency service anywhere in Bangalore.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Cost Effective</h3>
                  <p className="text-gray-600">
                    Lower overhead means better prices for you without compromising on quality.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Safe & Secure</h3>
                  <p className="text-gray-600">
                    Your vehicle stays with you. No need to leave it at an unfamiliar location.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />
    </>
  );
}