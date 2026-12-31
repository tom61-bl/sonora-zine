import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Disc3,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Sparkles,
  Volume2,
  Waves,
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

type DeckAGenre = 'house' | 'french';
type DeckBGenre = 'acid' | 'garage';

interface DeckParams {
  playing: boolean;
  bpm: number;
  low: number; // -14 to +6 dB
  mid: number;
  high: number;
  killLow: boolean;
  killMid: boolean;
  killHigh: boolean;
  volume: number; // 0 to 1
  braking: boolean;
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
  braking: false,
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
  volume: 0.86,
  braking: false,
};

// Musical grooves
const HOUSE_CHORDS: number[][] = [
  [220, 261.63, 329.63, 392.0], // Am7
  [220, 261.63, 329.63, 392.0],
  [174.61, 220, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 349.23], // G7
];
const FRENCH_CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [293.66, 349.23, 440.0, 523.25], // Dm7
  [196.0, 246.94, 293.66, 392.0], // G
];
const HOUSE_BASS = [55, 0, 55, 65.41, 0, 55, 73.42, 0, 43.65, 0, 43.65, 49.0, 0, 55, 65.41, 0];
const FRENCH_BASS = [65.41, 0, 130.81, 65.41, 0, 110.0, 0, 98.0, 73.42, 0, 146.83, 73.42, 0, 98.0, 110.0, 0];
const ACID_NOTES = [82.41, 82.41, 164.81, 82.41, 98.0, 82.41, 123.47, 110.0, 82.41, 164.81, 82.41, 146.83, 98.0, 82.41, 110.0, 196.0];
const ACID_ACCENT = [true, false, true, false, false, true, false, false, true, false, false, true, false, false, true, false];
const GARAGE_BASS = [55, 0, 0, 55, 0, 0, 65.41, 0, 0, 49.0, 55, 0, 0, 73.42, 0, 65.41];

function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * 0.6);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buf;
}

/* ==================== TACTILE HARDWARE ROTARY KNOB (setPointerCapture + Keyboard A11y) ==================== */
function RotaryKnob({
  label,
  value,
  min,
  max,
  defaultValue = 0,
  bipolar = false,
  accent,
  unit = '',
  disabled = false,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  defaultValue?: number;
  bipolar?: boolean;
  accent: string;
  unit?: string;
  disabled?: boolean;
  onChange: (next: number) => void;
}) {
  const dragRef = useRef<{ startY: number; startVal: number } | null>(null);
  const norm = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const angleDeg = -135 + norm * 270;

  // SVG Arc math for glowing LED ring around the knob
  const r = 22;
  const cx = 26;
  const cy = 26;
  const polar = (deg: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };
  const arcPath = (startDeg: number, endDeg: number) => {
    const s = polar(startDeg);
    const e = polar(endDeg);
    const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
    const sweep = endDeg >= startDeg ? 1 : 0;
    return `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} A ${r} ${r} 0 ${large} ${sweep} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`;
  };

  const zeroNorm = (defaultValue - min) / (max - min);
  const zeroDeg = -135 + zeroNorm * 270;
  const activeStart = bipolar ? Math.min(zeroDeg, angleDeg) : -135;
  const activeEnd = bipolar ? Math.max(zeroDeg, angleDeg) : angleDeg;
  const hasArc = Math.abs(activeEnd - activeStart) > 2;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startY: e.clientY, startVal: value };
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dy = dragRef.current.startY - e.clientY;
    const range = max - min;
    const next = Math.max(min, Math.min(max, dragRef.current.startVal + (dy / 110) * range));
    onChange(Math.round(next));
  };
  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      dragRef.current = null;
    }
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = Math.max(1, Math.round((max - min) / 20));
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      onChange(Math.min(max, value + step));
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange(Math.max(min, value - step));
    } else if (e.key === 'Home' || e.key === '0') {
      e.preventDefault();
      onChange(defaultValue);
    }
  };

  const formattedVal =
    bipolar && value > 0 ? `+${value}${unit}` : `${value}${unit}`;

  return (
    <div className="flex flex-col items-center select-none">
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        title="上下拖动调节，双击归中"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onDoubleClick={() => onChange(defaultValue)}
        onKeyDown={handleKeyDown}
        className="relative w-[52px] h-[52px] cursor-ns-resize touch-none flex items-center justify-center rounded-full"
      >
        {/* Outer LED Ring */}
        <svg viewBox="0 0 52 52" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <path
            d={arcPath(-135, 135)}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {hasArc && (
            <path
              d={arcPath(activeStart, activeEnd)}
              fill="none"
              stroke={disabled ? '#475569' : accent}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
        </svg>

        {/* Knurled Metallic Dial Cap */}
        <div
          className="w-9 h-9 rounded-full border border-white/25 shadow-[0_3px_8px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.28)] flex items-start justify-center pt-1"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #3A4252 0%, #171B24 70%, #0C0F14 100%)',
            transform: `rotate(${angleDeg.toFixed(1)}deg)`,
          }}
        >
          <span
            className="w-1 h-2.5 rounded-full"
            style={{
              backgroundColor: disabled ? '#64748B' : accent,
              boxShadow: disabled ? 'none' : `0 0 6px ${accent}`,
            }}
          />
        </div>
      </div>

      <span className="font-mono-tech text-[9px] font-extrabold tracking-wider text-white/65 mt-0.5 uppercase">
        {label}
      </span>
      <span className="font-mono-tech text-[10px] font-bold tabular-nums text-white/90">
        {disabled ? 'KILL' : formattedVal}
      </span>
    </div>
  );
}

