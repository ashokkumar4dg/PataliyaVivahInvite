'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import content from '../content/content.json';
import { MarigoldDecor } from './MarigoldDecor';
import { audioManager } from '../lib/audio';
import { triggerHaptic } from '../lib/haptics';

interface Stage1WelcomeProps {
  guestName?: string;
  onOpen: () => void;
}

function ScrollRod({
  withTassels = false,
  tasselSwing = 0,
}: {
  withTassels?: boolean;
  tasselSwing?: number;
}) {
  return (
    <div className="relative z-20 flex w-[104%] items-center justify-between">
      {/* Left Gold End Cap */}
      <div className="h-6 w-5 rounded-l-full border border-gold-light bg-gradient-to-b from-gold-light via-gold to-maroon-deep shadow-md" />
      {/* Carved Maroon-Gold Rod */}
      <div className="h-4 flex-1 border-y border-gold bg-gradient-to-b from-maroon via-maroon-deep to-[#380b13] shadow-[0_6px_14px_rgba(0,0,0,0.28)]" />
      {/* Right Gold End Cap */}
      <div className="h-6 w-5 rounded-r-full border border-gold-light bg-gradient-to-b from-gold-light via-gold to-maroon-deep shadow-md" />

      {/* Maroon Tassels hanging OUTSIDE and BELOW the paper */}
      {withTassels && (
        <>
          <div
            className="pointer-events-none absolute left-1.5 top-5 origin-top transition-transform duration-150"
            style={{ transform: `rotate(${tasselSwing}deg)` }}
          >
            <svg width="20" height="44" viewBox="0 0 20 44" aria-hidden="true">
              <line x1="10" y1="0" x2="10" y2="10" stroke="#B8913F" strokeWidth="2" />
              <circle cx="10" cy="11" r="3.5" fill="#B8913F" />
              <path d="M5 14 L15 14 L17 42 L3 42 Z" fill="#6B1D2A" stroke="#B8913F" strokeWidth="0.8" />
            </svg>
          </div>
          <div
            className="pointer-events-none absolute right-1.5 top-5 origin-top transition-transform duration-150"
            style={{ transform: `rotate(${tasselSwing}deg)` }}
          >
            <svg width="20" height="44" viewBox="0 0 20 44" aria-hidden="true">
              <line x1="10" y1="0" x2="10" y2="10" stroke="#B8913F" strokeWidth="2" />
              <circle cx="10" cy="11" r="3.5" fill="#B8913F" />
              <path d="M5 14 L15 14 L17 42 L3 42 Z" fill="#6B1D2A" stroke="#B8913F" strokeWidth="0.8" />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}

export function Stage1Welcome({ guestName, onOpen }: Stage1WelcomeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  const [measuredHeight, setMeasuredHeight] = useState(340);
  const [progress, setProgress] = useState(0);
  const [pulled, setPulled] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [tasselSwing, setTasselSwing] = useState(0);

  const draggingRef = useRef(false);
  const startYRef = useRef(0);
  const lastYRef = useRef(0);
  const lastHapticStepRef = useRef(0);
  const sfxPlayedRef = useRef(false);

  const ROLLED_HEIGHT = 16;

  useEffect(() => {
    if (contentRef.current) {
      setMeasuredHeight(contentRef.current.scrollHeight + 24);
    }
  }, [guestName]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      setPulled(true);
      setShowButton(true);
      return;
    }

    const anim = gsap.to('.pull-bounce', {
      y: 6,
      duration: 0.9,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    return () => {
      anim.kill();
    };
  }, []);

  const completeUnroll = () => {
    if (pulled) return;
    setPulled(true);
    setProgress(1);
    setTasselSwing(0);
    triggerHaptic(20);
    setTimeout(() => setShowButton(true), 300);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (pulled) return;
    draggingRef.current = true;
    const maxDrag = Math.max(160, measuredHeight - ROLLED_HEIGHT);
    startYRef.current = e.clientY - progress * maxDrag;
    lastYRef.current = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);

    if (!sfxPlayedRef.current) {
      sfxPlayedRef.current = true;
      audioManager.playSfx('paperUnroll');
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current || pulled) return;
    const maxDrag = Math.max(160, measuredHeight - ROLLED_HEIGHT);
    const delta = Math.max(0, e.clientY - startYRef.current);
    const nextProgress = Math.min(1, delta / maxDrag);
    setProgress(nextProgress);

    const velocity = e.clientY - lastYRef.current;
    lastYRef.current = e.clientY;
    setTasselSwing(Math.max(-8, Math.min(8, velocity * 0.6)));

    const step = Math.floor(nextProgress / 0.12);
    if (step > lastHapticStepRef.current) {
      lastHapticStepRef.current = step;
      triggerHaptic(8);
    }

    if (nextProgress >= 0.6) {
      draggingRef.current = false;
      const obj = { p: nextProgress };
      gsap.to(obj, {
        p: 1,
        duration: 0.9,
        ease: 'power2.out',
        onUpdate: () => setProgress(obj.p),
        onComplete: completeUnroll,
      });
    }
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    setTasselSwing(0);
    if (!pulled && progress < 0.6) {
      const obj = { p: progress };
      gsap.to(obj, {
        p: 0,
        duration: 0.4,
        ease: 'power2.out',
        onUpdate: () => setProgress(obj.p),
      });
    }
  };

  const handleTapHint = () => {
    if (pulled) return;
    if (!sfxPlayedRef.current) {
      sfxPlayedRef.current = true;
      audioManager.playSfx('paperUnroll');
    }
    const obj = { p: progress };
    gsap.to(obj, {
      p: 1,
      duration: 0.9,
      ease: 'power2.out',
      onUpdate: () => setProgress(obj.p),
      onComplete: completeUnroll,
    });
  };

  const handleOpen = () => {
    triggerHaptic(20);
    audioManager.startBgm();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) {
      onOpen();
      return;
    }
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: onOpen,
    });
  };

  const currentHeight = ROLLED_HEIGHT + progress * (measuredHeight - ROLLED_HEIGHT);

  return (
    <section
      ref={rootRef}
      className="pattern-ivory relative flex min-h-[100dvh] flex-col items-center justify-center px-5 py-12 text-center select-none overflow-x-hidden"
    >
      <MarigoldDecor showArch={false} extraPetals={pulled} />

      <div className="relative z-10 flex w-[min(88vw,400px)] flex-col items-center">
        {/* Layer 1: Top Rod */}
        <ScrollRod />

        {/* Layer 2: Ivory Paper with subtle fibre texture & realistic curled-rod shadows */}
        <div
          className="relative w-full overflow-hidden border-x border-gold/70 bg-ivory shadow-royal-lg"
          style={{
            height: `${currentHeight}px`,
            backgroundImage:
              'radial-gradient(circle at 20% 30%, rgba(184,145,63,0.07), transparent 60%), repeating-linear-gradient(0deg, rgba(107,29,42,0.015) 0px, rgba(107,29,42,0.015) 1px, transparent 1px, transparent 4px)',
            boxShadow:
              'inset 0 12px 18px -10px rgba(77,18,28,0.35), inset 0 -12px 18px -10px rgba(77,18,28,0.35), 0 8px 24px rgba(107,29,42,0.14)',
          }}
        >
          {/* Measured Safe Text Area */}
          <div
            ref={contentRef}
            className="flex flex-col items-center px-[14%] py-[28px] text-center"
            style={{
              clipPath: `inset(0 0 ${100 - progress * 100}% 0)`,
              opacity: Math.min(1, progress * 1.4),
            }}
          >
            <img
              src="/assets/icons/diya.webp"
              alt=""
              className="mb-3 h-11 w-11 object-contain"
              width={44}
              height={44}
            />

            <p className="font-hi-heading text-[15px] text-gold">{content.welcome.line1}</p>

            {guestName && (
              <p className="mt-2 font-hi-heading text-lg text-gold">{guestName} जी,</p>
            )}

            <h1 className="mt-2 font-hi-display text-[clamp(19px,5.6vw,24px)] leading-[1.38] text-maroon">
              <span className="block whitespace-nowrap">पातलिया परिवार आपका</span>
              <span className="block whitespace-nowrap">हार्दिक स्वागत करता है</span>
            </h1>

            <div className="my-3 h-px w-20 bg-gold/60" />

            <p className="font-hi-body text-[16px] leading-[1.8] text-maroon/90">
              {content.welcome.line3}
            </p>
          </div>
        </div>

        {/* Layer 3: Bottom Rod with Tassels */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`w-full touch-none ${pulled ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'}`}
          role="slider"
          aria-label="नीचे की ओर खींचें"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
        >
          <ScrollRod withTassels tasselSwing={tasselSwing} />
        </div>

        {/* Hint positioned absolutely so removing it never shifts the scroll */}
        {!pulled && (
          <button
            type="button"
            onClick={handleTapHint}
            className="pull-bounce absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 rounded-md px-5 py-2 text-gold focus:outline-none focus:ring-2 focus:ring-gold min-h-[48px] whitespace-nowrap"
          >
            <span className="font-hi-body text-sm font-medium text-maroon">
              नीचे की ओर खींचें
            </span>
            <ChevronDown size={20} strokeWidth={1.5} className="text-gold" />
          </button>
        )}

        {/* Button AFTER unroll pinned & centered cleanly at the bottom */}
        {showButton && (
          <div className="fixed inset-x-0 bottom-8 z-30 flex justify-center safe-bottom pointer-events-none">
            <button
              type="button"
              onClick={handleOpen}
              className="btn-royal pointer-events-auto animate-[fadeUp_700ms_ease-out_forwards] whitespace-nowrap bg-maroon px-8 py-3.5 font-hi-heading text-lg text-ivory hover:bg-maroon-deep focus:outline-none focus:ring-2 focus:ring-gold"
            >
              {content.welcome.openButton}
            </button>
          </div>
        )}
      </div>

    </section>
  );
}
