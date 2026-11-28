import { atom } from 'nanostores';

export interface AudioState {
  unlocked: boolean;
  isPlaying: boolean;
  activeSourceId: string | null;
  activeLabel: string;
  activeEmotion: string;
  activeColor: string;
  volume: number; // 0 - 100
}

export const audioState = atom<AudioState>({
  unlocked: false,
  isPlaying: false,
  activeSourceId: null,
  activeLabel: '点页面上任意彩色贴纸、图表或琴键发声',
  activeEmotion: 'READY',
  activeColor: '#EB4946',
  volume: 82,
});

export type TimbreType = 'piano' | 'rhodes' | 'guqin' | 'brass' | 'strings' | 'woodwind';

type StopCallback = () => void;
const stopCallbacks = new Map<string, StopCallback>();
let oneShotTimeout: ReturnType<typeof setTimeout> | null = null;

// Pure Web Audio API singleton — zero Tone.js scheduling errors, 100% reliable polyphony
let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let reverbSend: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
const activeNodes = new Set<{ stop: () => void }>();

const SEMITONES: Record<string, number> = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
};

export function noteToFreq(note: string): number {
  const m = /^([A-G][#b]?)(-?\d)$/.exec(note.trim());
  if (!m) return 440;
  const semi = SEMITONES[m[1]] ?? 0;
  const oct = parseInt(m[2], 10);
  const midi = (oct + 1) * 12 + semi;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function createImpulseResponse(audioCtx: AudioContext, duration = 1.6, decay = 2.4): AudioBuffer {
  const rate = audioCtx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = audioCtx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return impulse;
}

function createNoiseBuffer(audioCtx: AudioContext): AudioBuffer {
  const length = audioCtx.sampleRate * 1.2;
  const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

export async function ensureAudioUnlocked(): Promise<AudioContext | null> {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.2;

    masterGain = ctx.createGain();
    masterGain.gain.value = (audioState.get().volume / 100) * 0.85;
    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    // Warm studio reverb bus (synchronously created -> ready on ms 0)
    const convolver = ctx.createConvolver();
    convolver.buffer = createImpulseResponse(ctx, 1.5, 2.6);
    reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.24;
    reverbSend.connect(convolver);
    convolver.connect(masterGain);

    noiseBuffer = createNoiseBuffer(ctx);
  }
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
  // Unlock iOS Safari hardware audio pipeline with a silent 1-sample buffer
  try {
    const silent = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource();
    src.buffer = silent;
    src.connect(ctx.destination);
    src.start(0);
  } catch {
    // ignore
  }
  if (!audioState.get().unlocked) {
    audioState.set({ ...audioState.get(), unlocked: true });
  }
  return ctx;
}

function trackNode(stopFn: () => void, cleanupAfterMs: number) {
  const handle = { stop: stopFn };
  activeNodes.add(handle);
  window.setTimeout(() => {
    activeNodes.delete(handle);
  }, cleanupAfterMs);
}

export function playToneVoice(
  notes: string | string[],
  timbre: TimbreType = 'piano',
  delaySec = 0,
  durationSec = 0.65,
  velocity = 0.75
) {
  if (!ctx || !masterGain || !reverbSend) return;
  const list = Array.isArray(notes) ? notes : [notes];
  const now = ctx.currentTime + Math.max(0.008, delaySec);
  const perVoiceScale = 1 / Math.sqrt(Math.max(1, list.length));

  list.forEach((n) => {
    if (!ctx || !masterGain || !reverbSend) return;
    const freq = noteToFreq(n);

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';

    const oscs: OscillatorNode[] = [];
    let peak = 0.34 * velocity * perVoiceScale;
    let attack = 0.014;
    let release = 0.45;
    let sendWet = 0.22;

    if (timbre === 'piano') {
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o1.type = 'triangle';
      o2.type = 'sine';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 2, now);
      const o2g = ctx.createGain();
      o2g.gain.setValueAtTime(0.18, now);
      o1.connect(filter);
      o2.connect(o2g);
      o2g.connect(filter);
      oscs.push(o1, o2);
      filter.frequency.setValueAtTime(Math.min(4800, freq * 6.5), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 2.1), now + durationSec + 0.3);
      attack = 0.01;
      release = 0.55;
      sendWet = 0.22;
    } else if (timbre === 'rhodes') {
      // Warm FM electric piano
      const carrier = ctx.createOscillator();
      const mod = ctx.createOscillator();
      const modGain = ctx.createGain();
      carrier.type = 'sine';
      mod.type = 'sine';
      carrier.frequency.setValueAtTime(freq, now);
      mod.frequency.setValueAtTime(freq * 2, now);
      modGain.gain.setValueAtTime(freq * 0.65, now);
      modGain.gain.exponentialRampToValueAtTime(freq * 0.04, now + 0.35);
      mod.connect(modGain);
      modGain.connect(carrier.frequency);
      carrier.connect(filter);
      oscs.push(carrier, mod);
      filter.frequency.setValueAtTime(2800, now);
      peak = 0.32 * velocity * perVoiceScale;
      attack = 0.016;
      release = 0.85;
      sendWet = 0.34;
    } else if (timbre === 'guqin') {
      // Plucked Chinese Guqin with gentle glide & woody resonance
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o1.type = 'sawtooth';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(freq * 0.992, now);
      o1.frequency.exponentialRampToValueAtTime(freq, now + 0.06);
      o2.frequency.setValueAtTime(freq, now);
      o1.connect(filter);
      o2.connect(filter);
      oscs.push(o1, o2);
      filter.Q.value = 3.2;
      filter.frequency.setValueAtTime(Math.min(3400, freq * 5.2), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(280, freq * 1.15), now + durationSec + 0.6);
      peak = 0.28 * velocity * perVoiceScale;
      attack = 0.006;
      release = 0.95;
      sendWet = 0.38;
    } else if (timbre === 'brass') {
      // Bold orchestral horn / brass
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o1.type = 'sawtooth';
      o2.type = 'sawtooth';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 1.004, now);
      o1.connect(filter);
      o2.connect(filter);
      oscs.push(o1, o2);
      filter.Q.value = 1.6;
      filter.frequency.setValueAtTime(360, now);
      filter.frequency.exponentialRampToValueAtTime(2100, now + 0.07);
      filter.frequency.exponentialRampToValueAtTime(950, now + durationSec + 0.2);
      peak = 0.24 * velocity * perVoiceScale;
      attack = 0.032;
      release = 0.32;
      sendWet = 0.28;
    } else if (timbre === 'strings') {
      // Warm 3-voice detuned cinema strings
      [-7, 0, 7].forEach((cents) => {
        if (!ctx) return;
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq, now);
        o.detune.setValueAtTime(cents, now);
        o.connect(filter);
        oscs.push(o);
      });
      filter.frequency.setValueAtTime(1650, now);
      peak = 0.18 * velocity * perVoiceScale;
      attack = 0.14;
      release = 0.7;
      sendWet = 0.42;
    } else {
      // Woodwind / Oboe solo sigh
      const o1 = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      o1.type = 'sawtooth';
      o1.frequency.setValueAtTime(freq, now);
      lfo.frequency.setValueAtTime(5.2, now);
      lfoGain.gain.setValueAtTime(4.5, now);
      lfo.connect(lfoGain);
      lfoGain.connect(o1.frequency);
      o1.connect(filter);
      oscs.push(o1, lfo);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(Math.min(2200, freq * 2.2), now);
      filter.Q.value = 1.8;
      peak = 0.36 * velocity * perVoiceScale;
      attack = 0.05;
      release = 0.35;
      sendWet = 0.35;
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + attack);
    env.gain.exponentialRampToValueAtTime(Math.max(0.0008, peak * 0.48), now + Math.max(attack + 0.04, durationSec));
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + release);

    filter.connect(env);
    env.connect(masterGain);

    const wetGain = ctx.createGain();
    wetGain.gain.value = sendWet;
    env.connect(wetGain);
    wetGain.connect(reverbSend);

    const stopAt = now + durationSec + release + 0.05;
    oscs.forEach((o) => {
      o.start(now);
      o.stop(stopAt);
    });

    trackNode(() => {
      try {
        const t = ctx ? ctx.currentTime : 0;
        env.gain.cancelScheduledValues(t);
        env.gain.setTargetAtTime(0.0001, t, 0.025);
        oscs.forEach((o) => {
          try { o.stop(t + 0.08); } catch { /* ignore */ }
        });
      } catch { /* ignore */ }
    }, (delaySec + durationSec + release + 0.2) * 1000);
  });
}

