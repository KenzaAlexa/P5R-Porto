// Authentic Persona 5 Royal Audio Engine (Real MP3 Sample Buffers + BGM Loop)

type SfxKey = 'select' | 'cutin' | 'showtime' | 'rankup' | 'notify' | 'summon';

const SFX_PATHS: Record<SfxKey, string> = {
  select: 'assets/sfx/p5-select.mp3',
  cutin: 'assets/sfx/p5-cutin.mp3',
  showtime: 'assets/sfx/p5-showtime.mp3',
  rankup: 'assets/sfx/p5-rankup.mp3',
  notify: 'assets/sfx/p5-notify.mp3',
  summon: 'assets/sfx/p5-summon.mp3',
};

class P5RealAudioEngine {
  private ctx: AudioContext | null = null;
  private buffers: Partial<Record<SfxKey, AudioBuffer>> = {};
  private loadingPromise: Promise<void> | null = null;
  private bgmEl: HTMLAudioElement | null = null;
  private lastHoverAt = 0;

  public enabled = true;
  public bgmPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.loadingPromise && this.ctx) {
      this.loadingPromise = this.preloadAll();
    }
    return this.ctx;
  }

  public async preloadAll(): Promise<void> {
    const ctx = this.ctx;
    if (!ctx) return;

    await Promise.all(
      (Object.keys(SFX_PATHS) as SfxKey[]).map(async (key) => {
        if (this.buffers[key]) return;
        try {
          const res = await fetch(SFX_PATHS[key]);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          this.buffers[key] = await ctx.decodeAudioData(arr);
        } catch {
          // Ignore decode issues if offline/blocked
        }
      })
    );
  }

  private playBuffer(
    key: SfxKey,
    volume = 0.55,
    playbackRate = 1.0,
    duration?: number
  ): boolean {
    if (!this.enabled) return false;
    const ctx = this.ensureContext();
    const buf = this.buffers[key];
    if (!ctx || !buf) {
      // Fallback HTMLAudio if buffer hasn't decoded yet
      try {
        const audio = new Audio(SFX_PATHS[key]);
        audio.volume = Math.min(1, volume);
        audio.playbackRate = playbackRate;
        audio.play().catch(() => {});
        return true;
      } catch {
        return false;
      }
    }

    try {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = playbackRate;
      const gain = ctx.createGain();
      gain.gain.value = volume;
      src.connect(gain);
      gain.connect(ctx.destination);
      if (duration) {
        src.start(0, 0, duration);
      } else {
        src.start(0);
      }
      return true;
    } catch {
      return false;
    }
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (!this.enabled && this.bgmEl && !this.bgmEl.paused) {
      this.bgmEl.pause();
      this.bgmPlaying = false;
    } else if (this.enabled) {
      this.playMenuSelect();
    }
    return this.enabled;
  }

  public toggleBGM(): boolean {
    if (!this.bgmEl) {
      this.bgmEl = new Audio('assets/sfx/p5-bgm.mp3');
      this.bgmEl.loop = true;
      this.bgmEl.volume = 0.24;
    }

    if (this.bgmPlaying) {
      this.bgmEl.pause();
      this.bgmPlaying = false;
    } else {
      this.enabled = true;
      this.bgmEl.play().catch(() => {});
      this.bgmPlaying = true;
    }
    return this.bgmPlaying;
  }

  public startBGMIfEnabled(): void {
    if (!this.enabled) return;
    if (!this.bgmEl) {
      this.bgmEl = new Audio('assets/sfx/p5-bgm.mp3');
      this.bgmEl.loop = true;
      this.bgmEl.volume = 0.22;
    }
    if (!this.bgmPlaying) {
      this.bgmEl
        .play()
        .then(() => {
          this.bgmPlaying = true;
        })
        .catch(() => {});
    }
  }

  // Crisp P5 Hover Cursor Tick (snappy slice of authentic P5 select buffer)
  public playHoverTick(pitchOffset = 1.0): void {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastHoverAt < 55) return;
    this.lastHoverAt = now;

    const rate = pitchOffset > 10 ? 1.12 + ((pitchOffset % 150) / 1000) : pitchOffset;
    if (this.buffers.select) {
      this.playBuffer('select', 0.28, rate, 0.11);
    }
  }

  // Real P5 Menu Select Confirm
  public playMenuSelect(): void {
    this.ensureContext();
    this.playBuffer('select', 0.55, 1.0);
  }

  // Real P5 Terminal Key Click
  public playKeyClick(): void {
    this.ensureContext();
    this.playBuffer('select', 0.22, 1.32, 0.08);
  }

  // Real Joker Cut-In + Showtime Finisher
  public playAllOutCutIn(): void {
    this.ensureContext();
    this.playBuffer('cutin', 0.65, 1.0);
    setTimeout(() => {
      this.playBuffer('showtime', 0.62, 1.0);
    }, 260);
  }

  // Real P5 Summon Persona Sound
  public playSummon(): void {
    this.ensureContext();
    this.playBuffer('summon', 0.65, 1.0);
  }

  // Real P5 Confidant Rank-Up Chime
  public playRankUp(): void {
    this.ensureContext();
    this.playBuffer('rankup', 0.62, 1.0);
  }

  // Real P5 Notification Chime
  public playNotify(): void {
    this.ensureContext();
    this.playBuffer('notify', 0.55, 1.0);
  }
}

export const p5Audio = new P5RealAudioEngine();