/* ==================== AUDIO GRAPH TYPES ==================== */
interface DjAudioGraph {
  ctx: AudioContext;
  noise: AudioBuffer;
  masterGain: GainNode;
  masterFilter: BiquadFilterNode;
  compressor: DynamicsCompressorNode;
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
  const [genreA, setGenreA] = useState<DeckAGenre>('house');
  const [genreB, setGenreB] = useState<DeckBGenre>('acid');
  const [crossfader, setCrossfader] = useState(0); // -100..+100
  const [filterPos, setFilterPos] = useState(0); // -100..+100
  const [echoSend, setEchoSend] = useState(26); // 0..100
  const [fxDrop, setFxDrop] = useState(false);
  const [fxResonance, setFxResonance] = useState(false);
  const [fxStutter, setFxStutter] = useState(false);
  const [fxDubBurst, setFxDubBurst] = useState(false);
  const [synced, setSynced] = useState(false);
  const [stepA, setStepA] = useState(0);
  const [stepB, setStepB] = useState(0);
  const [vuLevel, setVuLevel] = useState(0);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const graphRef = useRef<DjAudioGraph | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const platterARef = useRef<HTMLDivElement | null>(null);
  const platterBRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const angleARef = useRef(0);
  const angleBRef = useRef(0);
  const beatPulseARef = useRef(0);
  const beatPulseBRef = useRef(0);

  const stateRef = useRef({
    deckA,
    deckB,
    genreA,
    genreB,
    crossfader,
    filterPos,
    echoSend,
    fxDrop,
    fxResonance,
    fxStutter,
    fxDubBurst,
  });
  stateRef.current = {
    deckA,
    deckB,
    genreA,
    genreB,
    crossfader,
    filterPos,
    echoSend,
    fxDrop,
    fxResonance,
    fxStutter,
    fxDubBurst,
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
      mid.frequency.value = 1150;
      mid.Q.value = 0.85;
      const high = ctx.createBiquadFilter();
      high.type = 'highshelf';
      high.frequency.value = 4600;
      const fader = ctx.createGain();
      input.connect(low);
      low.connect(mid);
      mid.connect(high);
      high.connect(fader);
      return { input, low, mid, high, fader };
    };

    const masterFilter = ctx.createBiquadFilter();
    masterFilter.type = 'allpass';
    masterFilter.frequency.value = 1000;

    const delayNode = ctx.createDelay(1.0);
    delayNode.delayTime.value = 0.36;
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.36;
    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.14;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -12;
    compressor.knee.value = 16;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.16;

    const masterGain = ctx.createGain();
    masterGain.gain.value = (audioState.get().volume / 100) * 0.72;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.76;

    const dA = makeDeckChain();
    const dB = makeDeckChain();

    dA.fader.connect(masterFilter);
    dB.fader.connect(masterFilter);

    masterFilter.connect(compressor);
    masterFilter.connect(delayNode);
    delayNode.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayNode.connect(delayWet);
    delayWet.connect(compressor);

