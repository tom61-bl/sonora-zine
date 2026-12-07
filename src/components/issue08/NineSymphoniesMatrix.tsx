import React, { useMemo, useState } from 'react';
import { Volume2, Square, Users, Clock, Flame, Music } from 'lucide-react';
import { useStore } from '@nanostores/react';
import { audioState, stopAllAudio } from '../../lib/audioEngine';
import { playBeethovenMotif, type AcousticNoteEvent } from './beethovenAudio';

interface SymphonySpec {
  num: number;
  roman: string;
  title: string;
  opus: string;
  year: number;
  keySig: string;
  durationMin: number;
  orchestraSize: number;
  intensity: number; // 1-100
  keyword: string;
  breakthrough: string;
  detail: string;
  instrumentTag: string;
  color: string;
  motif: AcousticNoteEvent[];
}

const SYMPHONIES: SymphonySpec[] = [
  {
    num: 1,
    roman: 'I',
    title: '第一交响曲',
    opus: 'Op.21',
    year: 1800,
    keySig: 'C 大调',
    durationMin: 26,
    orchestraSize: 36,
    intensity: 46,
    keyword: '礼貌的挑衅',
    breakthrough: '开篇第一个和弦便大胆偏离主调 C 大调，以属七和弦径直切入。',
    detail: '表面遵循海顿与莫扎特的双管古典编制，第三乐章却悄悄把优雅的小步舞曲加速成锋利诙谐曲，给维也纳保守乐评人来了记下马威。',
    instrumentTag: '双簧管 + 弦乐',
    color: '#D9822B',
    motif: [
      { notes: ['C3', 'E3', 'G3', 'Bb3'], timbre: 'strings', timeSec: 0, durationSec: 0.72, velocity: 0.85 },
      { notes: ['F3', 'A3', 'C4'], timbre: 'oboe', timeSec: 0.82, durationSec: 0.65, velocity: 0.82 },
      { notes: ['D3', 'F#3', 'A3', 'C4'], timbre: 'strings', timeSec: 1.55, durationSec: 0.72, velocity: 0.86 },
      { notes: ['G3', 'B3', 'D4'], timbre: 'strings', timeSec: 2.35, durationSec: 0.9, velocity: 0.88 },
    ],
  },
  {
    num: 2,
    roman: 'II',
    title: '第二交响曲',
    opus: 'Op.36',
    year: 1802,
    keySig: 'D 大调',
    durationMin: 33,
    orchestraSize: 38,
    intensity: 58,
    keyword: '失聪谷底的烈日',
    breakthrough: '写于海利根施塔特遗书同一年，音乐却充满令人惊愕的灿烂幽默与爆发力。',
    detail: '慢板引子规模空前拉长，谐谑曲的骤强骤弱像一连串恶作剧。他把私人痛苦锁在抽屉里，把生命力全部倾泻进谱纸。',
    instrumentTag: '弦乐 + 圆号',
    color: '#D17A22',
    motif: [
      { notes: ['D3', 'F#3', 'A3', 'D4'], timbre: 'strings', timeSec: 0, durationSec: 0.68, velocity: 0.92 },
      { notes: 'A3', timbre: 'french_horn', timeSec: 0.72, durationSec: 0.35, velocity: 0.85 },
      { notes: 'B3', timbre: 'french_horn', timeSec: 1.05, durationSec: 0.35, velocity: 0.84 },
      { notes: 'C#4', timbre: 'french_horn', timeSec: 1.38, durationSec: 0.35, velocity: 0.86 },
      { notes: ['D3', 'A3', 'D4', 'F#4'], timbre: 'strings', timeSec: 1.75, durationSec: 0.95, velocity: 0.94 },
    ],
  },
  {
    num: 3,
    roman: 'III',
    title: '第三交响曲·英雄',
    opus: 'Op.55',
    year: 1804,
    keySig: '降 E 大调',
    durationMin: 49,
    orchestraSize: 48,
    intensity: 88,
    keyword: '掀翻天花板',
    breakthrough: '首次扩充至三支圆号，时长暴涨至近五十分钟，第二乐章直接写进庄严葬礼进行曲。',
    detail: '原本题献给拿破仑，听说其称帝后怒而撕毁扉页。从此交响曲告别宫廷佐餐背景音，成为承载人类史诗的巨型剧场。',
    instrumentTag: '圆号 + 大提琴 + 弦乐',
    color: '#9E2E1D',
    motif: [
      { notes: ['Eb3', 'G3', 'Bb3', 'Eb4'], timbre: 'strings', timeSec: 0, durationSec: 0.34, velocity: 0.98 },
      { notes: ['Eb3', 'G3', 'Bb3', 'Eb4'], timbre: 'strings', timeSec: 0.5, durationSec: 0.34, velocity: 0.98 },
      { notes: 'Eb3', timbre: 'cello', timeSec: 1.02, durationSec: 0.52, velocity: 0.86 },
      { notes: 'G3', timbre: 'cello', timeSec: 1.54, durationSec: 0.42, velocity: 0.84 },
      { notes: 'Eb3', timbre: 'cello', timeSec: 1.96, durationSec: 0.42, velocity: 0.82 },
      { notes: 'Bb2', timbre: 'cello', timeSec: 2.38, durationSec: 0.5, velocity: 0.84 },
      { notes: 'C#3', timbre: 'french_horn', timeSec: 2.9, durationSec: 1.1, velocity: 0.92 },
    ],
  },
  {
    num: 4,
    roman: 'IV',
    title: '第四交响曲',
    opus: 'Op.60',
    year: 1806,
    keySig: '降 B 大调',
    durationMin: 34,
    orchestraSize: 44,
    intensity: 64,
    keyword: '两座巨峰间的希腊少女',
    breakthrough: '舒曼形容它夹在英雄与命运两座北欧巨人之间，开篇神秘的降 B 小调迷雾极具现代感。',
    detail: '大管与弦乐在终乐章展开令人屏息的十六分音符高速竞逐，证明贝多芬不仅会挥舞巨斧，也精通最轻灵的室内乐雕琢。',
    instrumentTag: '弦乐 + 钢琴',
    color: '#C78A3B',
    motif: [
      { notes: ['Bb2', 'F3', 'Bb3'], timbre: 'strings', timeSec: 0, durationSec: 1.0, velocity: 0.74 },
      { notes: 'Gb3', timbre: 'cello', timeSec: 0.95, durationSec: 0.65, velocity: 0.72 },
      { notes: 'F3', timbre: 'cello', timeSec: 1.62, durationSec: 0.68, velocity: 0.75 },
      { notes: ['Bb3', 'D4', 'F4', 'Bb4'], timbre: 'piano', timeSec: 2.35, durationSec: 0.85, velocity: 0.92 },
    ],
  },
  {
    num: 5,
    roman: 'V',
    title: '第五交响曲·命运',
    opus: 'Op.67',
    year: 1808,
    keySig: 'c 小调',
    durationMin: 33,
    orchestraSize: 60,
    intensity: 95,
    keyword: '穿过黑夜走向烈日',
    breakthrough: '首次在交响曲编入长号、短笛与低音大管，第三与第四乐章无缝衔接，靠定音鼓心跳引爆凯旋。',
    detail: '整部作品像一座由四音动机精密咬合的钢铁齿轮，把个人抗争与结构紧凑度推到古典交响曲的极致。',
    instrumentTag: '弦乐 + 定音鼓',
    color: '#B53822',
    motif: [
      { notes: ['G3', 'G4'], timbre: 'strings', timeSec: 0, durationSec: 0.18, velocity: 0.98 },
      { notes: ['G3', 'G4'], timbre: 'strings', timeSec: 0.2, durationSec: 0.18, velocity: 0.98 },
      { notes: ['G3', 'G4'], timbre: 'strings', timeSec: 0.4, durationSec: 0.18, velocity: 0.98 },
      { notes: ['Eb3', 'Eb4'], timbre: 'strings', timeSec: 0.62, durationSec: 0.92, velocity: 0.98 },
      { notes: 'C2', timbre: 'timpani', timeSec: 0.62, durationSec: 0.75, velocity: 0.96 },
      { notes: ['C3', 'E3', 'G3', 'C4'], timbre: 'strings', timeSec: 1.75, durationSec: 1.05, velocity: 0.96 },
    ],
  },
  {
    num: 6,
    roman: 'VI',
    title: '第六交响曲·田园',
    opus: 'Op.68',
    year: 1808,
    keySig: 'F 大调',
    durationMin: 42,
    orchestraSize: 54,
    intensity: 66,
    keyword: '五乐章自然呼吸',
    breakthrough: '打破四乐章定式，写下五个带文学标题的乐章，暴风雨段落直接开启浪漫派标题交响先河。',
    detail: '贝多芬特意在总谱扉页写明：比起绘画写生，更重情感表达。双簧管、长笛与单簧管化作林间夜莺、鹌鹑与布谷鸟的鸣唱。',
    instrumentTag: '双簧管 + 弦乐',
    color: '#6E7D4A',
    motif: [
      { notes: ['F3', 'C4'], timbre: 'strings', timeSec: 0, durationSec: 1.6, velocity: 0.72 },
      { notes: 'A4', timbre: 'oboe', timeSec: 0.2, durationSec: 0.32, velocity: 0.8 },
      { notes: 'Bb4', timbre: 'oboe', timeSec: 0.52, durationSec: 0.3, velocity: 0.82 },
      { notes: 'C5', timbre: 'oboe', timeSec: 0.82, durationSec: 0.5, velocity: 0.86 },
      { notes: 'A4', timbre: 'oboe', timeSec: 1.35, durationSec: 0.35, velocity: 0.8 },
      { notes: 'G4', timbre: 'oboe', timeSec: 1.72, durationSec: 0.75, velocity: 0.78 },
    ],
  },
  {
    num: 7,
    roman: 'VII',
    title: '第七交响曲',
    opus: 'Op.92',
    year: 1812,
    keySig: 'A 大调',
    durationMin: 39,
    orchestraSize: 52,
    intensity: 91,
    keyword: '舞蹈的神化',
    breakthrough: '瓦格纳盛赞它为舞蹈的神化，整部交响曲像被狂喜的酒神节奏引擎驱动。',
    detail: '第二乐章小快板首演当晚便因全场沸腾被迫当场加演：低音弦乐敲出长短短的绵延步点，一层层叠出悲悯而不可阻挡的潮汐。',
    instrumentTag: '中提琴 + 大提琴 + 弦乐',
    color: '#C24127',
    motif: [
      { notes: ['A2', 'E3', 'A3'], timbre: 'cello', timeSec: 0, durationSec: 0.55, velocity: 0.86 },
      { notes: ['A2', 'E3', 'A3'], timbre: 'viola', timeSec: 0.56, durationSec: 0.24, velocity: 0.78 },
      { notes: ['A2', 'E3', 'A3'], timbre: 'viola', timeSec: 0.82, durationSec: 0.24, velocity: 0.78 },
      { notes: ['A2', 'E3', 'A3'], timbre: 'cello', timeSec: 1.08, durationSec: 0.45, velocity: 0.84 },
      { notes: ['C3', 'E3', 'A3'], timbre: 'strings', timeSec: 1.56, durationSec: 0.48, velocity: 0.86 },
      { notes: ['B2', 'E3', 'G#3'], timbre: 'strings', timeSec: 2.08, durationSec: 0.85, velocity: 0.88 },
    ],
  },
  {
    num: 8,
    roman: 'VIII',
    title: '第八交响曲',
    opus: 'Op.93',
    year: 1812,
    keySig: 'F 大调',
    durationMin: 26,
    orchestraSize: 46,
    intensity: 72,
    keyword: '节拍器的黑色幽默',
    breakthrough: '贝多芬私下爱称它为我的小 F 大调交响曲，第二乐章用轻巧木管模仿好友梅尔策尔刚发明的节拍器。',
    detail: '看似回归古典短小篇幅，终乐章却故意安插一颗突兀的升 C 音，像定时炸弹一样炸开看似规矩的古典表面。',
    instrumentTag: '双簧管 + 弦乐 + 定音鼓',
    color: '#B57B2C',
    motif: [
      { notes: 'C5', timbre: 'oboe', timeSec: 0, durationSec: 0.16, velocity: 0.82 },
      { notes: 'C5', timbre: 'oboe', timeSec: 0.18, durationSec: 0.16, velocity: 0.78 },
      { notes: 'C5', timbre: 'oboe', timeSec: 0.36, durationSec: 0.16, velocity: 0.8 },
      { notes: 'C5', timbre: 'oboe', timeSec: 0.54, durationSec: 0.16, velocity: 0.78 },
      { notes: ['F3', 'A3', 'C4', 'F4'], timbre: 'strings', timeSec: 0.78, durationSec: 0.42, velocity: 0.9 },
      { notes: 'F2', timbre: 'timpani', timeSec: 1.24, durationSec: 0.55, velocity: 0.92 },
      { notes: ['C#3', 'C#4'], timbre: 'strings', timeSec: 1.82, durationSec: 0.65, velocity: 0.96 },
    ],
  },
  {
    num: 9,
    roman: 'IX',
    title: '第九交响曲·合唱',
    opus: 'Op.125',
    year: 1824,
    keySig: 'd 小调',
    durationMin: 68,
    orchestraSize: 115,
    intensity: 100,
    keyword: '人声破壁与星辰大海',
    breakthrough: '首次在大型交响曲终乐章引入四位独唱家与百人合唱团，并把定音鼓推成谐谑曲的主角。',
    detail: '全曲开篇从空洞的五度星云中诞生。第四乐章先由大提琴与低音提琴逐一否决前三个乐章，才让《欢乐颂》的简朴旋律像星火燎原般升起。',
    instrumentTag: '大提琴 + 弦乐 + 定音鼓',
    color: '#9E2E1D',
    motif: [
      { notes: 'F#3', timbre: 'cello', timeSec: 0, durationSec: 0.34, velocity: 0.86 },
      { notes: 'F#3', timbre: 'cello', timeSec: 0.36, durationSec: 0.34, velocity: 0.84 },
      { notes: 'G3', timbre: 'cello', timeSec: 0.72, durationSec: 0.34, velocity: 0.88 },
      { notes: 'A3', timbre: 'cello', timeSec: 1.08, durationSec: 0.36, velocity: 0.92 },
      { notes: 'A3', timbre: 'strings', timeSec: 1.46, durationSec: 0.34, velocity: 0.9 },
      { notes: 'G3', timbre: 'strings', timeSec: 1.82, durationSec: 0.34, velocity: 0.88 },
      { notes: 'F#3', timbre: 'strings', timeSec: 2.18, durationSec: 0.34, velocity: 0.86 },
      { notes: 'E3', timbre: 'strings', timeSec: 2.54, durationSec: 0.34, velocity: 0.84 },
      { notes: ['D2', 'D3', 'F#3', 'A3'], timbre: 'strings', timeSec: 2.9, durationSec: 0.95, velocity: 0.96 },
      { notes: 'D2', timbre: 'timpani', timeSec: 2.9, durationSec: 0.75, velocity: 0.94 },
    ],
  },
];

