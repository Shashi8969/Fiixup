import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import logo from "../../assets/logo.webp";
import { NavLink, Link } from "react-router";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navStyle = ({ isActive }: { isActive: boolean }) =>
    `transition-colors hover:text-blue-600 ${
      isActive
        ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
        : "text-gray-700"
    }`;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logo} alt="Fiixup" className="h-12 w-auto" />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={navStyle}>Home</NavLink>
            <NavLink to="/services" className={navStyle}>Services</NavLink>
            <NavLink to="/about" className={navStyle}>About</NavLink>
            <NavLink to="/blog" className={navStyle}>Blog</NavLink>
            <NavLink to="/contact" className={navStyle}>Contact</NavLink>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">

            <a
  href="tel:+918722777367"
  className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-semibold"
>
  <Phone className="w-4 h-4" />
  <span className="hidden sm:inline">Call Now</span>
</a>

            <Link
              to="/contact"
              className="hidden md:inline-flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Scheduled Service
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 border-t pt-4 flex flex-col gap-4">
            <NavLink to="/" className={navStyle} onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/services" className={navStyle} onClick={() => setMenuOpen(false)}>Services</NavLink>
            <NavLink to="/about" className={navStyle} onClick={() => setMenuOpen(false)}>About</NavLink>
            <NavLink to="/blog" className={navStyle} onClick={() => setMenuOpen(false)}>Blog</NavLink>
            <NavLink to="/contact" className={navStyle} onClick={() => setMenuOpen(false)}>Contact</NavLink>

          <a
  href="tel:+918722777367"
  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow hover:bg-blue-700 transition text-sm font-semibold"
>
  <Phone className="w-4 h-4" />
  <span className="hidden sm:inline">Call Now</span>
</a>
          </div>
        )}

      </div>
    </header>
  );
}