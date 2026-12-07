import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Circle, Headphones, Play, Sliders } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  playToneVoice,
  registerStopHandler,
} from '../../lib/audioEngine';
import RealHighlightPlayer from '../RealHighlightPlayer';
import type { RealHighlightId } from '../../lib/realHighlights';

interface InterpreterSpec {
  id: 'gould55' | 'gould81' | 'schiff';
  highlightId: RealHighlightId;
  name: string;
  year: string;
  duration: string;
  tagline: string;
  color: string;
  // 0..100 scale for 3 axes
  tempo: number;
  pedal: number;
  granularity: number;
  noteDurFactor: number;
  stepMs: number;
  analysis: string;
  listeningCue: string;
}

const INTERPRETERS: InterpreterSpec[] = [
  {
    id: 'gould55',
    highlightId: 'i06-goldberg-gould55',
    name: '格伦·古尔德 1955',
    year: '1955 · CBS 纽约录音室',
    duration: '38 分 27 秒',
    tagline: '疾风骤雨的青春电光',
    color: '#D97A54',
    tempo: 94,
    pedal: 8,
    granularity: 96,
    noteDurFactor: 0.58,
    stepMs: 245,
    analysis:
      '二十二岁的古尔德几乎彻底舍弃延音踏板，用干脆利落的断奏把施坦威弹出了羽管键琴般的钢丝弹性。声部线条像刻刀划在铜板上一样清晰，速度之快令当时古典乐坛震动。',
    listeningCue: '留意咏叹调之后第一变奏如何像起跑枪响般瞬间弹射出去。',
  },
  {
    id: 'gould81',
    highlightId: 'i06-goldberg-gould81',
    name: '格伦·古尔德 1981',
    year: '1981 · 辞世前一年重录',
    duration: '51 分 14 秒',
    tagline: '数学比例统一的建筑沉思',
    color: '#E5B85C',
    tempo: 56,
    pedal: 22,
    granularity: 84,
    noteDurFactor: 0.88,
    stepMs: 365,
    analysis:
      '二十六年后古尔德重返录音室，速度沉静下来，不再炫耀手指极限，转而把整部变奏曲的速度按严格整数比例锁死。每一段变奏都像同一座教堂里缓缓移动的柱影，深沉且带着微微哼唱。',
    listeningCue: '听开头咏叹调的每个装饰音如何缓慢落定，低音线条如大提琴般厚重。',
  },
  {
    id: 'schiff',
    highlightId: 'i06-goldberg-schiff',
    name: '安德拉斯·席夫',
    year: '1982 Decca / 2001 ECM 现场',
    duration: '约 72 分钟（完整反复）',
    tagline: '温暖歌唱与巴洛克饰音典范',
    color: '#67B0D1',
    tempo: 66,
    pedal: 58,
    granularity: 62,
    noteDurFactor: 1.24,
    stepMs: 325,
    analysis:
      '席夫遵循巴赫乐谱上的所有反复记号，在每次反复时即兴加入优雅的巴洛克装饰音。他善用微妙的半踏板让声部像弦乐四重奏般自然连贯，赋予数学结构温润的人声呼吸。',
    listeningCue: '重点听每个段落第二次反复时右手即兴生出的细密颤音与回音。',
  },
];

interface CanonicalRecording {
  id: string;
  highlightId: RealHighlightId;
  bwv: string;
  work: string;
  performers: string;
  timestamp: string;
  cue: string;
  accent: string;
  bilibiliUrl: string;
  youtubeUrl: string;
}

