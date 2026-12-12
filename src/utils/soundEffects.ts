const MUTE_KEY = 'hitms_sound_muted';

class SoundEffectsEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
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
    return this.ctx;
  }

  public isMuted(): boolean {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(MUTE_KEY) === 'true';
  }

  public toggleMute(): boolean {
    if (typeof window === 'undefined') return false;
    const next = !this.isMuted();
    localStorage.setItem(MUTE_KEY, String(next));
    if (!next) this.playTap();
    return next;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.1,
    delay = 0
  ): void {
    if (this.isMuted()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Crisp tap for links and buttons
  public playTap(): void {
    this.playTone(720, 0.045, 'triangle', 0.07, 0);
  }

  // Soft two-note chime when switching tabs or selecting a card
  public playSelect(): void {
    this.playTone(523.25, 0.1, 'sine', 0.09, 0);     // C5
    this.playTone(659.25, 0.14, 'sine', 0.1, 0.06);  // E5
  }

  // Warm confirmation chord (copy email, vote submitted)
  public playSuccessChord(): void {
    this.playTone(523.25, 0.3, 'triangle', 0.1, 0);    // C5
    this.playTone(659.25, 0.3, 'triangle', 0.1, 0.05); // E5
    this.playTone(783.99, 0.35, 'triangle', 0.1, 0.1); // G5
    this.playTone(1046.5, 0.45, 'sine', 0.11, 0.15);   // C6
  }

  // Low double pulse for invalid ID or duplicate vote
  public playErrorBuzz(): void {
    this.playTone(220, 0.13, 'sawtooth', 0.06, 0);
    this.playTone(174.61, 0.18, 'sawtooth', 0.06, 0.12);
  }

  // Ascending celebration fanfare for election winner reveal
  public playWinnerFanfare(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(
        freq,
        idx === notes.length - 1 ? 0.55 : 0.16,
        'triangle',
        0.12,
        idx * 0.095
      );
    });
  }
}

export const soundFX = new SoundEffectsEngine();
export const isSoundMuted = () => soundFX.isMuted();
export const toggleSoundMute = () => soundFX.toggleMute();
export const playTapSound = () => soundFX.playTap();
export const playSelectSound = () => soundFX.playSelect();
export const playSuccessChord = () => soundFX.playSuccessChord();
export const playErrorBuzz = () => soundFX.playErrorBuzz();
export const playWinnerFanfare = () => soundFX.playWinnerFanfare();
