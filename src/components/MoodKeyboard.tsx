import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  playToneVoice,
  type TimbreType,
} from '../lib/audioEngine';

interface KeyDef {
  note: string;
  label: string;
  keyHint: string;
  isBlack: boolean;
  pc: number;
}

// Clean full 1-octave keyboard (C4–C5: 8 wide white keys + 5 chunky black keys)
// Gives generous ~42px+ touch keys even on 375px mobile screens!
const KEYS: KeyDef[] = [
  { note: 'C4', label: 'C', keyHint: 'A', isBlack: false, pc: 0 },
  { note: 'C#4', label: 'C#', keyHint: 'W', isBlack: true, pc: 1 },
  { note: 'D4', label: 'D', keyHint: 'S', isBlack: false, pc: 2 },
  { note: 'Eb4', label: 'Eb', keyHint: 'E', isBlack: true, pc: 3 },
  { note: 'E4', label: 'E', keyHint: 'D', isBlack: false, pc: 4 },
  { note: 'F4', label: 'F', keyHint: 'F', isBlack: false, pc: 5 },
  { note: 'Gb4', label: 'Gb', keyHint: 'T', isBlack: true, pc: 6 },
  { note: 'G4', label: 'G', keyHint: 'G', isBlack: false, pc: 7 },
  { note: 'Ab4', label: 'Ab', keyHint: 'Y', isBlack: true, pc: 8 },
  { note: 'A4', label: 'A', keyHint: 'H', isBlack: false, pc: 9 },
  { note: 'Bb4', label: 'Bb', keyHint: 'U', isBlack: true, pc: 10 },
  { note: 'B4', label: 'B', keyHint: 'J', isBlack: false, pc: 11 },
  { note: 'C5', label: 'C5', keyHint: 'K', isBlack: false, pc: 0 },
];

const PC_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

const SCALES = [
  {
    id: 'pentatonic',
    name: '🎋 中国五声',
    color: '#2E7D32',
    pcs: [0, 2, 4, 7, 9],
    notes: ['C4', 'D4', 'E4', 'G4', 'A4', 'C5'],
    tip: '色轮上没有相邻半音 → 闭眼乱按都好听，自带山水留白！',
  },
  {
    id: 'blues',
    name: '🎷 布鲁斯蓝调',
    color: '#1D4ED8',
    pcs: [0, 3, 5, 6, 7, 10],
    notes: ['C4', 'Eb4', 'F4', 'Gb4', 'G4', 'Bb4', 'C5'],
    tip: '多了一颗叛逆的蓝调音 Gb → 爵士、摇滚、R&B 灵魂开关。',
  },
  {
    id: 'major',
    name: '☀️ 阳光大调',
    color: '#D93829',
    pcs: [0, 2, 4, 5, 7, 9, 11],
    notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
    tip: '全部白键，明亮确定，最经典的阳光情绪画布。',
  },
  {
    id: 'minor',
    name: '🌧️ 浪漫小调',
    color: '#7C3AED',
    pcs: [0, 2, 3, 5, 7, 8, 10],
    notes: ['C4', 'D4', 'Eb4', 'F4', 'G4', 'Ab4', 'Bb4', 'C5'],
    tip: 'Eb / Ab / Bb 三个暗色键点亮 → 深夜独白与抒情悲歌。',
  },
];

const TIMBRES: { id: TimbreType; label: string }[] = [
  { id: 'piano', label: '🎹 施坦威钢琴' },
  { id: 'violin', label: '🎻 小提琴' },
  { id: 'guqin', label: '🎋 东方拨弦' },
  { id: 'rhodes', label: '🍸 爵士电钢' },
  { id: 'brass', label: '🎺 交响圆号' },
];

