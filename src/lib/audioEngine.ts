import { atom } from 'nanostores';

export interface AudioState {
  unlocked: boolean;
  isPlaying: boolean;
  samplesLoadedCount: number;
  samplesTotal: number;
  activeSourceId: string | null;
  activeLabel: string;
  activeEmotion: string;
  activeColor: string;
  volume: number; // 0 - 100
}

export const audioState = atom<AudioState>({
  unlocked: false,
  isPlaying: false,
  samplesLoadedCount: 0,
  samplesTotal: 8,
  activeSourceId: null,
  activeLabel: '点页面上任意彩色贴纸、图表或琴键发声',
  activeEmotion: 'READY',
  activeColor: '#EB4946',
  volume: 85,
});

export type TimbreType = 'piano' | 'violin' | 'strings' | 'brass' | 'woodwind' | 'guqin' | 'rhodes';

type StopCallback = () => void;
const stopCallbacks = new Map<string, StopCallback>();
let oneShotTimeout: ReturnType<typeof setTimeout> | null = null;

// Core Web Audio graph
let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let reverbSend: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
const activeNodes = new Set<{ stop: () => void }>();

// Real acoustic sampled instruments loaded via smplr (Steinway Piano + MusyngKite Orchestra)
type SmplrInst = {
  start: (ev: { note: string | number; time?: number; duration?: number; velocity?: number }) => unknown;
  stop: () => void;
  ready: Promise<void>;
};

const realSamplers = new Map<string, SmplrInst>();
const samplerReady = new Map<string, boolean>();
let samplersBootStarted = false;

const SEMITONES: Record<string, number> = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3,
  E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8,
  Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11,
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

async function bootRealAcousticSamplers(audioCtx: AudioContext, dest: AudioNode) {
  if (samplersBootStarted) return;
  samplersBootStarted = true;

  try {
    const { SplendidGrandPiano, Soundfont, CacheStorage } = await import('smplr');
    let storage: any;
    try {
      storage = CacheStorage('sonora-zine-acoustic-v1');
    } catch {
      storage = undefined;
    }

    const markReady = (key: string) => {
      samplerReady.set(key, true);
      const count = Array.from(samplerReady.values()).filter(Boolean).length;
      audioState.set({ ...audioState.get(), samplesLoadedCount: count });
    };

    // 1. Real Steinway Concert Grand Piano (smart anchor notes for fast ~1s load + full keyboard coverage)
    const piano = SplendidGrandPiano(audioCtx, {
      destination: dest,
      storage,
      volume: 112,
      decayTime: 0.6,
      notesToLoad: {
        notes: ['C2', 'G2', 'C3', 'E3', 'G3', 'C4', 'E4', 'G4', 'B4', 'C5', 'E5', 'G5'],
        velocityRange: [76, 118],
        fallback: 'nearest',
      },
    });
    realSamplers.set('piano', piano);
    piano.ready.then(() => markReady('piano')).catch(() => {});

    // Helper for MusyngKite rich orchestral Soundfonts
    const orchestralSpecs: { key: string; instrument: string; volume: number; notes: string[] }[] = [
      {
        key: 'violin',
        instrument: 'violin',
        volume: 105,
        notes: ['G3', 'C4', 'E4', 'G4', 'C5', 'E5', 'G5'],
      },
      {
        key: 'strings',
        instrument: 'string_ensemble_1',
        volume: 98,
        notes: ['C3', 'G3', 'C4', 'E4', 'G4', 'C5'],
      },
      {
        key: 'brass',
        instrument: 'french_horn',
        volume: 108,
        notes: ['C3', 'Eb3', 'G3', 'C4', 'Eb4', 'G4'],
      },
      {
        key: 'woodwind',
        instrument: 'oboe',
        volume: 104,
        notes: ['C4', 'Eb4', 'G4', 'Bb4', 'C5'],
      },
      {
        key: 'guqin',
        instrument: 'koto',
        volume: 105,
        notes: ['C3', 'G3', 'C4', 'E4', 'G4', 'C5', 'E5'],
      },
      {
        key: 'timpani',
        instrument: 'timpani',
        volume: 116,
        notes: ['C2', 'G2', 'C3'],
      },
      {
        key: 'cello',
        instrument: 'cello',
        volume: 108,
        notes: ['C2', 'Eb2', 'G2', 'C3', 'G3'],
      },
    ];

    orchestralSpecs.forEach((spec) => {
      const sf = Soundfont(audioCtx, {
        kit: 'MusyngKite',
        instrument: spec.instrument,
        destination: dest,
        storage,
        volume: spec.volume,
        notesToLoad: {
          notes: spec.notes,
          fallback: 'nearest',
        },
      });
      realSamplers.set(spec.key, sf);
      sf.ready.then(() => markReady(spec.key)).catch(() => {});
    });
  } catch {
    // Graceful fallback to native Web Audio synth if offline
  }
}

