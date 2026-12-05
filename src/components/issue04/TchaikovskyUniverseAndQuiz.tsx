import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, Ticket } from 'lucide-react';
import { TCHAIK_QUIZ, CONCERT_BINGO } from './tchaikovskyData';
import { SymphonyTrackCard } from './TchaikovskyVisuals';

const UNIVERSE_IDS = [
  'ext-swanlake',
  'ext-piano1',
  'ext-1812',
  'ext-nutcracker',
  'ext-sym6',
];

export default function TchaikovskyUniverseAndQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedBingo, setCheckedBingo] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = TCHAIK_QUIZ.reduce((acc, q) => {
    const pick = answers[q.id];
    if (pick !== undefined && q.options[pick]?.correct) return acc + 1;
    return acc;
  }, 0);
  const bingoCount = Object.values(checkedBingo).filter(Boolean).length;

  return (
    <div className="space-y-14">
      {/* PART 1: EXTENDED TCHAIKOVSKY UNIVERSE (5 REAL ORCHESTRAL CLASSICS) */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#171717] text-[#FFCB1F] font-mono-tech text-xs font-extrabold tracking-widest uppercase">
              ENCORE · 柴可夫斯基全宇宙延伸听单
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl mt-2 text-[#171717]">
              走出音乐厅，继续听遍老柴的五个侧面
            </h2>
          </div>
          <p className="text-xs sm:text-sm max-w-md text-[#171717]/80 leading-relaxed">
            芭蕾童话、钢琴协奏巅峰、真实火炮史诗、冬夜胡桃夹子与悲怆绝笔——全部配备真实管弦乐团原声直听。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {UNIVERSE_IDS.map((id) => (
            <SymphonyTrackCard key={id} trackId={id} compact />
          ))}
        </div>
      </div>

      {/* PART 2: CONCERT LISTENING QUIZ */}
      <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.5rem] p-5 sm:p-9 border-2 border-[#171717] shadow-[10px_10px_0_#171717]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#C82829] text-white font-mono-tech text-[11px] font-extrabold uppercase tracking-widest">
              QUIZ · 音乐会听觉线索考场
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-2">
              四道实战线索，进场前先热身
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-4 py-1.5 rounded-full bg-[#FFCB1F] border-2 border-[#171717] font-mono-tech text-xs font-extrabold">
              得分 {correctCount} / {TCHAIK_QUIZ.length}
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
          {TCHAIK_QUIZ.map((q, qIdx) => {
            const picked = answers[q.id];
            const hasAnswered = picked !== undefined;
            const isCorrect = hasAnswered && q.options[picked]?.correct;

            return (
              <div
                key={q.id}
                className="bg-white rounded-[1.75rem] p-5 border-2 border-[#171717] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tech text-[11px] font-extrabold text-[#16388C]">
                    CLUE 0{qIdx + 1}
                  </span>
                  <p className="font-bold text-sm sm:text-[15px] leading-relaxed mt-1 mb-4">
                    {q.clue}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const selected = picked === oIdx;
                      let btnStyle = 'bg-[#FAF8F3] text-[#171717] hover:bg-[#FFCB1F]/50';
                      if (hasAnswered) {
                        if (opt.correct) btnStyle = 'bg-[#0D8A72] text-white';
                        else if (selected) btnStyle = 'bg-[#C82829] text-white';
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
                        ? 'bg-[#0D8A72]/12 border-[#0D8A72] text-[#171717]'
                        : 'bg-[#C82829]/12 border-[#C82829] text-[#171717]'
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

      {/* PART 3: LIVE CONCERT BINGO CHECKLIST */}
      <div className="bg-[#171717] text-[#FAF8F3] rounded-[2.5rem] p-5 sm:p-9 border-2 border-[#171717] shadow-[10px_10px_0_rgba(23,23,23,0.22)]">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFCB1F] text-[#171717] font-mono-tech text-[11px] font-extrabold uppercase tracking-widest">
              <Ticket className="w-3.5 h-3.5" />
              <span>CONCERT BINGO · 音乐会现场听点打卡单</span>
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-2">
              六个必捕捉的现场瞬间，听完记得来点亮
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/12 border border-white/25 font-mono-tech text-xs font-extrabold text-[#FFCB1F]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>已捕捉 {bingoCount} / {CONCERT_BINGO.length}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {CONCERT_BINGO.map((item) => {
            const checked = !!checkedBingo[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setCheckedBingo((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                className={`tactile-btn touch-manipulation text-left rounded-[1.5rem] p-4 border-2 transition-all flex flex-col justify-between gap-3 ${
                  checked
                    ? 'bg-[#FFCB1F] text-[#171717] border-[#FFCB1F]'
                    : 'bg-white/8 text-white border-white/20 hover:bg-white/14'
                }`}
              >
                <div>
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech font-extrabold mb-2 ${
                      checked ? 'bg-[#171717] text-[#FFCB1F]' : 'bg-[#C82829] text-white'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <p className="text-xs sm:text-sm font-bold leading-relaxed">{item.text}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                  <CheckCircle2 className={`w-4 h-4 ${checked ? 'text-[#0D8A72]' : 'text-white/40'}`} />
                  <span>{checked ? '现场已捕获！' : '点击标记听点'}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
