import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, Stamp } from 'lucide-react';
import { CHINESE_QUIZ, ARCHIVE_STAMPS } from './chineseMusicData';

export default function ChineseMusicQuizAndArchive() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [collected, setCollected] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = CHINESE_QUIZ.reduce((acc, q) => {
    const pick = answers[q.id];
    if (pick !== undefined && q.options[pick]?.correct) return acc + 1;
    return acc;
  }, 0);
  const stampCount = Object.values(collected).filter(Boolean).length;

  return (
    <div className="space-y-12">
      {/* PART 1: 4-QUESTION LISTENING AESTHETICS QUIZ */}
      <div className="bg-[#F7F3E9] text-[#171717] rounded-[2.25rem] p-5 sm:p-9 border-2 border-[#171717] shadow-[10px_10px_0_#171717]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#D1382B] text-white font-mono-tech text-[11px] font-extrabold uppercase tracking-widest">
              QUIZ · 中国乐听觉美学考场
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-2">
              四道实战听感题，测测你的东方耳力
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-4 py-1.5 rounded-full bg-[#E8B838] border-2 border-[#171717] font-mono-tech text-xs font-extrabold">
              得分 {correctCount} / {CHINESE_QUIZ.length}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="tactile-btn touch-manipulation p-2 rounded-full bg-white border-2 border-[#171717] hover:bg-[#171717] hover:text-white"
                aria-label="重置考题"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHINESE_QUIZ.map((q, qIdx) => {
            const picked = answers[q.id];
            const hasAnswered = picked !== undefined;
            const isCorrect = hasAnswered && q.options[picked]?.correct;

            return (
              <div
                key={q.id}
                className="bg-white rounded-[1.75rem] p-5 border-2 border-[#171717] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tech text-[11px] font-extrabold text-[#1B4F9C]">
                    QUESTION 0{qIdx + 1}
                  </span>
                  <p className="font-bold text-sm sm:text-[15px] leading-relaxed mt-1 mb-4">
                    {q.clue}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const selected = picked === oIdx;
                      let btnStyle = 'bg-[#F7F3E9] text-[#171717] hover:bg-[#E8B838]/40';
                      if (hasAnswered) {
                        if (opt.correct) btnStyle = 'bg-[#0F8B6D] text-white';
                        else if (selected) btnStyle = 'bg-[#D1382B] text-white';
                        else btnStyle = 'bg-[#F7F3E9]/60 text-[#171717]/45';
                      }
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          disabled={hasAnswered}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`tactile-btn touch-manipulation w-full text-left px-3.5 py-2.5 rounded-2xl border-2 border-[#171717] text-xs sm:text-sm font-bold transition-colors ${btnStyle}`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {hasAnswered && (
                  <div
                    className={`mt-4 p-3 rounded-2xl text-xs leading-relaxed font-medium border ${
                      isCorrect
                        ? 'bg-[#0F8B6D]/12 border-[#0F8B6D] text-[#171717]'
                        : 'bg-[#D1382B]/12 border-[#D1382B] text-[#171717]'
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

      {/* PART 2: 6 ORIENTAL MASTERPIECE COLLECTIBLE STAMP CARDS */}
      <div className="bg-[#171717] text-[#F7F3E9] rounded-[2.25rem] p-5 sm:p-9 border-2 border-[#171717] shadow-[10px_10px_0_rgba(23,23,23,0.22)]">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8B838] text-[#171717] font-mono-tech text-[11px] font-extrabold uppercase tracking-widest">
              <Stamp className="w-3.5 h-3.5" />
              <span>ARCHIVE STAMPS · 东方名曲镇馆打卡卡</span>
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-2">
              听完六大传世瞬间，盖下你的朱砂藏书印
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/12 border border-white/25 font-mono-tech text-xs font-extrabold text-[#E8B838]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>已盖章 {stampCount} / {ARCHIVE_STAMPS.length}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ARCHIVE_STAMPS.map((item) => {
            const isStamped = !!collected[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setCollected((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                className={`tactile-btn touch-manipulation text-left p-4 rounded-[1.5rem] border-2 transition-all flex flex-col justify-between gap-3 ${
                  isStamped
                    ? 'bg-[#F7F3E9] text-[#171717] border-[#E8B838] shadow-[4px_4px_0_#E8B838]'
                    : 'bg-white/6 text-[#F7F3E9] border-white/20 hover:border-[#E8B838]/70'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div
                      className={`font-mono-tech text-[10px] font-bold ${
                        isStamped ? 'text-[#171717]/60' : 'text-[#E8B838]'
                      }`}
                    >
                      {item.instrument}
                    </div>
                    <h4 className="font-editorial font-black text-lg mt-0.5 leading-snug">
                      {item.title}
                    </h4>
                  </div>

                  {/* Vermilion Chinese seal badge */}
                  <span
                    className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center font-editorial font-black text-xs shrink-0 transition-transform ${
                      isStamped
                        ? 'bg-[#D1382B] text-[#F7F3E9] border-[#171717] -rotate-6 scale-105'
                        : 'bg-white/8 text-white/60 border-white/25'
                    }`}
                  >
                    {item.seal}
                  </span>
                </div>

                <p
                  className={`text-xs leading-relaxed ${
                    isStamped ? 'text-[#171717]/80' : 'text-white/75'
                  }`}
                >
                  {item.moment}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-dashed border-current/20 text-[11px] font-mono-tech font-bold">
                  <span>{isStamped ? '已入藏 · 朱砂验讫' : '点击盖下听觉藏书印'}</span>
                  <CheckCircle2
                    className={`w-4 h-4 ${isStamped ? 'text-[#0F8B6D]' : 'opacity-35'}`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
