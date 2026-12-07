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

export type TimbreType =
  | 'piano'
  | 'violin'
  | 'viola'
  | 'cello'
  | 'contrabass'
  | 'harp'
  | 'piccolo'
  | 'flute'
  | 'clarinet'
  | 'oboe'
  | 'woodwind'
  | 'bassoon'
  | 'trumpet'
  | 'french_horn'
  | 'brass'
  | 'trombone'
  | 'tuba'
  | 'harpsichord'
  | 'organ'
  | 'celesta'
  | 'guqin'
  | 'timpani'
  | 'marimba'
  | 'vibraphone'
  | 'tubular_bells'
  | 'djembe'
  | 'acoustic_guitar'
  | 'clean_guitar'
  | 'distortion_guitar'
  | 'electric_bass'
  | 'rock_drums'
  | 'strings'
  | 'rhodes'
  | 'alto_sax'
  | 'tenor_sax'
  | 'acoustic_bass'
  | 'muted_trumpet';

type StopCallback = () => void;
const stopCallbacks = new Map<string, StopCallback>();
let oneShotTimeout: ReturnType<typeof setTimeout> | null = null;

// Core Web Audio graph
let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let reverbSend: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
const activeNodes = new Set<{ stop: () => void }>();

// Real sampled instruments loaded via smplr (Steinway Piano + MusyngKite Soundfonts)
type SmplrInst = {
  start: (ev: { note: string | number; time?: number; duration?: number; velocity?: number }) => unknown;
  stop: () => void;
  ready: Promise<void>;
};

const realSamplers = new Map<string, SmplrInst>();
const samplerReady = new Map<string, boolean>();
const samplerPromises = new Map<string, Promise<void>>();
let smplrModuleCache: typeof import('smplr') | null = null;
let smplrStorage: any = undefined;
let coreBootStarted = false;

// Lightweight 3-4 anchor notes per instrument on FluidR3_GM (~45-90KB per instrument -> <0.6s load!)
const SOUNDFONT_MAP: Record<string, { instrument: string; volume: number; notes: string[] }> = {
  violin: { instrument: 'violin', volume: 108, notes: ['G3', 'E4', 'C5', 'G5'] },
  viola: { instrument: 'viola', volume: 110, notes: ['C3', 'C4', 'G4'] },
  cello: { instrument: 'cello', volume: 112, notes: ['C2', 'C3', 'G3'] },
  contrabass: { instrument: 'contrabass', volume: 118, notes: ['E1', 'C2', 'G2'] },
  strings: { instrument: 'string_ensemble_1', volume: 98, notes: ['C3', 'C4', 'G4'] },
  harp: { instrument: 'orchestral_harp', volume: 110, notes: ['C3', 'C4', 'G4', 'C5'] },

  piccolo: { instrument: 'piccolo', volume: 96, notes: ['C5', 'G5', 'C6'] },
  flute: { instrument: 'flute', volume: 108, notes: ['C4', 'G4', 'C5'] },
  clarinet: { instrument: 'clarinet', volume: 106, notes: ['G3', 'E4', 'C5'] },
  oboe: { instrument: 'oboe', volume: 106, notes: ['C4', 'G4', 'C5'] },
  bassoon: { instrument: 'bassoon', volume: 114, notes: ['C2', 'C3', 'G3'] },

  trumpet: { instrument: 'trumpet', volume: 106, notes: ['C4', 'G4', 'C5'] },
  french_horn: { instrument: 'french_horn', volume: 110, notes: ['C3', 'G3', 'C4'] },
  trombone: { instrument: 'trombone', volume: 110, notes: ['G2', 'E3', 'C4'] },
  tuba: { instrument: 'tuba', volume: 118, notes: ['C1', 'C2', 'G2'] },

  harpsichord: { instrument: 'harpsichord', volume: 106, notes: ['C3', 'C4', 'G4'] },
  organ: { instrument: 'church_organ', volume: 104, notes: ['C2', 'C3', 'C4'] },
  celesta: { instrument: 'celesta', volume: 112, notes: ['C4', 'C5', 'G5'] },
  guqin: { instrument: 'koto', volume: 108, notes: ['C3', 'C4', 'G4', 'C5'] },

  timpani: { instrument: 'timpani', volume: 118, notes: ['C2', 'G2'] },
  taiko_drum: { instrument: 'taiko_drum', volume: 120, notes: ['C2', 'G2', 'C3', 'G3'] },
  marimba: { instrument: 'marimba', volume: 114, notes: ['C3', 'C4', 'G4'] },
  vibraphone: { instrument: 'vibraphone', volume: 108, notes: ['C4', 'G4', 'C5'] },
  tubular_bells: { instrument: 'tubular_bells', volume: 110, notes: ['C4', 'G4', 'C5'] },

  acoustic_guitar: { instrument: 'acoustic_guitar_steel', volume: 110, notes: ['A2', 'G3', 'E4'] },
  clean_guitar: { instrument: 'electric_guitar_clean', volume: 108, notes: ['A2', 'G3', 'E4'] },
  distortion_guitar: { instrument: 'distortion_guitar', volume: 102, notes: ['E2', 'E3', 'C4'] },
  electric_bass: { instrument: 'electric_bass_finger', volume: 118, notes: ['E1', 'C2', 'A2'] },

  alto_sax: { instrument: 'alto_sax', volume: 108, notes: ['D3', 'C4', 'G4', 'D5'] },
  tenor_sax: { instrument: 'tenor_sax', volume: 110, notes: ['C3', 'G3', 'E4', 'B4'] },
  acoustic_bass: { instrument: 'acoustic_bass', volume: 120, notes: ['E1', 'C2', 'G2', 'D3'] },
  muted_trumpet: { instrument: 'muted_trumpet', volume: 106, notes: ['G3', 'E4', 'C5'] },
};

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

