import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Square, CheckCircle2, Circle, ExternalLink, Loader2, Disc3 } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  markSourceStopped,
  playToneVoice,
  registerStopHandler,
  type TimbreType,
} from '../../lib/audioEngine';

interface OrbitEra {
  id: string;
  span: string;
  ageSpan: string;
  title: string;
  city: string;
  worksCount: string;
  intensity: number; // 0-100
  color: string;
  summary: string;
  milestones: Array<{ year: string; event: string; work: string }>;
  timbre: TimbreType;
  sampleLabel: string;
  notes: Array<{ note: string | string[]; delay: number; duration: number; vel: number }>;
}

const ORBIT_ERAS: OrbitEra[] = [
  {
    id: 'salzburg',
    span: '1756 — 1781',
    ageSpan: '0 — 25 岁',
    title: '萨尔茨堡神童与出走',
    city: '萨尔茨堡 · 巴黎 · 意大利',
    worksCount: '约 360 部作品',
    intensity: 64,
    color: '#E8C587',
    summary:
      '童年三分之一时光在欧洲颠簸马车上度过，听一遍就能默写意大利歌剧与巴洛克圣咏。二十五岁与萨尔茨堡大主教彻底决裂，挣脱贵族仆役身份，只身奔赴维也纳。',
    milestones: [
      { year: '1762', event: '六岁在维也纳美泉宫为女皇演奏', work: 'K.1 早期小步舞曲' },
      { year: '1773', event: '十七岁写出首部震撼乐坛的小调交响曲', work: 'g 小调第 25 交响曲 K.183' },
      { year: '1778', event: '巴黎丧母后写下孤愤凌厉的键盘杰作', work: 'a 小调钢琴奏鸣曲 K.310' },
    ],
    timbre: 'piano',
    sampleLabel: 'K.310 早期风暴动机 · 真实钢琴采样',
    notes: [
      { note: ['A2', 'C3', 'E3'], delay: 0.0, duration: 0.55, vel: 0.84 },
      { note: 'E5', delay: 0.02, duration: 0.45, vel: 0.9 },
      { note: 'F5', delay: 0.42, duration: 0.25, vel: 0.86 },
      { note: 'E5', delay: 0.64, duration: 0.28, vel: 0.84 },
      { note: 'D5', delay: 0.9, duration: 0.32, vel: 0.86 },
      { note: ['A3', 'C4', 'E4'], delay: 1.2, duration: 0.88, vel: 0.88 },
    ],
  },
  {
    id: 'vienna',
    span: '1781 — 1790',
    ageSpan: '25 — 34 岁',
    title: '维也纳黄金十年',
    city: '维也纳 · 布拉格',
    worksCount: '约 230 部巅峰杰作',
    intensity: 92,
    color: '#D94B5C',
    summary:
      '作为欧洲历史上首位彻底靠票房、出版与私人教学谋生的自由作曲家，他在十年间写完最伟大的钢琴协奏曲系列、达·蓬特三部歌剧，并在 1788 年夏天六周内连写三部终极交响曲。',
    milestones: [
      { year: '1785', event: '开创浪漫派先声的暗影协奏曲', work: 'd 小调第 20 钢协 K.466' },
      { year: '1786', event: '与词作家达·蓬特引爆维也纳剧院', work: '《费加罗的婚礼》K.492' },
      { year: '1788', event: '六周奇迹连创三部交响丰碑', work: '第 39、40、41 号交响曲' },
    ],
    timbre: 'strings',
    sampleLabel: '维也纳黄金期木管弦乐合鸣 · 真实弦乐采样',
    notes: [
      { note: ['D3', 'F3', 'A3'], delay: 0.0, duration: 0.68, vel: 0.82 },
      { note: ['G3', 'Bb3', 'D4'], delay: 0.6, duration: 0.68, vel: 0.86 },
      { note: ['A3', 'C#4', 'E4'], delay: 1.2, duration: 0.72, vel: 0.88 },
      { note: ['D4', 'F4', 'A4', 'D5'], delay: 1.85, duration: 1.05, vel: 0.9 },
    ],
  },
  {
    id: '1791',
    span: '1791',
    ageSpan: '35 岁最后一年',
    title: '天鹅绝唱与不朽终章',
    city: '维也纳',
    worksCount: '单年井喷 30+ 部遗作',
    intensity: 100,
    color: '#8DA2F2',
    summary:
      '疾病缠身且债务未清，笔锋却达到化繁为简的澄明境界。同一年度里，他把单簧管的醇厚暖色写进协奏曲，在郊区剧院捧红德语歌剧《魔笛》，并在病榻上为自己写下《安魂曲》。',
    milestones: [
      { year: '1791.09', event: '维也纳郊区剧院连演百场轰动全城', work: '《魔笛》K.620' },
      { year: '1791.10', event: '为挚友施塔德勒留下最温柔的秋日告别', work: 'A 大调单簧管协奏曲 K.622' },
      { year: '1791.12', event: '病榻上写至流泪之日第八小节停笔', work: 'd 小调安魂曲 K.626' },
    ],
    timbre: 'clarinet',
    sampleLabel: 'K.622 单簧管协奏曲柔板气息 · 真实单簧管采样',
    notes: [
      { note: 'C#5', delay: 0.0, duration: 0.65, vel: 0.82 },
      { note: 'B4', delay: 0.62, duration: 0.55, vel: 0.78 },
      { note: 'A4', delay: 1.14, duration: 0.75, vel: 0.84 },
      { note: 'E4', delay: 1.82, duration: 0.95, vel: 0.8 },
      { note: 'A4', delay: 2.65, duration: 1.1, vel: 0.84 },
    ],
  },
];

