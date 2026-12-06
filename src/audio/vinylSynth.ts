/**
 * Self-contained Web Audio API warm Rhodes + subtle vinyl surface-noise engine.
 * Zero external audio files required — runs cleanly in any modern browser.
 */
class VinylRoomSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private crackleNode: AudioBufferSourceNode | null = null;
  private pulseTimer: number | null = null;
  private playing = false;
  private volume = 0.28;
  private currentChord: number[] = [];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  private startCrackle() {
    if (!this.ctx || !this.masterGain || this.crackleNode) return;
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      // Soft tape floor + sparse microscopic vinyl pops
      const floor = (Math.random() * 2 - 1) * 0.008;
      const pop = Math.random() > 0.99945 ? (Math.random() * 2 - 1) * 0.22 : 0;
      data[i] = floor + pop;
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 2400;
    filter.Q.value = 0.7;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.22;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    source.start();
    this.crackleNode = source;
  }

  private strikeChord(frequencies: number[]) {
    if (!this.ctx || !this.masterGain || !this.playing) return;
    const now = this.ctx.currentTime;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1150, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + 4.2);

    const chordGain = this.ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.14 / Math.max(frequencies.length, 1), now + 0.14);
    chordGain.gain.exponentialRampToValueAtTime(0.0008, now + 4.8);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);

    frequencies.forEach((hz, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      // Micro-detune for warm analog tape drift
      osc.frequency.setValueAtTime(hz, now + idx * 0.055);
      osc.detune.setValueAtTime((idx - 2) * 3.5, now + idx * 0.055);
      osc.connect(filter);
      osc.start(now + idx * 0.055);
      osc.stop(now + 5.0);
      this.activeNodes.push(osc);
    });
  }

  start(chordHz: number[]) {
    this.ensureContext();
    this.playing = true;
    this.currentChord = chordHz;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.volume, now, 0.15);
    }
    this.startCrackle();
    this.strikeChord(chordHz);
    if (this.pulseTimer) window.clearInterval(this.pulseTimer);
    this.pulseTimer = window.setInterval(() => {
      if (this.playing && this.currentChord.length) {
        this.strikeChord(this.currentChord);
      }
    }, 4600);
  }

  switchChord(chordHz: number[]) {
    this.currentChord = chordHz;
    if (this.playing) {
      this.strikeChord(chordHz);
    }
  }

  setVolume(next: number) {
    this.volume = Math.max(0, Math.min(0.6, next));
    if (this.ctx && this.masterGain && this.playing) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  stop() {
    this.playing = false;
    if (this.pulseTimer) {
      window.clearInterval(this.pulseTimer);
      this.pulseTimer = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.12);
    }
    if (this.crackleNode) {
      try {
        this.crackleNode.stop();
      } catch {
        // already stopped
      }
      this.crackleNode = null;
    }
    this.activeNodes = [];
  }
}

export const vinylSynth = new VinylRoomSynth();
