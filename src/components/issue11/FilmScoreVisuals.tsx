import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Film,
  Clapperboard,
  Sliders,
  Sparkles,
  Volume2,
  Disc3,
} from 'lucide-react';
import {
  FILM_TRACKS,
  FILM_TRACK_LIST,
  RAIN_SCENE_LENSES,
  SCORE_TECHNIQUES,
  COMPOSER_GENERATIONS,
  type FilmTrack,
} from './filmScoreData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

/* ==================== SHARED: 35MM FILM TRACK CARD ==================== */
export function FilmTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: FilmTrack | undefined = FILM_TRACKS[trackId];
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
      className={`bg-[#F8F5EE] text-[#141414] rounded-[1.75rem] border-2 border-[#141414] shadow-[6px_6px_0_#141414] flex flex-col justify-between transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#FFB703]' : ''}`}
    >
      <div>
        {/* Top 35mm Reel Strip Bar */}
        <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b-2 border-dashed border-[#141414]/20">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#141414]"
              style={{ backgroundColor: track.color, color: track.textColor }}
            >
              {track.genreLabel}
            </span>
            <span className="font-mono-tech text-[10px] font-extrabold text-[#141414]/60">
              {track.eraTag}
            </span>
          </div>
          <span className="font-mono-tech text-[10px] font-extrabold text-[#141414]/45 shrink-0">
            {track.filmCode}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="min-w-0">
            <div className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.film}
            </div>
            <p className="font-mono-tech text-[11px] font-bold text-[#141414]/70 truncate mt-0.5">
              {track.title}
            </p>
          </div>
          <img
            src={track.artworkUrl}
            alt={`${track.film} - ${track.title}`}
            loading="lazy"
            className={`w-12 h-12 rounded-xl border-2 border-[#141414] object-cover shrink-0 shadow-[2px_2px_0_#141414] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
           decoding="async" width={96} height={96} />
        </div>

        <p className="text-xs font-bold text-[#141414]/75 mb-2">
          作曲：{track.composer}
        </p>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#141414]/8 text-[11px] font-mono-tech font-bold text-[#141414] mb-2.5 max-w-full">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{track.cueTime}</span>
        </div>

        <p className="text-xs sm:text-[13px] leading-relaxed text-[#141414]/88 mb-4">
          {track.listeningNote}
        </p>
      </div>

      <div className="space-y-2 pt-3 border-t border-dashed border-[#141414]/20">
        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: track.id,
              title: `${track.film} · ${track.title}`,
              artist: track.composer,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.genreLabel,
            })
          }
          className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#141414] font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#141414]"
          style={
            isPlaying || isLoading
              ? { backgroundColor: '#141414', color: '#FFB703' }
              : { backgroundColor: track.color, color: track.textColor }
          }
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>正在载入官方原声带…</span>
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
              <span>试听官方原声带 (30s)</span>
            </>
          )}
        </button>

        {isPlaying && (
          <div className="h-2 rounded-full bg-[#141414]/15 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{ width: `${playback.progress}%`, backgroundColor: track.color }}
            />
          </div>
        )}

        {isError && playback.errorMsg && (
          <p className="text-[11px] font-bold text-[#E63946] leading-tight">{playback.errorMsg}</p>
        )}

        <div className="flex gap-1.5">
          <a
            href={biliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#141414]/30 text-[#141414] text-[11px] font-bold hover:bg-[#FFB703]"
          >
            <span>B站完整原声</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#141414]/30 text-[#141414] text-[11px] font-bold hover:bg-[#FFB703]"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== COVER: 4-TRACK INSTANT OST SAMPLER ==================== */
const COVER_SAMPLER_IDS = [
  'starwars-imperial',
  'inception-time',
  'spirited-summer',
  'paradiso-love',
];

export function FilmCoverSampler() {
  const playback = useStore(realTrackState);

  return (
    <div className="mt-6 bg-[#1F1F1F] text-[#F8F5EE] rounded-[2rem] p-4 sm:p-5 border-2 border-[#FFB703] shadow-[6px_6px_0_#FFB703]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Disc3 className="w-4 h-4 text-[#FFB703] animate-spin" style={{ animationDuration: '8s' }} />
          <span className="font-mono-tech text-[11px] font-extrabold tracking-widest text-[#FFB703] uppercase">
            INSTANT 35MM OST SAMPLER · 封面四轨直听
          </span>
        </div>
        <span className="font-mono-tech text-[10px] text-[#F8F5EE]/60">100% 官方原声实录</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {COVER_SAMPLER_IDS.map((id) => {
          const t = FILM_TRACKS[id];
          if (!t) return null;
          const isActive = playback.activeTrackId === t.id;
          const isPlaying = isActive && playback.status === 'playing';
          const isLoading = isActive && playback.status === 'loading';

          return (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                toggleRealTrack({
                  id: t.id,
                  title: `${t.film} · ${t.title}`,
                  artist: t.composer,
                  previewUrl: t.previewUrl,
                  color: t.color,
                  genreLabel: t.genreLabel,
                })
              }
              className={`tactile-btn touch-manipulation text-left p-2.5 rounded-2xl border-2 transition-all flex items-center gap-3 ${
                isPlaying
                  ? 'bg-[#FFB703] text-[#141414] border-[#F8F5EE]'
                  : 'bg-[#141414] text-[#F8F5EE] border-[#F8F5EE]/25 hover:border-[#FFB703]'
              }`}
            >
              <img
                src={t.artworkUrl}
                alt={t.film}
                className="w-10 h-10 rounded-xl object-cover border border-[#141414] shrink-0"
               loading="lazy" decoding="async" width={96} height={96} />
              <div className="min-w-0 flex-1">
                <div className="font-editorial font-black text-sm truncate">{t.film}</div>
                <div className="font-mono-tech text-[10px] opacity-75 truncate">
                  {t.title} · {t.year}
                </div>
              </div>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                  isPlaying
                    ? 'bg-[#141414] text-[#FFB703] border-[#141414]'
                    : 'bg-[#FFB703] text-[#141414] border-[#141414]'
                }`}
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

