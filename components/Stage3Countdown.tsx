'use client';

import { useEffect, useState } from 'react';
import content from '../content/content.json';
import { siteConfig } from '../config/site';

interface TimeState {
  isPostWedding: boolean;
  items: { value: number; label: string }[];
}

function getTimeState(): TimeState {
  const target = new Date(siteConfig.weddingDateISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff > 0) {
    return {
      isPostWedding: false,
      items: [
        { value: Math.floor(diff / (1000 * 60 * 60 * 24)), label: content.countdown.days },
        { value: Math.floor((diff / (1000 * 60 * 60)) % 24), label: content.countdown.hours },
        { value: Math.floor((diff / 1000 / 60) % 60), label: content.countdown.minutes },
        { value: Math.floor((diff / 1000) % 60), label: content.countdown.seconds },
      ],
    };
  }

  // Post-wedding: count up from wedding date
  const elapsed = Math.abs(diff);
  const totalDays = Math.floor(elapsed / (1000 * 60 * 60 * 24));
  const years = Math.floor(totalDays / 365);
  const remainingDays = totalDays % 365;
  const hours = Math.floor((elapsed / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((elapsed / 1000 / 60) % 60);
  const seconds = Math.floor((elapsed / 1000) % 60);

  if (years >= 1) {
    return {
      isPostWedding: true,
      items: [
        { value: years, label: 'वर्ष' },
        { value: remainingDays, label: content.countdown.days },
        { value: hours, label: content.countdown.hours },
        { value: minutes, label: content.countdown.minutes },
      ],
    };
  }

  return {
    isPostWedding: true,
    items: [
      { value: totalDays, label: content.countdown.days },
      { value: hours, label: content.countdown.hours },
      { value: minutes, label: content.countdown.minutes },
      { value: seconds, label: content.countdown.seconds },
    ],
  };
}

export function Stage3Countdown() {
  const [timeState, setTimeState] = useState<TimeState>(() => getTimeState());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeState(getTimeState());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="pattern-maroon px-5 py-10 text-center text-ivory">
      <div className="mx-auto max-w-md">
        <h2 className="font-hi-display text-[clamp(26px,7vw,34px)] leading-[1.25] text-gold-light">
          {timeState.isPostWedding ? 'विवाह हुए समय' : content.countdown.heading}
        </h2>

        <div className="mt-6 flex items-center justify-center divide-x divide-gold/35">
          {timeState.items.map((t) => (
            <div key={t.label} className="flex flex-1 flex-col items-center px-2 py-1">
              <span className="font-hi-heading text-3xl sm:text-4xl font-bold text-ivory tabular-nums tracking-wide">
                {String(t.value).padStart(2, '0')}
              </span>
              <span className="mt-1 font-hi-body text-sm text-gold-light">{t.label}</span>
            </div>
          ))}
        </div>

        {timeState.isPostWedding && (
          <p className="mt-5 font-hi-body text-sm text-rose-sand">
            शुभ विवाह सम्पन्न • शादी की सालगिरह: 11 दिसम्बर
          </p>
        )}
      </div>
    </section>
  );
}
