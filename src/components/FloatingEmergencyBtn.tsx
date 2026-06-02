import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingEmergencyBtn() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/18005551234"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center shadow-xl shadow-emerald-500/30 hover:bg-emerald-600 hover:scale-110 active:scale-95 transition-all duration-200"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-navy-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
          WhatsApp Us
        </span>
      </a>

      <a
        href="tel:+18005551234"
        className="group relative w-14 h-14 rounded-full bg-emergency-500 flex items-center justify-center shadow-xl shadow-emergency-500/40 emergency-pulse hover:bg-emergency-600 hover:scale-110 active:scale-95 transition-all duration-200"
        aria-label="Call emergency"
      >
        <Phone className="w-6 h-6 text-white" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-navy-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
          1-800-555-1234
        </span>
      </a>
    </div>
  );
}
