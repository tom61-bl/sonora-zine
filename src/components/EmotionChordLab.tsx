import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  markSourceStopped,
  playBassNote,
  playToneVoice,
  registerStopHandler,
  type TimbreType,
} from '../lib/audioEngine';

interface MoodDef {
  id: string;
  emoji: string;
  name: string;
  en: string;
  pillBg: string;
  waveColor: string;
  timbre: TimbreType;
  ratios: number[]; // harmonic ratios for real physical waveform visualization
  oneLiner: string;
  steps: { mel: string; chord: string[]; bass: string; label: string }[];
}

const MOODS: MoodDef[] = [
  {
    id: 'joy',
    emoji: '☀️',
    name: '阳光大调',
    en: 'MAJOR JOY',
    pillBg: '#F5D82B',
    waveColor: '#F5D82B',
    timbre: 'piano',
    ratios: [1, 1.25, 1.5], // 4:5:6 pure major triad
    oneLiner: '4:5:6 完美波峰对齐 → 大脑 0 阻力解码 = 像《蜜雪冰城》一样直给多巴胺！',
    steps: [
      { mel: 'C5', chord: ['C4', 'E4', 'G4'], bass: 'C2', label: 'C' },
      { mel: 'C5', chord: ['C4', 'E4', 'G4'], bass: 'C2', label: 'C' },
      { mel: 'G5', chord: ['C4', 'E4', 'G4'], bass: 'E2', label: 'C/E' },
      { mel: 'G5', chord: ['C4', 'E4', 'G4'], bass: 'E2', label: 'C/E' },
      { mel: 'A5', chord: ['F4', 'A4', 'C5'], bass: 'F2', label: 'F' },
      { mel: 'A5', chord: ['F4', 'A4', 'C5'], bass: 'F2', label: 'F' },
      { mel: 'G5', chord: ['G3', 'B3', 'D4'], bass: 'G2', label: 'G' },
      { mel: 'E5', chord: ['C4', 'E4', 'G4'], bass: 'C2', label: 'C' },
    ],
  },
  {
    id: 'minor',
    emoji: '🌧️',
    name: '雨夜小调',
    en: 'MINOR BLUE',
    pillBg: '#8CC5F2',
    waveColor: '#9ED2FF',
    timbre: 'strings',
    ratios: [1, 1.189, 1.5], // minor 3rd creates gentle beating wobble
    oneLiner: '仅仅降了半个音（E→Eb），声波开始微微颤抖 → 太阳瞬间落山，电影悲剧感拉满。',
    steps: [
      { mel: 'C5', chord: ['C4', 'Eb4', 'G4'], bass: 'C2', label: 'Cm' },
      { mel: 'C5', chord: ['C4', 'Eb4', 'G4'], bass: 'C2', label: 'Cm' },
      { mel: 'G5', chord: ['Eb4', 'G4', 'Bb4'], bass: 'Eb2', label: 'Eb' },
      { mel: 'G5', chord: ['Eb4', 'G4', 'Bb4'], bass: 'Eb2', label: 'Eb' },
      { mel: 'Ab5', chord: ['Ab3', 'C4', 'Eb4'], bass: 'Ab1', label: 'Ab' },
      { mel: 'Ab5', chord: ['F3', 'Ab3', 'C4'], bass: 'F2', label: 'Fm' },
      { mel: 'G5', chord: ['G3', 'B3', 'D4', 'F4'], bass: 'G2', label: 'G7' },
      { mel: 'Eb5', chord: ['C4', 'Eb4', 'G4'], bass: 'C2', label: 'Cm' },
    ],
  },
  {
    id: 'zen',
    emoji: '🎋',
    name: '东方五声',
    en: 'ZEN GUQIN',
    pillBg: '#A8E6A3',
    waveColor: '#BDF5B8',
    timbre: 'guqin',
    ratios: [1, 1.5, 2.0], // open fifth + octave
    oneLiner: '抽掉所有半音冲突，只留纯净五度与大段空白 → 山水画般的松弛呼吸感。',
    steps: [
      { mel: 'C5', chord: ['C4', 'G4'], bass: 'C2', label: '宫' },
      { mel: 'D5', chord: ['D4', 'A4'], bass: 'G2', label: '商' },
      { mel: 'G5', chord: ['C4', 'D4', 'G4'], bass: 'C2', label: '徵' },
      { mel: 'E5', chord: ['A3', 'E4', 'G4'], bass: 'A2', label: '角' },
      { mel: 'A5', chord: ['A3', 'D4', 'E4'], bass: 'D2', label: '羽' },
      { mel: 'G5', chord: ['G3', 'D4', 'E4'], bass: 'G2', label: '徵' },
      { mel: 'E5', chord: ['C4', 'G4', 'A4'], bass: 'A2', label: '角' },
      { mel: 'C5', chord: ['C4', 'D4', 'G4'], bass: 'C2', label: '归宫' },
    ],
  },
  {
    id: 'jazz',
    emoji: '🍸',
    name: '爵士微醺',
    en: 'JAZZ 9TH',
    pillBg: '#F9A8D4',
    waveColor: '#FBCFE8',
    timbre: 'rhodes',
    ratios: [1, 1.25, 1.5, 1.875, 2.25], // rich Maj9 shimmer
    oneLiner: '往上多叠两层七度/九度泛音 → 声波织出毛绒绒的复调层，深夜霓虹微醺味立刻出来！',
    steps: [
      { mel: 'C5', chord: ['C4', 'E4', 'G4', 'B4', 'D5'], bass: 'C2', label: 'Cmaj9' },
      { mel: 'B4', chord: ['C4', 'E4', 'G4', 'B4', 'D5'], bass: 'C2', label: 'Cmaj9' },
      { mel: 'G5', chord: ['A3', 'C#4', 'G4', 'B4'], bass: 'A2', label: 'A9' },
      { mel: 'G5', chord: ['A3', 'C#4', 'F4', 'G4'], bass: 'A2', label: 'A7b13' },
      { mel: 'A5', chord: ['D4', 'F4', 'A4', 'C5', 'E5'], bass: 'D2', label: 'Dm9' },
      { mel: 'A5', chord: ['D4', 'F4', 'A4', 'C5', 'E5'], bass: 'D2', label: 'Dm9' },
      { mel: 'G5', chord: ['G3', 'F4', 'A4', 'B4', 'E5'], bass: 'G2', label: 'G13' },
      { mel: 'E5', chord: ['C4', 'E4', 'G4', 'B4', 'D5'], bass: 'C2', label: 'Cmaj9' },
    ],
  },
];

