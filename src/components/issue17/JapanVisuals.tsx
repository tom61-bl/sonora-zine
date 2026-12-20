import React, { useMemo, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Sliders,
  Disc3,
  Music2,
  Sparkles,
  Radio,
} from 'lucide-react';
import {
  JAPAN_TRACKS,
  JAPAN_TRACK_ORDER,
  COVER_SAMPLER_IDS,
  PROGRESSION_MODES,
  JAPAN_SCENE_CHAPTERS,
  type JapanCategoryId,
  type JapanTrack,
  type ProgressionModeId,
} from './japanData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

/* ==================== SHARED: REAL JAPANESE RECORDING CARD ==================== */
export function JapanTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: JapanTrack | undefined = JAPAN_TRACKS[trackId];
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
      className={`relative bg-[#F8F5EE] text-[#14141F] rounded-[1.5rem] border-2 border-[#14141F] shadow-[6px_6px_0_#14141F] flex flex-col justify-between overflow-hidden transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#FF4DA6]' : ''}`}
    >
      {/* Left Mini Obi Accent Strip */}
      <div
        className="absolute top-0 left-0 bottom-0 w-2"
        style={{ backgroundColor: track.color }}
        aria-hidden="true"
      />

      <div className="pl-2">
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#14141F]"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {track.categoryLabel}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#14141F]/65">
                {track.year} · {track.obiCatalog}
              </span>
            </div>
            <h4 className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.title}
            </h4>
            <p className="font-mono-tech text-[11px] text-[#14141F]/65 truncate">
              {track.chineseTitle} · {track.harmonicTag}
            </p>
          </div>
          <img
            src={track.artworkUrl}
            alt={`${track.artist} ${track.title}`}
            loading="lazy"
            decoding="async"
            width={96}
            height={96}
            className={`w-12 h-12 rounded-xl border-2 border-[#14141F] object-cover shrink-0 shadow-[2px_2px_0_#14141F] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
          />
        </div>

        <p className="text-xs font-extrabold text-[#1D4ED8] mb-2">{track.artist}</p>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#14141F]/8 text-[11px] font-mono-tech font-bold text-[#14141F] mb-2.5 max-w-full">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{track.cueTime}</span>
        </div>

        <p className="text-xs sm:text-[13px] leading-relaxed text-[#14141F]/85 mb-4">
          {track.listeningNote}
        </p>
      </div>

      <div className="pl-2 space-y-2 pt-3 border-t border-dashed border-[#14141F]/25">
        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: track.id,
              title: track.title,
              artist: track.artist,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.categoryLabel,
            })
          }
          className={`tactile-btn w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm border-2 border-[#14141F] touch-manipulation ${
            isPlaying
              ? 'bg-[#FF4DA6] text-[#14141F]'
              : 'bg-[#14141F] text-[#F8F5EE] hover:bg-[#1D4ED8]'
          }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              连接官方母带中…
            </>
          ) : isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              停止试听 · {Math.round(playback.currentTime)}s / {Math.round(playback.duration)}s
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              试听 30s 官方原声
            </>
          )}
        </button>

        {isCurrent && (isPlaying || isLoading) && (
          <div className="w-full h-1.5 rounded-full bg-[#14141F]/15 overflow-hidden">
            <div
              className="h-full bg-[#FF6B35] transition-all duration-200"
              style={{ width: `${playback.progress}%` }}
            />
          </div>
        )}

        {isError && playback.errorMsg && (
          <p className="text-[11px] font-bold text-[#1D4ED8]">{playback.errorMsg}</p>
        )}

        <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech font-bold">
          <span className="text-[#14141F]/60">{track.bpm} BPM</span>
          <div className="flex items-center gap-2">
            <a
              href={biliUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#14141F]/75 hover:text-[#1D4ED8] underline underline-offset-2"
            >
              B站完整版 <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={ytUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#14141F]/75 hover:text-[#FF6B35] underline underline-offset-2"
            >
              YouTube <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== 1. COVER CASSETTE SAMPLER (client:load) ==================== */
export function JapanCoverSampler() {
  const playback = useStore(realTrackState);

  return (
    <div className="mt-6 bg-[#14141F] text-[#F8F5EE] rounded-[1.8rem] p-4 sm:p-5 border-2 border-[#14141F] shadow-[7px_7px_0_#FF6B35]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-extrabold text-[#FF6B35] tracking-wider uppercase">
          <Radio className="w-3.5 h-3.5" />
          <span>SHIBUYA CASSETTE SAMPLER · 3 TRACKS</span>
        </div>
        <span className="font-mono-tech text-[10px] text-[#F8F5EE]/70">
          戴上耳机，先放进三盘原版磁带
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {COVER_SAMPLER_IDS.map((id) => {
          const track = JAPAN_TRACKS[id];
          const isCurrent = playback.activeTrackId === track.id;
          const isPlaying = isCurrent && playback.status === 'playing';
          const isLoading = isCurrent && playback.status === 'loading';

          return (
            <button
              key={id}
              type="button"
              onClick={() =>
                toggleRealTrack({
                  id: track.id,
                  title: track.title,
                  artist: track.artist,
                  previewUrl: track.previewUrl,
                  color: track.color,
                  genreLabel: track.categoryLabel,
                })
              }
              className={`tactile-btn text-left p-3 rounded-2xl border-2 transition-all flex items-center gap-3 touch-manipulation ${
                isPlaying
                  ? 'bg-[#FF4DA6] text-[#14141F] border-[#F8F5EE]'
                  : 'bg-[#1F2032] text-[#F8F5EE] border-[#F8F5EE]/25 hover:border-[#FF6B35]'
              }`}
            >
              <img
                src={track.artworkUrl}
                alt={track.title}
                loading="lazy"
                decoding="async"
                width={96}
                height={96}
                className="w-11 h-11 rounded-lg border border-[#14141F] object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="font-mono-tech text-[10px] opacity-80 truncate">
                  {track.year} · {track.bpm} BPM
                </div>
                <div className="font-editorial font-black text-sm truncate">{track.title}</div>
                <div className="text-[11px] opacity-80 truncate">
                  {track.artist.split('·')[0].trim()}
                </div>
              </div>
              <div className="shrink-0">
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isPlaying ? (
                  <Square className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 2. PARAMETER BENCH: JAPAN PROGRESSION LAB ==================== */
export function JapanProgressionLab() {
  const [activeModeId, setActiveModeId] = useState<ProgressionModeId>('odo');
  const [bpm, setBpm] = useState<number>(112);
  const playback = useStore(realTrackState);

  const activeMode = useMemo(
    () => PROGRESSION_MODES.find((m) => m.id === activeModeId) ?? PROGRESSION_MODES[0],
    [activeModeId]
  );

  const atmosphere = useMemo(() => {
    if (bpm <= 88) {
      return {
        zone: '神社清晨',
        subtitle: '60–88 BPM · 留白与呼吸',
        color: '#1D4ED8',
        textColor: '#F8F5EE',
        note: '拍速放缓后，音符之间的沉默开始发光，尺八气声与极简钢琴的余韵占据整片空间。',
        suggestedId: 'energy-flow',
      };
    }
    if (bpm <= 127) {
      return {
        zone: '深夜涩谷',
        subtitle: '89–127 BPM · 霓虹摇摆',
        color: '#FF4DA6',
        textColor: '#14141F',
        note: '中速偏稳的律动留给大七和弦与切分贝斯呼吸的余地，最适合夜驾高架桥与城市漫步。',
        suggestedId: 'plastic-love',
      };
    }
    return {
      zone: '热血片头',
      subtitle: '128–175 BPM · 疾驰推进',
      color: '#FF6B35',
      textColor: '#14141F',
      note: '高拍速把王道进行或东方五声瞬间推向亢奋，动画开场奔跑、合成器连射与管弦高潮都在这里引爆。',
      suggestedId: 'rydeen-ymo',
    };
  }, [bpm]);

  const suggestedTrack = JAPAN_TRACKS[atmosphere.suggestedId];
  const isSuggestedPlaying =
    playback.activeTrackId === suggestedTrack.id && playback.status === 'playing';
  const isSuggestedLoading =
    playback.activeTrackId === suggestedTrack.id && playback.status === 'loading';

  return (
    <div className="bg-[#F8F5EE] text-[#14141F] rounded-[2rem] p-5 sm:p-7 border-2 border-[#14141F] shadow-[9px_9px_0_#14141F] space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-extrabold text-[#1D4ED8] uppercase tracking-wider">
          <Sliders className="w-4 h-4" />
          <span>HARMONY &amp; SCALE SWITCHER · 和声密码切换</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PROGRESSION_MODES.map((mode) => {
            const active = mode.id === activeModeId;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveModeId(mode.id)}
                className={`tactile-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 border-[#14141F] touch-manipulation ${
                  active
                    ? 'shadow-[3px_3px_0_#14141F]'
                    : 'bg-white text-[#14141F] hover:bg-[#14141F]/5'
                }`}
                style={
                  active ? { backgroundColor: mode.moodColor, color: mode.textColor } : undefined
                }
              >
                {mode.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color-Coded Scale / Chord Strip */}
      <div className="bg-[#14141F] text-[#F8F5EE] rounded-[1.5rem] p-4 sm:p-6 border-2 border-[#14141F]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <div className="font-mono-tech text-[11px] font-bold text-[#FF6B35]">
              {activeMode.japaneseLabel}
            </div>
            <div className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
              {activeMode.formula}
            </div>
          </div>
          <span
            className="px-3 py-1 rounded-full font-mono-tech text-xs font-extrabold border border-[#F8F5EE]/30"
            style={{ backgroundColor: activeMode.moodColor, color: activeMode.textColor }}
          >
            {activeMode.stripNotes.length} 枚核心色块
          </span>
        </div>

        <div
          className={`grid gap-2.5 ${
            activeMode.stripNotes.length === 5
              ? 'grid-cols-2 sm:grid-cols-5'
              : 'grid-cols-2 sm:grid-cols-4'
          }`}
        >
          {activeMode.stripNotes.map((note) => (
            <div
              key={`${activeMode.id}-${note.degree}`}
              className="rounded-2xl p-3.5 border-2 border-[#F8F5EE]/20 bg-[#1F2032] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="px-2 py-0.5 rounded-md font-mono-tech text-[11px] font-extrabold text-[#F8F5EE]"
                  style={{ backgroundColor: note.accent }}
                >
                  {note.degree}
                </span>
                <span className="font-mono-tech text-[10px] text-[#F8F5EE]/65">{note.tone}</span>
              </div>
              <div className="font-display font-extrabold text-xl sm:text-2xl mt-3 text-white">
                {note.label}
              </div>
              <div
                className="mt-2 h-2 rounded-full"
                style={{ backgroundColor: note.accent }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#F8F5EE]/85">
          {activeMode.summary}
        </p>
        <div className="mt-2.5 inline-flex items-center gap-2 text-xs font-mono-tech text-[#FF6B35]">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>听感线索：{activeMode.earCue}</span>
        </div>
      </div>

      {/* City Atmosphere & BPM Slider */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-white rounded-[1.5rem] p-4 sm:p-5 border-2 border-[#14141F] shadow-[5px_5px_0_#1D4ED8] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono-tech text-xs font-extrabold uppercase tracking-wider text-[#14141F]">
                CITY MOOD × BPM SLIDER · 城市氛围滑块
              </span>
              <span
                className="px-3 py-1 rounded-full font-mono-tech text-xs font-extrabold border border-[#14141F]"
                style={{ backgroundColor: atmosphere.color, color: atmosphere.textColor }}
              >
                {atmosphere.zone} · {bpm} BPM
              </span>
            </div>

            <input
              type="range"
              min={60}
              max={175}
              step={1}
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              aria-label="城市氛围与 BPM 滑块"
              className="w-full accent-[#1D4ED8] cursor-pointer h-3 rounded-lg touch-manipulation"
            />

            <div className="grid grid-cols-3 gap-2 mt-2 font-mono-tech text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setBpm(72)}
                className="text-left px-2.5 py-1.5 rounded-xl bg-[#1D4ED8]/10 hover:bg-[#1D4ED8]/20 text-[#1D4ED8] touch-manipulation"
              >
                神社清晨 · 72
              </button>
              <button
                type="button"
                onClick={() => setBpm(102)}
                className="text-center px-2.5 py-1.5 rounded-xl bg-[#FF4DA6]/15 hover:bg-[#FF4DA6]/25 text-[#14141F] touch-manipulation"
              >
                深夜涩谷 · 102
              </button>
              <button
                type="button"
                onClick={() => setBpm(148)}
                className="text-right px-2.5 py-1.5 rounded-xl bg-[#FF6B35]/20 hover:bg-[#FF6B35]/35 text-[#14141F] touch-manipulation"
              >
                热血片头 · 148
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-dashed border-[#14141F]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-[#14141F]/80 leading-relaxed flex-1">
              {atmosphere.note}
            </p>
            <button
              type="button"
              onClick={() =>
                toggleRealTrack({
                  id: suggestedTrack.id,
                  title: suggestedTrack.title,
                  artist: suggestedTrack.artist,
                  previewUrl: suggestedTrack.previewUrl,
                  color: suggestedTrack.color,
                  genreLabel: suggestedTrack.categoryLabel,
                })
              }
              className={`tactile-btn shrink-0 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border-2 border-[#14141F] font-extrabold text-xs touch-manipulation ${
                isSuggestedPlaying
                  ? 'bg-[#FF4DA6] text-[#14141F]'
                  : 'bg-[#14141F] text-[#F8F5EE]'
              }`}
            >
              {isSuggestedLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isSuggestedPlaying ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current" />
              )}
              <span>听此档位：{suggestedTrack.title}</span>
            </button>
          </div>
        </div>

        {/* Direct Links to Real Japanese Tracks for Current Harmonic Mode */}
        <div className="lg:col-span-5 bg-[#FF6B35]/15 rounded-[1.5rem] p-4 sm:p-5 border-2 border-[#14141F] shadow-[5px_5px_0_#FF6B35] flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-extrabold text-[#14141F] uppercase mb-3">
              <Music2 className="w-4 h-4 text-[#1D4ED8]" />
              <span>该和声对应的真实日本名曲</span>
            </div>
            <div className="space-y-2.5">
              {activeMode.linkedTrackIds.map((id) => {
                const track = JAPAN_TRACKS[id];
                const isPlaying =
                  playback.activeTrackId === track.id && playback.status === 'playing';
                const isLoading =
                  playback.activeTrackId === track.id && playback.status === 'loading';
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() =>
                      toggleRealTrack({
                        id: track.id,
                        title: track.title,
                        artist: track.artist,
                        previewUrl: track.previewUrl,
                        color: track.color,
                        genreLabel: track.categoryLabel,
                      })
                    }
                    className={`tactile-btn w-full text-left p-2.5 rounded-xl border-2 border-[#14141F] flex items-center gap-3 touch-manipulation ${
                      isPlaying ? 'bg-[#FF4DA6] text-[#14141F]' : 'bg-white text-[#14141F]'
                    }`}
                  >
                    <img
                      src={track.artworkUrl}
                      alt={track.title}
                      loading="lazy"
                      decoding="async"
                      width={96}
                      height={96}
                      className="w-10 h-10 rounded-lg border border-[#14141F] object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-editorial font-black text-sm truncate">
                        {track.title}
                      </div>
                      <div className="font-mono-tech text-[11px] opacity-75 truncate">
                        {track.artist.split('·')[0].trim()} · {track.bpm} BPM
                      </div>
                    </div>
                    <span className="shrink-0 w-8 h-8 rounded-full bg-[#14141F] text-[#F8F5EE] flex items-center justify-center">
                      {isLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : isPlaying ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <a
            href="#j-tracks"
            className="mt-3 inline-flex items-center justify-center gap-1.5 font-mono-tech text-xs font-extrabold text-[#1D4ED8] hover:underline"
          >
            前往下方 12 首官方母带墙查看完整注释 →
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== 3. FOUR SONIC SCENES ATLAS (#j-scenes) ==================== */
export function JapanSceneAtlas() {
  const [activeId, setActiveId] = useState<string>(JAPAN_SCENE_CHAPTERS[0].id);
  const current =
    JAPAN_SCENE_CHAPTERS.find((item) => item.id === activeId) ?? JAPAN_SCENE_CHAPTERS[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {JAPAN_SCENE_CHAPTERS.map((chapter) => {
          const active = chapter.id === activeId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => setActiveId(chapter.id)}
              className={`tactile-btn text-left p-4 rounded-2xl border-2 border-[#14141F] transition-all touch-manipulation ${
                active
                  ? 'shadow-[5px_5px_0_#14141F] -translate-y-0.5'
                  : 'bg-[#F8F5EE] text-[#14141F] hover:bg-white'
              }`}
              style={
                active ? { backgroundColor: chapter.accent, color: chapter.textColor } : undefined
              }
            >
              <div className="font-mono-tech text-[10px] font-extrabold opacity-80">
                {chapter.tag}
              </div>
              <div className="font-editorial font-black text-base sm:text-lg mt-1 leading-snug">
                {chapter.title}
              </div>
              <div className="font-mono-tech text-[11px] mt-1.5 opacity-80">{chapter.location}</div>
            </button>
          );
        })}
      </div>

      <div className="bg-[#F8F5EE] text-[#14141F] rounded-[2rem] p-5 sm:p-7 border-2 border-[#14141F] shadow-[8px_8px_0_#14141F]">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b-2 border-dashed border-[#14141F]/25">
          <div>
            <span
              className="inline-block px-3 py-0.5 rounded-full font-mono-tech text-[11px] font-extrabold border border-[#14141F] mb-1.5"
              style={{ backgroundColor: current.accent, color: current.textColor }}
            >
              {current.years} · {current.location}
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-3xl">{current.title}</h3>
          </div>
          <span className="font-mono-tech text-xs font-extrabold px-3 py-1.5 rounded-xl bg-[#14141F] text-[#F8F5EE]">
            {current.sonicSignature}
          </span>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#14141F]/85 mb-6">
          {current.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {current.trackIds.slice(0, 2).map((id) => (
            <JapanTrackCard key={id} trackId={id} compact />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== 4. 12 OFFICIAL MASTERS RECORD RACK (#j-tracks) ==================== */
const FILTER_TABS: { id: 'all' | JapanCategoryId; label: string }[] = [
  { id: 'all', label: '全部 12 首' },
  { id: 'citypop', label: '都会霓虹 City Pop' },
  { id: 'anime', label: '动画与银幕原声' },
  { id: 'modern', label: '电子与现代先锋' },
  { id: 'trad', label: '传统邦乐' },
];

export function JapanRecordRack() {
  const [filter, setFilter] = useState<'all' | JapanCategoryId>('all');

  const visibleIds = useMemo(() => {
    if (filter === 'all') return [...JAPAN_TRACK_ORDER];
    return JAPAN_TRACK_ORDER.filter((id) => JAPAN_TRACKS[id].categoryId === filter);
  }, [filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-extrabold text-[#FF6B35] uppercase">
          <Disc3 className="w-4 h-4" />
          <span>SHIBUYA VINYL RACK · 按脉络筛选</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`tactile-btn px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 touch-manipulation ${
                  active
                    ? 'bg-[#FF4DA6] text-[#14141F] border-[#F8F5EE]'
                    : 'bg-[#1F2032] text-[#F8F5EE] border-[#F8F5EE]/25 hover:border-[#FF6B35]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleIds.map((id) => (
          <JapanTrackCard key={id} trackId={id} />
        ))}
      </div>
    </div>
  );
}