interface CanonicalRecording {
  id: string;
  catalogue: string;
  title: string;
  performers: string;
  timestamp: string;
  listenFor: string;
  biliUrl: string;
  ytUrl: string;
}

const CANONICAL_RECORDINGS: CanonicalRecording[] = [
  {
    id: 'rec-k466',
    catalogue: 'K.466',
    title: 'd 小调第 20 号钢琴协奏曲 · 第一乐章',
    performers: '内田光子（钢琴/指挥）或 默里·佩拉西亚 × 英国室内乐团',
    timestamp: '02:18 — 04:05',
    listenFor: '听低音弦乐压抑铺垫两分钟后，独奏钢琴孤身走入时的叹息落键，以及随后爆发的暴风骤雨。',
    biliUrl: 'https://search.bilibili.com/all?keyword=莫扎特+第20钢琴协奏曲+内田光子+K466',
    ytUrl: 'https://www.youtube.com/results?search_query=Mozart+Piano+Concerto+No+20+K466+Mitsuko+Uchida',
  },
  {
    id: 'rec-k551',
    catalogue: 'K.551',
    title: 'C 大调第 41 号交响曲“朱庇特” · 第四乐章终曲',
    performers: '卡尔·伯姆 × 维也纳爱乐 / 克劳迪奥·阿巴多 × 莫扎特乐团',
    timestamp: '06:10 — 08:40',
    listenFor: '留意尾声中五个主题同时叠进五声部赋格的惊人瞬间，弦乐与木管在高速对位里如万花筒般发光。',
    biliUrl: 'https://search.bilibili.com/all?keyword=莫扎特+第41交响曲+朱庇特+伯姆+阿巴多',
    ytUrl: 'https://www.youtube.com/results?search_query=Mozart+Symphony+No+41+Jupiter+Finale+Abbado+Bohm',
  },
  {
    id: 'rec-k516',
    catalogue: 'K.516',
    title: 'g 小调弦乐五重奏 · 第三乐章柔板',
    performers: '阿瑟·格吕米奥五重奏团（Grumiaux Trio + Gerecz / Lesueur）',
    timestamp: '00:00 — 03:30',
    listenFor: '五把弦乐全部加上弱音器，双中提琴撑起深沉天鹅绒般的暗色空间，细腻到能听见松香与呼吸。',
    biliUrl: 'https://search.bilibili.com/all?keyword=莫扎特+g小调弦乐五重奏+K516+格吕米奥',
    ytUrl: 'https://www.youtube.com/results?search_query=Mozart+String+Quintet+K516+Grumiaux',
  },
  {
    id: 'rec-k492',
    catalogue: 'K.492',
    title: '《费加罗的婚礼》第二幕终曲重唱',
    performers: '卡尔·伯姆（柏林德意志歌剧院）/ 勒内·雅各布斯（古乐版）',
    timestamp: '11:45 — 20:10',
    listenFor: '听园丁抱花盆闯入后节奏翻倍，直到七人分成两派同时唱出不同台词却依然清澈剔透的复调高潮。',
    biliUrl: 'https://search.bilibili.com/all?keyword=费加罗的婚礼+第二幕终曲+伯姆+雅各布斯',
    ytUrl: 'https://www.youtube.com/results?search_query=Mozart+Marriage+of+Figaro+Act+2+Finale+Rene+Jacobs+Bohm',
  },
  {
    id: 'rec-k626',
    catalogue: 'K.626',
    title: 'd 小调安魂曲 · 流泪之日（Lacrimosa）',
    performers: '卡尔·伯姆 × 维也纳爱乐 / 约翰·艾略特·加德纳古乐版',
    timestamp: '00:00 — 03:15',
    listenFor: '前八小节合唱团沿半音阶艰难攀升至高点，那是莫扎特留在人间的最后几行亲笔手稿。',
    biliUrl: 'https://search.bilibili.com/all?keyword=莫扎特+安魂曲+流泪之日+Lacrimosa+伯姆',
    ytUrl: 'https://www.youtube.com/results?search_query=Mozart+Requiem+Lacrimosa+Bohm+Gardiner',
  },
];

