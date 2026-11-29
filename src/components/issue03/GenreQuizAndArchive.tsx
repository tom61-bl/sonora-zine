import React, { useState } from 'react';
import { CheckCircle2, Disc, Sparkles, RotateCcw } from 'lucide-react';
import { GENRE_QUIZ_ITEMS, MILESTONE_VINYLS } from './genreData';

export default function GenreQuizAndArchive() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [collected, setCollected] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = GENRE_QUIZ_ITEMS.reduce((acc, q) => {
    const pick = answers[q.id];
    if (pick !== undefined && q.options[pick]?.correct) return acc + 1;
    return acc;
  }, 0);

  const collectedCount = Object.values(collected).filter(Boolean).length;

  return (
    <div className="space-y-12">
      {/* PART 1: MUSICOLOGY DEDUCTION QUIZ */}
      <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.5rem] p-5 sm:p-9 border-2 border-[#171717] shadow-[10px_10px_0_#171717]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#F2353C] text-white font-mono-tech text-[11px] font-extrabold uppercase tracking-widest">
              QUIZ · 风格辨析考场
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-2">
              四道音乐学线索，测测你的听觉雷达
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-4 py-1.5 rounded-full bg-[#FFEB2B] border-2 border-[#171717] font-mono-tech text-xs font-extrabold">
              得分 {correctCount} / {GENRE_QUIZ_ITEMS.length}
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
          {GENRE_QUIZ_ITEMS.map((q, qIdx) => {
            const picked = answers[q.id];
            const hasAnswered = picked !== undefined;
            const isCorrect = hasAnswered && q.options[picked]?.correct;

            return (
              <div
                key={q.id}
                className="bg-white rounded-[1.75rem] p-5 border-2 border-[#171717] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tech text-[11px] font-extrabold text-[#1E4AD8]">
                    CLUE 0{qIdx + 1}
                  </span>
                  <p className="font-bold text-sm sm:text-[15px] leading-relaxed mt-1 mb-4">
                    {q.clue}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const selected = picked === oIdx;
                      let btnStyle = 'bg-[#FAF8F3] text-[#171717] hover:bg-[#FFEB2B]/50';
                      if (hasAnswered) {
                        if (opt.correct) btnStyle = 'bg-[#00A66C] text-white';
                        else if (selected) btnStyle = 'bg-[#F2353C] text-white';
                        else btnStyle = 'bg-[#FAF8F3]/60 text-[#171717]/45';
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
                        ? 'bg-[#00A66C]/12 border-[#00A66C] text-[#171717]'
                        : 'bg-[#F2353C]/12 border-[#F2353C] text-[#171717]'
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

      {/* PART 2: 6 MILESTONE VINYL ARCHIVE CHECK-IN */}
      <div className="bg-[#171717] text-[#FAF8F3] rounded-[2.5rem] p-5 sm:p-9 border-2 border-[#171717] shadow-[10px_10px_0_rgba(23,23,23,0.22)]">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFEB2B] text-[#171717] font-mono-tech text-[11px] font-extrabold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>VINYL ARCHIVE · 镇馆唱片打卡墙</span>
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-2">
              六张里程碑唱片，收进你的青年听觉胶囊
            </h3>
          </div>

          <span className="px-4 py-1.5 rounded-full bg-white/12 border border-white/25 font-mono-tech text-xs font-extrabold text-[#FFEB2B]">
            已点亮 {collectedCount} / {MILESTONE_VINYLS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MILESTONE_VINYLS.map((vinyl) => {
            const isChecked = !!collected[vinyl.id];
            return (
              <button
                key={vinyl.id}
                type="button"
                onClick={() =>
                  setCollected((prev) => ({ ...prev, [vinyl.id]: !prev[vinyl.id] }))
                }
                className="tactile-btn touch-manipulation text-left rounded-[1.75rem] p-5 border-2 border-[#171717] transition-all hover:rotate-0 hover:-translate-y-1 flex flex-col justify-between"
                style={{
                  backgroundColor: vinyl.color,
                  color: vinyl.textColor,
                  transform: isChecked ? 'rotate(0deg)' : `rotate(${vinyl.rotate})`,
                  boxShadow: isChecked ? '0 0 0 3px #FFEB2B' : '6px 6px 0 rgba(0,0,0,0.35)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#171717] text-white text-[11px] font-extrabold">
                      {vinyl.genre}
                    </span>
                    <span className="font-mono-tech text-[11px] font-extrabold opacity-80">
                      {vinyl.year}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-editorial font-black text-xl leading-snug">
                      {vinyl.album}
                    </h4>
                    <Disc
                      className={`w-6 h-6 shrink-0 mt-0.5 ${isChecked ? 'animate-spin' : ''}`}
                      style={{ animationDuration: '5s' }}
                    />
                  </div>
                  <p className="font-mono-tech text-xs font-bold opacity-85 mt-1 mb-3">
                    {vinyl.artist}
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed opacity-92 mb-4">
                    {vinyl.reason}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-full bg-white/90 text-[#171717] w-fit">
                  <CheckCircle2 className={`w-4 h-4 ${isChecked ? 'text-[#00A66C]' : 'text-[#171717]/35'}`} />
                  <span>{isChecked ? '已收入胶囊' : '点击标记必听'}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