export async function ensureAudioUnlocked(): Promise<AudioContext | null> {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 3.5;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.2;

    masterGain = ctx.createGain();
    masterGain.gain.value = (audioState.get().volume / 100) * 0.92;
    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    // Warm concert hall reverb bus
    const convolver = ctx.createConvolver();
    convolver.buffer = createImpulseResponse(ctx, 1.5, 2.6);
    reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.22;
    reverbSend.connect(convolver);
    convolver.connect(masterGain);

    noiseBuffer = createNoiseBuffer(ctx);

    // Start loading real Steinway Piano & Symphonic Orchestral samples immediately!
    bootRealAcousticSamplers(ctx, masterGain);
  }
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
  // iOS Safari hardware audio unlock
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

// Plays real studio acoustic sample if loaded, otherwise seamless warm synth fallback!
export function playToneVoice(
  notes: string | string[],
  timbre: TimbreType = 'piano',
  delaySec = 0,
  durationSec = 0.65,
  velocity = 0.8
) {
  if (!ctx || !masterGain || !reverbSend) return;
  const list = Array.isArray(notes) ? notes : [notes];
  const now = ctx.currentTime + Math.max(0.01, delaySec);

  // Use REAL sampled acoustic instrument for classical / acoustic timbres when ready!
  if (timbre !== 'rhodes' && samplerReady.get(timbre)) {
    const sampler = realSamplers.get(timbre);
    if (sampler) {
      const midiVel = Math.max(35, Math.min(124, Math.round(velocity * 112)));
      list.forEach((n) => {
        try {
          sampler.start({
            note: n,
            time: now,
            duration: Math.max(0.18, durationSec),
            velocity: midiVel,
          });
        } catch {
          // ignore single-note errors
        }
      });
      return;
    }
  }

  // Warm FM Rhodes (intentionally electric) OR instant fallback while samples download
  const perVoiceScale = 1 / Math.sqrt(Math.max(1, list.length));

  list.forEach((n) => {
    if (!ctx || !masterGain || !reverbSend) return;
    const freq = noteToFreq(n);
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';

    const oscs: OscillatorNode[] = [];
    let peak = 0.3 * velocity * perVoiceScale;
    let attack = 0.015;
    let release = 0.5;
    let sendWet = 0.25;

    if (timbre === 'rhodes') {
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
    } else if (timbre === 'violin' || timbre === 'strings') {
      [-6, 0, 6].forEach((cents) => {
        if (!ctx) return;
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq, now);
        o.detune.setValueAtTime(cents, now);
        o.connect(filter);
        oscs.push(o);
      });
      filter.frequency.setValueAtTime(1600, now);
      peak = 0.16 * velocity * perVoiceScale;
      attack = 0.12;
      release = 0.6;
      sendWet = 0.38;
    } else if (timbre === 'brass') {
      const o1 = ctx.createOscillator();
      o1.type = 'sawtooth';
      o1.frequency.setValueAtTime(freq, now);
      o1.connect(filter);
      oscs.push(o1);
      filter.frequency.setValueAtTime(1400, now);
      peak = 0.22 * velocity * perVoiceScale;
      attack = 0.03;
      release = 0.35;
    } else {
      const o1 = ctx.createOscillator();
      o1.type = 'triangle';
      o1.frequency.setValueAtTime(freq, now);
      o1.connect(filter);
      oscs.push(o1);
      filter.frequency.setValueAtTime(Math.min(3600, freq * 5), now);
      attack = 0.01;
      release = 0.55;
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
  const now = ctx.currentTime + Math.max(0.01, delaySec);

  // Use real Steinway piano low bass resonance when ready for classical acoustic warmth!
  if (samplerReady.get('piano')) {
    const piano = realSamplers.get('piano');
    if (piano) {
      try {
        piano.start({
          note,
          time: now,
          duration: Math.max(0.3, durationSec),
          velocity: Math.round(velocity * 95),
        });
        return;
      } catch {
        // fallback below
      }
    }
  }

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
  env.gain.linearRampToValueAtTime(0.3 * velocity, now + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.25);

  o1.connect(filter);
  o2.connect(filter);
  filter.connect(env);
  env.connect(masterGain);

  o1.start(now);
  o2.start(now);
  o1.stop(now + durationSec + 0.3);
  o2.stop(now + durationSec + 0.3);
}

export function playDrum(type: 'kick' | 'snare' | 'hihat' | 'clap' | 'timpani', delaySec = 0) {
  if (!ctx || !masterGain || !noiseBuffer) return;
  const now = ctx.currentTime + Math.max(0.008, delaySec);

  // Real orchestral Timpani sample!
  if (type === 'timpani' && samplerReady.get('timpani')) {
    const timp = realSamplers.get('timpani');
    if (timp) {
      try {
        timp.start({ note: 'C2', time: now, duration: 0.9, velocity: 112 });
        return;
      } catch {
        // fallback below
      }
    }
  }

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
  realSamplers.forEach((sampler) => {
    try { sampler.stop(); } catch { /* ignore */ }
  });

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
    masterGain.gain.setTargetAtTime((clamped / 100) * 0.92, ctx.currentTime, 0.02);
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
      activateSource(sourceId, { label, emotion, color }, 1900);
      playToneVoice('C4', 'piano', 0, 0.5);
      playToneVoice('E4', 'piano', 0.15, 0.5);
      playToneVoice('G4', 'piano', 0.3, 0.5);
      playToneVoice(['C4', 'E4', 'G4', 'C5'], 'piano', 0.5, 1.1);
      break;
    }
    case 'minor-triad': {
      activateSource(sourceId, { label, emotion, color }, 2000);
      playToneVoice('C4', 'piano', 0, 0.5);
      playToneVoice('Eb4', 'piano', 0.17, 0.5);
      playToneVoice('G4', 'piano', 0.34, 0.5);
      playToneVoice(['C4', 'Eb4', 'G4', 'C5'], 'strings', 0.55, 1.2);
      playToneVoice('Eb5', 'violin', 0.55, 1.2, 0.85);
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
      activateSource(sourceId, { label, emotion, color }, 2700);
      const notes: [string, number, number][] = [
        ['C4', 0, 0.16], ['D4', 0.13, 0.16], ['E4', 0.26, 0.28],
        ['G4', 0.5, 0.28], ['G4', 0.74, 0.28], ['A4', 0.98, 0.2],
        ['G4', 1.16, 0.28], ['E4', 1.4, 0.28], ['C4', 1.64, 0.28],
        ['D4', 1.88, 0.18], ['E4', 2.04, 0.24], ['E4', 2.26, 0.24], ['D4', 2.48, 0.45],
      ];
      notes.forEach(([n, t, d]) => playToneVoice(n, 'piano', t, d));
      playBassNote('C2', 0.26, 1.0);
      playBassNote('G2', 1.64, 1.0);
      break;
    }
    case 'beethoven-fate': {
      activateSource(sourceId, { label, emotion, color }, 2900);
      const hit = (notes: string[], low: string, t: number, d: number) => {
        playToneVoice(notes, 'piano', t, d, 0.98);
        playToneVoice(notes, 'strings', t, d, 0.72);
        playBassNote(low, t, d, 0.92);
      };
      hit(['G3', 'G4'], 'G2', 0, 0.16);
      hit(['G3', 'G4'], 'G2', 0.18, 0.16);
      hit(['G3', 'G4'], 'G2', 0.36, 0.16);
      hit(['Eb3', 'Eb4'], 'Eb2', 0.56, 0.85);
      playDrum('timpani', 0.56);
      hit(['F3', 'F4'], 'F2', 1.42, 0.16);
      hit(['F3', 'F4'], 'F2', 1.6, 0.16);
      hit(['F3', 'F4'], 'F2', 1.78, 0.16);
      hit(['D3', 'D4'], 'D2', 1.98, 0.9);
      playDrum('timpani', 1.98);
      break;
    }
    case 'pentatonic-run': {
      activateSource(sourceId, { label, emotion, color }, 2300);
      ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4'].forEach((n, i) => {
        playToneVoice(n, 'guqin', i * 0.19, i === 8 ? 1.0 : 0.45);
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
      activateSource(sourceId, { label, emotion, color }, 2200);
      playToneVoice(['B3', 'F4'], 'piano', 0, 0.9, 0.92);
      playToneVoice(['B3', 'F4'], 'strings', 0, 0.9, 0.75);
      playToneVoice(['C4', 'E4', 'G4'], 'piano', 0.98, 1.15, 0.9);
      playToneVoice(['C4', 'E4', 'G4'], 'strings', 0.98, 1.15, 0.82);
      playToneVoice('E5', 'violin', 0.98, 1.15, 0.85);
      break;
    }
    case 'modulation-lift': {
      activateSource(sourceId, { label, emotion, color }, 2500);
      playToneVoice(['C4', 'E4', 'G4'], 'piano', 0, 0.45);
      playToneVoice(['F4', 'A4', 'C5'], 'piano', 0.45, 0.45);
      playToneVoice(['G4', 'B4', 'D5'], 'piano', 0.9, 0.45);
      playToneVoice(['Db4', 'F4', 'Ab4', 'Db5'], 'piano', 1.42, 1.0);
      playToneVoice(['Db3', 'Ab3', 'F4'], 'strings', 1.42, 1.0);
      playToneVoice('F5', 'violin', 1.42, 1.0, 0.85);
      playDrum('timpani', 1.42);
      break;
    }
  }
}

