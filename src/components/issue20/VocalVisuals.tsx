import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  Mic2,
  Radio,
  Sparkles,
  ExternalLink,
  Sliders,
} from 'lucide-react';
import {
  COVER_SAMPLER_IDS,
  VOCAL_CATEGORY_FILTERS,
  VOCAL_STYLES,
  VOCAL_TRACK_LIST,
  VOCAL_TRACKS,
  type VocalCategoryId,
  type VocalTrack,
} from './vocalData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

function playVocalTrack(track: VocalTrack) {
  toggleRealTrack({
    id: track.id,
    title: track.title,
    artist: track.artist,
    previewUrl: track.previewUrl,
    color: track.color,
    genreLabel: track.categoryLabel,
  });
}

/* ==================== 1. COMPACT COVER SAMPLER (client:load) ==================== */
export function VocalCoverSampler() {
  const playback = useStore(realTrackState);

  return (
    <div className="mt-6 bg-[#1E1428] text-[#FAF6F0] rounded-[1.85rem] p-4 sm:p-5 border-2 border-[#1E1428] shadow-[6px_6px_0_#6D28D9]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold text-[#E9C46A] tracking-wider uppercase">
          <Mic2 className="w-3.5 h-3.5" />
          QUICK AUDITION · 四种人声极限速听
        </span>
        <span className="font-mono-tech text-[10px] text-[#FAF6F0]/65">
          30s 官方原声实录
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {COVER_SAMPLER_IDS.map((id) => {
          const track = VOCAL_TRACKS[id];
          if (!track) return null;
          const isActive = playback.activeTrackId === track.id;
          const isLoading = isActive && playback.status === 'loading';
          const isPlaying = isActive && playback.status === 'playing';

          return (
            <button
              key={track.id}
              type="button"
              onClick={() => playVocalTrack(track)}
              className={`group flex items-center gap-3 p-2.5 rounded-2xl border-2 text-left transition-all touch-manipulation ${
                isPlaying
                  ? 'bg-[#E9C46A] text-[#1E1428] border-[#E9C46A] -translate-y-0.5'
                  : 'bg-[#FAF6F0]/10 text-[#FAF6F0] border-[#FAF6F0]/20 hover:border-[#E9C46A]'
              }`}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 border-2 border-[#1E1428]"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isPlaying ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-editorial font-black text-sm truncate">
                  {track.chineseTitle}
                </div>
                <div
                  className={`font-mono-tech text-[10px] truncate ${
                    isPlaying ? 'text-[#1E1428]/75' : 'text-[#FAF6F0]/65'
                  }`}
                >
                  {track.artist.split('&')[0].trim()} · {track.rangeNote}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 2. VOCAL RANGE & RESONANCE EXPLORER (client:visible) ==================== */
const MIDI_MIN = 36; // C2
const MIDI_MAX = 96; // C7
const OCTAVE_TICKS = [
  { midi: 36, label: 'C2' },
  { midi: 48, label: 'C3' },
  { midi: 60, label: 'C4 (中央C)' },
  { midi: 72, label: 'C5' },
  { midi: 84, label: 'C6' },
  { midi: 96, label: 'C7' },
];

function midiToPct(midi: number) {
  return ((midi - MIDI_MIN) / (MIDI_MAX - MIDI_MIN)) * 100;
}

export function VocalRangeExplorer() {
  const playback = useStore(realTrackState);
  const [selectedStyleId, setSelectedStyleId] = useState<string>('opera-tenor');
  const [resonancePos, setResonancePos] = useState<number>(48);
  const [deliveryMode, setDeliveryMode] = useState<'opera' | 'close-mic'>('opera');

  const activeStyle =
    VOCAL_STYLES.find((s) => s.id === selectedStyleId) ?? VOCAL_STYLES[1];
  const linkedTrack = VOCAL_TRACKS[activeStyle.trackId];

  const handleSelectStyle = (styleId: string) => {
    setSelectedStyleId(styleId);
    const found = VOCAL_STYLES.find((s) => s.id === styleId);
    if (found) setResonancePos(found.resonancePos);
  };

  const resonanceZone =
    resonancePos < 34
      ? {
          name: '胸腔低频共鸣 (Chest)',
          hz: '80 — 350 Hz 主导',
          desc: '声带全厚度接触，声音宽厚沉稳，像大提琴琴箱一样托起低音与圣咏。',
          cx: 76,
          cy: 152,
          r: 26,
          color: '#E9C46A',
        }
      : resonancePos < 68
        ? {
            name: '口腔与面罩混合 (Oral / Mask)',
            hz: '500 — 3000 Hz 聚焦',
            desc: '舌位与硬腭放大语言清晰度与金属穿透力，歌剧强声与灵歌喊唱都在此发力。',
            cx: 88,
            cy: 102,
            r: 23,
            color: '#C2410C',
          }
        : {
            name: '头腔与高次泛音 (Head / Overtone)',
            hz: '1200 — 6000 Hz 泛音列',
            desc: '声带变薄拉长或口腔变窄滤波，声音悬空透亮，呼麦哨音与花腔高音在此绽放。',
            cx: 82,
            cy: 52,
            r: 22,
            color: '#6D28D9',
          };

  const deliveryTrack =
    deliveryMode === 'opera'
      ? VOCAL_TRACKS['pavarotti-nessun']
      : VOCAL_TRACKS['nina-feeling'];

  const isLinkedPlaying =
    playback.activeTrackId === linkedTrack.id && playback.status === 'playing';
  const isLinkedLoading =
    playback.activeTrackId === linkedTrack.id && playback.status === 'loading';

  const isDeliveryPlaying =
    playback.activeTrackId === deliveryTrack.id && playback.status === 'playing';
  const isDeliveryLoading =
    playback.activeTrackId === deliveryTrack.id && playback.status === 'loading';

  return (
    <div className="space-y-6">
      {/* PART A: C2-C7 PIANO RANGE RIBBON */}
      <div className="bg-[#FAF6F0] text-[#1E1428] rounded-[2rem] p-5 sm:p-7 border-2 border-[#1E1428] shadow-[8px_8px_0_#1E1428]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="font-mono-tech text-xs font-extrabold uppercase tracking-wider text-[#6D28D9]">
            VOCAL RANGE MAP · C2–C7 钢琴音域横带
          </span>
          <span className="font-mono-tech text-[11px] font-bold text-[#1E1428]/70">
            点选唱法对比舒适区与极限高点
          </span>
        </div>

        {/* Style Selector Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {VOCAL_STYLES.map((style) => {
            const active = style.id === activeStyle.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => handleSelectStyle(style.id)}
                className={`px-3.5 py-2 rounded-full border-2 border-[#1E1428] text-xs sm:text-sm font-extrabold transition-all touch-manipulation ${
                  active
                    ? 'shadow-[3px_3px_0_#1E1428] -translate-y-0.5'
                    : 'bg-white text-[#1E1428] hover:bg-[#E9C46A]/35'
                }`}
                style={
                  active
                    ? { backgroundColor: style.accent, color: style.textColor }
                    : undefined
                }
              >
                {style.name}
              </button>
            );
          })}
        </div>

        {/* Interactive Piano Keyboard Strip (C2-C7) */}
        <div className="bg-[#1E1428] rounded-2xl p-4 sm:p-5 text-[#FAF6F0] border-2 border-[#1E1428]">
          {/* Octave Axis */}
          <div className="relative h-6 mb-2 font-mono-tech text-[10px] sm:text-xs text-[#E9C46A]">
            {OCTAVE_TICKS.map((tick) => {
              const left = midiToPct(tick.midi);
              return (
                <span
                  key={tick.label}
                  className="absolute -translate-x-1/2 whitespace-nowrap"
                  style={{
                    left: `${Math.min(96, Math.max(4, left))}%`,
                  }}
                >
                  {tick.label}
                </span>
              );
            })}
          </div>

          {/* Stylized Piano Keys Backdrop + Range Bars */}
          <div className="relative h-20 sm:h-24 rounded-xl overflow-hidden bg-[#FAF6F0] border-2 border-[#E9C46A]/60">
            {/* Subtle White Key Dividers (35 white keys across 5 octaves) */}
            <div className="absolute inset-0 flex">
              {Array.from({ length: 35 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex-1 border-r border-[#1E1428]/15 h-full"
                />
              ))}
            </div>
            {/* Black Keys Hint */}
            <div className="absolute top-0 left-0 right-0 h-10 sm:h-12 flex pointer-events-none">
              {Array.from({ length: 35 }).map((_, idx) => {
                const posInOctave = idx % 7;
                const hasBlack =
                  posInOctave !== 2 && posInOctave !== 6 && idx < 34;
                return (
                  <div key={idx} className="flex-1 relative">
                    {hasBlack && (
                      <div className="absolute right-0 translate-x-1/2 top-0 w-[62%] h-full bg-[#1E1428]/85 rounded-b-sm" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Extreme Range Band */}
            <div
              className="absolute bottom-2 h-8 sm:h-9 rounded-full opacity-40 transition-all duration-300"
              style={{
                left: `${midiToPct(activeStyle.extremeLow)}%`,
                width: `${midiToPct(activeStyle.extremeHigh) - midiToPct(activeStyle.extremeLow)}%`,
                backgroundColor: activeStyle.accent,
              }}
            />

            {/* Comfort Range Band */}
            <div
              className="absolute bottom-2 h-8 sm:h-9 rounded-full border-2 border-[#1E1428] shadow-[0_2px_0_#1E1428] flex items-center justify-center px-2 transition-all duration-300"
              style={{
                left: `${midiToPct(activeStyle.comfortLow)}%`,
                width: `${midiToPct(activeStyle.comfortHigh) - midiToPct(activeStyle.comfortLow)}%`,
                backgroundColor: activeStyle.accent,
                color: activeStyle.textColor,
              }}
            >
              <span className="font-mono-tech text-[10px] sm:text-xs font-extrabold truncate">
                {activeStyle.overtoneLow ? '喉音基频' : '核心舒适音区'}
              </span>
            </div>

            {/* Secondary Overtone Band for Khoomei */}
            {activeStyle.overtoneLow && activeStyle.overtoneHigh && (
              <div
                className="absolute bottom-2 h-8 sm:h-9 rounded-full border-2 border-[#1E1428] bg-[#E9C46A] text-[#1E1428] flex items-center justify-center px-2 transition-all duration-300"
                style={{
                  left: `${midiToPct(activeStyle.overtoneLow)}%`,
                  width: `${midiToPct(activeStyle.overtoneHigh) - midiToPct(activeStyle.overtoneLow)}%`,
                }}
              >
                <span className="font-mono-tech text-[10px] sm:text-xs font-extrabold truncate">
                  同步哨音泛音
                </span>
              </div>
            )}
          </div>

          {/* Active Style Detail + Audition Trigger */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-editorial font-black text-xl text-[#FAF6F0]">
                  {activeStyle.name}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E9C46A] text-[#1E1428] font-mono-tech text-[11px] font-extrabold">
                  {activeStyle.rangeText}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#FAF6F0]/90 leading-relaxed">
                {activeStyle.acousticTrait}
              </p>
              <p className="text-xs text-[#E9C46A]/90 leading-relaxed">
                体感坐标：{activeStyle.bodyCue}
              </p>
            </div>

            <div className="md:col-span-4 flex md:justify-end">
              <button
                type="button"
                onClick={() => playVocalTrack(linkedTrack)}
                className="tactile-btn w-full md:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border-2 border-[#E9C46A] font-extrabold text-xs sm:text-sm touch-manipulation"
                style={{
                  backgroundColor: isLinkedPlaying ? '#E9C46A' : '#6D28D9',
                  color: isLinkedPlaying ? '#1E1428' : '#FAF6F0',
                }}
              >
                {isLinkedLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isLinkedPlaying ? (
                  <Square className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
                <span className="truncate">
                  {isLinkedPlaying ? '停止对照' : `听示范 · ${linkedTrack.chineseTitle}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* PART B: RESONANCE CHAMBER SLIDER + OPERA VS CLOSE-MIC COMPARISON */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Resonance Slider + SVG Vocal Tract Sketch */}
        <div className="lg:col-span-7 bg-[#FAF6F0] text-[#1E1428] rounded-[2rem] p-5 sm:p-6 border-2 border-[#1E1428] shadow-[7px_7px_0_#C2410C]">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-extrabold text-[#C2410C] uppercase">
              <Sliders className="w-3.5 h-3.5" />
              RESONANCE CHAMBER · 共鸣腔滑块
            </span>
            <span className="font-mono-tech text-xs font-bold text-[#1E1428]/70">
              {resonanceZone.hz}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Minimalist Anatomical Vocal Resonance Sketch */}
            <div className="sm:col-span-5 flex justify-center">
              <svg
                viewBox="0 0 180 200"
                className="w-40 h-44 sm:w-44 sm:h-48 shrink-0"
                role="img"
                aria-label="人声胸腔、口腔与头腔共鸣示意图"
              >
                {/* Background Paper Medallion */}
                <rect
                  x="8"
                  y="8"
                  width="164"
                  height="184"
                  rx="24"
                  fill="#1E1428"
                  stroke="#1E1428"
                  strokeWidth="3"
                />
                {/* Head / Neck / Chest Silhouette */}
                <path
                  d="M52,184 L52,146 C44,138 42,126 52,118 L52,102 C46,96 46,82 54,74 C52,46 70,28 96,30 C118,32 132,48 130,72 L138,88 L128,96 L128,112 C128,122 118,126 108,126 L108,144 C122,150 130,164 130,184 Z"
                  fill="#FAF6F0"
                  fillOpacity="0.14"
                  stroke="#E9C46A"
                  strokeWidth="2.5"
                />
                {/* Vertical Airway Column */}
                <path
                  d="M78,170 L78,108 Q82,84 114,92"
                  fill="none"
                  stroke="#FAF6F0"
                  strokeOpacity="0.45"
                  strokeWidth="3"
                  strokeDasharray="4 4"
                />
                {/* Static Markers */}
                <circle cx="76" cy="152" r="5" fill="#E9C46A" opacity="0.5" />
                <circle cx="88" cy="102" r="5" fill="#C2410C" opacity="0.5" />
                <circle cx="82" cy="52" r="5" fill="#6D28D9" opacity="0.6" />
                {/* Active Resonance Glow */}
                <circle
                  cx={resonanceZone.cx}
                  cy={resonanceZone.cy}
                  r={resonanceZone.r + 10}
                  fill={resonanceZone.color}
                  opacity="0.26"
                />
                <circle
                  cx={resonanceZone.cx}
                  cy={resonanceZone.cy}
                  r={resonanceZone.r}
                  fill={resonanceZone.color}
                  stroke="#FAF6F0"
                  strokeWidth="2.5"
                />
                {/* Sound Waves Exiting Mouth */}
                <path
                  d="M142,84 Q152,92 142,100"
                  fill="none"
                  stroke={resonanceZone.color}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M150,76 Q164,92 150,108"
                  fill="none"
                  stroke={resonanceZone.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div>
                <div className="font-editorial font-black text-xl text-[#1E1428]">
                  {resonanceZone.name}
                </div>
                <p className="text-xs sm:text-sm text-[#1E1428]/85 leading-relaxed mt-1">
                  {resonanceZone.desc}
                </p>
              </div>

              <div className="pt-1">
                <label
                  htmlFor="vocal-resonance-slider"
                  className="sr-only"
                >
                  共鸣腔位置滑块
                </label>
                <input
                  id="vocal-resonance-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={resonancePos}
                  onChange={(e) => setResonancePos(Number(e.target.value))}
                  className="w-full accent-[#6D28D9] cursor-pointer"
                />
                <div className="flex justify-between font-mono-tech text-[11px] font-extrabold text-[#1E1428]/75 mt-1">
                  <span>胸腔 Chest</span>
                  <span>口腔 Oral</span>
                  <span>头腔 / 泛音</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Opera Projection vs Close-Mic Intimacy */}
        <div className="lg:col-span-5 bg-[#1E1428] text-[#FAF6F0] rounded-[2rem] p-5 sm:p-6 border-2 border-[#1E1428] shadow-[7px_7px_0_#E9C46A] flex flex-col justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-extrabold text-[#E9C46A] uppercase mb-3">
              <Radio className="w-3.5 h-3.5" />
              ACOUSTIC VS MICROPHONE · 发声革命
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                type="button"
                onClick={() => setDeliveryMode('opera')}
                className={`p-2.5 rounded-xl border-2 font-extrabold text-xs sm:text-sm transition-all touch-manipulation ${
                  deliveryMode === 'opera'
                    ? 'bg-[#C2410C] text-[#FAF6F0] border-[#E9C46A]'
                    : 'bg-white/10 text-[#FAF6F0]/75 border-white/20'
                }`}
              >
                歌剧厅裸声投射
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMode('close-mic')}
                className={`p-2.5 rounded-xl border-2 font-extrabold text-xs sm:text-sm transition-all touch-manipulation ${
                  deliveryMode === 'close-mic'
                    ? 'bg-[#6D28D9] text-[#FAF6F0] border-[#E9C46A]'
                    : 'bg-white/10 text-[#FAF6F0]/75 border-white/20'
                }`}
              >
                近场麦克风气声
              </button>
            </div>

            {deliveryMode === 'opera' ? (
              <div className="space-y-2 text-xs sm:text-sm leading-relaxed text-[#FAF6F0]/90">
                <p>
                  站在能容纳两千人的歌剧院舞台，人声必须充当自己的扬声器。歌者沉下喉位、绷紧呼吸支撑，在 3000Hz 附近挤出一束金属般的光泽，才能穿过弦乐与铜管直抵顶层包厢。
                </p>
              </div>
            ) : (
              <div className="space-y-2 text-xs sm:text-sm leading-relaxed text-[#FAF6F0]/90">
                <p>
                  二十世纪麦克风普及后，歌手不必再拼命喊给最后一排听。唇齿轻擦、微弱漏气与耳语般的低频颗粒被忠实放大，流行与爵士人声从此拥有了贴近耳畔的私密体温。
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => playVocalTrack(deliveryTrack)}
            className="tactile-btn w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#E9C46A] text-[#1E1428] border-2 border-[#1E1428] font-extrabold text-xs sm:text-sm touch-manipulation"
          >
            {isDeliveryLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isDeliveryPlaying ? (
              <Square className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            <span className="truncate">
              {isDeliveryPlaying
                ? '停止试听'
                : deliveryMode === 'opera'
                  ? '听帕瓦罗蒂裸声穿透'
                  : '听妮娜·西蒙近场低吟'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==================== 3. 12 MASTER VOCAL RECORDINGS RACK (client:visible) ==================== */
export function VocalMasterRack() {
  const playback = useStore(realTrackState);
  const [filter, setFilter] = useState<'all' | VocalCategoryId>('all');

  const filteredTracks =
    filter === 'all'
      ? VOCAL_TRACK_LIST
      : VOCAL_TRACK_LIST.filter((t) => t.categoryId === filter);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {VOCAL_CATEGORY_FILTERS.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3.5 py-1.5 rounded-full border-2 font-mono-tech text-xs font-extrabold transition-all touch-manipulation ${
                active
                  ? 'bg-[#E9C46A] text-[#1E1428] border-[#E9C46A] shadow-[3px_3px_0_#C2410C]'
                  : 'bg-[#FAF6F0]/10 text-[#FAF6F0] border-[#FAF6F0]/25 hover:border-[#E9C46A]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* 12 Track Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTracks.map((track) => {
          const isActive = playback.activeTrackId === track.id;
          const isLoading = isActive && playback.status === 'loading';
          const isPlaying = isActive && playback.status === 'playing';
          const isError = isActive && playback.status === 'error';

          return (
            <article
              key={track.id}
              className="bg-[#FAF6F0] text-[#1E1428] rounded-[1.85rem] p-4 sm:p-5 border-2 border-[#1E1428] shadow-[6px_6px_0_#6D28D9] flex flex-col justify-between gap-4"
            >
              <div>
                {/* Header: Artwork + Play + Meta */}
                <div className="flex items-start gap-3.5">
                  <div className="relative shrink-0">
                    <img
                      src={track.artworkUrl}
                      alt={`${track.artist} - ${track.title}`}
                      loading="lazy"
                      decoding="async"
                      width={96}
                      height={96}
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-[#1E1428] bg-[#1E1428]/10"
                    />
                    <button
                      type="button"
                      onClick={() => playVocalTrack(track)}
                      aria-label={isPlaying ? `暂停 ${track.title}` : `播放 ${track.title}`}
                      className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full border-2 border-[#1E1428] shadow-[2px_2px_0_#1E1428] flex items-center justify-center transition-transform active:scale-95 touch-manipulation"
                      style={{ backgroundColor: track.color, color: track.textColor }}
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : isPlaying ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span
                        className="px-2 py-0.5 rounded-full font-mono-tech text-[10px] font-extrabold border border-[#1E1428]"
                        style={{ backgroundColor: track.color, color: track.textColor }}
                      >
                        {track.year}
                      </span>
                      <span className="font-mono-tech text-[10px] font-bold text-[#6D28D9] truncate">
                        {track.rangeNote}
                      </span>
                    </div>
                    <h3 className="font-editorial font-black text-lg leading-snug text-[#1E1428]">
                      {track.chineseTitle}
                    </h3>
                    <div className="font-mono-tech text-[11px] font-bold text-[#1E1428]/70 truncate">
                      {track.title}
                    </div>
                    <div className="text-xs font-bold text-[#C2410C] truncate mt-0.5">
                      {track.artist}
                    </div>
                  </div>
                </div>

                {/* Progress Bar when active */}
                {isActive && (
                  <div className="mt-3.5">
                    <div className="h-2 rounded-full bg-[#1E1428]/15 overflow-hidden border border-[#1E1428]/30">
                      <div
                        className="h-full transition-all duration-150"
                        style={{
                          width: `${playback.progress}%`,
                          backgroundColor: track.color,
                        }}
                      />
                    </div>
                    {isError && playback.errorMsg && (
                      <p className="text-[11px] text-[#C2410C] font-bold mt-1">
                        {playback.errorMsg}
                      </p>
                    )}
                  </div>
                )}

                {/* Vocal Technique Tag & Note */}
                <div className="mt-3.5 space-y-2">
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1E1428] text-[#E9C46A] font-mono-tech text-[10px] font-extrabold">
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span>{track.vocalTag}</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#1E1428]/85">
                    {track.listeningNote}
                  </p>
                </div>
              </div>

              {/* Footer: Cue + External Links */}
              <div className="pt-3 border-t border-dashed border-[#1E1428]/25 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech">
                <span className="text-[#1E1428]/65 truncate max-w-[11rem]">
                  {track.cueTime}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`https://search.bilibili.com/all?keyword=${encodeURIComponent(track.bilibiliQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-extrabold text-[#6D28D9] hover:underline"
                  >
                    B站
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(track.youtubeQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-extrabold text-[#C2410C] hover:underline"
                  >
                    YT
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
