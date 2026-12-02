'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function MarigoldDecor({
  showArch = true,
  extraPetals = false,
}: {
  showArch?: boolean;
  extraPetals?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to('.garland-sway', {
        rotation: 3.5,
        transformOrigin: 'top center',
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.25,
      });

      gsap.to('.garland-arch', {
        rotation: 360,
        duration: 48,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.petal-drift', {
        y: '105vh',
        x: '+=24',
        rotation: 180,
        duration: 7,
        repeat: -1,
        ease: 'none',
        stagger: { each: 1.2, from: 'random' },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top hanging marigold garlands (7 garlands) */}
      <div className="absolute top-0 left-0 right-0 flex justify-between px-2">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <svg
            key={i}
            viewBox="0 0 40 120"
            width={32}
            height={96}
            className="garland-sway h-24 w-8 sm:h-28 sm:w-10 opacity-90"
            aria-hidden="true"
          >
            <line x1="20" y1="0" x2="20" y2="105" stroke="#B8913F" strokeWidth="1.5" />
            {[18, 40, 62, 84].map((cy, idx) => (
              <g key={cy}>
                <circle
                  cx="20"
                  cy={cy}
                  r={idx % 2 === 0 ? 9 : 7}
                  fill={idx % 2 === 0 ? '#E0A03C' : '#D98A2B'}
                />
                <circle cx="20" cy={cy} r="3" fill="#B8913F" />
              </g>
            ))}
            <polygon points="20,96 14,114 26,114" fill="#6B1D2A" />
          </svg>
        ))}
      </div>

      {/* Subtle 3D perspective rotating marigold arch */}
      {showArch && (
        <div
          className="absolute inset-0 flex items-center justify-center opacity-20"
          style={{ perspective: '800px' }}
        >
          <div style={{ transform: 'rotateX(22deg)' }}>
            <svg viewBox="0 0 260 260" width={288} height={288} className="garland-arch h-72 w-72" aria-hidden="true">
              <circle
                cx="130"
                cy="130"
                r="112"
                fill="none"
                stroke="#B8913F"
                strokeWidth="1.5"
                strokeDasharray="6 8"
              />
              {Array.from({ length: 16 }).map((_, idx) => {
                const angle = (idx * 360) / 16;
                const rad = (angle * Math.PI) / 180;
                const x = 130 + 112 * Math.cos(rad);
                const y = 130 + 112 * Math.sin(rad);
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r={idx % 2 === 0 ? 7 : 5}
                    fill={idx % 2 === 0 ? '#E0A03C' : '#D98A2B'}
                  />
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* Drifting petals */}
      {(extraPetals
        ? [8, 16, 24, 34, 44, 54, 64, 74, 82, 90]
        : [12, 28, 48, 68, 84]
      ).map((leftPct, i) => (
        <div
          key={i}
          className="petal-drift absolute -top-6 h-3 w-2 rounded-full bg-event-ganesh/75"
          style={{ left: `${leftPct}%`, transform: `rotate(${i * 35}deg)` }}
        />
      ))}
    </div>
  );
}
