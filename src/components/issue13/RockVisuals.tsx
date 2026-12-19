import React, { useMemo, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Volume2,
  Sliders,
  Disc3,
  Zap,
  Radio,
} from 'lucide-react';
import {
  ROCK_TRACKS,
  ROCK_TRACK_ORDER,
  ROCK_ERAS,
  PEDAL_PRESETS,
  type RockTrack,
  type RockEraId,
} from './rockData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

/* ==================== SHARED: REAL ROCK RECORDING CARD ==================== */
export function RockTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: RockTrack | undefined = ROCK_TRACKS[trackId];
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
      className={`bg-[#F7F4EC] text-[#18181B] rounded-[1.6rem] border-2 border-[#18181B] shadow-[6px_6px_0_#18181B] flex flex-col justify-between transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#F59F00]' : ''}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#18181B]"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {track.eraLabel}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#18181B]/65">
                {track.year} · {track.album}
              </span>
            </div>
            <h4 className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.title}
            </h4>
            <p className="font-mono-tech text-[11px] text-[#18181B]/65 truncate">
              {track.chineseTitle} · {track.gearTag}
            </p>
          </div>
          <img
            src={track.artworkUrl}
            alt={`${track.artist} ${track.title}`}
            loading="lazy"
            decoding="async"
            width={96}
            height={96}
            className={`w-12 h-12 rounded-xl border-2 border-[#18181B] object-cover shrink-0 shadow-[2px_2px_0_#18181B] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
          />
        </div>

        <p className="text-xs font-extrabold text-[#C92A2A] mb-2">{track.artist}</p>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#18181B]/8 text-[11px] font-mono-tech font-bold text-[#18181B] mb-2.5 max-w-full">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{track.cueTime}</span>
        </div>

        <p className="text-xs sm:text-[13px] leading-relaxed text-[#18181B]/85 mb-4">
          {track.listeningNote}
        </p>
      </div>

      <div className="space-y-2 pt-3 border-t border-dashed border-[#18181B]/25">
        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: track.id,
              title: track.title,
              artist: track.artist,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.eraLabel,
            })
          }
          className={`tactile-btn w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm border-2 border-[#18181B] touch-manipulation ${
            isPlaying
              ? 'bg-[#C92A2A] text-[#F7F4EC]'
              : 'bg-[#18181B] text-[#F59F00] hover:bg-[#27272A]'
          }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              连接母带试听中…
            </>
          ) : isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              停止播放 · {Math.floor(playback.currentTime)}s / {Math.floor(playback.duration)}s
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              直连播放 30s 官方原声
            </>
          )}
        </button>

        {isPlaying && (
          <div className="w-full h-1.5 rounded-full bg-[#18181B]/15 overflow-hidden">
            <div
              className="h-full bg-[#C92A2A] transition-all duration-150"
              style={{ width: `${playback.progress}%` }}
            />
          </div>
        )}

        {isError && playback.errorMsg && (
          <p className="text-[11px] font-bold text-[#C92A2A] leading-snug">
            {playback.errorMsg}
          </p>
        )}

        <div className="flex items-center gap-2 text-[11px] font-mono-tech font-bold">
          <a
            href={biliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-white border border-[#18181B]/30 hover:border-[#18181B] text-[#18181B]"
          >
            B站现场 <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-white border border-[#18181B]/30 hover:border-[#18181B] text-[#18181B]"
          >
            YouTube <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== 1. COVER SAMPLER (client:load, compact) ==================== */
export function RockCoverSampler() {
  const playback = useStore(realTrackState);
  const featuredIds = [
    'chuck-berry-johnny',
    'jimi-hendrix-purple-haze',
    'nirvana-teen-spirit',
  ];

  return (
    <div className="mt-6 bg-[#18181B] text-[#F7F4EC] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#18181B] shadow-[7px_7px_0_#C92A2A]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold text-[#F59F00] tracking-wider uppercase">
          <Volume2 className="w-3.5 h-3.5" /> SOUNDCHECK · 封面三键直听
        </span>
        <span className="font-mono-tech text-[10px] text-[#F7F4EC]/70">
          30s 官方录音室原声
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {featuredIds.map((id) => {
          const t = ROCK_TRACKS[id];
          const isCurrent = playback.activeTrackId === t.id;
          const isPlaying = isCurrent && playback.status === 'playing';
          const isLoading = isCurrent && playback.status === 'loading';

          return (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                toggleRealTrack({
                  id: t.id,
                  title: t.title,
                  artist: t.artist,
                  previewUrl: t.previewUrl,
                  color: t.color,
                  genreLabel: t.eraLabel,
                })
              }
              className={`tactile-btn text-left p-2.5 rounded-xl border-2 transition-all flex items-center gap-2.5 touch-manipulation ${
                isPlaying
                  ? 'bg-[#C92A2A] text-[#F7F4EC] border-[#F59F00]'
                  : 'bg-[#F7F4EC] text-[#18181B] border-[#F7F4EC] hover:border-[#F59F00]'
              }`}
            >
              <img
                src={t.artworkUrl}
                alt={t.title}
                loading="lazy"
                decoding="async"
                width={96}
                height={96}
                className="w-10 h-10 rounded-lg border border-[#18181B] object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="font-editorial font-black text-xs sm:text-sm truncate">
                  {t.title}
                </div>
                <div
                  className={`font-mono-tech text-[10px] truncate ${
                    isPlaying ? 'text-[#F59F00]' : 'text-[#18181B]/65'
                  }`}
                >
                  {t.artist} · {t.year}
                </div>
              </div>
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

/* ==================== 2. 50-YEAR ERAS EXPLORER (#r-eras) ==================== */
export function RockErasTimeline() {
  const [activeId, setActiveId] = useState<RockEraId>('dawn');
  const current = ROCK_ERAS.find((e) => e.id === activeId) ?? ROCK_ERAS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {ROCK_ERAS.map((era, idx) => {
          const selected = era.id === activeId;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => setActiveId(era.id)}
              className={`tactile-btn px-3.5 py-2 rounded-2xl border-2 border-[#18181B] font-mono-tech text-xs font-extrabold transition-all touch-manipulation ${
                selected
                  ? 'bg-[#18181B] text-[#F59F00] shadow-[4px_4px_0_#C92A2A]'
                  : 'bg-[#F7F4EC] text-[#18181B] hover:bg-[#F59F00]/25'
              }`}
            >
              0{idx + 1} · {era.years.split(' ')[0]}s {era.name.slice(0, 4)}
            </button>
          );
        })}
      </div>

      <div className="bg-[#F7F4EC] text-[#18181B] rounded-[2rem] p-5 sm:p-7 border-2 border-[#18181B] shadow-[8px_8px_0_#18181B]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b-2 border-dashed border-[#18181B]/25">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span
                className="px-3 py-0.5 rounded-full font-mono-tech text-[11px] font-extrabold border border-[#18181B]"
                style={{ backgroundColor: current.accent, color: current.textColor }}
              >
                {current.years}
              </span>
              <span className="font-mono-tech text-xs font-bold text-[#18181B]/60">
                {current.enName}
              </span>
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl">
              {current.name}
            </h3>
          </div>
          <div className="flex flex-col gap-1.5 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#18181B] text-[#F59F00] font-mono-tech font-bold">
              <Zap className="w-3.5 h-3.5 shrink-0" />
              {current.toneSignature}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-[#18181B]/30 font-bold text-[#18181B]/80">
              <Radio className="w-3.5 h-3.5 shrink-0 text-[#C92A2A]" />
              {current.youthScene}
            </span>
          </div>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#18181B]/90 mb-6">
          {current.story}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {current.trackIds.map((tid) => (
            <RockTrackCard key={tid} trackId={tid} compact />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== 3. GUITAR PEDAL BENCH (#r-gear) ==================== */
function buildWaveformPath(
  gain: number,
  tone: number,
  phaseShift: number,
  ampScale: number
): string {
  const width = 560;
  const midY = 95;
  const maxAmp = 62 * ampScale;
  const drive = 1 + (gain / 100) * 14;
  const harmonicWeight = (tone / 100) * 0.28;
  const pts: string[] = [];

  for (let i = 0; i <= 140; i++) {
    const x = (i / 140) * width;
    const t = (i / 140) * Math.PI * 6 + phaseShift;
    const base =
      Math.sin(t) +
      harmonicWeight * Math.sin(t * 3) +
      harmonicWeight * 0.45 * Math.sin(t * 5);
    // Soft-to-hard clipping via tanh saturation
    const clipped = Math.tanh(base * drive) / Math.tanh(drive);
    const y = midY - clipped * maxAmp;
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function GuitarPedalBench() {
  const playback = useStore(realTrackState);
  const [gain, setGain] = useState(58);
  const [tone, setTone] = useState(56);
  const [reverb, setReverb] = useState(34);
  const [activePresetId, setActivePresetId] = useState<string>('overdrive');

  const mainPath = useMemo(() => buildWaveformPath(gain, tone, 0, 1), [gain, tone]);
  const echo1Path = useMemo(
    () => buildWaveformPath(gain, tone, -0.55, 0.72),
    [gain, tone]
  );
  const echo2Path = useMemo(
    () => buildWaveformPath(gain, tone, -1.15, 0.46),
    [gain, tone]
  );

  const stageLabel =
    gain < 30
      ? 'CLEAN SINE · 清音圆润波峰'
      : gain < 72
        ? 'OVERDRIVE · 电子管柔和削顶'
        : 'HIGH-GAIN SQUARE · 重失真硬削方波';

  const activePreset =
    PEDAL_PRESETS.find((p) => p.id === activePresetId) ?? PEDAL_PRESETS[1];

  const handlePresetClick = (preset: (typeof PEDAL_PRESETS)[number]) => {
    setActivePresetId(preset.id);
    setGain(preset.gain);
    setTone(preset.tone);
    setReverb(preset.reverb);
    const track = ROCK_TRACKS[preset.trackId];
    if (track) {
      toggleRealTrack({
        id: track.id,
        title: track.title,
        artist: track.artist,
        previewUrl: track.previewUrl,
        color: track.color,
        genreLabel: preset.label,
      });
    }
  };

  return (
    <div className="bg-[#18181B] text-[#F7F4EC] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#18181B] shadow-[10px_10px_0_#C92A2A]">
      {/* Stompbox Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-dashed border-[#F7F4EC]/25">
        <div className="flex items-center gap-2.5">
          <span className="w-3.5 h-3.5 rounded-full bg-[#C92A2A] ring-4 ring-[#C92A2A]/35 animate-pulse" />
          <span className="font-mono-tech text-xs sm:text-sm font-extrabold tracking-widest text-[#F59F00]">
            SONORA STOMPBOX · MODEL 13-OD
          </span>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#F7F4EC]/10 border border-[#F7F4EC]/20 font-mono-tech text-[11px] font-bold text-[#F7F4EC]">
          {stageLabel}
        </span>
      </div>

      {/* Live Oscilloscope SVG */}
      <div className="relative bg-[#0E0E11] rounded-2xl border-2 border-[#F7F4EC]/20 p-3 sm:p-4 mb-6 overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#F7F4EC]/55 mb-2">
          <span>INPUT CLIPPING MONITOR</span>
          <span>
            GAIN {gain}% · TONE {tone}% · REVERB {reverb}%
          </span>
        </div>
        <svg
          viewBox="0 0 560 190"
          className="w-full h-40 sm:h-48 block"
          role="img"
          aria-label="电吉他失真与混响实时波形示波器"
        >
          {/* Oscilloscope Grid */}
          <line x1="0" y1="95" x2="560" y2="95" stroke="#F7F4EC" strokeOpacity="0.14" strokeDasharray="4 4" />
          <line x1="0" y1="33" x2="560" y2="33" stroke="#C92A2A" strokeOpacity="0.35" strokeDasharray="3 5" />
          <line x1="0" y1="157" x2="560" y2="157" stroke="#C92A2A" strokeOpacity="0.35" strokeDasharray="3 5" />
          <text x="8" y="26" fill="#C92A2A" fontSize="10" fontFamily="monospace" opacity="0.85">
            +CLIP THRESHOLD
          </text>
          <text x="8" y="176" fill="#C92A2A" fontSize="10" fontFamily="monospace" opacity="0.85">
            -CLIP THRESHOLD
          </text>

          {/* Reverb Echo Ghosts */}
          {reverb > 8 && (
            <>
              <path
                d={echo2Path}
                fill="none"
                stroke="#F59F00"
                strokeWidth="2"
                strokeOpacity={(reverb / 100) * 0.28}
              />
              <path
                d={echo1Path}
                fill="none"
                stroke="#F59F00"
                strokeWidth="2.5"
                strokeOpacity={(reverb / 100) * 0.5}
              />
            </>
          )}

          {/* Main Signal Waveform */}
          <path
            d={mainPath}
            fill="none"
            stroke={gain > 72 ? '#C92A2A' : '#F59F00'}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* 3 Tactile Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-[#27272A] rounded-2xl p-4 border border-[#F7F4EC]/15">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="pedal-gain"
              className="font-mono-tech text-xs font-extrabold text-[#F59F00] flex items-center gap-1.5"
            >
              <Sliders className="w-3.5 h-3.5" /> GAIN · 过载削波
            </label>
            <span className="font-mono-tech text-xs font-black">{gain}</span>
          </div>
          <input
            id="pedal-gain"
            type="range"
            min={0}
            max={100}
            value={gain}
            onChange={(e) => {
              setGain(Number(e.target.value));
              setActivePresetId('custom');
            }}
            className="w-full accent-[#C92A2A] cursor-pointer touch-manipulation"
          />
          <p className="text-[11px] text-[#F7F4EC]/70 mt-2 leading-snug">
            往右拧高输入电平，圆滑正弦波顶会被电子管削平，逐渐变成嘶吼方波。
          </p>
        </div>

        <div className="bg-[#27272A] rounded-2xl p-4 border border-[#F7F4EC]/15">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="pedal-tone"
              className="font-mono-tech text-xs font-extrabold text-[#F59F00] flex items-center gap-1.5"
            >
              <Sliders className="w-3.5 h-3.5" /> TONE · 高频明暗
            </label>
            <span className="font-mono-tech text-xs font-black">{tone}</span>
          </div>
          <input
            id="pedal-tone"
            type="range"
            min={0}
            max={100}
            value={tone}
            onChange={(e) => {
              setTone(Number(e.target.value));
              setActivePresetId('custom');
            }}
            className="w-full accent-[#F59F00] cursor-pointer touch-manipulation"
          />
          <p className="text-[11px] text-[#F7F4EC]/70 mt-2 leading-snug">
            调低偏暖厚闷沉，调高则叠加更多高频泛音毛刺，让拨弦刮擦感刺破鼓点。
          </p>
        </div>

        <div className="bg-[#27272A] rounded-2xl p-4 border border-[#F7F4EC]/15">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="pedal-reverb"
              className="font-mono-tech text-xs font-extrabold text-[#F59F00] flex items-center gap-1.5"
            >
              <Sliders className="w-3.5 h-3.5" /> REVERB · 场馆空间
            </label>
            <span className="font-mono-tech text-xs font-black">{reverb}</span>
          </div>
          <input
            id="pedal-reverb"
            type="range"
            min={0}
            max={100}
            value={reverb}
            onChange={(e) => {
              setReverb(Number(e.target.value));
              setActivePresetId('custom');
            }}
            className="w-full accent-[#F59F00] cursor-pointer touch-manipulation"
          />
          <p className="text-[11px] text-[#F7F4EC]/70 mt-2 leading-snug">
            推高混响会在主波形后拖出层层回声残影，仿佛从排练室踏进教堂大堂。
          </p>
        </div>
      </div>

      {/* 3 Direct Real-Recording Comparison Footswitches */}
      <div className="pt-5 border-t border-dashed border-[#F7F4EC]/25">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono-tech text-xs font-extrabold text-[#F59F00] uppercase">
            FOOTSWITCH A/B/C · 三档真实录音直听对比
          </span>
          <span className="text-[11px] text-[#F7F4EC]/65">
            点击脚钉同步切换波形参数并播放官方原声
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PEDAL_PRESETS.map((preset) => {
            const track = ROCK_TRACKS[preset.trackId];
            const isCurrent = track && playback.activeTrackId === track.id;
            const isPlaying = isCurrent && playback.status === 'playing';
            const isLoading = isCurrent && playback.status === 'loading';
            const isSelected = activePresetId === preset.id;

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`tactile-btn text-left p-4 rounded-2xl border-2 transition-all touch-manipulation ${
                  isPlaying
                    ? 'bg-[#C92A2A] text-[#F7F4EC] border-[#F59F00] shadow-[4px_4px_0_#F59F00]'
                    : isSelected
                      ? 'bg-[#F7F4EC] text-[#18181B] border-[#F59F00] shadow-[4px_4px_0_#F59F00]'
                      : 'bg-[#F7F4EC]/95 text-[#18181B] border-[#18181B] hover:border-[#F59F00]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono-tech text-[10px] font-extrabold uppercase opacity-80">
                    {preset.enLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-extrabold">
                    {isLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : isPlaying ? (
                      <>
                        <Square className="w-3 h-3 fill-current" /> 停止
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" /> 试听
                      </>
                    )}
                  </span>
                </div>
                <div className="font-editorial font-black text-lg leading-tight">
                  {preset.label}
                </div>
                <div className="font-mono-tech text-[11px] opacity-80 mt-0.5 truncate">
                  {preset.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-xs sm:text-sm text-[#F7F4EC]/85 bg-[#27272A] rounded-xl p-3.5 border border-[#F7F4EC]/15 leading-relaxed">
          <span className="font-mono-tech font-extrabold text-[#F59F00] mr-2">
            听感拆解 ·
          </span>
          {activePreset.earNote}
        </p>
      </div>
    </div>
  );
}

/* ==================== 4. 12-RECORD ARCHIVE RACK (#r-tracks) ==================== */
export function RockRecordRack() {
  const [filter, setFilter] = useState<'all' | RockEraId>('all');

  const visibleIds =
    filter === 'all'
      ? ROCK_TRACK_ORDER
      : ROCK_TRACK_ORDER.filter((id) => ROCK_TRACKS[id]?.eraId === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`tactile-btn px-3.5 py-1.5 rounded-full border-2 border-[#18181B] font-mono-tech text-xs font-extrabold touch-manipulation ${
            filter === 'all'
              ? 'bg-[#F59F00] text-[#18181B] shadow-[3px_3px_0_#18181B]'
              : 'bg-[#F7F4EC] text-[#18181B]'
          }`}
        >
          <Disc3 className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
          全部 12 首
        </button>
        {ROCK_ERAS.map((era) => (
          <button
            key={era.id}
            type="button"
            onClick={() => setFilter(era.id)}
            className={`tactile-btn px-3.5 py-1.5 rounded-full border-2 border-[#18181B] font-mono-tech text-xs font-extrabold touch-manipulation ${
              filter === era.id
                ? 'bg-[#C92A2A] text-[#F7F4EC] shadow-[3px_3px_0_#18181B]'
                : 'bg-[#F7F4EC] text-[#18181B]'
            }`}
          >
            {era.years.split(' ')[0]}s · {era.name.slice(0, 4)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleIds.map((id) => (
          <RockTrackCard key={id} trackId={id} />
        ))}
      </div>
    </div>
  );
}
