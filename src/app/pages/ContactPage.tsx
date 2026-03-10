import { SEO } from '../components/SEO';
import { Contact } from '../components/Contact';

export function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with fiixup for 24/7 doorstep car and bike service in Bangalore. Call +91 98765 43210 or book online. Available across all Bangalore locations."
        keywords="contact fiixup, book service Bangalore, 24/7 mechanic, emergency car service, doorstep auto repair"
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-700">
              Available 24/7 across Bangalore. Reach out for emergency service or schedule your appointment.
            </p>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
