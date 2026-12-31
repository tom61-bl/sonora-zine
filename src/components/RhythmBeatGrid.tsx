import React, { useEffect, useRef, useState } from 'react';
import { Play, Square, RotateCcw } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  markSourceStopped,
  playDrum,
  registerStopHandler,
} from '../lib/audioEngine';

interface Preset {
  id: string;
  name: string;
  shapeName: string;
  stepsCount: number;
  bpm: number;
  swing: number;
  tip: string;
  grid: boolean[][];
}

const PRESETS: Preset[] = [
  {
    id: 'pop',
    name: '4/4 流行摇滚',
    shapeName: '对称十字',
    stepsCount: 8,
    bpm: 112,
    swing: 0,
    tip: '底鼓在 12 点与 6 点完美对称，军鼓在 3 点与 9 点——像走路一样自然稳健！',
    grid: [
      [true, false, false, false, true, false, false, false],
      [false, false, true, false, false, false, true, false],
      [true, true, true, true, true, true, true, true],
      [false, false, false, false, false, false, true, false],
    ],
  },
  {
    id: 'swing',
    name: '爵士 Swing',
    shapeName: '偏心摇摆',
    stepsCount: 8,
    bpm: 120,
    swing: 0.34,
    tip: '看时钟上的偶数点被悄悄“推歪”了 34%——这就是爵士浑身松弛起舞的秘密！',
    grid: [
      [true, false, false, false, true, false, false, false],
      [false, false, false, true, false, false, false, false],
      [true, false, true, true, true, false, true, true],
      [false, false, true, false, false, false, true, false],
    ],
  },
  {
    id: 'funk',
    name: 'Funk 切分',
    shapeName: '不规则飞镖',
    stepsCount: 8,
    bpm: 106,
    swing: 0.08,
    tip: '故意踩在反拍空隙上！几何多边形瞬间歪成一枚尖锐飞镖，听着就想抖腿。',
    grid: [
      [true, false, false, true, false, true, false, false],
      [false, false, true, false, false, false, true, false],
      [true, true, false, true, true, true, false, true],
      [false, false, true, false, false, false, true, true],
    ],
  },
  {
    id: 'five',
    name: '5/4 奇数拍',
    shapeName: '奇异五芒',
    stepsCount: 10,
    bpm: 136,
    swing: 0.24,
    tip: '圆盘分裂成 10 格（3+2 拍）！像爵士神曲《Take Five》那样悬浮失重。',
    grid: [
      [true, false, false, false, false, false, true, false, false, false],
      [false, false, false, true, false, false, false, false, true, false],
      [true, false, true, true, false, true, true, false, true, false],
      [false, false, false, false, false, false, true, false, false, false],
    ],
  },
];

const TRACKS = [
  { name: '底鼓', id: 'kick' as const, color: '#F5D82B' },
  { name: '军鼓', id: 'snare' as const, color: '#FF7A59' },
  { name: '踩镲', id: 'hihat' as const, color: '#93C5FD' },
  { name: '拍手', id: 'clap' as const, color: '#F9A8D4' },
];

const SOURCE_ID = 'rhythm-beat-grid';

