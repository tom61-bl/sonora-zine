import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Loader2, Pause, Play, Volume2 } from 'lucide-react';
import {
  activateSource,
  audioState,
  ensureAudioUnlocked,
  markSourceStopped,
  registerStopHandler,
} from '../lib/audioEngine';
import { REAL_HIGHLIGHTS, type RealHighlightId } from '../lib/realHighlights';

export interface RealHighlightPlayerProps {
  trackId: RealHighlightId;
  title?: string;
  subtitle?: string;
  accentColor?: string;
  compact?: boolean;
  bilibiliUrl?: string;
  youtubeUrl?: string;
  className?: string;
}

function formatSec(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const s = Math.floor(sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}

export default function RealHighlightPlayer({
  trackId,
  title,
  subtitle,
  accentColor,
  compact = false,
  bilibiliUrl,
  youtubeUrl,
  className = '',
}: RealHighlightPlayerProps) {
  const track = REAL_HIGHLIGHTS[trackId];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const instanceIdRef = useRef<string>(
    `real-highlight-${trackId}-${Math.random().toString(36).slice(2, 7)}`
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const displayTitle = title ?? track?.title ?? trackId;
  const displaySubtitle = subtitle ?? track?.performer ?? track?.artistName ?? '';
  const accent = accentColor ?? track?.accentColor ?? '#F59E0B';
  const biliHref = bilibiliUrl ?? track?.bilibiliUrl;
  const ytHref = youtubeUrl ?? track?.youtubeUrl;

  useEffect(() => {
    const sourceId = instanceIdRef.current;

    const unregister = registerStopHandler(sourceId, () => {
      const el = audioRef.current;
      if (el) {
        el.pause();
      }
      setIsPlaying(false);
      setIsLoading(false);
    });

    const unsubVol = audioState.subscribe((st) => {
      if (audioRef.current) {
        audioRef.current.volume = Math.max(0, Math.min(1, st.volume / 100));
      }
    });

    return () => {
      unregister();
      unsubVol();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
      markSourceStopped(sourceId);
    };
  }, []);

  if (!track) return null;

  const ensureAudioElement = () => {
    if (!audioRef.current) {
      const el = new Audio();
      el.preload = 'none';
      el.volume = Math.max(0, Math.min(1, audioState.get().volume / 100));

      el.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(el.duration) && el.duration > 0) {
          setDuration(el.duration);
        }
      });
      el.addEventListener('timeupdate', () => {
        setCurrentTime(el.currentTime);
      });
      el.addEventListener('playing', () => {
        setIsLoading(false);
        setIsPlaying(true);
        setErrorMsg(null);
      });
      el.addEventListener('waiting', () => {
        setIsLoading(true);
      });
      el.addEventListener('pause', () => {
        setIsPlaying(false);
        setIsLoading(false);
      });
      el.addEventListener('ended', () => {
        setIsPlaying(false);
        setIsLoading(false);
        setCurrentTime(0);
        markSourceStopped(instanceIdRef.current);
      });
      el.addEventListener('error', () => {
        setIsPlaying(false);
        setIsLoading(false);
        setErrorMsg('音频加载受限，可点右侧听全曲');
        markSourceStopped(instanceIdRef.current);
      });

      el.src = track.previewUrl;
      audioRef.current = el;
    }
    return audioRef.current;
  };

  const togglePlay = async () => {
    const sourceId = instanceIdRef.current;
    const el = ensureAudioElement();

    if (isPlaying) {
      el.pause();
      markSourceStopped(sourceId);
      return;
    }

    setErrorMsg(null);
    setIsLoading(true);
    await ensureAudioUnlocked();
    activateSource(sourceId, {
      label: `${displayTitle}${displaySubtitle ? ` · ${displaySubtitle}` : ''}`,
      emotion: '原盘 30s 高光',
      color: accent,
    });

    try {
      el.volume = Math.max(0, Math.min(1, audioState.get().volume / 100));
      await el.play();
    } catch {
      setIsLoading(false);
      setIsPlaying(false);
      setErrorMsg('浏览器拦截了播放，请再点一次');
      markSourceStopped(sourceId);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = audioRef.current;
    if (!el || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    el.currentTime = ratio * duration;
    setCurrentTime(el.currentTime);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  if (compact) {
    return (
      <div
        className={`w-full max-w-full rounded-2xl bg-black/35 backdrop-blur-md border border-white/14 px-3 py-2 text-white shadow-md ${className}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `暂停 ${displayTitle}` : `播放 ${displayTitle} 原盘高光`}
            className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-[#141416] font-bold shadow-md transition-transform active:scale-95 cursor-pointer touch-manipulation"
            style={{ backgroundColor: accent }}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="shrink-0 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full text-[#141416]"
                style={{ backgroundColor: accent }}
              >
                原盘 30s
              </span>
              <span className="text-xs sm:text-sm font-bold truncate text-white">
                {displayTitle}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <div
                onClick={handleSeek}
                role="slider"
                aria-label="播放进度"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(currentTime)}
                tabIndex={0}
                className="relative flex-1 h-1.5 rounded-full bg-white/15 cursor-pointer overflow-hidden"
              >
                <div
                  className="h-full rounded-full transition-[width] duration-150"
                  style={{ width: `${progressPct}%`, backgroundColor: accent }}
                />
              </div>
              <span className="shrink-0 font-mono text-[10px] text-white/65 tabular-nums">
                {formatSec(currentTime)} / {formatSec(duration)}
              </span>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-1">
            {biliHref && (
              <a
                href={biliHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-bold text-white/85 transition-colors whitespace-nowrap"
              >
                B站
              </a>
            )}
            {ytHref && (
              <a
                href={ytHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-bold text-white/85 transition-colors whitespace-nowrap"
              >
                YT
              </a>
            )}
          </div>
        </div>
        {errorMsg && (
          <p className="mt-1 text-[11px] text-amber-300/90 pl-11">{errorMsg}</p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`w-full max-w-full rounded-2xl bg-black/35 backdrop-blur-md border border-white/14 p-3 sm:p-4 text-white shadow-lg ${className}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {/* Album Artwork + Play Overlay */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `暂停 ${displayTitle}` : `播放 ${displayTitle} 原盘高光`}
          className="relative shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-white/10 border border-white/15 group cursor-pointer touch-manipulation focus:outline-none focus:ring-2 focus:ring-white/60"
        >
          {track.artworkUrl100 && (
            <img
              src={track.artworkUrl100}
              alt={displayTitle}
              loading="lazy"
              decoding="async"
              width={56}
              height={56}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 flex items-center justify-center transition-colors">
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#141416] shadow-md transition-transform group-active:scale-95"
              style={{ backgroundColor: accent }}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </span>
          </div>
        </button>

        {/* Track Info + Interactive Seekbar */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full text-[#141416]"
              style={{ backgroundColor: accent }}
            >
              <Volume2 className="w-2.5 h-2.5" />
              原盘 30s 高光
            </span>
            <h4 className="text-sm sm:text-[15px] font-bold text-white truncate">
              {displayTitle}
            </h4>
          </div>

          {displaySubtitle && (
            <p className="mt-0.5 text-xs text-white/65 truncate">{displaySubtitle}</p>
          )}

          <div className="mt-2 flex items-center gap-2.5">
            <div
              onClick={handleSeek}
              role="slider"
              aria-label="播放进度"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              tabIndex={0}
              className="relative flex-1 h-2 rounded-full bg-white/15 cursor-pointer overflow-hidden"
            >
              <div
                className="h-full rounded-full transition-[width] duration-150"
                style={{ width: `${progressPct}%`, backgroundColor: accent }}
              />
            </div>
            <span className="shrink-0 font-mono text-[11px] text-white/70 tabular-nums">
              {formatSec(currentTime)} / {formatSec(duration)}
            </span>
          </div>
        </div>
      </div>

      {/* Footer Full-Track Links & Status */}
      <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="text-white/50 truncate max-w-[60%]">
          {errorMsg ? (
            <span className="text-amber-300">{errorMsg}</span>
          ) : (
            track.collectionName || 'Apple Music / iTunes 真实录音母带试听'
          )}
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          {biliHref && (
            <a
              href={biliHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white/85 font-semibold transition-colors"
            >
              B站全曲
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          )}
          {ytHref && (
            <a
              href={ytHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white/85 font-semibold transition-colors"
            >
              YouTube
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
