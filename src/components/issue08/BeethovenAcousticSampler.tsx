import React, { useState } from 'react';
import { Volume2, Square, Music } from 'lucide-react';
import { useStore } from '@nanostores/react';
import { audioState, stopAllAudio } from '../../lib/audioEngine';
import { playBeethovenMotif, type AcousticNoteEvent } from './beethovenAudio';

interface MotifPreset {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  instrumentTag: string;
  color: string;
  events: AcousticNoteEvent[];
}

const COVER_PRESETS: MotifPreset[] = [
  {
    id: 'cover-eroica',
    tag: '1804 · Op.55',
    title: '英雄两记重锤',
    subtitle: '降 E 大调弦乐齐奏 + 升 C 异音暗礁',
    instrumentTag: '弦乐 + 圆号',
    color: '#9E2E1D',
    events: [
      { notes: ['Eb3', 'G3', 'Bb3', 'Eb4'], timbre: 'strings', timeSec: 0, durationSec: 0.34, velocity: 0.98 },
      { notes: ['Eb3', 'G3', 'Bb3', 'Eb4'], timbre: 'strings', timeSec: 0.5, durationSec: 0.34, velocity: 0.98 },
      { notes: 'Eb3', timbre: 'cello', timeSec: 1.0, durationSec: 0.5, velocity: 0.86 },
      { notes: 'G3', timbre: 'cello', timeSec: 1.5, durationSec: 0.4, velocity: 0.84 },
      { notes: 'Eb3', timbre: 'cello', timeSec: 1.9, durationSec: 0.4, velocity: 0.82 },
      { notes: 'Bb2', timbre: 'cello', timeSec: 2.3, durationSec: 0.45, velocity: 0.84 },
      { notes: 'C#3', timbre: 'french_horn', timeSec: 2.78, durationSec: 1.15, velocity: 0.92 },
    ],
  },
  {
    id: 'cover-fate',
    tag: '1808 · Op.67',
    title: '第五交响四音核',
    subtitle: '三短一长钢铁细胞与定音鼓重击',
    instrumentTag: '弦乐 + 定音鼓',
    color: '#C24127',
    events: [
      { notes: ['G3', 'G4'], timbre: 'strings', timeSec: 0, durationSec: 0.18, velocity: 0.98 },
      { notes: ['G3', 'G4'], timbre: 'strings', timeSec: 0.2, durationSec: 0.18, velocity: 0.98 },
      { notes: ['G3', 'G4'], timbre: 'strings', timeSec: 0.4, durationSec: 0.18, velocity: 0.98 },
      { notes: ['Eb3', 'Eb4'], timbre: 'strings', timeSec: 0.62, durationSec: 0.95, velocity: 0.98 },
      { notes: 'C2', timbre: 'timpani', timeSec: 0.62, durationSec: 0.78, velocity: 0.96 },
      { notes: ['F3', 'F4'], timbre: 'strings', timeSec: 1.72, durationSec: 0.18, velocity: 0.92 },
      { notes: ['F3', 'F4'], timbre: 'strings', timeSec: 1.92, durationSec: 0.18, velocity: 0.92 },
      { notes: ['F3', 'F4'], timbre: 'strings', timeSec: 2.12, durationSec: 0.18, velocity: 0.94 },
      { notes: ['D3', 'D4'], timbre: 'strings', timeSec: 2.34, durationSec: 1.05, velocity: 0.98 },
    ],
  },
  {
    id: 'cover-moonlight',
    tag: '1801 · Op.27/2',
    title: '月光三连音夜色',
    subtitle: '升 c 小调持续低音上的冥想暗流',
    instrumentTag: 'Steinway 钢琴',
    color: '#D9822B',
    events: [
      { notes: ['C#2', 'C#3'], timbre: 'piano', timeSec: 0, durationSec: 2.4, velocity: 0.72 },
      { notes: 'G#3', timbre: 'piano', timeSec: 0.02, durationSec: 0.42, velocity: 0.68 },
      { notes: 'C#4', timbre: 'piano', timeSec: 0.34, durationSec: 0.42, velocity: 0.66 },
      { notes: 'E4', timbre: 'piano', timeSec: 0.66, durationSec: 0.42, velocity: 0.7 },
      { notes: 'G#3', timbre: 'piano', timeSec: 0.98, durationSec: 0.42, velocity: 0.66 },
      { notes: 'C#4', timbre: 'piano', timeSec: 1.3, durationSec: 0.42, velocity: 0.68 },
      { notes: 'E4', timbre: 'piano', timeSec: 1.62, durationSec: 0.42, velocity: 0.7 },
      { notes: ['B1', 'B2'], timbre: 'piano', timeSec: 1.96, durationSec: 1.6, velocity: 0.74 },
      { notes: 'G#4', timbre: 'piano', timeSec: 1.98, durationSec: 0.9, velocity: 0.82 },
      { notes: 'G#4', timbre: 'piano', timeSec: 2.75, durationSec: 0.55, velocity: 0.78 },
    ],
  },
];

