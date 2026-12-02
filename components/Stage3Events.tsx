'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus } from 'lucide-react';
import content from '../content/content.json';
import { audioManager } from '../lib/audio';
import { triggerHaptic } from '../lib/haptics';
import { downloadIcs } from '../lib/ics';

gsap.registerPlugin(ScrollTrigger);

function EventIcon({ icon }: { icon: string }) {
  if (icon === 'ganesha') {
    return (
      <img src="/assets/icons/ganesha.webp" alt="" loading="lazy" className="h-14 w-14 object-contain" />
    );
  }
  if (icon === 'haldi') {
    return (
      <img src="/assets/icons/haldi.webp" alt="" loading="lazy" className="h-14 w-14 object-contain" />
    );
  }
  if (icon === 'swastik') {
    return (
      <img src="/assets/icons/swastik.webp" alt="" loading="lazy" className="h-14 w-14 object-contain" />
    );
  }
  if (icon === 'baraat') {
    return (
      <img src="/assets/icons/baraat.webp" alt="" loading="lazy" className="h-14 w-14 object-contain" />
    );
  }
  return (
    <img src="/assets/icons/pritibhoj.webp" alt="" loading="lazy" className="h-14 w-14 object-contain" />
  );
}

export function Stage3Events() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 80%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleFlip = (id: string) => {
    triggerHaptic(15);
    audioManager.playSfx(id === 'ganesh' ? 'conchBell' : id === 'baraat' ? 'dholRoll' : 'softChime');
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddAll = () => {
    triggerHaptic(15);
    const all = content.events.items.map((ev) => ({
      id: ev.id,
      title: ev.title,
      icsStart: ev.icsStart,
      icsEnd: ev.icsEnd,
      description: `${ev.title} — ${ev.time}`,
      location: `${content.venue.hostName}, ${content.venue.address}`,
    }));
    downloadIcs(all, 'pataliya-wedding-events.ics');
  };

  return (
    <section ref={sectionRef} className="pattern-ivory px-5 py-12">
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <h2 className="font-hi-display text-[clamp(28px,7.5vw,36px)] leading-[1.25] text-maroon">
            {content.events.heading}
          </h2>
          <p className="mt-1.5 font-hi-body text-sm text-maroon/75">{content.events.tapHint}</p>
        </div>

        <div className="relative mt-8 pl-7">
          <div
            ref={lineRef}
            className="absolute left-[7px] top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-gold/80 via-gold/60 to-gold/80"
          />

          <div className="space-y-4">
            {content.events.items.map((ev) => {
              const isFlipped = !!flippedIds[ev.id];
              return (
                <div key={ev.id} className="relative">
                  <span
                    className={`absolute -left-[27px] top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-ivory ring-2 transition-all duration-300 ${
                      isFlipped ? 'ring-gold scale-110' : 'ring-gold/40'
                    }`}
                    style={{ backgroundColor: ev.color }}
                  />

                  <div
                    onClick={() => toggleFlip(ev.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFlip(ev.id);
                      }
                    }}
                    className="perspective-1000 cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`preserve-3d relative w-full transition-all duration-500 ease-in-out ${
                        isFlipped ? 'rotate-y-180 min-h-[164px]' : 'min-h-[116px]'
                      }`}
                    >
                      <div
                        className={`backface-hidden flex min-h-[116px] items-center gap-4 rounded-lg border border-gold bg-ivory p-4 shadow-royal transition-opacity duration-300 ${
                          isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'
                        }`}
                        style={{ transform: 'rotateY(0deg)' }}
                      >
                        <div className="shrink-0">
                          <EventIcon icon={ev.icon} />
                        </div>
                        <div className="flex-1 text-left">
                          <h3 className="font-hi-heading text-[22px] leading-[1.3] text-maroon">
                            {ev.title}
                          </h3>
                          <p className="mt-1 font-hi-body text-sm text-maroon/85">{ev.date}</p>
                          <p className="mt-0.5 font-hi-body text-sm font-medium text-teal">
                            {ev.time}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-lg border border-gold bg-[#F4E3D7] p-4 shadow-royal transition-opacity duration-300 ${
                          isFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      >
                        <div>
                          <p className="font-hi-heading text-sm text-gold">
                            {content.events.dressCodeLabel}
                          </p>
                          <p className="mt-1 font-hi-body text-base text-maroon">{ev.dressCode}</p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            triggerHaptic(12);
                            downloadIcs(
                              [
                                {
                                  id: ev.id,
                                  title: ev.title,
                                  icsStart: ev.icsStart,
                                  icsEnd: ev.icsEnd,
                                  description: `${ev.title} — ${ev.time}`,
                                  location: `${content.venue.hostName}, ${content.venue.address}`,
                                },
                              ],
                              `${ev.id}.ics`
                            );
                          }}
                          className="btn-royal mt-2 inline-flex items-center justify-center gap-2 bg-maroon px-4 py-2 font-hi-body text-sm text-ivory min-h-[44px]"
                        >
                          <CalendarPlus size={16} strokeWidth={1.5} className="text-gold-light" />
                          <span>{content.events.addToCalendar}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={handleAddAll}
            className="btn-royal inline-flex items-center gap-2 bg-ivory px-6 py-3 font-hi-body text-sm font-medium text-maroon hover:bg-rose-sand/30"
          >
            <CalendarPlus size={18} strokeWidth={1.5} className="text-gold" />
            <span>{content.events.addAllEvents}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
