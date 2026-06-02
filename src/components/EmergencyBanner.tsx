import { Phone, ChevronRight } from 'lucide-react';

export default function EmergencyBanner() {
  return (
    <a
      href="tel:+18005551234"
      className="group block w-full bg-emergency-500 hover:bg-emergency-600 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-3">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <span className="text-white font-bold text-sm md:text-base tracking-wide uppercase">
          Medical Emergency? Call Now — 24/7 Dispatch
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5 bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold group-hover:bg-white/30 transition-colors">
          <Phone className="w-3.5 h-3.5" />
          1-800-555-1234
          <ChevronRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </a>
  );
}
