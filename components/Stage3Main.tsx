'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Stage3Hero } from './Stage3Hero';
import { Stage3Invitation } from './Stage3Invitation';
import { Stage3Countdown } from './Stage3Countdown';
import { Stage3Events } from './Stage3Events';
import { Stage3Venue } from './Stage3Venue';
import { Stage3Family } from './Stage3Family';
import { Stage3BalManuhar } from './Stage3BalManuhar';
import { Stage3Rsvp } from './Stage3Rsvp';
import { Stage3Footer } from './Stage3Footer';
import { SectionDivider } from './SectionDivider';

gsap.registerPlugin(ScrollTrigger);

export function Stage3Main({ guestName }: { guestName?: string }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.fromTo(
      'main',
      { opacity: 0 },
      { opacity: 1, duration: 0.75, ease: 'power2.out' }
    );

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="min-h-[100dvh]">
      <Stage3Hero />
      <SectionDivider />
      <Stage3Invitation />
      <Stage3Countdown />
      <SectionDivider />
      <Stage3Events />
      <SectionDivider />
      <Stage3Venue />
      <SectionDivider />
      <Stage3Family />
      <Stage3BalManuhar />
      <SectionDivider />
      <Stage3Rsvp guestName={guestName} />
      <Stage3Footer />
    </main>
  );
}
