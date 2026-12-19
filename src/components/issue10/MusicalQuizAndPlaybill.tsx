import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  CheckCircle2,
  XCircle,
  Ticket,
  Award,
  Sparkles,
} from 'lucide-react';
import {
  MUSICAL_QUIZ,
  MUSICAL_TRACKS,
  PLAYBILL_CARDS,
} from './musicalData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

const STORAGE_KEY = 'sonora-issue10-playbill-stamps';

export default function MusicalQuizAndPlaybill() {
  const playback = useStore(realTrackState);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [stamps, setStamps] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setStamps(parsed);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const toggleStamp = (id: string) => {
    setStamps((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = MUSICAL_QUIZ.filter((q) => answers[q.id] === q.correctId).length;

  return (
    <div className="space-y-14">
      {/* ==================== PART 1: 4-QUESTION AUDIO QUIZ ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#171717] text-[#FFCA28] font-mono-tech text-xs font-extrabold mb-2">
              LISTENING EXAM · 4 QUESTIONS
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#171717]">
              音乐剧听觉辨析考场
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF8F3] border-2 border-[#171717] shadow-[4px_4px_0_#171717] font-mono-tech text-xs sm:text-sm font-extrabold">
            <Award className="w-4 h-4 text-[#D62828]" />
            <span>
              当前战绩：{correctCount} / {MUSICAL_QUIZ.length}
              {answeredCount === MUSICAL_QUIZ.length
                ? correctCount === MUSICAL_QUIZ.length
                  ? ' · 剧场资深戏迷'
                  : ' · 已完成通关'
                : ''}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MUSICAL_QUIZ.map((q, index) => {
            const track = MUSICAL_TRACKS[q.clueTrackId];
            const picked = answers[q.id];
            const isCorrect = picked === q.correctId;
            const isCurrent = track && playback.activeTrackId === track.id;
            const isPlaying = isCurrent && playback.status === 'playing';
            const isLoading = isCurrent && playback.status === 'loading';

            return (
              <div
                key={q.id}
                className="bg-[#FAF8F3] text-[#171717] rounded-[2rem] p-5 sm:p-6 border-2 border-[#171717] shadow-[7px_7px_0_#171717] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#1D2D50] text-white">
                      Q0{index + 1}
                    </span>
                    {track && (
                      <button
                        type="button"
                        onClick={() =>
                          toggleRealTrack({
                            id: track.id,
                            title: `${track.title} · 《${track.show}》`,
                            artist: track.performer,
                            previewUrl: track.previewUrl,
                            color: track.color,
                            genreLabel: track.regionLabel,
                          })
                        }
                        className="tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D62828] text-white border-2 border-[#171717] text-[11px] font-extrabold"
                      >
                        {isLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : isPlaying ? (
                          <Square className="w-3 h-3 fill-current" />
                        ) : (
                          <Play className="w-3 h-3 fill-current" />
                        )}
                        <span>{isPlaying ? '暂停线索' : '播放听觉线索'}</span>
                      </button>
                    )}
                  </div>

                  <p className="font-bold text-sm sm:text-base leading-snug mb-1.5">{q.question}</p>
                  <p className="font-mono-tech text-[11px] text-[#171717]/60 mb-4">{q.clueHint}</p>

                  <div className="space-y-2">
                    {q.options.map((opt) => {
                      const chosen = picked === opt.id;
                      const showRight = Boolean(picked) && opt.id === q.correctId;
                      const showWrong = chosen && opt.id !== q.correctId;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                          className={`tactile-btn touch-manipulation w-full text-left px-3.5 py-2.5 rounded-2xl border-2 text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition-all ${
                            showRight
                              ? 'bg-[#0F8B6D] text-white border-[#171717]'
                              : showWrong
                                ? 'bg-[#D62828] text-white border-[#171717]'
                                : 'bg-white text-[#171717] border-[#171717]/30 hover:border-[#171717]'
                          }`}
                        >
                          <span>
                            <span className="font-mono-tech uppercase mr-2 opacity-75">
                              {opt.id}.
                            </span>
                            {opt.text}
                          </span>
                          {showRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                          {showWrong && <XCircle className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {picked && (
                  <div
                    className={`mt-4 p-3.5 rounded-2xl border-2 border-[#171717] text-xs leading-relaxed ${
                      isCorrect ? 'bg-[#FFCA28]/35' : 'bg-[#FF4D8D]/15'
                    }`}
                  >
                    <span className="font-extrabold mr-1.5">
                      {isCorrect ? '精准命中：' : '解析提示：'}
                    </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== PART 2: 6 COLLECTIBLE PLAYBILL STUB CARDS ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D62828] text-white border-2 border-[#171717] font-mono-tech text-xs font-extrabold mb-2">
              PLAYBILL CHECKLIST · 6 MUST-SEE SHOWS
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#171717]">
              六张入坑戏单打卡卡
            </h2>
            <p className="text-sm sm:text-base text-[#171717]/80 mt-1">
              点击票根盖章标记已刷或必看，进度自动保存在你的浏览器里。
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] text-[#FFCA28] font-mono-tech text-xs sm:text-sm font-extrabold">
            <Ticket className="w-4 h-4" />
            <span>已盖章打卡：{stamps.length} / {PLAYBILL_CARDS.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PLAYBILL_CARDS.map((card) => {
            const stamped = stamps.includes(card.id);
            const track = MUSICAL_TRACKS[card.trackId];
            const isCurrent = track && playback.activeTrackId === track.id;
            const isPlaying = isCurrent && playback.status === 'playing';

            return (
              <div
                key={card.id}
                className={`relative bg-[#FAF8F3] text-[#171717] rounded-[1.75rem] border-2 border-[#171717] shadow-[6px_6px_0_#171717] overflow-hidden flex flex-col justify-between transition-transform ${
                  stamped ? 'ring-4 ring-[#D62828]' : ''
                }`}
              >
                {/* Playbill Header Band */}
                <div
                  className="px-4 py-3 border-b-2 border-[#171717] flex items-center justify-between gap-2"
                  style={{ backgroundColor: card.color, color: card.textColor }}
                >
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] font-extrabold tracking-widest opacity-85 truncate">
                      PLAYBILL · {card.regionLabel}
                    </div>
                    <div className="font-editorial font-black text-xl leading-tight mt-0.5">
                      《{card.show}》
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-black/20 text-[10px] font-extrabold shrink-0">
                    {card.entryLevel}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="font-mono-tech text-[11px] font-bold text-[#171717]/60 mb-1.5">
                      {card.showEn} · {card.vibeTag}
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#171717]/88">
                      {card.pitch}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-dashed border-[#171717]/25">
                    {track && (
                      <button
                        type="button"
                        onClick={() =>
                          toggleRealTrack({
                            id: track.id,
                            title: `${track.title} · 《${track.show}》`,
                            artist: track.performer,
                            previewUrl: track.previewUrl,
                            color: track.color,
                            genreLabel: track.regionLabel,
                          })
                        }
                        className="tactile-btn touch-manipulation inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border-2 border-[#171717] text-xs font-extrabold hover:bg-[#FFCA28]"
                      >
                        {isPlaying ? (
                          <Square className="w-3 h-3 fill-current" />
                        ) : (
                          <Play className="w-3 h-3 fill-current" />
                        )}
                        <span>{isPlaying ? '停止' : '试听'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleStamp(card.id)}
                      className={`tactile-btn touch-manipulation flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-[#171717] text-xs font-extrabold transition-all ${
                        stamped
                          ? 'bg-[#D62828] text-white'
                          : 'bg-[#171717] text-[#FFCA28]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{stamped ? '已盖章打卡 ✓' : '盖章加入戏单'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