const CANONICAL_ARCHIVE: CanonicalRecording[] = [
  {
    id: 'goldberg-gould-schiff',
    highlightId: 'i06-goldberg-gould81',
    bwv: 'BWV 988',
    work: '哥德堡变奏曲 · 咏叹调与卡农',
    performers: '格伦·古尔德 1981 版 / 安德拉斯·席夫 ECM 现场版',
    timestamp: '00:00 咏叹调 · 24:10 第 16 变奏序曲 · 38:40 第 25 变奏黑珍珠',
    cue: '同一份乐谱，一边是极致的建筑内省，一边是温暖的人声歌唱，对照听完立刻懂巴赫诠释学。',
    accent: '#E5B85C',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=古尔德+1981+哥德堡变奏曲',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Glenn+Gould+1981+Goldberg+Variations+BWV+988',
  },
  {
    id: 'chaconne-milstein',
    highlightId: 'i06-chaconne',
    bwv: 'BWV 1004',
    work: 'd 小调第二无伴奏小提琴组曲 · 恰空',
    performers: '内森·米尔斯坦 / 阿图尔·格吕米奥',
    timestamp: '00:00 三音和弦庄严开篇 · 06:45 拨开云雾转入 D 大调 · 11:20 悲壮回归 d 小调',
    cue: '仅凭四根琴弦撑起十五分钟交响级大厦。留意中段骤然转入大调时，仿佛哥特教堂彩窗被阳光穿透。',
    accent: '#D97A54',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=米尔斯坦+巴赫+恰空+BWV1004',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Nathan+Milstein+Bach+Chaconne+BWV+1004',
  },
  {
    id: 'brandenburg-5-gardiner',
    highlightId: 'i06-brandenburg5',
    bwv: 'BWV 1050',
    work: '勃兰登堡协奏曲第 5 号 · 第一乐章',
    performers: '特雷弗·平诺克 / 加德纳古乐版',
    timestamp: '04:30 弦乐退场 · 05:15–09:40 长达五分钟的羽管键琴独奏华彩',
    cue: '西方音乐史第一段真正的键盘独奏协奏华彩。原本躲在角落伴奏的羽管键琴突然掀翻桌子，统治全场五分钟。',
    accent: '#72B087',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=加德纳+勃兰登堡协奏曲+第5号',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Gardiner+Bach+Brandenburg+Concerto+No+5+BWV+1050',
  },
  {
    id: 'st-matthew-gardiner',
    highlightId: 'i06-st-matthew',
    bwv: 'BWV 244',
    work: '马太受难曲 · 开场双合唱团大合唱',
    performers: '约翰·艾略特·加德纳 / 铃木雅明巴赫古乐团',
    timestamp: '00:00 低音持续踏板如十字架脚步 · 02:18 第一与第二合唱团左右问答 · 03:20 童声圣咏破空而入',
    cue: '戴上耳机感受莱比锡圣托马斯教堂的立体声建筑：左右两支乐团与合唱团隔空对话，童声圣咏从穹顶垂下。',
    accent: '#67B0D1',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=铃木雅明+马太受难曲+开场合唱',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Masaaki+Suzuki+St+Matthew+Passion+Kommt+ihr+Tochter',
  },
];

const STORAGE_KEY = 'sonora-issue06-bach-archive-v1';

// 3-axis triangle radar coordinates (center 130, 122, radius 86)
function radarPoint(angleDeg: number, value: number): [number, number] {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const r = (value / 100) * 86;
  return [130 + Math.cos(rad) * r, 128 + Math.sin(rad) * r];
}