export default function RhythmBeatGrid() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [grid, setGrid] = useState<boolean[][]>(() => PRESETS[0].grid.map((r) => [...r]));
  const [stepsCount, setStepsCount] = useState(PRESETS[0].stepsCount);
  const [bpm, setBpm] = useState(PRESETS[0].bpm);
  const [swing, setSwing] = useState(PRESETS[0].swing);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  const gridRef = useRef(grid);
  const bpmRef = useRef(bpm);
  const swingRef = useRef(swing);
  const stepsCountRef = useRef(stepsCount);
  const playingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const stepIdxRef = useRef(0);

  gridRef.current = grid;
  bpmRef.current = bpm;
  swingRef.current = swing;
  stepsCountRef.current = stepsCount;

  const stopLoop = () => {
    playingRef.current = false;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
    setCurrentStep(-1);
    markSourceStopped(SOURCE_ID);
  };

  useEffect(() => {
    const off = registerStopHandler(SOURCE_ID, () => {
      playingRef.current = false;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setIsPlaying(false);
      setCurrentStep(-1);
    });
    return () => {
      stopLoop();
      off();
    };
  }, []);

  const nextTick = () => {
    if (!playingRef.current) return;
    const total = stepsCountRef.current;
    const step = stepIdxRef.current % total;
    setCurrentStep(step);

    const g = gridRef.current;
    if (g[0][step]) playDrum('kick');
    if (g[1][step]) playDrum('snare');
    if (g[2][step]) playDrum('hihat');
    if (g[3][step]) playDrum('clap');

    const baseMs = (60 / bpmRef.current / 2) * 1000;
    const sw = swingRef.current;
    const delay = step % 2 === 0 ? baseMs * (1 + sw) : baseMs * (1 - sw);

    stepIdxRef.current = (step + 1) % total;
    timerRef.current = window.setTimeout(nextTick, Math.max(85, delay));
  };

  const togglePlay = async () => {
    if (playingRef.current) {
      stopLoop();
      return;
    }
    await ensureAudioUnlocked();
    playingRef.current = true;
    stepIdxRef.current = 0;
    setIsPlaying(true);
    activateSource(SOURCE_ID, {
      label: `环形节奏时钟 · ${PRESETS[presetIdx].name}`,
      emotion: 'GROOVE',
      color: '#528725',
    });
    nextTick();
  };

  const selectPreset = async (i: number) => {
    const p = PRESETS[i];
    setPresetIdx(i);
    setStepsCount(p.stepsCount);
    setGrid(p.grid.map((r) => [...r]));
    setBpm(p.bpm);
    setSwing(p.swing);
    stepIdxRef.current = 0;

    await ensureAudioUnlocked();
    if (!playingRef.current) {
      playingRef.current = true;
      setIsPlaying(true);
      nextTick();
    }
    activateSource(SOURCE_ID, {
      label: `环形节奏时钟 · ${p.name}`,
      emotion: 'GROOVE',
      color: '#528725',
    });
  };

  const toggleCell = (r: number, c: number) => {
    setGrid((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row)));
  };

  // Compute circular clock coordinates (reflecting swing angle offset!)
  const cx = 120;
  const cy = 120;
  const radius = 88;
  const stepAngles = Array.from({ length: stepsCount }, (_, i) => {
    const baseAngle = (i / stepsCount) * Math.PI * 2;
    const swingShift = i % 2 === 1 ? (swing * 0.55 * (Math.PI * 2)) / stepsCount : 0;
    return baseAngle + swingShift - Math.PI / 2;
  });

  // Polygon connecting Kick + Snare hits
  const hitPoints = stepAngles
    .map((ang, i) => ({ ang, hit: grid[0]?.[i] || grid[1]?.[i] }))
    .filter((p) => p.hit)
    .map((p) => `${(cx + Math.cos(p.ang) * radius).toFixed(1)},${(cy + Math.sin(p.ang) * radius).toFixed(1)}`)
    .join(' ');

  const activeAngle = currentStep >= 0 ? stepAngles[currentStep] : -Math.PI / 2;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Preset Stickers (2x2 clean grid on mobile, row on desktop) */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
          {PRESETS.map((p, i) => {
            const active = i === presetIdx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPreset(i)}
                className={`tactile-btn px-3 sm:px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
                  active
                    ? 'bg-[#F5D82B] text-[#171717] scale-[1.03] shadow-lg'
                    : 'bg-black/25 text-white hover:bg-black/40'
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end sm:ml-auto gap-2.5">
          <label className="flex items-center gap-2 bg-black/25 px-3 py-2 rounded-full font-mono-tech text-xs text-[#D9F99D] flex-1 sm:flex-initial justify-between">
            <span>{bpm} BPM</span>
            <input
              type="range"
              min={76}
              max={152}
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-24 sm:w-16 accent-[#F5D82B] cursor-pointer"
            />
          </label>
          <button
            type="button"
            onClick={togglePlay}
            className="tactile-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#171717] text-[#F5D82B] font-mono-tech text-xs font-bold cursor-pointer shrink-0"
          >
            {isPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? '停止' : '启动'}</span>
          </button>
        </div>
      </div>

      {/* Asymmetric Split: Left = Euclidean Rhythm Clock Chart | Right = Tactile Pads */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
        {/* Circular Rhythm Geometry Chart */}
        <div className="lg:col-span-5 bg-[#1B3309]/85 rounded-3xl p-4 sm:p-5 flex flex-col items-center justify-center shadow-xl">
          <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D9F99D]/80 mb-1">
            RHYTHM GEOMETRY · {PRESETS[presetIdx].shapeName}
          </div>
          <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" role="img" aria-label="欧几里得环形节奏时钟">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx={cx} cy={cy} r={radius * 0.62} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />

            {/* Geometric Rhythm Polygon */}
            {hitPoints && (
              <polygon
                points={hitPoints}
                fill="rgba(245, 216, 43, 0.22)"
                stroke="#F5D82B"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            )}

            {/* Rotating Clock Hand */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + Math.cos(activeAngle) * radius}
              y2={cy + Math.sin(activeAngle) * radius}
              stroke="#D9F99D"
              strokeWidth={isPlaying ? '3' : '1.5'}
              strokeLinecap="round"
              opacity={isPlaying ? 1 : 0.35}
            />
            <circle cx={cx} cy={cy} r="6" fill="#D9F99D" />

            {/* Step Dots around Circle */}
            {stepAngles.map((ang, i) => {
              const x = cx + Math.cos(ang) * radius;
              const y = cy + Math.sin(ang) * radius;
              const kick = grid[0]?.[i];
              const snare = grid[1]?.[i];
              const now = currentStep === i;
              return (
                <g key={i}>
                  {now && <circle cx={x} cy={y} r="15" fill="#D9F99D" opacity="0.28" />}
                  <circle
                    cx={x}
                    cy={y}
                    r={kick || snare ? 8 : 4.5}
                    fill={kick ? '#F5D82B' : snare ? '#FF7A59' : 'rgba(255,255,255,0.35)'}
                    stroke="#1B3309"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
          <p className="text-xs text-center text-[#FAF8F2]/85 leading-relaxed mt-1 max-w-xs">
            {PRESETS[presetIdx].tip}
          </p>
        </div>

        {/* Interactive Pad Matrix — Zero Horizontal Scroll even on 375px Mobile! */}
        <div className="lg:col-span-7 bg-[#1B3309]/85 rounded-3xl p-4 sm:p-6 shadow-xl">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <span className="font-mono-tech text-[11px] sm:text-xs text-[#D9F99D]">点方块改写节奏，实时变几何图</span>
            <button
              type="button"
              onClick={() => setGrid(Array.from({ length: 4 }, () => Array(stepsCount).fill(false)))}
              className="inline-flex items-center gap-1 text-xs font-mono-tech text-white/70 hover:text-white cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 清空
            </button>
          </div>

          <div className="space-y-2 sm:space-y-2.5 touch-manipulation">
            {TRACKS.map((t, rIdx) => (
              <div
                key={t.id}
                className="grid items-center gap-1 sm:gap-1.5"
                style={{ gridTemplateColumns: `34px repeat(${stepsCount}, minmax(0, 1fr))` }}
              >
                <span className="font-mono-tech text-[11px] sm:text-xs font-bold text-white/90 truncate">{t.name}</span>
                {Array.from({ length: stepsCount }).map((_, cIdx) => {
                  const on = grid[rIdx]?.[cIdx] ?? false;
                  const now = currentStep === cIdx;
                  return (
                    <button
                      key={cIdx}
                      type="button"
                      onPointerDown={(e) => {
                        e.preventDefault();
                        toggleCell(rIdx, cIdx);
                      }}
                      aria-label={`${t.name} ${cIdx + 1}`}
                      className={`h-9 sm:h-11 rounded-lg sm:rounded-xl transition-all cursor-pointer ${
                        now ? 'scale-105 ring-2 ring-white' : ''
                      }`}
                      style={{
                        backgroundColor: on ? t.color : 'rgba(255,255,255,0.1)',
                        opacity: on ? 1 : 0.78,
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
