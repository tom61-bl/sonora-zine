import React, { useState } from 'react';
import { Volume2, Loader2, Users, Maximize2, Waves, Heart } from 'lucide-react';
import { useStore } from '@nanostores/react';
import {
  audioState,
  ensureAudioUnlocked,
  preloadInstruments,
  playToneVoice,
  activateSource,
  type TimbreType,
} from '../../lib/audioEngine';

interface ScaleStage {
  id: string;
  players: number;
  playersLabel: string;
  genreZh: string;
  genreEn: string;
  venue: string;
  hallVolume: string;
  reverbSec: string;
  voicesCount: string;
  intimacy: number; // 0-100
  splRange: number; // 0-100
  density: number; // 0-100
  accent: string;
  bgTint: string;
  summary: string;
  acousticNote: string;
  timbres: TimbreType[];
  dotCount: number;
}

const STAGES: ScaleStage[] = [
  {
    id: 'solo',
    players: 1,
    playersLabel: '1 人',
    genreZh: '独奏与无伴奏',
    genreEn: 'SOLO RECITAL',
    venue: '书房与私密沙龙',
    hallVolume: '80 m³',
    reverbSec: '0.8 s',
    voicesCount: '1 至 3 条隐伏声部',
    intimacy: 98,
    splRange: 28,
    density: 22,
    accent: '#9BB7D4',
    bgTint: 'rgba(30, 38, 56, 0.88)',
    summary: '空气里只有一件乐器的木质共鸣与演奏者的呼吸，听众与音符之间几乎没有物理距离。',
    acousticNote: '单把大提琴靠连续琶音在记忆里搭出低音、和声与旋律三层空间。',
    timbres: ['cello'],
    dotCount: 1,
  },
  {
    id: 'trio',
    players: 3,
    playersLabel: '3 人',
    genreZh: '钢琴三重奏',
    genreEn: 'PIANO TRIO',
    venue: '贵族客厅与小型室内乐厅',
    hallVolume: '320 m³',
    reverbSec: '1.1 s',
    voicesCount: '3 组色彩互补声部',
    intimacy: 86,
    splRange: 48,
    density: 46,
    accent: '#D9A75A',
    bgTint: 'rgba(43, 46, 62, 0.88)',
    summary: '钢琴以宽广音域撑起地面，小提琴与大提琴在上方展开丝绸般的双线长歌。',
    acousticNote: '击弦乐器的颗粒感与擦弦乐器的持续音形成黄金力学平衡。',
    timbres: ['piano', 'violin', 'cello'],
    dotCount: 3,
  },
  {
    id: 'quartet',
    players: 4,
    playersLabel: '4 人',
    genreZh: '弦乐四重奏',
    genreEn: 'STRING QUARTET',
    venue: '室内乐厅前排声场',
    hallVolume: '650 m³',
    reverbSec: '1.3 s',
    voicesCount: '4 条绝对平等声部',
    intimacy: 82,
    splRange: 54,
    density: 58,
    accent: '#C98A63',
    bgTint: 'rgba(54, 41, 52, 0.88)',
    summary: '同家族四件弦乐拥有高度统一的音色纯度，任何一条声部的犹豫都无处藏身。',
    acousticNote: '没有指挥棒，全凭第一小提琴的抬弓呼吸与四人眼神同步推进。',
    timbres: ['violin', 'viola', 'cello'],
    dotCount: 4,
  },
  {
    id: 'chamber-orch',
    players: 40,
    playersLabel: '40 人',
    genreZh: '古典乐团与协奏编制',
    genreEn: 'CLASSICAL ORCHESTRA',
    venue: '海顿与莫扎特时代中型音乐厅',
    hallVolume: '6,500 m³',
    reverbSec: '1.7 s',
    voicesCount: '弦乐群 + 双管木管 + 圆号',
    intimacy: 50,
    splRange: 76,
    density: 74,
    accent: '#C45B49',
    bgTint: 'rgba(66, 36, 44, 0.9)',
    summary: '双管木管开始独立对话，弦乐声部成倍扩编，舞台前缘留出独奏家与乐团博弈的锋线。',
    acousticNote: '声浪已有清晰建筑感，同时保留了木管吐音与弦乐揉弦的透明颗粒。',
    timbres: ['strings', 'flute', 'oboe', 'french_horn'],
    dotCount: 18,
  },
  {
    id: 'symphony',
    players: 100,
    playersLabel: '100 人',
    genreZh: '浪漫派大型交响乐团',
    genreEn: 'FULL SYMPHONY HALL',
    venue: '维也纳金色大厅级交响殿堂',
    hallVolume: '18,000 m³',
    reverbSec: '2.1 s',
    voicesCount: '四大家族 16+ 独立声部群',
    intimacy: 26,
    splRange: 98,
    density: 96,
    accent: '#A8323B',
    bgTint: 'rgba(77, 34, 39, 0.92)',
    summary: '百位乐手在指挥棒下化作一座会呼吸的巨型管风琴，从极弱耳语到排山倒海的铜管齐鸣。',
    acousticNote: '超过两秒的厅堂混响把低音提琴、圆号与定音鼓融合成包裹全身的声压浪潮。',
    timbres: ['strings', 'contrabass', 'oboe', 'french_horn', 'timpani'],
    dotCount: 38,
  },
];

