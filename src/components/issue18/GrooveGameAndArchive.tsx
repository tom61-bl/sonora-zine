import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  CheckCircle2,
  XCircle,
  Award,
  Compass,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  GROOVE_ENGINE_OPTIONS,
  GROOVE_GAME_ROUNDS,
  GROOVE_PASSPORT_STOPS,
  GROOVE_TRACKS,
  type GrooveEngineId,
} from './grooveData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

const PASSPORT_STORAGE_KEY = 'sonora-issue18-groove-passport';

export default function FindTheOffbeatGame() {
  const playback = useStore(realTrackState);
  const [answers, setAnswers] = useState<Record<string, GrooveEngineId>>({});
  const [checkedStops, setCheckedStops] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PASSPORT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCheckedStops(parsed);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const toggleStop = (id: string) => {
    setCheckedStops((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const unlockedStamps = GROOVE_GAME_ROUNDS.filter(
    (round) => answers[round.id] === round.correctEngine
  );
  const answeredCount = Object.keys(answers).length;
  const score = unlockedStamps.length;

  return (
    <div className="space-y-16">
      {/* ==================== PART A: FIND THE OFFBEAT BLIND-LISTENING GAME ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#1B1714] text-[#F77F00] font-mono-tech text-xs font-extrabold mb-2">
              GROOVE CODE CHALLENGE · 4 REAL CLIPS
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#1B1714]">
              律动密码盲听：听出背后的节奏引擎
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#1B1714] shadow-[4px_4px_0_#1B1714] font-mono-tech text-xs sm:text-sm font-extrabold">
              <Award className="w-4 h-4 text-[#009B72]" />
              <span>
                已盖律动印章 {score} / {GROOVE_GAME_ROUNDS.length}
              </span>
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="tactile-btn p-2 rounded-full bg-[#FAF3E3] border-2 border-[#1B1714] text-[#1B1714] touch-manipulation"
                aria-label="重新开始律动盲听"
                title="重新开始"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Stamp Collection Bar */}
        <div className="bg-[#1B1714] text-[#FAF3E3] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#1B1714] shadow-[6px_6px_0_#009B72] mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono-tech text-[11px] font-extrabold text-[#F77F00] uppercase">
              TRANSATLANTIC RHYTHM STAMPS · 跨大西洋律动印章盒
            </span>
            <span className="font-mono-tech text-[11px] text-[#FAF3E3]/70">
              {score === GROOVE_GAME_ROUNDS.length
                ? '四枚跨洋印章全部点亮，你的身体已经记住这套节奏语法！'
                : '听完原声片段并选出对应律动引擎，逐枚点亮港口印章'}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {GROOVE_GAME_ROUNDS.map((round) => {
              const unlocked = answers[round.id] === round.correctEngine;
              return (
                <div
                  key={round.id}
                  className={`rounded-xl p-3 border-2 transition-all ${
                    unlocked
                      ? 'border-[#F77F00] -rotate-1 shadow-[3px_3px_0_#F77F00]'
                      : 'border-dashed border-[#FAF3E3]/25 bg-[#2C241E]/60 text-[#FAF3E3]/40'
                  }`}
                  style={
                    unlocked
                      ? {
                          backgroundColor: round.stampColor,
                          color: round.stampTextColor,
                        }
                      : undefined
                  }
                >
                  <div className="font-mono-tech text-[10px] font-extrabold tracking-wider">
                    {round.stampCode}
                  </div>
                  <div className="font-editorial font-black text-xs sm:text-sm mt-0.5">
                    {unlocked ? round.stampTitle : '待解锁印章'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Blind-Listening Rounds */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {GROOVE_GAME_ROUNDS.map((round) => {
            const track = GROOVE_TRACKS[round.trackId];
            const picked = answers[round.id];
            const isAnswered = Boolean(picked);
            const isCorrect = picked === round.correctEngine;
            const isCurrent = track && playback.activeTrackId === track.id;
            const isPlaying = isCurrent && playback.status === 'playing';
            const isLoading = isCurrent && playback.status === 'loading';

            return (
              <div
                key={round.id}
                className="bg-white text-[#1B1714] rounded-[2rem] p-5 sm:p-6 border-2 border-[#1B1714] shadow-[7px_7px_0_#1B1714] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#1B1714] text-[#F77F00]">
                      {round.roundNumber}
                    </span>

                    {track && (
                      <button
                        type="button"
                        onClick={() =>
                          toggleRealTrack({
                            id: track.id,
                            title: isAnswered ? track.title : `律动盲听 ${round.roundNumber}`,
                            artist: isAnswered ? track.artist : '辨认这首原声的节奏引擎',
                            previewUrl: track.previewUrl,
                            color: track.color,
                            genreLabel: '律动盲听',
                          })
                        }
                        className={`tactile-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-[#1B1714] font-mono-tech text-xs font-extrabold touch-manipulation ${
                          isPlaying
                            ? 'bg-[#9B2226] text-[#FAF3E3]'
                            : 'bg-[#009B72] text-[#FAF3E3]'
                        }`}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" /> 加载中
                          </>
                        ) : isPlaying ? (
                          <>
                            <Square className="w-3 h-3 fill-current" /> 停止试听
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" /> 播放盲听原声
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-[#1B1714]/80 mb-4 leading-relaxed">
                    {round.hint}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                    {GROOVE_ENGINE_OPTIONS.map((opt) => {
                      const isThisPicked = picked === opt.id;
                      const isThisCorrect = opt.id === round.correctEngine;

                      let btnStyle =
                        'bg-[#FAF3E3] text-[#1B1714] border-[#1B1714] hover:bg-[#F77F00]/25';
                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle = 'bg-[#009B72] text-[#FAF3E3] border-[#1B1714]';
                        } else if (isThisPicked) {
                          btnStyle = 'bg-[#9B2226] text-[#FAF3E3] border-[#1B1714]';
                        } else {
                          btnStyle =
                            'bg-[#FAF3E3]/50 text-[#1B1714]/45 border-[#1B1714]/25';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [round.id]: opt.id }))
                          }
                          className={`tactile-btn text-left p-3 rounded-xl border-2 transition-all touch-manipulation ${btnStyle}`}
                        >
                          <div className="font-editorial font-black text-sm leading-tight">
                            {opt.label}
                          </div>
                          <div className="font-mono-tech text-[10px] opacity-80 mt-0.5">
                            {opt.shortDesc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isAnswered && track && (
                  <div
                    className={`rounded-2xl p-3.5 border-2 border-[#1B1714] text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-[#009B72]/15 text-[#1B1714]'
                        : 'bg-[#9B2226]/12 text-[#1B1714]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-extrabold mb-1.5">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-[#009B72] shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#9B2226] shrink-0" />
                      )}
                      <span>
                        {isCorrect ? '精准捕捉！' : '差一点点 · '}
                        {track.artist}《{track.title}》({track.year})
                      </span>
                    </div>
                    <p className="text-[#1B1714]/85">{round.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== PART B: 6 TRANSATLANTIC VINYL PASSPORT CARDS ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#9B2226] text-[#FAF3E3] font-mono-tech text-xs font-extrabold mb-2">
              VINYL PASSPORT · 跨大西洋黑胶护照
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl text-[#1B1714]">
              六座节奏港口打卡印记
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F77F00] text-[#1B1714] border-2 border-[#1B1714] shadow-[4px_4px_0_#1B1714] font-mono-tech text-xs font-extrabold">
            <Compass className="w-4 h-4" />
            <span>
              已打卡 {checkedStops.length} / {GROOVE_PASSPORT_STOPS.length} 座港口
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GROOVE_PASSPORT_STOPS.map((stop) => {
            const stamped = checkedStops.includes(stop.id);
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => toggleStop(stop.id)}
                className={`tactile-btn text-left rounded-[1.6rem] p-5 border-2 border-[#1B1714] transition-all flex flex-col justify-between touch-manipulation ${
                  stamped
                    ? 'bg-[#1B1714] text-[#FAF3E3] shadow-[6px_6px_0_#009B72] -translate-y-0.5'
                    : 'bg-white text-[#1B1714] shadow-[5px_5px_0_#1B1714] hover:bg-[#F77F00]/12'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-extrabold border border-[#1B1714]"
                      style={{ backgroundColor: stop.accent, color: '#FAF3E3' }}
                    >
                      {stop.era}
                    </span>
                    <span
                      className={`font-mono-tech text-[11px] font-extrabold inline-flex items-center gap-1 ${
                        stamped ? 'text-[#F77F00]' : 'text-[#1B1714]/50'
                      }`}
                    >
                      {stamped ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5" /> 已盖章
                        </>
                      ) : (
                        '点此打卡'
                      )}
                    </span>
                  </div>
                  <div className="font-mono-tech text-[11px] font-bold opacity-75">
                    {stop.city}
                  </div>
                  <h4 className="font-editorial font-black text-lg mt-0.5 mb-2">
                    {stop.venue}
                  </h4>
                  <p
                    className={`text-xs leading-relaxed ${
                      stamped ? 'text-[#FAF3E3]/80' : 'text-[#1B1714]/80'
                    }`}
                  >
                    {stop.ritual}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