/* ==================== #f-what: SAME RAINY SCENE × 3 MUSICAL PSYCHOLOGY LENSES ==================== */
export function RainSceneLab() {
  const [activeId, setActiveId] = useState<string>(RAIN_SCENE_LENSES[0].id);
  const playback = useStore(realTrackState);

  const activeLens = RAIN_SCENE_LENSES.find((l) => l.id === activeId) ?? RAIN_SCENE_LENSES[0];
  const track = FILM_TRACKS[activeLens.trackId];
  const isPlaying = playback.activeTrackId === track.id && playback.status === 'playing';
  const isLoading = playback.activeTrackId === track.id && playback.status === 'loading';

  const handleSelectLens = (lensId: string, autoPlay = false) => {
    setActiveId(lensId);
    const picked = RAIN_SCENE_LENSES.find((l) => l.id === lensId);
    if (picked && autoPlay) {
      const tr = FILM_TRACKS[picked.trackId];
      if (tr) {
        toggleRealTrack({
          id: tr.id,
          title: `${tr.film} · ${tr.title}`,
          artist: tr.composer,
          previewUrl: tr.previewUrl,
          color: tr.color,
          genreLabel: tr.genreLabel,
        });
      }
    }
  };

  return (
    <div className="bg-[#141414] text-[#F8F5EE] rounded-[2.25rem] p-5 sm:p-7 border-2 border-[#141414] shadow-[10px_10px_0_#141414]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFB703] text-[#141414] font-mono-tech text-[11px] font-extrabold uppercase tracking-wider">
            <Clapperboard className="w-3.5 h-3.5" />
            LAB 01 · 听觉库里肖夫实验
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-2 text-[#F8F5EE]">
            同一个雨夜镜头，换三段原声会发生什么？
          </h3>
        </div>
        <span className="font-mono-tech text-xs text-[#F8F5EE]/65">
          画面 0% 改变 · 配乐 100% 重写剧情
        </span>
      </div>

      {/* 3 Lens Switcher Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
        {RAIN_SCENE_LENSES.map((lens) => {
          const selected = lens.id === activeLens.id;
          return (
            <button
              key={lens.id}
              type="button"
              onClick={() => handleSelectLens(lens.id, true)}
              className={`tactile-btn touch-manipulation text-left px-4 py-3 rounded-2xl border-2 transition-all ${
                selected
                  ? 'bg-[#F8F5EE] text-[#141414] border-[#FFB703] shadow-[4px_4px_0_#FFB703]'
                  : 'bg-[#1F1F1F] text-[#F8F5EE]/85 border-[#F8F5EE]/20 hover:border-[#F8F5EE]/60'
              }`}
            >
              <div className="font-editorial font-black text-sm sm:text-base">{lens.label}</div>
              <div className="font-mono-tech text-[11px] opacity-75 mt-0.5">{lens.genreTag}</div>
            </button>
          );
        })}
      </div>

      {/* Cinema Frame Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: 2.39:1 Anamorphic Rainy Street SVG Frame */}
        <div className="lg:col-span-7 relative rounded-[1.5rem] overflow-hidden border-2 border-[#F8F5EE]/25 bg-[#0D0D0D] flex flex-col justify-between min-h-[250px] sm:min-h-[280px]">
          {/* Dynamic Color Grading Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${activeLens.tintOverlay} transition-all duration-500`}
            aria-hidden="true"
          />

          {/* Stylized Rainy Midnight Street SVG */}
          <svg
            viewBox="0 0 640 300"
            className="w-full h-full object-cover relative z-10 opacity-90"
            aria-label="雨夜路灯下撑伞的剪影"
          >
            {/* Distant skyline silhouettes */}
            <rect x="0" y="130" width="90" height="170" fill="#0B0B0B" opacity="0.7" />
            <rect x="85" y="95" width="75" height="205" fill="#101010" opacity="0.8" />
            <rect x="470" y="105" width="95" height="195" fill="#0B0B0B" opacity="0.75" />
            <rect x="560" y="135" width="80" height="165" fill="#101010" opacity="0.8" />

            {/* Wet Asphalt Reflection */}
            <rect x="0" y="225" width="640" height="75" fill="#080808" opacity="0.85" />
            <ellipse cx="420" cy="258" rx="95" ry="12" fill={activeLens.accentColor} opacity="0.28" />

            {/* Streetlamp */}
            <line x1="420" y1="62" x2="420" y2="235" stroke="#E5E5E5" strokeWidth="4" opacity="0.6" />
            <line x1="382" y1="62" x2="422" y2="62" stroke="#E5E5E5" strokeWidth="4" opacity="0.6" />
            <circle cx="385" cy="70" r="10" fill={activeLens.accentColor} />
            <polygon
              points="375,78 395,78 465,245 305,245"
              fill={activeLens.accentColor}
              opacity="0.18"
            />

            {/* Lone Figure Holding Umbrella */}
            <path d="M270 148 Q312 114 354 148 Z" fill="#141414" stroke="#F8F5EE" strokeWidth="1.5" opacity="0.95" />
            <line x1="312" y1="148" x2="312" y2="188" stroke="#F8F5EE" strokeWidth="2" opacity="0.8" />
            <circle cx="318" cy="158" r="10" fill="#141414" />
            <path d="M302 172 L334 172 L340 236 L296 236 Z" fill="#141414" />

            {/* Rain streaks */}
            {[40, 95, 145, 200, 255, 310, 365, 435, 500, 560, 605].map((x, i) => (
              <line
                key={x}
                x1={x}
                y1={(i * 29) % 120}
                x2={x - 16}
                y2={((i * 29) % 120) + 65}
                stroke="#F8F5EE"
                strokeWidth="1.2"
                opacity="0.32"
              />
            ))}
          </svg>

          {/* Top Timecode HUD */}
          <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between font-mono-tech text-[10px] text-[#F8F5EE]/80">
            <span className="px-2 py-0.5 rounded bg-black/60 border border-white/15">
              SCENE 14 · EXT. RAINY STREET · 24FPS
            </span>
            <span className="px-2 py-0.5 rounded bg-black/60 border border-white/15 text-[#FFB703]">
              00:42:18:09
            </span>
          </div>

          {/* Bottom Cinema Subtitle */}
          <div className="absolute bottom-3 left-3 right-3 z-20 text-center">
            <span className="inline-block px-3.5 py-1.5 rounded-lg bg-black/75 text-[#F8F5EE] font-editorial font-bold text-xs sm:text-sm tracking-wide border border-white/15">
              {activeLens.subtitle}
            </span>
          </div>
        </div>

        {/* Right: Psychological Reading + Real OST Playback */}
        <div className="lg:col-span-5 bg-[#F8F5EE] text-[#141414] rounded-[1.5rem] p-5 border-2 border-[#141414] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span
                className="px-3 py-0.5 rounded-full text-[11px] font-extrabold border border-[#141414]"
                style={{ backgroundColor: activeLens.accentColor, color: activeLens.accentColor === '#E63946' ? '#FFFFFF' : '#141414' }}
              >
                {activeLens.label}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#141414]/60">
                {track.year}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#141414]/90 mb-3">
              {activeLens.psychology}
            </p>
            <div className="p-3 rounded-xl bg-[#141414]/6 border-l-4 border-[#141414] text-xs font-bold text-[#141414]/85 mb-4">
              导演视角：{activeLens.directorNote}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              toggleRealTrack({
                id: track.id,
                title: `${track.film} · ${track.title}`,
                artist: track.composer,
                previewUrl: track.previewUrl,
                color: track.color,
                genreLabel: track.genreLabel,
              })
            }
            className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-3 rounded-full border-2 border-[#141414] font-extrabold text-xs sm:text-sm shadow-[4px_4px_0_#141414]"
            style={
              isPlaying || isLoading
                ? { backgroundColor: '#141414', color: '#FFB703' }
                : { backgroundColor: activeLens.accentColor, color: activeLens.accentColor === '#E63946' ? '#FFFFFF' : '#141414' }
            }
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>载入原声带…</span>
              </>
            ) : isPlaying ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>停止播放 · {track.film}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>播放此版本原声 ({track.title})</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==================== #f-toolkit: 4 FILM SCORING TECHNIQUES ==================== */
export function FilmScoreToolkit() {
  const [selectedId, setSelectedId] = useState<string>(SCORE_TECHNIQUES[0].id);
  const active = SCORE_TECHNIQUES.find((t) => t.id === selectedId) ?? SCORE_TECHNIQUES[0];

  return (
    <div className="space-y-6">
      {/* 4 Technique Selector Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {SCORE_TECHNIQUES.map((tech) => {
          const isSelected = tech.id === active.id;
          return (
            <button
              key={tech.id}
              type="button"
              onClick={() => setSelectedId(tech.id)}
              className={`tactile-btn touch-manipulation text-left p-4 rounded-[1.5rem] border-2 border-[#141414] transition-all ${
                isSelected
                  ? 'shadow-[6px_6px_0_#141414] -translate-y-0.5'
                  : 'bg-[#F8F5EE] text-[#141414] hover:bg-white'
              }`}
              style={isSelected ? { backgroundColor: tech.color, color: tech.textColor } : undefined}
            >
              <div className="font-mono-tech text-[11px] font-extrabold opacity-80">
                TECHNIQUE {tech.number}
              </div>
              <div className="font-editorial font-black text-lg sm:text-xl mt-1 leading-tight">
                {tech.name}
              </div>
              <div className="font-mono-tech text-[10px] opacity-75 mt-1 truncate">
                {tech.english}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Technique Deep Breakdown + Live Real OST Example */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 bg-[#F8F5EE] text-[#141414] rounded-[2rem] p-5 sm:p-7 border-2 border-[#141414] shadow-[8px_8px_0_#141414] space-y-5">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span
                className="px-3 py-0.5 rounded-full text-xs font-mono-tech font-extrabold border border-[#141414]"
                style={{ backgroundColor: active.color, color: active.textColor }}
              >
                {active.number} · {active.english}
              </span>
              <span className="font-mono-tech text-xs font-bold text-[#141414]/65">
                {active.tagline}
              </span>
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-3xl">{active.name}</h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#141414]/90">
            {active.mechanism}
          </p>

          {/* 3-Step Visual Signal Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {active.diagramSteps.map((step, idx) => (
              <div
                key={step.label}
                className="p-3.5 rounded-2xl bg-white border-2 border-[#141414] flex flex-col justify-between"
              >
                <span className="font-mono-tech text-[10px] font-extrabold text-[#E63946]">
                  STEP 0{idx + 1}
                </span>
                <div className="font-editorial font-black text-base mt-1">{step.label}</div>
                <p className="text-xs leading-relaxed text-[#141414]/75 mt-1">{step.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-[#FFB703]/25 border-2 border-[#141414]">
              <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold mb-1">
                <Sliders className="w-3.5 h-3.5" />
                <span>影院怎么听出来？</span>
              </div>
              <p className="text-xs leading-relaxed text-[#141414]/88">{active.howToSpot}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#00A8E8]/20 border-2 border-[#141414]">
              <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold mb-1">
                <Film className="w-3.5 h-3.5" />
                <span>影史教科书案例</span>
              </div>
              <p className="text-xs leading-relaxed text-[#141414]/88">{active.classicCase}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <FilmTrackCard trackId={active.trackId} />
        </div>
      </div>
    </div>
  );
}

/* ==================== #f-composers: 5 GENERATIONS OF FILM SCORE MASTERS ==================== */
export function FilmComposersAtlas() {
  const [activeGenId, setActiveGenId] = useState<string>(COMPOSER_GENERATIONS[0].id);
  const gen =
    COMPOSER_GENERATIONS.find((g) => g.id === activeGenId) ?? COMPOSER_GENERATIONS[0];

  return (
    <div className="space-y-6">
      {/* 5-Generation Timeline Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {COMPOSER_GENERATIONS.map((item) => {
          const selected = item.id === gen.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveGenId(item.id)}
              className={`tactile-btn touch-manipulation text-left p-3.5 rounded-2xl border-2 transition-all ${
                selected
                  ? 'border-[#FFB703] shadow-[4px_4px_0_#FFB703]'
                  : 'bg-[#1F1F1F] text-[#F8F5EE] border-[#F8F5EE]/20 hover:border-[#F8F5EE]/60'
              }`}
              style={
                selected
                  ? { backgroundColor: item.accentColor, color: item.textColor }
                  : undefined
              }
            >
              <div className="font-mono-tech text-[10px] font-extrabold opacity-80">
                {item.genCode} · {item.era}
              </div>
              <div className="font-editorial font-black text-base mt-1 leading-snug">
                {item.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Generation Detail Card */}
      <div className="bg-[#F8F5EE] text-[#141414] rounded-[2.25rem] p-5 sm:p-8 border-2 border-[#141414] shadow-[8px_8px_0_#FFB703]">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b-2 border-dashed border-[#141414]/20">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span
                className="px-3 py-0.5 rounded-full text-xs font-mono-tech font-extrabold border border-[#141414]"
                style={{ backgroundColor: gen.accentColor, color: gen.textColor }}
              >
                {gen.genCode} · {gen.era}
              </span>
              {gen.genres.map((g) => (
                <span
                  key={g}
                  className="px-2.5 py-0.5 rounded-full bg-[#141414]/8 text-[11px] font-bold"
                >
                  {g}
                </span>
              ))}
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl">{gen.title}</h3>
            <p className="text-sm sm:text-base font-bold text-[#141414]/70 mt-1">{gen.subtitle}</p>
          </div>

          <div className="bg-[#141414] text-[#F8F5EE] rounded-2xl p-3.5 max-w-xs w-full">
            <div className="font-mono-tech text-[10px] text-[#FFB703] font-extrabold uppercase mb-1.5">
              标志性声音武器
            </div>
            <div className="flex flex-wrap gap-1.5">
              {gen.keyInstruments.map((inst) => (
                <span
                  key={inst}
                  className="px-2 py-0.5 rounded-full bg-white/10 text-[11px] font-bold"
                >
                  {inst}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="text-sm sm:text-[15px] leading-relaxed text-[#141414]/90 my-5">
          {gen.signatureSound}
        </p>

        {/* Masters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {gen.masters.map((m) => (
            <div
              key={m.name}
              className="p-4 rounded-2xl bg-white border-2 border-[#141414] shadow-[4px_4px_0_#141414]"
            >
              <div className="font-editorial font-black text-lg sm:text-xl">{m.name}</div>
              <div className="font-mono-tech text-[11px] font-bold text-[#E63946] mt-0.5 mb-2">
                代表作：{m.films}
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#141414]/85">
                {m.trademark}
              </p>
            </div>
          ))}
        </div>

        {/* Representative Real OST Tracks */}
        <div>
          <div className="flex items-center gap-2 font-mono-tech text-xs font-extrabold uppercase text-[#141414]/70 mb-3">
            <Sparkles className="w-4 h-4 text-[#E63946]" />
            <span>本代代表原声带直听（点击立即播放）</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gen.featuredTrackIds.map((id) => (
              <FilmTrackCard key={id} trackId={id} compact />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== #f-tracks: FILTERABLE 12-TRACK OFFICIAL OST WALL ==================== */
const GENRE_FILTERS: { id: 'all' | FilmTrack['genre']; label: string }[] = [
  { id: 'all', label: '全部 12 首' },
  { id: 'sci-fi', label: '科幻史诗' },
  { id: 'drama', label: '历史剧情' },
  { id: 'noir-nostalgia', label: '黑帮与怀旧' },
  { id: 'fantasy', label: '奇幻动画' },
  { id: 'eastern', label: '东方美学' },
];

export function FilmTracksWall() {
  const [filter, setFilter] = useState<'all' | FilmTrack['genre']>('all');

  const filtered =
    filter === 'all' ? FILM_TRACK_LIST : FILM_TRACK_LIST.filter((t) => t.genre === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {GENRE_FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`tactile-btn touch-manipulation px-4 py-2 rounded-full border-2 border-[#141414] font-extrabold text-xs sm:text-sm transition-colors ${
                active
                  ? 'bg-[#141414] text-[#FFB703] shadow-[3px_3px_0_#E63946]'
                  : 'bg-[#F8F5EE] text-[#141414] hover:bg-[#FFB703]'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((track) => (
          <FilmTrackCard key={track.id} trackId={track.id} />
        ))}
      </div>
    </div>
  );
}
