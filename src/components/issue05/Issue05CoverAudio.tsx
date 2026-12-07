import React, { useState } from 'react';
import { Play, Volume2, Loader2, Sparkles } from 'lucide-react';
import { useStore } from '@nanostores/react';
import {
  audioState,
  ensureAudioUnlocked,
  preloadInstruments,
  playToneVoice,
  activateSource,
  type TimbreType,
} from '../../lib/audioEngine';

const JOURNEY_TIMBRES: TimbreType[] = ['cello', 'piano', 'violin', 'strings', 'french_horn', 'timpani'];

export default function Issue05CoverAudio() {
  const state = useStore(audioState);
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const playAcousticJourney = async () => {
    setLoading(true);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) {
      setLoading(false);
      return;
    }
    await preloadInstruments(JOURNEY_TIMBRES, 8000);
    setLoading(false);

    activateSource(
      'issue05-cover-journey',
      {
        label: '声场渐扩演示 · 1 人大提琴独白 → 4 人室内乐 → 百人交响全奏',
        emotion: '1 → 100',
        color: '#8F262E',
      },
      5200
    );

    // Stage 1: Solo Cello (0.0s - 1.5s)
    setActiveStep(0);
    playToneVoice('G2', 'cello', 0.02, 0.95, 0.84);
    playToneVoice('D3', 'cello', 0.42, 0.9, 0.8);
    playToneVoice('B3', 'cello', 0.84, 1.05, 0.88);

    // Stage 2: Chamber Trio/Quartet bloom (1.55s - 3.1s)
    window.setTimeout(() => setActiveStep(1), 1500);
    playToneVoice(['G2', 'D3'], 'cello', 1.56, 1.45, 0.78);
    playToneVoice(['B3', 'D4'], 'piano', 1.62, 1.35, 0.74);
    playToneVoice('G4', 'violin', 1.72, 1.45, 0.86);
    playToneVoice('A4', 'violin', 2.42, 0.9, 0.82);

    // Stage 3: Full 100-piece Symphonic Hall (3.1s - 5.0s)
    window.setTimeout(() => setActiveStep(2), 3050);
    playToneVoice('G2', 'timpani', 3.1, 1.2, 0.88);
    playToneVoice(['G2', 'D3', 'G3'], 'cello', 3.12, 1.9, 0.85);
    playToneVoice(['G3', 'B3', 'D4', 'G4'], 'strings', 3.14, 2.0, 0.84);
    playToneVoice(['D4', 'G4'], 'french_horn', 3.18, 1.85, 0.82);
    playToneVoice('B4', 'violin', 3.22, 1.95, 0.9);

    window.setTimeout(() => setActiveStep(null), 5150);
  };

  const stages = [
    { num: '01', label: '独奏大提琴' },
    { num: '04', label: '室内乐织体' },
    { num: '100', label: '交响乐团全奏' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={playAcousticJourney}
          disabled={loading}
          className="tactile-btn touch-manipulation inline-flex items-center gap-3 bg-[#F4EFE6] text-[#1E2638] hover:bg-[#D9A75A] hover:text-[#171717] px-6 py-3.5 rounded-full font-extrabold text-sm sm:text-base shadow-[0_14px_34px_rgba(0,0,0,0.35)] cursor-pointer transition-colors disabled:opacity-75"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : state.activeSourceId === 'issue05-cover-journey' && state.isPlaying ? (
            <Volume2 className="w-4 h-4 text-[#8F262E]" />
          ) : (
            <Play className="w-4 h-4 fill-current" />
          )}
          <span>
            {loading
              ? '正在加载真实乐器采样…'
              : '试听五秒声场扩张：从 1 把大提琴到百人交响'}
          </span>
          <Sparkles className="w-4 h-4 text-[#8F262E]" />
        </button>

        <a
          href="#scale-lab"
          className="tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/18 text-[#F4EFE6] font-mono-tech text-xs font-bold backdrop-blur-sm transition-colors"
        >
          <span>进入声场标尺</span>
          <span>↓</span>
        </a>
      </div>

      {/* Live progression strip */}
      <div className="inline-flex flex-wrap items-center gap-2 bg-black/28 backdrop-blur-md px-3.5 py-2 rounded-full">
        {stages.map((s, idx) => {
          const isCurrent = activeStep === idx;
          return (
            <span
              key={s.num}
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech transition-all ${
                isCurrent
                  ? 'bg-[#D9A75A] text-[#171717] font-extrabold scale-105'
                  : 'text-[#F4EFE6]/65'
              }`}
            >
              <span>{s.num}</span>
              <span className="font-sans font-bold">{s.label}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
