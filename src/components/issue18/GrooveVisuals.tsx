import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Volume2,
  VolumeX,
  Disc3,
  Radio,
  ArrowLeftRight,
} from 'lucide-react';
import {
  GROOVE_TRACKS,
  GROOVE_TRACK_ORDER,
  REGION_FILTERS,
  RHYTHM_PATTERNS,
  type GrooveRegionId,
  type GrooveTrack,
  type RhythmPatternId,
} from './grooveData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';
import {
  activateSource,
  audioState,
  ensureAudioUnlocked,
  markSourceStopped,
  registerStopHandler,
} from '../../lib/audioEngine';

const CLICK_SOURCE_ID = 'issue18-polyrhythm-click';

function triggerWoodblockPulse(ctx: AudioContext, freq: number, vol: number) {
  const now = ctx.currentTime + 0.005;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.045);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(vol, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.075);
}

/* ==================== SHARED: REAL GROOVE RECORDING CARD ==================== */
export function GrooveTrackCard({ trackId }: { trackId: string }) {
  const track: GrooveTrack | undefined = GROOVE_TRACKS[trackId];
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
      className={`bg-[#FAF3E3] text-[#1B1714] rounded-[1.6rem] border-2 border-[#1B1714] shadow-[6px_6px_0_#1B1714] p-5 flex flex-col justify-between transition-all ${
        isPlaying ? 'ring-4 ring-[#F77F00]' : ''
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#1B1714]"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {track.regionLabel}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#1B1714]/65">
                {track.year} · {track.bpm} BPM
              </span>
            </div>
            <h4 className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.title}
            </h4>
            <p className="font-mono-tech text-[11px] text-[#1B1714]/65 truncate">
              {track.chineseTitle} · {track.rhythmTag}
            </p>
          </div>
          <img
            src={track.artworkUrl}
            alt={`${track.artist} ${track.title}`}
            loading="lazy"
            decoding="async"
            width={96}
            height={96}
            className={`w-12 h-12 rounded-xl border-2 border-[#1B1714] object-cover shrink-0 shadow-[2px_2px_0_#1B1714] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
          />
        </div>

        <p className="text-xs font-extrabold text-[#9B2226] mb-2">
          {track.artist} ·《{track.album}》
        </p>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#1B1714]/8 text-[11px] font-mono-tech font-bold text-[#1B1714] mb-2.5 max-w-full">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{track.cueTime}</span>
        </div>

        <p className="text-xs sm:text-[13px] leading-relaxed text-[#1B1714]/85 mb-4">
          {track.listeningNote}
        </p>
      </div>

      <div className="space-y-2 pt-3 border-t border-dashed border-[#1B1714]/25">
        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: track.id,
              title: track.title,
              artist: track.artist,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.regionLabel,
            })
          }
          className={`tactile-btn w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm border-2 border-[#1B1714] touch-manipulation ${
            isPlaying
              ? 'bg-[#9B2226] text-[#FAF3E3]'
              : 'bg-[#1B1714] text-[#F77F00] hover:bg-[#2C241E]'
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
          <div className="w-full h-1.5 rounded-full bg-[#1B1714]/15 overflow-hidden">
            <div
              className="h-full bg-[#009B72] transition-all duration-150"
              style={{ width: `${playback.progress}%` }}
            />
          </div>
        )}

        {isError && playback.errorMsg && (
          <p className="text-[11px] font-bold text-[#9B2226] leading-snug">
            {playback.errorMsg}
          </p>
        )}

        <div className="flex items-center gap-2 text-[11px] font-mono-tech font-bold">
          <a
            href={biliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-white border border-[#1B1714]/30 hover:border-[#1B1714] text-[#1B1714]"
          >
            B站现场 <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-white border border-[#1B1714]/30 hover:border-[#1B1714] text-[#1B1714]"
          >
            YouTube <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== 1. COVER SAMPLER (client:load, compact) ==================== */
export function GrooveCoverSampler() {
  const playback = useStore(realTrackState);
  const featuredIds = ['fela-zombie', 'bvsc-chan-chan', 'getz-ipanema'];

  return (
    <div className="mt-6 bg-[#1B1714] text-[#FAF3E3] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#1B1714] shadow-[7px_7px_0_#9B2226]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold text-[#F77F00] tracking-wider uppercase">
          <Volume2 className="w-3.5 h-3.5" /> SOUNDCHECK · 跨大西洋三键直听
        </span>
        <span className="font-mono-tech text-[10px] text-[#FAF3E3]/70">
          30s 官方原版母带
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {featuredIds.map((id) => {
          const t = GROOVE_TRACKS[id];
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
                  genreLabel: t.regionLabel,
                })
              }
              className={`tactile-btn text-left p-2.5 rounded-xl border-2 transition-all flex items-center gap-2.5 touch-manipulation ${
                isPlaying
                  ? 'bg-[#009B72] text-[#FAF3E3] border-[#F77F00]'
                  : 'bg-[#FAF3E3] text-[#1B1714] border-[#FAF3E3] hover:border-[#F77F00]'
              }`}
            >
              <img
                src={t.artworkUrl}
                alt={t.title}
                loading="lazy"
                decoding="async"
                width={96}
                height={96}
                className="w-10 h-10 rounded-lg border border-[#1B1714] object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="font-editorial font-black text-xs sm:text-sm truncate">
                  {t.title}
                </div>
                <div
                  className={`font-mono-tech text-[10px] truncate ${
                    isPlaying ? 'text-[#FAF3E3]/90' : 'text-[#1B1714]/65'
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

/* ==================== 2. INTERACTIVE POLYRHYTHM CIRCLE (client:visible) ==================== */
export function PolyrhythmCircle() {
  const playback = useStore(realTrackState);
  const [patternId, setPatternId] = useState<RhythmPatternId>('poly-3v2');
  const [claveDirection, setClaveDirection] = useState<'3-2' | '2-3'>('3-2');
  const [bpm, setBpm] = useState<number>(112);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeStep, setActiveStep] = useState<number>(-1);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const stepRef = useRef<number>(0);

  const pattern =
    RHYTHM_PATTERNS.find((p) => p.id === patternId) ?? RHYTHM_PATTERNS[0];

  const outerHits =
    pattern.id === 'son-clave' && claveDirection === '2-3' && pattern.altOuterHits
      ? pattern.altOuterHits
      : pattern.outerHits;

  const outerLabel =
    pattern.id === 'son-clave' && claveDirection === '2-3' && pattern.altOuterLabel
      ? pattern.altOuterLabel
      : pattern.outerLabel;

  const stopRing = (notify = true) => {
    setIsRunning(false);
    setActiveStep(-1);
    stepRef.current = 0;
    if (notify) {
      markSourceStopped(CLICK_SOURCE_ID);
    }
  };

  useEffect(() => {
    const unregister = registerStopHandler(CLICK_SOURCE_ID, () => {
      stopRing(false);
    });
    return unregister;
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const subStepsPerBeat = pattern.steps === 12 ? 3 : 4;
    const stepMs = Math.max(85, Math.round((60000 / bpm) / subStepsPerBeat));

    const tick = () => {
      const cur = stepRef.current % pattern.steps;
      setActiveStep(cur);

      if (soundEnabled && audioCtxRef.current) {
        const masterVol = Math.max(0.08, (audioState.get().volume / 100) * 0.22);
        const hitOuter = outerHits.includes(cur);
        const hitInner = pattern.innerHits.includes(cur);
        if (hitOuter) {
          triggerWoodblockPulse(audioCtxRef.current, cur === 0 ? 1120 : 880, masterVol);
        }
        if (hitInner) {
          triggerWoodblockPulse(audioCtxRef.current, 320, masterVol * 1.15);
        }
      }

      stepRef.current = (cur + 1) % pattern.steps;
    };

    tick();
    const timer = window.setInterval(tick, stepMs);
    return () => window.clearInterval(timer);
  }, [isRunning, bpm, pattern, outerHits, soundEnabled]);

  const handleToggleRun = async () => {
    if (isRunning) {
      stopRing(true);
      return;
    }
    if (soundEnabled) {
      const unlocked = await ensureAudioUnlocked();
      audioCtxRef.current = unlocked;
      activateSource(CLICK_SOURCE_ID, {
        label: `纯节拍演示 · ${pattern.shortLabel} (${bpm} BPM)`,
        emotion: '纯节拍演示',
        color: '#009B72',
      });
    }
    stepRef.current = 0;
    setIsRunning(true);
  };

  const handleSelectPattern = (next: RhythmPatternId) => {
    setPatternId(next);
    const found = RHYTHM_PATTERNS.find((p) => p.id === next);
    if (found) setBpm(found.defaultBpm);
    stepRef.current = 0;
    setActiveStep(isRunning ? 0 : -1);
  };

  const cx = 160;
  const cy = 160;
  const outerR = 114;
  const innerR = 72;

  const getPoint = (index: number, total: number, radius: number) => {
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  };

  const outerPolyPoints = outerHits
    .map((step) => {
      const pt = getPoint(step, pattern.steps, outerR);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  const innerPolyPoints = pattern.innerHits
    .map((step) => {
      const pt = getPoint(step, pattern.steps, innerR);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  const pointerEnd =
    activeStep >= 0 ? getPoint(activeStep, pattern.steps, outerR + 14) : null;

  return (
    <div className="bg-[#FAF3E3] text-[#1B1714] rounded-[2rem] p-5 sm:p-7 border-2 border-[#1B1714] shadow-[8px_8px_0_#1B1714]">
      {/* Pattern Selector Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {RHYTHM_PATTERNS.map((item) => {
          const active = item.id === pattern.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectPattern(item.id)}
              className={`tactile-btn px-3.5 py-2 rounded-full border-2 border-[#1B1714] font-mono-tech text-xs font-extrabold touch-manipulation transition-all ${
                active
                  ? 'bg-[#1B1714] text-[#F77F00] shadow-[3px_3px_0_#009B72]'
                  : 'bg-white text-[#1B1714] hover:bg-[#F77F00]/20'
              }`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Dual-Track Polyrhythm Ring SVG */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-[320px] aspect-square bg-[#1B1714] rounded-[2rem] p-3 border-2 border-[#1B1714] shadow-[6px_6px_0_#9B2226] relative">
            <svg
              viewBox="0 0 320 320"
              className="w-full h-full select-none"
              role="img"
              aria-label={`${pattern.shortLabel} 双轨节奏圆环`}
            >
              {/* Subtle Radial Guides */}
              <circle
                cx={cx}
                cy={cy}
                r={outerR}
                fill="none"
                stroke="#FAF3E3"
                strokeOpacity="0.22"
                strokeWidth="2"
              />
              <circle
                cx={cx}
                cy={cy}
                r={innerR}
                fill="none"
                stroke="#FAF3E3"
                strokeOpacity="0.22"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Geometric Polygons connecting accented beats */}
              {outerHits.length >= 3 && (
                <polygon
                  points={outerPolyPoints}
                  fill="#F77F00"
                  fillOpacity="0.16"
                  stroke="#F77F00"
                  strokeWidth="2.5"
                />
              )}
              {pattern.innerHits.length >= 2 && (
                <polygon
                  points={innerPolyPoints}
                  fill="#009B72"
                  fillOpacity="0.18"
                  stroke="#009B72"
                  strokeWidth="2.5"
                />
              )}

              {/* Rotating Sweep Hand */}
              {pointerEnd && (
                <line
                  x1={cx}
                  y1={cy}
                  x2={pointerEnd.x}
                  y2={pointerEnd.y}
                  stroke="#FAF3E3"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              )}

              {/* Step Dots on Outer & Inner Rings */}
              {Array.from({ length: pattern.steps }).map((_, idx) => {
                const pOut = getPoint(idx, pattern.steps, outerR);
                const pIn = getPoint(idx, pattern.steps, innerR);
                const isOuterHit = outerHits.includes(idx);
                const isInnerHit = pattern.innerHits.includes(idx);
                const isCurrent = activeStep === idx;

                return (
                  <g key={idx}>
                    <circle
                      cx={pOut.x}
                      cy={pOut.y}
                      r={isCurrent && isOuterHit ? 11 : isOuterHit ? 8 : 3.5}
                      fill={
                        isCurrent && isOuterHit
                          ? '#FAF3E3'
                          : isOuterHit
                          ? '#F77F00'
                          : '#FAF3E3'
                      }
                      fillOpacity={isOuterHit || isCurrent ? 1 : 0.28}
                      stroke={isOuterHit ? '#1B1714' : 'none'}
                      strokeWidth="2"
                    />
                    <circle
                      cx={pIn.x}
                      cy={pIn.y}
                      r={isCurrent && isInnerHit ? 10 : isInnerHit ? 7 : 3}
                      fill={
                        isCurrent && isInnerHit
                          ? '#FAF3E3'
                          : isInnerHit
                          ? '#009B72'
                          : '#FAF3E3'
                      }
                      fillOpacity={isInnerHit || isCurrent ? 1 : 0.25}
                      stroke={isInnerHit ? '#1B1714' : 'none'}
                      strokeWidth="2"
                    />
                  </g>
                );
              })}

              {/* Center Hub */}
              <circle
                cx={cx}
                cy={cy}
                r="34"
                fill="#FAF3E3"
                stroke="#F77F00"
                strokeWidth="3"
              />
              <text
                x={cx}
                y={cy - 4}
                textAnchor="middle"
                fill="#1B1714"
                fontSize="16"
                fontWeight="900"
                fontFamily="monospace"
              >
                {bpm}
              </text>
              <text
                x={cx}
                y={cy + 13}
                textAnchor="middle"
                fill="#9B2226"
                fontSize="9"
                fontWeight="800"
                fontFamily="monospace"
              >
                BPM · {pattern.steps}格
              </text>
            </svg>
          </div>

          {/* Controls directly under ring */}
          <div className="w-full max-w-[320px] mt-4 space-y-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleRun}
                className={`tactile-btn flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border-2 border-[#1B1714] font-extrabold text-xs sm:text-sm touch-manipulation ${
                  isRunning
                    ? 'bg-[#9B2226] text-[#FAF3E3]'
                    : 'bg-[#009B72] text-[#FAF3E3]'
                }`}
              >
                {isRunning ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" /> 停止节拍环
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" /> 启动纯节拍演示
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSoundEnabled((prev) => !prev)}
                className={`tactile-btn px-3 py-2.5 rounded-xl border-2 border-[#1B1714] font-mono-tech text-xs font-extrabold inline-flex items-center gap-1.5 touch-manipulation ${
                  soundEnabled
                    ? 'bg-[#F77F00] text-[#1B1714]'
                    : 'bg-white text-[#1B1714]/60'
                }`}
                title="切换木鱼节拍声"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-4 h-4" /> 木棒声
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4" /> 静音
                  </>
                )}
              </button>
            </div>

            <div className="bg-white rounded-xl p-3 border-2 border-[#1B1714]">
              <div className="flex items-center justify-between text-xs font-mono-tech font-extrabold mb-1.5">
                <span>速度滑块 · TEMPO</span>
                <span className="text-[#9B2226]">{bpm} BPM</span>
              </div>
              <input
                type="range"
                min={68}
                max={148}
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                className="w-full accent-[#009B72] cursor-pointer"
                aria-label="调整节拍速度 BPM"
              />
            </div>
          </div>
        </div>

        {/* Right: Pattern Anatomy + Clave Switch + Real Track Verification */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#9B2226] text-[#FAF3E3] font-mono-tech text-[11px] font-extrabold">
              {pattern.origin}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F77F00]/25 text-[#1B1714] border border-[#1B1714] font-mono-tech text-[11px] font-extrabold">
              纯节拍演示（非歌曲替代）
            </span>
          </div>

          <h3 className="font-editorial font-black text-2xl sm:text-3xl leading-tight">
            {pattern.title}
          </h3>

          {pattern.id === 'son-clave' && (
            <button
              type="button"
              onClick={() =>
                setClaveDirection((prev) => (prev === '3-2' ? '2-3' : '3-2'))
              }
              className="tactile-btn inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F77F00] text-[#1B1714] border-2 border-[#1B1714] font-mono-tech text-xs font-extrabold touch-manipulation"
            >
              <ArrowLeftRight className="w-4 h-4" />
              当前方向：{claveDirection} Clave（点此翻转对比）
            </button>
          )}

          <div className="space-y-2 text-xs font-mono-tech font-bold">
            <div className="flex items-center gap-2.5 bg-white px-3 py-2 rounded-xl border border-[#1B1714]/25">
              <span className="w-3.5 h-3.5 rounded-full bg-[#F77F00] border border-[#1B1714] shrink-0" />
              <span>{outerLabel}</span>
            </div>
            <div className="flex items-center gap-2.5 bg-white px-3 py-2 rounded-xl border border-[#1B1714]/25">
              <span className="w-3.5 h-3.5 rounded-full bg-[#009B72] border border-[#1B1714] shrink-0" />
              <span>{pattern.innerLabel}</span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#1B1714]/85">
            {pattern.story}
          </p>

          {/* Paired Real iTunes Recordings */}
          <div className="pt-3 border-t-2 border-dashed border-[#1B1714]/25">
            <div className="font-mono-tech text-[11px] font-extrabold text-[#9B2226] mb-2.5 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5" /> 对照真实官方录音（点下立刻切换真声）
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {pattern.referenceTrackIds.map((id) => {
                const track = GROOVE_TRACKS[id];
                if (!track) return null;
                const isCur = playback.activeTrackId === track.id;
                const playing = isCur && playback.status === 'playing';
                const loading = isCur && playback.status === 'loading';

                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() =>
                      toggleRealTrack({
                        id: track.id,
                        title: track.title,
                        artist: track.artist,
                        previewUrl: track.previewUrl,
                        color: track.color,
                        genreLabel: track.regionLabel,
                      })
                    }
                    className={`tactile-btn text-left p-2.5 rounded-xl border-2 border-[#1B1714] flex items-center gap-2.5 touch-manipulation ${
                      playing
                        ? 'bg-[#9B2226] text-[#FAF3E3]'
                        : 'bg-white text-[#1B1714] hover:bg-[#F77F00]/20'
                    }`}
                  >
                    <img
                      src={track.artworkUrl}
                      alt={track.title}
                      loading="lazy"
                      decoding="async"
                      width={96}
                      height={96}
                      className="w-9 h-9 rounded-lg border border-[#1B1714] object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-editorial font-black text-xs truncate">
                        {track.title}
                      </div>
                      <div className="font-mono-tech text-[10px] opacity-75 truncate">
                        {track.artist}
                      </div>
                    </div>
                    <span className="shrink-0">
                      {loading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : playing ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== 3. 12 OFFICIAL RECORDINGS RACK (client:visible) ==================== */
export function GrooveRecordRack() {
  const [region, setRegion] = useState<'all' | GrooveRegionId>('all');

  const visibleIds =
    region === 'all'
      ? GROOVE_TRACK_ORDER
      : GROOVE_TRACK_ORDER.filter((id) => GROOVE_TRACKS[id]?.regionId === region);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {REGION_FILTERS.map((f) => {
            const active = region === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setRegion(f.id)}
                className={`tactile-btn px-3.5 py-1.5 rounded-full border-2 border-[#1B1714] font-mono-tech text-xs font-extrabold touch-manipulation ${
                  active
                    ? 'bg-[#F77F00] text-[#1B1714] shadow-[3px_3px_0_#FAF3E3]'
                    : 'bg-[#FAF3E3] text-[#1B1714] hover:bg-[#009B72] hover:text-[#FAF3E3]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[#FAF3E3]/80">
          <Disc3 className="w-4 h-4 text-[#F77F00]" />
          当前陈列 {visibleIds.length} 张官方母带
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleIds.map((id) => (
          <GrooveTrackCard key={id} trackId={id} />
        ))}
      </div>
    </div>
  );
}
