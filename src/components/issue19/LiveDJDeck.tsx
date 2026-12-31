import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Disc3,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  activateSource,
  audioState,
  markSourceStopped,
  registerStopHandler,
} from '../../lib/audioEngine';
import { createVisibilityAwareRaf, setupHiDPICanvas } from '../../lib/perfKit';

const SOURCE_ID = 'issue19-live-dj-deck';

interface DeckParams {
  playing: boolean;
  bpm: number;
  low: number; // -12 to +6 dB
  mid: number;
  high: number;
  killLow: boolean;
  killMid: boolean;
  killHigh: boolean;
  volume: number; // 0 to 1
}

const DEFAULT_DECK_A: DeckParams = {
  playing: false,
  bpm: 124,
  low: 0,
  mid: 0,
  high: 0,
  killLow: false,
  killMid: false,
  killHigh: false,
  volume: 0.9,
};

const DEFAULT_DECK_B: DeckParams = {
  playing: false,
  bpm: 128,
  low: 0,
  mid: 0,
  high: 0,
  killLow: false,
  killMid: false,
  killHigh: false,
  volume: 0.85,
};

// Acid House / Detroit Techno note frequencies (Hz)
const HOUSE_CHORDS: number[][] = [
  [220, 261.63, 329.63, 392.0, 493.88], // Am9
  [220, 261.63, 329.63, 392.0, 493.88],
  [174.61, 220, 261.63, 329.63, 392.0], // Fmaj9
  [196.0, 246.94, 293.66, 349.23, 440.0], // G9
];
const HOUSE_BASS = [55, 0, 55, 65.41, 0, 55, 73.42, 0, 43.65, 0, 43.65, 49.0, 0, 55, 65.41, 0];
const ACID_NOTES = [82.41, 82.41, 164.81, 82.41, 98.0, 82.41, 123.47, 110.0, 82.41, 164.81, 82.41, 146.83, 98.0, 82.41, 110.0, 196.0];
const ACID_ACCENT = [true, false, true, false, false, true, false, false, true, false, false, true, false, false, true, false];

function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * 0.4);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buf;
}

interface DjAudioGraph {
  ctx: AudioContext;
  noise: AudioBuffer;
  masterGain: GainNode;
  masterFilter: BiquadFilterNode;
  delayNode: DelayNode;
  delayFeedback: GainNode;
  delayWet: GainNode;
  analyser: AnalyserNode;
  deckA: {
    input: GainNode;
    low: BiquadFilterNode;
    mid: BiquadFilterNode;
    high: BiquadFilterNode;
    fader: GainNode;
  };
  deckB: {
    input: GainNode;
    low: BiquadFilterNode;
    mid: BiquadFilterNode;
    high: BiquadFilterNode;
    fader: GainNode;
  };
}

