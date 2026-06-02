import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Ambulance } from 'lucide-react';

interface Props {
  direction?: 'left' | 'right';
  speed?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  withSiren?: boolean;
  onComplete?: () => void;
}

export default function AnimatedAmbulance({
  direction = 'right',
  speed = 3,
  className = '',
  size = 'md',
  withSiren = false,
  onComplete,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sirenRef = useRef<HTMLDivElement>(null);

  const sizeMap = { sm: 'w-16', md: 'w-24', lg: 'w-32' };
  const ambulanceSize = sizeMap[size];

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const startX = direction === 'right' ? '-100%' : '100%';
    const endX = direction === 'right' ? '100vw' : '-100vw';

    gsap.fromTo(
      el,
      { x: startX },
      {
        x: endX,
        duration: speed,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(el, { x: startX });
          onComplete?.();
        },
      }
    );

    if (withSiren && sirenRef.current) {
      gsap.to(sirenRef.current, {
        opacity: 0.3,
        duration: 0.15,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }
  }, [direction, speed, withSiren, onComplete]);

  return (
    <div className={`fixed inset-0 z-[100] pointer-events-none ${className}`}>
      <div
        ref={containerRef}
        className={`absolute top-1/2 -translate-y-1/2 ${ambulanceSize}`}
      >
        {withSiren && (
          <div
            ref={sirenRef}
            className="absolute -top-2 -right-1 w-3 h-3 rounded-full bg-emergency-500 shadow-lg shadow-emergency-500/50"
          />
        )}
        <div className="relative">
          <div className="bg-white rounded-lg p-2 shadow-2xl shadow-emergency-500/30 border-2 border-emergency-500">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-emergency-500 animate-ping" />
              <div className="w-2 h-2 rounded-full bg-emergency-500" />
            </div>
            <Ambulance className="w-full h-auto text-emergency-500" />
            <div className="flex gap-0.5 mt-1">
              <div className="h-1 flex-1 rounded-full bg-amber-500 animate-pulse" />
              <div className="h-1 flex-1 rounded-full bg-emergency-500 animate-pulse" style={{ animationDelay: '0.3s' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