const STORAGE_KEY = 'sonora-issue07-mozart-checked';

export default function MozartLifeTimeline() {
  const [activeEraId, setActiveEraId] = useState<string>('vienna');
  const [playingEraId, setPlayingEraId] = useState<string | null>(null);
  const [loadingEraId, setLoadingEraId] = useState<string | null>(null);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const timerRef = useRef<number | null>(null);

  const activeEra = ORBIT_ERAS.find((e) => e.id === activeEraId) ?? ORBIT_ERAS[1];

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCheckedIds(parsed);
      }
    } catch {
      // ignore storage errors
    }

    const unregister = registerStopHandler('mozart-life-orbit', () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setPlayingEraId(null);
    });
    return unregister;
  }, []);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const playEraTheme = async (era: OrbitEra) => {
    setActiveEraId(era.id);
    if (playingEraId === era.id) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setPlayingEraId(null);
      markSourceStopped('mozart-life-orbit');
      return;
    }

    setLoadingEraId(era.id);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) {
      setLoadingEraId(null);
      return;
    }
    await ensureInstrumentFast(era.timbre, 10000);
    setLoadingEraId(null);

    const maxEnd = Math.max(...era.notes.map((n) => n.delay + n.duration));
    const totalMs = Math.round((maxEnd + 0.35) * 1000);

    activateSource(
      'mozart-life-orbit',
      {
        label: era.sampleLabel,
        emotion: era.span,
        color: era.color,
      },
      totalMs
    );

    setPlayingEraId(era.id);
    era.notes.forEach((n, idx) => {
      const rubato = idx === 0 ? 0 : ((idx % 3) - 1) * 0.009;
      playToneVoice(n.note, era.timbre, Math.max(0.01, n.delay + rubato), n.duration * 1.18, n.vel);
    });

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setPlayingEraId(null);
    }, totalMs);
  };

  return (
    <div className="space-y-8">
      {/* Part 1: 35-Year Creative Orbit */}
      <div className="rounded-[2.2rem] bg-black/38 backdrop-blur-md p-5 sm:p-8 text-[#F5EFE6] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.7)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E8C587]">
              INTERACTIVE CHART 03 · 35-YEAR CREATIVE ORBIT
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl text-[#F5EFE6] mt-1.5">
              1756 — 1791：三十五年燃烧轨迹
            </h3>
            <p className="text-xs sm:text-sm text-[#F5EFE6]/72 mt-1.5 max-w-2xl leading-relaxed">
              切换莫扎特生命的三段轨道，观察他的创作密度如何在维也纳十年与最后一年 1791 飙升至人类音乐史的极限。
            </p>
          </div>
          <div className="font-mono-tech text-xs text-[#E8C587] bg-[#E8C587]/12 px-3.5 py-1.5 rounded-full self-start md:self-auto">
            总计 626 部克歇尔编号作品
          </div>
        </div>

        {/* 3 Era Orbit Selector Bars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-7">
          {ORBIT_ERAS.map((era) => {
            const isSelected = era.id === activeEra.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => void playEraTheme(era)}
                className={`tactile-btn touch-manipulation text-left rounded-3xl p-4 sm:p-5 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#682030] to-[#1D243C] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.6)]'
                    : 'bg-white/6 hover:bg-white/11'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-extrabold" style={{ color: era.color }}>
                    {era.span}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#F5EFE6]/60">{era.ageSpan}</span>
                </div>
                <div className="font-editorial font-black text-xl text-[#F5EFE6] mt-1.5">
                  {era.title}
                </div>
                <div className="text-[11px] text-[#F5EFE6]/65 mt-1">{era.worksCount}</div>

                {/* Creative Intensity Meter */}
                <div className="mt-3.5">
                  <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#F5EFE6]/60 mb-1">
                    <span>创作能量密度</span>
                    <span>{era.intensity}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${era.intensity}%`, background: era.color }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Era Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-white/6 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E8C587]">
                {activeEra.city}
              </span>
              <button
                type="button"
                onClick={() => void playEraTheme(activeEra)}
                className="tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8C587] text-[#171219] text-[11px] font-extrabold cursor-pointer"
              >
                {loadingEraId === activeEra.id ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    载入中
                  </>
                ) : playingEraId === activeEra.id ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    停止
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    听该时期音色
                  </>
                )}
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#F5EFE6]/86">{activeEra.summary}</p>
            <div className="text-[11px] font-mono-tech text-[#F5EFE6]/55">
              声学采样：{activeEra.sampleLabel}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {activeEra.milestones.map((m) => (
              <div
                key={m.year + m.work}
                className="rounded-2xl bg-[#101628]/75 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-start gap-3">
                  <span
                    className="shrink-0 font-mono-tech text-xs font-extrabold px-2.5 py-1 rounded-full bg-white/8"
                    style={{ color: activeEra.color }}
                  >
                    {m.year}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#F5EFE6]">{m.work}</div>
                    <div className="text-xs text-[#F5EFE6]/70 mt-0.5">{m.event}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part 2: Canonical Real Recordings Archive + localStorage Check-in */}
      <div className="rounded-[2.2rem] bg-gradient-to-br from-[#2B1420]/90 via-[#191E33]/92 to-[#121728]/95 backdrop-blur-md p-5 sm:p-8 text-[#F5EFE6] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.75)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E8C587]">
              <Disc3 className="w-4 h-4" />
              CANONICAL REAL RECORDINGS ARCHIVE
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl text-[#F5EFE6] mt-1.5">
              权威真实录音听单与打卡档案
            </h3>
            <p className="text-xs sm:text-sm text-[#F5EFE6]/72 mt-1.5 max-w-2xl leading-relaxed">
              电子合成音永远演不出维也纳爱乐的木管呼吸与格吕米奥的琴弦温度。以下五份名盘精准标注黄金听点，点开实听后可随时打卡存档。
            </p>
          </div>

          <div className="shrink-0 rounded-2xl bg-black/35 px-4 py-2.5 text-right">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E8C587]">
              LISTENING CHECK-IN
            </div>
            <div className="font-display font-extrabold text-xl text-[#F5EFE6]">
              {checkedIds.length} / {CANONICAL_RECORDINGS.length}{' '}
              <span className="text-xs font-normal text-[#F5EFE6]/65">已聆听</span>
            </div>
          </div>
        </div>

        <div className="space-y-3.5">
          {CANONICAL_RECORDINGS.map((rec) => {
            const isChecked = checkedIds.includes(rec.id);
            return (
              <div
                key={rec.id}
                className={`rounded-3xl p-4 sm:p-5 transition-colors ${
                  isChecked ? 'bg-[#E8C587]/14' : 'bg-white/6'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <button
                      type="button"
                      onClick={() => toggleCheck(rec.id)}
                      aria-label={`标记已听 ${rec.title}`}
                      className="tactile-btn touch-manipulation mt-0.5 shrink-0 text-[#E8C587] cursor-pointer"
                    >
                      {isChecked ? (
                        <CheckCircle2 className="w-6 h-6 fill-[#E8C587]/20" />
                      ) : (
                        <Circle className="w-6 h-6 text-[#F5EFE6]/40 hover:text-[#E8C587]" />
                      )}
                    </button>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#7A2330] text-[#FFD8DD] font-mono-tech text-[10px] font-extrabold">
                          {rec.catalogue}
                        </span>
                        <span className="font-mono-tech text-[11px] font-bold text-[#E8C587]">
                          黄金听点 {rec.timestamp}
                        </span>
                      </div>
                      <h4 className="font-editorial font-black text-lg sm:text-xl text-[#F5EFE6]">
                        {rec.title}
                      </h4>
                      <div className="text-xs font-semibold text-[#F5EFE6]/78 mt-0.5">
                        推荐版本：{rec.performers}
                      </div>
                      <p className="text-xs sm:text-sm text-[#F5EFE6]/72 mt-1.5 leading-relaxed">
                        {rec.listenFor}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:shrink-0 pl-9 lg:pl-0">
                    <a
                      href={rec.biliUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#E8C587] text-[#171219] font-extrabold text-xs"
                    >
                      B站实听
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={rec.ytUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 text-[#F5EFE6] hover:bg-white/18 font-extrabold text-xs"
                    >
                      YouTube
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
