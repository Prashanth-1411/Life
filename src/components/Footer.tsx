import { Link } from 'react-router-dom';
import { Ambulance, Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About & Fleet' },
  { to: '/partnerships', label: 'Partnerships' },
  { to: '/contact', label: 'Contact / Book' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-emergency-500 text-white p-2 rounded-xl">
                <Ambulance className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-display font-bold">LifeLine</span>
                <span className="text-lg font-display font-bold text-emergency-500"> EMS</span>
              </div>
            </div>
            <p className="text-navy-300 text-sm leading-relaxed">
              Providing critical emergency medical services and non-emergency patient transport with clinical excellence, empathy, and unwavering reliability since 2003.
            </p>
            <div className="flex gap-3">
              {['COA', 'NAMED', 'CAAHEP'].map((badge) => (
                <span key={badge} className="text-[10px] font-bold text-navy-400 bg-navy-800 px-2.5 py-1 rounded uppercase tracking-widest">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-navy-400 mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {footerLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-navy-300 hover:text-white text-sm transition-colors flex items-center gap-1 group">
                    {l.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-navy-400 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-emergency-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">Emergency</p>
                  <a href="tel:+18005551234" className="text-sm text-navy-300 hover:text-white transition-colors">1-800-555-1234</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-navy-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">Non-Emergency</p>
                  <a href="tel:+18005555678" className="text-sm text-navy-300 hover:text-white transition-colors">1-800-555-5678</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-navy-400 mt-0.5 shrink-0" />
                <a href="mailto:dispatch@lifeline-ems.com" className="text-sm text-navy-300 hover:text-white transition-colors">dispatch@lifeline-ems.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-navy-400 mt-0.5 shrink-0" />
                <address className="text-sm text-navy-300 not-italic">742 Medical Center Dr, Suite 100, Chicago, IL 60601</address>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-navy-400 mb-4">Hours</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-navy-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">Emergency Dispatch</p>
                  <p className="text-sm text-emergency-400 font-bold">24 / 7 / 365</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-navy-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">Non-Emergency Booking</p>
                  <p className="text-sm text-navy-300">Mon–Sun: 6:00 AM – 10:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-navy-500 text-xs">&copy; {new Date().getFullYear()} LifeLine EMS. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-navy-500">
            <a href="#" className="hover:text-navy-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-navy-300 transition-colors">HIPAA Notice</a>
            <a href="#" className="hover:text-navy-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
