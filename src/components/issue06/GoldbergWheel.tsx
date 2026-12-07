import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Compass, Play } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  playToneVoice,
  registerStopHandler,
  type TimbreType,
} from '../../lib/audioEngine';

type KeyTimbre = 'piano' | 'harpsichord';

interface WheelNode {
  index: number; // 0 = Aria, 1..30 = Var 1..30, 31 = Aria da Capo
  short: string;
  title: string;
  category: 'aria' | 'dance' | 'virtuoso' | 'canon' | 'overture' | 'quodlibet';
  canonInterval?: string;
  canonSemitones?: number;
  summary: string;
  motif: string[];
  bass: string[];
}

const CANON_SPECS: Record<number, { interval: string; semis: number; note: string; desc: string }> = {
  3: { interval: '同度卡农', semis: 0, note: 'G4', desc: '双声部在同一音高依次追逐，像影子贴着脚跟前行。' },
  6: { interval: '二度卡农', semis: 2, note: 'A4', desc: '模仿声部高出大二度，产生细微而迷人的摩擦张力。' },
  9: { interval: '三度卡农', semis: 4, note: 'B4', desc: '温和甜美的三度叠置，像教堂清晨透进来的双束光。' },
  12: { interval: '四度反向卡农', semis: 5, note: 'C5', desc: '不仅高出四度，模仿声部还彻底上下倒影翻转。' },
  15: { interval: '五度反向卡农 · g 小调', semis: 7, note: 'D5', desc: '全曲第一次转入阴郁小调，上半场在叹息与悬置中落幕。' },
  18: { interval: '六度卡农', semis: 9, note: 'E5', desc: '明朗轻快的二拍子卡农，像重新推开一扇洒满晨光的木窗。' },
  21: { interval: '七度卡农 · g 小调', semis: 11, note: 'F#5', desc: '半音下行与七度模仿交织出深秋黄昏般的沉思。' },
  24: { interval: '八度卡农', semis: 12, note: 'G5', desc: '9/8 拍田园牧歌，两声部隔着整整一个八度遥相呼应。' },
  27: { interval: '九度卡农 · 纯双声部', semis: 14, note: 'A5', desc: '全曲唯一抽掉低音支撑的纯二声部卡农，晶莹如水晶。' },
};

const GOLDBERG_BASS = ['G3', 'F#3', 'E3', 'D3', 'B2', 'C3', 'D3', 'G2'];