export default function BachInterpretationLab() {
  const [selectedId, setSelectedId] = useState<InterpreterSpec['id']>('gould81');
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [playingDemo, setPlayingDemo] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCheckedIds(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPlayingDemo(false);
  };

  useEffect(() => {
    return registerStopHandler('issue06-interpretation-lab', clearTimers);
  }, []);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const active = INTERPRETERS.find((i) => i.id === selectedId) ?? INTERPRETERS[1];

  const playTouchDemo = async (spec: InterpreterSpec) => {
    clearTimers();
    await ensureAudioUnlocked();
    await ensureInstrumentFast('piano');

    const phrase: { rh: string; lh?: string }[] = [
      { rh: 'G4', lh: 'G2' },
      { rh: 'G4' },
      { rh: 'A4', lh: 'F#2' },
      { rh: 'B4' },
      { rh: 'A4', lh: 'E2' },
      { rh: 'G4' },
      { rh: 'F#4', lh: 'D2' },
      { rh: 'G4', lh: 'G2' },
    ];

    activateSource(
      'issue06-interpretation-lab',
      {
        label: `触键风格对照 · ${spec.name}`,
        emotion: 'STEINWAY',
        color: spec.color,
      },
      phrase.length * spec.stepMs + 700
    );
    setPlayingDemo(true);

    phrase.forEach((step, idx) => {
      const tId = window.setTimeout(() => {
        const dur = (spec.stepMs / 1000) * spec.noteDurFactor;
        const vel = spec.id === 'gould55' ? 0.88 : spec.id === 'gould81' ? 0.8 : 0.76;
        playToneVoice(step.rh, 'piano', 0, dur, vel);
        if (step.lh) {
          playToneVoice(step.lh, 'piano', 0.01, dur * 1.3, vel * 0.82);
        }
      }, idx * spec.stepMs + (idx % 2 === 0 ? -4 : 6));
      timersRef.current.push(tId);
    });

    const endId = window.setTimeout(() => setPlayingDemo(false), phrase.length * spec.stepMs + 200);
    timersRef.current.push(endId);
  };

  return (
    <div className="space-y-10">
      {/* PART A: 3-AXIS INTERPRETATION LAB */}
      <div className="rounded-[2.2rem] bg-black/35 backdrop-blur-md p-5 sm:p-7 text-[#F3ECE0] shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-widest uppercase text-[#E5B85C] mb-1.5">
              <Sliders className="w-3.5 h-3.5" />
              INTERACTIVE CHART 03 · 三派诠释坐标实验室
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-3xl text-white">
              古尔德 1955 vs 古尔德 1981 vs 安德拉斯·席夫
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {INTERPRETERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer touch-manipulation ${
                  selectedId === item.id
                    ? 'text-[#17222D] shadow-lg'
                    : 'bg-white/10 text-[#F3ECE0]/80 hover:bg-white/20'
                }`}
                style={selectedId === item.id ? { backgroundColor: item.color } : undefined}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: 3-Axis Radar Chart */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <svg viewBox="0 0 260 245" className="w-full max-w-[280px] h-auto" role="img" aria-label="速度、踏板量、颗粒感三轴雷达图">
              {[33, 66, 100].map((lvl) => {
                const p1 = radarPoint(0, lvl);
                const p2 = radarPoint(120, lvl);
                const p3 = radarPoint(240, lvl);
                return (
                  <polygon
                    key={lvl}
                    points={`${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`}
                    fill="none"
                    stroke="rgba(243,236,224,0.16)"
                    strokeWidth="1"
                  />
                );
              })}
              {[0, 120, 240].map((deg) => {
                const p = radarPoint(deg, 100);
                return (
                  <line
                    key={deg}
                    x1="130"
                    y1="128"
                    x2={p[0]}
                    y2={p[1]}
                    stroke="rgba(243,236,224,0.18)"
                    strokeWidth="1"
                  />
                );
              })}

              {/* All 3 Polygons (inactive subtle, active bright) */}
              {INTERPRETERS.map((spec) => {
                const pTempo = radarPoint(0, spec.tempo);
                const pPedal = radarPoint(120, spec.pedal);
                const pGran = radarPoint(240, spec.granularity);
                const isSel = spec.id === selectedId;
                return (
                  <polygon
                    key={spec.id}
                    points={`${pTempo[0]},${pTempo[1]} ${pPedal[0]},${pPedal[1]} ${pGran[0]},${pGran[1]}`}
                    fill={spec.color}
                    fillOpacity={isSel ? 0.38 : 0.08}
                    stroke={spec.color}
                    strokeWidth={isSel ? 3 : 1.2}
                    strokeOpacity={isSel ? 1 : 0.45}
                  />
                );
              })}

              <text x="130" y="26" textAnchor="middle" fill="#F3ECE0" fontSize="11" fontWeight="800">
                速度 TEMPO
              </text>
              <text x="228" y="192" textAnchor="middle" fill="#F3ECE0" fontSize="11" fontWeight="800">
                踏板量 PEDAL
              </text>
              <text x="34" y="192" textAnchor="middle" fill="#F3ECE0" fontSize="11" fontWeight="800">
                颗粒感 TOUCH
              </text>
            </svg>
          </div>

          {/* Right: Active Interpreter Card + Metric Bars + Steinway Demo */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-[2rem] bg-[#F3ECE0] text-[#17222D] p-5 sm:p-6 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span
                  className="px-3 py-0.5 rounded-full font-mono-tech text-[11px] font-extrabold text-[#17222D]"
                  style={{ backgroundColor: active.color }}
                >
                  {active.year}
                </span>
                <span className="font-mono-tech text-xs font-bold text-[#17222D]/70">
                  全曲时长 {active.duration}
                </span>
              </div>

              <h4 className="font-editorial font-black text-2xl sm:text-3xl mt-1">
                {active.name} · {active.tagline}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#17222D]/85">{active.analysis}</p>

              {/* 3 Horizontal Telemetry Bars */}
              <div className="mt-4 space-y-2.5">
                {[
                  { label: '行进速度', val: active.tempo },
                  { label: '踏板延音', val: active.pedal },
                  { label: '断奏颗粒', val: active.granularity },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between font-mono-tech text-[11px] font-bold text-[#17222D]/75 mb-1">
                      <span>{m.label}</span>
                      <span>{m.val} / 100</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#17222D]/12 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${m.val}%`, backgroundColor: active.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Real 30s Studio Master Highlight for Active Interpreter */}
              <div className="mt-4">
                <RealHighlightPlayer
                  key={active.highlightId}
                  trackId={active.highlightId}
                  title={`${active.name} · 哥德堡原盘实录`}
                  accentColor={active.color}
                  compact
                  className="!bg-[#17222D] !border-[#17222D]/20"
                />
              </div>

              <div className="mt-4 pt-3 border-t border-[#17222D]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs font-bold text-[#17222D]/80">听点：{active.listeningCue}</p>
                <button
                  type="button"
                  onClick={() => void playTouchDemo(active)}
                  className="tactile-btn shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#17222D] text-[#E5B85C] font-extrabold text-xs cursor-pointer touch-manipulation"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  {playingDemo ? '施坦威示范中…' : '施坦威触键对照'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PART B: CANONICAL REAL RECORDINGS ARCHIVE + CHECK-IN */}
      <div className="rounded-[2.2rem] bg-black/35 backdrop-blur-md p-5 sm:p-7 text-[#F3ECE0] shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-widest uppercase text-[#E5B85C] mb-1.5">
              <Headphones className="w-3.5 h-3.5" />
              CANONICAL REAL RECORDINGS · 权威实录坐标
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-3xl text-white">
              巴赫必听四座高峰与听点打卡
            </h3>
          </div>

          <div className="inline-flex items-center gap-2.5 bg-white/10 px-4 py-2 rounded-full self-start sm:self-auto">
            <span className="font-mono-tech text-xs text-[#E5B85C] font-bold">
              朝圣进度 {checkedIds.length} / {CANONICAL_ARCHIVE.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CANONICAL_ARCHIVE.map((rec) => {
            const done = checkedIds.includes(rec.id);
            return (
              <div
                key={rec.id}
                className={`rounded-[1.8rem] p-5 transition-all flex flex-col justify-between ${
                  done
                    ? 'bg-[#F3ECE0] text-[#17222D] shadow-xl'
                    : 'bg-white/10 text-[#F3ECE0]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className="px-2.5 py-0.5 rounded-full font-mono-tech text-[11px] font-extrabold text-[#17222D]"
                      style={{ backgroundColor: rec.accent }}
                    >
                      {rec.bwv}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleCheck(rec.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[11px] font-bold transition-colors cursor-pointer touch-manipulation ${
                        done
                          ? 'bg-[#17222D] text-[#E5B85C]'
                          : 'bg-white/10 text-[#F3ECE0]/85 hover:bg-white/20'
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                      {done ? '已打卡' : '标记已听'}
                    </button>
                  </div>

                  <h4 className="font-editorial font-black text-xl sm:text-2xl leading-snug">
                    {rec.work}
                  </h4>
                  <div className={`text-xs font-bold mt-1 ${done ? 'text-[#17222D]/70' : 'text-[#E5B85C]'}`}>
                    {rec.performers}
                  </div>
                  <div
                    className={`mt-2.5 rounded-xl px-3 py-2 font-mono-tech text-[11px] leading-relaxed ${
                      done ? 'bg-[#17222D]/8 text-[#17222D]/85' : 'bg-black/30 text-[#F3ECE0]/85'
                    }`}
                  >
                    {rec.timestamp}
                  </div>
                  <p className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${done ? 'text-[#17222D]/85' : 'text-[#F3ECE0]/85'}`}>
                    {rec.cue}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-current/10">
                  <RealHighlightPlayer
                    trackId={rec.highlightId}
                    title={rec.work}
                    subtitle={rec.performers}
                    accentColor={rec.accent}
                    bilibiliUrl={rec.bilibiliUrl}
                    youtubeUrl={rec.youtubeUrl}
                    className={done ? '!bg-[#17222D] !border-[#17222D]/20' : ''}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
