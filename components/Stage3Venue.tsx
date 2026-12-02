'use client';

import { MapPin, Phone, ExternalLink } from 'lucide-react';
import content from '../content/content.json';
import { siteConfig } from '../config/site';
import { triggerHaptic } from '../lib/haptics';

export function Stage3Venue() {
  return (
    <section className="pattern-ivory px-5 py-12 text-center">
      <div className="mx-auto max-w-md">
        <h2 className="font-hi-display text-[clamp(26px,7vw,34px)] leading-[1.25] text-maroon">
          {content.venue.heading}
        </h2>

        <div className="mt-7 rounded-lg border border-gold bg-ivory p-5 shadow-royal">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-rose-sand/40">
            <MapPin size={22} strokeWidth={1.5} className="text-maroon" />
          </div>

          <p className="font-hi-heading text-[20px] text-maroon">{content.venue.hostName}</p>
          <p className="mt-1 font-hi-body text-[17px] leading-[1.8] text-maroon">
            {content.venue.address}
          </p>

          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerHaptic(15)}
            className="btn-royal mt-5 inline-flex w-full items-center justify-center gap-2 bg-maroon px-6 py-3 font-hi-heading text-base text-ivory hover:bg-maroon-deep"
          >
            <span>{content.venue.getDirections}</span>
            <ExternalLink size={16} strokeWidth={1.5} className="text-gold-light" />
          </a>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {['9950356510', '9660290510'].map((num) => (
              <a
                key={num}
                href={`tel:+91${num}`}
                onClick={() => triggerHaptic(12)}
                className="btn-royal flex items-center justify-center gap-2 bg-ivory px-3 py-2.5 font-hi-body text-sm font-medium text-maroon hover:bg-rose-sand/30"
              >
                <Phone size={15} strokeWidth={1.5} className="shrink-0 text-gold" />
                <span className="tabular-nums">{num}</span>
              </a>
            ))}
          </div>
        </div>

        {/* बारात आगमन — अलग सेक्शन कार्ड */}
        <div className="mt-6 rounded-lg border border-gold bg-ivory p-5 text-center shadow-royal">
          <h3 className="font-hi-heading text-[20px] text-maroon">बारात आगमन</h3>
          <div className="my-2.5 mx-auto h-px w-16 bg-gold/60" />
          <div className="space-y-2.5 font-hi-body text-[15px] leading-[1.75] text-maroon/90">
            <p>बारात श्रीमान् चुनारामजी पुत्र श्री जेठारामजी देवपाल सनावड़ा वालों के यहां से आयेगी।</p>
            <p>बारात स्व. श्रीमान् तेजारामजी गढ़वीर निवासी बूठ जेतमाल वालों के यहां से आयेगी।</p>
          </div>
        </div>
      </div>
    </section>
  );
}
