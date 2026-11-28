import React from 'react';
import { useStore } from '@nanostores/react';
import { Volume2 } from 'lucide-react';
import { audioState, playInlinePreset, type InlinePresetKey } from '../lib/audioEngine';

interface Props {
  preset: InlinePresetKey;
  label: string;
  emotion?: string;
  color?: string;
  dark?: boolean;
}

export default function InlineAudioChip({
  preset,
  label,
  emotion = '听觉词条',
  color = '#F5D82B',
  dark = false,
}: Props) {
  const state = useStore(audioState);
  const isPlaying = state.isPlaying && state.activeSourceId === `inline-${preset}`;

  return (
    <button
      type="button"
      onClick={() => playInlinePreset(preset, label, emotion, color)}
      className={`tactile-btn inline-flex items-center gap-1 align-baseline mx-1 px-3 py-0.5 rounded-full text-[0.92em] font-extrabold cursor-pointer transition-all shadow-sm ${
        dark
          ? 'bg-white/18 text-white hover:bg-[#F5D82B] hover:text-[#171717]'
          : 'bg-white text-[#171717] hover:scale-105'
      }`}
      style={
        isPlaying
          ? { backgroundColor: color, color: '#171717', transform: 'scale(1.06)' }
          : undefined
      }
      title="点我立刻听"
    >
      {isPlaying ? (
        <span className="inline-flex items-end gap-[2px] h-3 w-3 justify-center">
          <span className="w-[2px] h-full bg-current eq-bar-1" />
          <span className="w-[2px] h-full bg-current eq-bar-2" />
          <span className="w-[2px] h-full bg-current eq-bar-3" />
        </span>
      ) : (
        <Volume2 className="w-3.5 h-3.5 shrink-0" />
      )}
      <span>{label}</span>
    </button>
  );
}
