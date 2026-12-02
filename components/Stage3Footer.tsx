'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import content from '../content/content.json';
import { siteConfig } from '../config/site';
import { triggerHaptic } from '../lib/haptics';

export function Stage3Footer() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    triggerHaptic(15);
    const shareData = {
      title: content.meta.title,
      text: content.meta.description,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or unsupported
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <footer className="pattern-maroon safe-bottom px-5 py-12 text-center text-ivory">
      {siteConfig.showGallery && (
        <div className="mb-10 rounded-lg border border-gold/40 p-6 font-hi-body text-sm text-rose-sand">
          विवाह छायाचित्र (शीघ्र आ रहा है)
        </div>
      )}

      <div className="mx-auto max-w-md flex flex-col items-center">
        <p className="font-hi-body text-sm text-rose-sand">{content.footer.blessing}</p>
        <p className="mt-2 font-hi-heading text-lg text-gold-light">{content.footer.familyName}</p>

        <button
          type="button"
          onClick={handleShare}
          aria-label={content.footer.share}
          className="btn-royal mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-ivory/10 text-gold-light hover:bg-ivory/20"
        >
          {copied ? (
            <Check size={20} strokeWidth={1.5} className="text-gold-light" />
          ) : (
            <Share2 size={20} strokeWidth={1.5} className="text-gold-light" />
          )}
        </button>
      </div>
    </footer>
  );
}