    compressor.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    const graph: DjAudioGraph = {
      ctx,
      noise,
      masterGain,
      masterFilter,
      compressor,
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

  // Sync live mixer parameters to Web Audio nodes
  useEffect(() => {
    const g = graphRef.current;
    if (!g) return;
    const now = g.ctx.currentTime;

    const applyDeckEq = (chain: DjAudioGraph['deckA'], p: DeckParams, xfadeGain: number) => {
      chain.low.gain.setTargetAtTime(p.killLow || fxDrop ? -38 : p.low, now, 0.02);
      chain.mid.gain.setTargetAtTime(p.killMid ? -32 : p.mid, now, 0.02);
      chain.high.gain.setTargetAtTime(p.killHigh ? -34 : p.high, now, 0.02);
      chain.fader.gain.setTargetAtTime(p.volume * xfadeGain, now, 0.02);
    };

    const norm = (crossfader / 100 + 1) * 0.5;
    applyDeckEq(g.deckA, deckA, Math.cos(norm * Math.PI * 0.5));
    applyDeckEq(g.deckB, deckB, Math.sin(norm * Math.PI * 0.5));

    const fNorm = filterPos / 100;
    if (Math.abs(fNorm) < 0.04) {
      g.masterFilter.type = 'allpass';
      g.masterFilter.frequency.setTargetAtTime(1000, now, 0.025);
      g.masterFilter.Q.setTargetAtTime(0.7, now, 0.025);
    } else if (fNorm < 0) {
      g.masterFilter.type = 'lowpass';
      const hz = 16000 * Math.pow(170 / 16000, -fNorm);
      g.masterFilter.frequency.setTargetAtTime(hz, now, 0.025);
      g.masterFilter.Q.setTargetAtTime(fxResonance ? 8.8 : 2.8, now, 0.025);
    } else {
      g.masterFilter.type = 'highpass';
      const hz = 45 * Math.pow(4400 / 45, fNorm);
      g.masterFilter.frequency.setTargetAtTime(hz, now, 0.025);
      g.masterFilter.Q.setTargetAtTime(fxResonance ? 7.8 : 2.4, now, 0.025);
    }

    const delaySec = Math.min(0.85, (60 / Math.max(85, deckA.bpm)) * 0.75);
    const effectiveEcho = fxDubBurst ? 92 : echoSend;
    g.delayNode.delayTime.setTargetAtTime(delaySec, now, 0.04);
    g.delayWet.gain.setTargetAtTime((effectiveEcho / 100) * 0.5, now, 0.025);
    g.delayFeedback.gain.setTargetAtTime(0.2 + (effectiveEcho / 100) * 0.45, now, 0.025);
  }, [deckA, deckB, crossfader, filterPos, echoSend, fxDrop, fxResonance, fxDubBurst]);

  // Global HUD stop & volume sync
  useEffect(() => {
    const unregister = registerStopHandler(SOURCE_ID, () => {
      setDeckA((p) => ({ ...p, playing: false }));
      setDeckB((p) => ({ ...p, playing: false }));
    });
    const unsubVol = audioState.subscribe((st) => {
      if (graphRef.current) {
        graphRef.current.masterGain.gain.setTargetAtTime(
          (st.volume / 100) * 0.72,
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

  // One-shot club riser / chord stab performance triggers
  const triggerNoiseRiser = useCallback(() => {
    const g = ensureGraph();
    if (!g) return;
    const now = g.ctx.currentTime + 0.01;
    const src = g.ctx.createBufferSource();
    src.buffer = g.noise;
    src.loop = true;
    const bp = g.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 3.2;
    bp.frequency.setValueAtTime(320, now);
    bp.frequency.exponentialRampToValueAtTime(6400, now + 0.9);
    const env = g.ctx.createGain();
    env.gain.setValueAtTime(0.01, now);
    env.gain.linearRampToValueAtTime(0.32, now + 0.75);
    env.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
    src.connect(bp);
    bp.connect(env);
    env.connect(g.masterFilter);
    src.start(now);
    src.stop(now + 1.08);
  }, [ensureGraph]);

  const triggerManualChord = useCallback(() => {
    const g = ensureGraph();
    if (!g) return;
    const now = g.ctx.currentTime + 0.01;
    const notes = stateRef.current.genreA === 'french' ? FRENCH_CHORDS[0] : HOUSE_CHORDS[0];
    notes.forEach((hz) => {
      const osc = g.ctx.createOscillator();
      const lp = g.ctx.createBiquadFilter();
      const env = g.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = hz;
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2800, now);
      lp.frequency.exponentialRampToValueAtTime(520, now + 0.45);
      env.gain.setValueAtTime(0.09, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(lp);
      lp.connect(env);
      env.connect(g.deckA.input);
      osc.start(now);
      osc.stop(now + 0.52);
    });
  }, [ensureGraph]);

  // Deck A Stepper (Chicago House / French Touch)
  const triggerDeckAStep = useCallback((step: number) => {
    const g = graphRef.current;
    if (!g) return;
    const now = g.ctx.currentTime + 0.01;
    const dest = g.deckA.input;
    const stutter = stateRef.current.fxStutter;
    const isFrench = stateRef.current.genreA === 'french';
    const brakeScale = stateRef.current.deckA.braking ? 0.65 : 1;

    if (step % 4 === 0 || (stutter && step % 2 === 0)) {
      beatPulseARef.current = 1;
      const osc = g.ctx.createOscillator();
      const env = g.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150 * brakeScale, now);
      osc.frequency.exponentialRampToValueAtTime(42 * brakeScale, now + 0.08);
      env.gain.setValueAtTime(0.78, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(env);
      env.connect(dest);
      osc.start(now);
      osc.stop(now + 0.26);
    }

    if (step % 4 === 2 || (stutter && step % 2 === 1)) {
      const src = g.ctx.createBufferSource();
      src.buffer = g.noise;
      const hp = g.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = isFrench ? 7600 : 6600;
      const env = g.ctx.createGain();
      env.gain.setValueAtTime(step % 4 === 2 ? 0.24 : 0.12, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + (stutter ? 0.045 : 0.11));
      src.connect(hp);
      hp.connect(env);
      env.connect(dest);
      src.start(now);
      src.stop(now + 0.13);
    }

    if (step === 4 || step === 12) {
      const src = g.ctx.createBufferSource();
      src.buffer = g.noise;
      const bp = g.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1550;
      bp.Q.value = 1.5;
      const env = g.ctx.createGain();
      env.gain.setValueAtTime(0.32, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      src.connect(bp);
      bp.connect(env);
      env.connect(dest);
      src.start(now);
      src.stop(now + 0.15);
    }

    const bassArr = isFrench ? FRENCH_BASS : HOUSE_BASS;
    const bassFreq = bassArr[step];
    if (bassFreq > 0) {
      const osc = g.ctx.createOscillator();
      const lp = g.ctx.createBiquadFilter();
      const env = g.ctx.createGain();
      osc.type = isFrench ? 'square' : 'sawtooth';
      osc.frequency.value = bassFreq * 2 * brakeScale;
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(isFrench ? 620 : 410, now);
      lp.frequency.exponentialRampToValueAtTime(140, now + 0.16);
      env.gain.setValueAtTime(0.25, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(lp);
      lp.connect(env);
      env.connect(dest);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    const chordTrigger = isFrench ? step % 4 === 0 || step === 14 : step === 0 || step === 6 || step === 10;
    if (chordTrigger) {
      const bar = Math.floor(stepARef.current / 16) % 4;
      const chord = (isFrench ? FRENCH_CHORDS : HOUSE_CHORDS)[bar];
      chord.forEach((hz) => {
        const osc = g.ctx.createOscillator();
        const lp = g.ctx.createBiquadFilter();
        const env = g.ctx.createGain();
        osc.type = isFrench ? 'sawtooth' : 'triangle';
        osc.frequency.value = hz * brakeScale;
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(isFrench ? 2200 : 1450, now);
        lp.frequency.exponentialRampToValueAtTime(420, now + 0.25);
        env.gain.setValueAtTime(isFrench ? 0.055 : 0.075, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.connect(lp);
        lp.connect(env);
        env.connect(dest);
        osc.start(now);
        osc.stop(now + 0.3);
      });
    }
  }, []);

  // Deck B Stepper (Detroit Acid Techno / UK 2-Step Garage)
  const triggerDeckBStep = useCallback((step: number) => {
    const g = graphRef.current;
    if (!g) return;
    const now = g.ctx.currentTime + 0.01;
    const dest = g.deckB.input;
    const resOn = stateRef.current.fxResonance;
    const stutter = stateRef.current.fxStutter;
    const isGarage = stateRef.current.genreB === 'garage';
    const brakeScale = stateRef.current.deckB.braking ? 0.65 : 1;

    const kickHit = isGarage
      ? step === 0 || step === 6 || step === 10 || (stutter && step % 2 === 1)
      : step % 4 === 0 || (stutter && step % 2 === 1);

    if (kickHit) {
      beatPulseBRef.current = 1;
      const osc = g.ctx.createOscillator();
      const env = g.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(168 * brakeScale, now);
      osc.frequency.exponentialRampToValueAtTime(40 * brakeScale, now + 0.075);
      env.gain.setValueAtTime(0.82, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(env);
      env.connect(dest);
      osc.start(now);
      osc.stop(now + 0.24);
    }

    if (isGarage && (step === 4 || step === 12)) {
      const src = g.ctx.createBufferSource();
      src.buffer = g.noise;
      const bp = g.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1950;
      bp.Q.value = 2.1;
      const env = g.ctx.createGain();
      env.gain.setValueAtTime(0.36, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      src.connect(bp);
      bp.connect(env);
      env.connect(dest);
      src.start(now);
      src.stop(now + 0.12);
    }

    const hatVol = step % 4 === 2 ? 0.22 : step % 2 === 1 ? 0.085 : 0.04;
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

    const noteHz = isGarage ? GARAGE_BASS[step] : ACID_NOTES[step];
    if (noteHz > 0) {
      const accented = (!isGarage && ACID_ACCENT[step]) || resOn;
      const osc = g.ctx.createOscillator();
      const lp = g.ctx.createBiquadFilter();
      const env = g.ctx.createGain();
      osc.type = isGarage ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(noteHz * brakeScale, now);
      lp.type = 'lowpass';
      lp.Q.value = resOn ? 14 : isGarage ? 3.5 : 9;
      lp.frequency.setValueAtTime(accented ? 2350 : 820, now);
      lp.frequency.exponentialRampToValueAtTime(175, now + 0.13);
      env.gain.setValueAtTime(accented ? 0.25 : 0.16, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(lp);
      lp.connect(env);
      env.connect(dest);
      osc.start(now);
      osc.stop(now + 0.17);
    }
  }, []);

  // Schedulers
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
      triggerDeckAStep(cur);
      setStepA(cur);
      stepARef.current += 1;
      const brakeMult = stateRef.current.deckA.braking ? 1.45 : 1;
      const ms = (60 / Math.max(85, stateRef.current.deckA.bpm) / 4) * 1000 * brakeMult;
      timerARef.current = window.setTimeout(run, ms);
    };
    run();
    return () => {
      cancelled = true;
      if (timerARef.current) window.clearTimeout(timerARef.current);
    };
  }, [deckA.playing, triggerDeckAStep]);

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
      triggerDeckBStep(cur);
      setStepB(cur);
      stepBRef.current += 1;
      const brakeMult = stateRef.current.deckB.braking ? 1.45 : 1;
      const ms = (60 / Math.max(85, stateRef.current.deckB.bpm) / 4) * 1000 * brakeMult;
      timerBRef.current = window.setTimeout(run, ms);
    };
    run();
    return () => {
      cancelled = true;
      if (timerBRef.current) window.clearTimeout(timerBRef.current);
    };
  }, [deckB.playing, triggerDeckBStep]);

  // Global HUD status
  useEffect(() => {
    if (anyPlaying) {
      activateSource(SOURCE_ID, {
        label: `SONORA DDJ-19 · A:${deckA.playing ? `${deckA.bpm}` : '待机'} / B:${deckB.playing ? `${deckB.bpm}` : '待机'} BPM`,
        emotion: '现场实时混音',
        color: '#FF006E',
      });
    } else {
      markSourceStopped(SOURCE_ID);
      setVuLevel(0);
    }
  }, [anyPlaying, deckA.playing, deckB.playing, deckA.bpm, deckB.bpm]);

  // HiDPI OLED Screen: Dual Waveform + Live Spectrum Bars
  const drawOLED = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.clearRect(0, 0, w, h);

    // Recessed obsidian OLED background
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#070B12');
    bg.addColorStop(1, '#0D1522');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Beat grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 16; i++) {
      const gx = (i / 16) * w;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.5);
    ctx.lineTo(w, h * 0.5);
    ctx.stroke();

    const g = graphRef.current;
    const barCount = 44;
    const gap = 2.5;
    const barW = Math.max(2, (w - 16 - gap * (barCount - 1)) / barCount);

    if (!g || (!stateRef.current.deckA.playing && !stateRef.current.deckB.playing)) {
      // Crisp calm standby waveform
      for (let i = 0; i < barCount; i++) {
        const x = 8 + i * (barW + gap);
        const hA = 6 + Math.abs(Math.sin(i * 0.35)) * 12;
        const hB = 6 + Math.abs(Math.cos(i * 0.28)) * 12;
        ctx.fillStyle = 'rgba(184, 242, 0, 0.28)';
        ctx.fillRect(x, h * 0.5 - hA - 1, barW, hA);
        ctx.fillStyle = 'rgba(255, 0, 110, 0.28)';
        ctx.fillRect(x, h * 0.5 + 1, barW, hB);
      }
      return;
    }

    const bins = new Uint8Array(g.analyser.frequencyBinCount);
    g.analyser.getByteFrequencyData(bins);

    let energySum = 0;
    for (let i = 0; i < barCount; i++) {
      const idx = Math.min(bins.length - 1, Math.floor((i / barCount) * bins.length * 0.82));
      const val = bins[idx] / 255;
      energySum += val;
      const x = 8 + i * (barW + gap);
      const topH = Math.max(3, val * (h * 0.44));
      const botH = Math.max(3, val * (h * 0.4) * (0.7 + 0.3 * Math.sin(i * 0.5)));

      // Upper half: Deck A Acid Lime -> Cyan
      ctx.fillStyle = i < barCount * 0.55 ? '#B8F200' : '#38BDF8';
      ctx.fillRect(x, h * 0.5 - topH - 1, barW, topH);

      // Lower mirror half: Deck B Laser Magenta
      ctx.fillStyle = i < barCount * 0.4 ? '#FF006E' : '#F472B6';
      ctx.fillRect(x, h * 0.5 + 1, barW, botH);
    }

    // Center glowing playhead needle
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, 4);
    ctx.lineTo(w * 0.5, h - 4);
    ctx.stroke();

    const avg = Math.min(1, (energySum / barCount) * 1.85);
    setVuLevel(avg);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return setupHiDPICanvas(canvas, drawOLED);
  }, [drawOLED]);

  // Visibility-aware 60/120Hz rAF (0% CPU when paused / scrolled away / hidden tab)
  useEffect(() => {
    if (!anyPlaying) return;
    return createVisibilityAwareRaf(
      rootRef.current,
      (dt) => {
        beatPulseARef.current = Math.max(0, beatPulseARef.current - dt * 5);
        beatPulseBRef.current = Math.max(0, beatPulseBRef.current - dt * 5);

        if (stateRef.current.deckA.playing && platterARef.current) {
          const speed = stateRef.current.deckA.braking ? 0.3 : 1;
          angleARef.current = (angleARef.current + dt * (stateRef.current.deckA.bpm / 124) * 185 * speed) % 360;
          platterARef.current.style.transform = `rotate(${angleARef.current.toFixed(1)}deg) translateZ(0)`;
        }
        if (stateRef.current.deckB.playing && platterBRef.current) {
          const speed = stateRef.current.deckB.braking ? 0.3 : 1;
          angleBRef.current = (angleBRef.current + dt * (stateRef.current.deckB.bpm / 124) * 185 * speed) % 360;
          platterBRef.current.style.transform = `rotate(${angleBRef.current.toFixed(1)}deg) translateZ(0)`;
        }

        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            const rect = canvas.getBoundingClientRect();
            drawOLED(ctx, rect.width, rect.height);
          }
        }
      },
      anyPlaying,
    );
  }, [anyPlaying, drawOLED]);

  const toggleDeck = (which: 'A' | 'B') => {
    ensureGraph();
    setActivePreset(null);
    if (which === 'A') setDeckA((p) => ({ ...p, playing: !p.playing }));
    else setDeckB((p) => ({ ...p, playing: !p.playing }));
  };

  const applyPreset = (name: 'warmup' | 'blend' | 'drop') => {
    ensureGraph();
    setActivePreset(name);
    if (name === 'warmup') {
      setGenreA('house');
      setDeckA({ ...DEFAULT_DECK_A, playing: true, bpm: 124 });
      setDeckB({ ...DEFAULT_DECK_B, playing: false, bpm: 124 });
      setCrossfader(-85);
      setFilterPos(0);
      setEchoSend(22);
      setFxDrop(false);
      setFxResonance(false);
      setFxStutter(false);
      setFxDubBurst(false);
      setSynced(true);
    } else if (name === 'blend') {
      setGenreA('french');
      setGenreB('acid');
      setDeckA({ ...DEFAULT_DECK_A, playing: true, bpm: 126, killLow: true });
      setDeckB({ ...DEFAULT_DECK_B, playing: true, bpm: 126 });
      setCrossfader(0);
      setFilterPos(15);
      setEchoSend(44);
      setFxDrop(false);
      setFxResonance(true);
      setFxStutter(false);
      setFxDubBurst(false);
      setSynced(true);
    } else {
      setGenreA('house');
      setGenreB('acid');
      setDeckA({ ...DEFAULT_DECK_A, playing: true, bpm: 130 });
      setDeckB({ ...DEFAULT_DECK_B, playing: true, bpm: 130 });
      setCrossfader(30);
      setFilterPos(0);
      setEchoSend(52);
      setFxDrop(false);
      setFxResonance(true);
      setFxStutter(false);
      setFxDubBurst(false);
      setSynced(true);
    }
  };

  const handleReset = () => {
    setDeckA(DEFAULT_DECK_A);
    setDeckB(DEFAULT_DECK_B);
    setCrossfader(0);
    setFilterPos(0);
    setEchoSend(26);
    setFxDrop(false);
    setFxResonance(false);
    setFxStutter(false);
    setFxDubBurst(false);
    setSynced(false);
    setActivePreset(null);
  };

  const filterReadout =
    Math.abs(filterPos) < 4
      ? 'FLAT'
      : filterPos < 0
        ? `LPF ${Math.round(16000 * Math.pow(170 / 16000, -filterPos / 100))}Hz`
        : `HPF ${Math.round(45 * Math.pow(4400 / 45, filterPos / 100))}Hz`;

  const renderDeck = (which: 'A' | 'B', p: DeckParams, step: number) => {
    const isA = which === 'A';
    const accent = isA ? '#B8F200' : '#FF006E';
    const update = (patch: Partial<DeckParams>) =>
      isA ? setDeckA((prev) => ({ ...prev, ...patch })) : setDeckB((prev) => ({ ...prev, ...patch }));

    return (
      <div className="rounded-[1.4rem] p-4 border border-white/10 bg-gradient-to-b from-[#171C26] to-[#0E121A] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] flex flex-col justify-between gap-4">
        {/* Deck Header + Cartridge Selector */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: p.playing ? accent : '#475569',
                  boxShadow: p.playing ? `0 0 8px ${accent}` : 'none',
                }}
              />
              <span className="font-mono-tech text-[10px] font-extrabold tracking-[0.18em] uppercase text-white/65">
                DECK {which}
              </span>
            </div>
            <div className="font-mono-tech text-xs font-extrabold tabular-nums mt-0.5" style={{ color: accent }}>
              {p.bpm.toFixed(0)} BPM · {String(step + 1).padStart(2, '0')}/16
            </div>
          </div>

          {/* 2-Cartridge Groove Switcher */}
          <div className="inline-flex rounded-full bg-black/50 p-0.5 border border-white/10 text-[10px] font-mono-tech font-bold">
            {isA ? (
              <>
                <button
                  type="button"
                  onClick={() => setGenreA('house')}
                  className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    genreA === 'house' ? 'bg-[#B8F200] text-[#06283D]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  HOUSE
                </button>
                <button
                  type="button"
                  onClick={() => setGenreA('french')}
                  className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    genreA === 'french' ? 'bg-[#B8F200] text-[#06283D]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  DISCO
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setGenreB('acid')}
                  className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    genreB === 'acid' ? 'bg-[#FF006E] text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  ACID 303
                </button>
                <button
                  type="button"
                  onClick={() => setGenreB('garage')}
                  className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    genreB === 'garage' ? 'bg-[#FF006E] text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  2-STEP
                </button>
              </>
            )}
          </div>
        </div>

        {/* Machined Jog Wheel Platter (Hold to Vinyl Brake!) */}
        <div className="flex items-center justify-center py-1">
          <div
            onPointerDown={() => p.playing && update({ braking: true })}
            onPointerUp={() => update({ braking: false })}
            onPointerLeave={() => update({ braking: false })}
            onPointerCancel={() => update({ braking: false })}
            title={p.playing ? '按住唱盘可触发黑胶减速煞车！' : '先点击下方 PLAY 开转'}
            className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full p-2 cursor-grab active:cursor-grabbing select-none"
            style={{
              background: 'conic-gradient(from 0deg, #2C3340, #161B22, #3A4252, #12161E, #2C3340)',
              boxShadow: p.playing
                ? `0 0 24px -6px ${accent}66, 0 12px 24px rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.25)`
                : '0 10px 22px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.18)',
            }}
          >
            {/* Rotating Grooved Vinyl Inner Platter */}
            <div
              ref={isA ? platterARef : platterBRef}
              className="relative w-full h-full rounded-full flex items-center justify-center overflow-hidden border border-white/15"
              style={{
                willChange: 'transform',
                background:
                  'repeating-radial-gradient(circle at center, #0F1218 0px, #0F1218 2px, #171C24 3px, #0D1016 4px)',
              }}
            >
              {/* Spinning Cue Marker Bar */}
              <div
                className="w-1.5 h-8 rounded-full absolute top-2"
                style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }}
              />
              {/* Center Label */}
              <div
                className="w-14 h-14 rounded-full border-2 border-[#0A0D12] flex flex-col items-center justify-center shadow-lg"
                style={{ backgroundColor: accent, color: isA ? '#06283D' : '#FFFFFF' }}
              >
                <span className="font-display font-black text-base leading-none">{which}</span>
                <span className="font-mono-tech text-[8px] font-extrabold mt-0.5">
                  {p.braking ? 'BRAKE' : '33 RPM'}
                </span>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#0A0D12] border border-white/30 absolute" />
            </div>

