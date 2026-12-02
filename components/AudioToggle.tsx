'use client';

import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audioManager } from '../lib/audio';
import { triggerHaptic } from '../lib/haptics';

export function AudioToggle() {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(audioManager.getMuted());
    return audioManager.subscribe(setMuted);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        triggerHaptic(12);
        audioManager.toggleMute();
      }}
      aria-label={muted ? 'Unmute music' : 'Mute music'}
      className="fixed bottom-4 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ivory/95 text-gold shadow-royal backdrop-blur-sm transition-transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-gold"
    >
      {muted ? <VolumeX size={20} strokeWidth={1.5} /> : <Volume2 size={20} strokeWidth={1.5} />}
    </button>
  );
}
