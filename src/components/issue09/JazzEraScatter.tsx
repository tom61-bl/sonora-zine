import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import { Play, Loader2, Compass, Sparkles } from 'lucide-react';
import {
  audioState,
  ensureAudioUnlocked,
  preloadInstruments,
  playToneVoice,
  activateSource,
  type TimbreType,
} from '../../lib/audioEngine';

interface EraNode {
  id: string;
  name: string;
  enName: string;
  years: string;
  x: number; // 0 (Groove) -> 100 (Freedom)
  y: number; // 0 (Accessible) -> 100 (Dense)
  mood: 'chill' | 'groove' | 'deep';
  color: string;
  entryPitch: string;
  dna: string;
  keyFigures: string;
  signatureAlbum: string;
  instruments: TimbreType[];
  motif: Array<{ time: number; notes: string | string[]; timbre: TimbreType; duration: number; velocity: number }>;
}

const JAZZ_ERAS: EraNode[] = [
  {
    id: 'new-orleans',
    name: '新奥尔良集体即兴',
    enName: 'NEW ORLEANS',
    years: '1910s—1920s',
    x: 18,
    y: 22,
    mood: 'groove',
    color: '#E6A83A',
    entryPitch: '街头铜管游行与欢快对位，充满热烈的聚会气息。',
    dna: '小号吹主旋律，单簧管在高音区盘旋装饰，长号在低音滑行托底，三支管乐同时即兴却井然有序。',
    keyFigures: 'Louis Armstrong · King Oliver · Sidney Bechet',
    signatureAlbum: 'Louis Armstrong — Hot Five & Hot Seven',
    instruments: ['clarinet', 'trumpet', 'acoustic_bass'],
    motif: [
      { time: 0.0, notes: 'C2', timbre: 'acoustic_bass', duration: 0.4, velocity: 0.86 },
      { time: 0.42, notes: 'G2', timbre: 'acoustic_bass', duration: 0.4, velocity: 0.82 },
      { time: 0.84, notes: 'C2', timbre: 'acoustic_bass', duration: 0.4, velocity: 0.86 },
      { time: 1.26, notes: 'G2', timbre: 'acoustic_bass', duration: 0.55, velocity: 0.84 },
      { time: 0.0, notes: 'E4', timbre: 'trumpet', duration: 0.35, velocity: 0.88 },
      { time: 0.42, notes: 'G4', timbre: 'trumpet', duration: 0.35, velocity: 0.9 },
      { time: 0.84, notes: 'A4', timbre: 'trumpet', duration: 0.32, velocity: 0.88 },
      { time: 1.22, notes: 'G4', timbre: 'trumpet', duration: 0.65, velocity: 0.86 },
      { time: 0.14, notes: 'C5', timbre: 'clarinet', duration: 0.22, velocity: 0.8 },
      { time: 0.38, notes: 'E5', timbre: 'clarinet', duration: 0.24, velocity: 0.84 },
      { time: 0.68, notes: 'D5', timbre: 'clarinet', duration: 0.22, velocity: 0.82 },
      { time: 0.94, notes: 'C5', timbre: 'clarinet', duration: 0.24, velocity: 0.84 },
      { time: 1.24, notes: 'E5', timbre: 'clarinet', duration: 0.65, velocity: 0.82 },
    ],
  },
  {
    id: 'swing',
    name: '大乐队摇摆',
    enName: 'SWING ERA',
    years: '1930s—1940s',
    x: 12,
    y: 16,
    mood: 'groove',
    color: '#F2B449',
    entryPitch: '最适合身体跟着晃动的黄金舞厅年代，旋律顺耳爽朗。',
    dna: '萨克斯声部与铜管声部像两支舰队来回呼应，精准编配的重复乐段让舞池里每个人都能立刻踩准摇摆节拍。',
    keyFigures: 'Duke Ellington · Count Basie · Benny Goodman',
    signatureAlbum: 'Duke Ellington — Ellington at Newport',
    instruments: ['alto_sax', 'trumpet', 'acoustic_bass', 'piano'],
    motif: [
      { time: 0.0, notes: 'Bb1', timbre: 'acoustic_bass', duration: 0.38, velocity: 0.88 },
      { time: 0.4, notes: 'D2', timbre: 'acoustic_bass', duration: 0.38, velocity: 0.82 },
      { time: 0.8, notes: 'F2', timbre: 'acoustic_bass', duration: 0.38, velocity: 0.86 },
      { time: 1.2, notes: 'G2', timbre: 'acoustic_bass', duration: 0.52, velocity: 0.88 },
      { time: 0.02, notes: ['D4', 'F4', 'Bb4'], timbre: 'alto_sax', duration: 0.28, velocity: 0.86 },
      { time: 0.46, notes: ['D4', 'F4', 'C5'], timbre: 'alto_sax', duration: 0.26, velocity: 0.88 },
      { time: 0.82, notes: ['F4', 'A4', 'D5'], timbre: 'trumpet', duration: 0.32, velocity: 0.9 },
      { time: 1.22, notes: ['D4', 'G4', 'Bb4'], timbre: 'piano', duration: 0.72, velocity: 0.78 },
    ],
  },
  {
    id: 'bebop',
    name: '咆哮革命',
    enName: 'BEBOP',
    years: '1940s—1950s',
    x: 56,
    y: 84,
    mood: 'deep',
    color: '#C43E2F',
    entryPitch: '爵士从舞厅跃升为高密度艺术音乐的转折点，速度凌厉、和声密集。',
    dna: '四五人小编制取代大乐队，每两拍就切换和弦，萨克斯与小号飙出高速锯齿状旋律线，考验乐手极限反应。',
    keyFigures: 'Charlie Parker · Dizzy Gillespie · Thelonious Monk',
    signatureAlbum: 'Charlie Parker — Bird and Diz',
    instruments: ['alto_sax', 'piano', 'acoustic_bass'],
    motif: [
      { time: 0.0, notes: 'D2', timbre: 'acoustic_bass', duration: 0.32, velocity: 0.88 },
      { time: 0.34, notes: 'A2', timbre: 'acoustic_bass', duration: 0.32, velocity: 0.84 },
      { time: 0.68, notes: 'G2', timbre: 'acoustic_bass', duration: 0.32, velocity: 0.88 },
      { time: 1.02, notes: 'C2', timbre: 'acoustic_bass', duration: 0.65, velocity: 0.9 },
      { time: 0.0, notes: 'A4', timbre: 'alto_sax', duration: 0.16, velocity: 0.88 },
      { time: 0.17, notes: 'C5', timbre: 'alto_sax', duration: 0.15, velocity: 0.9 },
      { time: 0.33, notes: 'E5', timbre: 'alto_sax', duration: 0.16, velocity: 0.94 },
      { time: 0.5, notes: 'G5', timbre: 'alto_sax', duration: 0.15, velocity: 0.92 },
      { time: 0.67, notes: 'F#5', timbre: 'alto_sax', duration: 0.16, velocity: 0.9 },
      { time: 0.84, notes: 'F5', timbre: 'alto_sax', duration: 0.16, velocity: 0.88 },
      { time: 1.02, notes: 'E5', timbre: 'alto_sax', duration: 0.58, velocity: 0.92 },
      { time: 0.34, notes: ['F3', 'Ab3', 'B3', 'E4'], timbre: 'piano', duration: 0.25, velocity: 0.78 },
      { time: 1.02, notes: ['E3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 0.65, velocity: 0.78 },
    ],
  },
  {
    id: 'cool-modal',
    name: '酷爵士与调式爵士',
    enName: 'COOL & MODAL',
    years: '1950s—1960s',
    x: 42,
    y: 28,
    mood: 'chill',
    color: '#2B6CE6',
    entryPitch: '深夜微醺、初入爵士大门的绝佳起点，克制、留白、空气感极强。',
    dna: '放慢速度、收起尖锐棱角，不再频繁换和弦，而是停在一片多利亚调式色彩里慢慢呼吸，让音色本身说话。',
    keyFigures: 'Miles Davis · Bill Evans · Chet Baker',
    signatureAlbum: 'Miles Davis — Kind of Blue (1959)',
    instruments: ['muted_trumpet', 'piano', 'acoustic_bass'],
    motif: [
      { time: 0.0, notes: 'D2', timbre: 'acoustic_bass', duration: 0.7, velocity: 0.82 },
      { time: 0.76, notes: 'A2', timbre: 'acoustic_bass', duration: 0.7, velocity: 0.78 },
      { time: 1.52, notes: 'D2', timbre: 'acoustic_bass', duration: 1.1, velocity: 0.84 },
      // Iconic So What Dorian chord voicing (quartal harmony!)
      { time: 0.18, notes: ['E3', 'A3', 'D4', 'G4', 'B4'], timbre: 'piano', duration: 0.52, velocity: 0.74 },
      { time: 0.76, notes: ['D3', 'G3', 'C4', 'F4', 'A4'], timbre: 'piano', duration: 0.95, velocity: 0.72 },
      { time: 0.44, notes: 'A4', timbre: 'muted_trumpet', duration: 0.45, velocity: 0.82 },
      { time: 0.98, notes: 'F4', timbre: 'muted_trumpet', duration: 0.5, velocity: 0.8 },
      { time: 1.56, notes: 'E4', timbre: 'muted_trumpet', duration: 1.0, velocity: 0.82 },
    ],
  },
  {
    id: 'hard-bop',
    name: '硬波普',
    enName: 'HARD BOP',
    years: '1950s—1960s',
    x: 30,
    y: 52,
    mood: 'groove',
    color: '#D98A2B',
    entryPitch: '蓝音唱片的标志之声，把布鲁斯的炽热汗味与福音律动灌进咆哮骨架。',
    dna: '比咆哮爵士更接地气、更有肌肉感，钢琴和声厚重有力，鼓点推动强烈，铜管齐奏像点燃酒吧的火花。',
    keyFigures: 'Art Blakey · Horace Silver · Cannonball Adderley',
    signatureAlbum: "Art Blakey & The Jazz Messengers — Moanin'",
    instruments: ['tenor_sax', 'piano', 'acoustic_bass'],
    motif: [
      { time: 0.0, notes: 'F2', timbre: 'acoustic_bass', duration: 0.42, velocity: 0.9 },
      { time: 0.44, notes: 'Ab2', timbre: 'acoustic_bass', duration: 0.42, velocity: 0.86 },
      { time: 0.88, notes: 'Bb2', timbre: 'acoustic_bass', duration: 0.42, velocity: 0.88 },
      { time: 1.32, notes: 'C2', timbre: 'acoustic_bass', duration: 0.72, velocity: 0.92 },
      { time: 0.02, notes: ['F3', 'Ab3', 'C4', 'Eb4'], timbre: 'piano', duration: 0.36, velocity: 0.84 },
      { time: 0.46, notes: ['F3', 'A3', 'C4', 'Eb4'], timbre: 'piano', duration: 0.36, velocity: 0.86 },
      { time: 0.92, notes: ['Eb3', 'G3', 'Bb3', 'D4'], timbre: 'piano', duration: 0.62, velocity: 0.84 },
      { time: 0.16, notes: 'C4', timbre: 'tenor_sax', duration: 0.28, velocity: 0.88 },
      { time: 0.48, notes: 'Eb4', timbre: 'tenor_sax', duration: 0.28, velocity: 0.92 },
      { time: 0.82, notes: 'F4', timbre: 'tenor_sax', duration: 0.34, velocity: 0.94 },
      { time: 1.24, notes: 'Ab4', timbre: 'tenor_sax', duration: 0.75, velocity: 0.9 },
    ],
  },
  {
    id: 'spiritual-free',
    name: '自由与精神爵士',
    enName: 'FREE & SPIRITUAL',
    years: '1960s—1970s',
    x: 88,
    y: 88,
    mood: 'deep',
    color: '#9B3D6B',
    entryPitch: '挣脱固定小节线与和弦套路，走向宗教祷告般的狂喜与灵魂风暴。',
    dna: '以持续低音或四音符咒语为核心，萨克斯在极高泛音区不断盘旋升腾，能量如海啸层层推进。',
    keyFigures: 'John Coltrane · Pharoah Sanders · Ornette Coleman',
    signatureAlbum: 'John Coltrane — A Love Supreme (1965)',
    instruments: ['tenor_sax', 'acoustic_bass', 'piano'],
    motif: [
      // Four-note A Love Supreme pentatonic chant motif (F - Ab - F - Bb)
      { time: 0.0, notes: 'F2', timbre: 'acoustic_bass', duration: 0.45, velocity: 0.92 },
      { time: 0.48, notes: 'Ab2', timbre: 'acoustic_bass', duration: 0.4, velocity: 0.88 },
      { time: 0.9, notes: 'F2', timbre: 'acoustic_bass', duration: 0.35, velocity: 0.88 },
      { time: 1.28, notes: 'Bb2', timbre: 'acoustic_bass', duration: 0.9, velocity: 0.94 },
      { time: 0.02, notes: 'F4', timbre: 'tenor_sax', duration: 0.42, velocity: 0.9 },
      { time: 0.48, notes: 'Ab4', timbre: 'tenor_sax', duration: 0.38, velocity: 0.94 },
      { time: 0.9, notes: 'F4', timbre: 'tenor_sax', duration: 0.32, velocity: 0.9 },
      { time: 1.28, notes: 'Bb4', timbre: 'tenor_sax', duration: 0.95, velocity: 0.96 },
      { time: 1.28, notes: ['F3', 'Bb3', 'Eb4', 'Ab4'], timbre: 'piano', duration: 0.95, velocity: 0.8 },
    ],
  },
  {
    id: 'fusion-modern',
    name: '融合与当代新爵士',
    enName: 'FUSION & MODERN',
    years: '1970s—NOW',
    x: 68,
    y: 48,
    mood: 'chill',
    color: '#1D7A8C',
    entryPitch: '跨界拥抱奇数拍、灵魂乐、嘻哈与室内乐色彩，属于今天的城市爵士。',
    dna: '把传统摇摆切分打散成更现代的碎拍与五拍律动，颤音琴、原声钢琴与萨克斯编织出冷冽而丰富的电影感。',
    keyFigures: 'Herbie Hancock · Robert Glasper · Kamasi Washington',
    signatureAlbum: 'Herbie Hancock — Head Hunters / Brad Mehldau Trio',
    instruments: ['vibraphone', 'piano', 'acoustic_bass'],
    motif: [
      { time: 0.0, notes: 'E2', timbre: 'acoustic_bass', duration: 0.55, velocity: 0.86 },
      { time: 0.62, notes: 'B2', timbre: 'acoustic_bass', duration: 0.45, velocity: 0.82 },
      { time: 1.12, notes: 'A2', timbre: 'acoustic_bass', duration: 0.75, velocity: 0.86 },
      { time: 0.0, notes: ['E3', 'G3', 'B3', 'F#4'], timbre: 'piano', duration: 0.62, velocity: 0.76 },
      { time: 0.66, notes: ['D3', 'F#3', 'A3', 'E4'], timbre: 'piano', duration: 0.62, velocity: 0.74 },
      { time: 1.32, notes: ['C3', 'E3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 0.9, velocity: 0.78 },
      { time: 0.14, notes: 'B4', timbre: 'vibraphone', duration: 0.35, velocity: 0.82 },
      { time: 0.52, notes: 'F#5', timbre: 'vibraphone', duration: 0.42, velocity: 0.86 },
      { time: 1.02, notes: 'E5', timbre: 'vibraphone', duration: 0.42, velocity: 0.84 },
      { time: 1.48, notes: 'D5', timbre: 'vibraphone', duration: 0.85, velocity: 0.82 },
    ],
  },
];

const MOOD_FILTERS: Array<{ id: 'all' | 'chill' | 'groove' | 'deep'; label: string }> = [
  { id: 'all', label: '全部七大流派' },
  { id: 'chill', label: '微醺放松入坑' },
  { id: 'groove', label: '摇摆律动入坑' },
  { id: 'deep', label: '高能烧脑入坑' },
];

export default function JazzEraScatter() {
  const audio = useStore(audioState);
  const [selectedId, setSelectedId] = useState<string>('cool-modal');
  const [moodFilter, setMoodFilter] = useState<'all' | 'chill' | 'groove' | 'deep'>('all');
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const activeEra = JAZZ_ERAS.find((e) => e.id === selectedId) ?? JAZZ_ERAS[3];
  const isPlayingEra = audio.isPlaying && audio.activeSourceId === `issue09-era-${activeEra.id}`;

  const playEraMotif = async (era: EraNode) => {
    setSelectedId(era.id);
    setLoadingId(era.id);
    await ensureAudioUnlocked();
    await preloadInstruments(era.instruments, 12000);
    setLoadingId(null);

    activateSource(
      `issue09-era-${era.id}`,
      {
        label: `流派原声坐标 · ${era.name} (${era.years})`,
        emotion: era.enName,
        color: era.color,
      },
      2700
    );

    era.motif.forEach((ev) => {
      playToneVoice(ev.notes, ev.timbre, ev.time, ev.duration * 1.18, ev.velocity);
    });
  };

  // Map 0..100 coordinates into SVG viewBox (560 x 360)
  const toSvgX = (x: number) => 64 + (x / 100) * 432;
  const toSvgY = (y: number) => 304 - (y / 100) * 248;

  return (
    <div className="rounded-[2rem] bg-[#0B162C]/85 backdrop-blur-md p-5 sm:p-8 text-[#F3EFE6] shadow-2xl">
      {/* Header & Mood Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F2B449] mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>INTERACTIVE LAB 02 · 7-ERA SONIC ATLAS</span>
          </div>
          <h3 className="font-editorial font-black text-2xl sm:text-4xl leading-tight">
            七大爵士流派双轴坐标地图
          </h3>
          <p className="text-xs sm:text-sm text-[#F3EFE6]/72 mt-1.5 max-w-2xl">
            横轴衡量从摇摆律动到自由实验的距离，纵轴衡量从轻松入耳到高密度烧脑的浓度。点选任意坐标点，直接听该流派最具辨识度的原声乐句。
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MOOD_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setMoodFilter(f.id)}
              className={`tactile-btn touch-manipulation px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                moodFilter === f.id
                  ? 'bg-[#F2B449] text-[#141416]'
                  : 'bg-white/8 text-[#F3EFE6]/75 hover:bg-white/15'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* SVG 2D Coordinate Scatter Map */}
        <div className="lg:col-span-7 rounded-3xl bg-[#070E1E]/90 p-3 sm:p-4">
          <svg
            viewBox="0 0 560 360"
            className="w-full h-auto select-none"
            role="img"
            aria-label="七大爵士流派双轴坐标图"
          >
            {/* Soft Quadrant Tints (No harsh Swiss grid) */}
            <rect x="64" y="56" width="216" height="124" rx="14" fill="#C43E2F" opacity="0.08" />
            <rect x="280" y="56" width="216" height="124" rx="14" fill="#9B3D6B" opacity="0.1" />
            <rect x="64" y="180" width="216" height="124" rx="14" fill="#F2B449" opacity="0.09" />
            <rect x="280" y="180" width="216" height="124" rx="14" fill="#2B6CE6" opacity="0.1" />

            {/* Subtle Center Axes */}
            <line x1="64" y1="180" x2="496" y2="180" stroke="#F3EFE6" strokeOpacity="0.18" strokeDasharray="4 6" />
            <line x1="280" y1="56" x2="280" y2="304" stroke="#F3EFE6" strokeOpacity="0.18" strokeDasharray="4 6" />

            {/* Axis Labels */}
            <text x="64" y="336" fill="#F2B449" fontSize="11" fontWeight="700" fontFamily="monospace">
              ← 摇摆律动 GROOVE
            </text>
            <text x="496" y="336" fill="#F2B449" fontSize="11" fontWeight="700" fontFamily="monospace" textAnchor="end">
              自由实验 FREEDOM →
            </text>
            <text x="280" y="34" fill="#F3EFE6" fillOpacity="0.72" fontSize="11" fontWeight="700" textAnchor="middle">
              ▲ 高密度烧脑 DENSE
            </text>
            <text x="280" y="324" fill="#F3EFE6" fillOpacity="0.55" fontSize="10" textAnchor="middle">
              ▼ 轻松入耳 ACCESSIBLE
            </text>

            {/* Historical Evolution Path */}
            <polyline
              fill="none"
              stroke="#F3EFE6"
              strokeOpacity="0.2"
              strokeWidth="1.5"
              strokeDasharray="3 5"
              points={JAZZ_ERAS.map((e) => `${toSvgX(e.x)},${toSvgY(e.y)}`).join(' ')}
            />

            {/* Interactive Era Dots */}
            {JAZZ_ERAS.map((era) => {
              const cx = toSvgX(era.x);
              const cy = toSvgY(era.y);
              const isSelected = era.id === activeEra.id;
              const isHighlighted = moodFilter === 'all' || era.mood === moodFilter;
              const labelOnLeft = era.x > 70;

              return (
                <g
                  key={era.id}
                  onClick={() => void playEraMotif(era)}
                  className="cursor-pointer"
                  opacity={isHighlighted ? 1 : 0.25}
                >
                  {isSelected && (
                    <circle cx={cx} cy={cy} r="22" fill={era.color} opacity="0.28" />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 12 : 9}
                    fill={era.color}
                    stroke="#F3EFE6"
                    strokeWidth={isSelected ? 3 : 1.5}
                  />
                  <text
                    x={labelOnLeft ? cx - 16 : cx + 16}
                    y={cy + 4}
                    textAnchor={labelOnLeft ? 'end' : 'start'}
                    fill="#F3EFE6"
                    fontSize={isSelected ? '13' : '11.5'}
                    fontWeight={isSelected ? '800' : '600'}
                  >
                    {era.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Mobile/Quick Era Pills */}
          <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-white/10">
            {JAZZ_ERAS.map((era) => {
              const selected = era.id === activeEra.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => void playEraMotif(era)}
                  className={`tactile-btn touch-manipulation px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                    selected
                      ? 'bg-[#F3EFE6] text-[#141416]'
                      : 'bg-white/7 text-[#F3EFE6]/78 hover:bg-white/14'
                  }`}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full mr-1.5"
                    style={{ backgroundColor: era.color }}
                  />
                  {era.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Dossier Card */}
        <div
          className="lg:col-span-5 rounded-3xl p-5 sm:p-6 flex flex-col justify-between"
          style={{
            background: `linear-gradient(155deg, ${activeEra.color}2E 0%, rgba(20, 20, 22, 0.92) 100%)`,
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span
                className="px-3 py-1 rounded-full font-mono-tech text-[11px] font-bold text-white"
                style={{ backgroundColor: activeEra.color }}
              >
                {activeEra.enName}
              </span>
              <span className="font-mono-tech text-xs text-[#F3EFE6]/65">{activeEra.years}</span>
            </div>

            <h4 className="font-editorial font-black text-2xl sm:text-3xl mb-2">{activeEra.name}</h4>
            <p className="text-sm font-semibold text-[#F2B449] leading-relaxed mb-4">
              {activeEra.entryPitch}
            </p>

            {/* Coordinate Meters */}
            <div className="space-y-2.5 mb-4">
              <div>
                <div className="flex justify-between font-mono-tech text-[10px] text-[#F3EFE6]/65 mb-1">
                  <span>摇摆律动</span>
                  <span>自由度 {activeEra.x}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${activeEra.x}%`, backgroundColor: activeEra.color }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-mono-tech text-[10px] text-[#F3EFE6]/65 mb-1">
                  <span>轻松入耳</span>
                  <span>信息密度 {activeEra.y}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${activeEra.y}%`, backgroundColor: '#F2B449' }}
                  />
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-[#F3EFE6]/85 mb-4">
              {activeEra.dna}
            </p>

            <div className="rounded-2xl bg-black/35 p-3.5 space-y-1.5 text-xs mb-5">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F3EFE6]/50 block">
                  代表人物
                </span>
                <span className="font-semibold text-[#F3EFE6]">{activeEra.keyFigures}</span>
              </div>
              <div className="pt-1">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F3EFE6]/50 block">
                  地标专辑
                </span>
                <span className="font-semibold text-[#F2B449]">{activeEra.signatureAlbum}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void playEraMotif(activeEra)}
            className="tactile-btn touch-manipulation w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-extrabold text-xs sm:text-sm text-white shadow-lg"
            style={{ backgroundColor: activeEra.color }}
          >
            {loadingId === activeEra.id ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>加载原声采样...</span>
              </>
            ) : (
              <>
                {isPlayingEra ? <Sparkles className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>听「{activeEra.name}」原声招牌乐句</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
