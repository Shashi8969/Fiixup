import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useEmailForm } from '../hooks';
import { FormToast } from './shared';
import { MAIN_PHONE_DISPLAY, MAIN_EMAIL, CITIES_LIST, TRUST_BADGES } from '../lib';

export function Contact() {
  const { form, loading, showSuccess, showError, sendEmail } = useEmailForm();

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Book Your Doorstep Auto Repair
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Available 24/7 across {CITIES_LIST.join(', ')} & more.
            Book online or call us — we respond within 2 minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Cities We Serve</h3>
                <p className="text-gray-600">{CITIES_LIST.join(' · ')}<br />More cities coming soon!</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Phone (24/7)</h3>
                <a href={`tel:+${MAIN_PHONE_DISPLAY.replace(/\s/g, '')}`} className="text-blue-600 font-semibold hover:underline">
                  {MAIN_PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a href={`mailto:${MAIN_EMAIL}`} className="text-blue-600 hover:underline">
                  {MAIN_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Service Hours</h3>
                <p className="text-gray-600">
                  24/7 — All days including holidays<br />
                  Emergency & scheduled bookings
                </p>
              </div>
            </div>

            {/* Trust badges */}
            <div className="bg-blue-50 rounded-xl p-5 space-y-2 mt-4">
              {TRUST_BADGES.map((badge) => (
                <p key={badge} className="text-sm text-gray-700 font-medium">{badge}</p>
              ))}
            </div>
          </div>

          {/* Booking form */}
          <div className="bg-gray-50 p-8 rounded-xl" id="contact-form">
            <h3 className="text-xl font-semibold mb-6">Book Doorstep Service</h3>

            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input type="text" name="name" required placeholder="Your name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input type="tel" name="phone" required placeholder="+91 98765 43210"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Your City</label>
                <select name="city" required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none">
                  <option value="">Select your city</option>
                  {CITIES_LIST.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Vehicle Type</label>
                <select name="vehicle" required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none">
                  <option value="">Select vehicle type</option>
                  <option>Car</option>
                  <option>Bike</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Service Needed</label>
                <select name="service" required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none">
                  <option value="">Select a service</option>
                  {['General Repair','Brake Service','Oil Change','Engine Diagnostics','AC Service','Battery & Electrical','Regular Maintenance','Emergency Breakdown'].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Your Area / Locality</label>
                <input type="text" name="location" required placeholder="e.g., Koramangala, T. Nagar, Hitech City"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Message (optional)</label>
                <textarea name="message" rows={3} placeholder="Describe your issue..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none" />
              </div>

              <button type="submit" disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-60">
                {loading ? 'Sending Request...' : 'Book Service Now'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <FormToast show={showSuccess} type="success" />
      <FormToast show={showError}   type="error"   />
    </section>
  );
}
