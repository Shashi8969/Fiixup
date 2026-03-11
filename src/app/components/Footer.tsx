import { Facebook, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <img src="/assets/logo.webp" alt="fiixup" className="h-12 mb-4 brightness-0 invert" />
            <p className="text-sm">
              24/7 doorstep auto repair service for cars and bikes across Bangalore. Quality service at your convenience.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-blue-400 transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Car Repair & Maintenance</li>
              <li>Bike Repair & Servicing</li>
              <li>Emergency Breakdown Service</li>
              <li>Regular Maintenance</li>
              <li>Doorstep Oil Change</li>
              <li>Battery & Electrical</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Connect</h4>
            <div className="flex gap-4 mb-4">
              <button className="hover:text-blue-400 transition-colors" aria-label="Facebook">
                <Facebook className="w-6 h-6" />
              </button>
              <button className="hover:text-blue-400 transition-colors" aria-label="Twitter">
                <Twitter className="w-6 h-6" />
              </button>
              <button className="hover:text-blue-400 transition-colors" aria-label="Instagram">
                <Instagram className="w-6 h-6" />
              </button>
            </div>
            <p className="text-sm">
              <strong>24/7 Support:</strong> +91 87227 77367<br />
              <strong>Email:</strong> support@fiixup.com<br />
              <strong>Service Area:</strong> All Bangalore
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-sm text-center">
          <p>&copy; 2026 fiixup. All rights reserved. | Doorstep Auto Repair Service Bangalore</p>
        </div>
      </div>
    </footer>
  );
}