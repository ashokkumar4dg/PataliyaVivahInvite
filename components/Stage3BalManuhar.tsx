'use client';

import content from '../content/content.json';
import families from '../content/families.json';

export function Stage3BalManuhar() {
  const kids = families.balManuhar;
  const row1 = [...kids, ...kids];
  const row2 = [...kids.slice().reverse(), ...kids.slice().reverse()];

  return (
    <section className="pattern-maroon overflow-hidden py-14 text-center text-ivory">
      <div className="mx-auto max-w-md px-5">
        <h2 className="font-hi-display text-[clamp(26px,7vw,34px)] leading-[1.25] text-gold-light">
          {content.balManuhar.heading}
        </h2>
        <p className="mt-1.5 font-hi-body text-[17px] text-rose-sand">{content.balManuhar.intro}</p>
      </div>

      <div className="marquee-paused mt-7 space-y-3">
        <div className="flex w-max animate-marquee-left gap-3 px-3">
          {row1.map((k, idx) => (
            <span
              key={`r1-${idx}`}
              className="inline-flex items-center justify-center rounded-full border border-gold bg-maroon-deep/90 px-4 py-2 font-hi-body text-sm leading-none pt-[10px] pb-[6px] text-ivory shadow"
            >
              {k}
            </span>
          ))}
        </div>

        <div className="flex w-max animate-marquee-right gap-3 px-3">
          {row2.map((k, idx) => (
            <span
              key={`r2-${idx}`}
              className="inline-flex items-center justify-center rounded-full border border-gold bg-maroon-deep/90 px-4 py-2 font-hi-body text-sm leading-none pt-[10px] pb-[6px] text-ivory shadow"
            >
              {k}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