const WHEEL_NODES: WheelNode[] = Array.from({ length: 32 }, (_, idx) => {
  if (idx === 0) {
    return {
      index: 0,
      short: 'ARIA',
      title: '咏叹调 · 萨拉班德主题',
      category: 'aria',
      summary: '一切建筑的原点。右手是优雅的巴洛克装饰旋律，左手则是支撑随后三十段变奏的 32 小节下行低音骨架。',
      motif: ['G4', 'G4', 'A4', 'B4', 'A4', 'G4', 'F#4', 'G4'],
      bass: GOLDBERG_BASS,
    };
  }
  if (idx === 31) {
    return {
      index: 31,
      short: 'DA CAPO',
      title: '咏叹调重现 · 圆满闭环',
      category: 'aria',
      summary: '历经一小时的数学攀登与情绪远行，同一段咏叹调一字不差地归来，却因记忆的重量听出全然不同的沧桑。',
      motif: ['G4', 'A4', 'B4', 'G4', 'F#4', 'E4', 'D4', 'G4'],
      bass: GOLDBERG_BASS,
    };
  }
  if (idx === 16) {
    return {
      index: 16,
      short: 'V.16',
      title: '第 16 变奏 · 法兰西序曲',
      category: 'overture',
      summary: '整部作品的黄金中轴线。巴赫刻意用附点节奏的宏大序曲劈开上下两半，宣告下半场十五段变奏启程。',
      motif: ['G4', 'B4', 'D5', 'G5', 'F#5', 'E5', 'D5', 'G4'],
      bass: ['G2', 'G2', 'D3', 'B2', 'C3', 'D3', 'G2', 'G2'],
    };
  }
  if (idx === 30) {
    return {
      index: 30,
      short: 'V.30',
      title: '第 30 变奏 · 集锦曲 Quodlibet',
      category: 'quodlibet',
      summary: '按规律这里本该是十度卡农，巴赫却狡黠地把两首德国民间笑歌缝进低音骨架，用人间烟火收尾。',
      motif: ['D4', 'G4', 'A4', 'B4', 'C5', 'B4', 'A4', 'G4'],
      bass: GOLDBERG_BASS,
    };
  }
  if (CANON_SPECS[idx]) {
    const spec = CANON_SPECS[idx];
    return {
      index: idx,
      short: `V.${idx}`,
      title: `第 ${idx} 变奏 · ${spec.interval}`,
      category: 'canon',
      canonInterval: spec.interval,
      canonSemitones: spec.semis,
      summary: spec.desc,
      motif: ['G4', 'A4', 'B4', 'D5', spec.note, 'D5', 'B4', 'G4'],
      bass: GOLDBERG_BASS,
    };
  }
  if (idx === 25) {
    return {
      index: 25,
      short: 'V.25',
      title: '第 25 变奏 · g 小调黑珍珠',
      category: 'dance',
      summary: '兰多芙斯卡称之为哥德堡里的黑珍珠。半音阶如泪珠缓缓坠落，提前百年预告了浪漫派的深渊。',
      motif: ['G4', 'Bb4', 'A4', 'Ab4', 'G4', 'F#4', 'G4', 'D4'],
      bass: ['G2', 'F#2', 'F2', 'E2', 'Eb2', 'D2', 'C#2', 'D2'],
    };
  }
  const mod = idx % 3;
  if (mod === 1) {
    return {
      index: idx,
      short: `V.${idx}`,
      title: `第 ${idx} 变奏 · 性格舞曲与赋格织体`,
      category: 'dance',
      summary: '每组三连变奏的第一环，常以波洛涅兹、赋格曲或灵动舞曲展开，奠定该组的情感色彩。',
      motif: ['G4', 'B4', 'D5', 'C5', 'B4', 'A4', 'G4', 'F#4'],
      bass: GOLDBERG_BASS,
    };
  }
  return {
    index: idx,
    short: `V.${idx}`,
    title: `第 ${idx} 变奏 · 双层键盘炫技托卡塔`,
    category: 'virtuoso',
    summary: '每组三连变奏的第二环，双手在双层羽管键琴上交叉飞跃，琶音与音阶像金属星屑般迸发。',
    motif: ['G4', 'D5', 'B4', 'G5', 'D5', 'B4', 'A4', 'G4'],
    bass: GOLDBERG_BASS,
  };
});

const CATEGORY_STYLE: Record<WheelNode['category'], { color: string; label: string }> = {
  aria: { color: '#F3ECE0', label: '咏叹调首尾' },
  canon: { color: '#E5B85C', label: '每 3 首卡农（同度→九度）' },
  overture: { color: '#B85A3A', label: '中轴序曲（V.16）' },
  quodlibet: { color: '#72B087', label: '民歌集锦（V.30）' },
  dance: { color: '#67B0D1', label: '性格舞曲' },
  virtuoso: { color: '#9D88C4', label: '双键盘炫技' },
};

const MOBILE_HIGHLIGHTS = [0, 3, 6, 9, 12, 15, 16, 21, 25, 27, 30, 31];

