import React, { useState } from 'react';
import { Play, Sparkles, Volume2 } from 'lucide-react';
import { useStore } from '@nanostores/react';
import { audioState, playConcertTuning } from '../../lib/audioEngine';

export default function Issue02CoverButton() {
  const state = useStore(audioState);
  const [glow, setGlow] = useState(false);

  const handleTuning = async () => {
    setGlow(true);
    await playConcertTuning();
    window.setTimeout(() => setGlow(false), 1200);
  };

  return (
    <div className="flex flex-wrap items-center gap-3.5">
      <button
        type="button"
        onClick={handleTuning}
        className="tactile-btn inline-flex items-center gap-3 bg-[#F3EDE0] text-[#1A2E4C] hover:bg-[#C28F2C] hover:text-[#171717] px-6 sm:px-7 py-3.5 sm:py-4 rounded-full font-extrabold text-sm sm:text-base shadow-xl cursor-pointer transition-colors"
      >
        {state.unlocked ? <Volume2 className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
        <span>{state.unlocked ? '再听一遍：音乐厅 A440 开场调音' : '开启声音 · 听双簧管 A440 乐团调音'}</span>
        <Sparkles className={`w-4 h-4 transition-transform ${glow ? 'rotate-180 scale-125' : ''}`} />
      </button>

      <a
        href="#fam-strings"
        className="tactile-btn inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F3EDE0] font-mono-tech text-xs font-bold backdrop-blur-sm transition-colors"
      >
        <span>进入六大家族</span>
        <span>↓</span>
      </a>
    </div>
  );
}