const OP111_PRESETS: MotifPreset[] = [
  {
    id: 'op111-theme',
    tag: 'Op.111 · 主题',
    title: '阿里埃塔圣咏原貌',
    subtitle: '极简 C 大调九十六拍，如古老赞美诗般澄澈',
    instrumentTag: 'Steinway 钢琴',
    color: '#D9822B',
    events: [
      { notes: ['C3', 'G3', 'E4'], timbre: 'piano', timeSec: 0, durationSec: 0.78, velocity: 0.76 },
      { notes: ['G2', 'B3', 'D4'], timbre: 'piano', timeSec: 0.82, durationSec: 0.55, velocity: 0.72 },
      { notes: ['C3', 'E4', 'G4'], timbre: 'piano', timeSec: 1.42, durationSec: 0.82, velocity: 0.8 },
      { notes: ['F3', 'A4', 'C5'], timbre: 'piano', timeSec: 2.28, durationSec: 0.85, velocity: 0.82 },
      { notes: ['G3', 'B4', 'D5'], timbre: 'piano', timeSec: 3.16, durationSec: 1.0, velocity: 0.76 },
    ],
  },
  {
    id: 'op111-boogie',
    tag: 'Op.111 · 第三变奏',
    title: '提前百年的爵士切分',
    subtitle: '三十二分音符附点重音与跳动低音，惊现布吉乌吉摇摆感',
    instrumentTag: 'Steinway 钢琴',
    color: '#9E2E1D',
    events: [
      { notes: ['C2', 'G2'], timbre: 'piano', timeSec: 0, durationSec: 0.25, velocity: 0.94 },
      { notes: ['E4', 'G4', 'C5'], timbre: 'piano', timeSec: 0.22, durationSec: 0.2, velocity: 0.92 },
      { notes: ['G2', 'D3'], timbre: 'piano', timeSec: 0.44, durationSec: 0.25, velocity: 0.9 },
      { notes: ['F4', 'A4', 'D5'], timbre: 'piano', timeSec: 0.64, durationSec: 0.2, velocity: 0.94 },
      { notes: ['C2', 'G2'], timbre: 'piano', timeSec: 0.86, durationSec: 0.25, velocity: 0.95 },
      { notes: ['E4', 'G4', 'C5'], timbre: 'piano', timeSec: 1.06, durationSec: 0.22, velocity: 0.94 },
      { notes: ['A2', 'E3'], timbre: 'piano', timeSec: 1.3, durationSec: 0.25, velocity: 0.92 },
      { notes: ['G4', 'B4', 'E5'], timbre: 'piano', timeSec: 1.5, durationSec: 0.24, velocity: 0.96 },
      { notes: ['F2', 'C3'], timbre: 'piano', timeSec: 1.76, durationSec: 0.28, velocity: 0.94 },
      { notes: ['A4', 'C5', 'F5'], timbre: 'piano', timeSec: 1.98, durationSec: 0.32, velocity: 0.95 },
      { notes: ['G2', 'D3', 'B3', 'G4'], timbre: 'piano', timeSec: 2.34, durationSec: 0.82, velocity: 0.96 },
    ],
  },
];

