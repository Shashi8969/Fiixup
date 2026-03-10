import { SEO } from '../components/SEO';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Blog } from '../components/Blog';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';

export function HomePage() {
  return (
    <>
      <SEO
        title="Fiixup - 24/7 Doorstep Car & Bike Repair Service in Bangalore"
        description="24/7 doorstep car and bike repair service across Bangalore. Expert mechanics at your location. Quality service, honest pricing, and reliable repairs."
        keywords="doorstep car service Bangalore, mobile bike repair, 24/7 mechanic Bangalore, car repair at home, bike service doorstep"
      />
      <Hero />
      <Services />
      <About />
      <Blog />
      <Testimonials />
      <Contact />
    </>
  );
}