function normalizeTimbreKey(t: TimbreType): string {
  if (t === 'woodwind') return 'oboe';
  if (t === 'brass') return 'french_horn';
  return t;
}

async function getSmplrModule() {
  if (!smplrModuleCache) {
    smplrModuleCache = await import('smplr');
    try {
      smplrStorage = smplrModuleCache.CacheStorage('sonora-zine-acoustic-v1');
    } catch {
      smplrStorage = undefined;
    }
  }
  return smplrModuleCache;
}

export async function ensureInstrumentLoaded(timbre: TimbreType): Promise<boolean> {
  const key = normalizeTimbreKey(timbre);
  if (key === 'rhodes' || key === 'rock_drums') return true;
  if (key === 'djembe') {
    return ensureInstrumentLoaded('taiko_drum' as TimbreType);
  }
  if (samplerReady.get(key)) return true;

  const audioCtx = await ensureAudioUnlocked();
  if (!audioCtx || !masterGain) return false;

  if (samplerPromises.has(key)) {
    await samplerPromises.get(key);
    return !!samplerReady.get(key);
  }

  const p = (async () => {
    try {
      const mod = await getSmplrModule();
      if (!masterGain) return;

      if (key === 'piano') {
        const piano = mod.SplendidGrandPiano(audioCtx, {
          destination: masterGain,
          storage: smplrStorage,
          volume: 112,
          decayTime: 0.6,
          notesToLoad: {
            notes: ['C2', 'C3', 'C4', 'G4', 'C5', 'G5'],
            velocityRange: [84, 114],
            fallback: 'nearest',
          },
        });
        realSamplers.set('piano', piano);
        await piano.ready;
      } else {
        const spec = SOUNDFONT_MAP[key];
        if (!spec) return;
        const sf = mod.Soundfont(audioCtx, {
          kit: 'FluidR3_GM',
          instrument: spec.instrument,
          destination: masterGain,
          storage: smplrStorage,
          volume: spec.volume,
          notesToLoad: { notes: spec.notes, fallback: 'nearest' },
        });
        realSamplers.set(key, sf);
        await sf.ready;
      }

      samplerReady.set(key, true);
      const loaded = Array.from(samplerReady.values()).filter(Boolean).length;
      const cur = audioState.get();
      audioState.set({
        ...cur,
        samplesLoadedCount: loaded,
        samplesTotal: Math.max(cur.samplesTotal, loaded),
      });
    } catch {
      // fallback gracefully
    }
  })();

  samplerPromises.set(key, p);
  await p;
  return !!samplerReady.get(key);
}

