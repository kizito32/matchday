// Everything you hear on the page is synthesised here with the Web Audio API. No sound files.

type Grid = boolean[][];

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;
let muted = true;

function makeNoise(c: AudioContext): AudioBuffer {
  const buf = c.createBuffer(1, c.sampleRate, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

export function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.8;
    master.connect(ctx.destination);
    noiseBuf = makeNoise(ctx);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function setMuted(m: boolean): void {
  muted = m;
  if (ctx && master) master.gain.setTargetAtTime(m ? 0 : 0.8, ctx.currentTime, 0.02);
}

function tone(c: AudioContext, t: number, type: OscillatorType, f0: number, f1: number, dur: number, vol: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.6);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g);
  g.connect(master!);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(c: AudioContext, t: number, dur: number, filter: BiquadFilterType, freq: number, vol: number) {
  const s = c.createBufferSource();
  s.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = filter;
  f.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(f);
  f.connect(g);
  g.connect(master!);
  s.start(t);
  s.stop(t + dur + 0.05);
}

type Voice = (c: AudioContext, t: number, step: number) => void;

const voices: Voice[] = [
  (c, t) => tone(c, t, 'sine', 160, 42, 0.35, 1),
  (c, t) => {
    noise(c, t, 0.16, 'bandpass', 1800, 0.55);
    tone(c, t, 'triangle', 200, 120, 0.12, 0.4);
  },
  (c, t) => noise(c, t, 0.05, 'highpass', 8000, 0.28),
  (c, t, step) => {
    const root = step < 8 ? 55 : 65.4;
    tone(c, t, 'sine', root * 1.6, root, 0.28, 0.85);
  },
];

export class Sequencer {
  private timer: number | undefined;
  private step = 0;
  private next = 0;
  private running = false;

  constructor(
    private getGrid: () => Grid,
    private getBpm: () => number,
    private onStep: (s: number) => void,
  ) {}

  start(): boolean {
    const c = getCtx();
    if (!c) return false;
    this.step = 0;
    this.next = c.currentTime + 0.06;
    this.running = true;
    this.timer = window.setInterval(() => this.tick(), 25);
    return true;
  }

  stop(): void {
    this.running = false;
    window.clearInterval(this.timer);
    this.onStep(-1);
  }

  private tick(): void {
    const c = getCtx();
    if (!c) return;
    while (this.next < c.currentTime + 0.12) {
      this.schedule(c, this.step, this.next);
      this.next += 60 / this.getBpm() / 4;
      this.step = (this.step + 1) % 16;
    }
  }

  private schedule(c: AudioContext, step: number, t: number): void {
    const grid = this.getGrid();
    voices.forEach((voice, row) => {
      if (grid[row]?.[step]) voice(c, t, step);
    });
    window.setTimeout(() => {
      if (this.running) this.onStep(step);
    }, Math.max(0, (t - c.currentTime) * 1000));
  }
}

export function blip(freq = 660, dur = 0.06, type: OscillatorType = 'square', vol = 0.12): void {
  const c = getCtx();
  if (!c || muted) return;
  tone(c, c.currentTime, type, freq, freq, dur, vol);
}

export function chime(): void {
  const c = getCtx();
  if (!c || muted) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(c, c.currentTime + i * 0.08, 'triangle', f, f, 0.22, 0.2));
}

export function whistle(): void {
  const c = getCtx();
  if (!c || muted) return;
  const t = c.currentTime;
  const o = c.createOscillator();
  const lfo = c.createOscillator();
  const lg = c.createGain();
  const g = c.createGain();
  o.type = 'sine';
  o.frequency.value = 2900;
  lfo.frequency.value = 38;
  lg.gain.value = 140;
  lfo.connect(lg);
  lg.connect(o.frequency);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.25, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
  o.connect(g);
  g.connect(master!);
  o.start(t);
  lfo.start(t);
  o.stop(t + 0.55);
  lfo.stop(t + 0.55);
}

export function roar(): void {
  const c = getCtx();
  if (!c || muted) return;
  const t = c.currentTime;
  const s = c.createBufferSource();
  s.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(600, t);
  f.frequency.linearRampToValueAtTime(1400, t + 0.6);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.45, t + 0.35);
  g.gain.exponentialRampToValueAtTime(0.001, t + 1.4);
  s.connect(f);
  f.connect(g);
  g.connect(master!);
  s.start(t);
  s.stop(t + 1.5);
}

export function thud(): void {
  const c = getCtx();
  if (!c || muted) return;
  tone(c, c.currentTime, 'sine', 120, 40, 0.25, 0.8);
}