// Generate semi-circular seating dots inside SVG
function getStageDots(count: number) {
  if (count === 1) return [{ x: 260, y: 122, r: 8, role: 'solo' }];
  if (count === 3) {
    return [
      { x: 215, y: 118, r: 7, role: 'a' },
      { x: 260, y: 88, r: 9, role: 'b' },
      { x: 305, y: 118, r: 7, role: 'c' },
    ];
  }
  if (count === 4) {
    return [
      { x: 196, y: 126, r: 6.5, role: 'v1' },
      { x: 238, y: 94, r: 6.5, role: 'v2' },
      { x: 282, y: 94, r: 6.5, role: 'va' },
      { x: 324, y: 126, r: 7, role: 'vc' },
    ];
  }
  const dots: { x: number; y: number; r: number; role: string }[] = [];
  const rows = count <= 20 ? [7, 11] : [10, 13, 15];
  rows.forEach((rowCount, rowIdx) => {
    const radius = 58 + rowIdx * 28;
    for (let i = 0; i < rowCount; i++) {
      const t = rowCount === 1 ? 0.5 : i / (rowCount - 1);
      const angle = Math.PI * (0.14 + t * 0.72);
      dots.push({
        x: 260 - Math.cos(angle) * radius * 1.45,
        y: 164 - Math.sin(angle) * radius * 0.88,
        r: rowIdx === 0 ? 4.2 : 3.8,
        role: `row-${rowIdx}`,
      });
    }
  });
  return dots;
}

