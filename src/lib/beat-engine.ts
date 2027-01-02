/**
 * A tiny Web Audio boom-bap loop (88 BPM, swung 16ths) with a tanpura-style drone
 * and a sparse Bhairav-flavoured pluck, all synthesised. Given a `song`, it plays that
 * file instead and keeps the loop as the fallback. The pads are always synthesised.
 * `drain()` returns the strongest hit that has played since the last call, so the
 * visuals can pulse in time with the kick and snare, or with the song's bass.
 */
type Hit = [time: number, level: number];

/** One-shot sounds for the beat pad */
export type PadId = "kick" | "snare" | "hat" | "clap" | "bass" | "dha" | "tin" | "tumbi";

const PAD_LEVEL: Record<PadId, number> = { kick: 1, snare: 0.7, hat: 0.35, clap: 0.7, bass: 1, dha: 0.8, tin: 0.45, tumbi: 0.5 };

const BPM = 88;
const SWING = 0.14;
const STEPS = 32; // two bars of 16ths
const KICKS = [0, 7, 10, 16, 22, 26];
const SNARES = [4, 12, 20, 28];
const OPEN_HATS = [14, 30];
const SUB: Record<number, number> = { 0: 41.2, 10: 49.0, 16: 36.7, 26: 41.2 };
const TUMBI = [659.3, 698.5, 830.6, 659.3, 987.8, 830.6, 698.5, 659.3];
const PLUCK: Record<number, number> = { 2: 329.6, 3: 349.2, 6: 415.3, 8: 329.6, 18: 493.9, 19: 440.0, 22: 415.3, 24: 349.2 };

