import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Book your doorstep service now or reach out with any questions. We're available 24/7 across Bangalore!
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Service Area</h3>
                <p className="text-gray-600">All across Bangalore<br />Doorstep service available citywide</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Phone (24/7)</h3>
                <p className="text-gray-600">+91 87227 77367</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="text-gray-600">support@fiixup.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Service Hours</h3>
                <p className="text-gray-600">
                  24/7 Service Available<br />
                  Emergency & Regular Bookings<br />
                  All Days of the Week
                </p>
              </div>
            </div>
          </div>
          <section id="contact-form">
          <div className="bg-gray-50 p-8 rounded-xl">
            <h3 className="text-xl font-semibold mb-6">Book Doorstep Service</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <input 
                  type="text" 
                  id="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone</label>
                <input 
                  type="tel" 
                  id="phone"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder="+91 87227 77367"
                />
              </div>
              
              <div>
                <label htmlFor="vehicle" className="block text-sm font-medium mb-2">Vehicle Type</label>
                <select 
                  id="vehicle"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                >
                  <option>Select vehicle type</option>
                  <option>Car</option>
                  <option>Bike</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="service" className="block text-sm font-medium mb-2">Service Needed</label>
                <select 
                  id="service"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                >
                  <option>Select a service</option>
                  <option>General Repair</option>
                  <option>Brake Service</option>
                  <option>Oil Change</option>
                  <option>Engine Diagnostics</option>
                  <option>AC Service</option>
                  <option>Battery & Electrical</option>
                  <option>Regular Maintenance</option>
                  <option>Emergency Breakdown</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="location" className="block text-sm font-medium mb-2">Location in Bangalore</label>
                <input 
                  type="text" 
                  id="location"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder="e.g., Koramangala, Whitefield, etc."
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  id="message"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder="Describe your issue or requirements..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Book Service Now
              </button>
            </form>
          </div>
          </section>
        </div>
      </div>
    </section>
  );
}