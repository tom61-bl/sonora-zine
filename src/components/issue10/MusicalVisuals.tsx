import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Volume2,
  Sparkles,
  Globe2,
  Disc3,
  Theater,
} from 'lucide-react';
import {
  MUSICAL_TRACKS,
  MUSICAL_TRACK_ORDER,
  DRAMA_ENGINES,
  MUSICAL_REGIONS,
  type MusicalTrack,
  type MusicalRegionId,
} from './musicalData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

/* ==================== SHARED: REAL CAST RECORDING TRACK CARD ==================== */
export function MusicalTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: MusicalTrack | undefined = MUSICAL_TRACKS[trackId];
  const playback = useStore(realTrackState);
  if (!track) return null;

  const isCurrent = playback.activeTrackId === track.id;
  const isPlaying = isCurrent && playback.status === 'playing';
  const isLoading = isCurrent && playback.status === 'loading';
  const isError = isCurrent && playback.status === 'error';

  const biliUrl = `https://search.bilibili.com/all?keyword=${encodeURIComponent(track.bilibiliQuery)}`;
  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(track.youtubeQuery)}`;

  return (
    <div
      className={`bg-[#FAF8F3] text-[#171717] rounded-[1.75rem] border-2 border-[#171717] shadow-[6px_6px_0_rgba(23,23,23,0.24)] flex flex-col justify-between transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#FFCA28]' : ''}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#171717]"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {track.regionLabel}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#171717]/60">
                《{track.show}》· {track.year}
              </span>
            </div>
            <h4 className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.title}
            </h4>
            <p className="font-mono-tech text-[11px] text-[#171717]/60 truncate">
              {track.chineseTitle} · {track.engineLabel}
            </p>
          </div>
          <img
            src={track.artworkUrl}
            alt={`${track.show} ${track.title}`}
            loading="lazy"
            className={`w-12 h-12 rounded-xl border-2 border-[#171717] object-cover shrink-0 shadow-[2px_2px_0_#171717] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
           decoding="async" width={96} height={96} />
        </div>

        <p className="text-xs font-bold text-[#171717]/75 mb-2">{track.performer}</p>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#171717]/8 text-[11px] font-mono-tech font-bold text-[#171717] mb-2.5 max-w-full">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{track.cueTime}</span>
        </div>

        <p className="text-xs sm:text-[13px] leading-relaxed text-[#171717]/85 mb-4">
          {track.listeningNote}
        </p>
      </div>

      <div className="space-y-2 pt-3 border-t border-dashed border-[#171717]/20">
        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: track.id,
              title: `${track.title} · 《${track.show}》`,
              artist: track.performer,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.regionLabel,
            })
          }
          className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#171717] font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#171717]"
          style={
            isPlaying || isLoading
              ? { backgroundColor: '#171717', color: '#FFCA28' }
              : { backgroundColor: track.color, color: track.textColor }
          }
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>正在载入原版卡司录音…</span>
            </>
          ) : isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>
                原卡播放中 · {Math.floor(playback.currentTime)}s / {Math.round(playback.duration)}s
              </span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>试听原版卡司录音 (30s)</span>
            </>
          )}
        </button>

        {isPlaying && (
          <div className="h-2 rounded-full bg-[#171717]/15 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{ width: `${playback.progress}%`, backgroundColor: track.color }}
            />
          </div>
        )}

        {isError && playback.errorMsg && (
          <p className="text-[11px] font-bold text-[#D62828] leading-tight">{playback.errorMsg}</p>
        )}

        <div className="flex gap-1.5">
          <a
            href={biliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#FFCA28]"
          >
            <span>B站完整现场</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#FFCA28]"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== COVER: 4-TRACK INSTANT REAL CAST SAMPLER ==================== */
export function MusicalCoverSampler() {
  const playback = useStore(realTrackState);
  const picks = [
    { id: 'hamilton-opening', label: '① 哈密尔顿 · 嘻哈开场', bg: '#FFCA28', text: '#171717' },
    { id: 'lesmis-oneday', label: '② 悲惨世界 · 七声部复调', bg: '#D62828', text: '#FFFFFF' },
    { id: 'phantom-title', label: '③ 歌剧魅影 · 管风琴摇滚', bg: '#1D2D50', text: '#FFFFFF' },
    { id: 'wicked-gravity', label: '④ 魔法坏女巫 · 腾空飙音', bg: '#FF4D8D', text: '#FFFFFF' },
  ];

  return (
    <div className="mt-6 bg-[#171717] text-[#FAF8F3] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#171717] shadow-[6px_6px_0_rgba(23,23,23,0.28)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#FFCA28]">
          <Volume2 className="w-4 h-4 shrink-0" />
          <span>大幕开启前先听四秒高光 · 100% 原版卡司唱片直连</span>
        </div>
        <span className="font-mono-tech text-[10px] text-white/60">12 REAL CAST RECORDINGS</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {picks.map((p) => {
          const track = MUSICAL_TRACKS[p.id];
          if (!track) return null;
          const isCurrent = playback.activeTrackId === track.id;
          const isPlaying = isCurrent && playback.status === 'playing';
          const isLoading = isCurrent && playback.status === 'loading';
          return (
            <button
              key={p.id}
              type="button"
              onClick={() =>
                toggleRealTrack({
                  id: track.id,
                  title: `${track.title} · 《${track.show}》`,
                  artist: track.performer,
                  previewUrl: track.previewUrl,
                  color: track.color,
                  genreLabel: track.regionLabel,
                })
              }
              className="tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border-2 border-white/20 text-xs font-extrabold"
              style={
                isPlaying || isLoading
                  ? { backgroundColor: '#FAF8F3', color: '#171717', borderColor: '#FFCA28' }
                  : { backgroundColor: p.bg, color: p.text }
              }
            >
              {isLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isPlaying ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Play className="w-3 h-3 fill-current" />
              )}
              <span>{p.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== SECTION 2: 5 DRAMATIC ENGINES INTERACTIVE STAGE ==================== */
export function MusicalDramaEngine() {
  const [activeId, setActiveId] = useState(DRAMA_ENGINES[0].id);
  const active = DRAMA_ENGINES.find((e) => e.id === activeId) ?? DRAMA_ENGINES[0];

  return (
    <div className="space-y-6">
      {/* Desktop 2-Act Dramatic Arc Bar */}
      <div className="hidden md:block bg-[#171717] text-[#FAF8F3] rounded-[2rem] p-5 border-2 border-[#171717] shadow-[7px_7px_0_rgba(23,23,23,0.3)]">
        <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#FFCA28] mb-3 px-1">
          <span>ACT I · 第一幕建置与升温</span>
          <span>── INTERMISSION 中场休息 ──</span>
          <span>ACT II · 第二幕反转与爆发</span>
        </div>
        <div className="grid grid-cols-5 gap-2.5">
          {DRAMA_ENGINES.map((engine) => {
            const isSelected = engine.id === activeId;
            return (
              <button
                key={engine.id}
                type="button"
                onClick={() => setActiveId(engine.id)}
                className={`tactile-btn touch-manipulation text-left p-3.5 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'scale-[1.02] border-[#FFCA28] shadow-[0_0_0_3px_#FFCA28]'
                    : 'border-white/20 bg-white/8 text-white hover:bg-white/15'
                }`}
                style={
                  isSelected
                    ? { backgroundColor: engine.color, color: engine.textColor }
                    : undefined
                }
              >
                <div className="font-mono-tech text-[10px] font-bold opacity-80">
                  ENGINE {engine.num}
                </div>
                <div className="font-editorial font-black text-base leading-tight mt-0.5">
                  {engine.zhTitle}
                </div>
                <div className="font-mono-tech text-[10px] opacity-75 mt-1 truncate">
                  {engine.enTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical Pill Selector (Zero Horizontal Overflow at 390px) */}
      <div className="grid grid-cols-2 gap-2 md:hidden">
        {DRAMA_ENGINES.map((engine) => {
          const isSelected = engine.id === activeId;
          return (
            <button
              key={engine.id}
              type="button"
              onClick={() => setActiveId(engine.id)}
              className={`tactile-btn touch-manipulation text-left px-3 py-2.5 rounded-2xl border-2 border-[#171717] font-extrabold text-xs transition-all ${
                isSelected ? 'shadow-[3px_3px_0_#171717]' : 'bg-[#FAF8F3] text-[#171717]'
              }`}
              style={
                isSelected
                  ? { backgroundColor: engine.color, color: engine.textColor }
                  : undefined
              }
            >
              <span className="font-mono-tech text-[10px] opacity-75 block">
                {engine.num} · {engine.enTitle}
              </span>
              <span className="text-sm font-black">{engine.zhTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Active Engine Detail + Live Cast Recording */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-[#FAF8F3] text-[#171717] rounded-[2rem] p-5 sm:p-7 border-2 border-[#171717] shadow-[8px_8px_0_#171717]">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span
              className="px-3 py-1 rounded-full text-xs font-extrabold border-2 border-[#171717]"
              style={{ backgroundColor: active.color, color: active.textColor }}
            >
              引擎 {active.num} · {active.enTitle}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#171717]/10 font-mono-tech text-xs font-bold">
              出没时机：{active.timing}
            </span>
          </div>

          <h3 className="font-editorial font-black text-2xl sm:text-4xl leading-tight mb-2">
            {active.zhTitle}
          </h3>
          <p className="font-bold text-sm sm:text-base text-[#D62828] mb-4">{active.tagline}</p>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#171717]/88 mb-5">
            {active.howItWorks}
          </p>

          <div className="bg-[#171717] text-[#FAF8F3] rounded-2xl p-4 space-y-2">
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-extrabold text-[#FFCA28]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>剧场抓耳检查点</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-white/90 leading-relaxed">
              {active.listenFor.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#FFCA28] font-black">▸</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <MusicalTrackCard trackId={active.trackId} />
          {active.secondaryTrackId && (
            <MusicalTrackCard trackId={active.secondaryTrackId} compact />
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== SECTION 3: 4 GLOBAL MUSICAL TERRITORIES ATLAS ==================== */
export function MusicalRegionsAtlas() {
  const [regionId, setRegionId] = useState<MusicalRegionId>('broadway');
  const current = MUSICAL_REGIONS.find((r) => r.id === regionId) ?? MUSICAL_REGIONS[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {MUSICAL_REGIONS.map((region) => {
          const isSelected = region.id === regionId;
          return (
            <button
              key={region.id}
              type="button"
              onClick={() => setRegionId(region.id)}
              className={`tactile-btn touch-manipulation text-left p-3.5 sm:p-4 rounded-[1.5rem] border-2 border-[#171717] transition-all ${
                isSelected
                  ? 'shadow-[5px_5px_0_#171717] -translate-y-0.5'
                  : 'bg-[#FAF8F3] text-[#171717] hover:bg-white'
              }`}
              style={
                isSelected
                  ? { backgroundColor: region.color, color: region.textColor }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono-tech text-[10px] font-bold opacity-80 truncate">
                  {region.badge}
                </span>
                <Globe2 className="w-3.5 h-3.5 shrink-0 opacity-75" />
              </div>
              <div className="font-editorial font-black text-lg sm:text-xl leading-tight">
                {region.name}
              </div>
              <div className="font-mono-tech text-[10px] opacity-75 mt-1 truncate">
                {region.city}
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-[#FAF8F3] text-[#171717] rounded-[2rem] p-5 sm:p-7 border-2 border-[#171717] shadow-[8px_8px_0_#171717]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-extrabold border-2 border-[#171717]"
                style={{ backgroundColor: current.color, color: current.textColor }}
              >
                {current.enName}
              </span>
              <span className="font-mono-tech text-xs font-bold text-[#171717]/65">
                {current.city}
              </span>
            </div>

            <h3 className="font-editorial font-black text-2xl sm:text-4xl leading-tight">
              {current.headline}
            </h3>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#171717]/88">
              {current.dna}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl bg-white p-3.5 border-2 border-[#171717]">
                <div className="font-mono-tech text-[11px] font-extrabold text-[#D62828] mb-1">
                  核心配器与唱法
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed font-medium">
                  {current.musicStyle}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-3.5 border-2 border-[#171717]">
                <div className="font-mono-tech text-[11px] font-extrabold text-[#1D2D50] mb-1">
                  剧场氛围与舞美
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed font-medium">
                  {current.stageVibe}
                </p>
              </div>
            </div>

            {/* Musical DNA Meter Bars */}
            <div className="bg-[#171717] text-[#FAF8F3] rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono-tech text-[#FFCA28]">
                <span className="inline-flex items-center gap-1.5 font-extrabold">
                  <Theater className="w-3.5 h-3.5" />
                  <span>地区风味雷达</span>
                </span>
                <span className="text-white/60">代表作：{current.shows.join(' / ')}</span>
              </div>
              {current.stats.map((st) => (
                <div key={st.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{st.label}</span>
                    <span className="font-mono-tech text-[#FFCA28]">{st.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${st.value}%`,
                        backgroundColor: current.color === '#1D2D50' ? '#FFCA28' : current.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {current.trackIds.slice(0, 2).map((tid) => (
              <MusicalTrackCard key={tid} trackId={tid} compact />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== SECTION 4: 12-TRACK ORIGINAL CAST RECORD WALL ==================== */
export function MusicalCastRecordWall() {
  const [filter, setFilter] = useState<'all' | MusicalRegionId>('all');

  const tabs: { id: 'all' | MusicalRegionId; label: string }[] = [
    { id: 'all', label: '全部 12 首原卡' },
    { id: 'broadway', label: '纽约百老汇' },
    { id: 'westend', label: '伦敦西区' },
    { id: 'french', label: '法语摇滚' },
    { id: 'austro', label: '德奥暗黑' },
  ];

  const visibleIds = MUSICAL_TRACK_ORDER.filter((id) => {
    if (filter === 'all') return true;
    return MUSICAL_TRACKS[id]?.region === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`tactile-btn touch-manipulation px-3.5 py-1.5 rounded-full border-2 border-[#171717] text-xs font-extrabold transition-all ${
                  active
                    ? 'bg-[#FFCA28] text-[#171717] shadow-[3px_3px_0_#171717]'
                    : 'bg-[#FAF8F3] text-[#171717] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-white/80">
          <Disc3 className="w-4 h-4 text-[#FFCA28]" />
          <span>当前展示 {visibleIds.length} 张官方原版卡司唱片</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleIds.map((id) => (
          <MusicalTrackCard key={id} trackId={id} />
        ))}
      </div>
    </div>
  );
}
