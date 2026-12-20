import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Activity,
  Sliders,
  Radio,
  Waves,
  Zap,
} from 'lucide-react';
import {
  ELECTRONIC_TRACKS,
  ELECTRONIC_TRACK_ORDER,
  ELECTRONIC_WAVES,
  SYNTH_PRESETS,
  type ElectronicTrack,
  type ElectronicWaveId,
} from './electronicData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';
import {
  activateSource,
  audioState,
  markSourceStopped,
  registerStopHandler,
} from '../../lib/audioEngine';

/* ==================== SHARED: REAL ELECTRONIC MASTER CARD ==================== */
export function ElectronicTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: ElectronicTrack | undefined = ELECTRONIC_TRACKS[trackId];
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
      className={`bg-[#F1F3F5] text-[#06283D] rounded-[1.5rem] border-2 border-[#06283D] shadow-[5px_5px_0_#06283D] flex flex-col justify-between transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#B8F200]' : ''}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#06283D]"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {track.waveLabel}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#06283D] text-[#B8F200] font-mono-tech text-[10px] font-bold">
                {track.bpm} BPM
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#06283D]/65">
                {track.year}
              </span>
            </div>
            <h4 className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.title}
            </h4>
            <p className="font-mono-tech text-[11px] text-[#06283D]/65 truncate">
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
            className={`w-12 h-12 rounded-xl border-2 border-[#06283D] object-cover shrink-0 shadow-[2px_2px_0_#06283D] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
          />
        </div>

        <p className="text-xs font-extrabold text-[#FF006E] mb-2">
          {track.artist} · {track.album}
        </p>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#06283D]/8 text-[11px] font-mono-tech font-bold text-[#06283D] mb-2.5 max-w-full">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{track.cueTime}</span>
        </div>

        <p className="text-xs sm:text-[13px] leading-relaxed text-[#06283D]/85 mb-4">
          {track.listeningNote}
        </p>
      </div>

      <div className="space-y-2 pt-3 border-t border-dashed border-[#06283D]/25">
        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: track.id,
              title: track.title,
              artist: track.artist,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.waveLabel,
            })
          }
          className={`tactile-btn w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm border-2 border-[#06283D] touch-manipulation ${
            isPlaying
              ? 'bg-[#FF006E] text-[#F1F3F5]'
              : 'bg-[#06283D] text-[#B8F200] hover:bg-[#0B3B59]'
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
              停止播放 · {Math.floor(playback.currentTime)}s / {Math.floor(playback.duration)}s
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              播放 30s 官方原声
            </>
          )}
        </button>

        {isPlaying && (
          <div className="w-full h-1.5 rounded-full bg-[#06283D]/15 overflow-hidden">
            <div
              className="h-full bg-[#FF006E] transition-all duration-150"
              style={{ width: `${playback.progress}%` }}
            />
          </div>
        )}

        {isError && playback.errorMsg && (
          <p className="text-[11px] font-bold text-[#FF006E] leading-snug">
            {playback.errorMsg}
          </p>
        )}

        <div className="flex items-center gap-2 text-[11px] font-mono-tech font-bold">
          <a
            href={biliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-white border border-[#06283D]/30 hover:border-[#06283D] text-[#06283D]"
          >
            B站现场 <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-white border border-[#06283D]/30 hover:border-[#06283D] text-[#06283D]"
          >
            YouTube <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== 1. COVER SAMPLER (client:load, compact) ==================== */
export function ElectronicCoverSampler() {
  const playback = useStore(realTrackState);
  const featuredIds = [
    'kraftwerk-the-model',
    'daft-punk-around-the-world',
    'fred-again-delilah',
  ];

  return (
    <div className="mt-6 bg-[#06283D] text-[#F1F3F5] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#06283D] shadow-[6px_6px_0_#B8F200]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold text-[#B8F200] tracking-wider uppercase">
          <Radio className="w-3.5 h-3.5" />
          PATCHBAY SAMPLER · 三代电流速听
        </span>
        <span className="font-mono-tech text-[10px] text-[#F1F3F5]/70">
          1978 → 1997 → 2022
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {featuredIds.map((id) => {
          const t = ELECTRONIC_TRACKS[id];
          if (!t) return null;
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
                  genreLabel: t.waveLabel,
                })
              }
              className={`tactile-btn text-left p-2.5 rounded-xl border-2 transition-all flex items-center gap-2.5 touch-manipulation ${
                isPlaying
                  ? 'bg-[#B8F200] text-[#06283D] border-[#B8F200]'
                  : 'bg-white/10 text-[#F1F3F5] border-white/25 hover:border-[#B8F200]'
              }`}
            >
              <img
                src={t.artworkUrl}
                alt={t.title}
                loading="lazy"
                decoding="async"
                width={96}
                height={96}
                className="w-10 h-10 rounded-lg object-cover border border-white/30 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="font-mono-tech text-[10px] opacity-75">
                  {t.year} · {t.bpm} BPM
                </div>
                <div className="font-extrabold text-xs truncate">{t.title}</div>
                <div className="text-[11px] opacity-80 truncate">{t.artist}</div>
              </div>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  isPlaying ? 'bg-[#06283D] text-[#B8F200]' : 'bg-[#FF006E] text-white'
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

/* ==================== 2. ADSR + LOWPASS FILTER OSCILLOSCOPE (#e-anatomy) ==================== */
const SYNTH_SCOPE_SOURCE_ID = 'issue19-synth-scope-demo';

export function SynthFilterScope() {
  const [presetId, setPresetId] = useState<string>(SYNTH_PRESETS[0].id);
  const [waveform, setWaveform] = useState<'sawtooth' | 'square' | 'triangle'>(SYNTH_PRESETS[0].waveform);
  const [attack, setAttack] = useState(SYNTH_PRESETS[0].attack);
  const [decay, setDecay] = useState(SYNTH_PRESETS[0].decay);
  const [sustain, setSustain] = useState(SYNTH_PRESETS[0].sustain);
  const [release, setRelease] = useState(SYNTH_PRESETS[0].release);
  const [cutoff, setCutoff] = useState(SYNTH_PRESETS[0].cutoff);
  const [resonance, setResonance] = useState(SYNTH_PRESETS[0].resonance);
  const [demoActive, setDemoActive] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const playback = useStore(realTrackState);

  const activePreset = useMemo(
    () => SYNTH_PRESETS.find((p) => p.id === presetId) ?? SYNTH_PRESETS[0],
    [presetId]
  );

  const stopDemo = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setDemoActive(false);
  };

  useEffect(() => {
    registerStopHandler(SYNTH_SCOPE_SOURCE_ID, () => {
      stopDemo();
    });
    return () => {
      stopDemo();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const applyPreset = (id: string) => {
    const p = SYNTH_PRESETS.find((item) => item.id === id);
    if (!p) return;
    setPresetId(p.id);
    setWaveform(p.waveform);
    setAttack(p.attack);
    setDecay(p.decay);
    setSustain(p.sustain);
    setRelease(p.release);
    setCutoff(p.cutoff);
    setResonance(p.resonance);
  };

  const triggerPureSynthDemo = () => {
    if (typeof window === 'undefined') return;
    stopDemo();

    activateSource(SYNTH_SCOPE_SOURCE_ID, {
      label: `纯声学参数演示 · ${activePreset.name}`,
      emotion: `${Math.round(cutoff)} Hz · Q ${resonance.toFixed(1)}`,
      color: '#B8F200',
    });

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = waveform;
    osc.frequency.setValueAtTime(activePreset.noteHz, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.max(180, cutoff * 0.45), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(200, cutoff), now + attack + 0.05);
    filter.frequency.exponentialRampToValueAtTime(Math.max(180, cutoff * 0.6), now + attack + decay + 0.25);
    filter.Q.setValueAtTime(resonance, now);

    const vol = Math.max(0.05, Math.min(0.32, (audioState.get().volume / 100) * 0.28));
    const holdTime = 0.28;
    const totalDur = attack + decay + holdTime + release;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + attack);
    gain.gain.linearRampToValueAtTime(Math.max(0.001, vol * sustain), now + attack + decay);
    gain.gain.setValueAtTime(Math.max(0.001, vol * sustain), now + attack + decay + holdTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + totalDur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + totalDur + 0.04);

    setDemoActive(true);
    timerRef.current = window.setTimeout(() => {
      setDemoActive(false);
      markSourceStopped(SYNTH_SCOPE_SOURCE_ID);
    }, Math.ceil((totalDur + 0.08) * 1000));
  };

  /* Build SVG path for ADSR envelope (viewBox 0 0 320 120) */
  const adsrPath = useMemo(() => {
    const padX = 14;
    const baseY = 104;
    const topY = 16;
    const totalW = 292;
    const holdW = 54;
    const totalTime = attack + decay + release + 0.35;
    const aX = padX + (attack / totalTime) * (totalW - holdW);
    const dX = aX + (decay / totalTime) * (totalW - holdW);
    const sY = baseY - sustain * (baseY - topY);
    const sEndX = dX + holdW;
    const rX = Math.min(padX + totalW, sEndX + (release / totalTime) * (totalW - holdW));

    return {
      line: `M ${padX} ${baseY} L ${aX.toFixed(1)} ${topY} L ${dX.toFixed(1)} ${sY.toFixed(1)} L ${sEndX.toFixed(1)} ${sY.toFixed(1)} L ${rX.toFixed(1)} ${baseY}`,
      area: `M ${padX} ${baseY} L ${aX.toFixed(1)} ${topY} L ${dX.toFixed(1)} ${sY.toFixed(1)} L ${sEndX.toFixed(1)} ${sY.toFixed(1)} L ${rX.toFixed(1)} ${baseY} Z`,
      points: [
        { x: aX, y: topY, label: 'A' },
        { x: dX, y: sY, label: 'D' },
        { x: sEndX, y: sY, label: 'S' },
        { x: rX, y: baseY, label: 'R' },
      ],
    };
  }, [attack, decay, sustain, release]);

  /* Build SVG path for Lowpass Filter Frequency Response (viewBox 0 0 320 120) */
  const filterPath = useMemo(() => {
    const padX = 14;
    const w = 292;
    const baseY = 104;
    const midY = 58;
    const minFreq = 100;
    const maxFreq = 12000;
    const logMin = Math.log10(minFreq);
    const logMax = Math.log10(maxFreq);

    const pts: string[] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const freq = Math.pow(10, logMin + t * (logMax - logMin));
      const ratio = freq / cutoff;
      const q = Math.max(0.5, resonance);
      const denom = Math.sqrt(Math.pow(1 - ratio * ratio, 2) + Math.pow(ratio / q, 2));
      const mag = 1 / Math.max(0.08, denom);
      const db = Math.max(-28, Math.min(20, 20 * Math.log10(mag)));
      const x = padX + t * w;
      const y = Math.max(12, Math.min(baseY, midY - db * 1.9));
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }

    const cutoffT = (Math.log10(Math.max(minFreq, Math.min(maxFreq, cutoff))) - logMin) / (logMax - logMin);
    const cutoffX = padX + cutoffT * w;
    return {
      line: pts.join(' '),
      area: `${pts.join(' ')} L ${padX + w} ${baseY} L ${padX} ${baseY} Z`,
      cutoffX,
    };
  }, [cutoff, resonance]);

  const linkedTrack = ELECTRONIC_TRACKS[activePreset.linkedTrackId];
  const isLinkedPlaying =
    linkedTrack && playback.activeTrackId === linkedTrack.id && playback.status === 'playing';

  return (
    <div className="bg-[#06283D] text-[#F1F3F5] rounded-[2rem] p-5 sm:p-7 border-2 border-[#06283D] shadow-[8px_8px_0_#FF006E]">
      {/* Header & Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/15">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold text-[#B8F200] tracking-widest uppercase">
            <Activity className="w-4 h-4" />
            MODULAR SCOPE · ADSR × 低通滤波器示波器
          </div>
          <p className="text-xs sm:text-sm text-[#F1F3F5]/80 mt-1">
            拖动旋钮观察包络与截止曲线变化，点击右侧按钮听一次单音参数变化，或直接对照真实母带。
          </p>
        </div>

        <button
          type="button"
          onClick={triggerPureSynthDemo}
          className={`tactile-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm border-2 border-[#B8F200] touch-manipulation ${
            demoActive
              ? 'bg-[#FF006E] text-white border-[#FF006E]'
              : 'bg-[#B8F200] text-[#06283D]'
          }`}
        >
          <Zap className="w-4 h-4" />
          {demoActive ? '声波触发中…' : '纯声学参数演示（单音）'}
        </button>
      </div>

      {/* 4 Preset Patch Buttons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6">
        {SYNTH_PRESETS.map((p) => {
          const active = p.id === presetId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className={`text-left p-3 rounded-2xl border-2 transition-all touch-manipulation ${
                active
                  ? 'bg-[#B8F200] text-[#06283D] border-[#B8F200] shadow-[3px_3px_0_#FF006E]'
                  : 'bg-white/8 text-[#F1F3F5] border-white/20 hover:border-[#B8F200]'
              }`}
            >
              <div className="font-extrabold text-xs sm:text-sm">{p.name}</div>
              <div className={`font-mono-tech text-[10px] mt-0.5 ${active ? 'text-[#06283D]/75' : 'text-white/65'}`}>
                {p.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Dual Live SVG Oscilloscopes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* ADSR Envelope SVG */}
        <div className="bg-[#041B29] rounded-2xl p-4 border border-[#B8F200]/35">
          <div className="flex items-center justify-between text-[11px] font-mono-tech mb-2">
            <span className="text-[#B8F200] font-bold">ADSR ENVELOPE · 包络形状</span>
            <span className="text-white/65">
              A:{Math.round(attack * 1000)}ms · R:{Math.round(release * 1000)}ms
            </span>
          </div>
          <svg viewBox="0 0 320 120" className="w-full h-32 block" role="img" aria-label="ADSR envelope curve">
            <line x1="14" y1="104" x2="306" y2="104" stroke="rgba(241,243,245,0.2)" strokeDasharray="3 3" />
            <line x1="14" y1="60" x2="306" y2="60" stroke="rgba(241,243,245,0.12)" strokeDasharray="3 3" />
            <path d={adsrPath.area} fill="rgba(184,242,0,0.18)" />
            <path d={adsrPath.line} fill="none" stroke="#B8F200" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {adsrPath.points.map((pt) => (
              <g key={pt.label}>
                <circle cx={pt.x} cy={pt.y} r="4.5" fill="#FF006E" stroke="#F1F3F5" strokeWidth="1.5" />
                <text x={pt.x} y={Math.max(12, pt.y - 8)} fill="#F1F3F5" fontSize="9" textAnchor="middle" fontFamily="monospace">
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Lowpass Filter Curve SVG */}
        <div className="bg-[#041B29] rounded-2xl p-4 border border-[#FF006E]/45">
          <div className="flex items-center justify-between text-[11px] font-mono-tech mb-2">
            <span className="text-[#FF006E] font-bold">LOWPASS FILTER · 截止与共鸣</span>
            <span className="text-white/65">
              Cutoff {Math.round(cutoff)} Hz · Q {resonance.toFixed(1)}
            </span>
          </div>
          <svg viewBox="0 0 320 120" className="w-full h-32 block" role="img" aria-label="Lowpass filter response curve">
            <line x1="14" y1="58" x2="306" y2="58" stroke="rgba(241,243,245,0.15)" strokeDasharray="3 3" />
            <line x1={filterPath.cutoffX} y1="12" x2={filterPath.cutoffX} y2="104" stroke="#B8F200" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d={filterPath.area} fill="rgba(255,0,110,0.2)" />
            <path d={filterPath.line} fill="none" stroke="#FF006E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x={Math.min(285, Math.max(36, filterPath.cutoffX))} y="115" fill="#B8F200" fontSize="9" textAnchor="middle" fontFamily="monospace">
              fc {Math.round(cutoff)}Hz
            </text>
          </svg>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-5">
        <label className="bg-white/6 rounded-xl p-3 border border-white/15 block">
          <div className="flex justify-between text-xs font-mono-tech mb-1.5">
            <span>Cutoff 截止频率</span>
            <span className="text-[#B8F200] font-bold">{Math.round(cutoff)} Hz</span>
          </div>
          <input
            type="range"
            min={220}
            max={7500}
            step={20}
            value={cutoff}
            onChange={(e) => setCutoff(Number(e.target.value))}
            className="w-full accent-[#B8F200] cursor-pointer"
          />
        </label>

        <label className="bg-white/6 rounded-xl p-3 border border-white/15 block">
          <div className="flex justify-between text-xs font-mono-tech mb-1.5">
            <span>Resonance 共鸣 Q</span>
            <span className="text-[#FF006E] font-bold">{resonance.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={0.6}
            max={15}
            step={0.2}
            value={resonance}
            onChange={(e) => setResonance(Number(e.target.value))}
            className="w-full accent-[#FF006E] cursor-pointer"
          />
        </label>

        <label className="bg-white/6 rounded-xl p-3 border border-white/15 block">
          <div className="flex justify-between text-xs font-mono-tech mb-1.5">
            <span>Attack 起音时间</span>
            <span className="text-[#B8F200] font-bold">{Math.round(attack * 1000)} ms</span>
          </div>
          <input
            type="range"
            min={0.01}
            max={0.75}
            step={0.01}
            value={attack}
            onChange={(e) => setAttack(Number(e.target.value))}
            className="w-full accent-[#B8F200] cursor-pointer"
          />
        </label>

        <label className="bg-white/6 rounded-xl p-3 border border-white/15 block">
          <div className="flex justify-between text-xs font-mono-tech mb-1.5">
            <span>Decay 衰减</span>
            <span className="text-[#B8F200] font-bold">{Math.round(decay * 1000)} ms</span>
          </div>
          <input
            type="range"
            min={0.05}
            max={0.75}
            step={0.01}
            value={decay}
            onChange={(e) => setDecay(Number(e.target.value))}
            className="w-full accent-[#B8F200] cursor-pointer"
          />
        </label>

        <label className="bg-white/6 rounded-xl p-3 border border-white/15 block">
          <div className="flex justify-between text-xs font-mono-tech mb-1.5">
            <span>Sustain 维持电平</span>
            <span className="text-[#B8F200] font-bold">{Math.round(sustain * 100)}%</span>
          </div>
          <input
            type="range"
            min={0.05}
            max={0.95}
            step={0.05}
            value={sustain}
            onChange={(e) => setSustain(Number(e.target.value))}
            className="w-full accent-[#B8F200] cursor-pointer"
          />
        </label>

        <label className="bg-white/6 rounded-xl p-3 border border-white/15 block">
          <div className="flex justify-between text-xs font-mono-tech mb-1.5">
            <span>Release 释音余韵</span>
            <span className="text-[#B8F200] font-bold">{Math.round(release * 1000)} ms</span>
          </div>
          <input
            type="range"
            min={0.06}
            max={0.95}
            step={0.02}
            value={release}
            onChange={(e) => setRelease(Number(e.target.value))}
            className="w-full accent-[#B8F200] cursor-pointer"
          />
        </label>
      </div>

      {/* Real Recording Counterpart Callout */}
      <div className="bg-[#F1F3F5] text-[#06283D] rounded-2xl p-4 border-2 border-[#B8F200] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="font-mono-tech text-[11px] font-extrabold text-[#FF006E]">
            REAL MASTER REFERENCE · 听真实唱片里的这个手法
          </div>
          <p className="text-xs sm:text-sm font-medium leading-relaxed">{activePreset.note}</p>
        </div>

        {linkedTrack && (
          <button
            type="button"
            onClick={() =>
              toggleRealTrack({
                id: linkedTrack.id,
                title: linkedTrack.title,
                artist: linkedTrack.artist,
                previewUrl: linkedTrack.previewUrl,
                color: linkedTrack.color,
                genreLabel: linkedTrack.waveLabel,
              })
            }
            className={`tactile-btn shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-xs border-2 border-[#06283D] touch-manipulation ${
              isLinkedPlaying ? 'bg-[#FF006E] text-white' : 'bg-[#06283D] text-[#B8F200]'
            }`}
          >
            {isLinkedPlaying ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                停止《{linkedTrack.title}》
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                听原版《{linkedTrack.title}》
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

/* ==================== 3. GENRE & TEMPO LINEAGE MAP (#e-map) ==================== */
export function ElectronicLineageMap() {
  const [activeWaveId, setActiveWaveId] = useState<ElectronicWaveId>('club-birth');
  const activeWave =
    ELECTRONIC_WAVES.find((w) => w.id === activeWaveId) ?? ELECTRONIC_WAVES[0];

  return (
    <div className="space-y-6">
      {/* 5 Wave Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {ELECTRONIC_WAVES.map((w, idx) => {
          const isActive = w.id === activeWaveId;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setActiveWaveId(w.id)}
              className={`tactile-btn text-left p-3.5 rounded-2xl border-2 border-[#06283D] transition-all touch-manipulation ${
                isActive
                  ? 'bg-[#06283D] text-[#B8F200] shadow-[4px_4px_0_#FF006E] -translate-y-0.5'
                  : 'bg-[#F1F3F5] text-[#06283D] hover:bg-white'
              }`}
            >
              <div className="font-mono-tech text-[10px] font-bold opacity-75">
                0{idx + 1} · {w.period}
              </div>
              <div className="font-editorial font-black text-sm sm:text-base mt-0.5 leading-tight">
                {w.title}
              </div>
              <div className="font-mono-tech text-[10px] mt-1 font-bold opacity-80">
                {w.bpmRange}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Wave Details + Real Tracks */}
      <div className="bg-[#F1F3F5] text-[#06283D] rounded-[2rem] p-5 sm:p-7 border-2 border-[#06283D] shadow-[7px_7px_0_#06283D]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span
              className="inline-block px-3 py-0.5 rounded-full text-xs font-mono-tech font-extrabold border border-[#06283D] mb-2"
              style={{ backgroundColor: activeWave.accent, color: activeWave.textColor }}
            >
              {activeWave.period} · {activeWave.bpmRange}
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl">
              {activeWave.title}
            </h3>
            <p className="font-mono-tech text-xs text-[#06283D]/70 mt-0.5">
              {activeWave.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {activeWave.coreMachines.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#06283D] text-[#B8F200] font-mono-tech text-[11px] font-bold"
              >
                <Sliders className="w-3 h-3" />
                {m}
              </span>
            ))}
          </div>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#06283D]/90 mb-5">
          {activeWave.summary}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeWave.trackIds.slice(0, 2).map((tid) => (
            <ElectronicTrackCard key={tid} trackId={tid} compact />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== 4. 12-TRACK OFFICIAL MASTER RACK (#e-tracks) ==================== */
export function ElectronicRecordRack() {
  const [filter, setFilter] = useState<'all' | ElectronicWaveId>('all');

  const visibleIds = useMemo(() => {
    if (filter === 'all') return ELECTRONIC_TRACK_ORDER;
    return ELECTRONIC_TRACK_ORDER.filter((id) => ELECTRONIC_TRACKS[id]?.waveId === filter);
  }, [filter]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3.5 py-1.5 rounded-full font-mono-tech text-xs font-extrabold border-2 border-[#06283D] transition-all touch-manipulation ${
            filter === 'all'
              ? 'bg-[#B8F200] text-[#06283D] shadow-[3px_3px_0_#FF006E]'
              : 'bg-white/10 text-[#F1F3F5] border-white/25 hover:border-[#B8F200]'
          }`}
        >
          全部 12 首原声
        </button>
        {ELECTRONIC_WAVES.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setFilter(w.id)}
            className={`px-3.5 py-1.5 rounded-full font-mono-tech text-xs font-extrabold border-2 transition-all touch-manipulation ${
              filter === w.id
                ? 'bg-[#FF006E] text-white border-[#FF006E]'
                : 'bg-white/10 text-[#F1F3F5] border-white/25 hover:border-[#B8F200]'
            }`}
          >
            {w.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleIds.map((id) => (
          <ElectronicTrackCard key={id} trackId={id} />
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 text-xs font-mono-tech text-[#B8F200]/80">
        <Waves className="w-4 h-4 shrink-0" />
        <span>全部十二段试听均来自官方发行母带直连预览，支持顶部悬浮音频条一键静音或切停。</span>
      </div>
    </div>
  );
}
