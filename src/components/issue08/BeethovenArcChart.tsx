import React, { useState } from 'react';
import { Volume2, Square, EarOff, Flame, Sparkles } from 'lucide-react';
import { useStore } from '@nanostores/react';
import { audioState, stopAllAudio } from '../../lib/audioEngine';
import { playBeethovenMotif, type AcousticNoteEvent } from './beethovenAudio';

interface Milestone {
  id: string;
  year: number;
  age: number;
  period: 'early' | 'middle' | 'late';
  periodLabel: string;
  title: string;
  opus: string;
  hearingPct: number; // 100 -> 0
  radicalism: number; // 0 -> 100
  instrumentTag: string;
  hearingNote: string;
  musicNote: string;
  accent: string;
  motif: AcousticNoteEvent[];
}

const MILESTONES: Milestone[] = [
  {
    id: 'pathetique',
    year: 1798,
    age: 28,
    period: 'early',
    periodLabel: '早期 · 维也纳突围',
    title: '悲怆奏鸣曲',
    opus: 'Op.13',
    hearingPct: 86,
    radicalism: 34,
    instrumentTag: 'Steinway 钢琴',
    hearingNote: '双耳开始出现持续耳鸣与高频衰减，但他仍能作为顶尖钢琴家在沙龙即兴斗琴。',
    musicNote: '开篇厚重的 c 小调慢板和弦打破海顿与莫扎特的优雅平衡，把歌剧般的悲剧独白搬上键盘。',
    accent: '#D9822B',
    motif: [
      { notes: ['C2', 'C3', 'Eb3', 'G3', 'C4'], timbre: 'piano', timeSec: 0, durationSec: 1.05, velocity: 0.96 },
      { notes: ['G3', 'B3', 'D4', 'F4'], timbre: 'piano', timeSec: 1.12, durationSec: 0.55, velocity: 0.82 },
      { notes: ['C3', 'Eb3', 'G3', 'C4'], timbre: 'piano', timeSec: 1.65, durationSec: 0.72, velocity: 0.88 },
      { notes: ['F#2', 'C3', 'Eb3', 'A3'], timbre: 'piano', timeSec: 2.38, durationSec: 1.1, velocity: 0.94 },
    ],
  },
  {
    id: 'heiligenstadt',
    year: 1802,
    age: 32,
    period: 'early',
    periodLabel: '转折点 · 绝望深渊',
    title: '海利根施塔特遗书',
    opus: '遗书与 Op.31',
    hearingPct: 62,
    radicalism: 54,
    instrumentTag: '钢琴 + 大提琴',
    hearingNote: '在郊外散步时听不见牧童的笛声与远处的歌声，写下致兄弟的绝笔信，决意以艺术对抗毁灭。',
    musicNote: '在绝望谷底向挚友宣布要走一条全新道路，交响曲与奏鸣曲从此告别沙龙娱乐功能。',
    accent: '#C24127',
    motif: [
      { notes: ['D3', 'A3', 'D4'], timbre: 'cello', timeSec: 0, durationSec: 1.25, velocity: 0.85 },
      { notes: ['A3', 'C#4', 'E4', 'G4'], timbre: 'piano', timeSec: 0.9, durationSec: 0.8, velocity: 0.78 },
      { notes: ['D3', 'F3', 'A3', 'D4'], timbre: 'piano', timeSec: 1.75, durationSec: 1.2, velocity: 0.88 },
    ],
  },
  {
    id: 'eroica',
    year: 1804,
    age: 34,
    period: 'middle',
    periodLabel: '中期 · 英雄风暴',
    title: '第三交响曲·英雄',
    opus: 'Op.55',
    hearingPct: 48,
    radicalism: 76,
    instrumentTag: '圆号 + 弦乐齐奏',
    hearingNote: '交谈需要对方靠近并提高音量，但内心的音响空间骤然膨胀到前所未有的维度。',
    musicNote: '两记干脆的降 E 大调重锤拉开序幕，大提琴唱出英雄主题后第七小节骤然坠入升 C 异音，彻底掀翻古典交响曲长度与张力上限。',
    accent: '#9E2E1D',
    motif: [
      { notes: ['Eb3', 'G3', 'Bb3', 'Eb4'], timbre: 'strings', timeSec: 0, durationSec: 0.34, velocity: 0.98 },
      { notes: ['Eb3', 'G3', 'Bb3', 'Eb4'], timbre: 'strings', timeSec: 0.52, durationSec: 0.34, velocity: 0.98 },
      { notes: 'Eb3', timbre: 'cello', timeSec: 1.05, durationSec: 0.55, velocity: 0.86 },
      { notes: 'G3', timbre: 'cello', timeSec: 1.58, durationSec: 0.42, velocity: 0.84 },
      { notes: 'Eb3', timbre: 'cello', timeSec: 1.98, durationSec: 0.45, velocity: 0.82 },
      { notes: 'Bb2', timbre: 'cello', timeSec: 2.42, durationSec: 0.52, velocity: 0.84 },
      { notes: 'C#3', timbre: 'french_horn', timeSec: 2.95, durationSec: 1.15, velocity: 0.92 },
    ],
  },
  {
    id: 'fifth',
    year: 1808,
    age: 38,
    period: 'middle',
    periodLabel: '中期 · 钢铁意志',
    title: '第五交响曲·命运',
    opus: 'Op.67',
    hearingPct: 32,
    radicalism: 84,
    instrumentTag: '弦乐 + 定音鼓',
    hearingNote: '排练乐队越来越吃力，却在一场四小时马拉松音乐会上同时首演了第五与第六交响曲。',
    musicNote: '整部交响曲从四个音符的短促细胞裂变而出，终乐章首次引入长号、短笛与低音大管，完成从黑暗 c 小调到烈日 C 大调的逆转。',
    accent: '#B53822',
    motif: [
      { notes: ['G3', 'G4'], timbre: 'strings', timeSec: 0, durationSec: 0.18, velocity: 0.96 },
      { notes: ['G3', 'G4'], timbre: 'strings', timeSec: 0.2, durationSec: 0.18, velocity: 0.96 },
      { notes: ['G3', 'G4'], timbre: 'strings', timeSec: 0.4, durationSec: 0.18, velocity: 0.98 },
      { notes: ['Eb3', 'Eb4'], timbre: 'strings', timeSec: 0.62, durationSec: 0.95, velocity: 0.98 },
      { notes: 'C2', timbre: 'timpani', timeSec: 0.62, durationSec: 0.75, velocity: 0.95 },
      { notes: ['F3', 'F4'], timbre: 'strings', timeSec: 1.72, durationSec: 0.18, velocity: 0.92 },
      { notes: ['F3', 'F4'], timbre: 'strings', timeSec: 1.92, durationSec: 0.18, velocity: 0.92 },
      { notes: ['F3', 'F4'], timbre: 'strings', timeSec: 2.12, durationSec: 0.18, velocity: 0.95 },
      { notes: ['D3', 'D4'], timbre: 'strings', timeSec: 2.34, durationSec: 1.15, velocity: 0.98 },
    ],
  },
  {
    id: 'hammerklavier',
    year: 1818,
    age: 48,
    period: 'late',
    periodLabel: '晚期 · 寂静边界',
    title: '锤子键琴奏鸣曲',
    opus: 'Op.106',
    hearingPct: 8,
    radicalism: 93,
    instrumentTag: 'Steinway 钢琴',
    hearingNote: '几乎完全失聪，开始随身携带对话簿，靠文字与访客交流。',
    musicNote: '横跨四十五分钟的钢琴巨兽，把当时布罗德伍德钢琴的弦槌与音域逼到断裂边缘，终曲三声部大赋格冷峻如阿尔卑斯冰壁。',
    accent: '#E09F3E',
    motif: [
      { notes: ['Bb2', 'D3', 'F3', 'Bb3'], timbre: 'piano', timeSec: 0, durationSec: 0.35, velocity: 0.98 },
      { notes: ['Bb3', 'D4', 'F4', 'Bb4'], timbre: 'piano', timeSec: 0.36, durationSec: 0.75, velocity: 0.98 },
      { notes: ['F3', 'A3', 'C4', 'F4'], timbre: 'piano', timeSec: 1.18, durationSec: 0.48, velocity: 0.88 },
      { notes: ['G3', 'Bb3', 'D4', 'G4'], timbre: 'piano', timeSec: 1.68, durationSec: 0.52, velocity: 0.86 },
      { notes: ['Eb3', 'G3', 'Bb3', 'Eb4'], timbre: 'piano', timeSec: 2.24, durationSec: 1.05, velocity: 0.92 },
    ],
  },
  {
    id: 'op111',
    year: 1822,
    age: 52,
    period: 'late',
    periodLabel: '晚期 · 穿越百年',
    title: '第 32 号钢琴奏鸣曲',
    opus: 'Op.111',
    hearingPct: 2,
    radicalism: 96,
    instrumentTag: 'Steinway 钢琴',
    hearingNote: '世界彻底沉入寂静，他把木棍一端咬在齿间、另一端抵在琴板，靠颅骨传导感受低音震动。',
    musicNote: '全曲只有两个乐章：第一乐章如雷电交加，第二乐章阿里埃塔在持续变奏中竟然提前一百年写出了爵士布吉乌吉切分律动，最终消融在星光般的颤音里。',
    accent: '#E6B86A',
    motif: [
      { notes: ['C3', 'G3', 'E4'], timbre: 'piano', timeSec: 0, durationSec: 0.65, velocity: 0.78 },
      { notes: ['G2', 'B3', 'D4'], timbre: 'piano', timeSec: 0.72, durationSec: 0.52, velocity: 0.75 },
      { notes: ['C3', 'E4', 'G4'], timbre: 'piano', timeSec: 1.3, durationSec: 0.75, velocity: 0.82 },
      { notes: ['F3', 'A4', 'C5'], timbre: 'piano', timeSec: 2.08, durationSec: 0.85, velocity: 0.85 },
      { notes: ['G3', 'B4', 'D5'], timbre: 'piano', timeSec: 2.95, durationSec: 1.0, velocity: 0.8 },
    ],
  },
  {
    id: 'op132',
    year: 1825,
    age: 55,
    period: 'late',
    periodLabel: '晚期 · 宇宙慈悲',
    title: '第 15 号弦乐四重奏',
    opus: 'Op.132',
    hearingPct: 0,
    radicalism: 100,
    instrumentTag: '真实弦乐四重奏',
    hearingNote: '大病初愈，完全听不到外界任何声音。第九交响曲首演结束后，需要女中音拉着他的衣袖转身才看见全场雷鸣般的掌声。',
    musicNote: '第三乐章《大病初愈者以利底亚调式献给神明的神圣感恩之歌》彻底抛弃世俗和声重力，四把提琴像光束般缓慢悬浮。',
    accent: '#EFE6D5',
    motif: [
      { notes: 'F2', timbre: 'cello', timeSec: 0, durationSec: 1.5, velocity: 0.74 },
      { notes: 'C3', timbre: 'viola', timeSec: 0.35, durationSec: 1.3, velocity: 0.72 },
      { notes: 'A4', timbre: 'violin', timeSec: 0.7, durationSec: 1.25, velocity: 0.76 },
      { notes: 'B4', timbre: 'violin', timeSec: 1.55, durationSec: 1.3, velocity: 0.78 },
      { notes: ['F2', 'C3', 'A3', 'C5'], timbre: 'strings', timeSec: 2.45, durationSec: 1.55, velocity: 0.8 },
    ],
  },
];

