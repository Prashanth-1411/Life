import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Ambulance, Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About & Fleet' },
  { to: '/partnerships', label: 'Partnerships' },
  { to: '/contact', label: 'Contact / Book' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-navy-100 smooth-shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="bg-emergency-500 text-white p-2 rounded-xl group-hover:bg-emergency-600 transition-colors">
              <Ambulance className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-display font-bold text-navy-600">LifeLine</span>
              <span className="text-xl font-display font-bold text-emergency-500"> EMS</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === l.to
                    ? 'text-navy-600 bg-navy-50'
                    : 'text-navy-400 hover:text-navy-600 hover:bg-navy-50'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+18005551234"
              className="btn-primary text-sm py-2.5 px-5"
            >
              <Phone className="w-4 h-4" />
              Emergency: 1-800-555-1234
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg text-navy-500 hover:bg-navy-50 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-navy-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-2">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  pathname === l.to
                    ? 'text-navy-600 bg-navy-50'
                    : 'text-navy-400 hover:text-navy-600 hover:bg-navy-50'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href="tel:+18005551234"
              className="flex items-center gap-2 w-full mt-3 bg-emergency-500 text-white px-4 py-3 rounded-xl font-semibold text-sm hover:bg-emergency-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Emergency: 1-800-555-1234
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
