import React, { useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { Volume2, VolumeX, Square, Headphones } from 'lucide-react';
import { audioState, setMasterVolume, stopAllAudio, ensureAudioUnlocked } from '../lib/audioEngine';
import { safeStorage } from '../lib/perfKit';

const VOL_STORAGE_KEY = 'sonora-master-volume';

export default function FloatingAudioHUD() {
  const state = useStore(audioState);

  useEffect(() => {
    const saved = safeStorage.get(VOL_STORAGE_KEY);
    if (saved !== null) {
      const parsed = Number(saved);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 100) {
        setMasterVolume(parsed);
      }
    }
  }, []);

  const handleVolumeChange = (nextVol: number) => {
    setMasterVolume(nextVol);
    safeStorage.set(VOL_STORAGE_KEY, String(nextVol));
  };

  return (
    <div
      className="fixed left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1rem)] sm:w-[calc(100%-1.5rem)] max-w-3xl"
      style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="bg-[#18181B]/95 backdrop-blur-md text-[#F5F1E8] border border-white/15 shadow-2xl rounded-full px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2.5 sm:gap-3">
        {/* Left: Status dot + Equalizer + Label */}
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/20 transition-colors duration-300"
            style={{ backgroundColor: state.isPlaying ? state.activeColor : '#2B2B30' }}
          >
            {state.isPlaying ? (
              <div className="flex items-end gap-[2px] h-3.5">
                <span className="w-[2.5px] h-full bg-white rounded-full eq-bar-1" />
                <span className="w-[2.5px] h-full bg-white rounded-full eq-bar-2" />
                <span className="w-[2.5px] h-full bg-white rounded-full eq-bar-3" />
              </div>
            ) : (
              <Headphones className="w-4 h-4 text-[#F5F1E8]/80" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                className="font-mono-tech text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm font-semibold shrink-0"
                style={{
                  backgroundColor: state.isPlaying ? state.activeColor : 'rgba(255,255,255,0.12)',
                  color: '#FFFFFF',
                }}
              >
                {state.activeEmotion}
              </span>
              {state.unlocked && (
                <span className="hidden sm:inline-flex items-center gap-1 font-mono-tech text-[10px] text-white/65">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      state.samplesLoadedCount >= state.samplesTotal ? 'bg-[#86EFAC]' : 'bg-[#F5D82B] animate-pulse'
                    }`}
                  />
                  {state.samplesLoadedCount >= state.samplesTotal
                    ? '真乐器采样就绪'
                    : `加载真乐器采样 ${state.samplesLoadedCount}/${state.samplesTotal}`}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm truncate text-[#F5F1E8]/90 mt-0.5 font-medium" aria-live="polite">
              {state.activeLabel}
            </p>
          </div>
        </div>

        {/* Right: Volume + Stop/Unlock */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2 sm:px-2.5 py-1">
            <button
              type="button"
              onClick={() => handleVolumeChange(state.volume > 0 ? 0 : 80)}
              className="text-[#F5F1E8]/85 hover:text-white cursor-pointer"
              aria-label={state.volume === 0 ? '取消静音' : '切换静音'}
              aria-pressed={state.volume === 0}
            >
              {state.volume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={state.volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              className="hidden sm:block w-16 accent-[#FF6B4A] h-1 cursor-pointer"
              aria-label="主音量"
            />
          </div>

          {!state.unlocked ? (
            <button
              type="button"
              onClick={() => ensureAudioUnlocked()}
              className="tactile-btn bg-[#FF6B4A] hover:bg-[#ff5630] text-white text-xs font-mono-tech font-semibold px-3 py-1.5 rounded-full cursor-pointer"
            >
              开启声音
            </button>
          ) : (
            <button
              type="button"
              onClick={stopAllAudio}
              disabled={!state.isPlaying}
              className={`tactile-btn flex items-center gap-1.5 text-xs font-mono-tech font-semibold px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                state.isPlaying
                  ? 'bg-[#F5F1E8] text-[#18181B] border-[#F5F1E8] hover:bg-[#FFD166]'
                  : 'bg-transparent text-white/40 border-white/15 cursor-not-allowed'
              }`}
            >
              <Square className="w-3 h-3 fill-current" />
              <span>停止</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
