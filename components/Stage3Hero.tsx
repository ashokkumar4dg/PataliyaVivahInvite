'use client';

import { useState } from 'react';
import content from '../content/content.json';
import { MarigoldDecor } from './MarigoldDecor';
import { audioManager } from '../lib/audio';
import { triggerHaptic } from '../lib/haptics';

interface CoupleCardProps {
  imageSrc: string;
  alt: string;
  bride: string;
  brideParents: string;
  connector: string;
  groom: string;
  groomParents: string;
  mirror?: boolean;
}

const dustParticles = [
  { left: '15%', bottom: '12%', delay: '0s', duration: '5.5s' },
  { left: '32%', bottom: '8%', delay: '1.4s', duration: '6.2s' },
  { left: '52%', bottom: '18%', delay: '0.7s', duration: '5.8s' },
  { left: '70%', bottom: '10%', delay: '2.1s', duration: '6.5s' },
  { left: '84%', bottom: '16%', delay: '1.1s', duration: '5.9s' },
  { left: '42%', bottom: '5%', delay: '2.8s', duration: '6.1s' },
];

function CoupleCard({
  imageSrc,
  alt,
  bride,
  brideParents,
  connector,
  groom,
  groomParents,
  mirror = false,
}: CoupleCardProps) {
  const [swaying, setSwaying] = useState(false);

  const handleInteract = () => {
    triggerHaptic(12);
    audioManager.playSfx('softChime');
    setSwaying(true);
    setTimeout(() => setSwaying(false), 420);
  };

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={handleInteract}
        onMouseEnter={handleInteract}
        aria-label={alt}
        className="group relative flex h-[220px] w-[164px] items-end justify-center overflow-hidden rounded-t-[82px] rounded-b-lg border border-gold/75 bg-maroon-deep/45 p-2 shadow-royal focus:outline-none focus:ring-2 focus:ring-gold"
      >
        <div
          className={`couple-glow-pulse pointer-events-none absolute inset-4 rounded-full bg-[#B8913F]/25 blur-[40px] transition-opacity duration-300 ${
            swaying ? 'opacity-50' : ''
          }`}
        />

        {dustParticles.map((p, idx) => (
          <span
            key={idx}
            className="gold-dust pointer-events-none absolute h-1 w-1 rounded-full bg-gold-light/80"
            style={{
              left: p.left,
              bottom: p.bottom,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}

        <div
          className={`couple-breathe relative z-10 flex h-full w-full items-end justify-center ${
            swaying ? 'couple-tap-active' : ''
          }`}
        >
          <img
            src={imageSrc}
            alt={alt}
            decoding="async"
            className={`h-full w-full object-contain object-bottom drop-shadow-md ${
              mirror ? '-scale-x-100' : ''
            }`}
            width={164}
            height={220}
          />
        </div>
      </button>

      {/* Caption: Bride + Bride's Parents, "संग", Groom + Groom's Parents */}
      <div className="mt-3.5 text-center">
        <p className="font-hi-heading text-[22px] leading-[1.3] text-gold-light">{bride}</p>
        <p className="mt-0.5 font-hi-body text-[13px] leading-[1.5] text-ivory/80">
          {brideParents}
        </p>

        <div className="my-2 flex items-center justify-center gap-2 text-xs text-gold/90">
          <span className="h-px w-4 bg-gold/60" />
          <span className="font-hi-body text-sm">{connector}</span>
          <span className="h-px w-4 bg-gold/60" />
        </div>

        <p className="font-hi-heading text-[22px] leading-[1.3] text-gold-light">{groom}</p>
        <p className="mt-0.5 font-hi-body text-[13px] leading-[1.5] text-ivory/80">
          {groomParents}
        </p>
      </div>
    </div>
  );
}

export function Stage3Hero() {
  return (
    <section className="pattern-maroon relative overflow-hidden px-5 pt-24 pb-12 text-center text-ivory">
      <MarigoldDecor showArch={false} />

      <div className="relative z-10 mx-auto max-w-md">
        <img
          src="/assets/icons/ganesha.webp"
          alt="श्री गणेश"
          className="mx-auto mb-2 h-14 w-14 object-contain drop-shadow"
          width={56}
          height={56}
        />

        <p className="font-hi-heading text-sm text-gold-light">{content.hero.invocation}</p>

        <h1
          className="mt-2 font-hi-display text-[clamp(44px,13vw,64px)] leading-[1.25] tracking-normal text-ivory"
          style={{ textShadow: '0 2px 10px rgba(184, 145, 63, 0.35)' }}
        >
          {content.hero.title}
        </h1>

        <p className="mt-2 font-hi-body text-[17px] text-rose-sand">{content.hero.date}</p>
        <p className="mt-0.5 font-hi-body text-sm text-gold-light/90">{content.hero.panchang}</p>

        <div className="relative mt-8 grid grid-cols-1 min-[400px]:grid-cols-2 gap-6 items-start">
          <div className="pointer-events-none hidden min-[400px]:flex flex-col items-center justify-center absolute left-1/2 top-4 bottom-12 -translate-x-1/2">
            <div className="w-px flex-1 bg-gold/45" />
            <span className="my-2 h-2 w-2 rotate-45 border border-gold bg-maroon-deep" />
            <div className="w-px flex-1 bg-gold/45" />
          </div>

          <CoupleCard
            imageSrc="/assets/couple/couple1.webp"
            alt={`${content.hero.couple1.bride} ${content.hero.couple1.connector} ${content.hero.couple1.groom}`}
            bride={content.hero.couple1.bride}
            brideParents={content.hero.couple1.brideParents}
            connector={content.hero.couple1.connector}
            groom={content.hero.couple1.groom}
            groomParents={content.hero.couple1.groomParents}
          />

          <CoupleCard
            imageSrc="/assets/couple/couple2.webp"
            alt={`${content.hero.couple2.bride} ${content.hero.couple2.connector} ${content.hero.couple2.groom}`}
            bride={content.hero.couple2.bride}
            brideParents={content.hero.couple2.brideParents}
            connector={content.hero.couple2.connector}
            groom={content.hero.couple2.groom}
            groomParents={content.hero.couple2.groomParents}
          />
        </div>
      </div>
    </section>
  );
}