export function playBassNote(note: string, delaySec = 0, durationSec = 0.65, velocity = 0.8) {
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime + Math.max(0.008, delaySec);
  const freq = noteToFreq(note);
  const o1 = ctx.createOscillator();
  const o2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  o1.type = 'triangle';
  o2.type = 'sine';
  o1.frequency.setValueAtTime(freq, now);
  o2.frequency.setValueAtTime(freq * 0.5, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(420, now);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.32 * velocity, now + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.25);

  o1.connect(filter);
  o2.connect(filter);
  filter.connect(env);
  env.connect(masterGain);

  o1.start(now);
  o2.start(now);
  o1.stop(now + durationSec + 0.3);
  o2.stop(now + durationSec + 0.3);

  trackNode(() => {
    try {
      const t = ctx ? ctx.currentTime : 0;
      env.gain.cancelScheduledValues(t);
      env.gain.setTargetAtTime(0.0001, t, 0.02);
    } catch { /* ignore */ }
  }, (delaySec + durationSec + 0.4) * 1000);
}

export function playDrum(type: 'kick' | 'snare' | 'hihat' | 'clap' | 'timpani', delaySec = 0) {
  if (!ctx || !masterGain || !noiseBuffer) return;
  const now = ctx.currentTime + Math.max(0.006, delaySec);

  if (type === 'kick' || type === 'timpani') {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    const startHz = type === 'timpani' ? 115 : 148;
    const endHz = type === 'timpani' ? 65 : 42;
    const decay = type === 'timpani' ? 0.52 : 0.28;
    osc.frequency.setValueAtTime(startHz, now);
    osc.frequency.exponentialRampToValueAtTime(endHz, now + 0.09);
    env.gain.setValueAtTime(0.55, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + decay);
    osc.connect(env);
    env.connect(masterGain);
    osc.start(now);
    osc.stop(now + decay + 0.04);
    return;
  }

  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  if (type === 'snare') {
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1750, now);
    filter.Q.value = 0.8;
    env.gain.setValueAtTime(0.32, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    // Add snare body tone
    const body = ctx.createOscillator();
    const bodyEnv = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(195, now);
    body.frequency.exponentialRampToValueAtTime(115, now + 0.08);
    bodyEnv.gain.setValueAtTime(0.24, now);
    bodyEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    body.connect(bodyEnv);
    bodyEnv.connect(masterGain);
    body.start(now);
    body.stop(now + 0.12);
  } else if (type === 'hihat') {
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6800, now);
    env.gain.setValueAtTime(0.18, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
  } else {
    // clap
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1300, now);
    filter.Q.value = 1.5;
    env.gain.setValueAtTime(0.28, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
  }

  src.connect(filter);
  filter.connect(env);
  env.connect(masterGain);
  src.start(now);
  src.stop(now + 0.22);
}

