import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import { Play, Square, Loader2, ExternalLink, Clock, Volume2, Disc3, Sparkles } from 'lucide-react';
import {
  TCHAIK_TRACKS,
  STORM_TIMELINE,
  ROCOCO_VARIATIONS,
  SYM4_MOVEMENTS,
  type TchaikTrack,
} from './tchaikovskyData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

/* ==================== SHARED: REAL ORCHESTRAL TRACK CARD ==================== */
export function SymphonyTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: TchaikTrack | undefined = TCHAIK_TRACKS[trackId];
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
      className={`bg-[#FAF8F3] text-[#171717] rounded-[1.75rem] border-2 border-[#171717] shadow-[6px_6px_0_rgba(23,23,23,0.22)] flex flex-col justify-between transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#FFCB1F]' : ''}`}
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
                {track.opus}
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

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#171717]/8 text-[11px] font-mono-tech font-bold text-[#171717] mb-2.5">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>{track.cueTime}</span>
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
              genreLabel: track.opus,
            })
          }
          className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#171717] font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#171717]"
          style={
            isPlaying || isLoading
              ? { backgroundColor: '#171717', color: '#FFCB1F' }
              : { backgroundColor: track.color, color: track.textColor }
          }
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>正在载入真实交响录音…</span>
            </>
          ) : isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>
                真乐团播放中 · {Math.floor(playback.currentTime)}s / {Math.round(playback.duration)}s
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
          <p className="text-[11px] font-bold text-[#C82829] leading-tight">{playback.errorMsg}</p>
        )}

        <div className="flex gap-1.5">
          <a
            href={biliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#FFCB1F]"
          >
            <span>B站完整音乐会</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#FFCB1F]"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== COVER: INSTANT CONCERT PROGRAM SAMPLER ==================== */
export function TchaikovskyCoverSampler() {
  const playback = useStore(realTrackState);
  const picks = [
    { id: 'op31-slavonic', label: '① 斯拉夫进行曲 Op.31', bg: '#C82829', text: '#FFFFFF' },
    { id: 'op33-rococo-theme', label: '② 洛可可大提琴 Op.33', bg: '#0D8A72', text: '#FFFFFF' },
    { id: 'op36-mov1', label: '③ 第四交响曲·命运号角', bg: '#16388C', text: '#FFFFFF' },
    { id: 'op36-mov3', label: '④ 第四交响曲·全弦乐拨奏', bg: '#FFCB1F', text: '#171717' },
  ];

  return (
    <div className="mt-6 bg-[#171717] text-[#FAF8F3] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#171717] shadow-[6px_6px_0_rgba(23,23,23,0.28)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#FFCB1F]">
          <Volume2 className="w-4 h-4" />
          <span>音乐厅开声预习 · 100% 真实交响乐团与大提琴原声（零电子音）</span>
        </div>
        <span className="font-mono-tech text-[10px] text-white/60">13 REAL ORCHESTRAL CLIPS</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {picks.map((p) => {
          const track = TCHAIK_TRACKS[p.id];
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
                  title: track.title,
                  artist: track.performer,
                  previewUrl: track.previewUrl,
                  color: p.bg,
                  genreLabel: track.opus,
                })
              }
              className={`tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold border-2 transition-all ${
                isCurrent ? 'border-[#FFEB2B] scale-[1.03]' : 'border-white/25 hover:border-white'
              }`}
              style={{ backgroundColor: p.bg, color: p.text }}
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

/* ==================== PROLOGUE: 1876-1878 STORM TIMELINE ==================== */
export function TchaikovskyStormTimeline() {
  const [idx, setIdx] = useState(0);
  const current = STORM_TIMELINE[idx];

  return (
    <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[8px_8px_0_#171717]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#C82829]">
            TIMELINE · 1876—1878 十八个月生命风暴
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
            为什么编号紧挨着的三部曲，像三个截然不同的人？
          </h3>
        </div>
        <span
          className="px-3 py-1 rounded-full text-xs font-extrabold text-white border-2 border-[#171717]"
          style={{ backgroundColor: current.color }}
        >
          {current.date}
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-5">
        {STORM_TIMELINE.map((node, i) => {
          const active = i === idx;
          return (
            <button
              key={node.date}
              type="button"
              onClick={() => setIdx(i)}
              className={`tactile-btn touch-manipulation text-left p-3.5 rounded-2xl border-2 border-[#171717] transition-all ${
                active ? 'text-white shadow-[4px_4px_0_#171717] -translate-y-0.5' : 'bg-white text-[#171717] hover:bg-[#FFCB1F]/35'
              }`}
              style={active ? { backgroundColor: node.color } : undefined}
            >
              <div className="font-mono-tech text-[10px] font-extrabold opacity-80">
                {node.date} · {node.opus}
              </div>
              <div className="font-extrabold text-xs sm:text-sm mt-1 leading-snug">{node.title}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-7 bg-white rounded-2xl p-5 border-2 border-[#171717]">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white mb-2"
            style={{ backgroundColor: current.color }}
          >
            情绪坐标 · {current.mood}
          </span>
          <p className="text-sm sm:text-base leading-relaxed text-[#171717]/90">{current.story}</p>
        </div>
        <div className="md:col-span-5 bg-[#171717] text-[#FAF8F3] rounded-2xl p-5 border-2 border-[#171717] flex flex-col justify-between">
          <div className="font-mono-tech text-[10px] font-bold text-[#FFCB1F] uppercase">历史书信切片</div>
          <p className="font-editorial text-lg sm:text-xl leading-snug my-2">{current.letterQuote}</p>
          <span className="font-mono-tech text-[10px] text-white/55">PIOTR ILYICH TCHAIKOVSKY</span>
        </div>
      </div>
    </div>
  );
}

/* ==================== ACT II: ROCOCO VARIATIONS DECK ==================== */
export function RococoVariationsDeck() {
  const [selectedId, setSelectedId] = useState<string>('var3');
  const playback = useStore(realTrackState);
  const current = ROCOCO_VARIATIONS.find((v) => v.id === selectedId) ?? ROCOCO_VARIATIONS[0];
  const linkedTrack = current.trackId ? TCHAIK_TRACKS[current.trackId] : undefined;

  return (
    <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[8px_8px_0_rgba(23,23,23,0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#0D8A72]">
            CHART · 主题 + 七段变奏性格图谱
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
            一把大提琴的七次优雅变身（含鼓掌防踩雷提示）
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#FFCB1F] border-2 border-[#171717] font-mono-tech text-xs font-extrabold">
          带 ★ 可直接听真大提琴
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
        {ROCOCO_VARIATIONS.map((v) => {
          const active = v.id === selectedId;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setSelectedId(v.id)}
              className={`tactile-btn touch-manipulation text-left px-3 py-2.5 rounded-2xl border-2 border-[#171717] transition-all ${
                active
                  ? 'bg-[#0D8A72] text-white shadow-[3px_3px_0_#171717] -translate-y-0.5'
                  : 'bg-white text-[#171717] hover:bg-[#FFCB1F]/40'
              }`}
            >
              <div className="font-extrabold text-xs sm:text-sm">{v.label}</div>
              <div className="font-mono-tech text-[10px] opacity-75 truncate mt-0.5">{v.tempo}</div>
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-[1.5rem] p-5 border-2 border-[#171717] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-editorial font-black text-2xl">{current.label}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#0D8A72]/15 text-[#0D8A72] font-mono-tech text-xs font-extrabold">
              {current.keyMood}
            </span>
          </div>
          <div className="text-xs font-extrabold text-[#171717]/70">大提琴技法：{current.technique}</div>
          <p className="text-sm sm:text-base text-[#171717]/90 leading-relaxed">{current.tip}</p>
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
                color: '#0D8A72',
                genreLabel: linkedTrack.opus,
              })
            }
            className="tactile-btn touch-manipulation shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border-2 border-[#171717] font-extrabold text-xs sm:text-sm shadow-[4px_4px_0_#171717]"
            style={
              playback.activeTrackId === linkedTrack.id && playback.status === 'playing'
                ? { backgroundColor: '#171717', color: '#FFCB1F' }
                : { backgroundColor: '#FFCB1F', color: '#171717' }
            }
          >
            {playback.activeTrackId === linkedTrack.id && playback.status === 'loading' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : playback.activeTrackId === linkedTrack.id && playback.status === 'playing' ? (
              <Square className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            <span>听这一段真大提琴原声</span>
          </button>
        )}
      </div>
    </div>
  );
}

/* ==================== ACT III: SYMPHONY NO. 4 FOUR-MOVEMENT FATE MAP ==================== */
export function Symphony4FateMap() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SYM4_MOVEMENTS[activeIdx];
  const playback = useStore(realTrackState);
  const track = TCHAIK_TRACKS[current.trackId];

  return (
    <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[8px_8px_0_rgba(23,23,23,0.28)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#16388C]">
            FATE MAP · 第四交响曲四乐章全景解剖（全乐章真原声）
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
            点击任意乐章，追踪「命运号角」并即刻试听真交响
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171717] text-[#FFCB1F] font-mono-tech text-xs font-extrabold">
          <Disc3 className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '7s' }} />
          <span>全长约 42 分钟</span>
        </span>
      </div>

      {/* 4 Movement Bar Skyline + Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6">
        {SYM4_MOVEMENTS.map((m, i) => {
          const active = i === activeIdx;
          const isThisPlaying = playback.activeTrackId === m.trackId && playback.status === 'playing';
          return (
            <button
              key={m.num}
              type="button"
              onClick={() => setActiveIdx(i)}
              className={`tactile-btn touch-manipulation text-left p-4 rounded-2xl border-2 border-[#171717] transition-all flex flex-col justify-between ${
                active
                  ? 'bg-[#16388C] text-white shadow-[4px_4px_0_#FFCB1F] -translate-y-0.5'
                  : 'bg-white text-[#171717] hover:bg-[#FFCB1F]/35'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-display font-extrabold text-xl">乐章 {m.num}</span>
                  <span className="font-mono-tech text-[10px] opacity-75">{m.duration}</span>
                </div>
                <div className="font-extrabold text-xs sm:text-sm leading-snug">{m.title}</div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-[10px] font-mono-tech mb-1 opacity-80">
                  <span>戏剧张力</span>
                  <span>{isThisPlaying ? '● 播放中' : `${m.tension}%`}</span>
                </div>
                <div className="h-2 rounded-full bg-black/15 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${m.tension}%`,
                      backgroundColor: active ? '#FFCB1F' : '#16388C',
                    }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Movement Deep Dive + Instant Real Audio Trigger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-[#171717] text-[#FAF8F3] rounded-[1.75rem] p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFCB1F] text-[#171717] font-mono-tech text-[11px] font-extrabold">
                命运状态：{current.fatePresence}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/12 text-white font-mono-tech text-[11px] font-bold">
                主角乐器：{current.spotlightInstrument}
              </span>
            </div>
            <h4 className="font-editorial font-black text-2xl sm:text-3xl">
              第 {current.num} 乐章 · {current.title}
            </h4>
            <p className="font-mono-tech text-xs text-white/60 mt-1">{current.tempo}</p>
          </div>

          <div className="space-y-3 text-sm leading-relaxed">
            <div className="p-3.5 rounded-2xl bg-white/8 border border-white/15">
              <div className="font-mono-tech text-[10px] font-bold text-[#FFCB1F] mb-1">
                柴可夫斯基写给梅克夫人的亲笔解说
              </div>
              <p className="text-white/90">{current.letterMeaning}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#16388C]/55 border border-[#FFCB1F]/40">
              <div className="font-mono-tech text-[10px] font-bold text-[#FFCB1F] mb-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>音乐厅现场捕捉指南</span>
              </div>
              <p className="text-white/95 font-medium">{current.liveCue}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <SymphonyTrackCard trackId={track.id} />
        </div>
      </div>
    </div>
  );
}
