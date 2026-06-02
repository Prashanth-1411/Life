import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Ambulance } from 'lucide-react';

export default function PageTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ambulanceRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !ambulanceRef.current) return;

    const tl = gsap.timeline();

    // Flash effect
    if (flashRef.current) {
      tl.to(flashRef.current, {
        opacity: 1,
        duration: 0.15,
        ease: 'power1.out',
      });
      tl.to(flashRef.current, {
        opacity: 0,
        duration: 0.1,
        ease: 'power1.in',
      });
      tl.to(flashRef.current, {
        opacity: 0.6,
        duration: 0.1,
        ease: 'power1.out',
      });
      tl.to(flashRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'power1.in',
      });
    }

    // Ambulance animation
    tl.fromTo(
      ambulanceRef.current,
      { x: '-30%', opacity: 1 },
      { x: '130%', duration: 1.2, ease: 'power3.inOut' },
      '-=0.2'
    );

    // Cleanup
    tl.call(() => {
      if (containerRef.current) {
        containerRef.current.style.display = 'none';
      }
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[150] pointer-events-none overflow-hidden"
    >
      {/* Flash overlay */}
      <div
        ref={flashRef}
        className="absolute inset-0 bg-emergency-500/40 z-10 opacity-0"
      />
      {/* Ambulance */}
      <div
        ref={ambulanceRef}
        className="absolute top-1/2 -translate-y-1/2 z-20"
      >
        <div className="bg-white rounded-xl p-3 shadow-2xl shadow-emergency-500/40 border-2 border-emergency-500">
          <div className="flex items-center gap-1 mb-1 justify-center">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <div className="w-2 h-2 rounded-full bg-emergency-500 animate-ping" />
          </div>
          <Ambulance className="w-10 h-10 text-emergency-500" />
          <div className="flex gap-0.5 mt-1">
            <div className="h-1 flex-1 rounded-full bg-amber-500" />
            <div className="h-1 flex-1 rounded-full bg-emergency-500" />
          </div>
        </div>
      </div>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-navy-900/60 z-0" />
    </div>
  );
}