// Always wait for the real acoustic sample (generous 12s cap, never prematurely drop to electronic synth!)
export async function ensureInstrumentFast(timbre: TimbreType, maxWaitMs = 12000): Promise<boolean> {
  const key = normalizeTimbreKey(timbre);
  if (key === 'rhodes' || key === 'rock_drums' || samplerReady.get(key)) return true;
  return Promise.race([
    ensureInstrumentLoaded(timbre),
    new Promise<boolean>((resolve) => window.setTimeout(() => resolve(false), maxWaitMs)),
  ]);
}

export async function preloadInstruments(timbres: TimbreType[], maxWaitMs = 12000) {
  await ensureAudioUnlocked();
  await Promise.race([
    Promise.allSettled(timbres.map((t) => ensureInstrumentLoaded(t))),
    new Promise<void>((resolve) => window.setTimeout(resolve, maxWaitMs)),
  ]);
}

function bootCoreSamplers() {
  if (coreBootStarted) return;
  coreBootStarted = true;
  // Do NOT flood 8 instruments at once! Only warm up piano quietly after 1.5s if idle,
  // so whatever instrument the user actually clicked gets 100% of network bandwidth first.
  window.setTimeout(() => {
    void ensureInstrumentLoaded('piano');
  }, 1500);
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

    const convolver = ctx.createConvolver();
    convolver.buffer = createImpulseResponse(ctx, 1.5, 2.6);
    reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.22;
    reverbSend.connect(convolver);
    convolver.connect(masterGain);

    noiseBuffer = createNoiseBuffer(ctx);
    bootCoreSamplers();
  }
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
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

// Authentic acoustic skin hand-drum voice using real sampled Taiko/Skin drum + crisp hand slap
export function playDjembeHit(stroke: 'bass' | 'tone' | 'slap', delaySec = 0) {
  if (!ctx || !masterGain || !noiseBuffer) return;
  const now = ctx.currentTime + Math.max(0.008, delaySec);

  const skin = realSamplers.get('taiko_drum');
  if (skin && samplerReady.get('taiko_drum')) {
    const note = stroke === 'bass' ? 'C2' : stroke === 'tone' ? 'G3' : 'D4';
    const vel = stroke === 'bass' ? 118 : stroke === 'tone' ? 105 : 96;
    try {
      skin.start({ note, time: now, duration: stroke === 'bass' ? 0.55 : 0.28, velocity: vel });
    } catch {
      // ignore
    }
    if (stroke === 'slap') {
      // Add subtle palm-on-skin transient
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(2200, now);
      f.Q.value = 1.4;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.22, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      src.connect(f);
      f.connect(ng);
      ng.connect(masterGain);
      src.start(now);
      src.stop(now + 0.08);
    }
    return;
  }
  void ensureInstrumentLoaded('djembe');
}

