import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Volume2,
  Drum,
} from 'lucide-react';
import {
  CHINESE_TRACKS,
  COVER_SAMPLER_IDS,
  TRACK_LIST_ORDER,
  PENTATONIC_SCALE,
  ELASTIC_TIME_STAGES,
  INSTRUMENT_ATLAS,
  type ChineseTrack,
} from './chineseMusicData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

/* ==================== SHARED: REAL ACOUSTIC TRACK CARD ==================== */
export function ChineseTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: ChineseTrack | undefined = CHINESE_TRACKS[trackId];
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
      className={`bg-[#F7F3E9] text-[#171717] rounded-[1.75rem] border-2 border-[#171717] shadow-[6px_6px_0_rgba(23,23,23,0.22)] flex flex-col justify-between transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#E8B838]' : ''}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {track.badge}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#171717]/60">
                {track.instrument}
              </span>
            </div>
            <h4 className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.title}
            </h4>
            <p className="font-mono-tech text-[11px] text-[#171717]/55 truncate">{track.subtitle}</p>
          </div>
          <img
            src={track.artworkUrl}
            alt={track.title}
            loading="lazy"
            className={`w-12 h-12 rounded-xl border-2 border-[#171717] object-cover shrink-0 shadow-[2px_2px_0_#171717] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
           decoding="async" width={96} height={96} />
        </div>

        <p className="text-xs font-bold text-[#171717]/70 mb-2">{track.performer}</p>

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
              title: track.title,
              artist: track.performer,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.instrument,
            })
          }
          className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#171717] font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#171717]"
          style={
            isPlaying || isLoading
              ? { backgroundColor: '#171717', color: '#E8B838' }
              : { backgroundColor: track.color, color: track.textColor }
          }
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>正在载入名家原声…</span>
            </>
          ) : isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>
                原声播放中 · {Math.floor(playback.currentTime)}s / {Math.round(playback.duration)}s
              </span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>试听真实乐器原声 (30s)</span>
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
          <p className="text-[11px] font-bold text-[#D1382B] leading-tight">{playback.errorMsg}</p>
        )}

        <div className="flex gap-1.5">
          <a
            href={biliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#E8B838]"
          >
            <span>B站完整版</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#E8B838]"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== COVER: 4-TRACK INSTANT REAL-INSTRUMENT SAMPLER ==================== */
export function ChineseCoverSampler() {
  const playback = useStore(realTrackState);

  return (
    <div className="mt-6 bg-[#171717] text-[#F7F3E9] rounded-[1.85rem] p-4 sm:p-5 border-2 border-[#171717] shadow-[7px_7px_0_#E8B838]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold uppercase tracking-wider text-[#E8B838]">
          <Volume2 className="w-3.5 h-3.5" />
          <span>COVER SAMPLER · 一键听见四种中国声音</span>
        </span>
        <span className="font-mono-tech text-[10px] text-white/60">100% 名家真实原声实录</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {COVER_SAMPLER_IDS.map((id) => {
          const track = CHINESE_TRACKS[id];
          if (!track) return null;
          const isCurrent = playback.activeTrackId === track.id;
          const isPlaying = isCurrent && playback.status === 'playing';
          const isLoading = isCurrent && playback.status === 'loading';

          return (
            <button
              key={track.id}
              type="button"
              onClick={() =>
                toggleRealTrack({
                  id: track.id,
                  title: track.title,
                  artist: track.performer,
                  previewUrl: track.previewUrl,
                  color: track.color,
                  genreLabel: track.instrument,
                })
              }
              className={`tactile-btn touch-manipulation text-left px-3.5 py-2.5 rounded-2xl border-2 transition-all flex items-center justify-between gap-2.5 ${
                isPlaying
                  ? 'bg-[#E8B838] text-[#171717] border-[#F7F3E9]'
                  : 'bg-white/8 text-[#F7F3E9] border-white/20 hover:border-[#E8B838]'
              }`}
            >
              <div className="min-w-0">
                <div
                  className={`font-mono-tech text-[10px] font-bold truncate ${
                    isPlaying ? 'text-[#171717]/75' : 'text-[#E8B838]'
                  }`}
                >
                  {track.badge}
                </div>
                <div className="font-editorial font-black text-sm sm:text-base truncate">
                  {track.title}
                </div>
              </div>
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-[#171717]"
                style={{
                  backgroundColor: isPlaying ? '#171717' : track.color,
                  color: isPlaying ? '#E8B838' : track.textColor,
                }}
              >
                {isLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : isPlaying ? (
                  <Square className="w-3 h-3 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== CHAPTER 1: INTERACTIVE AESTHETICS LAB (#c-what) ==================== */
export function ChineseAestheticsChart() {
  const [tab, setTab] = useState<'pentatonic' | 'time'>('pentatonic');
  const [activeNoteIdx, setActiveNoteIdx] = useState<number>(0);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  const selectedNote = PENTATONIC_SCALE[activeNoteIdx];
  const selectedStage = ELASTIC_TIME_STAGES[activeStageIdx];

  return (
    <div className="bg-[#F7F3E9] text-[#171717] rounded-[2.25rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[9px_9px_0_#171717]">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#1B4F9C] text-white font-mono-tech text-[11px] font-extrabold uppercase tracking-widest">
            AESTHETICS LAB · 东方听觉密码图解
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-1.5">
            点击拆解：五声偏音与「散慢中快散」弹性时间
          </h3>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('pentatonic')}
            className={`tactile-btn touch-manipulation px-4 py-2 rounded-full border-2 border-[#171717] text-xs sm:text-sm font-extrabold ${
              tab === 'pentatonic'
                ? 'bg-[#D1382B] text-white shadow-[3px_3px_0_#171717]'
                : 'bg-white text-[#171717]'
            }`}
          >
            五声与偏音
          </button>
          <button
            type="button"
            onClick={() => setTab('time')}
            className={`tactile-btn touch-manipulation px-4 py-2 rounded-full border-2 border-[#171717] text-xs sm:text-sm font-extrabold ${
              tab === 'time'
                ? 'bg-[#0F8B6D] text-white shadow-[3px_3px_0_#171717]'
                : 'bg-white text-[#171717]'
            }`}
          >
            散慢中快散
          </button>
        </div>
      </div>

      {tab === 'pentatonic' ? (
        <div className="space-y-6">
          {/* Interactive 7-note scale strip (5 core + 2 chromatic color notes) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {PENTATONIC_SCALE.map((note, idx) => {
              const isSelected = idx === activeNoteIdx;
              const isChromatic = note.role === 'chromatic';
              return (
                <button
                  key={note.name}
                  type="button"
                  onClick={() => setActiveNoteIdx(idx)}
                  className={`tactile-btn touch-manipulation p-3 rounded-2xl border-2 text-left transition-all ${
                    isSelected
                      ? 'bg-[#171717] text-[#F7F3E9] border-[#171717] shadow-[4px_4px_0_#E8B838] -translate-y-0.5'
                      : isChromatic
                      ? 'bg-white/75 text-[#171717] border-dashed border-[#6B4C9A] hover:bg-[#6B4C9A]/10'
                      : 'bg-white text-[#171717] border-[#171717] hover:bg-[#E8B838]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-editorial font-black text-2xl">{note.name}</span>
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: note.color }}
                    />
                  </div>
                  <div
                    className={`font-mono-tech text-[11px] font-bold mt-1 ${
                      isSelected ? 'text-[#E8B838]' : 'text-[#171717]/60'
                    }`}
                  >
                    {note.solfege}
                  </div>
                  <div
                    className={`text-[10px] font-bold mt-0.5 ${
                      isSelected
                        ? 'text-white/75'
                        : isChromatic
                        ? 'text-[#6B4C9A]'
                        : 'text-[#171717]/60'
                    }`}
                  >
                    {isChromatic ? '偏音点染' : '正声骨架'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Panel + Ink vs Architecture Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 bg-white rounded-[1.5rem] p-5 border-2 border-[#171717]">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="px-3 py-0.5 rounded-full text-xs font-extrabold text-white"
                  style={{ backgroundColor: selectedNote.color }}
                >
                  {selectedNote.name} · {selectedNote.solfege}
                </span>
                <span className="font-mono-tech text-xs font-bold text-[#171717]/65">
                  {selectedNote.element}
                </span>
              </div>
              <h4 className="font-editorial font-black text-xl mb-2">{selectedNote.pitch}</h4>
              <p className="text-sm leading-relaxed text-[#171717]/85">{selectedNote.vibe}</p>
            </div>

            <div className="lg:col-span-5 bg-[#1B4F9C] text-white rounded-[1.5rem] p-5 border-2 border-[#171717] flex flex-col justify-between">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#E8B838] uppercase">
                单音水墨 vs 立体建筑
              </div>
              <p className="text-xs sm:text-sm leading-relaxed my-2 text-white/92">
                西方古典乐像哥特大教堂，用纵向和弦层层叠出立体空间；中国乐像卷轴水墨，一根线条里藏着按滑、吟猱与气韵起伏，把情感压缩进单个音的起承转合。
              </p>
              <span className="font-mono-tech text-[11px] font-bold text-[#E8B838]">
                听法口诀：别只数音符，盯住「音尾怎么拐弯」
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Interactive Elastic Time Curve */}
          <div className="bg-white rounded-[1.75rem] p-4 sm:p-6 border-2 border-[#171717]">
            <div className="flex items-end justify-between gap-2 sm:gap-4 h-44 sm:h-52 pt-4 pb-2 px-1 sm:px-4">
              {ELASTIC_TIME_STAGES.map((stage, idx) => {
                const isSelected = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className="touch-manipulation flex-1 h-full flex flex-col items-center justify-end gap-2 group"
                  >
                    <span
                      className={`font-mono-tech text-[10px] font-extrabold transition-opacity ${
                        isSelected ? 'text-[#D1382B] opacity-100' : 'text-[#171717]/50 opacity-80'
                      }`}
                    >
                      {stage.heightPct}%
                    </span>
                    <div
                      className={`w-full max-w-[4.5rem] rounded-t-2xl border-2 border-[#171717] transition-all flex items-end justify-center pb-2 ${
                        isSelected
                          ? 'bg-[#D1382B] text-white shadow-[4px_0_0_#171717]'
                          : 'bg-[#E8B838]/75 text-[#171717] group-hover:bg-[#0F8B6D] group-hover:text-white'
                      }`}
                      style={{ height: `${stage.heightPct}%` }}
                    >
                      <span className="font-editorial font-black text-xl sm:text-2xl">
                        {stage.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="border-t-2 border-[#171717] pt-2.5 flex items-center justify-between font-mono-tech text-[10px] sm:text-xs font-bold text-[#171717]/65">
              <span>起笔留白</span>
              <span>呼吸式变速曲线 · 点击任意阶段查看</span>
              <span>余韵消散</span>
            </div>
          </div>

          <div className="bg-[#0F8B6D] text-white rounded-[1.5rem] p-5 border-2 border-[#171717] grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-0.5 rounded-full bg-[#E8B838] text-[#171717] font-mono-tech text-xs font-extrabold">
                  {selectedStage.pinyin}
                </span>
                <span className="font-mono-tech text-xs font-bold text-white/85">
                  {selectedStage.tempoFeel}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
                {selectedStage.description}
              </p>
              <p className="text-xs font-bold text-[#E8B838]">
                听觉坐标：{selectedStage.example}
              </p>
            </div>
            <div className="md:col-span-4 bg-[#171717] text-[#F7F3E9] rounded-2xl p-4 border-2 border-white/25">
              <div className="font-mono-tech text-[10px] text-[#E8B838] uppercase mb-1">
                书法笔势对照
              </div>
              <div className="font-editorial font-black text-lg leading-snug">
                {selectedStage.calligraphy}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== CHAPTER 2: 8-INSTRUMENT ATLAS (#c-instruments) ==================== */
export function ChineseInstrumentAtlas() {
  const [filter, setFilter] = useState<'all' | 'wen' | 'wu'>('all');
  const [selectedId, setSelectedId] = useState<string>('guqin');
  const playback = useStore(realTrackState);

  const visibleItems = INSTRUMENT_ATLAS.filter((item) =>
    filter === 'all' ? true : item.camp === filter
  );
  const activeItem =
    visibleItems.find((i) => i.id === selectedId) || visibleItems[0] || INSTRUMENT_ATLAS[0];
  const linkedTrack = activeItem.trackId ? CHINESE_TRACKS[activeItem.trackId] : undefined;

  const isCurrent = linkedTrack && playback.activeTrackId === linkedTrack.id;
  const isPlaying = isCurrent && playback.status === 'playing';
  const isLoading = isCurrent && playback.status === 'loading';

  return (
    <div className="space-y-6">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { key: 'all' as const, label: '全部八件镇馆乐器' },
          { key: 'wen' as const, label: '丝竹清雅 · 文场' },
          { key: 'wu' as const, label: '金石铿锵 · 武场' },
        ].map((btn) => (
          <button
            key={btn.key}
            type="button"
            onClick={() => {
              setFilter(btn.key);
              const nextList = INSTRUMENT_ATLAS.filter((item) =>
                btn.key === 'all' ? true : item.camp === btn.key
              );
              if (nextList.length && !nextList.some((x) => x.id === selectedId)) {
                setSelectedId(nextList[0].id);
              }
            }}
            className={`tactile-btn touch-manipulation px-4 py-2 rounded-full border-2 border-[#171717] text-xs sm:text-sm font-extrabold ${
              filter === btn.key
                ? 'bg-[#E8B838] text-[#171717] shadow-[3px_3px_0_#171717]'
                : 'bg-[#F7F3E9] text-[#171717]'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Selector Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
          {visibleItems.map((item) => {
            const active = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`tactile-btn touch-manipulation p-3.5 rounded-[1.4rem] border-2 text-left transition-all ${
                  active
                    ? 'bg-[#171717] text-[#F7F3E9] border-[#171717] shadow-[5px_5px_0_#E8B838]'
                    : 'bg-[#F7F3E9] text-[#171717] border-[#171717] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className={`font-mono-tech text-[10px] font-extrabold ${
                      active ? 'text-[#E8B838]' : 'text-[#171717]/60'
                    }`}
                  >
                    {item.bayin}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.accentColor }}
                  />
                </div>
                <div className="font-editorial font-black text-xl leading-tight">{item.name}</div>
                <div
                  className={`text-[11px] font-bold mt-1 truncate ${
                    active ? 'text-white/70' : 'text-[#171717]/60'
                  }`}
                >
                  {item.campLabel}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Deep Anatomy & Live Acoustic Preview */}
        <div className="lg:col-span-7 bg-[#F7F3E9] text-[#171717] rounded-[2rem] p-5 sm:p-7 border-2 border-[#171717] shadow-[8px_8px_0_#171717]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-3 py-0.5 rounded-full text-xs font-extrabold text-white"
                style={{
                  backgroundColor: activeItem.accentColor,
                  color: activeItem.accentColor === '#E8B838' ? '#171717' : '#FFFFFF',
                }}
              >
                {activeItem.bayin}
              </span>
              <span className="px-3 py-0.5 rounded-full bg-[#171717]/10 text-[#171717] font-mono-tech text-xs font-bold">
                {activeItem.campLabel}
              </span>
            </div>
            <span className="font-mono-tech text-xs font-bold text-[#171717]/55">
              {activeItem.enName}
            </span>
          </div>

          <h3 className="font-editorial font-black text-3xl sm:text-4xl mb-2">
            {activeItem.name}
          </h3>
          <p className="font-bold text-sm sm:text-base text-[#D1382B] mb-5">{activeItem.tagline}</p>

          <div className="space-y-3.5 text-sm leading-relaxed">
            <div className="bg-white rounded-2xl p-4 border-2 border-[#171717]/15">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#1B4F9C] uppercase mb-1">
                声学构造 · ANATOMY
              </div>
              <p className="text-[#171717]/88">{activeItem.anatomy}</p>
            </div>

            <div className="bg-white rounded-2xl p-4 border-2 border-[#171717]/15">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#0F8B6D] uppercase mb-1">
                标志绝技 · SIGNATURE TECHNIQUE
              </div>
              <p className="text-[#171717]/88">{activeItem.signatureTech}</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="text-xs font-bold text-[#171717]/75">
                代表名作：{activeItem.mustHear}
              </div>

              {linkedTrack && (
                <button
                  type="button"
                  onClick={() =>
                    toggleRealTrack({
                      id: linkedTrack.id,
                      title: linkedTrack.title,
                      artist: linkedTrack.performer,
                      previewUrl: linkedTrack.previewUrl,
                      color: linkedTrack.color,
                      genreLabel: linkedTrack.instrument,
                    })
                  }
                  className="tactile-btn touch-manipulation inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#171717] font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#171717] shrink-0"
                  style={
                    isPlaying || isLoading
                      ? { backgroundColor: '#171717', color: '#E8B838' }
                      : { backgroundColor: '#D1382B', color: '#FFFFFF' }
                  }
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isPlaying ? (
                    <Square className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                  <span>
                    {isPlaying ? '停止试听' : `直听《${linkedTrack.title}》`}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== CHAPTER 3: OPERA BANQIANG & FUSION BRIDGE (#c-opera) ==================== */
export function OperaFusionBridge() {
  const [mode, setMode] = useState<'xipi' | 'erhuang'>('xipi');

  return (
    <div className="space-y-8">
      {/* Interactive Xipi vs Erhuang switcher */}
      <div className="bg-[#F7F3E9] text-[#171717] rounded-[2rem] p-5 sm:p-7 border-2 border-[#171717] shadow-[8px_8px_0_#171717]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D1382B] text-white font-mono-tech text-[11px] font-extrabold uppercase">
              <Drum className="w-3.5 h-3.5" />
              <span>板腔体解码 · 西皮 vs 二黄</span>
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-2">
              一套曲牌怎么靠变速演尽喜怒哀乐？
            </h3>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode('xipi')}
              className={`tactile-btn touch-manipulation px-4 py-2 rounded-full border-2 border-[#171717] text-xs sm:text-sm font-extrabold ${
                mode === 'xipi'
                  ? 'bg-[#D1382B] text-white shadow-[3px_3px_0_#171717]'
                  : 'bg-white text-[#171717]'
              }`}
            >
              西皮 · 明快跳荡
            </button>
            <button
              type="button"
              onClick={() => setMode('erhuang')}
              className={`tactile-btn touch-manipulation px-4 py-2 rounded-full border-2 border-[#171717] text-xs sm:text-sm font-extrabold ${
                mode === 'erhuang'
                  ? 'bg-[#1B4F9C] text-white shadow-[3px_3px_0_#171717]'
                  : 'bg-white text-[#171717]'
              }`}
            >
              二黄 · 深沉厚重
            </button>
          </div>
        </div>

        {mode === 'xipi' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white rounded-2xl p-4 border-2 border-[#171717]">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#D1382B] mb-1">
                定弦与色彩
              </div>
              <p className="leading-relaxed text-[#171717]/85">
                京胡定 6-3 弦，过门清亮跳跃，旋律多在较高音区起伏，像一口提起来的精气神，天生适合演机敏、欢快或激昂辩论。
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 border-2 border-[#171717]">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#D1382B] mb-1">
                板式变速魔法
              </div>
              <p className="leading-relaxed text-[#171717]/85">
                同一段西皮旋律，拉慢成「慢板」可以娓娓叙事，加速成「流水」「快板」立刻变成唇枪舌剑的连珠炮，堪比东方版高速说唱。
              </p>
            </div>
            <div className="bg-[#D1382B] text-white rounded-2xl p-4 border-2 border-[#171717]">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#E8B838] mb-1">
                经典听觉坐标
              </div>
              <p className="leading-relaxed text-white/95">
                《空城计》诸葛亮城楼抚琴、《苏三起解》流水段——听鼓板怎样卡住字眼，越唱越爽脆。
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white rounded-2xl p-4 border-2 border-[#171717]">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#1B4F9C] mb-1">
                定弦与色彩
              </div>
              <p className="leading-relaxed text-[#171717]/85">
                京胡定 5-2 弦，音色浑厚沉郁，旋律平稳下行居多，自带一股深夜孤灯般的肃穆与深情。
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 border-2 border-[#171717]">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#1B4F9C] mb-1">
                戏剧绝招：紧拉慢唱
              </div>
              <p className="leading-relaxed text-[#171717]/85">
                伴奏的京胡与锣鼓急促如狂风骤雨，台上人物却字字沉重地慢唱「摇板」——外紧内松，瞬间拉爆内心煎熬。
              </p>
            </div>
            <div className="bg-[#1B4F9C] text-white rounded-2xl p-4 border-2 border-[#171717]">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#E8B838] mb-1">
                经典听觉坐标
              </div>
              <p className="leading-relaxed text-white/95">
                《霸王别姬》虞姬剑舞前的《夜深沉》、以及《梁祝》抗婚哭灵段落，都深得这份悲剧张力。
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 3 Spotlight Real Recordings: Jinghu -> Liangzhu -> Crouching Tiger */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ChineseTrackCard trackId="jinghu-yeshenchen" compact />
        <ChineseTrackCard trackId="orch-liangzhu" compact />
        <ChineseTrackCard trackId="modern-crouchingtiger" compact />
      </div>
    </div>
  );
}

/* ==================== CHAPTER 4: 12-TRACK MASTER ACOUSTIC WALL (#c-tracks) ==================== */
export function ChineseTrackWall() {
  const [cat, setCat] = useState<'all' | 'silk' | 'strings' | 'wind-opera' | 'fusion'>('all');

  const filteredIds = TRACK_LIST_ORDER.filter((id) => {
    if (cat === 'all') return true;
    return CHINESE_TRACKS[id]?.category === cat;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {[
          { key: 'all' as const, label: '全部 12 首名家原声' },
          { key: 'silk' as const, label: '琴筝丝竹 (3)' },
          { key: 'strings' as const, label: '琵琶胡琴 (4)' },
          { key: 'wind-opera' as const, label: '吹打戏韵 (3)' },
          { key: 'fusion' as const, label: '交响新声 (2)' },
        ].map((pill) => (
          <button
            key={pill.key}
            type="button"
            onClick={() => setCat(pill.key)}
            className={`tactile-btn touch-manipulation px-4 py-2 rounded-full border-2 border-[#171717] text-xs sm:text-sm font-extrabold ${
              cat === pill.key
                ? 'bg-[#171717] text-[#E8B838] shadow-[3px_3px_0_#E8B838]'
                : 'bg-[#F7F3E9] text-[#171717]'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredIds.map((id) => (
          <ChineseTrackCard key={id} trackId={id} compact />
        ))}
      </div>
    </div>
  );
}
