import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  Ticket,
  Sparkles,
} from 'lucide-react';
import {
  BOX_SEAT_ARCHIVES,
  VOCAL_TRACKS,
  VOICE_COUNT_OPTIONS,
  VOICE_COUNT_ROUNDS,
  type VoiceCountAnswerId,
} from './vocalData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

const BOX_SEAT_STORAGE_KEY = 'sonora-issue20-box-seats';

export default function OneVoiceOrManyGame() {
  const playback = useStore(realTrackState);
  const [answers, setAnswers] = useState<Record<string, VoiceCountAnswerId>>({});
  const [checkedSeats, setCheckedSeats] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(BOX_SEAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCheckedSeats(parsed);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const toggleSeat = (id: string) => {
    setCheckedSeats((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(BOX_SEAT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const correctCount = VOICE_COUNT_ROUNDS.filter(
    (r) => answers[r.id] === r.correctAnswer
  ).length;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-16">
      {/* ==================== PART A: ONE VOICE OR MANY? BLIND LISTENING ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#6D28D9] text-[#FAF6F0] font-mono-tech text-xs font-extrabold mb-2">
              REAL EAR CHALLENGE · 4 AUTHENTIC CLIPS
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#1E1428]">
              真耳挑战：几个人在同时开口？
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#1E1428] shadow-[4px_4px_0_#1E1428] font-mono-tech text-xs sm:text-sm font-extrabold">
              <Award className="w-4 h-4 text-[#C2410C]" />
              <span>
                已破译 {correctCount} / {VOICE_COUNT_ROUNDS.length}
              </span>
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="tactile-btn p-2 rounded-full bg-[#FAF6F0] border-2 border-[#1E1428] text-[#1E1428] touch-manipulation"
                aria-label="重置真耳挑战"
                title="重新挑战"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Vocal Seal Tray */}
        <div className="bg-[#1E1428] text-[#FAF6F0] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#1E1428] shadow-[6px_6px_0_#6D28D9] mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono-tech text-[11px] font-extrabold text-[#E9C46A] uppercase">
              ACOUSTIC SEAL CASE · 声纹火漆印盒
            </span>
            <span className="font-mono-tech text-[11px] text-[#FAF6F0]/70">
              {correctCount === VOICE_COUNT_ROUNDS.length
                ? '四枚声纹火漆全部点亮，耳朵已经识破人声魔术！'
                : '听完原声并猜对发声人数，即可盖下一枚声纹印'}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {VOICE_COUNT_ROUNDS.map((round) => {
              const unlocked = answers[round.id] === round.correctAnswer;
              return (
                <div
                  key={round.id}
                  className={`rounded-xl p-3 border-2 transition-all ${
                    unlocked
                      ? 'border-[#E9C46A] -rotate-1 shadow-[3px_3px_0_#E9C46A]'
                      : 'border-dashed border-[#FAF6F0]/25 bg-white/5 text-[#FAF6F0]/40'
                  }`}
                  style={
                    unlocked
                      ? {
                          backgroundColor: round.sealColor,
                          color: round.sealTextColor,
                        }
                      : undefined
                  }
                >
                  <div className="font-mono-tech text-[10px] font-extrabold uppercase">
                    {unlocked ? round.sealCode : `CLIP ${round.roundNumber}`}
                  </div>
                  <div className="font-editorial font-black text-sm mt-0.5">
                    {unlocked ? round.sealTitle : '等待破译'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Round Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {VOICE_COUNT_ROUNDS.map((round) => {
            const track = VOCAL_TRACKS[round.trackId];
            if (!track) return null;
            const chosen = answers[round.id];
            const isCorrect = chosen === round.correctAnswer;
            const isActive = playback.activeTrackId === track.id;
            const isLoading = isActive && playback.status === 'loading';
            const isPlaying = isActive && playback.status === 'playing';

            return (
              <div
                key={round.id}
                className="bg-white rounded-[1.85rem] p-5 border-2 border-[#1E1428] shadow-[6px_6px_0_#1E1428] flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1E1428] text-[#E9C46A] font-mono-tech text-[11px] font-extrabold">
                      ROUND {round.roundNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        toggleRealTrack({
                          id: track.id,
                          title: chosen ? track.title : `真耳盲听 #${round.roundNumber}`,
                          artist: chosen ? track.artist : '神秘人声实录',
                          previewUrl: track.previewUrl,
                          color: track.color,
                          genreLabel: '真耳挑战',
                        })
                      }
                      className="tactile-btn inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#6D28D9] text-[#FAF6F0] border-2 border-[#1E1428] font-extrabold text-xs touch-manipulation"
                    >
                      {isLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : isPlaying ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      )}
                      <span>{isPlaying ? '暂停片段' : '试听盲听原声'}</span>
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-[#1E1428]/85 leading-relaxed mb-4">
                    {round.clue}
                  </p>

                  {/* 4 Choices */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {VOICE_COUNT_OPTIONS.map((opt) => {
                      const picked = chosen === opt.id;
                      const rightChoice = opt.id === round.correctAnswer;
                      let btnStyle =
                        'bg-[#FAF6F0] text-[#1E1428] border-[#1E1428]/35 hover:border-[#6D28D9]';
                      if (chosen) {
                        if (rightChoice) {
                          btnStyle =
                            'bg-[#E9C46A] text-[#1E1428] border-[#1E1428] font-extrabold';
                        } else if (picked) {
                          btnStyle =
                            'bg-[#C2410C]/15 text-[#C2410C] border-[#C2410C]';
                        } else {
                          btnStyle =
                            'bg-[#FAF6F0]/60 text-[#1E1428]/45 border-[#1E1428]/15';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [round.id]: opt.id }))
                          }
                          className={`p-2.5 rounded-xl border-2 text-left transition-all touch-manipulation ${btnStyle}`}
                        >
                          <div className="text-xs font-extrabold">{opt.shortLabel}</div>
                          <div className="text-[10px] opacity-75 mt-0.5">{opt.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Acoustic Secret Reveal */}
                {chosen && (
                  <div
                    className={`rounded-2xl p-3.5 border-2 text-xs sm:text-sm leading-relaxed ${
                      isCorrect
                        ? 'bg-[#E9C46A]/35 border-[#1E1428] text-[#1E1428]'
                        : 'bg-[#C2410C]/10 border-[#C2410C] text-[#1E1428]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-extrabold mb-1">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-[#6D28D9] shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#C2410C] shrink-0" />
                      )}
                      <span>
                        {isCorrect ? '猜对了！' : '差一点！'}原声揭晓：{track.artist}《
                        {track.chineseTitle}》
                      </span>
                    </div>
                    <p className="text-xs opacity-90">{round.acousticSecret}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== PART B: 6 THEATER BOX-SEAT VOCAL ARCHIVE CARDS ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C2410C] text-[#FAF6F0] font-mono-tech text-xs font-extrabold mb-2">
              <Ticket className="w-3.5 h-3.5" />
              OPERA BOX-SEAT ARCHIVE · 剧院包厢档案打卡
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#1E1428]">
              六座装下人类极声的建筑
            </h2>
          </div>
          <div className="px-4 py-2 rounded-full bg-[#1E1428] text-[#E9C46A] font-mono-tech text-xs font-extrabold">
            已入座 {checkedSeats.length} / {BOX_SEAT_ARCHIVES.length} 座包厢
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BOX_SEAT_ARCHIVES.map((seat) => {
            const stamped = checkedSeats.includes(seat.id);
            return (
              <button
                key={seat.id}
                type="button"
                onClick={() => toggleSeat(seat.id)}
                className={`group relative rounded-[1.75rem] p-5 border-2 border-[#1E1428] text-left transition-all touch-manipulation ${
                  stamped
                    ? 'shadow-[6px_6px_0_#6D28D9] -translate-y-0.5'
                    : 'bg-white shadow-[5px_5px_0_#1E1428] hover:-translate-y-0.5'
                }`}
                style={
                  stamped
                    ? { backgroundColor: seat.color, color: seat.textColor }
                    : undefined
                }
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b-2 border-dashed border-current/30">
                  <span className="font-mono-tech text-[11px] font-extrabold">
                    {seat.seatCode}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-current/40">
                    <Sparkles className="w-3 h-3" />
                    {stamped ? '已盖入场戳' : '点击入座'}
                  </span>
                </div>

                <h3 className="font-editorial font-black text-xl leading-snug">
                  {seat.venue}
                </h3>
                <div className="font-mono-tech text-[11px] opacity-80 mt-0.5">
                  {seat.location} · {seat.era}
                </div>
                <div className="mt-2.5 inline-block px-2.5 py-0.5 rounded-lg bg-black/10 font-mono-tech text-[11px] font-bold">
                  {seat.acousticFeature}
                </div>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed opacity-90">
                  {seat.memoryNote}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