            {/* Stationary Specular Glass Sheen */}
            <div
              className="pointer-events-none absolute inset-2 rounded-full"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, transparent 40%, transparent 65%, rgba(255,255,255,0.06) 100%)',
              }}
            />
          </div>
        </div>

        {/* Transport Controls: Play/Pause + Tempo Pitch Slider */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => toggleDeck(which)}
              aria-pressed={p.playing}
              aria-label={p.playing ? `暂停 Deck ${which}` : `播放 Deck ${which}`}
              className="tactile-btn flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-mono-tech font-extrabold text-xs border transition-colors cursor-pointer"
              style={
                p.playing
                  ? {
                      backgroundColor: accent,
                      color: isA ? '#06283D' : '#FFFFFF',
                      borderColor: '#FFFFFF',
                      boxShadow: `0 0 14px ${accent}55`,
                    }
                  : {
                      backgroundColor: '#1E2532',
                      color: '#F1F3F5',
                      borderColor: 'rgba(255,255,255,0.18)',
                    }
              }
            >
              {p.playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{p.playing ? 'PLAYING' : 'PLAY / CUE'}</span>
            </button>

            <button
              type="button"
              onPointerDown={() => p.playing && update({ braking: true })}
              onPointerUp={() => update({ braking: false })}
              onPointerLeave={() => update({ braking: false })}
              onPointerCancel={() => update({ braking: false })}
              className={`tactile-btn px-3 py-2.5 rounded-xl font-mono-tech font-extrabold text-[11px] border cursor-pointer ${
                p.braking
                  ? 'bg-[#F59E0B] text-[#0A0D12] border-white'
                  : 'bg-[#1E2532] text-white/75 border-white/15 hover:text-white'
              }`}
            >
              BRAKE
            </button>
          </div>

          <div className="bg-black/35 rounded-xl px-3 py-2 border border-white/10">
            <div className="flex justify-between font-mono-tech text-[10px] font-bold text-white/65 mb-1">
              <span>PITCH TEMPO</span>
              <span className="tabular-nums" style={{ color: accent }}>
                {p.bpm} BPM
              </span>
            </div>
            <input
              type="range"
              min={96}
              max={148}
              value={p.bpm}
              onChange={(e) => {
                setSynced(false);
                update({ bpm: Number(e.target.value) });
              }}
              aria-label={`Deck ${which} 速度滑杆`}
              className="w-full cursor-pointer"
              style={{ accentColor: accent }}
            />
          </div>
        </div>
      </div>
    );
  };

  const vuSegments = 10;

  return (
    <div
      ref={rootRef}
      className="craft-stage relative rounded-[2rem] p-4 sm:p-6 text-[#F1F3F5] border-2 border-[#06283D] shadow-[0_24px_48px_-16px_rgba(6,40,61,0.55)] overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #1A202C 0%, #0D1117 55%, #111827 100%)',
      }}
    >
      {/* Subtle Top Brushed-Metal Highlight Strip */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        aria-hidden="true"
      />

      {/* TOP HARDWARE HEADER + PRESETS */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#B8F200] to-[#65A30D] text-[#06283D] flex items-center justify-center shadow-[0_0_16px_rgba(184,242,0,0.35)]">
            <Disc3 className={`w-5 h-5 ${anyPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-base sm:text-lg tracking-wider text-white">
                SONORA <span className="text-[#B8F200]">DDJ-19</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-white/10 font-mono-tech text-[9px] font-extrabold text-[#B8F200] tracking-widest">
                PRO 2-CH MIXER
              </span>
            </div>
            <p className="font-mono-tech text-[10px] text-white/55">
              上下拖动金属旋钮调均衡 · 双击归中 · 按住黑胶可煞车减速
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'warmup', label: '① 暖场 House', bg: '#B8F200', fg: '#06283D' },
            { id: 'blend', label: '② 双碟叠音', bg: '#FF006E', fg: '#FFFFFF' },
            { id: 'drop', label: '③ 仓库高潮', bg: '#38BDF8', fg: '#06283D' },
          ].map((pr) => (
            <button
              key={pr.id}
              type="button"
              onClick={() => applyPreset(pr.id as 'warmup' | 'blend' | 'drop')}
              className={`tactile-btn px-3 py-1.5 rounded-full text-[11px] font-extrabold border transition-all cursor-pointer ${
                activePreset === pr.id ? 'border-white scale-[1.03]' : 'border-transparent opacity-90 hover:opacity-100'
              }`}
              style={{ backgroundColor: pr.bg, color: pr.fg }}
            >
              {pr.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            aria-label="重置 DJ 台所有参数"
            title="重置所有旋钮与推子"
            className="tactile-btn p-1.5 rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* SUNKEN OLED SCREEN: LIVE HIDPI SPECTRUM + TELEMETRY */}
      <div className="rounded-2xl bg-[#070B12] border border-white/15 shadow-[inset_0_4px_14px_rgba(0,0,0,0.9)] overflow-hidden mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-white/10 font-mono-tech text-[10px]">
          <div className="flex items-center gap-3">
            <span className="text-[#B8F200] font-extrabold tabular-nums">
              A: {genreA.toUpperCase()} {deckA.bpm}
            </span>
            <span className="text-white/25">|</span>
            <span className="text-[#FF006E] font-extrabold tabular-nums">
              B: {genreB.toUpperCase()} {deckB.bpm}
            </span>
          </div>
          <div className="flex items-center gap-3 text-white/75 tabular-nums">
            <span>FLT: <strong className="text-[#B8F200]">{filterReadout}</strong></span>
            <span>ECHO: <strong className="text-[#38BDF8]">{fxDubBurst ? 'BURST' : `${echoSend}%`}</strong></span>
          </div>
        </div>
        <canvas
          ref={canvasRef}
          className="w-full h-24 sm:h-28 block"
          role="img"
          aria-label="SONORA DDJ-19 实时双碟波形与频谱 OLED 显示屏"
        />
      </div>

      {/* MAIN 3-COLUMN CONSOLE: DECK A | CENTER MIXER | DECK B */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* LEFT: DECK A */}
        <div className="lg:col-span-4">{renderDeck('A', deckA, stepA)}</div>

        {/* CENTER: PRO 2-CH MIXER WITH ROTARY EQ KNOBS, VU METER & CROSSFADER */}
        <div className="lg:col-span-4 rounded-[1.4rem] p-4 border border-white/12 bg-gradient-to-b from-[#131822] to-[#0B0E15] flex flex-col justify-between gap-4">
          {/* Top: 2-Column Rotary EQ Bank (CH A vs CH B) */}
          <div className="grid grid-cols-2 gap-3 pb-3 border-b border-white/10">
            {/* CH A EQ Column */}
            <div className="space-y-2.5 flex flex-col items-center">
              <span className="font-mono-tech text-[10px] font-extrabold text-[#B8F200] tracking-widest">
                CH A EQ
              </span>
              {(
                [
                  { key: 'high', kill: 'killHigh', label: 'HIGH' },
                  { key: 'mid', kill: 'killMid', label: 'MID' },
                  { key: 'low', kill: 'killLow', label: 'LOW' },
                ] as const
              ).map((b) => (
                <div key={`a-${b.key}`} className="flex flex-col items-center gap-1">
                  <RotaryKnob
                    label={b.label}
                    value={deckA[b.key]}
                    min={-14}
                    max={6}
                    defaultValue={0}
                    bipolar
                    accent="#B8F200"
                    unit="dB"
                    disabled={deckA[b.kill] || (b.key === 'low' && fxDrop)}
                    onChange={(v) => setDeckA((p) => ({ ...p, [b.key]: v }))}
                  />
                  <button
                    type="button"
                    aria-pressed={deckA[b.kill]}
                    onClick={() => setDeckA((p) => ({ ...p, [b.kill]: !p[b.kill] }))}
                    className={`px-2 py-0.5 rounded text-[9px] font-mono-tech font-extrabold border cursor-pointer ${
                      deckA[b.kill]
                        ? 'bg-[#FF006E] text-white border-[#FF006E]'
                        : 'bg-white/5 text-white/55 border-white/10 hover:text-white'
                    }`}
                  >
                    KILL
                  </button>
                </div>
              ))}
            </div>

            {/* CH B EQ Column */}
            <div className="space-y-2.5 flex flex-col items-center border-l border-white/10 pl-2">
              <span className="font-mono-tech text-[10px] font-extrabold text-[#FF006E] tracking-widest">
                CH B EQ
              </span>
              {(
                [
                  { key: 'high', kill: 'killHigh', label: 'HIGH' },
                  { key: 'mid', kill: 'killMid', label: 'MID' },
                  { key: 'low', kill: 'killLow', label: 'LOW' },
                ] as const
              ).map((b) => (
                <div key={`b-${b.key}`} className="flex flex-col items-center gap-1">
                  <RotaryKnob
                    label={b.label}
                    value={deckB[b.key]}
                    min={-14}
                    max={6}
                    defaultValue={0}
                    bipolar
                    accent="#FF006E"
                    unit="dB"
                    disabled={deckB[b.kill] || (b.key === 'low' && fxDrop)}
                    onChange={(v) => setDeckB((p) => ({ ...p, [b.key]: v }))}
                  />
                  <button
                    type="button"
                    aria-pressed={deckB[b.kill]}
                    onClick={() => setDeckB((p) => ({ ...p, [b.kill]: !p[b.kill] }))}
                    className={`px-2 py-0.5 rounded text-[9px] font-mono-tech font-extrabold border cursor-pointer ${
                      deckB[b.kill]
                        ? 'bg-[#FF006E] text-white border-[#FF006E]'
                        : 'bg-white/5 text-white/55 border-white/10 hover:text-white'
                    }`}
                  >
                    KILL
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Middle: Master Color Filter + Echo Knobs + Live LED VU Meter */}
          <div className="flex items-center justify-around gap-2 py-1">
            <RotaryKnob
              label="FILTER"
              value={filterPos}
              min={-100}
              max={100}
              defaultValue={0}
              bipolar
              accent="#38BDF8"
              unit="%"
              onChange={setFilterPos}
            />

            {/* Twin Vertical LED Peak VU Meter */}
            <div className="flex flex-col items-center gap-1" aria-hidden="true">
              <div className="flex gap-1.5 bg-black/60 p-1.5 rounded-lg border border-white/10">
                {[0, 1].map((ch) => (
                  <div key={ch} className="flex flex-col-reverse gap-0.5">
                    {Array.from({ length: vuSegments }, (_, idx) => {
                      const threshold = (idx + 1) / vuSegments;
                      const lit = anyPlaying && vuLevel >= threshold * (ch === 0 ? 0.95 : 1.05);
                      const segColor = idx >= 8 ? '#FF006E' : idx >= 6 ? '#F59E0B' : '#B8F200';
                      return (
                        <span
                          key={idx}
                          className="w-2 h-1.5 rounded-[1px]"
                          style={{
                            backgroundColor: lit ? segColor : 'rgba(255,255,255,0.08)',
                            boxShadow: lit ? `0 0 5px ${segColor}` : 'none',
                          }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              <span className="font-mono-tech text-[8px] font-bold text-white/45">VU</span>
            </div>

            <RotaryKnob
              label="ECHO"
              value={echoSend}
              min={0}
              max={100}
              defaultValue={26}
              accent="#A78BFA"
              unit="%"
              onChange={setEchoSend}
            />
          </div>

          {/* Bottom: Sync + Crossfader */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setDeckB((p) => ({ ...p, bpm: deckA.bpm }));
                  setSynced(true);
                }}
                className={`tactile-btn px-3 py-1 rounded-full font-mono-tech text-[10px] font-extrabold border cursor-pointer ${
                  synced
                    ? 'bg-[#B8F200] text-[#06283D] border-[#B8F200]'
                    : 'bg-white/8 text-white/75 border-white/15 hover:border-[#B8F200]'
                }`}
              >
                {synced ? '● SYNCED' : 'SYNC BPM'}
              </button>
              <span className="font-mono-tech text-[10px] text-white/60 tabular-nums">
                XFADE {crossfader === 0 ? 'CENTER' : crossfader < 0 ? `A ${-crossfader}%` : `B ${crossfader}%`}
              </span>
            </div>

            <div className="bg-black/45 rounded-xl px-3 py-2 border border-white/10">
              <input
                type="range"
                min={-100}
                max={100}
                value={crossfader}
                onChange={(e) => setCrossfader(Number(e.target.value))}
                aria-label="双碟交叉推子 Crossfader"
                className="w-full accent-[#FF006E] cursor-pointer"
              />
              <div className="flex justify-between font-mono-tech text-[9px] font-bold text-white/45 mt-0.5">
                <span className="text-[#B8F200]">A</span>
                <span>|</span>
                <span>|</span>
                <span>|</span>
                <span className="text-[#FF006E]">B</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: DECK B */}
        <div className="lg:col-span-4">{renderDeck('B', deckB, stepB)}</div>
      </div>

      {/* BOTTOM: 6 BACKLIT RGB PERFORMANCE FX PADS */}
      <div className="mt-5 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono-tech text-[10px] font-extrabold tracking-[0.18em] text-white/55 uppercase">
            PERFORMANCE FX PADS · 实时演出打击垫
          </span>
          <span className="font-mono-tech text-[10px] text-white/45 hidden sm:inline">
            点击切换状态或瞬时触发音效
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          <button
            type="button"
            aria-pressed={fxDrop}
            onClick={() => setFxDrop((v) => !v)}
            className={`tactile-btn py-3 px-2 rounded-xl border-2 font-mono-tech text-[11px] font-extrabold flex flex-col items-center gap-1 cursor-pointer ${
              fxDrop
                ? 'bg-[#FF006E] text-white border-white shadow-[0_0_16px_rgba(255,0,110,0.55)]'
                : 'bg-[#171D28] text-white/80 border-white/15 hover:border-[#FF006E]'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>抽掉低音</span>
          </button>

          <button
            type="button"
            aria-pressed={fxResonance}
            onClick={() => setFxResonance((v) => !v)}
            className={`tactile-btn py-3 px-2 rounded-xl border-2 font-mono-tech text-[11px] font-extrabold flex flex-col items-center gap-1 cursor-pointer ${
              fxResonance
                ? 'bg-[#B8F200] text-[#06283D] border-white shadow-[0_0_16px_rgba(184,242,0,0.5)]'
                : 'bg-[#171D28] text-white/80 border-white/15 hover:border-[#B8F200]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>303 酸声</span>
          </button>

          <button
            type="button"
            aria-pressed={fxStutter}
            onClick={() => setFxStutter((v) => !v)}
            className={`tactile-btn py-3 px-2 rounded-xl border-2 font-mono-tech text-[11px] font-extrabold flex flex-col items-center gap-1 cursor-pointer ${
              fxStutter
                ? 'bg-[#38BDF8] text-[#06283D] border-white shadow-[0_0_16px_rgba(56,189,248,0.5)]'
                : 'bg-[#171D28] text-white/80 border-white/15 hover:border-[#38BDF8]'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span>1/8 滚奏</span>
          </button>

          <button
            type="button"
            aria-pressed={fxDubBurst}
            onClick={() => setFxDubBurst((v) => !v)}
            className={`tactile-btn py-3 px-2 rounded-xl border-2 font-mono-tech text-[11px] font-extrabold flex flex-col items-center gap-1 cursor-pointer ${
              fxDubBurst
                ? 'bg-[#A78BFA] text-[#0A0D12] border-white shadow-[0_0_16px_rgba(167,139,250,0.5)]'
                : 'bg-[#171D28] text-white/80 border-white/15 hover:border-[#A78BFA]'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>仓库回声</span>
          </button>

          <button
            type="button"
            onClick={triggerNoiseRiser}
            className="tactile-btn py-3 px-2 rounded-xl border-2 border-[#F59E0B]/50 bg-[#171D28] text-[#FCD34D] hover:bg-[#F59E0B] hover:text-[#0A0D12] font-mono-tech text-[11px] font-extrabold flex flex-col items-center gap-1 cursor-pointer"
          >
            <Waves className="w-4 h-4" />
            <span>白噪爬升</span>
          </button>

          <button
            type="button"
            onClick={triggerManualChord}
            className="tactile-btn py-3 px-2 rounded-xl border-2 border-[#10B981]/50 bg-[#171D28] text-[#6EE7B7] hover:bg-[#10B981] hover:text-[#0A0D12] font-mono-tech text-[11px] font-extrabold flex flex-col items-center gap-1 cursor-pointer"
          >
            <Disc3 className="w-4 h-4" />
            <span>和弦切入</span>
          </button>
        </div>
      </div>
    </div>
  );
}