export class BeatEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  /** pads skip `master`, so they play with the loop off too */
  private pads!: GainNode;
  private droneGain!: GainNode;
  private noise!: AudioBuffer;
  private timer: ReturnType<typeof setInterval> | null = null;
  private step = 0;
  private next = 0;
  private queue: Hit[] = [];
  private sleep: ReturnType<typeof setTimeout> | undefined;
  private note = 0;
  private audio: HTMLAudioElement | null = null;
  private songGain!: GainNode;
  private analyser!: AnalyserNode;
  private wave!: Float32Array<ArrayBuffer>;
  private bassAvg = 0;
  private bassPeak = 0;
  private pause: ReturnType<typeof setTimeout> | undefined;
  on = false;

  constructor(private song: string | null = null, private volume = 0.8) {}

  start() {
    const ctx = this.wake();
    if (!ctx) return false;
    this.on = true;
    if (this.song) this.startSong(ctx);
    else this.startLoop(ctx);
    return true;
  }

  private startSong(ctx: AudioContext) {
    if (!this.audio) {
      this.audio = new Audio(this.song!);
      this.audio.loop = true;
      const source = ctx.createMediaElementSource(this.audio);
      // straight to the speakers: the pads' compressor would squash a finished track
      this.songGain = ctx.createGain();
      source.connect(this.songGain).connect(ctx.destination);
      // and a bass-only copy to read the hits from
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 150;
      this.analyser = ctx.createAnalyser();
      this.wave = new Float32Array(this.analyser.fftSize);
      source.connect(lp).connect(this.analyser);
    }
    clearTimeout(this.pause);
    this.bassAvg = this.bassPeak = 0;
    this.songGain.gain.cancelScheduledValues(ctx.currentTime);
    this.songGain.gain.setValueAtTime(this.volume, ctx.currentTime);
    this.audio.currentTime = 0;
    this.audio.play().catch((error: DOMException) => {
      if (error.name === "AbortError") return; // stopped again before it began
      this.song = null; // missing or unplayable file
      if (this.on) this.startLoop(ctx);
    });
  }

  private startLoop(ctx: AudioContext) {
    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(0.75, now);
    this.droneGain.gain.cancelScheduledValues(now);
    this.droneGain.gain.setValueAtTime(this.droneGain.gain.value, now);
    this.droneGain.gain.linearRampToValueAtTime(0.03, now + 2);
    this.step = 0;
    this.next = now + 0.06;
    this.queue.length = 0;
    this.timer = setInterval(() => this.schedule(), 25);
    this.schedule();
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.on = false;
    this.queue.length = 0;
    const ctx = this.ctx;
    if (!ctx) return;
    this.master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
    if (this.audio) {
      this.songGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      clearTimeout(this.pause);
      this.pause = setTimeout(() => this.audio?.pause(), 400);
    }
    this.rest();
  }

  /** Create or resume the audio context. Browsers only allow it from a click, key press or finished tap. */
  wake() {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx) this.setup(new AC());
    void this.ctx!.resume();
    return this.ctx;
  }

  /** Play one pad now, over the loop or on its own. Returns how hard it hits (0..1). */
  strike(pad: PadId) {
    const ctx = this.wake();
    if (!ctx) return 0;
    const t = ctx.currentTime + 0.005;
    const out = this.pads;
    if (pad === "kick") this.kick(t, out);
    else if (pad === "snare") this.snare(t, 0.6, out);
    else if (pad === "hat") this.hat(t, false, out, 0.28);
    else if (pad === "clap") this.clap(t, out);
    else if (pad === "bass") this.sub(t, 49, out, 0.9);
    else if (pad === "dha") {
      this.bayan(t, out);
      this.tin(t, out, 0.3);
    } else if (pad === "tin") this.tin(t, out, 0.5);
    else this.pluck(t, TUMBI[this.note++ % TUMBI.length], out, 0.32);
    this.rest();
    return PAD_LEVEL[pad];
  }

  /** Suspend the context once nothing has played for a while. */
  private rest() {
    clearTimeout(this.sleep);
    this.sleep = setTimeout(() => {
      if (!this.on) void this.ctx?.suspend();
    }, 2000);
  }

  toggle() {
    if (this.on) this.stop();
    else this.start();
    return this.on;
  }

  drain() {
    const ctx = this.ctx;
    if (!this.on || !ctx) return 0;
    if (this.song) return this.songHit();
    let level = 0;
    while (this.queue.length && this.queue[0][0] <= ctx.currentTime) {
      level = Math.max(level, this.queue.shift()![1]);
    }
    return level;
  }

  /** How hard the song's bass hits right now: 0 unless it just jumped above its recent average */
  private songHit() {
    this.analyser.getFloatTimeDomainData(this.wave);
    const bass = Math.sqrt(this.wave.reduce((sum, v) => sum + v * v, 0) / this.wave.length);
    const jump = bass - this.bassAvg;
    this.bassPeak = Math.max(bass, this.bassPeak * 0.998, 0.02);
    this.bassAvg += jump * 0.15;
    return jump > this.bassPeak * 0.18 ? Math.min(1, bass / this.bassPeak) : 0;
  }

  dispose() {
    this.stop();
    clearTimeout(this.sleep);
    clearTimeout(this.pause);
    this.audio?.pause();
    this.audio = null;
    void this.ctx?.close();
    this.ctx = null;
  }

  private setup(ctx: AudioContext) {
    this.ctx = ctx;
    const comp = ctx.createDynamicsCompressor();
    this.master = ctx.createGain();
    this.master.gain.value = 0.75;
    this.master.connect(comp);
    comp.connect(ctx.destination);
    this.pads = ctx.createGain();
    this.pads.gain.value = 0.8;
    this.pads.connect(comp);

    this.noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.5), ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    // drone: E2 / B2 / E3 saws through a slowly breathing low-pass
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 700;
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.13;
    lfoGain.gain.value = 280;
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start();
    [82.4, 123.5, 164.8].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = f;
      o.detune.value = (i - 1) * 6;
      o.connect(lp);
      o.start();
    });
    lp.connect(this.droneGain);
    this.droneGain.connect(this.master);
  }

  private env(g: GainNode, t: number, attack: number, peak: number, decay: number) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  }

  private kick(t: number, out: AudioNode = this.master) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    this.env(g, t, 0.003, 1, 0.42);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.5);
  }

  private snare(t: number, level: number, out: AudioNode = this.master) {
    const ctx = this.ctx!;
    const n = ctx.createBufferSource();
    const hp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    n.buffer = this.noise;
    hp.type = "highpass";
    hp.frequency.value = 1400;
    this.env(g, t, 0.002, level, 0.17);
    n.connect(hp).connect(g).connect(out);
    n.start(t);
    n.stop(t + 0.25);
    const o = ctx.createOscillator();
    const og = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(210, t);
    o.frequency.exponentialRampToValueAtTime(150, t + 0.08);
    this.env(og, t, 0.002, level * 0.6, 0.09);
    o.connect(og).connect(out);
    o.start(t);
    o.stop(t + 0.15);
  }

  private hat(t: number, open: boolean, out: AudioNode = this.master, level = open ? 0.15 : 0.1) {
    const ctx = this.ctx!;
    const n = ctx.createBufferSource();
    const hp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    n.buffer = this.noise;
    hp.type = "highpass";
    hp.frequency.value = 7500;
    this.env(g, t, 0.001, level, open ? 0.22 : 0.04);
    n.connect(hp).connect(g).connect(out);
    n.start(t);
    n.stop(t + (open ? 0.3 : 0.08));
  }

  private sub(t: number, freq: number, out: AudioNode = this.master, level = 0.5) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(freq, t);
    this.env(g, t, 0.01, level, 0.9);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 1);
  }

  private pluck(t: number, freq: number, out: AudioNode = this.master, level = 0.08) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(freq * 0.94, t); // a small meend into the note
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.07);
    lp.type = "lowpass";
    lp.Q.value = 6;
    lp.frequency.setValueAtTime(3200, t);
    lp.frequency.exponentialRampToValueAtTime(500, t + 0.4);
    this.env(g, t, 0.003, level, 0.5);
    o.connect(lp).connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.6);
  }

  /** Three quick bursts of noise, then a short tail */
  private clap(t: number, out: AudioNode) {
    const ctx = this.ctx!;
    const n = ctx.createBufferSource();
    const bp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    n.buffer = this.noise;
    bp.type = "bandpass";
    bp.frequency.value = 1500;
    bp.Q.value = 1.2;
    for (const at of [0, 0.012, 0.024]) {
      g.gain.setValueAtTime(0.9, t + at);
      g.gain.exponentialRampToValueAtTime(0.12, t + at + 0.011);
    }
    g.gain.setValueAtTime(0.8, t + 0.036);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    n.connect(bp).connect(g).connect(out);
    n.start(t);
    n.stop(t + 0.25);
  }

  /** The tabla's bass drum: the pitch bends up as the heel of the hand presses in */
  private bayan(t: number, out: AudioNode) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(78, t);
    o.frequency.exponentialRampToValueAtTime(128, t + 0.18);
    o.frequency.exponentialRampToValueAtTime(96, t + 0.5);
    this.env(g, t, 0.004, 0.9, 0.55);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.65);
  }

  /** The tabla's treble drum: a tuned skin, so its overtones are near-harmonic */
  private tin(t: number, out: AudioNode, level: number) {
    const ctx = this.ctx!;
    [1, 2.01, 3.02].forEach((ratio, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 329.6 * ratio;
      this.env(g, t, 0.002, level / (i + 1), 0.34 / (i + 1));
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + 0.45);
    });
  }

  private schedule() {
    const ctx = this.ctx!;
    const s16 = 60 / BPM / 4;
    while (this.next < ctx.currentTime + 0.12) {
      const st = this.step % STEPS;
      const t = this.next;
      if (KICKS.includes(st)) {
        this.kick(t);
        this.queue.push([t, 1]);
      }
      if (SNARES.includes(st)) {
        this.snare(t, 0.55);
        this.queue.push([t, 0.7]);
      }
      if (st === 31) this.snare(t, 0.16); // ghost note into the loop
      if (st % 2 === 0) this.hat(t, OPEN_HATS.includes(st));
      else if (st % 4 === 3) this.hat(t, false);
      if (SUB[st]) this.sub(t, SUB[st]);
      if (PLUCK[st]) this.pluck(t, PLUCK[st]);
      this.next += s16 * (st % 2 === 0 ? 1 + SWING : 1 - SWING);
      this.step++;
    }
  }
}
