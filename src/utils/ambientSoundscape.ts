/**
 * Procedural Cinematic Ambient Soundscape Engine
 * Generates an atmospheric analog drone that changes pitch, harmonic texture,
 * and intensity based on the active stage.
 * Muted by default.
 */

class AmbientSoundscapeManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private subOsc: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private isRunning = false;
  private isMuted = true;
  private currentStage = 0;

  // Cinematic Harmonic Frequencies per stage
  private stagePresets = [
    { baseFreq: 55.0, subFreq: 27.5, filterCutoff: 380, name: 'Deep Grounding (A1)' },       // Stage 1: DAKAIT
    { baseFreq: 73.4, subFreq: 36.7, filterCutoff: 440, name: 'The Last Lie Noir (D2)' },     // Stage 2: THE LAST LIE
    { baseFreq: 65.4, subFreq: 32.7, filterCutoff: 460, name: 'Dramatic Minor (C2)' },       // Stage 3: ANDHBHAKT
    { baseFreq: 110.0, subFreq: 55.0, filterCutoff: 620, name: 'Ticking Noir - WAQT (A2)' }, // Stage 4: WAQT
    { baseFreq: 98.0, subFreq: 49.0, filterCutoff: 520, name: 'Naakab Suspense (G2)' },     // Stage 5: NAAKAB
    { baseFreq: 82.4, subFreq: 41.2, filterCutoff: 580, name: 'Distortion Tension (E2)' },   // Stage 6: DISTORTION
  ];

  private init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // Master Gain Node (initialized to 0 for muted default)
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Lowpass Cinema Filter (subtle analog warmth)
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(380, this.ctx.currentTime);
      this.filter.Q.setValueAtTime(2.5, this.ctx.currentTime);
      this.filter.connect(this.masterGain);

      // Warm Primary Oscillator
      this.osc1 = this.ctx.createOscillator();
      this.osc1.type = 'triangle';
      this.osc1.frequency.setValueAtTime(55, this.ctx.currentTime);

      // Detuned Secondary Oscillator for stereo chorus warmth
      this.osc2 = this.ctx.createOscillator();
      this.osc2.type = 'sine';
      this.osc2.frequency.setValueAtTime(55.4, this.ctx.currentTime); // +0.4Hz detune

      // Deep Sub-Bass Rumble
      this.subOsc = this.ctx.createOscillator();
      this.subOsc.type = 'sine';
      this.subOsc.frequency.setValueAtTime(27.5, this.ctx.currentTime);

      // Sub gain stage
      const subGain = this.ctx.createGain();
      subGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
      this.subOsc.connect(subGain);
      subGain.connect(this.filter);

      this.osc1.connect(this.filter);
      this.osc2.connect(this.filter);

      this.osc1.start();
      this.osc2.start();
      this.subOsc.start();
      this.isRunning = true;
    } catch (e) {
      // Audio context policy will be satisfied upon user gesture (toggleMute)
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (!this.ctx) {
      if (!muted) {
        this.init();
      } else {
        return;
      }
    }

    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended' && !muted) {
      this.ctx.resume().catch(() => {});
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);

    if (muted) {
      // Smooth fade out
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
    } else {
      // Smooth fade in to gentle cinematic ambient level
      this.masterGain.gain.linearRampToValueAtTime(0.08, now + 0.8);
      this.applyStagePitch(this.currentStage, true);
    }
  }

  public setStage(stageIndex: number) {
    this.currentStage = stageIndex;
    if (!this.ctx || this.isMuted) return;
    this.applyStagePitch(stageIndex, false);
  }

  private applyStagePitch(stageIndex: number, immediate: boolean) {
    if (!this.ctx || !this.osc1 || !this.osc2 || !this.subOsc || !this.filter) return;

    const preset = this.stagePresets[stageIndex % this.stagePresets.length];
    const now = this.ctx.currentTime;
    const rampTime = immediate ? 0.2 : 1.2; // Smooth 1.2s pitch glide between stages

    // Smooth portamento / pitch transition
    this.osc1.frequency.cancelScheduledValues(now);
    this.osc2.frequency.cancelScheduledValues(now);
    this.subOsc.frequency.cancelScheduledValues(now);
    this.filter.frequency.cancelScheduledValues(now);

    this.osc1.frequency.exponentialRampToValueAtTime(preset.baseFreq, now + rampTime);
    this.osc2.frequency.exponentialRampToValueAtTime(preset.baseFreq + 0.5, now + rampTime);
    this.subOsc.frequency.exponentialRampToValueAtTime(preset.subFreq, now + rampTime);
    this.filter.frequency.exponentialRampToValueAtTime(preset.filterCutoff, now + rampTime);
  }
}

export const soundscape = new AmbientSoundscapeManager();
