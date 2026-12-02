export const siteConfig = {
  weddingDateISO: '2026-12-11T20:00:00+05:30',
  timezone: 'Asia/Kolkata',
  showGallery: false, // Hidden until wedding photos are added
  mapsUrl: 'https://maps.app.goo.gl/D1Um9sUpZiwtB28n9',
  whatsappFallbackNumber: '919950356510',
  audio: {
    mainTrack: '/assets/audio/sub_clair-indian-hindi-632690.mp3',
    volume: 0.35,
    duckVolume: 0.15,
    startAt: 0, // seconds
    loopFrom: 0, // seconds
    loopTo: null as number | null, // null = full track
    sfx: {
      // Missing SFX files are skipped silently by the audio manager
      paperUnroll: null as string | null,
      softChime: null as string | null,
      conchBell: null as string | null,
      dholRoll: null as string | null,
      successChime: null as string | null,
    },
  },
};
