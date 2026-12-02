'use client';

import { Howl } from 'howler';
import { siteConfig } from '../config/site';

class AudioManager {
  private bgm: Howl | null = null;
  private isMuted = false;
  private isStarted = false;
  private listeners: Set<(muted: boolean) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('wedding_audio_muted');
      this.isMuted = saved === 'true';

      document.addEventListener('visibilitychange', () => {
        if (!this.bgm || !this.isStarted) return;
        if (document.hidden) {
          this.bgm.pause();
        } else if (!this.isMuted) {
          this.bgm.play();
        }
      });
    }
  }

  public startBgm() {
    if (this.isStarted) return;
    this.isStarted = true;

    try {
      this.bgm = new Howl({
        src: [siteConfig.audio.mainTrack],
        loop: true,
        volume: 0,
        html5: true, // Stream audio lazily
        onload: () => {
          if (siteConfig.audio.startAt > 0 && this.bgm) {
            this.bgm.seek(siteConfig.audio.startAt);
          }
        },
      });

      if (!this.isMuted) {
        this.bgm.play();
        this.bgm.fade(0, siteConfig.audio.volume, 4000);
      }
    } catch {
      // Graceful fallback if audio is blocked
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (typeof window !== 'undefined') {
      localStorage.setItem('wedding_audio_muted', String(this.isMuted));
    }

    if (this.bgm) {
      if (this.isMuted) {
        this.bgm.fade(this.bgm.volume(), 0, 300);
        setTimeout(() => {
          if (this.isMuted) this.bgm?.pause();
        }, 320);
      } else {
        if (!this.bgm.playing()) this.bgm.play();
        this.bgm.fade(0, siteConfig.audio.volume, 400);
      }
    }

    this.listeners.forEach((cb) => cb(this.isMuted));
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public subscribe(cb: (muted: boolean) => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  public playSfx(key: keyof typeof siteConfig.audio.sfx) {
    if (this.isMuted) return;
    const src = siteConfig.audio.sfx[key];
    if (!src) return; // Skip missing SFX silently

    try {
      const sfx = new Howl({ src: [src], volume: 0.6 });
      if (this.bgm && this.bgm.playing()) {
        this.bgm.fade(siteConfig.audio.volume, siteConfig.audio.duckVolume, 150);
      }
      sfx.on('end', () => {
        if (this.bgm && !this.isMuted) {
          this.bgm.fade(siteConfig.audio.duckVolume, siteConfig.audio.volume, 400);
        }
      });
      sfx.play();
    } catch {
      // Ignore audio errors
    }
  }
}

export const audioManager = new AudioManager();