export default function GoldbergWheel() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [timbre, setTimbre] = useState<KeyTimbre>('piano');
  const [playingStep, setPlayingStep] = useState<number>(-1);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPlayingStep(-1);
  }, []);

  useEffect(() => {
    return registerStopHandler('issue06-goldberg-wheel', clearTimers);
  }, [clearTimers]);

  const current = WHEEL_NODES[selectedIdx];

  const playNodeMotif = async (node: WheelNode, forcedTimbre?: KeyTimbre) => {
    clearTimers();
    const useTimbre = forcedTimbre ?? timbre;
    await ensureAudioUnlocked();
    await ensureInstrumentFast(useTimbre as TimbreType);

    activateSource(
      'issue06-goldberg-wheel',
      {
        label: `哥德堡轮盘 · ${node.title}`,
        emotion: node.category === 'canon' ? 'CANON' : 'BWV 988',
        color: CATEGORY_STYLE[node.category].color,
      },
      3100
    );

    const stepMs = node.category === 'virtuoso' ? 210 : node.index === 25 ? 390 : 300;
    node.motif.forEach((n, i) => {
      const tId = window.setTimeout(() => {
        setPlayingStep(i);
        const vel = 0.78 + (i % 3 === 0 ? 0.1 : 0);
        playToneVoice(n, useTimbre, 0, (stepMs / 1000) * 1.25, vel);
        // Play Goldberg Ground Bass underneath
        if (node.bass[i]) {
          playToneVoice(node.bass[i], useTimbre, 0.012, (stepMs / 1000) * 1.35, 0.68);
        }
        // If it's a canon, play the delayed imitating voice so user hears the canon interval!
        if (node.category === 'canon' && i >= 1 && i < node.motif.length - 1) {
          const leader = node.motif[i - 1];
          playToneVoice(leader, useTimbre, 0.14, (stepMs / 1000) * 1.15, 0.74);
        }
      }, i * stepMs + (i % 2 === 0 ? -5 : 5));
      timersRef.current.push(tId);
    });

    const endId = window.setTimeout(() => setPlayingStep(-1), node.motif.length * stepMs + 250);
    timersRef.current.push(endId);
  };

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    void playNodeMotif(WHEEL_NODES[idx]);
  };

  return (
    <div className="rounded-[2.2rem] bg-black/35 backdrop-blur-md p-5 sm:p-7 text-[#F3ECE0] shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-widest uppercase text-[#E5B85C] mb-1.5">
            <Compass className="w-3.5 h-3.5" />
            INTERACTIVE CHART 02 · 哥德堡 30 变奏对称星盘
          </div>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl text-white">
            每三首一次递增卡农：宇宙钟表般的建筑对称
          </h3>
        </div>

        <div className="flex items-center gap-1.5 bg-white/10 p-1 rounded-full self-start md:self-auto">
          {([
            { id: 'piano', label: '施坦威钢琴' },
            { id: 'harpsichord', label: '羽管键琴' },
          ] as const).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTimbre(opt.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer touch-manipulation ${
                timbre === opt.id ? 'bg-[#E5B85C] text-[#17222D]' : 'text-[#F3ECE0]/75 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: SVG Mathematical Symmetry Wheel */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full max-w-[360px] sm:max-w-[430px] aspect-square relative">
            <svg viewBox="0 0 420 420" className="w-full h-full block" role="img" aria-label="哥德堡变奏曲 30 变奏对称圆环图">
              {/* Concentric Cathedral Rings */}
              <circle cx="210" cy="210" r="176" fill="none" stroke="rgba(243,236,224,0.12)" strokeWidth="1.5" />
              <circle cx="210" cy="210" r="136" fill="none" stroke="rgba(229,184,92,0.18)" strokeWidth="1" strokeDasharray="3 5" />
              {/* Vertical Symmetry Axis: Aria (12h) <-> Var 16 Overture (6h) */}
              <line x1="210" y1="30" x2="210" y2="390" stroke="rgba(229,184,92,0.22)" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Center Ground Bass Badge */}
              <circle cx="210" cy="210" r="78" fill="rgba(16,25,34,0.88)" stroke="rgba(229,184,92,0.35)" strokeWidth="2" />
              <text x="210" y="190" textAnchor="middle" fill="#E5B85C" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                GROUND BASS
              </text>
              <text x="210" y="213" textAnchor="middle" fill="#F3ECE0" fontSize="18" fontFamily="Instrument Serif, Noto Serif SC, serif" fontWeight="900">
                32 小节低音
              </text>
              <text x="210" y="233" textAnchor="middle" fill="rgba(243,236,224,0.72)" fontSize="10" fontFamily="JetBrains Mono, monospace">
                G · F# · E · D · B · C · D · G
              </text>

              {/* 32 Nodes around the wheel */}
              {WHEEL_NODES.map((node, i) => {
                const angle = (i / 32) * Math.PI * 2 - Math.PI / 2;
                const r = node.category === 'canon' ? 166 : 152;
                const cx = 210 + Math.cos(angle) * r;
                const cy = 210 + Math.sin(angle) * r;
                const isSelected = selectedIdx === i;
                const fill = CATEGORY_STYLE[node.category].color;
                const radius = isSelected ? 14 : node.category === 'canon' || node.category === 'aria' || node.category === 'overture' ? 10.5 : 7.5;

                return (
                  <g
                    key={node.short}
                    onClick={() => handleSelect(i)}
                    className="cursor-pointer"
                  >
                    {node.category === 'canon' && (
                      <line
                        x1={210 + Math.cos(angle) * 82}
                        y1={210 + Math.sin(angle) * 82}
                        x2={cx}
                        y2={cy}
                        stroke="rgba(229,184,92,0.22)"
                        strokeWidth={isSelected ? 2.5 : 1}
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill={fill}
                      stroke={isSelected ? '#FFFFFF' : '#17222D'}
                      strokeWidth={isSelected ? 3 : 1.5}
                    />
                    {(node.category === 'canon' || node.category === 'aria' || node.category === 'overture' || node.category === 'quodlibet' || isSelected) && (
                      <text
                        x={210 + Math.cos(angle) * (r + 22)}
                        y={210 + Math.sin(angle) * (r + 22) + 3}
                        textAnchor="middle"
                        fill={isSelected ? '#FFFFFF' : fill}
                        fontSize="9.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="800"
                      >
                        {node.index === 0 ? 'ARIA' : node.index === 31 ? 'END' : node.index}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Quick Tap Strip for Key Milestones */}
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {MOBILE_HIGHLIGHTS.map((idx) => {
              const n = WHEEL_NODES[idx];
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={n.short}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`px-2.5 py-1 rounded-full font-mono-tech text-[11px] font-bold transition-all cursor-pointer touch-manipulation ${
                    isSelected
                      ? 'bg-[#E5B85C] text-[#17222D]'
                      : 'bg-white/10 text-[#F3ECE0]/80 hover:bg-white/20'
                  }`}
                >
                  {n.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Manuscript Inspection Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-[2rem] bg-[#F3ECE0] text-[#17222D] p-5 sm:p-6 shadow-xl -rotate-[0.5deg]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className="px-3 py-0.5 rounded-full font-mono-tech text-[10px] font-extrabold text-[#17222D]"
                style={{ backgroundColor: CATEGORY_STYLE[current.category].color }}
              >
                {CATEGORY_STYLE[current.category].label}
              </span>
              <span className="font-mono-tech text-xs font-bold text-[#17222D]/60">
                BWV 988 · #{current.short}
              </span>
            </div>

            <h4 className="font-editorial font-black text-2xl sm:text-3xl leading-tight mt-2">
              {current.title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#17222D]/85">
              {current.summary}
            </p>

            {/* Ground Bass Step Strip */}
            <div className="mt-4 pt-3 border-t border-[#17222D]/15">
              <div className="font-mono-tech text-[10px] font-bold text-[#17222D]/60 uppercase mb-2">
                八音下行低音骨架实时追踪
              </div>
              <div className="grid grid-cols-8 gap-1">
                {current.bass.map((b, i) => (
                  <div
                    key={`${b}-${i}`}
                    className={`rounded-lg py-1.5 text-center font-mono-tech text-[11px] font-extrabold transition-all ${
                      playingStep === i
                        ? 'bg-[#17222D] text-[#E5B85C] scale-110'
                        : 'bg-[#17222D]/10 text-[#17222D]/80'
                    }`}
                  >
                    {b.replace(/\d/, '')}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => void playNodeMotif(current)}
              className="tactile-btn mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#17222D] text-[#E5B85C] font-extrabold text-sm cursor-pointer touch-manipulation"
            >
              <Play className="w-4 h-4 fill-current" />
              听这段低音骨架与{current.category === 'canon' ? '卡农模仿' : '主题动机'}
            </button>
          </div>

          {/* Color Legend */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono-tech text-[#F3ECE0]/80">
            {(['canon', 'overture', 'dance', 'virtuoso'] as const).map((cat) => (
              <div key={cat} className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: CATEGORY_STYLE[cat].color }} />
                <span className="truncate">{CATEGORY_STYLE[cat].label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
