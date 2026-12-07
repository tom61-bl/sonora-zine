import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Square, Volume2, Sparkles, Layers } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  markSourceStopped,
  playToneVoice,
  registerStopHandler,
  type TimbreType,
} from '../../lib/audioEngine';

type BachTimbre = 'piano' | 'harpsichord' | 'organ';

const TIMBRE_OPTIONS: { id: BachTimbre; label: string; sub: string }[] = [
  { id: 'harpsichord', label: '羽管键琴', sub: '巴洛克拨弦' },
  { id: 'organ', label: '教堂管风琴', sub: '圣托马斯庄严' },
  { id: 'piano', label: '施坦威钢琴', sub: '现代清晰颗粒' },
];

/**
 * Cover interactive ritual: plays Bach's immortal B-A-C-H cryptogram
 * (German notation: Bb - A - C - B natural) on real sampled organ/harpsichord/piano.
 */
export function BachSignatureButton() {
  const [timbre, setTimbre] = useState<BachTimbre>('organ');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setActiveIdx(null);
  }, []);

  useEffect(() => {
    return registerStopHandler('issue06-bach-monogram', clearTimers);
  }, [clearTimers]);

  const letters = [
    { letter: 'B', note: 'Bb4', pitch: '降 B', bass: 'G2' },
    { letter: 'A', note: 'A4', pitch: 'A', bass: 'F#2' },
    { letter: 'C', note: 'C5', pitch: 'C', bass: 'E2' },
    { letter: 'H', note: 'B4', pitch: '还原 B', bass: 'G2' },
  ];

  const playMonogram = async () => {
    clearTimers();
    setLoading(true);
    await ensureAudioUnlocked();
    await ensureInstrumentFast(timbre as TimbreType);
    setLoading(false);

    activateSource(
      'issue06-bach-monogram',
      {
        label: `B-A-C-H 音乐签名 · ${TIMBRE_OPTIONS.find((t) => t.id === timbre)?.label}`,
        emotion: 'BWV 1080',
        color: '#C99A49',
      },
      3600
    );

    const stepMs = 560;
    letters.forEach((item, idx) => {
      const jitter = (idx % 2 === 0 ? -8 : 8);
      const tId = window.setTimeout(() => {
        setActiveIdx(idx);
        const dur = idx === 3 ? 1.15 : 0.68;
        const vel = 0.78 + (idx === 3 ? 0.14 : idx * 0.03);
        playToneVoice(item.note, timbre, 0, dur, vel);
        playToneVoice(item.bass, timbre, 0.015, dur * 1.1, vel * 0.72);
      }, Math.max(0, idx * stepMs + jitter));
      timersRef.current.push(tId);
    });

    const resolveId = window.setTimeout(() => {
      setActiveIdx(null);
      playToneVoice(['D3', 'A3', 'D4', 'F#4'], timbre, 0, 1.35, 0.84);
    }, letters.length * stepMs + 120);
    timersRef.current.push(resolveId);
  };

  return (
    <div className="mt-7 rounded-[2rem] bg-black/35 backdrop-blur-md p-4 sm:p-5 text-[#F3ECE0] shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#E5B85C]" />
          <span className="font-mono-tech text-[11px] tracking-widest uppercase text-[#E5B85C]">
            B-A-C-H 签名动机 · 真实乐器直听
          </span>
        </div>
        <div className="flex items-center gap-1 bg-white/10 p-1 rounded-full">
          {TIMBRE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onPointerDown={() => setTimbre(opt.id)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors touch-manipulation cursor-pointer ${
                timbre === opt.id
                  ? 'bg-[#C99A49] text-[#17222D]'
                  : 'text-[#F3ECE0]/75 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="button"
          onClick={playMonogram}
          className="tactile-btn shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#C99A49] to-[#E5B85C] text-[#17222D] font-extrabold text-sm shadow-lg cursor-pointer touch-manipulation"
        >
          <Play className="w-4 h-4 fill-current" />
          {loading ? '载入实录音色…' : '奏响巴赫密码'}
        </button>

        <div className="grid grid-cols-4 gap-2 flex-1">
          {letters.map((item, idx) => {
            const isLit = activeIdx === idx;
            return (
              <div
                key={item.letter}
                className={`rounded-2xl px-2 py-2 text-center transition-all duration-200 ${
                  isLit
                    ? 'bg-[#E5B85C] text-[#17222D] scale-105 shadow-lg'
                    : 'bg-white/10 text-[#F3ECE0]'
                }`}
              >
                <div className="font-editorial font-black text-2xl leading-none">{item.letter}</div>
                <div className="font-mono-tech text-[10px] opacity-80 mt-1">{item.pitch}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ==================== 4-VOICE FUGUE COUNTERPOINT VISUALIZER ==================== */

interface FugueNote {
  step: number; // 0..31 (eighth-note grid)
  len: number; // in steps
  note: string;
  pitchY: number; // 0 (low) to 100 (high) inside voice lane
  role: 'subject' | 'answer' | 'counter' | 'stretto';
}

interface VoiceTrack {
  id: 'soprano' | 'alto' | 'tenor' | 'bass';
  name: string;
  en: string;
  entryStep: number;
  roleLabel: string;
  color: string;
  glow: string;
  notes: FugueNote[];
}

// Authentic C-minor / baroque 4-voice fugue exposition architecture (32 eighth-note steps)
// Entry order: Alto (Subject, step 0) -> Soprano (Answer at 5th, step 8) -> Tenor (Subject, step 16) -> Bass (Stretto Answer, step 22)
const FUGUE_VOICES: VoiceTrack[] = [
  {
    id: 'soprano',
    name: '高音声部',
    en: 'SOPRANO',
    entryStep: 8,
    roleLabel: '第 2 进场 · 属调答题',
    color: '#E5B85C',
    glow: 'rgba(229, 184, 92, 0.45)',
    notes: [
      { step: 8, len: 2, note: 'G5', pitchY: 72, role: 'answer' },
      { step: 10, len: 1, note: 'F#5', pitchY: 64, role: 'answer' },
      { step: 11, len: 1, note: 'G5', pitchY: 72, role: 'answer' },
      { step: 12, len: 2, note: 'D5', pitchY: 42, role: 'answer' },
      { step: 14, len: 2, note: 'Eb5', pitchY: 50, role: 'answer' },
      { step: 16, len: 2, note: 'C5', pitchY: 32, role: 'counter' },
      { step: 18, len: 2, note: 'D5', pitchY: 44, role: 'counter' },
      { step: 20, len: 2, note: 'Eb5', pitchY: 52, role: 'counter' },
      { step: 22, len: 2, note: 'F5', pitchY: 60, role: 'counter' },
      { step: 24, len: 2, note: 'G5', pitchY: 76, role: 'stretto' },
      { step: 26, len: 1, note: 'F#5', pitchY: 66, role: 'stretto' },
      { step: 27, len: 1, note: 'G5', pitchY: 76, role: 'stretto' },
      { step: 28, len: 2, note: 'C6', pitchY: 92, role: 'stretto' },
      { step: 30, len: 2, note: 'B5', pitchY: 84, role: 'stretto' },
    ],
  },
  {
    id: 'alto',
    name: '中音声部',
    en: 'ALTO',
    entryStep: 0,
    roleLabel: '第 1 进场 · 独唱主题',
    color: '#67B0D1',
    glow: 'rgba(103, 176, 209, 0.45)',
    notes: [
      { step: 0, len: 2, note: 'C5', pitchY: 74, role: 'subject' },
      { step: 2, len: 1, note: 'B4', pitchY: 64, role: 'subject' },
      { step: 3, len: 1, note: 'C5', pitchY: 74, role: 'subject' },
      { step: 4, len: 2, note: 'G4', pitchY: 40, role: 'subject' },
      { step: 6, len: 2, note: 'Ab4', pitchY: 50, role: 'subject' },
      { step: 8, len: 2, note: 'G4', pitchY: 42, role: 'counter' },
      { step: 10, len: 2, note: 'A4', pitchY: 54, role: 'counter' },
      { step: 12, len: 2, note: 'B4', pitchY: 64, role: 'counter' },
      { step: 14, len: 2, note: 'C5', pitchY: 74, role: 'counter' },
      { step: 16, len: 2, note: 'Ab4', pitchY: 50, role: 'counter' },
      { step: 18, len: 2, note: 'G4', pitchY: 40, role: 'counter' },
      { step: 20, len: 2, note: 'F4', pitchY: 28, role: 'counter' },
      { step: 22, len: 2, note: 'Eb4', pitchY: 20, role: 'counter' },
      { step: 24, len: 2, note: 'D4', pitchY: 16, role: 'stretto' },
      { step: 26, len: 2, note: 'Eb4', pitchY: 24, role: 'stretto' },
      { step: 28, len: 2, note: 'G4', pitchY: 44, role: 'stretto' },
      { step: 30, len: 2, note: 'G4', pitchY: 44, role: 'stretto' },
    ],
  },
  {
    id: 'tenor',
    name: '次中音部',
    en: 'TENOR',
    entryStep: 16,
    roleLabel: '第 3 进场 · 原调回归',
    color: '#D97A54',
    glow: 'rgba(217, 122, 84, 0.45)',
    notes: [
      { step: 16, len: 2, note: 'C4', pitchY: 72, role: 'subject' },
      { step: 18, len: 1, note: 'B3', pitchY: 62, role: 'subject' },
      { step: 19, len: 1, note: 'C4', pitchY: 72, role: 'subject' },
      { step: 20, len: 2, note: 'G3', pitchY: 38, role: 'subject' },
      { step: 22, len: 2, note: 'Ab3', pitchY: 48, role: 'subject' },
      { step: 24, len: 2, note: 'B3', pitchY: 60, role: 'stretto' },
      { step: 26, len: 2, note: 'C4', pitchY: 72, role: 'stretto' },
      { step: 28, len: 2, note: 'Eb4', pitchY: 86, role: 'stretto' },
      { step: 30, len: 2, note: 'D4', pitchY: 78, role: 'stretto' },
    ],
  },
  {
    id: 'bass',
    name: '低音声部',
    en: 'BASS',
    entryStep: 22,
    roleLabel: '第 4 进场 · 密接和应',
    color: '#72B087',
    glow: 'rgba(114, 176, 135, 0.45)',
    notes: [
      { step: 22, len: 2, note: 'G3', pitchY: 76, role: 'stretto' },
      { step: 24, len: 1, note: 'F#3', pitchY: 64, role: 'stretto' },
      { step: 25, len: 1, note: 'G3', pitchY: 76, role: 'stretto' },
      { step: 26, len: 2, note: 'D3', pitchY: 40, role: 'stretto' },
      { step: 28, len: 2, note: 'C3', pitchY: 26, role: 'stretto' },
      { step: 30, len: 2, note: 'G2', pitchY: 14, role: 'stretto' },
    ],
  },
];

const STAGES = [
  { id: 'subject', label: '01 主题独白', range: [0, 7] as const, desc: '中音声部独自唱出核心乐思，像教堂穹顶落下的第一根石柱。' },
  { id: 'answer', label: '02 属调答题', range: [8, 15] as const, desc: '高音声部高五度模仿进入，中音立刻转为对题丝带与其缠绕。' },
  { id: 'woven', label: '03 三声部织锦', range: [16, 21] as const, desc: '次中音带着原调主题沉入中低音区，三条独立旋律同时呼吸。' },
  { id: 'stretto', label: '04 密接和应', range: [22, 31] as const, desc: '不等次中音唱完，低音部提前追入，四条声部在终止式前推向高潮。' },
];

export default function FugueVoiceVisualizer() {
  const [timbre, setTimbre] = useState<BachTimbre>('harpsichord');
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [muted, setMuted] = useState<Record<string, boolean>>({});
  const timersRef = useRef<number[]>([]);

  const stopPlayback = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setIsPlaying(false);
    setCurrentStep(-1);
    markSourceStopped('issue06-fugue-visualizer');
  }, []);

  useEffect(() => {
    return registerStopHandler('issue06-fugue-visualizer', stopPlayback);
  }, [stopPlayback]);

  const activeStage =
    currentStep < 0
      ? STAGES[0]
      : STAGES.find((s) => currentStep >= s.range[0] && currentStep <= s.range[1]) ?? STAGES[3];

  const playFromStep = async (startStep = 0) => {
    stopPlayback();
    setLoading(true);
    await ensureAudioUnlocked();
    await ensureInstrumentFast(timbre as TimbreType);
    setLoading(false);

    const stepMs = timbre === 'organ' ? 310 : timbre === 'harpsichord' ? 255 : 275;
    const totalSteps = 32;
    const totalMs = (totalSteps - startStep) * stepMs + 950;

    activateSource(
      'issue06-fugue-visualizer',
      {
        label: `四声部赋格交织 · ${TIMBRE_OPTIONS.find((t) => t.id === timbre)?.label}`,
        emotion: 'FUGUE',
        color: '#67B0D1',
      },
      totalMs
    );
    setIsPlaying(true);

    for (let s = startStep; s < totalSteps; s++) {
      const relative = s - startStep;
      const microRubato = s >= 28 ? (s - 27) * 18 : (s % 2 === 0 ? -6 : 6);
      const tId = window.setTimeout(() => {
        setCurrentStep(s);
        FUGUE_VOICES.forEach((voice) => {
          if (muted[voice.id]) return;
          const hit = voice.notes.find((n) => n.step === s);
          if (hit) {
            const beatAccent = s % 4 === 0 ? 0.92 : s % 2 === 0 ? 0.82 : 0.74;
            const roleBoost = hit.role === 'subject' || hit.role === 'answer' ? 0.06 : 0;
            const durSec = (hit.len * stepMs) / 1000 * (timbre === 'organ' ? 1.18 : 1.12);
            playToneVoice(hit.note, timbre, 0, durSec, Math.min(0.98, beatAccent + roleBoost));
          }
        });
      }, Math.max(0, relative * stepMs + microRubato));
      timersRef.current.push(tId);
    }

    const endId = window.setTimeout(() => {
      // Resolve with authentic C-minor cathedral cadence
      if (!muted.bass) playToneVoice('C2', timbre, 0, 1.4, 0.88);
      if (!muted.tenor) playToneVoice('G3', timbre, 0.01, 1.4, 0.8);
      if (!muted.alto) playToneVoice('Eb4', timbre, 0.02, 1.4, 0.82);
      if (!muted.soprano) playToneVoice('C5', timbre, 0.025, 1.45, 0.86);
      setIsPlaying(false);
      setCurrentStep(-1);
    }, (totalSteps - startStep) * stepMs + 120);
    timersRef.current.push(endId);
  };

  const toggleMute = (id: string) => {
    setMuted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Helper to build smooth cubic bezier ribbon path for each voice in SVG
  const buildRibbonPath = (notes: FugueNote[], laneTop: number, laneHeight: number) => {
    if (notes.length === 0) return '';
    const stepW = 860 / 32;
    const pts = notes.map((n) => ({
      x: 40 + (n.step + n.len * 0.45) * stepW,
      y: laneTop + laneHeight - (n.pitchY / 100) * (laneHeight - 14) - 7,
    }));
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const midX = (prev.x + cur.x) / 2;
      d += ` C ${midX.toFixed(1)} ${prev.y.toFixed(1)}, ${midX.toFixed(1)} ${cur.y.toFixed(1)}, ${cur.x.toFixed(1)} ${cur.y.toFixed(1)}`;
    }
    return d;
  };

  return (
    <div className="rounded-[2.2rem] bg-black/35 backdrop-blur-md p-5 sm:p-7 text-[#F3ECE0] shadow-2xl">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-widest uppercase text-[#E5B85C] mb-1.5">
            <Layers className="w-3.5 h-3.5" />
            INTERACTIVE CHART 01 · 四声部赋格织锦
          </div>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl text-white">
            看清四条声部如何依次进场、追逐与咬合
          </h3>
        </div>

        {/* Instrument Selector */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white/10 p-1 rounded-full self-start md:self-auto">
          {TIMBRE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setTimbre(opt.id);
                if (isPlaying) stopPlayback();
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer touch-manipulation ${
                timbre === opt.id
                  ? 'bg-[#E5B85C] text-[#17222D] shadow'
                  : 'text-[#F3ECE0]/75 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Play + Stage Jump Bar */}
      <div className="flex flex-wrap items-center gap-2.5 mb-5">
        <button
          type="button"
          onClick={() => (isPlaying ? stopPlayback() : playFromStep(0))}
          className={`tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-extrabold text-sm cursor-pointer touch-manipulation ${
            isPlaying
              ? 'bg-[#B85A3A] text-white'
              : 'bg-gradient-to-r from-[#C99A49] to-[#E5B85C] text-[#17222D]'
          }`}
        >
          {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          {loading ? '载入实录音色…' : isPlaying ? '停止织锦' : '完整演奏四声部呈示部'}
        </button>

        <div className="flex flex-wrap gap-1.5">
          {STAGES.map((st) => {
            const isCur = activeStage.id === st.id && currentStep >= 0;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => playFromStep(st.range[0])}
                className={`px-3 py-1.5 rounded-full font-mono-tech text-[11px] font-bold transition-all cursor-pointer touch-manipulation ${
                  isCur
                    ? 'bg-white text-[#17222D]'
                    : 'bg-white/10 text-[#F3ECE0]/80 hover:bg-white/20'
                }`}
              >
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Musicological Caption */}
      <div className="mb-5 rounded-2xl bg-gradient-to-r from-[#17222D]/90 to-[#3A2C1D]/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full bg-[#E5B85C]/20 text-[#E5B85C] font-mono-tech text-[11px] font-bold shrink-0">
            {activeStage.label}
          </span>
          <p className="text-xs sm:text-sm text-[#F3ECE0]/90">{activeStage.desc}</p>
        </div>
        <span className="font-mono-tech text-[11px] text-[#E5B85C]/80 shrink-0">
          {currentStep >= 0 ? `拍点 ${currentStep + 1} / 32` : '点击声部名可单独静音'}
        </span>
      </div>

      {/* DESKTOP SVG 4-Voice Counterpoint Ribbons */}
      <div className="hidden md:block relative rounded-3xl bg-[#101922]/85 p-4 overflow-hidden">
        <svg viewBox="0 0 920 340" className="w-full h-auto block" role="img" aria-label="四声部赋格交织丝带图">
          {/* Stage Vertical Zones */}
          {[
            { x: 40, w: 215, label: 'I. 主题' },
            { x: 255, w: 215, label: 'II. 答题 + 对题' },
            { x: 470, w: 161, label: 'III. 三声部织锦' },
            { x: 631, w: 269, label: 'IV. 密接和应 STRETTO' },
          ].map((z, idx) => (
            <g key={z.label}>
              <rect
                x={z.x}
                y={18}
                width={z.w}
                height={304}
                fill={idx % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(201,154,73,0.04)'}
                rx={12}
              />
              <text
                x={z.x + 10}
                y={34}
                fill="rgba(243,236,224,0.5)"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                {z.label}
              </text>
            </g>
          ))}

          {/* 4 Voice Lanes */}
          {FUGUE_VOICES.map((voice, vIdx) => {
            const laneTop = 46 + vIdx * 70;
            const laneHeight = 62;
            const isMuted = !!muted[voice.id];
            const pathD = buildRibbonPath(voice.notes, laneTop, laneHeight);
            const stepW = 860 / 32;

            return (
              <g key={voice.id} opacity={isMuted ? 0.22 : 1} className="transition-opacity duration-200">
                {/* Voice Label */}
                <text
                  x={12}
                  y={laneTop + 26}
                  fill={voice.color}
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {voice.en[0]}
                </text>

                {/* Glowing Under-Ribbon */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={voice.glow}
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Core Silk Ribbon */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={voice.color}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Note Nodes */}
                {voice.notes.map((n) => {
                  const cx = 40 + (n.step + n.len * 0.45) * stepW;
                  const cy = laneTop + laneHeight - (n.pitchY / 100) * (laneHeight - 14) - 7;
                  const isActive = currentStep >= n.step && currentStep < n.step + n.len;
                  return (
                    <circle
                      key={`${voice.id}-${n.step}`}
                      cx={cx}
                      cy={cy}
                      r={isActive ? 7.5 : n.role === 'subject' || n.role === 'answer' ? 4.2 : 3}
                      fill={isActive ? '#FFFFFF' : voice.color}
                      stroke={isActive ? voice.color : 'none'}
                      strokeWidth={isActive ? 3 : 0}
                    />
                  );
                })}
              </g>
            );
          })}

          {/* Playhead */}
          {currentStep >= 0 && (
            <line
              x1={40 + (currentStep + 0.5) * (860 / 32)}
              y1={20}
              x2={40 + (currentStep + 0.5) * (860 / 32)}
              y2={326}
              stroke="#E5B85C"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
          )}
        </svg>
      </div>

      {/* MOBILE VERTICAL COUNTERPOINT RIBBONS (Zero horizontal overflow on 390px) */}
      <div className="block md:hidden space-y-3">
        {FUGUE_VOICES.map((voice) => {
          const isMuted = !!muted[voice.id];
          const voiceActive =
            currentStep >= voice.entryStep &&
            !isMuted &&
            voice.notes.some((n) => currentStep >= n.step && currentStep < n.step + n.len);
          const progressPct =
            currentStep < voice.entryStep
              ? 0
              : Math.min(100, ((currentStep - voice.entryStep + 1) / (32 - voice.entryStep)) * 100);

          return (
            <div
              key={voice.id}
              className={`rounded-2xl p-3.5 transition-all ${
                voiceActive ? 'bg-white/15 scale-[1.01]' : 'bg-[#101922]/75'
              } ${isMuted ? 'opacity-40' : ''}`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: voice.color }}
                  />
                  <span className="font-bold text-sm text-white">{voice.name}</span>
                  <span className="font-mono-tech text-[10px] text-[#F3ECE0]/65">{voice.roleLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleMute(voice.id)}
                  className="px-2 py-0.5 rounded-full bg-white/10 font-mono-tech text-[10px] text-[#F3ECE0]"
                >
                  {isMuted ? '已静音' : '发声'}
                </button>
              </div>
              <div className="h-2.5 rounded-full bg-white/10 overflow-hidden relative">
                <div
                  className="h-full rounded-full transition-all duration-150"
                  style={{
                    marginLeft: `${(voice.entryStep / 32) * 100}%`,
                    width: `${((32 - voice.entryStep) / 32) * 100}%`,
                    backgroundColor: voice.color,
                    opacity: currentStep >= 0 ? 0.35 : 0.75,
                  }}
                />
                {currentStep >= voice.entryStep && (
                  <div
                    className="absolute top-0 bottom-0 rounded-full transition-all duration-150"
                    style={{
                      left: `${(voice.entryStep / 32) * 100}%`,
                      width: `${(((32 - voice.entryStep) / 32) * progressPct)}%`,
                      backgroundColor: voice.color,
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Voice Mixer Pills */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {FUGUE_VOICES.map((voice) => {
          const isMuted = !!muted[voice.id];
          return (
            <button
              key={voice.id}
              type="button"
              onClick={() => toggleMute(voice.id)}
              className={`rounded-2xl px-3.5 py-2.5 text-left transition-all cursor-pointer touch-manipulation ${
                isMuted
                  ? 'bg-white/5 opacity-45'
                  : 'bg-white/10 hover:bg-white/15'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-bold text-xs text-white">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: voice.color }} />
                  {voice.name}
                </span>
                <Volume2 className="w-3.5 h-3.5 opacity-60" />
              </div>
              <div className="font-mono-tech text-[10px] text-[#F3ECE0]/65 mt-1">
                {voice.roleLabel}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