export type GenreDNAId = 'bach' | 'pop' | 'africa' | 'blues' | 'jazz' | 'rock' | 'debussy' | 'hisaishi' | 'guqin' | 'ambient';

export async function playGenreDNA(id: GenreDNAId, label: string, color: string) {
  const audioCtx = await ensureAudioUnlocked();
  if (!audioCtx) return;

  activateSource(`dna-${id}`, { label: `基因溯源 · ${label}`, emotion: 'DNA 试听', color }, 2300);

  switch (id) {
    case 'bach': {
      ['C4', 'E4', 'G4', 'C5', 'E5', 'G4', 'C5', 'E5'].forEach((n, i) => playToneVoice(n, 'piano', i * 0.14, 0.35));
      playBassNote('C2', 0, 1.2);
      break;
    }
    case 'pop': {
      playToneVoice(['C4', 'E4', 'G4'], 'piano', 0, 0.45);
      playToneVoice(['G3', 'B3', 'D4'], 'piano', 0.42, 0.45);
      playToneVoice(['A3', 'C4', 'E4'], 'piano', 0.84, 0.45);
      playToneVoice(['F3', 'A3', 'C4'], 'piano', 1.26, 0.65);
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
      ['C4', 'D4', 'E4', 'Gb4', 'Ab4', 'Bb4'].forEach((n, i) => playToneVoice(n, 'piano', i * 0.18, 0.95, 0.72));
      break;
    }
    case 'hisaishi': {
      playToneVoice(['F4', 'A4', 'C5'], 'piano', 0, 0.5);
      playToneVoice('G5', 'piano', 0.25, 0.35);
      playToneVoice(['G4', 'B4', 'D5'], 'piano', 0.52, 0.5);
      playToneVoice('A5', 'violin', 0.78, 0.55, 0.85);
      playToneVoice(['E4', 'G4', 'C5', 'E5'], 'strings', 1.12, 1.0);
      break;
    }
    case 'guqin': {
      playToneVoice('D4', 'guqin', 0, 0.8);
      playToneVoice('E4', 'guqin', 0.42, 0.8);
      playToneVoice('A4', 'guqin', 0.92, 1.2);
      break;
    }
    case 'ambient': {
      playToneVoice(['C4', 'G4', 'D5'], 'strings', 0, 1.6, 0.75);
      playToneVoice('E5', 'piano', 0.75, 1.2, 0.6);
      break;
    }
  }
}