// Plays real studio acoustic sample if loaded, triggers lazy load if not yet loaded, with seamless fallback!
export function playToneVoice(
  notes: string | string[],
  timbre: TimbreType = 'piano',
  delaySec = 0,
  durationSec = 0.65,
  velocity = 0.8
) {
  if (!ctx || !masterGain || !reverbSend) return;
  const key = normalizeTimbreKey(timbre);

  // Special percussion voices mapped through playToneVoice for unified relay/jukebox calls
  if (key === 'djembe') {
    const first = Array.isArray(notes) ? notes[0] : notes;
    const freq = noteToFreq(first);
    playDjembeHit(freq < 280 ? 'bass' : freq < 400 ? 'tone' : 'slap', delaySec);
    return;
  }
  if (key === 'rock_drums') {
    const first = Array.isArray(notes) ? notes[0] : notes;
    const freq = noteToFreq(first);
    if (freq < 270) {
      playDrum('kick', delaySec);
      playDrum('hihat', delaySec);
    } else if (freq < 380) {
      playDrum('snare', delaySec);
      playDrum('hihat', delaySec);
    } else {
      playDrum('clap', delaySec);
      playDrum('hihat', delaySec);
    }
    return;
  }

  const list = Array.isArray(notes) ? notes : [notes];
  const now = ctx.currentTime + Math.max(0.01, delaySec);

  if (key !== 'rhodes') {
    if (samplerReady.get(key)) {
      const sampler = realSamplers.get(key);
      if (sampler) {
        const midiVel = Math.max(35, Math.min(124, Math.round(velocity * 114)));
        list.forEach((n) => {
          try {
            sampler.start({
              note: n,
              time: now,
              duration: Math.max(0.22, durationSec),
              velocity: midiVel,
            });
          } catch {
            // ignore
          }
        });
        return;
      }
    } else {
      // NEVER fall back to electronic sawtooth/triangle for real acoustic instruments!
      // Load the real sample on-demand and play it cleanly once ready.
      void ensureInstrumentLoaded(timbre).then((ok) => {
        if (!ok || !ctx) return;
        const sampler = realSamplers.get(key);
        if (!sampler) return;
        const tNow = ctx.currentTime + 0.015;
        const midiVel = Math.max(35, Math.min(124, Math.round(velocity * 114)));
        list.forEach((n) => {
          try {
            sampler.start({ note: n, time: tNow, duration: Math.max(0.22, durationSec), velocity: midiVel });
          } catch {
            // ignore
          }
        });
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
    let peak = 0.28 * velocity * perVoiceScale;
    let attack = 0.015;
    let release = 0.5;
    let sendWet = 0.24;

    if (key === 'rhodes') {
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
    } else {
      const o1 = ctx.createOscillator();
      o1.type = key === 'distortion_guitar' || key === 'brass' || key === 'trumpet' ? 'sawtooth' : 'triangle';
      o1.frequency.setValueAtTime(freq, now);
      o1.connect(filter);
      oscs.push(o1);
      filter.frequency.setValueAtTime(Math.min(3400, freq * 4.5), now);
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

  if (type === 'timpani' && samplerReady.get('timpani')) {
    const timp = realSamplers.get('timpani');
    if (timp) {
      try {
        timp.start({ note: 'C2', time: now, duration: 0.9, velocity: 112 });
        return;
      } catch {
        // fallback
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

// Concert Hall Opening Ritual for Issue #02: Oboe A440 -> Symphonic Strings Tuning!
export async function playConcertTuning() {
  const audioCtx = await ensureAudioUnlocked();
  if (!audioCtx) return;
  await preloadInstruments(['oboe', 'strings', 'violin'], 1200);
  activateSource('concert-tuning', { label: '音乐厅开场仪式 · 双簧管吹响标准音 A440 → 弦乐齐声调音', emotion: 'A440 调音', color: '#8F262E' }, 3100);
  playToneVoice('A4', 'oboe', 0, 1.4, 0.9);
  playToneVoice(['A3', 'E4', 'A4'], 'strings', 0.85, 1.8, 0.78);
  playToneVoice('A4', 'violin', 1.15, 1.5, 0.75);
}

export interface AcousticPhraseNote {
  note: string | string[];
  time: number; // offset in seconds from phrase start (>= 0)
  duration: number; // base duration in seconds
  velocity?: number; // 0.0 - 1.0 (default 0.84)
  timbre?: TimbreType; // optional per-note timbre override for multi-instrument phrases
}

export interface AcousticPhraseMeta {
  sourceId?: string;
  label: string;
  emotion: string;
  color: string;
  legatoFactor?: number; // default 1.15 for natural acoustic legato overlap
}

/**
 * Plays a humanized phrase strictly using real sampled acoustic instruments (FluidR3_GM / Steinway).
 * Awaits ensureInstrumentFast(timbre, 12000) and NEVER falls back to electronic synth oscillators.
 */
export async function playAcousticPhrase(
  timbre: TimbreType,
  notesWithTiming: AcousticPhraseNote[],
  meta: AcousticPhraseMeta
): Promise<boolean> {
  const audioCtx = await ensureAudioUnlocked();
  if (!audioCtx || !notesWithTiming.length) return false;

  const sanitizeTimbre = (t: TimbreType): TimbreType => (t === 'rhodes' ? 'piano' : t);
  const baseTimbre = sanitizeTimbre(timbre);

  const uniqueTimbres = Array.from(
    new Set<TimbreType>([
      baseTimbre,
      ...notesWithTiming.map((n) => sanitizeTimbre(n.timbre ?? baseTimbre)),
    ])
  );

  const loadedFlags = await Promise.all(uniqueTimbres.map((t) => ensureInstrumentFast(t, 12000)));
  if (!loadedFlags.some(Boolean)) return false;

  const legato = meta.legatoFactor ?? 1.15;
  const maxEndSec = notesWithTiming.reduce(
    (acc, n) => Math.max(acc, Math.max(0, n.time) + Math.max(0.15, n.duration) * legato),
    0.6
  );

  const sourceId = meta.sourceId ?? `acoustic-phrase-${baseTimbre}`;
  activateSource(
    sourceId,
    { label: meta.label, emotion: meta.emotion, color: meta.color },
    Math.ceil((maxEndSec + 0.55) * 1000)
  );

  const baseNow = audioCtx.currentTime + 0.02;

  notesWithTiming.forEach((item) => {
    const tType = sanitizeTimbre(item.timbre ?? baseTimbre);
    const key = normalizeTimbreKey(tType);
    if (!samplerReady.get(key)) return;
    const sampler = realSamplers.get(key);
    if (!sampler) return;

    const noteList = Array.isArray(item.note) ? item.note : [item.note];
    const baseVel = item.velocity ?? 0.84;
    const humanizedVel = Math.max(
      40,
      Math.min(124, Math.round(baseVel * (0.94 + Math.random() * 0.12) * 114))
    );
    const microTiming = item.time > 0 ? (Math.random() - 0.5) * 0.014 : 0;
    const startTime = Math.max(audioCtx.currentTime + 0.008, baseNow + Math.max(0, item.time) + microTiming);
    const dur = Math.max(0.22, item.duration * legato);

    noteList.forEach((n) => {
      try {
        sampler.start({ note: n, time: startTime, duration: dur, velocity: humanizedVel });
      } catch {
        // ignore individual note scheduling errors
      }
    });
  });

  return true;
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
    activeLabel: '已静音 · 点击任意图表或乐器重新发声',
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

// Inline one-shot audio presets (Issue 01)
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
        if (i % 3 === 0) playDjembeHit('bass', t);
        else if (i % 2 === 1) playDjembeHit('slap', t);
        else playDjembeHit('tone', t);
      });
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
      playToneVoice(['E3', 'B3', 'E4'], 'distortion_guitar', 0, 0.35, 0.9);
      playToneVoice(['G3', 'D4', 'G4'], 'distortion_guitar', 0.4, 0.35, 0.9);
      playToneVoice(['A3', 'E4', 'A4'], 'distortion_guitar', 0.8, 0.65, 0.95);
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
