// src/app/components/city/CityContact.tsx
// Your existing Contact.tsx — only phone, email, areas swapped via props
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import type { CityData } from "../../data/cities";

interface Props {
  city: CityData;
}

export function CityContact({ city }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    setLoading(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setLoading(false);
        setShowSuccess(true);
        form.current?.reset();
        setTimeout(() => setShowSuccess(false), 4000);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
        setShowError(true);
        setTimeout(() => setShowError(false), 4000);
      });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In Touch — {city.name}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Book your doorstep service in {city.name} or reach out with any
            questions. We're available 24/7 across {city.name}!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Service Area in {city.name}</h3>
                <p className="text-gray-600">
                  {city.areas.join(", ")} &amp; all areas citywide
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Phone (24/7)</h3>
                {/* City-specific phone */}
                <p className="text-gray-600">{city.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                {/* City-specific email */}
                <p className="text-gray-600">{city.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Service Hours</h3>
                <p className="text-gray-600">
                  24/7 Service Available
                  <br />
                  Emergency &amp; Regular Bookings
                  <br />
                  All Days of the Week
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form — hidden city field for email tracking */}
          <div className="bg-gray-50 p-8 rounded-xl" id="contact-form">
            <h3 className="text-xl font-semibold mb-6">
              Book Doorstep Service in {city.name}
            </h3>

            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              {/* Hidden field so you know which city submitted */}
              <input type="hidden" name="city" value={city.name} />

              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder={city.phone}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Vehicle Type</label>
                <select
                  name="vehicle"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
                >
                  <option value="">Select vehicle type</option>
                  <option>Car</option>
                  <option>Bike</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Service Needed</label>
                <select
                  name="service"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
                >
                  <option value="">Select a service</option>
                  <option>General Repair</option>
                  <option>Brake Service</option>
                  <option>Oil Change</option>
                  <option>Engine Diagnostics</option>
                  <option>AC Service</option>
                  <option>Battery &amp; Electrical</option>
                  <option>Regular Maintenance</option>
                  <option>Emergency Breakdown</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Location in {city.name}
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  placeholder={`e.g., ${city.areas[0]}, ${city.areas[1]}`}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Describe your issue or requirements..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-60"
              >
                {loading ? "Sending Request..." : "Book Service Now"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Service request sent successfully!
        </div>
      )}

      {showError && (
        <div className="fixed bottom-6 right-6 bg-red-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Failed to send request. Please try again.
        </div>
      )}
    </section>
  );
}
