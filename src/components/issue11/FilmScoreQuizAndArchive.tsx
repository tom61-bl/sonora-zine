import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Film, Clapperboard } from 'lucide-react';
import { FILM_QUIZ, FILM_ARCHIVE_CARDS } from './filmScoreData';

export default function FilmScoreQuizAndArchive() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [stamped, setStamped] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = FILM_QUIZ.reduce((acc, q) => {
    const pick = answers[q.id];
    if (pick !== undefined && q.options[pick]?.correct) return acc + 1;
    return acc;
  }, 0);
  const stampedCount = Object.values(stamped).filter(Boolean).length;

  return (
    <div className="space-y-12">
      {/* PART 1: 4-QUESTION AUDIO-VISUAL MATCHING QUIZ */}
      <div className="bg-[#F8F5EE] text-[#141414] rounded-[2.25rem] p-5 sm:p-9 border-2 border-[#141414] shadow-[10px_10px_0_#141414]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E63946] text-white font-mono-tech text-[11px] font-extrabold uppercase tracking-widest">
              <Clapperboard className="w-3.5 h-3.5" />
              DIRECTOR’S CUT QUIZ · 音画匹配实战考场
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-2">
              四道场记考题，测测你的“银幕听觉雷达”
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-4 py-1.5 rounded-full bg-[#FFB703] border-2 border-[#141414] font-mono-tech text-xs font-extrabold">
              得分 {correctCount} / {FILM_QUIZ.length}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="tactile-btn touch-manipulation p-2 rounded-full bg-white border-2 border-[#141414] hover:bg-[#141414] hover:text-[#FFB703]"
                aria-label="重置考题"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FILM_QUIZ.map((q, qIdx) => {
            const picked = answers[q.id];
            const hasAnswered = picked !== undefined;
            const isCorrect = hasAnswered && q.options[picked]?.correct;

            return (
              <div
                key={q.id}
                className="bg-white rounded-[1.75rem] p-5 border-2 border-[#141414] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tech text-[11px] font-extrabold text-[#00A8E8]">
                    TAKE 0{qIdx + 1}
                  </span>
                  <p className="font-bold text-sm sm:text-[15px] leading-relaxed mt-1 mb-4">
                    {q.clue}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const selected = picked === oIdx;
                      let btnStyle = 'bg-[#F8F5EE] text-[#141414] hover:bg-[#FFB703]/45';
                      if (hasAnswered) {
                        if (opt.correct) btnStyle = 'bg-[#00A8E8] text-[#141414]';
                        else if (selected) btnStyle = 'bg-[#E63946] text-white';
                        else btnStyle = 'bg-[#F8F5EE]/60 text-[#141414]/45';
                      }
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          disabled={hasAnswered}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`tactile-btn touch-manipulation w-full text-left px-3.5 py-2.5 rounded-2xl border-2 border-[#141414] text-xs sm:text-sm font-bold transition-colors ${btnStyle}`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {hasAnswered && (
                  <div
                    className={`mt-4 p-3 rounded-2xl border-2 border-[#141414] text-xs leading-relaxed font-medium ${
                      isCorrect ? 'bg-[#00A8E8]/18' : 'bg-[#E63946]/12'
                    }`}
                  >
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* PART 2: 6 COLLECTIBLE 35MM FILM FRAME ARCHIVE CARDS */}
      <div className="bg-[#141414] text-[#F8F5EE] rounded-[2.25rem] p-5 sm:p-9 border-2 border-[#141414] shadow-[10px_10px_0_#E63946]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFB703] text-[#141414] font-mono-tech text-[11px] font-extrabold uppercase tracking-widest">
              <Film className="w-3.5 h-3.5" />
              35MM OST ARCHIVE · 胶片原声打卡卡
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-2 text-[#F8F5EE]">
              六张影史 35mm 原声胶片，听完即盖章收藏
            </h3>
          </div>
          <div className="px-4 py-1.5 rounded-full bg-[#F8F5EE] text-[#141414] border-2 border-[#FFB703] font-mono-tech text-xs font-extrabold">
            已冲印收藏 {stampedCount} / {FILM_ARCHIVE_CARDS.length}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FILM_ARCHIVE_CARDS.map((card) => {
            const isChecked = !!stamped[card.id];
            return (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  setStamped((prev) => ({
                    ...prev,
                    [card.id]: !prev[card.id],
                  }))
                }
                className={`tactile-btn touch-manipulation text-left rounded-[1.5rem] p-4 border-2 transition-all flex flex-col justify-between ${
                  isChecked
                    ? 'bg-[#FFB703] text-[#141414] border-[#F8F5EE] shadow-[5px_5px_0_#F8F5EE]'
                    : 'bg-[#1F1F1F] text-[#F8F5EE] border-[#F8F5EE]/25 hover:border-[#FFB703]'
                }`}
              >
                <div>
                  {/* Sprocket Holes Strip */}
                  <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-dashed border-current/25">
                    <span className="font-mono-tech text-[10px] font-extrabold tracking-widest opacity-80">
                      {card.reelNo}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-extrabold border border-[#141414]"
                      style={{
                        backgroundColor: isChecked ? '#141414' : card.color,
                        color: isChecked ? '#FFB703' : card.color === '#E63946' ? '#FFFFFF' : '#141414',
                      }}
                    >
                      {card.moodBadge}
                    </span>
                  </div>

                  <div className="font-editorial font-black text-xl leading-snug">{card.film}</div>
                  <div className="font-mono-tech text-[11px] opacity-75 mt-0.5">
                    {card.trackTitle} · {card.composer}
                  </div>
                  <p className="text-xs leading-relaxed opacity-85 mt-3">{card.cueTip}</p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-dashed border-current/20 flex items-center justify-between font-mono-tech text-[11px] font-extrabold">
                  <span>{isChecked ? '✓ 已冲印入库' : '点击打卡收藏'}</span>
                  <CheckCircle2 className={`w-4 h-4 ${isChecked ? 'opacity-100' : 'opacity-35'}`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
