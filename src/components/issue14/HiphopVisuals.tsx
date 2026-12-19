import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  ExternalLink,
  Clock,
  Volume2,
  Sliders,
  Shuffle,
  ArrowRight,
  Disc3,
  Radio,
} from 'lucide-react';
import {
  HIPHOP_TRACKS,
  HIPHOP_TRACK_ORDER,
  SAMPLE_PAIRS,
  type HiphopTrack,
  type TrackRole,
} from './hiphopData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';
import { activateSource, markSourceStopped, registerStopHandler } from '../../lib/audioEngine';

/* ==================== SHARED: REAL RECORDING TRACK CARD ==================== */
export function HiphopTrackCard({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track: HiphopTrack | undefined = HIPHOP_TRACKS[trackId];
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
      className={`bg-[#FAF8F3] text-[#111111] rounded-[1.75rem] border-2 border-[#111111] shadow-[6px_6px_0_#111111] flex flex-col justify-between transition-all ${
        compact ? 'p-4' : 'p-5'
      } ${isPlaying ? 'ring-4 ring-[#FFD43B]' : ''}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border border-[#111111]"
                style={{ backgroundColor: track.color, color: track.textColor }}
              >
                {track.roleLabel}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#111111]/65">
                {track.year} · {track.bpm} BPM
              </span>
            </div>
            <h4 className="font-editorial font-black text-lg sm:text-xl leading-snug">
              {track.title}
            </h4>
            <p className="font-mono-tech text-[11px] text-[#111111]/65 truncate">
              {track.artist} · 《{track.album}》
            </p>
          </div>
          <img
            src={track.artworkUrl}
            alt={`${track.artist} ${track.title}`}
            loading="lazy"
            decoding="async"
            width={96}
            height={96}
            className={`w-14 h-14 rounded-xl border-2 border-[#111111] object-cover shrink-0 shadow-[2px_2px_0_#111111] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
          />
        </div>

        <p className="text-[11px] font-mono-tech font-bold text-[#1C4ED8] mb-2 truncate">
          制作 / 班底：{track.producer}
        </p>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#111111]/8 text-[11px] font-mono-tech font-bold text-[#111111] mb-2.5 max-w-full">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{track.cueTime}</span>
        </div>

        <p className="text-xs sm:text-[13px] leading-relaxed text-[#111111]/85 mb-4">
          {track.listeningNote}
        </p>
      </div>

      <div className="space-y-2 pt-3 border-t border-dashed border-[#111111]/25">
        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: track.id,
              title: track.title,
              artist: track.artist,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.roleLabel,
            })
          }
          className={`tactile-btn w-full py-2.5 px-3.5 rounded-xl border-2 border-[#111111] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors touch-manipulation ${
            isPlaying
              ? 'bg-[#FF5D5D] text-white'
              : 'bg-[#111111] text-[#FFD43B] hover:bg-[#1C4ED8] hover:text-white'
          }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>连接原版母带…</span>
            </>
          ) : isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>停止试听 · {Math.round(playback.currentTime)}s / 30s</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>试听 30s 官方原声</span>
            </>
          )}
        </button>

        {isPlaying && (
          <div className="h-2 w-full rounded-full bg-[#111111]/12 overflow-hidden border border-[#111111]/30">
            <div
              className="h-full bg-[#1C4ED8] transition-all duration-200"
              style={{ width: `${playback.progress}%` }}
            />
          </div>
        )}

        {isError && playback.errorMsg && (
          <p className="text-[11px] font-bold text-[#FF5D5D] leading-snug">{playback.errorMsg}</p>
        )}

        <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech font-bold">
          <a
            href={biliUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#111111]/75 hover:text-[#1C4ED8] underline decoration-dotted"
          >
            <span>B站完整版</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#111111]/75 hover:text-[#FF5D5D] underline decoration-dotted"
          >
            <span>YouTube 原声</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==================== 1. COVER QUICK SAMPLER (client:load) ==================== */
const COVER_PICKS = [
  { id: 'james-brown-funky-drummer', badge: '1970 鼓点源头', label: 'Funky Drummer' },
  { id: 'nas-the-world-is-yours', badge: '1994 爵士采样', label: 'The World Is Yours' },
  { id: 'j-dilla-dont-cry', badge: '2006 碎切革命', label: "Don't Cry" },
];

export function HiphopCoverSampler() {
  const playback = useStore(realTrackState);

  return (
    <div className="mt-6 bg-[#111111] text-[#FAF8F3] rounded-[1.8rem] p-4 sm:p-5 border-2 border-[#111111] shadow-[7px_7px_0_#FFD43B]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-extrabold text-[#FFD43B] tracking-wider uppercase">
          <Volume2 className="w-4 h-4 shrink-0" />
          <span>CRATE PREVIEW · 封面即刻落针</span>
        </div>
        <span className="font-mono-tech text-[10px] text-white/60">100% 官方母带</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {COVER_PICKS.map((pick) => {
          const track = HIPHOP_TRACKS[pick.id];
          if (!track) return null;
          const isCurrent = playback.activeTrackId === track.id;
          const isPlaying = isCurrent && playback.status === 'playing';
          const isLoading = isCurrent && playback.status === 'loading';

          return (
            <button
              key={pick.id}
              type="button"
              onClick={() =>
                toggleRealTrack({
                  id: track.id,
                  title: track.title,
                  artist: track.artist,
                  previewUrl: track.previewUrl,
                  color: track.color,
                  genreLabel: track.roleLabel,
                })
              }
              className={`text-left p-3 rounded-2xl border-2 transition-all touch-manipulation ${
                isPlaying
                  ? 'bg-[#FFD43B] text-[#111111] border-[#FAF8F3] -translate-y-0.5'
                  : 'bg-[#FAF8F3]/10 text-white border-white/25 hover:border-[#FFD43B] hover:bg-[#FAF8F3]/15'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className={`font-mono-tech text-[10px] font-extrabold ${
                    isPlaying ? 'text-[#111111]' : 'text-[#FFD43B]'
                  }`}
                >
                  {pick.badge}
                </span>
                {isLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                ) : isPlaying ? (
                  <Square className="w-3.5 h-3.5 fill-current shrink-0" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                )}
              </div>
              <div className="font-editorial font-black text-sm truncate">{pick.label}</div>
              <div
                className={`font-mono-tech text-[10px] truncate ${
                  isPlaying ? 'text-[#111111]/75' : 'text-white/65'
                }`}
              >
                {track.artist}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 2. INTERACTIVE MPC 4x4 CHOP & SWING LAB ==================== */
interface ChopSlice {
  id: 'A' | 'B' | 'C' | 'D';
  name: string;
  barRange: string;
  color: string;
  textColor: string;
  freq: number;
  bars: number[];
}

const SLICES: Record<'A' | 'B' | 'C' | 'D', ChopSlice> = {
  A: {
    id: 'A',
    name: '切片 A · 钢琴起手',
    barRange: 'Bar 1.1',
    color: '#FFD43B',
    textColor: '#111111',
    freq: 220,
    bars: [38, 72, 92, 64, 48, 84, 56, 36],
  },
  B: {
    id: 'B',
    name: '切片 B · 铜管反拍',
    barRange: 'Bar 1.3',
    color: '#FF5D5D',
    textColor: '#FFFFFF',
    freq: 261.63,
    bars: [50, 96, 82, 44, 70, 90, 62, 40],
  },
  C: {
    id: 'C',
    name: '切片 C · 灵魂人声',
    barRange: 'Bar 2.1',
    color: '#1C4ED8',
    textColor: '#FFFFFF',
    freq: 293.66,
    bars: [44, 62, 78, 95, 86, 58, 42, 68],
  },
  D: {
    id: 'D',
    name: '切片 D · 贝斯收尾',
    barRange: 'Bar 2.3',
    color: '#111111',
    textColor: '#FFD43B',
    freq: 196,
    bars: [88, 66, 52, 40, 74, 82, 54, 30],
  },
};

const CHOP_PRESETS: { label: string; desc: string; order: ('A' | 'B' | 'C' | 'D')[]; swing: number; bpm: number }[] = [
  {
    label: 'Pete Rock 顺切',
    desc: '经典 90s 东岸规整呼吸，56% 微摇摆',
    order: ['A', 'B', 'C', 'D'],
    swing: 56,
    bpm: 88,
  },
  {
    label: 'RZA 倒置重排',
    desc: '把原曲尾巴挪到开头，情绪瞬间变暗',
    order: ['D', 'A', 'C', 'B'],
    swing: 54,
    bpm: 90,
  },
  {
    label: 'J Dilla 醉酒摇摆',
    desc: '66% 高摇摆度 + 无量化滞后军鼓',
    order: ['C', 'A', 'C', 'D'],
    swing: 66,
    bpm: 84,
  },
];

const MPC_PADS: {
  id: string;
  code: string;
  label: string;
  kind: 'slice' | 'drum';
  sliceId?: 'A' | 'B' | 'C' | 'D';
  drumType?: 'kick' | 'snare' | 'hat' | 'rim' | 'clap' | 'bass' | 'vinyl' | 'horn';
  accent: string;
}[] = [
  { id: 'p1', code: 'PAD 13', label: 'CHOP A', kind: 'slice', sliceId: 'A', accent: '#FFD43B' },
  { id: 'p2', code: 'PAD 14', label: 'CHOP B', kind: 'slice', sliceId: 'B', accent: '#FF5D5D' },
  { id: 'p3', code: 'PAD 15', label: 'CHOP C', kind: 'slice', sliceId: 'C', accent: '#1C4ED8' },
  { id: 'p4', code: 'PAD 16', label: 'CHOP D', kind: 'slice', sliceId: 'D', accent: '#111111' },
  { id: 'p5', code: 'PAD 09', label: '808 KICK', kind: 'drum', drumType: 'kick', accent: '#FF5D5D' },
  { id: 'p6', code: 'PAD 10', label: 'CRISP SNR', kind: 'drum', drumType: 'snare', accent: '#FFD43B' },
  { id: 'p7', code: 'PAD 11', label: 'CLOSED HH', kind: 'drum', drumType: 'hat', accent: '#1C4ED8' },
  { id: 'p8', code: 'PAD 12', label: 'OPEN HH', kind: 'drum', drumType: 'rim', accent: '#1C4ED8' },
  { id: 'p9', code: 'PAD 05', label: 'DUST CLAP', kind: 'drum', drumType: 'clap', accent: '#FFD43B' },
  { id: 'p10', code: 'PAD 06', label: 'SUB BASS', kind: 'drum', drumType: 'bass', accent: '#111111' },
  { id: 'p11', code: 'PAD 07', label: 'HORN STAB', kind: 'drum', drumType: 'horn', accent: '#FF5D5D' },
  { id: 'p12', code: 'PAD 08', label: 'VINYL POP', kind: 'drum', drumType: 'vinyl', accent: '#111111' },
  { id: 'p13', code: 'PAD 01', label: 'GHOST SNR', kind: 'drum', drumType: 'rim', accent: '#FFD43B' },
  { id: 'p14', code: 'PAD 02', label: 'BOOM KICK', kind: 'drum', drumType: 'kick', accent: '#FF5D5D' },
  { id: 'p15', code: 'PAD 03', label: 'SWING HAT', kind: 'drum', drumType: 'hat', accent: '#1C4ED8' },
  { id: 'p16', code: 'PAD 04', label: 'CHOP STOP', kind: 'drum', drumType: 'vinyl', accent: '#111111' },
];

const MPC_SOURCE_ID = 'issue14-mpc-grid';

export function SampleChopBoard() {
  const [sliceOrder, setSliceOrder] = useState<('A' | 'B' | 'C' | 'D')[]>(['A', 'B', 'C', 'D']);
  const [swing, setSwing] = useState<number>(62);
  const [bpm, setBpm] = useState<number>(88);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [activePad, setActivePad] = useState<string | null>(null);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);

  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef<number>(0);
  const swingRef = useRef<number>(swing);
  const bpmRef = useRef<number>(bpm);
  const orderRef = useRef<('A' | 'B' | 'C' | 'D')[]>(sliceOrder);

  swingRef.current = swing;
  bpmRef.current = bpm;
  orderRef.current = sliceOrder;

  const ensureCtx = () => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  };

  const triggerToySound = (kind: 'slice' | 'drum', sliceId?: 'A' | 'B' | 'C' | 'D', drumType?: string) => {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === 'slice' && sliceId) {
      const baseFreq = SLICES[sliceId].freq;
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc2.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc2.frequency.setValueAtTime(baseFreq * 1.5, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150, now);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.25);
      osc2.stop(now + 0.25);
      return;
    }

    if (drumType === 'kick' || drumType === 'bass') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(drumType === 'kick' ? 140 : 88, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (drumType === 'snare' || drumType === 'clap' || drumType === 'rim') {
      const bufferSize = Math.floor(ctx.sampleRate * 0.11);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(drumType === 'rim' ? 2400 : 1450, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } else if (drumType === 'horn') {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(349.23, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.23);
    } else {
      const bufferSize = Math.floor(ctx.sampleRate * 0.045);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(drumType === 'vinyl' ? 3200 : 6500, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    }
  };

  const stopLoop = (notify = true) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsLooping(false);
    setCurrentStep(-1);
    if (notify) markSourceStopped(MPC_SOURCE_ID);
  };

  useEffect(() => {
    registerStopHandler(MPC_SOURCE_ID, () => stopLoop(false));
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleNext = () => {
    const step = stepRef.current % 16;
    setCurrentStep(step);

    // Classic boom-bap pattern + 4 chop slices triggered on beats 1, 5, 9, 13
    if (step % 4 === 0) {
      const sliceId = orderRef.current[Math.floor(step / 4)];
      triggerToySound('slice', sliceId);
    }
    if (step === 0 || step === 7 || step === 10) {
      triggerToySound('drum', undefined, 'kick');
    }
    if (step === 4 || step === 12) {
      triggerToySound('drum', undefined, 'snare');
    }
    if (step % 2 === 0 || step === 15) {
      triggerToySound('drum', undefined, 'hat');
    }

    const eighthMs = (60000 / bpmRef.current) / 2;
    const ratio = swingRef.current / 100;
    const isEvenStep = step % 2 === 0;
    const stepMs = isEvenStep ? eighthMs * ratio : eighthMs * (1 - ratio);

    stepRef.current = (step + 1) % 16;
    timerRef.current = window.setTimeout(scheduleNext, Math.max(45, stepMs));
  };

  const toggleLoop = () => {
    if (isLooping) {
      stopLoop(true);
      return;
    }
    activateSource(MPC_SOURCE_ID, {
      label: `MPC 节拍网格 · ${bpm} BPM / Swing ${swing}%`,
      emotion: '互动律动实验台',
      color: '#FFD43B',
    });
    ensureCtx();
    stepRef.current = 0;
    setIsLooping(true);
    scheduleNext();
  };

  const handleSlotClick = (idx: number) => {
    if (selectedSlot === null) {
      setSelectedSlot(idx);
      triggerToySound('slice', sliceOrder[idx]);
      return;
    }
    if (selectedSlot === idx) {
      setSelectedSlot(null);
      return;
    }
    const next = [...sliceOrder];
    const tmp = next[selectedSlot];
    next[selectedSlot] = next[idx];
    next[idx] = tmp;
    setSliceOrder(next);
    setSelectedSlot(null);
    triggerToySound('slice', next[idx]);
  };

  const shuffleSlices = () => {
    const next = [...sliceOrder];
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setSliceOrder(next);
    setSelectedSlot(null);
  };

  // Micro-timing shift in milliseconds for off-beat 16th notes
  const eighthDurationMs = (60000 / bpm) / 2;
  const swingDelayMs = Math.round(((swing - 50) / 100) * eighthDurationMs);
  const swingDescriptor =
    swing <= 52
      ? '机器死对齐（Quantized）—— 鼓点像节拍器一样垂直下落'
      : swing <= 59
        ? '经典东岸微摇摆（Boom-Bap）—— 点头感刚刚好，稳重又松弛'
        : swing <= 65
          ? 'J Dilla 式微醺拖拍（Dilla Feel）—— 偶数拍明显滞后，长出真人呼吸'
          : '极度跛脚律动（Drunk Beat）—— 反拍大幅拉长，产生强烈的踉跄张力';

  return (
    <div className="bg-[#FAF8F3] text-[#111111] rounded-[2rem] p-5 sm:p-7 border-2 border-[#111111] shadow-[8px_8px_0_#111111]">
      {/* Header & Presets */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b-2 border-dashed border-[#111111]/25">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] text-[#FFD43B] font-mono-tech text-[11px] font-extrabold mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>MPC-3000 切片与摇摆度实验台</span>
          </div>
          <h3 className="font-editorial font-black text-2xl sm:text-3xl leading-tight">
            点两块切片换顺序，拖滑块听懂“拖拍”魔法
          </h3>
        </div>

        <button
          type="button"
          onClick={toggleLoop}
          className={`tactile-btn px-5 py-3 rounded-2xl border-2 border-[#111111] font-extrabold text-sm inline-flex items-center justify-center gap-2 shrink-0 touch-manipulation ${
            isLooping ? 'bg-[#FF5D5D] text-white' : 'bg-[#FFD43B] text-[#111111]'
          }`}
        >
          {isLooping ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              <span>停止网格试听</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>启动节拍网格</span>
            </>
          )}
        </button>
      </div>

      {/* Quick Producer Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-5">
        {CHOP_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setSliceOrder(preset.order);
              setSwing(preset.swing);
              setBpm(preset.bpm);
              setSelectedSlot(null);
            }}
            className="text-left p-3 rounded-2xl bg-white border-2 border-[#111111] shadow-[3px_3px_0_#111111] hover:bg-[#FFD43B]/25 transition-colors touch-manipulation"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-editorial font-black text-sm">{preset.label}</span>
              <span className="font-mono-tech text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#111111] text-[#FFD43B]">
                {preset.swing}%
              </span>
            </div>
            <p className="text-[11px] text-[#111111]/75 mt-1">{preset.desc}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 4-Slice Rearranger + Swing/BPM Controls + 16-Step Micro-timing Visualizer */}
        <div className="lg:col-span-7 space-y-5 min-w-0">
          {/* 4-Slice Rearrange Strip */}
          <div className="bg-[#111111] text-[#FAF8F3] rounded-2xl p-4 border-2 border-[#111111]">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono-tech text-[11px] font-extrabold text-[#FFD43B]">
                CHOP SEQUENCE · 点击任意两块互换顺序
              </span>
              <button
                type="button"
                onClick={shuffleSlices}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/12 hover:bg-white/20 text-[11px] font-mono-tech font-bold text-white touch-manipulation"
              >
                <Shuffle className="w-3 h-3" />
                <span>随机重排</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {sliceOrder.map((sliceId, idx) => {
                const slice = SLICES[sliceId];
                const isSelected = selectedSlot === idx;
                const isActiveStep = currentStep >= idx * 4 && currentStep < (idx + 1) * 4;

                return (
                  <button
                    key={`${sliceId}-${idx}`}
                    type="button"
                    onClick={() => handleSlotClick(idx)}
                    style={{ backgroundColor: slice.color, color: slice.textColor }}
                    className={`p-3 rounded-xl border-2 text-left transition-transform touch-manipulation ${
                      isSelected
                        ? 'border-white ring-4 ring-[#FFD43B] -translate-y-1'
                        : isActiveStep
                          ? 'border-white scale-[1.03]'
                          : 'border-[#111111]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono-tech text-[10px] font-extrabold opacity-85">
                      <span>拍 {idx + 1}</span>
                      <span>{slice.barRange}</span>
                    </div>
                    <div className="font-editorial font-black text-sm mt-0.5 truncate">
                      {slice.name.split('·')[1]?.trim() ?? slice.name}
                    </div>
                    {/* Mini Waveform */}
                    <div className="flex items-end gap-0.5 h-7 mt-2">
                      {slice.bars.map((h, bIdx) => (
                        <span
                          key={bIdx}
                          className="flex-1 rounded-full bg-current opacity-80"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliders: Swing & BPM */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-4 border-2 border-[#111111] shadow-[4px_4px_0_#111111]">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="swing-slider" className="font-mono-tech text-xs font-extrabold">
                  SWING 摇摆度
                </label>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FF5D5D] text-white font-mono-tech text-xs font-extrabold">
                  {swing}% ({swingDelayMs > 0 ? `+${swingDelayMs}ms` : '0ms'})
                </span>
              </div>
              <input
                id="swing-slider"
                type="range"
                min={50}
                max={70}
                step={1}
                value={swing}
                onChange={(e) => setSwing(Number(e.target.value))}
                className="w-full accent-[#FF5D5D] cursor-pointer"
              />
              <div className="flex justify-between font-mono-tech text-[10px] text-[#111111]/60 mt-1">
                <span>50% 垂直量化</span>
                <span>60% 东岸摇摆</span>
                <span>70% 极度拖拍</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border-2 border-[#111111] shadow-[4px_4px_0_#111111]">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="bpm-slider" className="font-mono-tech text-xs font-extrabold">
                  BPM 速度
                </label>
                <span className="px-2.5 py-0.5 rounded-full bg-[#1C4ED8] text-white font-mono-tech text-xs font-extrabold">
                  {bpm} BPM
                </span>
              </div>
              <input
                id="bpm-slider"
                type="range"
                min={72}
                max={115}
                step={1}
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                className="w-full accent-[#1C4ED8] cursor-pointer"
              />
              <div className="flex justify-between font-mono-tech text-[10px] text-[#111111]/60 mt-1">
                <span>72 慢拍灵魂</span>
                <span>90 Boom-Bap</span>
                <span>115 放克快打</span>
              </div>
            </div>
          </div>

          {/* Real-time Micro-Timing Grid Visualizer */}
          <div className="bg-white rounded-2xl p-4 border-2 border-[#111111]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono-tech text-[11px] font-extrabold text-[#111111]">
                16-STEP MICRO-TIMING · 虚线为机器量化线，实心块为实际落点
              </span>
            </div>

            <div className="relative h-20 bg-[#FAF8F3] rounded-xl border border-[#111111]/25 px-2 overflow-hidden">
              {Array.from({ length: 16 }).map((_, step) => {
                const basePct = (step / 16) * 100;
                const isOdd16th = step % 2 === 1;
                // Offset odd steps right proportionally to swing (50% -> 0%, 70% -> +2.5% visual shift)
                const shiftPct = isOdd16th ? ((swing - 50) / 20) * 2.6 : 0;
                const actualPct = Math.min(96.5, basePct + shiftPct);
                const isSnare = step === 4 || step === 12;
                const isKick = step === 0 || step === 7 || step === 10;
                const isNow = currentStep === step;

                return (
                  <React.Fragment key={step}>
                    {/* Rigid Quantized Line */}
                    <div
                      className="absolute top-0 bottom-0 border-l border-dashed border-[#111111]/20"
                      style={{ left: `${basePct + 2}%` }}
                    />
                    {/* Actual Humanized Marker */}
                    <div
                      className={`absolute top-3 bottom-3 w-2 sm:w-2.5 rounded-full transition-all duration-150 ${
                        isNow
                          ? 'bg-[#FFD43B] ring-2 ring-[#111111] scale-y-110 z-10'
                          : isSnare
                            ? 'bg-[#FF5D5D]'
                            : isKick
                              ? 'bg-[#111111]'
                              : isOdd16th
                                ? 'bg-[#1C4ED8]'
                                : 'bg-[#111111]/35'
                      }`}
                      style={{ left: `${actualPct + 1.5}%` }}
                      title={`Step ${step + 1}${isOdd16th ? ` (+${swingDelayMs}ms)` : ''}`}
                    />
                  </React.Fragment>
                );
              })}
            </div>

            <p className="mt-2.5 text-xs font-bold text-[#111111]/85 leading-relaxed">
              {swingDescriptor}
            </p>
          </div>
        </div>

        {/* Right: 4x4 Tactile MPC Pad Matrix */}
        <div className="lg:col-span-5 bg-[#111111] rounded-[1.75rem] p-4 border-2 border-[#111111] shadow-[5px_5px_0_#1C4ED8]">
          <div className="flex items-center justify-between text-[#FAF8F3] mb-3">
            <span className="font-mono-tech text-[11px] font-extrabold text-[#FFD43B] tracking-widest">
              MPC 4×4 PAD BANK
            </span>
            <span className="font-mono-tech text-[10px] text-white/60">轻触或点击发声</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {MPC_PADS.map((pad) => {
              const isHit = activePad === pad.id;
              return (
                <button
                  key={pad.id}
                  type="button"
                  onPointerDown={() => {
                    setActivePad(pad.id);
                    triggerToySound(pad.kind, pad.sliceId, pad.drumType);
                    window.setTimeout(() => {
                      setActivePad((prev) => (prev === pad.id ? null : prev));
                    }, 160);
                  }}
                  style={{
                    backgroundColor: isHit ? pad.accent : '#242424',
                    color: isHit && pad.accent === '#FFD43B' ? '#111111' : '#FAF8F3',
                    borderColor: isHit ? '#FAF8F3' : pad.accent,
                  }}
                  className="aspect-square rounded-xl border-2 p-1.5 flex flex-col justify-between text-left transition-transform active:scale-95 touch-none select-none"
                >
                  <span className="font-mono-tech text-[9px] opacity-70 leading-none">
                    {pad.code}
                  </span>
                  <span className="font-mono-tech text-[10px] sm:text-[11px] font-extrabold leading-tight break-words">
                    {pad.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-[11px] text-white/70 leading-relaxed">
            上排 4 枚为当前切片音块，下排 12 枚为鼓组与黑胶颗粒。提示：真正的嘻哈音色来自老唱片母带，下一节直接听五组真实原曲对照。
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==================== 3. 5 AUTHENTIC SAMPLE PAIRS A/B LAB (#h-pairs) ==================== */
export function SamplePairsLab() {
  const [activePairId, setActivePairId] = useState<string>(SAMPLE_PAIRS[0].id);
  const playback = useStore(realTrackState);

  const pair = SAMPLE_PAIRS.find((p) => p.id === activePairId) ?? SAMPLE_PAIRS[0];
  const sourceTrack = HIPHOP_TRACKS[pair.sourceId];
  const hiphopTrack = HIPHOP_TRACKS[pair.hiphopId];

  const renderDeck = (track: HiphopTrack, tag: string, isSource: boolean) => {
    const isCurrent = playback.activeTrackId === track.id;
    const isPlaying = isCurrent && playback.status === 'playing';
    const isLoading = isCurrent && playback.status === 'loading';

    return (
      <div
        className={`rounded-[1.6rem] p-4 sm:p-5 border-2 border-[#111111] flex flex-col justify-between transition-all ${
          isSource ? 'bg-[#FAF8F3] text-[#111111]' : 'bg-[#111111] text-[#FAF8F3]'
        } ${isPlaying ? 'ring-4 ring-[#FFD43B]' : ''}`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="min-w-0">
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-extrabold border mb-1.5 ${
                  isSource
                    ? 'bg-[#FFD43B] text-[#111111] border-[#111111]'
                    : 'bg-[#FF5D5D] text-white border-white/30'
                }`}
              >
                {tag}
              </span>
              <h4 className="font-editorial font-black text-xl sm:text-2xl leading-tight">
                {track.title}
              </h4>
              <p
                className={`font-mono-tech text-xs mt-0.5 truncate ${
                  isSource ? 'text-[#111111]/70' : 'text-white/70'
                }`}
              >
                {track.artist} · {track.year} · {track.bpm} BPM
              </p>
            </div>
            <img
              src={track.artworkUrl}
              alt={`${track.artist} ${track.title}`}
              loading="lazy"
              decoding="async"
              width={96}
              height={96}
              className="w-16 h-16 rounded-xl border-2 border-[#111111] object-cover shrink-0 shadow-[3px_3px_0_rgba(0,0,0,0.35)]"
            />
          </div>

          <p
            className={`text-xs sm:text-sm leading-relaxed mb-4 ${
              isSource ? 'text-[#111111]/85' : 'text-white/85'
            }`}
          >
            {track.listeningNote}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            toggleRealTrack({
              id: track.id,
              title: track.title,
              artist: track.artist,
              previewUrl: track.previewUrl,
              color: track.color,
              genreLabel: track.roleLabel,
            })
          }
          className={`tactile-btn w-full py-2.5 px-4 rounded-xl border-2 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 touch-manipulation ${
            isPlaying
              ? 'bg-[#FFD43B] text-[#111111] border-[#111111]'
              : isSource
                ? 'bg-[#111111] text-[#FFD43B] border-[#111111]'
                : 'bg-[#FAF8F3] text-[#111111] border-[#FAF8F3]'
          }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>加载母带…</span>
            </>
          ) : isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>正在播放 · {Math.round(playback.currentTime)}s / 30s</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isSource ? '先听原版老唱片' : '切听嘻哈采样版'}</span>
            </>
          )}
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Pair Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {SAMPLE_PAIRS.map((p) => {
          const active = p.id === pair.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePairId(p.id)}
              className={`px-3.5 py-2 rounded-2xl border-2 border-[#111111] font-mono-tech text-xs font-extrabold transition-all touch-manipulation ${
                active
                  ? 'bg-[#FFD43B] text-[#111111] shadow-[4px_4px_0_#111111] -translate-y-0.5'
                  : 'bg-[#FAF8F3] text-[#111111] hover:bg-white'
              }`}
            >
              {p.code} · {p.yearSpan}
            </button>
          );
        })}
      </div>

      {/* Active Pair A/B Deck */}
      <div className="bg-white text-[#111111] rounded-[2rem] p-5 sm:p-6 border-2 border-[#111111] shadow-[8px_8px_0_#111111]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b-2 border-dashed border-[#111111]/20">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className="px-2.5 py-0.5 rounded-full font-mono-tech text-[11px] font-extrabold text-white border border-[#111111]"
                style={{ backgroundColor: pair.accentColor }}
              >
                {pair.technique}
              </span>
              <span className="font-mono-tech text-xs font-bold text-[#111111]/70">
                BPM 变化：{pair.bpmShift}
              </span>
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-3xl">{pair.label}</h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#111111] text-[#FFD43B] font-mono-tech text-xs font-extrabold">
            制作人：{pair.producer}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-stretch">
          <div className="md:col-span-5">{renderDeck(sourceTrack, 'SIDE A · 原曲母带', true)}</div>

          <div className="md:col-span-1 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-[#FFD43B] border-2 border-[#111111] shadow-[3px_3px_0_#111111] flex items-center justify-center rotate-90 md:rotate-0">
              <ArrowRight className="w-5 h-5 text-[#111111]" />
            </div>
          </div>

          <div className="md:col-span-5">{renderDeck(hiphopTrack, 'SIDE B · 嘻哈新生', false)}</div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-[#111111]">
            <div className="font-mono-tech text-[11px] font-extrabold text-[#1C4ED8] mb-1">
              CRAFT STORY · 切片改造术
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#111111]/85">{pair.story}</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFD43B]/35 border-2 border-[#111111]">
            <div className="font-mono-tech text-[11px] font-extrabold text-[#111111] mb-1 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5" />
              <span>A/B 切换听感提示</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#111111]/90 font-medium">
              {pair.listeningTip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== 4. 12-TRACK RECORD WALL (#h-tracks) ==================== */
const ROLE_FILTERS: { id: 'all' | TrackRole; label: string }[] = [
  { id: 'all', label: '全部 12 首原声' },
  { id: 'source', label: '复古母带原曲 (5)' },
  { id: 'hiphop', label: '黄金采样经典 (5)' },
  { id: 'beatmaker', label: '律动与当代演进 (2)' },
];

export function HiphopTrackWall() {
  const [filter, setFilter] = useState<'all' | TrackRole>('all');

  const visibleIds = HIPHOP_TRACK_ORDER.filter((id) => {
    const t = HIPHOP_TRACKS[id];
    return filter === 'all' || t?.role === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {ROLE_FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-2 rounded-full border-2 border-[#111111] font-mono-tech text-xs font-extrabold transition-all touch-manipulation ${
                  active
                    ? 'bg-[#FFD43B] text-[#111111] shadow-[3px_3px_0_#111111]'
                    : 'bg-white text-[#111111] hover:bg-[#FAF8F3]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[#FAF8F3]/80">
          <Disc3 className="w-4 h-4 text-[#FFD43B]" />
          <span>当前展示 {visibleIds.length} / 12 张官方唱片</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleIds.map((id) => (
          <HiphopTrackCard key={id} trackId={id} />
        ))}
      </div>
    </div>
  );
}