const OP132_PRESETS: MotifPreset[] = [
  {
    id: 'op132-lydian',
    tag: 'Op.132 · 利底亚圣咏',
    title: '神圣感恩之歌 · 四声部悬浮',
    subtitle: '刻意弃用降 B 改用还原 B，四把提琴像光柱般消融重力',
    instrumentTag: '大提琴 + 中提琴 + 小提琴',
    color: '#E6B86A',
    events: [
      { notes: 'F2', timbre: 'cello', timeSec: 0, durationSec: 1.65, velocity: 0.72 },
      { notes: 'C3', timbre: 'viola', timeSec: 0.45, durationSec: 1.45, velocity: 0.7 },
      { notes: 'A4', timbre: 'violin', timeSec: 0.9, durationSec: 1.35, velocity: 0.76 },
      { notes: 'B4', timbre: 'violin', timeSec: 1.9, durationSec: 1.4, velocity: 0.8 },
      { notes: 'G3', timbre: 'viola', timeSec: 2.1, durationSec: 1.3, velocity: 0.74 },
      { notes: 'C5', timbre: 'violin', timeSec: 3.05, durationSec: 1.55, velocity: 0.82 },
      { notes: ['F2', 'C3', 'A3', 'C5'], timbre: 'strings', timeSec: 3.1, durationSec: 1.75, velocity: 0.78 },
    ],
  },
];

interface Props {
  variant: 'cover' | 'op111' | 'op132';
}

export default function BeethovenAcousticSampler({ variant }: Props) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const audio = useStore(audioState);

  const presets =
    variant === 'cover' ? COVER_PRESETS : variant === 'op111' ? OP111_PRESETS : OP132_PRESETS;

  const handlePlay = async (p: MotifPreset) => {
    const sid = `beethoven-sampler-${p.id}`;
    if (audio.isPlaying && audio.activeSourceId === sid) {
      stopAllAudio();
      return;
    }
    setLoadingId(p.id);
    try {
      await playBeethovenMotif(
        sid,
        {
          label: `${p.title}（${p.instrumentTag}）`,
          emotion: p.tag,
          color: p.color,
        },
        p.events
      );
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div
      className={`grid gap-3 ${
        variant === 'cover'
          ? 'grid-cols-1 sm:grid-cols-3 mt-7'
          : variant === 'op111'
            ? 'grid-cols-1 sm:grid-cols-2 mt-6'
            : 'grid-cols-1 mt-6'
      }`}
    >
      {presets.map((p) => {
        const sid = `beethoven-sampler-${p.id}`;
        const isPlaying = audio.isPlaying && audio.activeSourceId === sid;
        const isLoading = loadingId === p.id;

        return (
          <button
            key={p.id}
            type="button"
            onClick={() => void handlePlay(p)}
            className={`tactile-btn touch-manipulation text-left rounded-[1.5rem] p-4 sm:p-5 transition-all cursor-pointer ${
              isPlaying
                ? 'bg-[#9E2E1D] text-[#F6F0E4] shadow-[0_14px_32px_-10px_rgba(158,46,29,0.7)]'
                : 'bg-black/35 hover:bg-black/50 backdrop-blur-md text-[#F5EFE6] shadow-[0_12px_28px_-12px_rgba(0,0,0,0.65)]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[11px] font-bold tracking-wider text-[#E6B86A]">
                {p.tag}
              </span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isPlaying ? 'bg-[#E6B86A] text-[#1A1617]' : 'bg-white/12 text-[#F6F0E4]'
                }`}
              >
                {isLoading ? (
                  <Music className="w-4 h-4 animate-pulse" />
                ) : isPlaying ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </span>
            </div>

            <div className="font-editorial font-black text-xl mt-2 leading-snug">{p.title}</div>
            <p className="text-xs text-[#D6C7B6] mt-1 leading-relaxed">{p.subtitle}</p>
            <div className="mt-2.5 inline-block px-2.5 py-0.5 rounded-full bg-white/10 font-mono-tech text-[10px] text-[#F4C97A]">
              真实采样 · {p.instrumentTag}
            </div>
          </button>
        );
      })}
    </div>
  );
}
