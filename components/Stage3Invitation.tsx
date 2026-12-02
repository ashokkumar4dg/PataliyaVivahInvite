'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import content from '../content/content.json';

gsap.registerPlugin(ScrollTrigger);

export function Stage3Invitation() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.inv-reveal', {
        opacity: 0,
        y: 18,
        duration: 0.7,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="pattern-ivory px-5 py-12 text-center">
      <div className="mx-auto max-w-md">
        <img
          src="/assets/icons/kalash.webp"
          alt=""
          loading="lazy"
          className="inv-reveal mx-auto mb-5 h-14 w-14 object-contain"
          width={56}
          height={56}
        />

        <p className="inv-reveal font-hi-body text-[17px] leading-[1.8] text-maroon">
          {content.invitation.main}
        </p>

        <p className="inv-reveal mt-4 font-hi-body text-[16px] leading-[1.8] text-maroon/85">
          {content.invitation.blessing}
        </p>

        <div className="inv-reveal my-7 h-px w-24 mx-auto bg-gold/60" />

        <div className="grid grid-cols-1 gap-3.5">
          <div className="inv-reveal rounded-lg border border-gold/50 bg-ivory/85 px-4 py-3.5 shadow-royal">
            <p className="font-hi-heading text-[20px] text-maroon">
              {content.hero.couple1.bride}{' '}
              <span className="text-gold font-hi-body text-base mx-1">
                {content.hero.couple1.connector}
              </span>{' '}
              {content.hero.couple1.groom}
            </p>
          </div>

          <div className="inv-reveal rounded-lg border border-gold/50 bg-ivory/85 px-4 py-3.5 shadow-royal">
            <p className="font-hi-heading text-[20px] text-maroon">
              {content.hero.couple2.bride}{' '}
              <span className="text-gold font-hi-body text-base mx-1">
                {content.hero.couple2.connector}
              </span>{' '}
              {content.hero.couple2.groom}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
