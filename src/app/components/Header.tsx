import { Wrench, Phone, Mail } from 'lucide-react';
import logo from '../../assets/logo.png';
import { Link } from 'react-router';

export function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="fiixup" className="h-12" />
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/services" className="hover:text-blue-600 transition-colors">Services</Link>
            <Link to="/about" className="hover:text-blue-600 transition-colors">About</Link>
            <Link to="/blog" className="hover:text-blue-600 transition-colors">Blog</Link>
            <Link to="/contact" className="hover:text-blue-600 transition-colors">Contact</Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <a href="tel:+918722777367" className="flex items-center gap-2 text-blue-600">
              <Phone className="w-4 h-4" />
              <span className="font-semibold">+91 87227 77367</span>
            </a>
            <Link 
              to="/contact" 
              className="hidden md:flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Scheduled Service
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}