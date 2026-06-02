import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Ambulance } from 'lucide-react';

interface Props {
  onComplete?: () => void;
}

export default function LoadingScreen({ onComplete }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ambulanceRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            y: '-100%',
            duration: 0.8,
            ease: 'power3.inOut',
            onComplete: onComplete,
          });
        }
      },
    });

    if (ambulanceRef.current) {
      tl.fromTo(
        ambulanceRef.current,
        { x: '-100%' },
        { x: '100vw', duration: 2.5, ease: 'power2.inOut' }
      );
    }

    if (textRef.current) {
      tl.fromTo(
        textRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=1.5'
      );
      tl.to(textRef.current, { opacity: 0, duration: 0.3 }, '-=0.3');
    }

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] bg-navy-950 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="relative w-full flex-1">
        <div
          ref={ambulanceRef}
          className="absolute top-1/2 -translate-y-1/2"
        >
          <div className="bg-white rounded-xl p-3 shadow-2xl shadow-emergency-500/20 border-2 border-emergency-500">
            <div className="flex items-center gap-1 mb-1 justify-center">
              <div className="w-2 h-2 rounded-full bg-emergency-500 animate-ping" />
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <div className="w-2 h-2 rounded-full bg-emergency-500" />
            </div>
            <Ambulance className="w-12 h-12 text-emergency-500" />
            <div className="flex gap-0.5 mt-1">
              <div className="h-1 flex-1 rounded-full bg-amber-500 animate-pulse" />
              <div className="h-1 flex-1 rounded-full bg-emergency-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
        </div>
      </div>

      <div ref={textRef} className="pb-16 text-center">
        <div className="flex items-center gap-2 justify-center mb-2">
          <span className="text-2xl font-display font-bold text-white">LifeLine</span>
          <span className="text-2xl font-display font-bold text-emergency-500">EMS</span>
        </div>
        <p className="text-navy-400 text-sm">Dispatching your ride...</p>
      </div>
    </div>
  );
}
