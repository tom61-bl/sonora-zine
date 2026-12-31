import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import { ExternalLink, Disc3, Play, Square, Clock, Sparkles, Loader2, Volume2 } from 'lucide-react';
import {
  CANONICAL_TRACKS,
  CLASSICAL_ERAS,
  JAZZ_ERAS,
  JAZZ_IMPROV_STAGES,
  ROCK_SUBGENRES,
  POP_STRUCTURE_CURVE,
  HIPHOP_SAMPLE_LINEAGE,
  WORLD_MUSIC_REGIONS,
  SCREEN_SOUND_SCHOOLS,
  type GenreId,
} from './genreData';
import { realTrackState, toggleRealTrack } from './realAudioPlayer';

const GENRE_META_LABEL: Record<GenreId, { label: string; color: string }> = {
  classical: { label: '古典音乐', color: '#1E4AD8' },
  jazz: { label: '爵士乐', color: '#FFCB1F' },
  rock: { label: '摇滚乐', color: '#F2353C' },
  pop: { label: '流行与嘻哈', color: '#FF5AA5' },
  world: { label: '世界传统', color: '#00A66C' },
  screen: { label: '电子与配乐', color: '#0088E8' },
};

/* ==================== COVER: 6-GENRE INSTANT REAL-RECORDING SAMPLER ==================== */
export function Issue03CoverSampler() {
  const playback = useStore(realTrackState);

  const featured: { genreId: GenreId; trackIndex: number; chipLabel: string; bg: string; text: string }[] = [
    { genreId: 'classical', trackIndex: 1, chipLabel: '01 贝多芬命运', bg: '#1E4AD8', text: '#FFFFFF' },
    { genreId: 'jazz', trackIndex: 0, chipLabel: '02 Miles Davis', bg: '#FFCB1F', text: '#171717' },
    { genreId: 'rock', trackIndex: 2, chipLabel: '03 Queen 歌剧', bg: '#F2353C', text: '#FFFFFF' },
    { genreId: 'pop', trackIndex: 0, chipLabel: '04 Billie Jean', bg: '#FF5AA5', text: '#171717' },
    { genreId: 'world', trackIndex: 0, chipLabel: '05 管平湖古琴', bg: '#00A66C', text: '#FFFFFF' },
    { genreId: 'screen', trackIndex: 1, chipLabel: '06 星际穿越', bg: '#0088E8', text: '#FFFFFF' },
  ];

  return (
    <div className="mt-6 bg-[#171717] text-[#FAF8F3] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#171717] shadow-[6px_6px_0_rgba(23,23,23,0.28)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#FFEB2B]">
          <Volume2 className="w-4 h-4" />
          <span>立即开声 · 19 首权威真实录音全站直听（非电子假音）</span>
        </div>
        <span className="font-mono-tech text-[10px] text-white/60">
          OFFICIAL 30s STUDIO PREVIEWS
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {featured.map((item) => {
          const track = CANONICAL_TRACKS[item.genreId][item.trackIndex];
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
                  artist: track.artist,
                  previewUrl: track.previewUrl,
                  localAudioFile: track.localAudioFile,
                  color: item.bg,
                  genreLabel: GENRE_META_LABEL[item.genreId].label,
                })
              }
              className={`tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold border-2 transition-all ${
                isCurrent ? 'border-[#FFEB2B] scale-[1.03]' : 'border-white/20 hover:border-white'
              }`}
              style={{ backgroundColor: item.bg, color: item.text }}
            >
              {isLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isPlaying ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Play className="w-3 h-3 fill-current" />
              )}
              <span>{item.chipLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== SHARED: REAL RECORDING STICKER RACK (OFFICIAL 30s REAL STUDIO AUDIO) ==================== */
export function RealRecordingRack({
  genreId,
  accentBg,
  accentText = '#FFFFFF',
  labelColor = '#FFCB1F',
}: {
  genreId: GenreId;
  accentBg: string;
  accentText?: string;
  labelColor?: string;
}) {
  const tracks = CANONICAL_TRACKS[genreId];
  const playback = useStore(realTrackState);
  const meta = GENRE_META_LABEL[genreId];

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] text-white text-xs font-extrabold tracking-wider">
          <Disc3 className="w-4 h-4 animate-spin" style={{ animationDuration: '9s', color: labelColor }} />
          <span>权威真实原声带 · 点击直接试听 30 秒原版录音</span>
        </div>
        <span className="font-mono-tech text-[11px] font-bold opacity-80">
          REAL STUDIO AUDIO · 拒绝电子假音
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tracks.map((track, idx) => {
          const isCurrent = playback.activeTrackId === track.id;
          const isPlaying = isCurrent && playback.status === 'playing';
          const isLoading = isCurrent && playback.status === 'loading';
          const isError = isCurrent && playback.status === 'error';
          const biliUrl = `https://search.bilibili.com/all?keyword=${encodeURIComponent(track.bilibiliQuery)}`;
          const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(track.youtubeQuery)}`;
          const tilt = idx % 2 === 0 ? 'md:-rotate-[0.6deg]' : 'md:rotate-[0.6deg]';

          return (
            <div
              key={track.id}
              className={`bg-[#FAF8F3] text-[#171717] rounded-[1.75rem] p-5 shadow-[6px_6px_0_rgba(23,23,23,0.18)] border-2 border-[#171717] flex flex-col justify-between transition-all hover:rotate-0 hover:-translate-y-1 ${tilt} ${
                isPlaying ? 'ring-4 ring-[#FFEB2B]' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold"
                        style={{ backgroundColor: accentBg, color: accentText }}
                      >
                        {track.tag}
                      </span>
                      <span className="font-mono-tech text-[11px] font-bold text-[#171717]/60">
                        {track.year}
                      </span>
                    </div>
                    <h4 className="font-editorial font-black text-lg leading-snug">
                      {track.title}
                    </h4>
                  </div>

                  {/* Mini Vinyl Sleeve Cover Thumbnail */}
                  <img
                    src={track.artworkUrl}
                    alt={track.title}
                    loading="lazy"
                    className={`w-12 h-12 rounded-xl border-2 border-[#171717] object-cover shrink-0 shadow-[2px_2px_0_#171717] ${
                      isPlaying ? 'animate-pulse' : ''
                    }`}
                   decoding="async" width={96} height={96} />
                </div>

                <p className="text-xs font-bold text-[#171717]/65 mb-2.5">{track.artist}</p>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#171717]/8 text-[11px] font-mono-tech font-bold text-[#171717] mb-3">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>听点 {track.cueTime}</span>
                </div>

                <p className="text-xs sm:text-[13px] leading-relaxed text-[#171717]/82 mb-4">
                  {track.listeningNote}
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-dashed border-[#171717]/20">
                {/* Primary Direct Real-Audio Play Button */}
                <button
                  type="button"
                  onClick={() =>
                    toggleRealTrack({
                      id: track.id,
                      title: track.title,
                      artist: track.artist,
                      previewUrl: track.previewUrl,
                      localAudioFile: track.localAudioFile,
                      color: accentBg,
                      genreLabel: meta.label,
                    })
                  }
                  className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#171717] font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#171717] transition-all"
                  style={
                    isPlaying || isLoading
                      ? { backgroundColor: '#171717', color: '#FFEB2B' }
                      : { backgroundColor: accentBg, color: accentText }
                  }
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>正在载入原版录音…</span>
                    </>
                  ) : isPlaying ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>
                        正在播放原声 · {Math.floor(playback.currentTime)}s / {Math.round(playback.duration)}s
                      </span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>立即试听真实原声 (30s)</span>
                    </>
                  )}
                </button>

                {/* Live Progress Bar when active */}
                {isPlaying && (
                  <div className="h-2 rounded-full bg-[#171717]/15 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{ width: `${playback.progress}%`, backgroundColor: accentBg }}
                    />
                  </div>
                )}

                {isError && playback.errorMsg && (
                  <p className="text-[11px] font-bold text-[#F2353C] leading-tight">
                    {playback.errorMsg}
                  </p>
                )}

                {/* Full-Length External Links */}
                <div className="flex gap-1.5">
                  <a
                    href={biliUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#FFEB2B]"
                  >
                    <span>B站完整版</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={ytUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#FFEB2B]"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== CH 01: CLASSICAL ERA TIMELINE ==================== */
export function ClassicalEraTimeline() {
  const [activeIdx, setActiveIdx] = useState(1);
  const current = CLASSICAL_ERAS[activeIdx];

  return (
    <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[8px_8px_0_rgba(23,23,23,0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#1E4AD8]">
            CHART 01 · 书面音乐四百年演进轴
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
            点击时期，透视乐团膨胀与调性解放
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#FFEB2B] border-2 border-[#171717] font-mono-tech text-xs font-extrabold">
          {current.years}
        </span>
      </div>

      {/* Interactive Era Pill Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
        {CLASSICAL_ERAS.map((era, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`tactile-btn touch-manipulation text-left px-3.5 py-3 rounded-2xl border-2 border-[#171717] transition-all ${
                active
                  ? 'bg-[#1E4AD8] text-white shadow-[4px_4px_0_#171717] -translate-y-0.5'
                  : 'bg-white text-[#171717] hover:bg-[#FFEB2B]/40'
              }`}
            >
              <div className="font-mono-tech text-[10px] font-bold opacity-75">{era.years}</div>
              <div className="font-extrabold text-sm sm:text-base mt-0.5">{era.era}</div>
            </button>
          );
        })}
      </div>

      {/* Collage Detail + 3-Metric Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5 bg-[#171717] text-[#FAF8F3] rounded-[1.75rem] p-5 relative overflow-hidden">
          <div
            className="w-24 h-24 rounded-full absolute -top-8 -right-8 opacity-30"
            style={{ backgroundColor: current.accent }}
          />
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-[#171717] mb-2"
            style={{ backgroundColor: current.accent }}
          >
            {current.hallmark}
          </span>
          <h4 className="font-editorial font-black text-2xl mb-1">{current.era}</h4>
          <p className="font-mono-tech text-xs text-[#FFEB2B] mb-3">{current.composers}</p>
          <p className="text-xs sm:text-sm leading-relaxed text-[#FAF8F3]/85">{current.detail}</p>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {[
            { label: '声部织体密度', value: current.textureDensity, color: '#1E4AD8', note: '复调交织与配器层数' },
            { label: '乐团编制规模', value: current.orchestraSize, color: '#F2353C', note: '从 20 人宫廷乐队到百人交响' },
            { label: '调性自由度', value: current.tonalFreedom, color: '#00A66C', note: '突破大小调中心引力' },
          ].map((metric) => (
            <div key={metric.label} className="bg-white rounded-2xl p-3.5 border-2 border-[#171717]">
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <span className="font-extrabold text-sm">{metric.label}</span>
                <span className="font-mono-tech text-xs font-extrabold" style={{ color: metric.color }}>
                  {metric.value} / 100
                </span>
              </div>
              <div className="h-3.5 rounded-full bg-[#171717]/10 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${metric.value}%`, backgroundColor: metric.color }}
                />
              </div>
              <div className="text-[11px] text-[#171717]/60 mt-1">{metric.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== CH 02: JAZZ ANATOMY & IMPROV CYCLE ==================== */
export function JazzAnatomyChart() {
  const [selectedEra, setSelectedEra] = useState(3); // Cool / Modal default
  const [selectedStage, setSelectedStage] = useState(1); // Solo Choruses default
  const era = JAZZ_ERAS[selectedEra];
  const stage = JAZZ_IMPROV_STAGES[selectedStage];

  return (
    <div className="space-y-5">
      {/* Top: 6-Era Jazz Evolution Strip */}
      <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.2rem] p-5 sm:p-7 border-2 border-[#171717] shadow-[8px_8px_0_rgba(23,23,23,0.2)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#B45309]">
              CHART 02A · 爵士六代基因谱系
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
              从港口铜管到午夜调式留白
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#171717] text-[#FFCB1F] font-mono-tech text-xs font-extrabold">
            {era.bpm}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-5">
          {JAZZ_ERAS.map((item, idx) => {
            const active = idx === selectedEra;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedEra(idx)}
                className={`tactile-btn touch-manipulation p-3 rounded-2xl border-2 border-[#171717] text-left transition-all ${
                  active
                    ? 'bg-[#171717] text-[#FFCB1F] shadow-[3px_3px_0_#F2353C] -translate-y-0.5'
                    : 'bg-white text-[#171717] hover:bg-[#FFCB1F]/40'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono-tech font-bold">
                  <span>{item.decade}</span>
                  <span>{item.icon}</span>
                </div>
                <div className="font-extrabold text-xs sm:text-sm mt-1 leading-tight">{item.name}</div>
              </button>
            );
          })}
        </div>

        <div className="bg-[#FFCB1F]/35 rounded-2xl p-4 sm:p-5 border-2 border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#171717] text-white text-[11px] font-bold mb-1.5">
              核心标记 · {era.keyTrait}
            </span>
            <p className="text-sm sm:text-base font-medium leading-relaxed text-[#171717]">
              {era.desc}
            </p>
          </div>
          <div className="shrink-0 font-display font-extrabold text-4xl sm:text-5xl text-[#171717]/20 select-none">
            {era.decade}
          </div>
        </div>
      </div>

      {/* Bottom: Live Improv Rotation Axis */}
      <div className="bg-[#171717] text-[#FAF8F3] rounded-[2.2rem] p-5 sm:p-7 border-2 border-[#171717] shadow-[8px_8px_0_rgba(23,23,23,0.18)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#FFCB1F]">
              CHART 02B · 现场即兴轮转结构轴
            </span>
            <h3 className="font-editorial font-black text-2xl mt-0.5">
              一首爵士乐现场究竟怎样接力？
            </h3>
          </div>
          <span className="font-mono-tech text-xs text-white/65">点击任意环节拆解舞台暗号</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-5">
          {JAZZ_IMPROV_STAGES.map((st, idx) => {
            const active = idx === selectedStage;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => setSelectedStage(idx)}
                className={`tactile-btn touch-manipulation rounded-2xl p-3.5 text-left border-2 transition-all ${
                  active
                    ? 'border-[#FFCB1F] bg-[#FAF8F3] text-[#171717] -translate-y-0.5'
                    : 'border-white/20 bg-white/8 text-white hover:bg-white/15'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="w-6 h-6 rounded-full text-[11px] font-mono-tech font-extrabold inline-flex items-center justify-center text-white"
                    style={{ backgroundColor: st.color }}
                  >
                    {st.step}
                  </span>
                  <span className="font-mono-tech text-[10px] opacity-70">{st.bars}</span>
                </div>
                <div className="font-extrabold text-sm">{st.label}</div>
                <div className="font-mono-tech text-[10px] opacity-65 mt-0.5">{st.en}</div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl p-4 bg-white/10 border border-white/15 flex items-start gap-3">
          <span
            className="shrink-0 px-2.5 py-1 rounded-full text-xs font-extrabold text-white"
            style={{ backgroundColor: stage.color }}
          >
            {stage.step} · {stage.label}
          </span>
          <p className="text-xs sm:text-sm leading-relaxed text-white/90">{stage.role}</p>
        </div>
      </div>
    </div>
  );
}

/* ==================== CH 03: ROCK SUBGENRE 2D SCATTER MATRIX ==================== */
export function RockSubgenreMap() {
  const [activeId, setActiveId] = useState<string>('hard-rock');
  const current = ROCK_SUBGENRES.find((r) => r.id === activeId) ?? ROCK_SUBGENRES[0];

  return (
    <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[8px_8px_0_rgba(23,23,23,0.25)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#F2353C]">
            CHART 03 · 摇滚支流二维散点矩阵
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
            横轴看编曲野心，纵轴看失真烈度
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#171717] text-[#FFEB2B] font-mono-tech text-xs font-extrabold">
          CLICK ANY NODE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Interactive 2D Coordinate SVG */}
        <div className="lg:col-span-7 bg-[#171717] rounded-[1.75rem] p-3 sm:p-4 border-2 border-[#171717]">
          <svg viewBox="0 0 420 290" className="w-full h-auto block" role="img" aria-label="摇滚支流二维散点图">
            {/* Subtle quadrant lines */}
            <line x1="52" y1="244" x2="392" y2="244" stroke="#FAF8F3" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1="52" y1="24" x2="52" y2="244" stroke="#FAF8F3" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1="222" y1="24" x2="222" y2="244" stroke="#FAF8F3" strokeOpacity="0.14" strokeDasharray="4 4" />
            <line x1="52" y1="134" x2="392" y2="134" stroke="#FAF8F3" strokeOpacity="0.14" strokeDasharray="4 4" />

            {/* Axis Labels */}
            <text x="222" y="274" textAnchor="middle" fill="#FFEB2B" fontSize="11" fontWeight="700">
              编曲结构复杂度 →
            </text>
            <text
              x="18"
              y="134"
              textAnchor="middle"
              fill="#FFEB2B"
              fontSize="11"
              fontWeight="700"
              transform="rotate(-90 18 134)"
            >
              能量与失真烈度 →
            </text>

            {/* Subgenre Nodes */}
            {ROCK_SUBGENRES.map((node) => {
              const cx = 52 + (node.x / 100) * 330;
              const cy = 244 - (node.y / 100) * 206;
              const isSelected = node.id === activeId;
              return (
                <g
                  key={node.id}
                  onClick={() => setActiveId(node.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle cx={cx} cy={cy} r="28" fill={node.color} fillOpacity="0.28" />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 17 : 13}
                    fill={node.color}
                    stroke="#FAF8F3"
                    strokeWidth={isSelected ? 3 : 2}
                  />
                  <text
                    x={cx}
                    y={cy + 30}
                    textAnchor="middle"
                    fill="#FAF8F3"
                    fontSize="11"
                    fontWeight="800"
                  >
                    {node.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Info Collage Card + Mobile Quick Selector */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {ROCK_SUBGENRES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setActiveId(r.id)}
                className={`tactile-btn touch-manipulation px-3 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#171717] ${
                  r.id === activeId ? 'text-white shadow-[3px_3px_0_#171717]' : 'bg-white text-[#171717]'
                }`}
                style={r.id === activeId ? { backgroundColor: r.color } : undefined}
              >
                {r.name}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-[1.5rem] p-5 border-2 border-[#171717] shadow-[5px_5px_0_#171717]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-editorial font-black text-2xl">{current.name}</span>
              <span className="font-mono-tech text-[11px] font-bold text-[#171717]/55">{current.en}</span>
            </div>
            <p className="font-mono-tech text-xs font-bold text-[#F2353C] mb-3">{current.bands}</p>
            <p className="text-sm leading-relaxed text-[#171717]/85 mb-4">{current.desc}</p>
            <div className="px-3 py-2 rounded-xl bg-[#FFEB2B]/60 border border-[#171717] text-xs font-bold">
              声学签名：{current.signature}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== CH 04: POP ENERGY CURVE + HIP-HOP SAMPLE LINEAGE ==================== */
export function PopStructureChart() {
  const [activeIdx, setActiveIdx] = useState(3); // Chorus 1
  const current = POP_STRUCTURE_CURVE[activeIdx];

  return (
    <div className="space-y-5">
      <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[8px_8px_0_rgba(23,23,23,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#8E3CC8]">
              CHART 04A · 三分钟金曲能量与配器层数图
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
              点击任意段落，拆解流行副歌的钩子工程
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#FF5AA5] border-2 border-[#171717] text-xs font-extrabold">
            {current.sec} · {current.layers} 层配器
          </span>
        </div>

        {/* Interactive Bar / Energy Skyline */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-3 items-end h-44 sm:h-52 pt-4 px-2 sm:px-4 bg-[#171717] rounded-[1.5rem] pb-3 mb-5">
          {POP_STRUCTURE_CURVE.map((pt, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={pt.sec}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="touch-manipulation h-full flex flex-col justify-end items-center group focus:outline-none"
              >
                <span className="font-mono-tech text-[10px] font-bold text-white/75 mb-1">
                  {pt.energy}%
                </span>
                <div
                  className="w-full rounded-t-xl transition-all duration-300 border-2"
                  style={{
                    height: `${Math.max(pt.energy * 0.72, 22)}%`,
                    backgroundColor: active ? '#FFEB2B' : idx === 3 || idx === 6 ? '#FF5AA5' : '#8E3CC8',
                    borderColor: active ? '#FFFFFF' : 'transparent',
                  }}
                />
                <span className="font-mono-tech text-[9px] sm:text-[11px] font-bold text-white mt-1.5 truncate max-w-full">
                  {pt.sec}
                </span>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-extrabold text-base sm:text-lg text-[#8E3CC8]">{current.section}</div>
            <p className="text-sm text-[#171717]/85 mt-1 leading-relaxed">{current.hookNote}</p>
          </div>
          <div className="shrink-0 flex items-center gap-1.5">
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className="w-2.5 h-7 rounded-full border border-[#171717]"
                style={{ backgroundColor: i < current.layers ? '#FF5AA5' : '#EFECE3' }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Hip-Hop Sampling Lineage Collage Cards */}
      <div className="bg-[#171717] text-white rounded-[2rem] p-5 sm:p-7 border-2 border-[#171717]">
        <div className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#FFEB2B] mb-1">
          CHART 04B · 嘻哈采样溯源连线
        </div>
        <h4 className="font-editorial font-black text-2xl mb-4">老唱片怎样在采样器里获得第二次生命</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {HIPHOP_SAMPLE_LINEAGE.map((item) => (
            <div
              key={item.source}
              className="rounded-2xl p-4 bg-white/10 border border-white/15 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="text-xs font-mono-tech text-white/60">老唱片母带</div>
                <div className="font-extrabold text-sm mt-0.5">{item.source}</div>
              </div>
              <div
                className="px-3 py-1.5 rounded-xl text-[#171717] text-xs font-extrabold"
                style={{ backgroundColor: item.color }}
              >
                ✂️ {item.technique}
              </div>
              <div>
                <div className="text-[11px] font-mono-tech text-white/60">当代重生</div>
                <div className="text-xs font-bold text-white/95 mt-0.5">{item.modern}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== CH 05: WORLD MUSIC ATLAS ==================== */
export function WorldMusicAtlas() {
  const [activeId, setActiveId] = useState(WORLD_MUSIC_REGIONS[0].id);
  const current = WORLD_MUSIC_REGIONS.find((r) => r.id === activeId) ?? WORLD_MUSIC_REGIONS[0];

  return (
    <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[8px_8px_0_rgba(23,23,23,0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#00A66C]">
            CHART 05 · 五大世界音乐文化区图谱
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
            走出十二平均律，听见地球的五种声学语法
          </h3>
        </div>
        <span
          className="px-3 py-1 rounded-full border-2 border-[#171717] text-xs font-extrabold"
          style={{ backgroundColor: current.accent }}
        >
          {current.badge}
        </span>
      </div>

      {/* 5 Cultural Zone Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {WORLD_MUSIC_REGIONS.map((zone) => {
          const active = zone.id === activeId;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setActiveId(zone.id)}
              className={`tactile-btn touch-manipulation px-4 py-2.5 rounded-full border-2 border-[#171717] text-xs sm:text-sm font-extrabold transition-all ${
                active
                  ? 'bg-[#171717] text-white shadow-[4px_4px_0_#00A66C] -translate-y-0.5'
                  : 'bg-white text-[#171717] hover:bg-[#FFEB2B]/50'
              }`}
            >
              {zone.region}
            </button>
          );
        })}
      </div>

      {/* Zine Collage Spec Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          className="rounded-[1.75rem] p-5 border-2 border-[#171717] flex flex-col justify-between"
          style={{ backgroundColor: current.accent }}
        >
          <div className="font-mono-tech text-xs font-extrabold tracking-widest opacity-80">
            {current.en}
          </div>
          <div className="my-4">
            <h4 className="font-editorial font-black text-3xl leading-tight">{current.region}</h4>
          </div>
          <div className="text-xs font-extrabold bg-white/85 rounded-xl px-3 py-2 border border-[#171717]">
            代表乐器：{current.instruments}
          </div>
        </div>

        <div className="md:col-span-2 bg-white rounded-[1.75rem] p-5 sm:p-6 border-2 border-[#171717] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#171717]/20">
              <div className="font-mono-tech text-[10px] font-bold text-[#00A66C] uppercase">音律与节奏系统</div>
              <div className="font-extrabold text-sm mt-1">{current.tuning}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#171717]/20">
              <div className="font-mono-tech text-[10px] font-bold text-[#1E4AD8] uppercase">核心审美坐标</div>
              <div className="font-extrabold text-sm mt-1">{current.aesthetic}</div>
            </div>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#171717]/88">{current.detail}</p>
        </div>
      </div>
    </div>
  );
}

/* ==================== CH 06: ELECTRONIC & SCREEN SOUND MATRIX ==================== */
export function ScreenSoundChart() {
  const [activeId, setActiveId] = useState(SCREEN_SOUND_SCHOOLS[2].id);
  const current = SCREEN_SOUND_SCHOOLS.find((s) => s.id === activeId) ?? SCREEN_SOUND_SCHOOLS[0];

  return (
    <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[8px_8px_0_rgba(23,23,23,0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <span className="font-mono-tech text-[11px] font-extrabold uppercase tracking-widest text-[#0088E8]">
            CHART 06 · 电子音乐与银幕配乐四大学派
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-0.5">
            当音色成为雕塑，声音如何包裹画面
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171717] text-[#C8F93B] font-mono-tech text-xs font-extrabold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{current.bpm}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {SCREEN_SOUND_SCHOOLS.map((school) => {
          const active = school.id === activeId;
          return (
            <button
              key={school.id}
              type="button"
              onClick={() => setActiveId(school.id)}
              className={`tactile-btn touch-manipulation text-left p-4 rounded-[1.5rem] border-2 border-[#171717] transition-all ${
                active
                  ? 'bg-[#171717] text-white shadow-[4px_4px_0_#0088E8] -translate-y-0.5'
                  : 'bg-white text-[#171717] hover:bg-[#C8F93B]/35'
              }`}
            >
              <span
                className="inline-block w-3 h-3 rounded-full border border-[#171717] mb-2"
                style={{ backgroundColor: school.accent }}
              />
              <div className="font-extrabold text-base">{school.name}</div>
              <div className="font-mono-tech text-[10px] opacity-65 mt-0.5">{school.en}</div>
            </button>
          );
        })}
      </div>

      <div className="bg-[#171717] text-[#FAF8F3] rounded-[1.75rem] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-4 space-y-2">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-extrabold text-[#171717]"
            style={{ backgroundColor: current.accent }}
          >
            核心武器
          </div>
          <div className="font-extrabold text-base sm:text-lg">{current.coreTool}</div>
          <div className="font-mono-tech text-xs text-white/65">代表坐标：{current.example}</div>
        </div>
        <div className="md:col-span-8 md:border-l border-white/15 md:pl-6">
          <p className="text-sm sm:text-base leading-relaxed text-white/90">{current.feature}</p>
        </div>
      </div>
    </div>
  );
}