export function registerStopHandler(sourceId: string, cb: StopCallback) {
  stopCallbacks.set(sourceId, cb);
  return () => {
    stopCallbacks.delete(sourceId);
  };
}

export function activateSource(
  sourceId: string,
  meta: { label: string; emotion: string; color: string },
  autoIdleMs?: number
) {
  if (oneShotTimeout) {
    clearTimeout(oneShotTimeout);
    oneShotTimeout = null;
  }
  stopCallbacks.forEach((cb, id) => {
    if (id !== sourceId) {
      try { cb(); } catch { /* ignore */ }
    }
  });

  audioState.set({
    ...audioState.get(),
    unlocked: true,
    isPlaying: true,
    activeSourceId: sourceId,
    activeLabel: meta.label,
    activeEmotion: meta.emotion,
    activeColor: meta.color,
  });

  if (autoIdleMs) {
    oneShotTimeout = setTimeout(() => {
      if (audioState.get().activeSourceId === sourceId) {
        audioState.set({ ...audioState.get(), isPlaying: false });
      }
    }, autoIdleMs);
  }
}

export function markSourceStopped(sourceId: string) {
  if (audioState.get().activeSourceId === sourceId) {
    audioState.set({ ...audioState.get(), isPlaying: false });
  }
}

export function stopAllAudio() {
  if (oneShotTimeout) {
    clearTimeout(oneShotTimeout);
    oneShotTimeout = null;
  }
  stopCallbacks.forEach((cb) => {
    try { cb(); } catch { /* ignore */ }
  });
  activeNodes.forEach((h) => h.stop());
  activeNodes.clear();

  audioState.set({
    ...audioState.get(),
    isPlaying: false,
    activeSourceId: null,
    activeLabel: '已静音 · 点击任意图表或贴纸重新发声',
    activeEmotion: 'PAUSED',
  });
}