// SVG geometry for desktop dual-axis chart
const W = 820;
const H = 340;
const PAD = { top: 38, right: 56, bottom: 52, left: 56 };
const MIN_YEAR = 1796;
const MAX_YEAR = 1827;

const xOf = (year: number) =>
  PAD.left + ((year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * (W - PAD.left - PAD.right);
const yOf = (val: number) =>
  H - PAD.bottom - (val / 100) * (H - PAD.top - PAD.bottom);

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (points.length === 0) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = (prev.x + curr.x) / 2;
    d += ` C ${midX.toFixed(1)} ${prev.y.toFixed(1)}, ${midX.toFixed(1)} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }
  return d;
}

export default function BeethovenArcChart() {
  const [selectedId, setSelectedId] = useState<string>('eroica');
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const audio = useStore(audioState);

  const selected = MILESTONES.find((m) => m.id === selectedId) ?? MILESTONES[2];
  const sourceId = `beethoven-arc-${selected.id}`;
  const isPlayingSelected = audio.isPlaying && audio.activeSourceId === sourceId;

  const hearingPts = MILESTONES.map((m) => ({ x: xOf(m.year), y: yOf(m.hearingPct) }));
  const radicalPts = MILESTONES.map((m) => ({ x: xOf(m.year), y: yOf(m.radicalism) }));

  const hearingPath = buildSmoothPath(hearingPts);
  const radicalPath = buildSmoothPath(radicalPts);

  const handlePlay = async (m: Milestone) => {
    const sid = `beethoven-arc-${m.id}`;
    if (audio.isPlaying && audio.activeSourceId === sid) {
      stopAllAudio();
      return;
    }
    setSelectedId(m.id);
    setLoadingId(m.id);
    try {
      await playBeethovenMotif(
        sid,
        {
          label: `${m.year} · ${m.title} ${m.opus}（${m.instrumentTag}）`,
          emotion: m.periodLabel,
          color: m.accent,
        },
        m.motif
      );
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="relative rounded-[2.2rem] bg-[#181516]/90 backdrop-blur-md p-5 sm:p-8 text-[#F5EFE6] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
      {/* Header & Legend */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E6B86A]">
            <Sparkles className="w-3.5 h-3.5" />
            DUAL-AXIS ARCHIVE · 1798—1825
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-4xl mt-1 text-[#F6F0E4]">
            耳朵越寂静，宇宙越轰鸣
          </h3>
          <p className="text-xs sm:text-sm text-[#D6C7B6] mt-1">
            点击任意年份坐标点，查看当时的听觉状态与创作突破，并用真实乐器采样听见代表动机。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tech">
          <span className="inline-flex items-center gap-2 text-[#B8A99A]">
            <span className="w-6 h-0.5 bg-[#9A8B84] border-t-2 border-dashed border-[#B8A99A]" />
            残余听力 %
          </span>
          <span className="inline-flex items-center gap-2 text-[#F08A5D]">
            <span className="w-6 h-1 rounded-full bg-gradient-to-r from-[#D9822B] to-[#C24127]" />
            创作颠覆指数
          </span>
        </div>
      </div>

      {/* Desktop Dual-Axis SVG */}
      <div className="hidden md:block relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto overflow-visible select-none"
          role="img"
          aria-label="贝多芬听力衰减与创作颠覆度双轴曲线图"
        >
          <defs>
            <linearGradient id="radicalStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D9822B" />
              <stop offset="50%" stopColor="#C24127" />
              <stop offset="100%" stopColor="#F4C97A" />
            </linearGradient>
            <linearGradient id="radicalArea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C24127" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#C24127" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Subtle Period Bands (NO 1px Swiss grid boxes, just soft atmospheric washes) */}
          <rect
            x={xOf(1796)}
            y={PAD.top}
            width={xOf(1802.5) - xOf(1796)}
            height={H - PAD.top - PAD.bottom}
            fill="#D9822B"
            fillOpacity="0.06"
            rx="12"
          />
          <rect
            x={xOf(1802.8)}
            y={PAD.top}
            width={xOf(1814.5) - xOf(1802.8)}
            height={H - PAD.top - PAD.bottom}
            fill="#9E2E1D"
            fillOpacity="0.11"
            rx="12"
          />
          <rect
            x={xOf(1815)}
            y={PAD.top}
            width={xOf(1827) - xOf(1815)}
            height={H - PAD.top - PAD.bottom}
            fill="#EFE6D5"
            fillOpacity="0.06"
            rx="12"
          />

          {/* Period Labels */}
          <text x={xOf(1799)} y={PAD.top + 18} fill="#D9822B" fontSize="11" fontWeight="700" textAnchor="middle">
            早期 · 维也纳突围
          </text>
          <text x={xOf(1808.5)} y={PAD.top + 18} fill="#F08A5D" fontSize="11" fontWeight="700" textAnchor="middle">
            中期 · 英雄风暴
          </text>
          <text x={xOf(1821)} y={PAD.top + 18} fill="#EFE6D5" fontSize="11" fontWeight="700" textAnchor="middle">
            晚期 · 寂静宇宙
          </text>

          {/* Soft horizontal reference ticks */}
          {[0, 50, 100].map((v) => (
            <g key={v}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={yOf(v)}
                y2={yOf(v)}
                stroke="#F5EFE6"
                strokeOpacity="0.09"
                strokeDasharray="4 6"
              />
              <text
                x={PAD.left - 12}
                y={yOf(v) + 4}
                fill="#A89B91"
                fontSize="10"
                textAnchor="end"
                className="font-mono-tech"
              >
                {v}%
              </text>
              <text
                x={W - PAD.right + 12}
                y={yOf(v) + 4}
                fill="#E09F3E"
                fontSize="10"
                textAnchor="start"
                className="font-mono-tech"
              >
                {v}
              </text>
            </g>
          ))}

          {/* Radicalism area wash */}
          <path
            d={`${radicalPath} L ${radicalPts[radicalPts.length - 1].x} ${yOf(0)} L ${radicalPts[0].x} ${yOf(0)} Z`}
            fill="url(#radicalArea)"
          />

          {/* Hearing Loss Curve */}
          <path
            d={hearingPath}
            fill="none"
            stroke="#A89B91"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />

          {/* Radicalism Curve */}
          <path
            d={radicalPath}
            fill="none"
            stroke="url(#radicalStroke)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Interactive Milestone Nodes */}
          {MILESTONES.map((m) => {
            const x = xOf(m.year);
            const yH = yOf(m.hearingPct);
            const yR = yOf(m.radicalism);
            const active = m.id === selectedId;
            return (
              <g
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                className="cursor-pointer group"
              >
                {/* Vertical tension connector */}
                <line
                  x1={x}
                  x2={x}
                  y1={Math.min(yH, yR)}
                  y2={Math.max(yH, yR)}
                  stroke={active ? '#F4C97A' : '#F5EFE6'}
                  strokeOpacity={active ? 0.65 : 0.16}
                  strokeWidth={active ? 2 : 1}
                />

                {/* Hearing point */}
                <circle
                  cx={x}
                  cy={yH}
                  r={active ? 6.5 : 4.5}
                  fill="#231F20"
                  stroke="#B8A99A"
                  strokeWidth={active ? 2.5 : 1.5}
                />

                {/* Radicalism point */}
                {active && (
                  <circle cx={x} cy={yR} r={14} fill={m.accent} fillOpacity="0.26" />
                )}
                <circle
                  cx={x}
                  cy={yR}
                  r={active ? 8 : 5.5}
                  fill={active ? m.accent : '#2E2726'}
                  stroke="#F5EFE6"
                  strokeWidth={active ? 2.5 : 1.5}
                />

                {/* Year label */}
                <text
                  x={x}
                  y={H - 22}
                  textAnchor="middle"
                  fill={active ? '#F4C97A' : '#A89B91'}
                  fontSize={active ? '12' : '11'}
                  fontWeight={active ? '800' : '500'}
                  className="font-mono-tech"
                >
                  {m.year}
                </text>
                <text
                  x={x}
                  y={H - 7}
                  textAnchor="middle"
                  fill={active ? '#F6F0E4' : '#8A7E75'}
                  fontSize="10"
                >
                  {m.opus}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Vertical Timeline Selector (390px zero overflow) */}
      <div className="block md:hidden space-y-2 mb-5">
        {MILESTONES.map((m) => {
          const active = m.id === selectedId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              className={`w-full text-left rounded-2xl px-4 py-3 transition-all touch-manipulation ${
                active
                  ? 'bg-[#9E2E1D]/35 ring-1 ring-[#E6B86A]/60'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-xs text-[#E6B86A] font-bold">
                  {m.year} · {m.opus}
                </span>
                <span className="font-mono-tech text-[11px] text-[#C8B9AA]">
                  听力 {m.hearingPct}% / 颠覆 {m.radicalism}
                </span>
              </div>
              <div className="font-editorial font-bold text-lg text-[#F6F0E4] mt-0.5">
                {m.title}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#A89B91]"
                    style={{ width: `${m.hearingPct}%` }}
                  />
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#D9822B] to-[#C24127]"
                    style={{ width: `${m.radicalism}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Manuscript Dossier Panel */}
      <div className="mt-4 rounded-[1.8rem] bg-[#EFE6D5] text-[#1D191A] p-5 sm:p-7 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.6)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1D191A]/15">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#231F20] text-[#E6B86A] font-mono-tech text-[11px] font-bold">
                {selected.year} · {selected.age} 岁
              </span>
              <span className="font-mono-tech text-xs font-bold text-[#9E2E1D]">
                {selected.periodLabel}
              </span>
            </div>
            <h4 className="font-editorial font-black text-2xl sm:text-3xl mt-1.5">
              {selected.title}{' '}
              <span className="font-mono-tech text-base sm:text-lg font-bold text-[#6B5A4E]">
                {selected.opus}
              </span>
            </h4>
          </div>

          <button
            type="button"
            onClick={() => void handlePlay(selected)}
            className="tactile-btn touch-manipulation shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#9E2E1D] hover:bg-[#822416] text-[#F6F0E4] font-bold text-sm shadow-md cursor-pointer"
          >
            {loadingId === selected.id ? (
              <span className="font-mono-tech text-xs">加载真实采样中...</span>
            ) : isPlayingSelected ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                <span>停止试听</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>试听动机 · {selected.instrumentTag}</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          <div className="rounded-2xl bg-[#231F20]/6 p-4">
            <div className="flex items-center justify-between text-xs font-mono-tech font-bold text-[#5C4E45] mb-2">
              <span className="inline-flex items-center gap-1.5">
                <EarOff className="w-3.5 h-3.5 text-[#9E2E1D]" />
                听觉现实
              </span>
              <span className="text-[#9E2E1D]">残余听力约 {selected.hearingPct}%</span>
            </div>
            <p className="text-sm leading-relaxed text-[#2C2522]">{selected.hearingNote}</p>
          </div>

          <div className="rounded-2xl bg-[#9E2E1D]/8 p-4">
            <div className="flex items-center justify-between text-xs font-mono-tech font-bold text-[#7A2417] mb-2">
              <span className="inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#9E2E1D]" />
                音乐颠覆
              </span>
              <span>颠覆指数 {selected.radicalism} / 100</span>
            </div>
            <p className="text-sm leading-relaxed text-[#2C2522]">{selected.musicNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
