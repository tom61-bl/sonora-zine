import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import { Play, Sparkles, Volume2 } from 'lucide-react';
import {
  audioState,
  ensureAudioUnlocked,
  playToneVoice,
  playBassNote,
  activateSource,
} from '../lib/audioEngine';

export default function SoundStartBanner() {
  const state = useStore(audioState);
  const [pop, setPop] = useState(false);

  const handleUnlock = async () => {
    setPop(true);
    const ctx = await ensureAudioUnlocked();
    if (ctx) {
      activateSource(
        'cover-chime',
        {
          label: '开场色彩和弦 · Cmaj9 苏醒',
          emotion: 'HELLO!',
          color: '#EB4946',
        },
        2200
      );
      ['C4', 'E4', 'G4', 'B4', 'D5', 'G5'].forEach((n, i) => {
        playToneVoice(n, 'rhodes', i * 0.09, 0.9, 0.85);
      });
      playBassNote('C2', 0, 1.3, 0.75);
    }
    window.setTimeout(() => setPop(false), 700);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleUnlock}
        className="tactile-btn sticker inline-flex items-center gap-3 bg-[#171717] text-[#F5D82B] hover:bg-[#EB4946] hover:text-white px-7 py-4 rounded-full font-extrabold text-base sm:text-lg tracking-wide cursor-pointer border-[3px] border-white"
      >
        {state.unlocked ? <Volume2 className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
        <span>{state.unlocked ? '声音已开启 · 再听开场和弦' : '点我开启声音 · 边听边玩'}</span>
        <Sparkles className={`w-5 h-5 transition-transform ${pop ? 'rotate-180 scale-125' : ''}`} />
      </button>

      <a
        href="#ch1-joy"
        className="tactile-btn inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-white text-[#171717] font-mono-tech text-xs font-bold shadow-md hover:bg-[#171717] hover:text-white transition-colors"
      >
        <span>直接玩图表</span>
        <span>↓</span>
      </a>
    </div>
  );
}
