import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Sliders,
  Layers,
  GitBranch,
  Disc3,
  Cpu,
  Volume2,
} from 'lucide-react';
import {
  GAME_OST_TRACKS,
  GAME_TRACK_ORDER,
  ADAPTIVE_GAME_STATES,
  GAME_AUDIO_ERAS,
  type GameOstTrack,
  type GameMoodCategory,
  type AdaptiveGameState,
} from './gameAudioData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

function clamp(v: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function getStateForIntensity(intensity: number): AdaptiveGameState {
  return (
    ADAPTIVE_GAME_STATES.find(
      (s) => intensity >= s.range[0] && intensity <= s.range[1],
    ) ?? ADAPTIVE_GAME_STATES[0]
  );
}

/* ==================== SHARED: REAL GAME OST CARD ==================== */
export function GameOstTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: GameOstTrack | undefined = GAME_OST_TRACKS[trackId];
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
      className={`bg-[#FAF8F3] text-[#0E1117] rounded-[1.75rem] border-2 border-[#0E1117] shadow-[6px_6px_0_#0E1117] flex flex-col justify-between transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#9EF01A]' : ''}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#0E1117]"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {track.categoryLabel}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#0E1117]/60">
                {track.year}
              </span>
            </div>
            <h4 className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.title}
            </h4>
            <p className="font-mono-tech text-[11px] text-[#0E1117]/65 truncate">
              {track.chineseTitle} · {track.game}
            </p>
          </div>
          <img
            src={track.artworkUrl}
            alt={`${track.game} ${track.title}`}
            loading="lazy"
            decoding="async"
            width={96}
            height={96}
            className={`w-12 h-12 rounded-xl border-2 border-[#0E1117] object-cover shrink-0 shadow-[2px_2px_0_#0E1117] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
          />
        </div>

        <p className="text-xs font-bold text-[#0E1117]/75 mb-2 truncate">{track.composer}</p>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#0B3C78]/10 text-[11px] font-mono-tech font-bold text-[#0B3C78] mb-2.5 max-w-full">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{track.cueTime}</span>
        </div>

        <p className="text-xs sm:text-[13px] leading-relaxed text-[#0E1117]/85 mb-4">
          {track.listeningNote}
        </p>
      </div>

      <div className="space-y-2 pt-3 border-t border-dashed border-[#0E1117]/20">
        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: track.id,
              title: `${track.title} · ${track.game}`,
              artist: track.composer,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.categoryLabel,
            })
          }
          className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#0E1117] font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#0E1117]"
          style={
            isPlaying || isLoading
              ? { backgroundColor: '#0E1117', color: '#9EF01A' }
              : { backgroundColor: track.color, color: track.textColor }
          }
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>正在加载官方原声…</span>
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
              <span>试听官方 OST (30s)</span>
            </>
          )}
        </button>

        {isPlaying && (
          <div className="h-2 rounded-full bg-[#0E1117]/15 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{ width: `${playback.progress}%`, backgroundColor: '#FF2E88' }}
            />
          </div>
        )}

        {isError && playback.errorMsg && (
          <p className="text-[11px] font-bold text-[#FF2E88] leading-tight">{playback.errorMsg}</p>
        )}

        <div className="flex gap-1.5">
          <a
            href={biliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#0E1117]/30 text-[#0E1117] text-[11px] font-bold hover:bg-[#9EF01A]"
          >
            <span>B站完整版</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#0E1117]/30 text-[#0E1117] text-[11px] font-bold hover:bg-[#9EF01A]"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== COVER: 4-TRACK COMPACT OST SAMPLER (client:load) ==================== */
export function GameCoverSampler() {
  const playback = useStore(realTrackState);
  const picks = [
    { id: 'hollow-dirtmouth', label: '① 空洞骑士 · 营地钢琴', bg: '#9EF01A', text: '#0E1117' },
    { id: 'nier-city', label: '② 尼尔 · 动态废墟', bg: '#0B3C78', text: '#9EF01A' },
    { id: 'gow-main', label: '③ 战神 · 北欧合唱', bg: '#FF2E88', text: '#FFFFFF' },
    { id: 'undertale-megalovania', label: '④ 传说之下 · 芯片风暴', bg: '#0E1117', text: '#9EF01A' },
  ];

  return (
    <div className="mt-6 bg-[#0E1117] text-[#FAF8F3] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#0E1117] shadow-[7px_7px_0_#9EF01A]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-extrabold tracking-wider text-[#9EF01A]">
          <Volume2 className="w-4 h-4 shrink-0" />
          <span>INSERT CARTRIDGE · 四段官方原声即刻试听</span>
        </div>
        <span className="font-mono-tech text-[10px] text-[#FAF8F3]/60">30S REAL OST</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {picks.map((p) => {
          const track = GAME_OST_TRACKS[p.id];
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
                  title: `${track.title} · ${track.game}`,
                  artist: track.composer,
                  previewUrl: track.previewUrl,
                  color: track.color,
                  genreLabel: track.categoryLabel,
                })
              }
              className="tactile-btn touch-manipulation flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border-2 border-[#FAF8F3]/25 font-extrabold text-xs sm:text-sm text-left transition-transform"
              style={
                isPlaying || isLoading
                  ? { backgroundColor: '#FAF8F3', color: '#0E1117' }
                  : { backgroundColor: p.bg, color: p.text }
              }
            >
              <span className="truncate">{p.label}</span>
              <span className="shrink-0">
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isPlaying ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== PART 2: ADAPTIVE AUDIO STATE MACHINE TOY ==================== */
export function AdaptiveAudioStateToy() {
  const [intensity, setIntensity] = useState<number>(44);
  const playback = useStore(realTrackState);

  const activeState = getStateForIntensity(intensity);
  const pairedTrack = GAME_OST_TRACKS[activeState.trackId];

  // Vertical Layering stem volumes (0-100%) driven live by combat intensity
  const stems = [
    {
      id: 'piano',
      name: '环境钢琴',
      role: '营地底色 · 烈度拉高时主动让出中频',
      level: clamp(92 - Math.max(0, intensity - 45) * 1.25, 18, 95),
      color: '#9EF01A',
    },
    {
      id: 'pulse',
      name: '低音脉动',
      role: '潜行警戒 · 25% 以上开始贴紧心跳',
      level: clamp((intensity - 12) * 1.35, 0, 92),
      color: '#38BDF8',
    },
    {
      id: 'strings',
      name: '弦乐急奏',
      role: '敌群遭遇 · 50% 以上拉响八分音符急奏',
      level: clamp((intensity - 42) * 1.9, 0, 98),
      color: '#FF2E88',
    },
    {
      id: 'brass',
      name: '铜管战鼓',
      role: 'Boss 决战 · 75% 以上全频段轰鸣压顶',
      level: clamp((intensity - 68) * 3.1, 0, 100),
      color: '#FACC15',
    },
  ];

  const isCurrent = pairedTrack && playback.activeTrackId === pairedTrack.id;
  const isPlaying = Boolean(isCurrent && playback.status === 'playing');
  const isLoading = Boolean(isCurrent && playback.status === 'loading');

  return (
    <div className="bg-[#0E1117] text-[#FAF8F3] rounded-[2.2rem] p-5 sm:p-7 border-2 border-[#0E1117] shadow-[10px_10px_0_#9EF01A] space-y-6">
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9EF01A] text-[#0E1117] font-mono-tech text-xs font-extrabold">
            <Sliders className="w-3.5 h-3.5" />
            <span>WWISE / FMOD LIVE SIM</span>
          </span>
          <span className="font-mono-tech text-xs text-white/70">
            RTPC · COMBAT_INTENSITY = {intensity}%
          </span>
        </div>
        <span
          className="px-3 py-1 rounded-full font-mono-tech text-xs font-extrabold border border-white/25"
          style={{ backgroundColor: activeState.accent, color: activeState.textColor }}
        >
          {activeState.code} · {activeState.label}
        </span>
      </div>

      {/* 4 Clickable Game States */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {ADAPTIVE_GAME_STATES.map((st, idx) => {
          const isSelected = st.id === activeState.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setIntensity(st.defaultIntensity)}
              className={`tactile-btn touch-manipulation text-left p-3.5 rounded-2xl border-2 transition-all ${
                isSelected
                  ? 'border-[#9EF01A] bg-[#0B3C78] text-white shadow-[4px_4px_0_#9EF01A]'
                  : 'border-white/20 bg-white/5 text-white/80 hover:border-white/50'
              }`}
            >
              <div className="flex items-center justify-between gap-1 font-mono-tech text-[10px] opacity-80">
                <span>{st.code}</span>
                <span>0{idx + 1}</span>
              </div>
              <div className="font-editorial font-black text-base sm:text-lg mt-1">{st.label}</div>
              <div className="font-mono-tech text-[10px] text-[#9EF01A] mt-0.5">{st.english}</div>
            </button>
          );
        })}
      </div>

      {/* Intensity Slider */}
      <div className="bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/15 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="combat-intensity-slider"
            className="font-mono-tech text-xs sm:text-sm font-extrabold text-[#9EF01A]"
          >
            战斗烈度滑块 · DRAG INTENSITY ({intensity}%)
          </label>
          <span className="font-mono-tech text-[11px] text-white/65">
            拖动实时观察四轨淡入淡出与小节换轨点
          </span>
        </div>

        <input
          id="combat-intensity-slider"
          type="range"
          min={0}
          max={100}
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          className="w-full h-3 rounded-full accent-[#9EF01A] cursor-pointer touch-manipulation"
        />

        <div className="grid grid-cols-4 font-mono-tech text-[10px] text-white/55">
          <span>0% 营地</span>
          <span className="text-center">35% 潜行</span>
          <span className="text-center">70% 警报</span>
          <span className="text-right">100% Boss</span>
        </div>
      </div>

      {/* Vertical Layering + Horizontal Resequencing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Vertical Layering Stems */}
        <div className="lg:col-span-7 bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/15 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-extrabold text-[#9EF01A]">
              <Layers className="w-4 h-4" />
              <span>VERTICAL LAYERING · 垂直分层实时混音台</span>
            </div>
            <span className="font-mono-tech text-[10px] text-white/55">4 SYNCED STEMS</span>
          </div>

          <div className="space-y-3.5">
            {stems.map((stem) => {
              const active = stem.level >= 20;
              return (
                <div key={stem.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{
                          backgroundColor: active ? stem.color : 'rgba(255,255,255,0.2)',
                        }}
                      />
                      <span className="font-extrabold text-white">{stem.name}</span>
                      <span className="hidden sm:inline text-[11px] text-white/55 truncate">
                        {stem.role}
                      </span>
                    </div>
                    <span className="font-mono-tech font-extrabold text-xs text-[#9EF01A] shrink-0">
                      {stem.level}%
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-white/10 overflow-hidden border border-white/10">
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{
                        width: `${stem.level}%`,
                        backgroundColor: stem.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Horizontal Resequencing + Live Real OST Example */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/15 space-y-3">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-extrabold text-[#FF2E88]">
              <GitBranch className="w-4 h-4" />
              <span>HORIZONTAL RESEQUENCING · 水平重排换轨点</span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {[1, 2, 3, 4].map((bar) => {
                const isExitCue = bar === activeState.exitCueBar;
                return (
                  <div
                    key={bar}
                    className={`rounded-xl p-2 text-center border font-mono-tech ${
                      isExitCue
                        ? 'bg-[#FF2E88] text-white border-[#FAF8F3] font-extrabold'
                        : 'bg-white/5 text-white/65 border-white/15'
                    }`}
                  >
                    <div className="text-[10px]">BAR 0{bar}</div>
                    <div className="text-[10px] mt-0.5">{isExitCue ? '切轨点' : '循环中'}</div>
                  </div>
                );
              })}
            </div>

            <p className="text-xs leading-relaxed text-white/85">{activeState.sceneDesc}</p>
            <p className="text-[11px] leading-relaxed text-[#9EF01A]/90 font-mono-tech">
              {activeState.engineRule}
            </p>
          </div>

          {pairedTrack && (
            <div className="bg-[#FAF8F3] text-[#0E1117] rounded-2xl p-4 border-2 border-[#9EF01A] space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={pairedTrack.artworkUrl}
                  alt={pairedTrack.title}
                  loading="lazy"
                  decoding="async"
                  width={96}
                  height={96}
                  className="w-12 h-12 rounded-xl border-2 border-[#0E1117] object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] font-extrabold text-[#0B3C78]">
                    当前状态代表原声 · {activeState.label}
                  </div>
                  <div className="font-editorial font-black text-base leading-tight truncate">
                    {pairedTrack.title}
                  </div>
                  <div className="font-mono-tech text-[11px] text-[#0E1117]/65 truncate">
                    {pairedTrack.game} · {pairedTrack.composer}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  toggleRealTrack({
                    id: pairedTrack.id,
                    title: `${pairedTrack.title} · ${pairedTrack.game}`,
                    artist: pairedTrack.composer,
                    previewUrl: pairedTrack.previewUrl,
                    color: pairedTrack.color,
                    genreLabel: activeState.label,
                  })
                }
                className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full border-2 border-[#0E1117] font-extrabold text-xs shadow-[3px_3px_0_#0E1117]"
                style={
                  isPlaying || isLoading
                    ? { backgroundColor: '#0E1117', color: '#9EF01A' }
                    : { backgroundColor: '#9EF01A', color: '#0E1117' }
                }
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>载入状态原声…</span>
                  </>
                ) : isPlaying ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    <span>停止试听 · {Math.floor(playback.currentTime)}s</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>播放「{activeState.label}」真实 OST (30s)</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== PART 3: 4 ERAS OF GAME AUDIO ==================== */
export function GameAudioErasTimeline() {
  const [selectedEraId, setSelectedEraId] = useState<string>(GAME_AUDIO_ERAS[0].id);
  const currentEra =
    GAME_AUDIO_ERAS.find((e) => e.id === selectedEraId) ?? GAME_AUDIO_ERAS[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {GAME_AUDIO_ERAS.map((era) => {
          const active = era.id === currentEra.id;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => setSelectedEraId(era.id)}
              className={`tactile-btn touch-manipulation text-left p-4 rounded-2xl border-2 border-[#0E1117] transition-all ${
                active
                  ? 'shadow-[5px_5px_0_#0E1117] -translate-y-0.5'
                  : 'bg-[#FAF8F3] text-[#0E1117] opacity-85 hover:opacity-100'
              }`}
              style={
                active
                  ? { backgroundColor: era.accent, color: era.textColor }
                  : undefined
              }
            >
              <div className="font-mono-tech text-[10px] font-extrabold opacity-80">
                {era.years}
              </div>
              <div className="font-editorial font-black text-base sm:text-lg mt-1 leading-snug">
                {era.eraTag}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-[#FAF8F3] text-[#0E1117] rounded-[2rem] p-5 sm:p-7 border-2 border-[#0E1117] shadow-[7px_7px_0_#0E1117] flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-3 py-1 rounded-full font-mono-tech text-xs font-extrabold border border-[#0E1117]"
                style={{ backgroundColor: currentEra.accent, color: currentEra.textColor }}
              >
                {currentEra.years}
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tech text-xs font-bold text-[#0B3C78]">
                <Cpu className="w-3.5 h-3.5" />
                <span>{currentEra.hardware}</span>
              </span>
            </div>

            <h3 className="font-editorial font-black text-2xl sm:text-3xl leading-tight">
              {currentEra.title}
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-[#0E1117]/85">
              {currentEra.summary}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0B3C78] text-[#FAF8F3] border-2 border-[#0E1117]">
            <div className="font-mono-tech text-[10px] font-extrabold text-[#9EF01A] mb-1">
              KEY SHIFT · 声音转折点
            </div>
            <p className="text-xs sm:text-sm leading-relaxed font-bold">
              {currentEra.breakthrough}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <GameOstTrackCard trackId={currentEra.trackId} />
        </div>
      </div>
    </div>
  );
}

/* ==================== PART 4: 12 OFFICIAL GAME OST RECORD WALL ==================== */
export function GameOstRecordWall() {
  const [filter, setFilter] = useState<'all' | GameMoodCategory>('all');

  const tabs: { id: 'all' | GameMoodCategory; label: string }[] = [
    { id: 'all', label: '全部 12 首官方原声' },
    { id: 'camp', label: '营地与探索' },
    { id: 'story', label: '叙事与抒情' },
    { id: 'boss', label: '战斗与 Boss' },
    { id: 'indie', label: '独立神作' },
  ];

  const visibleIds = GAME_TRACK_ORDER.filter((id) => {
    if (filter === 'all') return true;
    return GAME_OST_TRACKS[id]?.category === filter;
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
                className={`tactile-btn touch-manipulation px-3.5 py-2 rounded-full border-2 border-[#0E1117] font-mono-tech text-xs font-extrabold transition-all ${
                  active
                    ? 'bg-[#9EF01A] text-[#0E1117] shadow-[3px_3px_0_#0E1117]'
                    : 'bg-[#FAF8F3] text-[#0E1117] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#9EF01A] font-bold">
          <Disc3 className="w-4 h-4" />
          <span>SHOWING {visibleIds.length} / 12 OFFICIAL OSTS</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleIds.map((id) => (
          <GameOstTrackCard key={id} trackId={id} />
        ))}
      </div>
    </div>
  );
}
