type ScaleKey = 'phrygian' | 'minor' | 'harmonic' | 'dorian';

const SCALES: Record<ScaleKey, number[]> = {
  phrygian: [0, 1, 4, 5, 7, 8, 10, 12],
  minor: [0, 2, 3, 5, 7, 8, 10, 12],
  harmonic: [0, 2, 3, 5, 7, 8, 11, 12],
  dorian: [0, 2, 3, 5, 7, 9, 10, 12],
};

class SynthPreviewPlayer {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private currentId: string | null = null;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private midiToFreq(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  public stop(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    this.currentId = null;
    this.step = 0;
  }

  public toggle(id: string, bpm = 128, scale: ScaleKey = 'phrygian', onStop?: () => void): boolean {
    if (this.currentId === id) {
      this.stop();
      return false;
    }
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.currentId = id;
    this.step = 0;
    const notes = SCALES[scale];
    const rootMidi = scale === 'phrygian' ? 40 : scale === 'harmonic' ? 43 : 45;
    const pattern = [0, 4, 2, 1, 0, 5, 4, 3, 0, 6, 4, 2, 1, 3, 2, 0];
    const stepMs = (60_000 / bpm) / 2;

    const tick = () => {
      if (this.currentId !== id || !this.ctx) return;
      const now = this.ctx.currentTime;
      const idx = this.step % 16;

      // Kick on quarter beats
      if (idx % 2 === 0) {
        const kickOsc = this.ctx.createOscillator();
        const kickGain = this.ctx.createGain();
        kickOsc.type = 'sine';
        kickOsc.frequency.setValueAtTime(140, now);
        kickOsc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        kickGain.gain.setValueAtTime(0.28, now);
        kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        kickOsc.connect(kickGain);
        kickGain.connect(this.ctx.destination);
        kickOsc.start(now);
        kickOsc.stop(now + 0.25);
      }

      // Exotic lead pluck
      const deg = notes[pattern[idx] % notes.length];
      const leadOsc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const leadGain = this.ctx.createGain();
      leadOsc.type = idx % 4 === 0 ? 'sawtooth' : 'triangle';
      leadOsc.frequency.setValueAtTime(this.midiToFreq(rootMidi + 24 + deg), now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + 0.18);
      leadGain.gain.setValueAtTime(0.09, now);
      leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      leadOsc.connect(filter);
      filter.connect(leadGain);
      leadGain.connect(this.ctx.destination);
      leadOsc.start(now);
      leadOsc.stop(now + 0.24);

      // Sub bass drone on beat 1 and 9
      if (idx === 0 || idx === 8) {
        const sub = this.ctx.createOscillator();
        const subGain = this.ctx.createGain();
        sub.type = 'triangle';
        sub.frequency.setValueAtTime(this.midiToFreq(rootMidi + (idx === 8 ? notes[1] : 0)), now);
        subGain.gain.setValueAtTime(0.14, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        sub.connect(subGain);
        subGain.connect(this.ctx.destination);
        sub.start(now);
        sub.stop(now + 0.68);
      }

      this.step += 1;
      if (this.step >= 32) {
        this.stop();
        onStop?.();
      }
    };

    tick();
    this.timer = window.setInterval(tick, stepMs);
    return true;
  }
}

export const synthPreview = new SynthPreviewPlayer();