export function setMasterVolume(val: number) {
  const clamped = Math.max(0, Math.min(100, val));
  audioState.set({ ...audioState.get(), volume: clamped });
  if (masterGain && ctx) {
    masterGain.gain.setTargetAtTime((clamped / 100) * 0.85, ctx.currentTime, 0.02);
  }
}

// Inline one-shot audio presets
export type InlinePresetKey =
  | 'major-triad'
  | 'minor-triad'
  | 'jazz-maj9'
  | 'mixue-motif'
  | 'beethoven-fate'
  | 'pentatonic-run'
  | 'blues-lick'
  | 'tritone-tension'
  | 'modulation-lift';

export async function playInlinePreset(preset: InlinePresetKey, label: string, emotion: string, color: string) {
  const audioCtx = await ensureAudioUnlocked();
  if (!audioCtx) return;

  const sourceId = `inline-${preset}`;

  switch (preset) {
    case 'major-triad': {
      activateSource(sourceId, { label, emotion, color }, 1700);
      playToneVoice('C4', 'piano', 0, 0.35);
      playToneVoice('E4', 'piano', 0.15, 0.35);
      playToneVoice('G4', 'piano', 0.3, 0.35);
      playToneVoice(['C4', 'E4', 'G4', 'C5'], 'piano', 0.5, 0.9);
      break;
    }
    case 'minor-triad': {
      activateSource(sourceId, { label, emotion, color }, 1800);
      playToneVoice('C4', 'piano', 0, 0.38);
      playToneVoice('Eb4', 'piano', 0.17, 0.38);
      playToneVoice('G4', 'piano', 0.34, 0.38);
      playToneVoice(['C4', 'Eb4', 'G4', 'C5'], 'strings', 0.55, 1.0);
      break;
    }
    case 'jazz-maj9': {
      activateSource(sourceId, { label, emotion, color }, 2300);
      playToneVoice(['D4', 'F4', 'A4', 'C5', 'E5'], 'rhodes', 0, 0.6);
      playBassNote('D2', 0, 0.6);
      playToneVoice(['G3', 'F4', 'A4', 'B4', 'E5'], 'rhodes', 0.68, 0.6);
      playBassNote('G2', 0.68, 0.6);
      playToneVoice(['C4', 'E4', 'G4', 'B4', 'D5'], 'rhodes', 1.36, 0.9);
      playBassNote('C2', 1.36, 0.9);
      break;
    }
    case 'mixue-motif': {
      activateSource(sourceId, { label, emotion, color }, 2600);
      const notes: [string, number, number][] = [
        ['C4', 0, 0.12], ['D4', 0.13, 0.12], ['E4', 0.26, 0.22],
        ['G4', 0.5, 0.22], ['G4', 0.74, 0.22], ['A4', 0.98, 0.16],
        ['G4', 1.16, 0.22], ['E4', 1.4, 0.22], ['C4', 1.64, 0.22],
        ['D4', 1.88, 0.15], ['E4', 2.04, 0.2], ['E4', 2.26, 0.2], ['D4', 2.48, 0.35],
      ];
      notes.forEach(([n, t, d]) => playToneVoice(n, 'piano', t, d));
      playBassNote('C2', 0.26, 0.9);
      playBassNote('G2', 1.64, 0.9);
      break;
    }
    case 'beethoven-fate': {
      activateSource(sourceId, { label, emotion, color }, 2700);
      const hit = (notes: string[], t: number, d: number) => {
        playToneVoice(notes, 'brass', t, d, 0.9);
        playToneVoice(notes, 'strings', t, d, 0.7);
      };
      hit(['G3', 'G4'], 0, 0.14);
      hit(['G3', 'G4'], 0.17, 0.14);
      hit(['G3', 'G4'], 0.34, 0.14);
      hit(['Eb3', 'Eb4'], 0.53, 0.72);
      playDrum('timpani', 0.53);
      hit(['F3', 'F4'], 1.35, 0.14);
      hit(['F3', 'F4'], 1.52, 0.14);
      hit(['F3', 'F4'], 1.69, 0.14);
      hit(['D3', 'D4'], 1.88, 0.78);
      playDrum('timpani', 1.88);
      break;
    }
    case 'pentatonic-run': {
      activateSource(sourceId, { label, emotion, color }, 2200);
      ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4'].forEach((n, i) => {
        playToneVoice(n, 'guqin', i * 0.19, i === 8 ? 0.9 : 0.38);
      });
      break;
    }
    case 'blues-lick': {
      activateSource(sourceId, { label, emotion, color }, 2100);
      const lick: [string, number, number][] = [
        ['C4', 0, 0.22], ['Eb4', 0.22, 0.22], ['F4', 0.44, 0.14],
        ['Gb4', 0.58, 0.24], ['G4', 0.82, 0.24], ['Eb4', 1.08, 0.24], ['C4', 1.35, 0.7],
      ];
      lick.forEach(([n, t, d]) => playToneVoice(n, 'rhodes', t, d));
      playBassNote('C2', 0, 0.8);
      playBassNote('Bb2', 1.08, 0.6);
      break;
    }
    case 'tritone-tension': {
      activateSource(sourceId, { label, emotion, color }, 2100);
      playToneVoice(['B3', 'F4'], 'brass', 0, 0.9, 0.8);
      playToneVoice(['C4', 'E4', 'G4'], 'strings', 0.98, 1.0, 0.85);
      break;
    }
    case 'modulation-lift': {
      activateSource(sourceId, { label, emotion, color }, 2400);
      playToneVoice(['C4', 'E4', 'G4'], 'piano', 0, 0.4);
      playToneVoice(['F4', 'A4', 'C5'], 'piano', 0.45, 0.4);
      playToneVoice(['G4', 'B4', 'D5'], 'piano', 0.9, 0.42);
      playToneVoice(['Db4', 'F4', 'Ab4', 'Db5'], 'piano', 1.42, 0.95);
      playToneVoice(['Db3', 'Ab3', 'F4'], 'strings', 1.42, 0.95);
      playDrum('timpani', 1.42);
      break;
    }
  }
}

