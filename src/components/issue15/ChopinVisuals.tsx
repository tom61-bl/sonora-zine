import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Volume2,
  Sparkles,
  Disc3,
  Wind,
  Waves,
} from 'lucide-react';
import {
  CHOPIN_TRACKS,
  CHOPIN_TRACK_ORDER,
  CHOPIN_FORMS,
  type ChopinTrack,
  type ChopinFormId,
  type ChopinShelfCategory,
} from './chopinData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

/* ==================== SHARED: REAL MASTER PIANO TRACK CARD ==================== */
export function ChopinTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: ChopinTrack | undefined = CHOPIN_TRACKS[trackId];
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
      className={`bg-[#F8F4EC] text-[#171717] rounded-[1.75rem] border-2 border-[#171717] shadow-[6px_6px_0_rgba(23,23,23,0.22)] flex flex-col justify-between transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#D4A24C]' : ''}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#171717]"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {track.formLabel}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#171717]/65">
                {track.opus} · {track.year}
              </span>
            </div>
            <h4 className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.chineseTitle}
            </h4>
            <p className="font-mono-tech text-[11px] text-[#171717]/60 truncate">
              {track.title}
            </p>
          </div>
          <img
            src={track.artworkUrl}
            alt={`${track.pianist} ${track.title}`}
            loading="lazy"
            decoding="async"
            width={96}
            height={96}
            className={`w-12 h-12 rounded-xl border-2 border-[#171717] object-cover shrink-0 shadow-[2px_2px_0_#171717] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
          />
        </div>

        <p className="text-xs font-bold text-[#1E2A4A] mb-2">{track.pianist}</p>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#1E2A4A]/8 text-[11px] font-mono-tech font-bold text-[#171717] mb-2.5 max-w-full">
          <Clock className="w-3.5 h-3.5 shrink-0 text-[#1E2A4A]" />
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
              title: `${track.chineseTitle} (${track.opus})`,
              artist: track.pianist,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.formLabel,
            })
          }
          className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#171717] font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#171717]"
          style={
            isPlaying || isLoading
              ? { backgroundColor: '#171717', color: '#D4A24C' }
              : { backgroundColor: track.color, color: track.textColor }
          }
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>正在载入大师钢琴实录…</span>
            </>
          ) : isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>
                大师原声播放中 · {Math.floor(playback.currentTime)}s / {Math.round(playback.duration)}s
              </span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>试听大师实录 (30s)</span>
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
          <p className="text-[11px] font-bold text-[#8E2A3B] leading-tight">{playback.errorMsg}</p>
        )}

        <div className="flex gap-1.5">
          <a
            href={biliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#D4A24C]"
          >
            <span>B站完整版</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#171717]/30 text-[#171717] text-[11px] font-bold hover:bg-[#C96F7B] hover:text-white"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== 1. COVER SAMPLER (client:load ONLY) ==================== */
export function ChopinCoverSampler() {
  const playback = useStore(realTrackState);
  const picks = [
    { id: 'nocturne-9-2-rubinstein', label: '降E大调夜曲 · 鲁宾斯坦', bg: '#1E2A4A', fg: '#F8F4EC' },
    { id: 'etude-10-12-pollini', label: '革命练习曲 · 波里尼', bg: '#C96F7B', fg: '#F8F4EC' },
    { id: 'ballade-1-zimerman', label: '第一叙事曲 · 齐默尔曼', bg: '#D4A24C', fg: '#171717' },
  ];

  return (
    <div className="mt-6 bg-[#1E2A4A] text-[#F8F4EC] rounded-[1.8rem] p-4 sm:p-5 border-2 border-[#171717] shadow-[6px_6px_0_#D4A24C]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-extrabold text-[#D4A24C]">
          <Volume2 className="w-4 h-4 shrink-0" />
          <span>CANDLELIGHT SALON · 30秒直听大师真琴</span>
        </div>
        <span className="font-mono-tech text-[10px] text-[#F8F4EC]/70 hidden sm:inline">
          ZERO SYNTH · 100% GRAND PIANO
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {picks.map((item) => {
          const track = CHOPIN_TRACKS[item.id];
          const isCurrent = playback.activeTrackId === track.id;
          const isPlaying = isCurrent && playback.status === 'playing';
          const isLoading = isCurrent && playback.status === 'loading';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                toggleRealTrack({
                  id: track.id,
                  title: `${track.chineseTitle} (${track.opus})`,
                  artist: track.pianist,
                  previewUrl: track.previewUrl,
                  color: track.color,
                  genreLabel: track.formLabel,
                })
              }
              className="tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border-2 border-[#F8F4EC]/85 text-xs font-extrabold transition-all"
              style={
                isPlaying || isLoading
                  ? { backgroundColor: '#F8F4EC', color: '#1E2A4A' }
                  : { backgroundColor: item.bg, color: item.fg }
              }
            >
              {isLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isPlaying ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Play className="w-3 h-3 fill-current" />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 2. FIVE CHOPIN FORMS & MAZURKA ACCENT DIAGRAM ==================== */
export function ChopinFormsExplorer() {
  const [activeId, setActiveId] = useState<ChopinFormId>('mazurka');
  const active = CHOPIN_FORMS.find((f) => f.id === activeId) ?? CHOPIN_FORMS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {CHOPIN_FORMS.map((form) => {
          const selected = form.id === activeId;
          return (
            <button
              key={form.id}
              type="button"
              onClick={() => setActiveId(form.id)}
              className={`tactile-btn touch-manipulation px-4 py-2.5 rounded-full border-2 border-[#171717] text-xs sm:text-sm font-extrabold transition-all ${
                selected ? 'shadow-[4px_4px_0_#171717] -translate-y-0.5' : 'bg-[#F8F4EC] text-[#171717]'
              }`}
              style={selected ? { backgroundColor: form.color, color: form.textColor } : undefined}
            >
              {form.name} · {form.enName}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-[#F8F4EC] text-[#171717] rounded-[2rem] p-5 sm:p-7 border-2 border-[#171717] shadow-[7px_7px_0_#171717] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="px-3 py-1 rounded-full font-mono-tech text-xs font-extrabold border border-[#171717]"
              style={{ backgroundColor: active.color, color: active.textColor }}
            >
              {active.meter}
            </span>
            <span className="font-mono-tech text-xs font-bold text-[#171717]/60">
              CHOPIN GENRE ATLAS
            </span>
          </div>

          <div>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl text-[#1E2A4A]">
              {active.name}
              <span className="ml-2 font-mono-tech text-sm sm:text-base font-bold text-[#C96F7B]">
                {active.enName}
              </span>
            </h3>
            <p className="mt-1.5 font-bold text-sm sm:text-base text-[#171717]/85">
              {active.tagline}
            </p>
          </div>

          {/* Interactive Beat Accent Diagram (Highlights Waltz 1st-beat vs Mazurka 2nd/3rd-beat) */}
          <div className="rounded-2xl bg-[#1E2A4A] text-[#F8F4EC] p-4 border-2 border-[#171717]">
            <div className="flex items-center justify-between text-[11px] font-mono-tech mb-3">
              <span className="text-[#D4A24C] font-extrabold">
                PULSE & ACCENT · 节拍重音落点图
              </span>
              <span className="text-[#F8F4EC]/70">
                {active.id === 'mazurka'
                  ? '反常重音落在第 2 / 3 拍'
                  : active.id === 'waltz'
                    ? '经典重音稳落第 1 拍'
                    : '核心呼吸重音分布'}
              </span>
            </div>

            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${active.totalBeats}, minmax(0, 1fr))` }}>
              {Array.from({ length: active.totalBeats }, (_, idx) => {
                const beatNum = idx + 1;
                const isAccent = active.accentBeats.includes(beatNum);
                return (
                  <div
                    key={beatNum}
                    className={`rounded-xl p-2.5 text-center border-2 transition-all ${
                      isAccent
                        ? 'bg-[#D4A24C] text-[#171717] border-[#F8F4EC] scale-[1.03]'
                        : 'bg-[#F8F4EC]/10 text-[#F8F4EC]/75 border-[#F8F4EC]/20'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px] font-bold opacity-80">
                      BEAT {beatNum}
                    </div>
                    <div className="font-editorial font-black text-base sm:text-lg mt-0.5">
                      {isAccent ? '重音 ★' : '轻拍'}
                    </div>
                  </div>
                );
              })}
            </div>

            {active.id === 'mazurka' && (
              <p className="mt-3 text-xs text-[#F8F4EC]/85 leading-relaxed">
                对照一下圆舞曲：圆舞曲像优雅旋转的<strong>“强-弱-弱”</strong>，玛祖卡却偏要在第二拍或第三拍忽然停顿、跺脚，把波兰民间舞者的倔强与乡愁藏进拍子里。
              </p>
            )}
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-[#171717]/85">
            <div className="p-3.5 rounded-2xl bg-white border border-[#171717]/20">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#C96F7B] mb-1">
                SALON SCENE · 听觉画面
              </div>
              <p>{active.scene}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#171717]/20">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#1E2A4A] mb-1">
                HOW TO LISTEN · 入耳抓手
              </div>
              <p>{active.howToListen}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ChopinTrackCard trackId={active.trackId} />
        </div>
      </div>
    </div>
  );
}

/* ==================== 3. RUBATO & SUSTAIN PEDAL VISUALIZER ==================== */
export function RubatoVisualizer() {
  const [rubato, setRubato] = useState(68); // 0 = metronome, 100 = Parisian salon breath
  const [pedal, setPedal] = useState(62); // 0 = dry staccato, 100 = candlelit overtone wash
  const [phase, setPhase] = useState(0);
  const [animating, setAnimating] = useState(true);
  const playback = useStore(realTrackState);

  useEffect(() => {
    if (!animating) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPhase((prev) => (prev + dt * 0.42) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [animating]);

  // 8 melody notes across 1 phrase: left-hand trunk stays evenly spaced; right-hand branches sway ahead/behind
  const rubatoFactor = rubato / 100;
  const pedalFactor = pedal / 100;
  const baseBeats = [0.08, 0.2, 0.32, 0.44, 0.56, 0.68, 0.8, 0.92];
  const noteHeights = [52, 34, 24, 42, 20, 14, 30, 48];
  const swayOffsets = [0, 0.032, 0.048, 0.015, -0.025, -0.052, -0.028, 0];

  const rhPoints = baseBeats.map((b, i) => {
    const xPct = (b + swayOffsets[i] * rubatoFactor) * 100;
    const y = noteHeights[i];
    return { xPct, y };
  });

  const pathD = rhPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.xPct.toFixed(1)} ${p.y}`)
    .join(' ');

  // Animated playhead position: left-hand linear, right-hand breathes with sin curve
  const lhCursorPct = phase * 100;
  const rhCursorPct = Math.max(
    2,
    Math.min(98, (phase + Math.sin(phase * Math.PI * 2) * 0.055 * rubatoFactor) * 100),
  );

  const rubatoLabel =
    rubato < 20
      ? '节拍器模式：左右手垂直对齐，精准却少了人的呼吸'
      : rubato < 65
        ? '经典沙龙呼吸：左手稳如树干，右手在高音处轻微滞留再补回'
        : '浓烈诗意弹性：乐句顶点深吸一口气，随后如叹息般轻快滑落';

  const pedalLabel =
    pedal < 25
      ? '极浅踏板：颗粒清脆干爽，接近羽管键琴般的线条'
      : pedal < 70
        ? '半踏板润泽：低音和声托出暖光，高音旋律依旧晶莹不糊'
        : '深踩延音踏板：琴弦泛音交融成一层烛光水雾，适合深夜慢板';

  const demoTrack = CHOPIN_TRACKS['nocturne-9-2-rubinstein'];
  const isPlayingDemo =
    playback.activeTrackId === demoTrack.id && playback.status === 'playing';

  return (
    <div className="bg-[#F8F4EC] text-[#171717] rounded-[2rem] p-5 sm:p-7 border-2 border-[#171717] shadow-[8px_8px_0_#171717] space-y-6">
      {/* Header + Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#1E2A4A] text-[#D4A24C] font-mono-tech text-[11px] font-extrabold mb-1.5">
            INTERACTIVE LAB · 树干与枝叶可视化台
          </span>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl text-[#1E2A4A]">
            Rubato 弹性速度与踏板延音对比台
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { name: '机械节拍器', r: 0, p: 15 },
            { name: '玛祖卡摇曳', r: 58, p: 42 },
            { name: '午夜夜曲烛光', r: 85, p: 82 },
          ].map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => {
                setRubato(preset.r);
                setPedal(preset.p);
              }}
              className="tactile-btn touch-manipulation px-3 py-1.5 rounded-full bg-white border-2 border-[#171717] text-[11px] font-extrabold hover:bg-[#D4A24C]"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Stage: Right-Hand Breath Curve vs Left-Hand Steady Trunk */}
      <div className="rounded-[1.5rem] bg-[#1E2A4A] text-[#F8F4EC] p-4 sm:p-6 border-2 border-[#171717] relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-[11px] font-mono-tech">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#D4A24C] font-extrabold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4A24C] inline-block" />
              右手旋律（随风摇曳的枝叶）
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#C96F7B] font-extrabold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C96F7B] inline-block" />
              左手脉搏（扎根大地的树干）
            </span>
          </div>
          <button
            type="button"
            onClick={() => setAnimating((v) => !v)}
            className="px-2.5 py-1 rounded-full bg-[#F8F4EC]/15 hover:bg-[#F8F4EC]/25 text-[#F8F4EC] font-bold"
          >
            {animating ? '暂停呼吸动画' : '继续呼吸动画'}
          </button>
        </div>

        {/* SVG Timeline */}
        <svg
          viewBox="0 0 100 84"
          className="w-full h-44 sm:h-52 overflow-visible"
          role="img"
          aria-label="肖邦 Rubato 右手弹性旋律与左手稳定脉搏对比图"
        >
          {/* Pedal Overtone Halos */}
          {rhPoints.map((pt, idx) => (
            <ellipse
              key={`halo-${idx}`}
              cx={pt.xPct}
              cy={pt.y}
              rx={2 + pedalFactor * 11}
              ry={2 + pedalFactor * 7}
              fill="#D4A24C"
              opacity={0.07 + pedalFactor * 0.22}
            />
          ))}

          {/* Vertical Rubato Elastic Tethers connecting LH trunk to RH branch */}
          {baseBeats.map((b, i) => {
            const lhX = b * 100;
            const rh = rhPoints[i];
            return (
              <line
                key={`tether-${i}`}
                x1={lhX}
                y1={72}
                x2={rh.xPct}
                y2={rh.y}
                stroke="#F8F4EC"
                strokeOpacity={0.28}
                strokeWidth={0.45}
                strokeDasharray="1.2 1.2"
              />
            );
          })}

          {/* Right-Hand Melody Phrase Curve */}
          <path
            d={pathD}
            fill="none"
            stroke="#D4A24C"
            strokeWidth={1.3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right-Hand Notes */}
          {rhPoints.map((pt, idx) => (
            <circle
              key={`rh-${idx}`}
              cx={pt.xPct}
              cy={pt.y}
              r={2.1}
              fill="#D4A24C"
              stroke="#1E2A4A"
              strokeWidth={0.6}
            />
          ))}

          {/* Left-Hand Steady Baseline */}
          <line x1={4} y1={72} x2={96} y2={72} stroke="#C96F7B" strokeWidth={0.9} strokeOpacity={0.6} />
          {baseBeats.map((b, idx) => (
            <circle
              key={`lh-${idx}`}
              cx={b * 100}
              cy={72}
              r={2}
              fill="#C96F7B"
              stroke="#F8F4EC"
              strokeWidth={0.45}
            />
          ))}

          {/* Animated Playhead Cursors */}
          <line
            x1={lhCursorPct}
            y1={64}
            x2={lhCursorPct}
            y2={79}
            stroke="#C96F7B"
            strokeWidth={1.1}
          />
          <line
            x1={rhCursorPct}
            y1={8}
            x2={rhCursorPct}
            y2={58}
            stroke="#D4A24C"
            strokeWidth={1.1}
          />
        </svg>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F8F4EC]/85">
          <span>
            当前左右手时差偏移：<strong className="text-[#D4A24C] font-mono-tech">±{Math.round(rubato * 1.4)} ms</strong>
          </span>
          <span>
            制音器抬起泛音余韵：<strong className="text-[#D4A24C] font-mono-tech">{(0.4 + pedalFactor * 2.8).toFixed(1)} 秒</strong>
          </span>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white p-4 border-2 border-[#171717]">
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="rubato-slider" className="inline-flex items-center gap-1.5 font-extrabold text-sm text-[#1E2A4A]">
              <Wind className="w-4 h-4 text-[#C96F7B]" />
              <span>Rubato 呼吸幅度</span>
            </label>
            <span className="font-mono-tech text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#1E2A4A] text-[#D4A24C]">
              {rubato}%
            </span>
          </div>
          <input
            id="rubato-slider"
            type="range"
            min={0}
            max={100}
            value={rubato}
            onChange={(e) => setRubato(Number(e.target.value))}
            className="w-full accent-[#1E2A4A] cursor-pointer"
          />
          <div className="flex justify-between font-mono-tech text-[10px] text-[#171717]/60 mt-1">
            <span>0% 节拍器</span>
            <span>100% 沙龙呼吸</span>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#171717]/80">{rubatoLabel}</p>
        </div>

        <div className="rounded-2xl bg-white p-4 border-2 border-[#171717]">
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="pedal-slider" className="inline-flex items-center gap-1.5 font-extrabold text-sm text-[#1E2A4A]">
              <Waves className="w-4 h-4 text-[#D4A24C]" />
              <span>制音踏板延音深度</span>
            </label>
            <span className="font-mono-tech text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#D4A24C] text-[#171717]">
              {pedal}%
            </span>
          </div>
          <input
            id="pedal-slider"
            type="range"
            min={0}
            max={100}
            value={pedal}
            onChange={(e) => setPedal(Number(e.target.value))}
            className="w-full accent-[#D4A24C] cursor-pointer"
          />
          <div className="flex justify-between font-mono-tech text-[10px] text-[#171717]/60 mt-1">
            <span>0% 干脆颗粒</span>
            <span>100% 烛光泛音雾</span>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#171717]/80">{pedalLabel}</p>
        </div>
      </div>

      {/* Live Master Reference Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl bg-[#D4A24C]/20 p-4 border-2 border-[#171717]">
        <div className="flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#1E2A4A] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm leading-relaxed text-[#171717]">
            对照真琴验证一下：打开鲁宾斯坦的《降E大调夜曲》，听他如何一边让左手稳稳走路，一边让右手悄悄多停半口气。
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: demoTrack.id,
              title: `${demoTrack.chineseTitle} (${demoTrack.opus})`,
              artist: demoTrack.pianist,
              previewUrl: demoTrack.previewUrl,
              color: demoTrack.color,
              genreLabel: demoTrack.formLabel,
            })
          }
          className="tactile-btn touch-manipulation shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1E2A4A] text-[#D4A24C] border-2 border-[#171717] text-xs font-extrabold"
        >
          {isPlayingDemo ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
          <span>{isPlayingDemo ? '暂停夜曲示范' : '听鲁宾斯坦示范'}</span>
        </button>
      </div>
    </div>
  );
}

/* ==================== 4. 12 MASTER RECORDINGS WALL ==================== */
export function ChopinMasterRecordWall() {
  const [filter, setFilter] = useState<ChopinShelfCategory>('all');

  const tabs: { id: ChopinShelfCategory; label: string }[] = [
    { id: 'all', label: '全部 12 首大师实录' },
    { id: 'lyrical', label: '夜曲与诗意慢板' },
    { id: 'dance', label: '圆舞曲·玛祖卡·谐谑' },
    { id: 'dramatic', label: '练习曲与叙事史诗' },
  ];

  const visibleIds = CHOPIN_TRACK_ORDER.filter((id) => {
    if (filter === 'all') return true;
    return CHOPIN_TRACKS[id]?.shelfCategory === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`tactile-btn touch-manipulation px-4 py-2 rounded-full border-2 border-[#171717] text-xs sm:text-sm font-extrabold transition-all ${
                filter === tab.id
                  ? 'bg-[#D4A24C] text-[#171717] shadow-[3px_3px_0_#171717]'
                  : 'bg-[#F8F4EC] text-[#171717]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[#F8F4EC]/80">
          <Disc3 className="w-4 h-4 text-[#D4A24C]" />
          <span>当前展示 {visibleIds.length} / 12 张大师母带</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleIds.map((id) => (
          <ChopinTrackCard key={id} trackId={id} />
        ))}
      </div>
    </div>
  );
}