type SortMode = 'num' | 'durationMin' | 'orchestraSize' | 'intensity';

export default function NineSymphoniesMatrix() {
  const [sortBy, setSortBy] = useState<SortMode>('num');
  const [selectedNum, setSelectedNum] = useState<number>(3);
  const [loadingNum, setLoadingNum] = useState<number | null>(null);
  const audio = useStore(audioState);

  const sorted = useMemo(() => {
    const list = [...SYMPHONIES];
    if (sortBy === 'num') return list.sort((a, b) => a.num - b.num);
    return list.sort((a, b) => b[sortBy] - a[sortBy]);
  }, [sortBy]);

  const activeSym = SYMPHONIES.find((s) => s.num === selectedNum) ?? SYMPHONIES[2];
  const activeSourceId = `beethoven-sym-${activeSym.num}`;
  const isPlayingActive = audio.isPlaying && audio.activeSourceId === activeSourceId;

  const handlePlay = async (sym: SymphonySpec) => {
    const sid = `beethoven-sym-${sym.num}`;
    if (audio.isPlaying && audio.activeSourceId === sid) {
      stopAllAudio();
      return;
    }
    setSelectedNum(sym.num);
    setLoadingNum(sym.num);
    try {
      await playBeethovenMotif(
        sid,
        {
          label: `${sym.title} ${sym.opus} · ${sym.keySig}（${sym.instrumentTag}）`,
          emotion: sym.keyword,
          color: sym.color,
        },
        sym.motif
      );
    } finally {
      setLoadingNum(null);
    }
  };

  return (
    <div className="rounded-[2.2rem] bg-[#1A1617]/92 backdrop-blur-md p-5 sm:p-8 text-[#F5EFE6] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.72)]">
      {/* Header & Sort Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E6B86A]">
            THE NINE SYMPHONIES · 1800—1824
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-4xl mt-1 text-[#F6F0E4]">
            九部交响曲全景矩阵
          </h3>
          <p className="text-xs sm:text-sm text-[#D6C7B6] mt-1">
            从 36 人古典双管到 115 人合唱巨阵，切换排序维度对比九座交响高峰，点击卡片即听真实乐器标志动机。
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'num' as const, label: '按年代' },
            { id: 'durationMin' as const, label: '按时长' },
            { id: 'orchestraSize' as const, label: '按编制人数' },
            { id: 'intensity' as const, label: '按戏剧烈度' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSortBy(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer touch-manipulation ${
                sortBy === tab.id
                  ? 'bg-[#E6B86A] text-[#1A1617]'
                  : 'bg-white/8 text-[#D6C7B6] hover:bg-white/15'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 9-Card Visual Matrix (organic shadow elevation, zero 1px SaaS borders) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {sorted.map((sym) => {
          const isSelected = sym.num === selectedNum;
          const sid = `beethoven-sym-${sym.num}`;
          const isPlaying = audio.isPlaying && audio.activeSourceId === sid;

          return (
            <div
              key={sym.num}
              onClick={() => setSelectedNum(sym.num)}
              className={`relative rounded-[1.5rem] p-4 transition-all cursor-pointer select-none ${
                isSelected
                  ? 'bg-gradient-to-br from-[#9E2E1D] to-[#4A1A14] text-[#F6F0E4] shadow-[0_14px_30px_-10px_rgba(158,46,29,0.65)] -translate-y-0.5'
                  : 'bg-[#262021] hover:bg-[#31292A] text-[#EFE6D5]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-extrabold text-2xl leading-none text-[#E6B86A]">
                      {sym.roman}
                    </span>
                    <span className="font-mono-tech text-[11px] opacity-80">
                      {sym.year} · {sym.keySig}
                    </span>
                  </div>
                  <div className="font-editorial font-black text-lg mt-1 leading-snug">
                    {sym.title}
                  </div>
                </div>

                <button
                  type="button"
                  aria-label={`试听${sym.title}标志动机`}
                  onClick={(e) => {
                    e.stopPropagation();
                    void handlePlay(sym);
                  }}
                  className={`tactile-btn touch-manipulation shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    isPlaying
                      ? 'bg-[#E6B86A] text-[#1A1617]'
                      : isSelected
                        ? 'bg-[#1A1617]/40 hover:bg-[#1A1617]/65 text-[#F6F0E4]'
                        : 'bg-white/10 hover:bg-[#9E2E1D] text-[#F6F0E4]'
                  }`}
                >
                  {loadingNum === sym.num ? (
                    <Music className="w-4 h-4 animate-pulse" />
                  ) : isPlaying ? (
                    <Square className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="mt-2.5 text-xs font-bold text-[#F4C97A]/95">{sym.keyword}</div>

              {/* Proportional Visual Bars */}
              <div className="mt-3 space-y-2 text-[11px] font-mono-tech">
                <div>
                  <div className="flex justify-between opacity-80 mb-0.5">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> 时长
                    </span>
                    <span>{sym.durationMin} min</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-black/30 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#E6B86A]"
                      style={{ width: `${Math.round((sym.durationMin / 70) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between opacity-80 mb-0.5">
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3 h-3" /> 编制
                    </span>
                    <span>{sym.num === 9 ? '115+ 人含合唱' : `${sym.orchestraSize} 人`}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-black/30 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#F08A5D]"
                      style={{ width: `${Math.round((sym.orchestraSize / 115) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Architectural Dossier for Selected Symphony */}
      <div className="mt-6 rounded-[1.8rem] bg-[#EFE6D5] text-[#1D191A] p-5 sm:p-7 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1D191A]/15">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech font-bold">
              <span className="px-2.5 py-0.5 rounded-full bg-[#231F20] text-[#E6B86A]">
                NO.{activeSym.num} · {activeSym.opus}
              </span>
              <span className="text-[#9E2E1D]">{activeSym.keySig}</span>
              <span className="text-[#6B5A4E]">{activeSym.year} 年完成</span>
            </div>
            <h4 className="font-editorial font-black text-2xl sm:text-3xl mt-1.5">
              {activeSym.title} · {activeSym.keyword}
            </h4>
          </div>

          <button
            type="button"
            onClick={() => void handlePlay(activeSym)}
            className="tactile-btn touch-manipulation shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#9E2E1D] hover:bg-[#822416] text-[#F6F0E4] font-bold text-sm shadow-md cursor-pointer"
          >
            {loadingNum === activeSym.num ? (
              <span className="font-mono-tech text-xs">加载真实采样中...</span>
            ) : isPlayingActive ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                <span>停止试听</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>播放标志动机 · {activeSym.instrumentTag}</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-5 items-start">
          <div className="md:col-span-5 rounded-2xl bg-[#9E2E1D]/10 p-4">
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[#9E2E1D] mb-1.5">
              <Flame className="w-3.5 h-3.5" />
              历史破壁点
            </div>
            <p className="text-sm leading-relaxed text-[#2C2522] font-medium">
              {activeSym.breakthrough}
            </p>
          </div>
          <div className="md:col-span-7 space-y-2">
            <p className="text-sm sm:text-base leading-relaxed text-[#2C2522]">
              {activeSym.detail}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 font-mono-tech text-xs text-[#6B5A4E]">
              <span>演出时长约 {activeSym.durationMin} 分钟</span>
              <span>·</span>
              <span>乐团编制约 {activeSym.num === 9 ? '115+ 人含独唱与合唱团' : `${activeSym.orchestraSize} 人`}</span>
              <span>·</span>
              <span>戏剧烈度 {activeSym.intensity}/100</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
