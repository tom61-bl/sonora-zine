import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Square, Sparkles, Flame, Loader2 } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  markSourceStopped,
  playToneVoice,
  registerStopHandler,
  type TimbreType,
} from '../../lib/audioEngine';

interface KeyWork {
  id: string;
  catalogue: string;
  title: string;
  keyLabel: string;
  mode: 'minor' | 'major';
  year: number;
  genre: string;
  moodTag: string;
  insight: string;
  timbre: TimbreType;
  companionTimbre: TimbreType;
  accent: string;
  phrase: Array<{ notes: string | string[]; delay: number; duration: number; vel: number; timbre?: TimbreType }>;
}

const KEY_WORKS: KeyWork[] = [
  {
    id: 'k466-dm',
    catalogue: 'K.466',
    title: 'd 小调第二十号钢琴协奏曲',
    keyLabel: 'd 小调',
    mode: 'minor',
    year: 1785,
    genre: '钢琴协奏曲',
    moodTag: '暗流与宿命',
    insight:
      '弦乐低声部以压抑的切分节奏潜行，独奏钢琴推迟六十余小节才迟迟登场，一开口便是克制而灼人的叹息。贝多芬生前最推崇这部作品，并亲自为它写下华彩乐段。',
    timbre: 'piano',
    companionTimbre: 'strings',
    accent: '#D94B5C',
    phrase: [
      { notes: ['D3', 'F3', 'A3'], delay: 0.0, duration: 0.72, vel: 0.76, timbre: 'strings' },
      { notes: ['D3', 'F3', 'Bb3'], delay: 0.56, duration: 0.72, vel: 0.82, timbre: 'strings' },
      { notes: ['C#3', 'E3', 'A3'], delay: 1.14, duration: 0.78, vel: 0.86, timbre: 'strings' },
      { notes: 'A4', delay: 1.65, duration: 0.55, vel: 0.88, timbre: 'piano' },
      { notes: 'Bb4', delay: 2.08, duration: 0.52, vel: 0.92, timbre: 'piano' },
      { notes: 'A4', delay: 2.48, duration: 0.45, vel: 0.84, timbre: 'piano' },
      { notes: ['D4', 'F4', 'A4'], delay: 2.86, duration: 1.15, vel: 0.9, timbre: 'piano' },
      { notes: ['D3', 'A3'], delay: 2.86, duration: 1.25, vel: 0.78, timbre: 'cello' },
    ],
  },
  {
    id: 'k550-gm',
    catalogue: 'K.550',
    title: 'g 小调第四十号交响曲',
    keyLabel: 'g 小调',
    mode: 'minor',
    year: 1788,
    genre: '交响曲',
    moodTag: '焦灼与失重',
    insight:
      '全曲省去序奏，中提琴直接在暗影里起伏波浪，小提琴立刻抛出急促的下行半音叹息。g 小调在莫扎特笔下永远意味着深邃的悲痛与无处安放的紧迫感。',
    timbre: 'violin',
    companionTimbre: 'viola',
    accent: '#E06C75',
    phrase: [
      { notes: ['G3', 'Bb3'], delay: 0.0, duration: 0.48, vel: 0.72, timbre: 'viola' },
      { notes: 'Eb5', delay: 0.14, duration: 0.24, vel: 0.86, timbre: 'violin' },
      { notes: 'D5', delay: 0.34, duration: 0.24, vel: 0.82, timbre: 'violin' },
      { notes: 'D5', delay: 0.56, duration: 0.42, vel: 0.9, timbre: 'violin' },
      { notes: 'Eb5', delay: 0.96, duration: 0.24, vel: 0.88, timbre: 'violin' },
      { notes: 'D5', delay: 1.16, duration: 0.24, vel: 0.84, timbre: 'violin' },
      { notes: 'D5', delay: 1.38, duration: 0.44, vel: 0.92, timbre: 'violin' },
      { notes: 'Bb5', delay: 1.82, duration: 0.88, vel: 0.95, timbre: 'violin' },
      { notes: ['G3', 'D4', 'G4'], delay: 1.82, duration: 1.1, vel: 0.76, timbre: 'strings' },
    ],
  },
  {
    id: 'k516-gm',
    catalogue: 'K.516',
    title: 'g 小调弦乐五重奏',
    keyLabel: 'g 小调',
    mode: 'minor',
    year: 1787,
    genre: '室内乐',
    moodTag: '孤寂的深渊',
    insight:
      '在标准弦乐四重奏里多加一把中提琴，让中低音区骤然变得丰厚而昏暗。第三乐章柔板全部弦乐戴上弱音器，听起来像在空旷教堂里独自与阴影低语。',
    timbre: 'viola',
    companionTimbre: 'cello',
    accent: '#C45A6B',
    phrase: [
      { notes: ['G2', 'D3'], delay: 0.0, duration: 1.1, vel: 0.75, timbre: 'cello' },
      { notes: 'Bb3', delay: 0.22, duration: 0.85, vel: 0.82, timbre: 'viola' },
      { notes: 'G4', delay: 0.78, duration: 0.75, vel: 0.86, timbre: 'violin' },
      { notes: 'F#4', delay: 1.38, duration: 0.85, vel: 0.88, timbre: 'violin' },
      { notes: ['D3', 'A3', 'C4'], delay: 1.38, duration: 1.1, vel: 0.74, timbre: 'viola' },
      { notes: 'G4', delay: 2.12, duration: 1.15, vel: 0.84, timbre: 'violin' },
      { notes: ['G2', 'Bb2', 'D3'], delay: 2.12, duration: 1.25, vel: 0.76, timbre: 'cello' },
    ],
  },
  {
    id: 'k626-dm',
    catalogue: 'K.626',
    title: 'd 小调安魂曲·流泪之日',
    keyLabel: 'd 小调',
    mode: 'minor',
    year: 1791,
    genre: '宗教声乐',
    moodTag: '临终的叹息',
    insight:
      '弦乐拉出绵延不绝的摇曳低音，声部在半音阶上一步步艰难攀升。莫扎特只亲笔写完前八小节便搁笔离世，那八小节已浓缩了古典主义最动人的生死敬畏。',
    timbre: 'strings',
    companionTimbre: 'cello',
    accent: '#B83B5E',
    phrase: [
      { notes: ['D3', 'A3'], delay: 0.0, duration: 0.9, vel: 0.74, timbre: 'cello' },
      { notes: ['F4', 'A4'], delay: 0.35, duration: 0.7, vel: 0.82, timbre: 'strings' },
      { notes: ['E4', 'G4'], delay: 0.95, duration: 0.7, vel: 0.8, timbre: 'strings' },
      { notes: ['F4', 'A4'], delay: 1.52, duration: 0.65, vel: 0.86, timbre: 'strings' },
      { notes: ['F#4', 'A4'], delay: 2.08, duration: 0.65, vel: 0.9, timbre: 'strings' },
      { notes: ['G4', 'Bb4'], delay: 2.64, duration: 0.95, vel: 0.94, timbre: 'strings' },
      { notes: ['G2', 'D3'], delay: 2.64, duration: 1.15, vel: 0.8, timbre: 'cello' },
    ],
  },
  {
    id: 'k525-gmaj',
    catalogue: 'K.525',
    title: 'G 大调弦乐小夜曲',
    keyLabel: 'G 大调',
    mode: 'major',
    year: 1787,
    genre: '室内乐',
    moodTag: '明朗礼仪感',
    insight:
      '世人最熟悉的莫扎特阳光面孔。干脆利落的分解主和弦像推开维也纳花园的落地窗，明快得体，却绝非甜腻敷衍，内声部对位依然严丝合缝。',
    timbre: 'violin',
    companionTimbre: 'cello',
    accent: '#E8C587',
    phrase: [
      { notes: 'G4', delay: 0.0, duration: 0.38, vel: 0.9, timbre: 'violin' },
      { notes: 'D4', delay: 0.34, duration: 0.24, vel: 0.78, timbre: 'violin' },
      { notes: 'G4', delay: 0.54, duration: 0.38, vel: 0.92, timbre: 'violin' },
      { notes: 'D4', delay: 0.88, duration: 0.24, vel: 0.78, timbre: 'violin' },
      { notes: 'G4', delay: 1.08, duration: 0.22, vel: 0.86, timbre: 'violin' },
      { notes: 'B4', delay: 1.26, duration: 0.22, vel: 0.88, timbre: 'violin' },
      { notes: 'D5', delay: 1.44, duration: 0.78, vel: 0.94, timbre: 'violin' },
      { notes: ['G2', 'D3', 'B3'], delay: 1.44, duration: 0.95, vel: 0.78, timbre: 'cello' },
    ],
  },
  {
    id: 'k551-cmaj',
    catalogue: 'K.551',
    title: 'C 大调第四十一号交响曲·朱庇特',
    keyLabel: 'C 大调',
    mode: 'major',
    year: 1788,
    genre: '交响曲',
    moodTag: '神殿与赋格',
    insight:
      '莫扎特最后的交响曲。第四乐章尾声里，他把五个完全独立的主题同时织进严谨的五声部赋格，把巴赫式的数学建筑藏进最轻盈灿烂的 C 大调光芒中。',
    timbre: 'strings',
    companionTimbre: 'french_horn',
    accent: '#F0C975',
    phrase: [
      { notes: 'C5', delay: 0.0, duration: 0.56, vel: 0.88, timbre: 'violin' },
      { notes: 'D5', delay: 0.5, duration: 0.56, vel: 0.9, timbre: 'violin' },
      { notes: 'F5', delay: 1.0, duration: 0.56, vel: 0.92, timbre: 'violin' },
      { notes: 'E5', delay: 1.5, duration: 0.68, vel: 0.9, timbre: 'violin' },
      { notes: ['C4', 'G4'], delay: 1.0, duration: 1.2, vel: 0.76, timbre: 'french_horn' },
      { notes: ['C4', 'E4', 'G4', 'C5'], delay: 2.12, duration: 1.15, vel: 0.9, timbre: 'strings' },
    ],
  },
];

