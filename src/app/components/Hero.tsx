import { ImageWithFallback } from './figma/ImageWithFallback';
import { CheckCircle, MapPin } from 'lucide-react';
import { Link } from 'react-router';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-blue-100 py-12 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
              <MapPin className="w-4 h-4" />
              Serving Bangalore
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              24/7 Doorstep Auto Repair Service
            </h1>
            <p className="text-lg text-gray-700">
              Professional car and bike repair at your doorstep. Quality service, honest pricing, and reliable repairs anywhere in Bangalore, anytime.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>24/7 Emergency Service Available</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Doorstep Service Across Bangalore</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Both Car & Bike Service</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Certified Technicians</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/contact#contact-form"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Book Service Now
              </Link>
              <a
                href="tel:+918722777367"
                className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Right content with image + form */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl h-150 w-full" >
              <ImageWithFallback
                src="/assets/Car_mechanic_700x1049.webp"
                alt="Professional mechanic working on car"
                className="w-full h-full object-cover" fetchPriority='high'
                rel='preload'
              />
            </div>

            {/* Overlay form */}
            <div className="absolute inset-0 flex items-center justify-center">
<form className="bg-white bg-opacity-80 p-6 rounded-xl shadow-lg w-[90%] max-w-lg">

                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Repair at Your Doorstep - Book Now!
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
                  placeholder="87227 77367"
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

            {/* Yellow badge */}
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