export default function LiveDJDeck() {
  const [deckA, setDeckA] = useState<DeckParams>(DEFAULT_DECK_A);
  const [deckB, setDeckB] = useState<DeckParams>(DEFAULT_DECK_B);
  const [crossfader, setCrossfader] = useState(0); // -1 (A) to +1 (B)
  const [filterPos, setFilterPos] = useState(0); // -1 (LPF) to 0 (neutral) to +1 (HPF)
  const [echoSend, setEchoSend] = useState(28); // 0 - 100
  const [fxStutter, setFxStutter] = useState(false);
  const [fxDrop, setFxDrop] = useState(false);
  const [fxResonance, setFxResonance] = useState(false);
  const [synced, setSynced] = useState(false);
  const [stepA, setStepA] = useState(0);
  const [stepB, setStepB] = useState(0);

  const graphRef = useRef<DjAudioGraph | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const platterARef = useRef<HTMLDivElement | null>(null);
  const platterBRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const angleARef = useRef(0);
  const angleBRef = useRef(0);

  // Refs synced for scheduler callbacks (no stale closures)
  const stateRef = useRef({
    deckA,
    deckB,
    crossfader,
    filterPos,
    echoSend,
    fxStutter,
    fxDrop,
    fxResonance,
  });
  stateRef.current = {
    deckA,
    deckB,
    crossfader,
    filterPos,
    echoSend,
    fxStutter,
    fxDrop,
    fxResonance,
  };

  const timerARef = useRef<number | null>(null);
  const timerBRef = useRef<number | null>(null);
  const stepARef = useRef(0);
  const stepBRef = useRef(0);

  const anyPlaying = deckA.playing || deckB.playing;

  const ensureGraph = useCallback((): DjAudioGraph | null => {
    if (typeof window === 'undefined') return null;
    if (graphRef.current) {
      if (graphRef.current.ctx.state === 'suspended') {
        void graphRef.current.ctx.resume();
      }
      return graphRef.current;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const noise = createNoiseBuffer(ctx);

    const makeDeckChain = () => {
      const input = ctx.createGain();
      const low = ctx.createBiquadFilter();
      low.type = 'lowshelf';
      low.frequency.value = 180;
      const mid = ctx.createBiquadFilter();
      mid.type = 'peaking';
      mid.frequency.value = 1100;
      mid.Q.value = 0.9;
      const high = ctx.createBiquadFilter();
      high.type = 'highshelf';
      high.frequency.value = 4800;
      const fader = ctx.createGain();

      input.connect(low);
      low.connect(mid);
      mid.connect(high);
      high.connect(fader);
      return { input, low, mid, high, fader };
    };

    const masterFilter = ctx.createBiquadFilter();
    masterFilter.type = 'allpass';
    masterFilter.frequency.value = 20000;
    masterFilter.Q.value = 1.2;

    const delayNode = ctx.createDelay(1.0);
    delayNode.delayTime.value = 0.36;
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.38;
    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.16;

    const masterGain = ctx.createGain();
    masterGain.gain.value = (audioState.get().volume / 100) * 0.65;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.78;

    const dA = makeDeckChain();
    const dB = makeDeckChain();

    dA.fader.connect(masterFilter);
    dB.fader.connect(masterFilter);

    masterFilter.connect(masterGain);
    masterFilter.connect(delayNode);
    delayNode.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayNode.connect(delayWet);
    delayWet.connect(masterGain);

    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    const graph: DjAudioGraph = {
      ctx,
      noise,
      masterGain,
      masterFilter,
      delayNode,
      delayFeedback,
      delayWet,
      analyser,
      deckA: dA,
      deckB: dB,
    };
    graphRef.current = graph;
    return graph;
  }, []);

  // Sync live parameters to Web Audio nodes smoothly (no clicks!)
  useEffect(() => {
    const g = graphRef.current;
    if (!g) return;
    const now = g.ctx.currentTime;

    const applyDeckEq = (
      chain: DjAudioGraph['deckA'],
      p: DeckParams,
      xfadeGain: number,
    ) => {
      chain.low.gain.setTargetAtTime(p.killLow || fxDrop ? -36 : p.low, now, 0.025);
      chain.mid.gain.setTargetAtTime(p.killMid ? -30 : p.mid, now, 0.025);
      chain.high.gain.setTargetAtTime(p.killHigh ? -32 : p.high, now, 0.025);
      chain.fader.gain.setTargetAtTime(p.volume * xfadeGain, now, 0.02);
    };

    // Equal-power crossfader curve (-1..+1 -> 0..pi/2)
    const norm = (crossfader + 1) * 0.5;
    const gainA = Math.cos(norm * Math.PI * 0.5);
    const gainB = Math.sin(norm * Math.PI * 0.5);

    applyDeckEq(g.deckA, deckA, gainA);
    applyDeckEq(g.deckB, deckB, gainB);

    // Master DJ Bipolar Filter (LPF left, neutral center, HPF right)
    if (Math.abs(filterPos) < 0.05) {
      g.masterFilter.type = 'allpass';
      g.masterFilter.frequency.setTargetAtTime(1000, now, 0.03);
      g.masterFilter.Q.setTargetAtTime(0.7, now, 0.03);
    } else if (filterPos < 0) {
      g.masterFilter.type = 'lowpass';
      const amt = -filterPos; // 0..1
      const hz = 16000 * Math.pow(180 / 16000, amt);
      g.masterFilter.frequency.setTargetAtTime(hz, now, 0.03);
      g.masterFilter.Q.setTargetAtTime(fxResonance ? 8.5 : 2.6, now, 0.03);
    } else {
      g.masterFilter.type = 'highpass';
      const amt = filterPos;
      const hz = 40 * Math.pow(4200 / 40, amt);
      g.masterFilter.frequency.setTargetAtTime(hz, now, 0.03);
      g.masterFilter.Q.setTargetAtTime(fxResonance ? 7.5 : 2.2, now, 0.03);
    }

    // Echo send synced to Deck A BPM dotted eighth
    const delaySec = Math.min(0.85, (60 / Math.max(80, deckA.bpm)) * 0.75);
    g.delayNode.delayTime.setTargetAtTime(delaySec, now, 0.05);
    g.delayWet.gain.setTargetAtTime((echoSend / 100) * 0.45, now, 0.03);
    g.delayFeedback.gain.setTargetAtTime(0.22 + (echoSend / 100) * 0.36, now, 0.03);
  }, [deckA, deckB, crossfader, filterPos, echoSend, fxDrop, fxResonance]);

  // Listen to global FloatingAudioHUD volume & stop events
  useEffect(() => {
    const unregister = registerStopHandler(SOURCE_ID, () => {
      setDeckA((p) => ({ ...p, playing: false }));
      setDeckB((p) => ({ ...p, playing: false }));
    });
    const unsubVol = audioState.subscribe((st) => {
      if (graphRef.current) {
        graphRef.current.masterGain.gain.setTargetAtTime(
          (st.volume / 100) * 0.65,
          graphRef.current.ctx.currentTime,
          0.025,
        );
      }
    });
    return () => {
      unregister();
      unsubVol();
      if (timerARef.current) window.clearTimeout(timerARef.current);
      if (timerBRef.current) window.clearTimeout(timerBRef.current);
      if (graphRef.current) {
        void graphRef.current.ctx.close();
        graphRef.current = null;
      }
    };
  }, []);

  // Trigger single step of Deck A (Chicago House 124 BPM)
  const triggerHouseStep = useCallback((step: number) => {
    const g = graphRef.current;
    if (!g) return;
    const now = g.ctx.currentTime + 0.01;
    const dest = g.deckA.input;
    const stutter = stateRef.current.fxStutter;

    // 4-on-the-floor kick (or stutter double)
    if (step % 4 === 0 || (stutter && step % 2 === 0)) {
      const osc = g.ctx.createOscillator();
      const env = g.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.08);
      env.gain.setValueAtTime(0.75, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(env);
      env.connect(dest);
      osc.start(now);
      osc.stop(now + 0.26);
    }

    // Crisp offbeat open hi-hat
    if (step % 4 === 2 || (stutter && step % 2 === 1)) {
      const src = g.ctx.createBufferSource();
      src.buffer = g.noise;
      const hp = g.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 6800;
      const env = g.ctx.createGain();
      env.gain.setValueAtTime(step % 4 === 2 ? 0.24 : 0.12, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + (stutter ? 0.05 : 0.11));
      src.connect(hp);
      hp.connect(env);
      env.connect(dest);
      src.start(now);
      src.stop(now + 0.14);
    }

    // Clap on beats 2 & 4
    if (step === 4 || step === 12) {
      const src = g.ctx.createBufferSource();
      src.buffer = g.noise;
      const bp = g.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1450;
      bp.Q.value = 1.6;
      const env = g.ctx.createGain();
      env.gain.setValueAtTime(0.32, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      src.connect(bp);
      bp.connect(env);
      env.connect(dest);
      src.start(now);
      src.stop(now + 0.15);
    }

    // Deep House Bassline
    const bassFreq = HOUSE_BASS[step];
    if (bassFreq > 0) {
      const osc = g.ctx.createOscillator();
      const lp = g.ctx.createBiquadFilter();
      const env = g.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = bassFreq * 2;
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(380, now);
      lp.frequency.exponentialRampToValueAtTime(140, now + 0.16);
      env.gain.setValueAtTime(0.28, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(lp);
      lp.connect(env);
      env.connect(dest);
      osc.start(now);
      osc.stop(now + 0.21);
    }

    // Warm Rhodes-like Chord Stab on steps 0, 6, 10
    if (step === 0 || step === 6 || step === 10) {
      const bar = Math.floor(stepARef.current / 16) % HOUSE_CHORDS.length;
      const chord = HOUSE_CHORDS[bar];
      chord.slice(0, 4).forEach((hz) => {
        const osc = g.ctx.createOscillator();
        const lp = g.ctx.createBiquadFilter();
        const env = g.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = hz;
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1400, now);
        lp.frequency.exponentialRampToValueAtTime(420, now + 0.28);
        env.gain.setValueAtTime(0.075, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.connect(lp);
        lp.connect(env);
        env.connect(dest);
        osc.start(now);
        osc.stop(now + 0.34);
      });
    }
  }, []);

  // Trigger single step of Deck B (Detroit Acid Techno 128 BPM)
  const triggerTechnoStep = useCallback((step: number) => {
    const g = graphRef.current;
    if (!g) return;
    const now = g.ctx.currentTime + 0.01;
    const dest = g.deckB.input;
    const resOn = stateRef.current.fxResonance;
    const stutter = stateRef.current.fxStutter;

    // Punchy Techno Kick
    if (step % 4 === 0 || (stutter && step % 2 === 1)) {
      const osc = g.ctx.createOscillator();
      const env = g.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(168, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.075);
      env.gain.setValueAtTime(0.8, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(env);
      env.connect(dest);
      osc.start(now);
      osc.stop(now + 0.24);
    }

    // Metallic 16th-note Hat Grid
    const hatVol = step % 4 === 2 ? 0.22 : step % 2 === 1 ? 0.08 : 0.04;
    {
      const src = g.ctx.createBufferSource();
      src.buffer = g.noise;
      const hp = g.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = step % 4 === 2 ? 5600 : 8800;
      const env = g.ctx.createGain();
      env.gain.setValueAtTime(hatVol, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + (step % 4 === 2 ? 0.09 : 0.035));
      src.connect(hp);
      hp.connect(env);
      env.connect(dest);
      src.start(now);
      src.stop(now + 0.11);
    }

    // Squelchy TB-303 Acid Bassline
    const noteHz = ACID_NOTES[step];
    const accented = ACID_ACCENT[step] || resOn;
    const osc = g.ctx.createOscillator();
    const lp = g.ctx.createBiquadFilter();
    const env = g.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(noteHz, now);
    lp.type = 'lowpass';
    lp.Q.value = resOn ? 14 : 9;
    lp.frequency.setValueAtTime(accented ? 2200 : 860, now);
    lp.frequency.exponentialRampToValueAtTime(180, now + 0.13);
    env.gain.setValueAtTime(accented ? 0.24 : 0.15, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(lp);
    lp.connect(env);
    env.connect(dest);
    osc.start(now);
    osc.stop(now + 0.17);
  }, []);

  // Deck A Scheduler
  useEffect(() => {
    if (!deckA.playing) {
      if (timerARef.current) window.clearTimeout(timerARef.current);
      timerARef.current = null;
      return;
    }
    let cancelled = false;
    const run = () => {
      if (cancelled) return;
      const cur = stepARef.current % 16;
      triggerHouseStep(cur);
      setStepA(cur);
      stepARef.current += 1;
      const ms = (60 / Math.max(85, stateRef.current.deckA.bpm) / 4) * 1000;
      timerARef.current = window.setTimeout(run, ms);
    };
    run();
    return () => {
      cancelled = true;
      if (timerARef.current) window.clearTimeout(timerARef.current);
    };
  }, [deckA.playing, triggerHouseStep]);

  // Deck B Scheduler
  useEffect(() => {
    if (!deckB.playing) {
      if (timerBRef.current) window.clearTimeout(timerBRef.current);
      timerBRef.current = null;
      return;
    }
    let cancelled = false;
    const run = () => {
      if (cancelled) return;
      const cur = stepBRef.current % 16;
      triggerTechnoStep(cur);
      setStepB(cur);
      stepBRef.current += 1;
      const ms = (60 / Math.max(85, stateRef.current.deckB.bpm) / 4) * 1000;
      timerBRef.current = window.setTimeout(run, ms);
    };
    run();
    return () => {
      cancelled = true;
      if (timerBRef.current) window.clearTimeout(timerBRef.current);
    };
  }, [deckB.playing, triggerTechnoStep]);

  // Notify global audio bus when playing/stopping
  useEffect(() => {
    if (anyPlaying) {
      activateSource(SOURCE_ID, {
        label: `LIVE DJ 台 · A:${deckA.playing ? `${deckA.bpm}` : '待机'} / B:${deckB.playing ? `${deckB.bpm}` : '待机'} BPM`,
        emotion: '现场实时混音',
        color: '#FF006E',
      });
    } else {
      markSourceStopped(SOURCE_ID);
    }
  }, [anyPlaying, deckA.playing, deckB.playing, deckA.bpm, deckB.bpm]);

  // HiDPI Canvas Spectrum Renderer (static calm line when idle, live 60/120Hz bars while playing!)
  const drawSpectrum = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#041B29';
      ctx.fillRect(0, 0, w, h);

      // Subtle grid lines
      ctx.strokeStyle = 'rgba(184, 242, 0, 0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.5);
      ctx.lineTo(w, h * 0.5);
      ctx.stroke();

      const barCount = 36;
      const gap = 3;
      const barW = Math.max(2, (w - gap * (barCount - 1)) / barCount);

      const g = graphRef.current;
      if (!g || (!stateRef.current.deckA.playing && !stateRef.current.deckB.playing)) {
        // Idle calm resting state (zero CPU!)
        ctx.fillStyle = 'rgba(184, 242, 0, 0.35)';
        for (let i = 0; i < barCount; i++) {
          const x = i * (barW + gap);
          const barH = 4 + Math.sin(i * 0.45) * 2.5;
          ctx.fillRect(x, h - barH - 6, barW, barH);
        }
        return;
      }

      const bins = new Uint8Array(g.analyser.frequencyBinCount);
      g.analyser.getByteFrequencyData(bins);

      for (let i = 0; i < barCount; i++) {
        const idx = Math.min(bins.length - 1, Math.floor((i / barCount) * bins.length * 0.8));
        const val = bins[idx] / 255;
        const barH = Math.max(4, val * (h - 14));
        const x = i * (barW + gap);
        ctx.fillStyle = i < barCount * 0.35 ? '#FF006E' : i < barCount * 0.7 ? '#B8F200' : '#38BDF8';
        ctx.fillRect(x, h - barH - 6, barW, barH);
      }
    },
    [],
  );

  // Setup HiDPI Canvas with ResizeObserver + matchMedia DPI watch
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return setupHiDPICanvas(canvas, drawSpectrum);
  }, [drawSpectrum]);

  // Visibility-aware rAF for rotating GPU platters + live spectrum (0% CPU when paused!)
  useEffect(() => {
    if (!anyPlaying) return;
    return createVisibilityAwareRaf(
      rootRef.current,
      (dt) => {
        if (stateRef.current.deckA.playing && platterARef.current) {
          angleARef.current = (angleARef.current + dt * (stateRef.current.deckA.bpm / 124) * 180) % 360;
          platterARef.current.style.transform = `rotate(${angleARef.current.toFixed(1)}deg) translateZ(0)`;
        }
        if (stateRef.current.deckB.playing && platterBRef.current) {
          angleBRef.current = (angleBRef.current + dt * (stateRef.current.deckB.bpm / 124) * 180) % 360;
          platterBRef.current.style.transform = `rotate(${angleBRef.current.toFixed(1)}deg) translateZ(0)`;
        }
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            const rect = canvas.getBoundingClientRect();
            drawSpectrum(ctx, rect.width, rect.height);
          }
        }
      },
      anyPlaying,
    );
  }, [anyPlaying, drawSpectrum]);

  const toggleDeck = (which: 'A' | 'B') => {
    ensureGraph();
    if (which === 'A') {
      setDeckA((p) => ({ ...p, playing: !p.playing }));
    } else {
      setDeckB((p) => ({ ...p, playing: !p.playing }));
    }
  };

  const applyPreset = (name: 'warmup' | 'blend' | 'drop') => {
    ensureGraph();
    if (name === 'warmup') {
      setDeckA({ ...DEFAULT_DECK_A, playing: true, bpm: 124 });
      setDeckB({ ...DEFAULT_DECK_B, playing: false, bpm: 124 });
      setCrossfader(-0.85);
      setFilterPos(0);
      setEchoSend(22);
      setFxDrop(false);
      setFxResonance(false);
      setFxStutter(false);
      setSynced(true);
    } else if (name === 'blend') {
      setDeckA({ ...DEFAULT_DECK_A, playing: true, bpm: 126, killLow: true });
      setDeckB({ ...DEFAULT_DECK_B, playing: true, bpm: 126 });
      setCrossfader(0);
      setFilterPos(0.18);
      setEchoSend(45);
      setFxDrop(false);
      setFxResonance(true);
      setFxStutter(false);
      setSynced(true);
    } else {
      setDeckA({ ...DEFAULT_DECK_A, playing: true, bpm: 130 });
      setDeckB({ ...DEFAULT_DECK_B, playing: true, bpm: 130 });
      setCrossfader(0.35);
      setFilterPos(0);
      setEchoSend(55);
      setFxDrop(false);
      setFxResonance(true);
      setFxStutter(false);
      setSynced(true);
    }
  };

  const handleSync = () => {
    setDeckB((p) => ({ ...p, bpm: deckA.bpm }));
    setSynced(true);
  };

  const handleReset = () => {
    setDeckA(DEFAULT_DECK_A);
    setDeckB(DEFAULT_DECK_B);
    setCrossfader(0);
    setFilterPos(0);
    setEchoSend(28);
    setFxDrop(false);
    setFxResonance(false);
    setFxStutter(false);
    setSynced(false);
  };

  const filterLabel =
    Math.abs(filterPos) < 0.05
      ? '直通 FLAT'
      : filterPos < 0
        ? `低通水底 ${Math.round(16000 * Math.pow(180 / 16000, -filterPos))}Hz`
        : `高通切底 ${Math.round(40 * Math.pow(4200 / 40, filterPos))}Hz`;

  const renderDeckPanel = (which: 'A' | 'B', p: DeckParams, step: number) => {
    const isA = which === 'A';
    const accent = isA ? '#B8F200' : '#FF006E';
    const update = (patch: Partial<DeckParams>) =>
      isA ? setDeckA((prev) => ({ ...prev, ...patch })) : setDeckB((prev) => ({ ...prev, ...patch }));

    return (
      <div className="bg-[#0B2230] rounded-[1.5rem] p-4 sm:p-5 border-2 border-white/15 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-mono-tech text-[10px] font-extrabold tracking-widest uppercase" style={{ color: accent }}>
              DECK {which} · {isA ? 'CHICAGO HOUSE' : 'DETROIT ACID TECHNO'}
            </div>
            <div className="font-mono-tech text-xs font-bold text-white/75 mt-0.5 tabular-nums">
              {p.bpm} BPM · STEP {String(step + 1).padStart(2, '0')}/16
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleDeck(which)}
            aria-pressed={p.playing}
            aria-label={p.playing ? `暂停 Deck ${which}` : `播放 Deck ${which}`}
            className="tactile-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-[#06283D] font-extrabold text-xs cursor-pointer"
            style={
              p.playing
                ? { backgroundColor: '#F1F3F5', color: '#06283D' }
                : { backgroundColor: accent, color: isA ? '#06283D' : '#F1F3F5' }
            }
          >
            {p.playing ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{p.playing ? '暂停' : '开转'}</span>
          </button>
        </div>

        {/* Spinning Vinyl Platter + BPM Control */}
        <div className="flex items-center gap-4">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-full bg-[#11151C] border-2 border-white/25 flex items-center justify-center shadow-inner">
            <div
              ref={isA ? platterARef : platterBRef}
              className="w-full h-full rounded-full flex items-center justify-center"
              style={{ willChange: 'transform' }}
            >
              <div className="absolute inset-2 rounded-full border border-white/10" />
              <div className="absolute inset-5 rounded-full border border-white/10" />
              <div
                className="w-9 h-9 rounded-full border-2 border-[#06283D] flex items-center justify-center font-display font-black text-xs"
                style={{ backgroundColor: accent, color: isA ? '#06283D' : '#F1F3F5' }}
              >
                {which}
              </div>
              <div
                className="w-1.5 h-5 rounded-full absolute top-1.5"
                style={{ backgroundColor: accent }}
              />
            </div>
          </div>

          <div className="flex-1 space-y-2.5 min-w-0">
            <div>
              <div className="flex justify-between text-[11px] font-mono-tech font-bold text-white/80 mb-1">
                <span>TEMPO / BPM</span>
                <span className="tabular-nums" style={{ color: accent }}>{p.bpm}</span>
              </div>
              <input
                type="range"
                min={96}
                max={150}
                value={p.bpm}
                onChange={(e) => {
                  setSynced(false);
                  update({ bpm: Number(e.target.value) });
                }}
                aria-label={`Deck ${which} 速度 BPM`}
                className="w-full cursor-pointer"
                style={{ accentColor: accent }}
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono-tech font-bold text-white/80 mb-1">
                <span>CHANNEL VOL</span>
                <span className="tabular-nums">{Math.round(p.volume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(p.volume * 100)}
                onChange={(e) => update({ volume: Number(e.target.value) / 100 })}
                aria-label={`Deck ${which} 通道音量`}
                className="w-full cursor-pointer"
                style={{ accentColor: accent }}
              />
            </div>
          </div>
        </div>

        {/* 3-Band EQ + Instant KILL Switches */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
          {(
            [
              { key: 'low', killKey: 'killLow', label: 'LOW 低频' },
              { key: 'mid', killKey: 'killMid', label: 'MID 中频' },
              { key: 'high', killKey: 'killHigh', label: 'HIGH 高频' },
            ] as const
          ).map((band) => {
            const killed = p[band.killKey];
            return (
              <div key={band.key} className="bg-black/25 rounded-xl p-2 space-y-1.5 text-center">
                <div className="font-mono-tech text-[10px] font-bold text-white/75">{band.label}</div>
                <input
                  type="range"
                  min={-14}
                  max={6}
                  value={p[band.key]}
                  onChange={(e) => update({ [band.key]: Number(e.target.value) })}
                  aria-label={`Deck ${which} ${band.label}`}
                  className="w-full cursor-pointer"
                  style={{ accentColor: killed ? '#64748B' : accent }}
                />
                <button
                  type="button"
                  aria-pressed={killed}
                  onClick={() => update({ [band.killKey]: !killed })}
                  className={`w-full py-1 rounded-lg font-mono-tech text-[10px] font-extrabold border transition-colors cursor-pointer ${
                    killed
                      ? 'bg-[#FF006E] text-white border-[#FF006E]'
                      : 'bg-white/10 text-white/75 border-white/15 hover:bg-white/20'
                  }`}
                >
                  {killed ? 'KILLED' : 'KILL'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      ref={rootRef}
      className="craft-stage bg-[#06283D] text-[#F1F3F5] rounded-[2rem] p-4 sm:p-6 border-2 border-[#06283D] shadow-[9px_9px_0_#FF006E] space-y-5"
    >
      {/* Top Bar: Title + Instant Club Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#B8F200] text-[#06283D] flex items-center justify-center">
            <Disc3 className={`w-5 h-5 ${anyPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
          </div>
          <div>
            <div className="font-mono-tech text-[10px] font-extrabold tracking-widest text-[#B8F200] uppercase">
              LIVE DUAL-DECK MIXER · 纯电子合成实时混音台
            </div>
            <h3 className="font-editorial font-black text-xl sm:text-2xl leading-tight">
              亲手推一次滑杆，感受夜店声场如何变形
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset('warmup')}
            className="tactile-btn px-3 py-1.5 rounded-full bg-[#B8F200] text-[#06283D] text-[11px] font-extrabold cursor-pointer"
          >
            ① House 暖场
          </button>
          <button
            type="button"
            onClick={() => applyPreset('blend')}
            className="tactile-btn px-3 py-1.5 rounded-full bg-[#FF006E] text-white text-[11px] font-extrabold cursor-pointer"
          >
            ② 酸声双叠过渡
          </button>
          <button
            type="button"
            onClick={() => applyPreset('drop')}
            className="tactile-btn px-3 py-1.5 rounded-full bg-[#38BDF8] text-[#06283D] text-[11px] font-extrabold cursor-pointer"
          >
            ③ 仓库高潮 Drop
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="重置混音台"
            className="tactile-btn p-1.5 rounded-full bg-white/12 text-white hover:bg-white/25 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* HiDPI Live Spectrum Analyzer Canvas */}
      <div className="rounded-2xl overflow-hidden border-2 border-white/15">
        <canvas
          ref={canvasRef}
          className="w-full h-24 sm:h-28 block"
          role="img"
          aria-label="实时混音台频谱分析仪"
        />
      </div>

      {/* Dual Decks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {renderDeckPanel('A', deckA, stepA)}
        {renderDeckPanel('B', deckB, stepB)}
      </div>

      {/* Center Master Mixer: Crossfader + Bipolar Filter + Echo + Live FX Pads */}
      <div className="bg-[#0B2230] rounded-[1.5rem] p-4 sm:p-5 border-2 border-[#B8F200]/45 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Master DJ Bipolar Filter */}
          <div>
            <div className="flex justify-between text-[11px] font-mono-tech font-bold mb-1">
              <span className="inline-flex items-center gap-1 text-[#B8F200]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                MASTER 滤波器
              </span>
              <span className="tabular-nums text-white/85">{filterLabel}</span>
            </div>
            <input
              type="range"
              min={-100}
              max={100}
              value={Math.round(filterPos * 100)}
              onChange={(e) => setFilterPos(Number(e.target.value) / 100)}
              aria-label="总控滤波器（左低通水底，右高通切底）"
              className="w-full accent-[#B8F200] cursor-pointer"
            />
          </div>

          {/* Echo / Delay Send */}
          <div>
            <div className="flex justify-between text-[11px] font-mono-tech font-bold mb-1">
              <span className="inline-flex items-center gap-1 text-[#38BDF8]">
                <Volume2 className="w-3.5 h-3.5" />
                ECHO 仓库回声
              </span>
              <span className="tabular-nums text-white/85">{echoSend}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={echoSend}
              onChange={(e) => setEchoSend(Number(e.target.value))}
              aria-label="仓库回声延迟发送量"
              className="w-full accent-[#38BDF8] cursor-pointer"
            />
          </div>

          {/* Sync Button */}
          <div className="flex items-center justify-between md:justify-end gap-2">
            <button
              type="button"
              onClick={handleSync}
              className={`tactile-btn px-4 py-2 rounded-full font-mono-tech text-xs font-extrabold border-2 cursor-pointer ${
                synced
                  ? 'bg-[#B8F200] text-[#06283D] border-[#B8F200]'
                  : 'bg-white/10 text-white border-white/25 hover:border-[#B8F200]'
              }`}
            >
              {synced ? '● SYNCED 同步' : 'SYNC 对拍'}
            </button>
          </div>
        </div>

        {/* Crossfader */}
        <div className="pt-3 border-t border-white/10">
          <div className="flex items-center justify-between text-[11px] font-mono-tech font-extrabold mb-1.5">
            <span className="text-[#B8F200]">← DECK A · HOUSE</span>
            <span className="text-white/70 tabular-nums">
              CROSSFADER {crossfader === 0 ? 'CENTER' : crossfader < 0 ? `A ${Math.round(-crossfader * 100)}%` : `B ${Math.round(crossfader * 100)}%`}
            </span>
            <span className="text-[#FF006E]">DECK B · TECHNO →</span>
          </div>
          <input
            type="range"
            min={-100}
            max={100}
            value={Math.round(crossfader * 100)}
            onChange={(e) => setCrossfader(Number(e.target.value) / 100)}
            aria-label="双碟交叉推子 Crossfader"
            className="w-full accent-[#FF006E] cursor-pointer"
          />
        </div>

        {/* 3 Live Performance FX Toggle Pads */}
        <div className="grid grid-cols-3 gap-2 pt-2">
          <button
            type="button"
            aria-pressed={fxDrop}
            onClick={() => setFxDrop((v) => !v)}
            className={`tactile-btn py-2.5 px-2 rounded-xl border-2 font-mono-tech text-[11px] font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer ${
              fxDrop
                ? 'bg-[#FF006E] text-white border-white'
                : 'bg-white/8 text-white/85 border-white/20 hover:bg-white/15'
            }`}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>抽掉低音</span>
          </button>

          <button
            type="button"
            aria-pressed={fxResonance}
            onClick={() => setFxResonance((v) => !v)}
            className={`tactile-btn py-2.5 px-2 rounded-xl border-2 font-mono-tech text-[11px] font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer ${
              fxResonance
                ? 'bg-[#B8F200] text-[#06283D] border-white'
                : 'bg-white/8 text-white/85 border-white/20 hover:bg-white/15'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>酸声共鸣</span>
          </button>

          <button
            type="button"
            aria-pressed={fxStutter}
            onClick={() => setFxStutter((v) => !v)}
            className={`tactile-btn py-2.5 px-2 rounded-xl border-2 font-mono-tech text-[11px] font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer ${
              fxStutter
                ? 'bg-[#38BDF8] text-[#06283D] border-white'
                : 'bg-white/8 text-white/85 border-white/20 hover:bg-white/15'
            }`}
          >
            <Disc3 className="w-3.5 h-3.5 shrink-0" />
            <span>滚奏碎拍</span>
          </button>
        </div>

        <p className="text-[11px] text-white/60 leading-relaxed">
          操作小提示：先点上方 <strong className="text-[#B8F200]">② 酸声双叠过渡</strong> 或分别开转 A / B 两张黑胶，再左右拖动 Crossfader 与 Master 滤波器。先按「抽掉低音」积蓄 4 拍，再松开瞬间砸回低频，就是万人舞池 Drop 的物理秘密。
        </p>
      </div>
    </div>
  );
}