export default function MoodKeyboard() {
  const [scaleIdx, setScaleIdx] = useState(0);
  const [timbre, setTimbre] = useState<TimbreType>('piano');
  const [pressedNote, setPressedNote] = useState<string | null>(null);

  const scale = SCALES[scaleIdx];

  const triggerNote = async (note: string) => {
    setPressedNote(note);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) return;
    playToneVoice(note, timbre, 0, 0.55, 0.85);
    activateSource(
      'mood-keyboard',
      { label: `音阶色轮弹奏 · ${note} (${scale.name})`, emotion: 'PLAY', color: scale.color },
      1100
    );
    window.setTimeout(() => {
      setPressedNote((curr) => (curr === note ? null : curr));
    }, 220);
  };

  const auditionScale = async () => {
    const ctx = await ensureAudioUnlocked();
    if (!ctx) return;
    activateSource(
      'mood-keyboard-demo',
      { label: `音阶示范 · ${scale.name}`, emotion: 'SCALE', color: scale.color },
      scale.notes.length * 210 + 600
    );
    scale.notes.forEach((n, idx) => {
      window.setTimeout(() => {
        setPressedNote(n);
        playToneVoice(n, timbre, 0, idx === scale.notes.length - 1 ? 0.9 : 0.38, 0.85);
      }, idx * 200);
    });
    window.setTimeout(() => setPressedNote(null), scale.notes.length * 200 + 300);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const found = KEYS.find((k) => k.keyHint === e.key.toUpperCase());
      if (found) triggerNote(found.note);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [timbre, scaleIdx]);

  const whiteKeys = KEYS.filter((k) => !k.isBlack);
  const blackKeys = KEYS.filter((k) => k.isBlack);
  // Exact boundary centers for 8 white keys (each 12.5% wide), black key width = 8.4%
  const blackPos: Record<string, number> = {
    'C#4': 8.3,
    Eb4: 20.8,
    Gb4: 45.8,
    Ab4: 58.3,
    Bb4: 70.8,
  };

  // 12-Tone Pitch Wheel SVG
  const cx = 96;
  const cy = 96;
  const r = 72;
  const wheelNodes = PC_NAMES.map((name, pc) => {
    const ang = (pc / 12) * Math.PI * 2 - Math.PI / 2;
    return {
      pc,
      name,
      x: cx + Math.cos(ang) * r,
      y: cy + Math.sin(ang) * r,
      inScale: scale.pcs.includes(pc),
    };
  });
  const polyPts = wheelNodes
    .filter((n) => n.inScale)
    .map((n) => `${n.x.toFixed(1)},${n.y.toFixed(1)}`)
    .join(' ');

  return (
    <div className="space-y-5">
      {/* Floating Pills + Timbre Switch */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
          {SCALES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScaleIdx(i)}
              className="tactile-btn px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer shadow-sm transition-all"
              style={{
                backgroundColor: i === scaleIdx ? s.color : 'rgba(255,255,255,0.78)',
                color: i === scaleIdx ? '#FFFFFF' : '#171717',
              }}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {TIMBRES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTimbre(t.id)}
              className={`px-2.5 py-1.5 rounded-full text-xs font-mono-tech font-bold cursor-pointer transition-colors ${
                timbre === t.id ? 'bg-[#171717] text-white' : 'bg-white/70 text-[#171717] hover:bg-white'
              }`}
            >
              {t.label}
            </button>
          ))}
          <button
            type="button"
            onClick={auditionScale}
            className="tactile-btn ml-auto sm:ml-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-bold text-white cursor-pointer shadow-sm"
            style={{ backgroundColor: scale.color }}
          >
            <Sparkles className="w-3.5 h-3.5" /> 试听音阶
          </button>
        </div>
      </div>

      {/* Airy Layout: Left = 12-Tone Pitch Circle Chart | Right = Touch-Ready Playable Keyboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
        {/* 12-Tone Pitch Wheel Chart */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <svg viewBox="0 0 192 192" className="w-44 h-44 sm:w-48 sm:h-48" role="img" aria-label="十二音阶色轮图">
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#171717" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="3 4" />
            <polygon points={polyPts} fill={scale.color} fillOpacity="0.16" stroke={scale.color} strokeWidth="2.5" strokeLinejoin="round" />
            {wheelNodes.map((n) => (
              <g key={n.pc}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={n.inScale ? 11.5 : 5}
                  fill={n.inScale ? scale.color : 'rgba(23,23,23,0.18)'}
                />
                {n.inScale && (
                  <text
                    x={n.x}
                    y={n.y + 3.5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    {n.name}
                  </text>
                )}
              </g>
            ))}
            <text x={cx} y={cy + 4} textAnchor="middle" fill="#171717" fontSize="11.5" fontWeight="800">
              {scale.pcs.length} / 12 音
            </text>
          </svg>
          <p className="text-xs text-center text-[#383633] max-w-xs leading-relaxed">{scale.tip}</p>
        </div>

        {/* Playable 8-Key Touch Keyboard */}
        <div className="lg:col-span-8">
          <div className="relative h-44 sm:h-52 select-none touch-none bg-white/65 backdrop-blur-sm p-2.5 sm:p-3 rounded-3xl shadow-lg">
            <div className="grid grid-cols-8 h-full gap-1 sm:gap-1.5">
              {whiteKeys.map((k) => {
                const inScale = scale.pcs.includes(k.pc);
                const active = pressedNote === k.note;
                return (
                  <button
                    key={k.note}
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      triggerNote(k.note);
                    }}
                    className="relative h-full rounded-b-2xl rounded-t-md flex flex-col justify-end items-center pb-2.5 transition-all cursor-pointer shadow-xs"
                    style={{
                      backgroundColor: active ? scale.color : inScale ? '#FFFFFF' : 'rgba(23,23,23,0.06)',
                      color: active ? '#FFFFFF' : '#171717',
                      transform: active ? 'translateY(3px)' : 'none',
                    }}
                  >
                    {inScale && (
                      <span
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full mb-1.5"
                        style={{ backgroundColor: active ? '#FFFFFF' : scale.color }}
                      />
                    )}
                    <span className="font-mono-tech text-xs font-bold">{k.label}</span>
                    <span className="hidden sm:inline font-mono-tech text-[9px] opacity-40 mt-0.5">{k.keyHint}</span>
                  </button>
                );
              })}
            </div>

            {blackKeys.map((k) => {
              const inScale = scale.pcs.includes(k.pc);
              const active = pressedNote === k.note;
              return (
                <button
                  key={k.note}
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    triggerNote(k.note);
                  }}
                  style={{
                    left: `${blackPos[k.note]}%`,
                    backgroundColor: active ? scale.color : '#171717',
                    transform: active ? 'translateY(3px)' : 'none',
                  }}
                  className="absolute top-2.5 sm:top-3 w-[8.4%] h-[54%] rounded-b-xl text-white flex flex-col justify-end items-center pb-2 z-10 shadow-md cursor-pointer transition-all"
                >
                  {inScale && (
                    <span
                      className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full mb-1"
                      style={{ backgroundColor: active ? '#FFFFFF' : scale.color }}
                    />
                  )}
                  <span className="font-mono-tech text-[9px] sm:text-[10px] opacity-85">{k.label}</span>
                </button>
              );
            })}
          </div>
          <div className="text-right font-hand text-lg sm:text-xl text-[#D93829] mt-1.5 pr-2">
            <span className="sm:hidden">↑ 伸出手指，直接点亮色圆点弹奏！</span>
            <span className="hidden sm:inline">↑ 直接点琴键或按电脑 A–K 键弹一首！</span>
          </div>
        </div>
      </div>
    </div>
  );
}