export default function EnsembleScaleChart() {
  const [index, setIndex] = useState(0);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const state = useStore(audioState);

  const stage = STAGES[index];
  const dots = getStageDots(stage.dotCount);

  const playStageAudio = async (target: ScaleStage) => {
    setLoadingId(target.id);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) {
      setLoadingId(null);
      return;
    }
    await preloadInstruments(target.timbres, 8000);
    setLoadingId(null);

    activateSource(
      `scale-${target.id}`,
      {
        label: `${target.playersLabel}编制 · ${target.genreZh} 原声声场演示`,
        emotion: target.playersLabel,
        color: target.accent,
      },
      2600
    );

    if (target.id === 'solo') {
      // Cello solo Bach-like G major arpeggio
      playToneVoice('G2', 'cello', 0.02, 0.85, 0.84);
      playToneVoice('D3', 'cello', 0.28, 0.78, 0.78);
      playToneVoice('B3', 'cello', 0.54, 0.82, 0.86);
      playToneVoice('A3', 'cello', 0.86, 0.68, 0.76);
      playToneVoice('B3', 'cello', 1.12, 1.15, 0.88);
    } else if (target.id === 'trio') {
      // Piano Trio: warm Eb major Schubert-inspired cadence
      playToneVoice(['Eb2', 'Bb2', 'G3'], 'piano', 0.02, 1.35, 0.74);
      playToneVoice('Eb3', 'cello', 0.08, 1.6, 0.84);
      playToneVoice('G4', 'violin', 0.36, 1.45, 0.86);
      playToneVoice(['Ab2', 'Eb3', 'C4'], 'piano', 1.15, 1.25, 0.76);
      playToneVoice('Bb4', 'violin', 1.22, 1.2, 0.88);
    } else if (target.id === 'quartet') {
      // String Quartet: 4-voice staggered entry in D major
      playToneVoice('D3', 'cello', 0.02, 2.1, 0.8);
      playToneVoice('A3', 'viola', 0.32, 1.85, 0.78);
      playToneVoice('F#4', 'violin', 0.64, 1.65, 0.8);
      playToneVoice('D5', 'violin', 0.96, 1.45, 0.88);
    } else if (target.id === 'chamber-orch') {
      // Classical 40-piece orchestra: transparent strings + winds + horn
      playToneVoice(['C3', 'G3', 'E4'], 'strings', 0.02, 1.8, 0.78);
      playToneVoice('C4', 'french_horn', 0.06, 1.7, 0.76);
      playToneVoice('E4', 'oboe', 0.28, 1.35, 0.84);
      playToneVoice('G5', 'flute', 0.58, 1.45, 0.82);
      playToneVoice(['C4', 'E4', 'G4'], 'strings', 1.15, 1.2, 0.84);
    } else {
      // 100-piece Symphony Hall: deep contrabass + timpani + brass + full strings
      playToneVoice('C2', 'timpani', 0.02, 1.1, 0.9);
      playToneVoice('C2', 'contrabass', 0.04, 2.2, 0.88);
      playToneVoice(['C3', 'G3', 'C4', 'E4'], 'strings', 0.06, 2.2, 0.86);
      playToneVoice(['G3', 'C4', 'E4'], 'french_horn', 0.14, 2.0, 0.88);
      playToneVoice('G4', 'oboe', 0.42, 1.7, 0.82);
      playToneVoice('G2', 'timpani', 1.18, 1.1, 0.84);
    }
  };

  const handleSelect = (idx: number) => {
    setIndex(idx);
    void playStageAudio(STAGES[idx]);
  };

  const isThisPlaying =
    state.activeSourceId === `scale-${stage.id}` && state.isPlaying;

  return (
    <div
      className="rounded-[2.2rem] p-5 sm:p-8 text-[#F4EFE6] shadow-[0_24px_70px_rgba(0,0,0,0.42)] transition-colors duration-500 backdrop-blur-md"
      style={{
        background: `linear-gradient(145deg, ${stage.bgTint} 0%, rgba(20, 22, 34, 0.94) 100%)`,
      }}
    >
      {/* Top Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] uppercase text-[#D9A75A]">
            INTERACTIVE CHART 01 · ACOUSTIC SCALE BLUEPRINT
          </span>
          <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-1 text-[#F4EFE6]">
            编制规模与音乐厅声场标尺
          </h3>
        </div>
        <button
          type="button"
          onClick={() => void playStageAudio(stage)}
          disabled={loadingId === stage.id}
          className="tactile-btn touch-manipulation inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer transition-colors"
          style={{
            backgroundColor: stage.accent,
            color: '#171717',
          }}
        >
          {loadingId === stage.id ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Volume2 className={`w-4 h-4 ${isThisPlaying ? 'animate-pulse' : ''}`} />
          )}
          <span>
            {loadingId === stage.id
              ? '载入原声采样…'
              : `试听 ${stage.playersLabel} ${stage.genreZh}`}
          </span>
        </button>
      </div>

      {/* Stage Selector Pills + Slider */}
      <div className="mb-7 space-y-4">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
          {STAGES.map((item, idx) => {
            const active = idx === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`tactile-btn touch-manipulation rounded-2xl px-2 py-2.5 sm:px-3 sm:py-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F4EFE6] text-[#171717] shadow-lg -translate-y-0.5'
                    : 'bg-white/8 text-[#F4EFE6]/75 hover:bg-white/15'
                }`}
              >
                <div className="font-mono-tech text-xs sm:text-sm font-extrabold">
                  {item.playersLabel}
                </div>
                <div className="text-[10px] sm:text-xs font-bold mt-0.5 truncate opacity-85">
                  {item.genreZh.slice(0, 5)}
                </div>
              </button>
            );
          })}
        </div>

        <div className="px-1">
          <input
            type="range"
            min={0}
            max={STAGES.length - 1}
            step={1}
            value={index}
            onChange={(e) => handleSelect(Number(e.target.value))}
            aria-label="拖动切换古典乐编制规模"
            className="w-full accent-[#D9A75A] cursor-pointer h-2 rounded-full bg-white/15"
          />
          <div className="flex justify-between font-mono-tech text-[10px] text-[#F4EFE6]/55 mt-1">
            <span>1 人 · 书房独白</span>
            <span>4 人 · 室内乐厅</span>
            <span>100 人 · 交响殿堂</span>
          </div>
        </div>
      </div>

      {/* Main Blueprint Stage: Left Architectural SVG + Right Acoustic Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Desktop & Tablet Architectural Hall Blueprint SVG */}
        <div className="lg:col-span-7">
          <div className="hidden md:block relative rounded-[1.8rem] bg-black/28 p-4 overflow-hidden">
            <svg
              viewBox="0 0 520 230"
              className="w-full h-auto"
              role="img"
              aria-label={`${stage.genreZh} 舞台与声场架构图`}
            >
              {/* Subtle blueprint radial acoustic waves */}
              <circle
                cx="260"
                cy="165"
                r={52 + index * 32}
                fill="none"
                stroke={stage.accent}
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
              <circle
                cx="260"
                cy="165"
                r={86 + index * 36}
                fill="none"
                stroke={stage.accent}
                strokeOpacity="0.14"
                strokeWidth="1.2"
              />
              <circle
                cx="260"
                cy="165"
                r={120 + index * 42}
                fill="none"
                stroke="#F4EFE6"
                strokeOpacity="0.09"
                strokeWidth="1"
              />

              {/* Architectural stage floor arc */}
              <path
                d={`M ${175 - index * 24} 172 Q 260 ${145 - index * 10} ${345 + index * 24} 172`}
                fill="none"
                stroke="#F4EFE6"
                strokeOpacity="0.35"
                strokeWidth="2"
              />

              {/* Performer seating dots */}
              {dots.map((d, i) => (
                <circle
                  key={i}
                  cx={d.x}
                  cy={d.y}
                  r={d.r}
                  fill={stage.accent}
                  fillOpacity={0.92}
                />
              ))}

              {/* Conductor podium for 40+ */}
              {stage.players >= 40 && (
                <g>
                  <rect
                    x="249"
                    y="168"
                    width="22"
                    height="10"
                    rx="3"
                    fill="#F4EFE6"
                    fillOpacity="0.88"
                  />
                  <text
                    x="260"
                    y="196"
                    textAnchor="middle"
                    fill="#F4EFE6"
                    fillOpacity="0.65"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    CONDUCTOR · 指挥台
                  </text>
                </g>
              )}

              {/* Corner blueprint metadata */}
              <text
                x="18"
                y="24"
                fill="#F4EFE6"
                fillOpacity="0.55"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                HALL VOLUME: {stage.hallVolume}
              </text>
              <text
                x="502"
                y="24"
                textAnchor="end"
                fill={stage.accent}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                RT60 REVERB: {stage.reverbSec}
              </text>
              <text
                x="260"
                y="218"
                textAnchor="middle"
                fill="#F4EFE6"
                fillOpacity="0.45"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {stage.genreEn} · {stage.venue}
              </text>
            </svg>
          </div>

          {/* Mobile Compact Acoustic Visual (390px zero overflow) */}
          <div className="block md:hidden rounded-2xl bg-black/28 p-4 space-y-3">
            <div className="flex items-center justify-between font-mono-tech text-[11px]">
              <span className="text-[#F4EFE6]/65">空间容积 {stage.hallVolume}</span>
              <span style={{ color: stage.accent }} className="font-bold">
                混响 {stage.reverbSec}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 py-2">
              {Array.from({ length: Math.min(stage.dotCount, 24) }).map((_, idx) => (
                <span
                  key={idx}
                  className="inline-block w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: stage.accent }}
                />
              ))}
              {stage.dotCount > 24 && (
                <span className="font-mono-tech text-[11px] text-[#F4EFE6]/70 ml-1">
                  +{stage.players - 24} 席
                </span>
              )}
            </div>
            <div className="text-center text-xs font-bold text-[#F4EFE6]/80">
              {stage.venue}
            </div>
          </div>

          {/* Editorial caption */}
          <div className="mt-4 bg-[#F4EFE6] text-[#1D2230] rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="font-editorial font-black text-xl sm:text-2xl">
                {stage.genreZh}
              </span>
              <span className="font-mono-tech text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#1E2638] text-[#F4EFE6]">
                {stage.voicesCount}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#1D2230]/85">{stage.summary}</p>
            <p className="text-xs font-bold text-[#6E2A30] mt-2">{stage.acousticNote}</p>
          </div>
        </div>

        {/* Right Acoustic Telemetry Gauges */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-black/26 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono-tech text-[#F4EFE6]/70">
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#D9A75A]" />
                编制规模
              </span>
              <span className="text-base font-extrabold text-[#F4EFE6]">
                {stage.playersLabel}
              </span>
            </div>

            {/* Metric bars */}
            {[
              {
                label: '耳畔亲密感',
                val: stage.intimacy,
                icon: Heart,
                color: '#9BB7D4',
              },
              {
                label: '声压动态跨度',
                val: stage.splRange,
                icon: Maximize2,
                color: '#D9A75A',
              },
              {
                label: '音色织体厚度',
                val: stage.density,
                icon: Waves,
                color: '#C45B49',
              },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 text-[#F4EFE6]/85">
                      <Icon className="w-3.5 h-3.5" style={{ color: m.color }} />
                      {m.label}
                    </span>
                    <span className="font-mono-tech text-[#F4EFE6]/80">{m.val}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${m.val}%`, backgroundColor: m.color }}
                    />
                  </div>
                </div>
              );
            })}

            <div className="pt-2 flex flex-wrap gap-1.5">
              {stage.timbres.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-white/10 font-mono-tech text-[10px] uppercase tracking-wider text-[#F4EFE6]/85"
                >
                  {t.replace('_', ' ')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
