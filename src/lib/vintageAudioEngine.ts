/**
 * Client-side Web Audio API synthesizer producing warm, lo-fi analog ambiance
 * with an authentic rotary handset pickup chime, softly filtered chord arpeggios,
 * subtle tape shimmer, and graceful fallback when AudioContext is unavailable.
 *
 * Strictly browser-safe: never instantiates AudioContext during SSR.
 */

export interface PlaybackStartOptions {
  chordHz: number[];
  durationSec: number;
  startAtSec?: number;
  volume?: number;
  onTick?: (elapsedSec: number, visualLevel: number) => void;
  onEnded?: () => void;
}

type WindowWithWebkitAudio = Window & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === "undefined") return null;
  const win = window as WindowWithWebkitAudio;
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

export class VintageAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padBus: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private shimmerOsc: OscillatorNode | null = null;
  private shimmerGain: GainNode | null = null;
  private tapeNoiseSource: AudioBufferSourceNode | null = null;
  private tapeNoiseGain: GainNode | null = null;
  private activeOscillators: OscillatorNode[] = [];

  private rafId: number | null = null;
  private chordTimerId: number | null = null;

  private isPlayingState = false;
  private isAudioSupported = true;
  private volume = 0.72;

  private currentChordHz: number[] = [261.63, 329.63, 392.0, 493.88];
  private currentDurationSec = 28;
  private startPerfMs = 0;
  private startOffsetSec = 0;
  private elapsedSec = 0;
  private arpeggioStep = 0;

  private onTickCallback: ((elapsedSec: number, visualLevel: number) => void) | null = null;
  private onEndedCallback: (() => void) | null = null;

  public get supported(): boolean {
    return this.isAudioSupported && getAudioContextConstructor() !== null;
  }

  public get playing(): boolean {
    return this.isPlayingState;
  }

  private ensureContext(): AudioContext | null {
    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) {
      this.isAudioSupported = false;
      return null;
    }

    if (!this.ctx || this.ctx.state === "closed") {
      try {
        this.ctx = new AudioCtx();
      } catch {
        this.isAudioSupported = false;
        return null;
      }

      const ctx = this.ctx;

      // Master gain with soft safety headroom
      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      this.masterGain.connect(ctx.destination);

      // Warm low-pass filter evoking vintage analog tape warmth
      this.filterNode = ctx.createBiquadFilter();
      this.filterNode.type = "lowpass";
      this.filterNode.frequency.setValueAtTime(760, ctx.currentTime);
      this.filterNode.Q.setValueAtTime(1.15, ctx.currentTime);

      // Pad bus feeding filter -> master
      this.padBus = ctx.createGain();
      this.padBus.gain.setValueAtTime(0.68, ctx.currentTime);
      this.padBus.connect(this.filterNode);
      this.filterNode.connect(this.masterGain);

      // Gentle tape shimmer LFO subtly breathing the low-pass cutoff
      this.shimmerOsc = ctx.createOscillator();
      this.shimmerOsc.type = "sine";
      this.shimmerOsc.frequency.setValueAtTime(0.28, ctx.currentTime);

      this.shimmerGain = ctx.createGain();
      this.shimmerGain.gain.setValueAtTime(190, ctx.currentTime);
      this.shimmerOsc.connect(this.shimmerGain);
      this.shimmerGain.connect(this.filterNode.frequency);
      this.shimmerOsc.start();
    }

    return this.ctx;
  }

  /**
   * Generates a subtle, warm vinyl / magnetic tape texture buffer so silences
   * feel like a cozy private listening lounge instead of sterile digital zero.
   */
  private startTapeBed(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    this.stopTapeBed();

    const bufferLength = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferLength, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);

    let lastOut = 0;
    for (let i = 0; i < bufferLength; i += 1) {
      const white = Math.random() * 2 - 1;
      // Soft pink/brownish roll-off
      lastOut = (lastOut + 0.03 * white) / 1.03;
      // Rare ultra-subtle vinyl dust tick
      const dust = Math.random() > 0.99965 ? (Math.random() * 0.28 - 0.14) : 0;
      data[i] = lastOut * 2.1 + dust;
    }

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.setValueAtTime(1250, ctx.currentTime);
    band.Q.setValueAtTime(0.65, ctx.currentTime);

    const bedGain = ctx.createGain();
    bedGain.gain.setValueAtTime(0.018, ctx.currentTime);

    src.connect(band);
    band.connect(bedGain);
    bedGain.connect(master);
    src.start();

    this.tapeNoiseSource = src;
    this.tapeNoiseGain = bedGain;
  }

  private stopTapeBed(): void {
    if (this.tapeNoiseSource) {
      try {
        this.tapeNoiseSource.stop();
        this.tapeNoiseSource.disconnect();
      } catch {
        // Ignore already-stopped source errors
      }
      this.tapeNoiseSource = null;
    }
    if (this.tapeNoiseGain) {
      try {
        this.tapeNoiseGain.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      this.tapeNoiseGain = null;
    }
  }

  /**
   * Plays a delicate rotary telephone pickup click and soft dual-harmonic chime.
   * Also usable standalone for the Greeting Script Composer's "Test Chime Cue" button.
   */
  public async playPickupChime(volumeOverride?: number): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    const now = ctx.currentTime;
    const targetVol = Math.max(0.05, Math.min(1, volumeOverride ?? this.volume));

    if (!this.isPlayingState) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(targetVol * 0.42, now + 0.04);
      this.masterGain.gain.setTargetAtTime(0.0001, now + 0.72, 0.25);
    }

    // Subtle mechanical handset lift click
    const clickBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.03), ctx.sampleRate);
    const clickData = clickBuffer.getChannelData(0);
    for (let i = 0; i < clickData.length; i += 1) {
      const env = Math.exp(-i / (ctx.sampleRate * 0.005));
      clickData[i] = (Math.random() * 2 - 1) * env * 0.22;
    }
    const clickSrc = ctx.createBufferSource();
    clickSrc.buffer = clickBuffer;
    const clickFilter = ctx.createBiquadFilter();
    clickFilter.type = "highpass";
    clickFilter.frequency.setValueAtTime(900, now);
    clickSrc.connect(clickFilter);
    clickFilter.connect(this.masterGain);
    clickSrc.start(now);

    // Warm antique bell chime pair (gentle major third shimmer)
    const tones = [
      { freq: 659.25, delay: 0.05, peak: 0.14, decay: 0.55 },
      { freq: 880.0, delay: 0.16, peak: 0.11, decay: 0.72 },
    ];

    for (const tone of tones) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(tone.freq, now + tone.delay);

      gain.gain.setValueAtTime(0.0001, now + tone.delay);
      gain.gain.linearRampToValueAtTime(tone.peak, now + tone.delay + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + tone.delay + tone.decay);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + tone.delay);
      osc.stop(now + tone.delay + tone.decay + 0.04);
    }

    return true;
  }

  /**
   * Plays a gentle vintage cradle tone as a track concludes.
   */
  private playCradleTone(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.35);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  /**
   * Schedules warm pad swells and delicate arpeggiated notes derived from chordHz.
   */
  private triggerArpeggioNote(): void {
    const ctx = this.ctx;
    const padBus = this.padBus;
    if (!ctx || !padBus || !this.isPlayingState) return;

    const freqs = this.currentChordHz;
    if (freqs.length === 0) return;

    const now = ctx.currentTime;
    const baseFreq = freqs[this.arpeggioStep % freqs.length];
    const octaveShift = this.arpeggioStep % 8 >= 4 ? 1.5 : 1.0;
    const freq = this.arpeggioStep % 8 === 7 ? baseFreq * 0.5 : baseFreq * (octaveShift === 1.5 ? 2 : 1);

    // Primary warm triangle voice
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    // Subtle organic tape detune
    const detuneCents = Math.sin(this.arpeggioStep * 1.9) * 5.5;
    osc.frequency.setValueAtTime(freq, now);
    osc.detune.setValueAtTime(detuneCents, now);

    // Secondary soft sine anchor every chord cycle
    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.16, now + 0.28);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.35);

    // Gentle stereo spread when supported
    let destination: AudioNode = padBus;
    if (typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.sin(this.arpeggioStep * 1.1) * 0.35, now);
      panner.connect(padBus);
      destination = panner;
    }

    osc.connect(noteGain);
    noteGain.connect(destination);

    osc.start(now);
    osc.stop(now + 2.45);
    this.activeOscillators.push(osc);

    // Sustain a gentle root pad every 4 steps
    if (this.arpeggioStep % 4 === 0) {
      const rootOsc = ctx.createOscillator();
      const fifthOsc = ctx.createOscillator();
      const chordGain = ctx.createGain();

      rootOsc.type = "sine";
      fifthOsc.type = "sine";
      rootOsc.frequency.setValueAtTime(freqs[0] * 0.5, now);
      fifthOsc.frequency.setValueAtTime((freqs[2] ?? freqs[0] * 1.5) * 0.5, now);
      fifthOsc.detune.setValueAtTime(-3.2, now);

      chordGain.gain.setValueAtTime(0.0001, now);
      chordGain.gain.linearRampToValueAtTime(0.13, now + 1.1);
      chordGain.gain.exponentialRampToValueAtTime(0.001, now + 4.8);

      rootOsc.connect(chordGain);
      fifthOsc.connect(chordGain);
      chordGain.connect(padBus);

      rootOsc.start(now);
      fifthOsc.start(now);
      rootOsc.stop(now + 4.95);
      fifthOsc.stop(now + 4.95);
      this.activeOscillators.push(rootOsc, fifthOsc);
    }

    // Prune ended oscillators list
    if (this.activeOscillators.length > 24) {
      this.activeOscillators = this.activeOscillators.slice(-12);
    }

    this.arpeggioStep += 1;
  }

  public setVolume(nextVolume: number): void {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    this.volume = clamped;

    if (this.ctx && this.masterGain && this.isPlayingState) {
      const target = Math.max(0.0001, clamped * 0.42);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.06);
    }
  }

  public async play(options: PlaybackStartOptions): Promise<void> {
    this.stopTimersAndVoices(false);

    this.currentChordHz = options.chordHz;
    this.currentDurationSec = Math.max(1, options.durationSec);
    this.startOffsetSec = Math.max(0, Math.min(this.currentDurationSec - 0.1, options.startAtSec ?? 0));
    this.elapsedSec = this.startOffsetSec;
    this.onTickCallback = options.onTick ?? null;
    this.onEndedCallback = options.onEnded ?? null;
    this.arpeggioStep = Math.floor(this.startOffsetSec / 1.15);

    if (typeof options.volume === "number") {
      this.volume = Math.max(0, Math.min(1, options.volume));
    }

    this.isPlayingState = true;
    this.startPerfMs = performance.now();

    const ctx = this.ensureContext();
    if (ctx && this.masterGain) {
      if (ctx.state === "suspended") {
        try {
          await ctx.resume();
        } catch {
          // Continue silent timeline playback gracefully if browser blocks audio
        }
      }

      if (ctx.state === "running") {
        const now = ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, this.volume * 0.42), now + 0.32);

        this.startTapeBed();

        // Only play rotary pickup chime when starting near the beginning
        if (this.startOffsetSec < 1.2) {
          void this.playPickupChime(this.volume);
        }

        // Launch warm arpeggiated pad progression
        this.triggerArpeggioNote();
        this.chordTimerId = window.setInterval(() => {
          if (this.isPlayingState) {
            this.triggerArpeggioNote();
          }
        }, 1150);
      }
    }

    this.startTickLoop();
  }

  public seek(targetSec: number): void {
    const clamped = Math.max(0, Math.min(this.currentDurationSec, targetSec));
    this.startOffsetSec = clamped;
    this.elapsedSec = clamped;
    this.startPerfMs = performance.now();
    this.arpeggioStep = Math.floor(clamped / 1.15);

    if (this.onTickCallback) {
      const level = this.computeVisualLevel(clamped, this.isPlayingState);
      this.onTickCallback(clamped, level);
    }
  }

  public pause(): void {
    if (!this.isPlayingState) return;
    this.isPlayingState = false;
    this.fadeOutMaster(0.18);
    this.stopTimersAndVoices(false);
  }

  public stop(): void {
    const wasPlaying = this.isPlayingState;
    this.isPlayingState = false;
    if (wasPlaying) {
      this.fadeOutMaster(0.22);
    }
    this.stopTimersAndVoices(true);
    this.startOffsetSec = 0;
    this.elapsedSec = 0;
  }

  private fadeOutMaster(durationSec: number): void {
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    } catch {
      // Ignore audio automation edge cases
    }
  }

  private stopTimersAndVoices(stopBedImmediately: boolean): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.chordTimerId !== null) {
      window.clearInterval(this.chordTimerId);
      this.chordTimerId = null;
    }
    for (const osc of this.activeOscillators) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Already ended
      }
    }
    this.activeOscillators = [];

    if (stopBedImmediately) {
      this.stopTapeBed();
    } else {
      window.setTimeout(() => {
        if (!this.isPlayingState) {
          this.stopTapeBed();
        }
      }, 240);
    }
  }

  private computeVisualLevel(elapsed: number, active: boolean): number {
    if (!active) return 0;
    const pulse = 0.55 + 0.25 * Math.sin(elapsed * 4.4) + 0.2 * Math.cos(elapsed * 7.8);
    return Math.max(0.18, Math.min(1, pulse));
  }

  private startTickLoop(): void {
    const tick = () => {
      if (!this.isPlayingState) return;

      const deltaSec = (performance.now() - this.startPerfMs) / 1000;
      const elapsed = Math.min(this.currentDurationSec, this.startOffsetSec + deltaSec);
      this.elapsedSec = elapsed;

      if (this.onTickCallback) {
        this.onTickCallback(elapsed, this.computeVisualLevel(elapsed, true));
      }

      if (elapsed >= this.currentDurationSec) {
        this.playCradleTone();
        this.isPlayingState = false;
        this.fadeOutMaster(0.5);
        this.stopTimersAndVoices(false);
        this.startOffsetSec = 0;
        this.elapsedSec = 0;
        if (this.onEndedCallback) {
          this.onEndedCallback();
        }
        return;
      }

      this.rafId = window.requestAnimationFrame(tick);
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  public dispose(): void {
    this.stop();
    if (this.shimmerOsc) {
      try {
        this.shimmerOsc.stop();
        this.shimmerOsc.disconnect();
      } catch {
        // Ignore
      }
      this.shimmerOsc = null;
    }
    if (this.ctx && this.ctx.state !== "closed") {
      void this.ctx.close().catch(() => {
        // Ignore close errors
      });
    }
    this.ctx = null;
    this.masterGain = null;
    this.padBus = null;
    this.filterNode = null;
    this.shimmerGain = null;
  }
}

export function formatTimeMMSS(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