const GENRE_STATS = [
  { genre: '交响曲', total: 41, minor: 2, minorNames: 'K.183 · K.550', ratio: 4.9 },
  { genre: '钢琴协奏曲', total: 27, minor: 2, minorNames: 'K.466 · K.491', ratio: 7.4 },
  { genre: '钢琴奏鸣曲', total: 18, minor: 2, minorNames: 'K.310 · K.457', ratio: 11.1 },
  { genre: '弦乐四重奏', total: 23, minor: 2, minorNames: 'K.173 · K.421', ratio: 8.7 },
  { genre: '弦乐五重奏', total: 6, minor: 1, minorNames: 'K.516', ratio: 16.7 },
];

export default function MozartKeyPalette() {
  const [filter, setFilter] = useState<'all' | 'minor' | 'major'>('all');
  const [selectedId, setSelectedId] = useState<string>('k466-dm');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [compareActive, setCompareActive] = useState<'major' | 'minor' | null>(null);
  const timerRef = useRef<number | null>(null);

  const visibleWorks = KEY_WORKS.filter((w) => (filter === 'all' ? true : w.mode === filter));
  const activeWork = KEY_WORKS.find((w) => w.id === selectedId) ?? KEY_WORKS[0];

  useEffect(() => {
    const unregister = registerStopHandler('mozart-key-palette', () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setPlayingId(null);
      setCompareActive(null);
    });
    return unregister;
  }, []);

  const playWorkSnippet = async (work: KeyWork) => {
    setSelectedId(work.id);
    if (playingId === work.id) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setPlayingId(null);
      markSourceStopped('mozart-key-palette');
      return;
    }

    setLoadingId(work.id);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) {
      setLoadingId(null);
      return;
    }

    const needed = Array.from(
      new Set<TimbreType>([
        work.timbre,
        work.companionTimbre,
        ...work.phrase.map((p) => p.timbre ?? work.timbre),
      ])
    );

    await Promise.all(needed.map((t) => ensureInstrumentFast(t, 10000)));
    setLoadingId(null);

    const totalMs = Math.round(
      (Math.max(...work.phrase.map((p) => p.delay + p.duration)) + 0.3) * 1000
    );

    activateSource(
      'mozart-key-palette',
      {
        label: `${work.catalogue} ${work.title} · 真实采样音色演示`,
        emotion: work.keyLabel,
        color: work.accent,
      },
      totalMs
    );

    setPlayingId(work.id);
    setCompareActive(null);

    work.phrase.forEach((step, idx) => {
      const rubato = idx === 0 ? 0 : ((idx % 3) - 1) * 0.008;
      playToneVoice(
        step.notes,
        step.timbre ?? work.timbre,
        Math.max(0.01, step.delay + rubato),
        step.duration * 1.18,
        step.vel
      );
    });

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setPlayingId(null);
    }, totalMs);
  };

  const playModeCompare = async (mode: 'major' | 'minor') => {
    setLoadingId(`compare-${mode}`);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) {
      setLoadingId(null);
      return;
    }
    await Promise.all([
      ensureInstrumentFast('piano', 10000),
      ensureInstrumentFast('strings', 10000),
    ]);
    setLoadingId(null);

    const durationMs = 2600;
    activateSource(
      'mozart-key-palette',
      {
        label:
          mode === 'major'
            ? 'D 大调明朗对照 · 真实钢琴与弦乐采样'
            : 'd 小调暗影对照 · 降下三音后的宿命感',
        emotion: mode === 'major' ? 'D MAJOR' : 'd MINOR',
        color: mode === 'major' ? '#E8C587' : '#D94B5C',
      },
      durationMs
    );

    setPlayingId(null);
    setCompareActive(mode);

    const third = mode === 'major' ? 'F#4' : 'F4';
    const lowThird = mode === 'major' ? 'F#3' : 'F3';

    playToneVoice('D4', 'piano', 0.02, 0.55, 0.84);
    playToneVoice(third, 'piano', 0.28, 0.58, 0.88);
    playToneVoice('A4', 'piano', 0.56, 0.62, 0.86);
    playToneVoice('D5', 'piano', 0.86, 0.72, 0.92);
    playToneVoice(['D3', lowThird, 'A3', 'D4', third], 'strings', 1.15, 1.35, 0.82);
    playToneVoice(['D4', third, 'A4'], 'piano', 1.18, 1.28, 0.88);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCompareActive(null);
    }, durationMs);
  };

  return (
    <div className="relative rounded-[2.2rem] bg-black/35 backdrop-blur-md p-5 sm:p-8 text-[#F5EFE6] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.65)]">
      {/* Top Header & Mode Quick Compare */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
        <div>
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E8C587]">
            INTERACTIVE CHART 01 · CHIAROSCURO KEY DISTRIBUTION
          </div>
          <h3 className="font-editorial font-black text-2xl sm:text-4xl text-[#F5EFE6] mt-1.5">
            莫扎特调性明暗分布图：稀缺的小调核弹
          </h3>
          <p className="text-xs sm:text-sm text-[#F5EFE6]/72 mt-1.5 max-w-2xl leading-relaxed">
            克歇尔目录 626 部作品中，莫扎特把近九成篇幅留给了明亮的大调。正因如此克制，每当他破例启用小调，情绪重量便瞬间倍增。
          </p>
        </div>

        {/* Instant A/B Real Piano + Strings Key Comparison */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => void playModeCompare('major')}
            className={`tactile-btn touch-manipulation inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
              compareActive === 'major'
                ? 'bg-[#E8C587] text-[#171219]'
                : 'bg-[#E8C587]/18 text-[#F3DFB8] hover:bg-[#E8C587]/30'
            }`}
          >
            {loadingId === 'compare-major' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            试听 D 大调阳光
          </button>
          <button
            type="button"
            onClick={() => void playModeCompare('minor')}
            className={`tactile-btn touch-manipulation inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
              compareActive === 'minor'
                ? 'bg-[#C93B4E] text-white'
                : 'bg-[#C93B4E]/28 text-[#FFD6DC] hover:bg-[#C93B4E]/45'
            }`}
          >
            {loadingId === 'compare-minor' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Flame className="w-3.5 h-3.5" />
            )}
            降半音 → d 小调暗影
          </button>
        </div>
      </div>

      {/* Genre Proportions Ribbon Bar Chart */}
      <div className="rounded-3xl bg-[#101628]/70 p-4 sm:p-6 mb-7">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F5EFE6]/70">
            五大核心体裁大调 / 小调作品占比统计
          </span>
          <div className="flex items-center gap-4 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 text-[#E8C587]">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#E8C587] to-[#C89B54]" />
              大调作品（约 88%）
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#F27484]">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#D94B5C] to-[#8C1D2E]" />
              珍稀小调（仅 5%–17%）
            </span>
          </div>
        </div>

        <div className="space-y-3.5">
          {GENRE_STATS.map((row) => (
            <div key={row.genre} className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 items-center">
              <div className="sm:col-span-3 flex items-baseline justify-between sm:justify-start sm:gap-2">
                <span className="font-bold text-sm text-[#F5EFE6]">{row.genre}</span>
                <span className="font-mono-tech text-[11px] text-[#F5EFE6]/55">共 {row.total} 部</span>
              </div>
              <div className="sm:col-span-6">
                <div className="h-3.5 w-full rounded-full bg-[#E8C587]/25 overflow-hidden flex">
                  <div
                    className="h-full bg-gradient-to-r from-[#E8C587]/80 to-[#C89B54]/60"
                    style={{ width: `${100 - row.ratio}%` }}
                  />
                  <div
                    className="h-full bg-gradient-to-r from-[#E04F62] to-[#9E1C31] shadow-[0_0_16px_rgba(224,79,98,0.85)]"
                    style={{ width: `${Math.max(row.ratio, 6)}%` }}
                  />
                </div>
              </div>
              <div className="sm:col-span-3 flex items-center justify-between sm:justify-end gap-2 text-[11px]">
                <span className="font-mono-tech font-bold text-[#FF93A1]">
                  仅 {row.minor} 部小调
                </span>
                <span className="font-mono-tech text-[#F5EFE6]/55">{row.minorNames}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {(
          [
            { key: 'all', label: '全部 6 部对照' },
            { key: 'minor', label: '只看珍稀小调杰作' },
            { key: 'major', label: '只看辉煌大调对照' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`tactile-btn touch-manipulation px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
              filter === tab.key
                ? 'bg-[#F5EFE6] text-[#171219]'
                : 'bg-white/8 text-[#F5EFE6]/75 hover:bg-white/16'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Interactive Works Grid + Active Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visibleWorks.map((work) => {
            const isSelected = activeWork.id === work.id;
            const isPlaying = playingId === work.id;
            const isLoading = loadingId === work.id;
            const isMinor = work.mode === 'minor';

            return (
              <button
                key={work.id}
                type="button"
                onClick={() => void playWorkSnippet(work)}
                className={`tactile-btn touch-manipulation text-left rounded-3xl p-4 transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? isMinor
                      ? 'bg-gradient-to-br from-[#7A2032] to-[#2B1525] shadow-[0_12px_32px_-8px_rgba(217,75,92,0.5)]'
                      : 'bg-gradient-to-br from-[#6B5326] to-[#25243A] shadow-[0_12px_32px_-8px_rgba(232,197,135,0.35)]'
                    : 'bg-white/6 hover:bg-white/11'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-extrabold ${
                        isMinor
                          ? 'bg-[#D94B5C]/30 text-[#FFB7C0]'
                          : 'bg-[#E8C587]/25 text-[#F6E1B4]'
                      }`}
                    >
                      {work.catalogue} · {work.keyLabel}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#F5EFE6]/55">{work.year}</span>
                  </div>
                  <div className="font-editorial font-black text-lg leading-snug text-[#F5EFE6]">
                    {work.title}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 flex items-center justify-between text-[11px]">
                  <span className="text-[#F5EFE6]/70 font-medium">{work.moodTag}</span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono-tech font-bold ${
                      isPlaying ? 'text-[#E8C587]' : 'text-[#F5EFE6]/85'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        载入采样
                      </>
                    ) : isPlaying ? (
                      <>
                        <Square className="w-3 h-3 fill-current" />
                        演奏中
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        试听动机
                      </>
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Spotlight Editorial Card */}
        <div
          className="lg:col-span-5 rounded-3xl p-5 sm:p-6 flex flex-col justify-between"
          style={{
            background:
              activeWork.mode === 'minor'
                ? 'radial-gradient(circle at 85% 15%, rgba(217,75,92,0.32), rgba(20,18,32,0.88) 70%)'
                : 'radial-gradient(circle at 85% 15%, rgba(232,197,135,0.28), rgba(20,24,42,0.88) 70%)',
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E8C587]">
                {activeWork.genre} · {activeWork.year}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                  activeWork.mode === 'minor'
                    ? 'bg-[#D94B5C] text-white'
                    : 'bg-[#E8C587] text-[#171219]'
                }`}
              >
                {activeWork.keyLabel}
              </span>
            </div>

            <h4 className="font-editorial font-black text-2xl sm:text-3xl text-[#F5EFE6] leading-tight">
              {activeWork.title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#F5EFE6]/84">{activeWork.insight}</p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/12 flex items-center justify-between gap-3">
            <div className="text-[11px] text-[#F5EFE6]/65 font-mono-tech">
              真实乐器采样：{activeWork.timbre.toUpperCase()} + {activeWork.companionTimbre.toUpperCase()}
            </div>
            <button
              type="button"
              onClick={() => void playWorkSnippet(activeWork)}
              className="tactile-btn touch-manipulation shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8C587] text-[#171219] font-extrabold text-xs cursor-pointer"
            >
              {playingId === activeWork.id ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  停止
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  再听一次
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
