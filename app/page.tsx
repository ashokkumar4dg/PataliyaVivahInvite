'use client';

import { useEffect, useState } from 'react';
import { AudioToggle } from '../components/AudioToggle';
import { Stage1Welcome } from '../components/Stage1Welcome';
import { Stage3Main } from '../components/Stage3Main';

type Stage = 1 | 3;

export default function HomePage() {
  const [stage, setStage] = useState<Stage>(1);
  const [guestName, setGuestName] = useState<string | undefined>(undefined);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to');
    if (to) {
      const cleaned = to.replace(/[<>]/g, '').trim().slice(0, 60);
      if (cleaned) setGuestName(cleaned);
    }
  }, []);

  return (
    <>
      {stage > 1 && <AudioToggle />}

      {stage === 1 && (
        <Stage1Welcome guestName={guestName} onOpen={() => setStage(3)} />
      )}
      {stage === 3 && <Stage3Main guestName={guestName} />}
    </>
  );
}