// Signature 2-second genre snippets for the Music DNA Tree chart
export type GenreDNAId = 'bach' | 'pop' | 'africa' | 'blues' | 'jazz' | 'rock' | 'debussy' | 'hisaishi' | 'guqin' | 'ambient';

export async function playGenreDNA(id: GenreDNAId, label: string, color: string) {
  const audioCtx = await ensureAudioUnlocked();
  if (!audioCtx) return;

  activateSource(`dna-${id}`, { label: `基因溯源 · ${label}`, emotion: 'DNA 试听', color }, 2200);

  switch (id) {
    case 'bach': {
      ['C4', 'E4', 'G4', 'C5', 'E5', 'G4', 'C5', 'E5'].forEach((n, i) => playToneVoice(n, 'piano', i * 0.14, 0.25));
      playBassNote('C2', 0, 1.1);
      break;
    }
    case 'pop': {
      playToneVoice(['C4', 'E4', 'G4'], 'piano', 0, 0.4);
      playToneVoice(['G3', 'B3', 'D4'], 'piano', 0.42, 0.4);
      playToneVoice(['A3', 'C4', 'E4'], 'piano', 0.84, 0.4);
      playToneVoice(['F3', 'A3', 'C4'], 'piano', 1.26, 0.6);
      playDrum('kick', 0); playDrum('snare', 0.42); playDrum('kick', 0.84); playDrum('snare', 1.26);
      break;
    }
    case 'africa': {
      [0, 0.25, 0.5, 0.75, 1.0, 1.25].forEach((t, i) => {
        if (i % 3 === 0) playDrum('kick', t);
        if (i % 2 === 1) playDrum('clap', t);
      });
      [0, 0.37, 0.75, 1.12].forEach((t) => playDrum('hihat', t));
      break;
    }
    case 'blues': {
      playInlinePreset('blues-lick', `基因溯源 · ${label}`, 'BLUES', color);
      break;
    }
    case 'jazz': {
      playToneVoice(['D4', 'F4', 'A4', 'C5', 'E5'], 'rhodes', 0, 0.55);
      playToneVoice(['G3', 'F4', 'A4', 'B4', 'E5'], 'rhodes', 0.65, 0.55);
      playToneVoice(['C4', 'E4', 'G4', 'B4', 'D5'], 'rhodes', 1.3, 0.8);
      [0, 0.38, 0.55, 0.93, 1.1, 1.48].forEach((t) => playDrum('hihat', t));
      break;
    }
    case 'rock': {
      playToneVoice(['E3', 'B3', 'E4'], 'brass', 0, 0.35, 0.9);
      playToneVoice(['G3', 'D4', 'G4'], 'brass', 0.4, 0.35, 0.9);
      playToneVoice(['A3', 'E4', 'A4'], 'brass', 0.8, 0.65, 0.95);
      playDrum('kick', 0); playDrum('snare', 0.4); playDrum('kick', 0.8); playDrum('clap', 0.8);
      break;
    }
    case 'debussy': {
      // Whole-tone dreamy cloud
      ['C4', 'D4', 'E4', 'Gb4', 'Ab4', 'Bb4'].forEach((n, i) => playToneVoice(n, 'rhodes', i * 0.18, 0.8, 0.7));
      break;
    }
    case 'hisaishi': {
      // Pentatonic bright nostalgia
      playToneVoice(['F4', 'A4', 'C5'], 'piano', 0, 0.45);
      playToneVoice('G5', 'piano', 0.25, 0.25);
      playToneVoice(['G4', 'B4', 'D5'], 'piano', 0.52, 0.45);
      playToneVoice('A5', 'piano', 0.78, 0.35);
      playToneVoice(['E4', 'G4', 'C5', 'E5'], 'strings', 1.12, 0.9);
      break;
    }
    case 'guqin': {
      playToneVoice('D4', 'guqin', 0, 0.7);
      playToneVoice('E4', 'guqin', 0.42, 0.7);
      playToneVoice('A4', 'guqin', 0.92, 1.1);
      break;
    }
    case 'ambient': {
      playToneVoice(['C4', 'G4', 'D5'], 'strings', 0, 1.6, 0.7);
      playToneVoice('E5', 'rhodes', 0.75, 1.2, 0.5);
      break;
    }
  }
}
