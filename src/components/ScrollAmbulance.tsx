import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Ambulance } from 'lucide-react';

export default function ScrollAmbulance() {
  const ambulanceRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;

      setVisible(scrollTop > 100);

      if (ambulanceRef.current) {
        const viewportH = window.innerHeight;
        const roadHeight = viewportH - 160;
        const pos = 60 + progress * roadHeight;
        gsap.set(ambulanceRef.current, {
          y: pos,
        });
      }

      if (roadRef.current) {
        const dashPos = (progress * 100) % 20;
        gsap.set(roadRef.current, {
          backgroundPositionY: `-${dashPos}px`,
        });
      }
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed left-0 top-0 bottom-0 z-40 pointer-events-none flex" aria-hidden="true">
      {/* Road column */}
      <div className="relative w-10 h-full bg-navy-950/90 backdrop-blur-sm border-r border-navy-700/50">
        {/* Road surface marks */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full" style={{
              backgroundImage: 'repeating-linear-gradient(180deg, transparent, transparent 28px, #e63946 28px, #e63946 32px)',
              backgroundSize: '100% 32px',
            }} />
          </div>
        </div>

        {/* Center line */}
        <div
          ref={roadRef}
          className="absolute left-1/2 top-0 w-0.5 -translate-x-1/2 h-full"
          style={{
            backgroundImage: 'repeating-linear-gradient(180deg, rgba(255,255,255,0.4), rgba(255,255,255,0.4) 30px, transparent 30px, transparent 50px)',
            backgroundSize: '100% 50px',
            backgroundPositionY: '0px',
          }}
        />

        {/* Ambulance */}
        <div
          ref={ambulanceRef}
          className="absolute left-1/2 -translate-x-1/2 transition-none"
          style={{ top: '0' }}
        >
          <div className="flex flex-col items-center gap-1 bg-navy-800/90 backdrop-blur-md rounded-lg px-1.5 py-2 border border-navy-600/50 shadow-xl shadow-black/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emergency-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emergency-500" />
            </span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 animation-delay-200" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <Ambulance className="w-5 h-5 text-white drop-shadow-md" />
            <span className="text-[6px] font-bold text-emergency-300 uppercase tracking-wider leading-none mt-0.5 [writing-mode:vertical-lr]">
              EN ROUTE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