const SOURCE_ID = 'emotion-chord-lab';

export default function EmotionChordLab() {
  const [idx, setIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(-1);
  const timers = useRef<number[]>([]);

  const mood = MOODS[idx];

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const stop = () => {
    clearTimers();
    setIsPlaying(false);
    setStep(-1);
    markSourceStopped(SOURCE_ID);
  };

  useEffect(() => {
    const off = registerStopHandler(SOURCE_ID, () => {
      clearTimers();
      setIsPlaying(false);
      setStep(-1);
    });
    return () => {
      clearTimers();
      off();
    };
  }, []);

  const playMood = async (targetIdx: number) => {
    setIdx(targetIdx);
    clearTimers();
    const audioCtx = await ensureAudioUnlocked();
    if (!audioCtx) return;

    const target = MOODS[targetIdx];
    const stepMs = target.id === 'joy' ? 390 : target.id === 'jazz' ? 490 : 510;
    const totalMs = stepMs * target.steps.length + 500;

    activateSource(
      SOURCE_ID,
      { label: `和弦声波实验 · ${target.name}`, emotion: target.en, color: '#EB4946' },
      totalMs
    );
    setIsPlaying(true);

    target.steps.forEach((s, i) => {
      const tid = window.setTimeout(() => {
        setStep(i);
        if (i % 2 === 0 || s.label !== target.steps[i - 1]?.label) {
          playToneVoice(s.chord, target.timbre, 0, 0.78, 0.8);
          playBassNote(s.bass, 0, 0.8, 0.75);
        }
        // Real Violin lead for Minor melancholy, Real Grand Piano lead for others!
        const leadTimbre = target.id === 'minor' ? 'violin' : target.id === 'zen' ? 'guqin' : 'piano';
        playToneVoice(s.mel, leadTimbre, 0, 0.42, 0.88);
      }, i * stepMs);
      timers.current.push(tid);
    });

    timers.current.push(
      window.setTimeout(() => {
        setIsPlaying(false);
        setStep(-1);
        markSourceStopped(SOURCE_ID);
      }, totalMs)
    );
  };

  // Compute real mathematical composite soundwave path
  const { combinedPath, individualPaths } = useMemo(() => {
    const W = 680;
    const H = 140;
    const mid = H / 2;
    const samples = 180;

    const ind = mood.ratios.map((ratio) => {
      const pts: string[] = [];
      for (let i = 0; i <= samples; i++) {
        const x = (i / samples) * W;
        const t = (i / samples) * Math.PI * 6;
        const y = mid - Math.sin(t * ratio) * 26;
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return pts.join(' ');
    });

    const comb: string[] = [];
    for (let i = 0; i <= samples; i++) {
      const x = (i / samples) * W;
      const t = (i / samples) * Math.PI * 6;
      const sum = mood.ratios.reduce((acc, r) => acc + Math.sin(t * r), 0) / mood.ratios.length;
      const y = mid - sum * 54;
      comb.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    return { combinedPath: comb.join(' '), individualPaths: ind };
  }, [mood]);

  return (
    <div className="space-y-6">
      {/* Playful Floating Mood Stickers (Clean 2x2 on mobile, free-flow on desktop!) */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
          {MOODS.map((m, i) => {
            const active = i === idx;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => playMood(i)}
                className={`tactile-btn inline-flex items-center justify-center sm:justify-start gap-2 px-4 sm:px-5 py-3 rounded-full font-extrabold text-sm sm:text-base cursor-pointer transition-all ${
                  active
                    ? 'scale-[1.03] sm:scale-105 ring-4 ring-white shadow-xl sm:-rotate-1'
                    : 'opacity-90 hover:opacity-100 hover:-translate-y-0.5'
                }`}
                style={{
                  backgroundColor: active ? m.pillBg : 'rgba(255,255,255,0.16)',
                  color: active ? '#171717' : '#FFFFFF',
                }}
              >
                <span className="text-lg">{m.emoji}</span>
                <span>{m.name}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => (isPlaying ? stop() : playMood(idx))}
          className="tactile-btn self-start sm:self-auto sm:ml-auto inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#171717] text-[#F5D82B] font-mono-tech text-xs font-bold cursor-pointer hover:scale-105"
        >
          {isPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          <span>{isPlaying ? '停止' : '重播当前情绪'}</span>
        </button>
      </div>

      {/* Physical Soundwave Chart (Translucent dark glass floating cleanly on red canvas) */}
      <div className="bg-[#171717]/88 backdrop-blur-md rounded-3xl p-5 sm:p-7 text-white shadow-2xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: mood.waveColor }} />
            <span className="font-mono-tech text-xs uppercase tracking-widest text-white/70">
              HARMONIC WAVEFORM · 真实谐波叠加波形图 ({mood.en})
            </span>
          </div>
          <span className="font-mono-tech text-xs text-white/60">
            频率比 {mood.ratios.map((r) => r.toFixed(2)).join(' : ')}
          </span>
        </div>

        <svg viewBox="0 0 680 140" className="w-full h-32 sm:h-40" role="img" aria-label="和弦情绪物理谐波波形图">
          <line x1="0" y1="70" x2="680" y2="70" stroke="white" strokeOpacity="0.12" strokeDasharray="4 4" />
          {/* Component sine waves */}
          {individualPaths.map((pts, i) => (
            <polyline
              key={i}
              fill="none"
              stroke={mood.waveColor}
              strokeOpacity="0.22"
              strokeWidth="1.5"
              points={pts}
            />
          ))}
          {/* Combined interference waveform */}
          <polyline
            fill="none"
            stroke={mood.waveColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            points={combinedPath}
          />
        </svg>

        {/* 8-Step Live Chord Pills */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mt-4">
          {mood.steps.map((s, i) => {
            const active = step === i;
            return (
              <div
                key={i}
                className="text-center py-2 rounded-xl font-mono-tech text-xs font-bold transition-all"
                style={{
                  backgroundColor: active ? mood.pillBg : 'rgba(255,255,255,0.08)',
                  color: active ? '#171717' : 'rgba(255,255,255,0.8)',
                  transform: active ? 'translateY(-4px) scale(1.06)' : 'none',
                }}
              >
                <div>{s.label}</div>
                <div className="text-[10px] opacity-65">{s.mel}</div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-sm sm:text-base font-medium text-white/95 leading-relaxed">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-xs font-extrabold text-[#171717] mr-2"
            style={{ backgroundColor: mood.pillBg }}
          >
            一眼看穿
          </span>
          {mood.oneLiner}
        </p>
      </div>
    </div>
  );
}
