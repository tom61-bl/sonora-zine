import React, { useState } from 'react';
import { Volume2, Award, ExternalLink, Check, RotateCcw } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  playToneVoice,
  type TimbreType,
} from '../../lib/audioEngine';

interface Question {
  id: number;
  answerId: TimbreType;
  answerName: string;
  color: string;
  notes: string[];
  hint: string;
  options: { id: TimbreType; label: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    answerId: 'oboe',
    answerName: '双簧管 Oboe',
    color: '#2D4D33',
    notes: ['A4', 'C5', 'B4', 'A4', 'G4', 'A4'],
    hint: '带一丝幽怨穿透力的双簧芦苇音色，交响乐团的定音女王。',
    options: [
      { id: 'flute', label: '长笛 Flute' },
      { id: 'oboe', label: '双簧管 Oboe' },
      { id: 'violin', label: '小提琴 Violin' },
      { id: 'trumpet', label: '小号 Trumpet' },
    ],
  },
  {
    id: 2,
    answerId: 'cello',
    answerName: '大提琴 Cello',
    color: '#4E221D',
    notes: ['C3', 'G3', 'E3', 'D3', 'C3'],
    hint: '最接近人类男中音的深沉木头歌唱感。',
    options: [
      { id: 'violin', label: '小提琴 Violin' },
      { id: 'cello', label: '大提琴 Cello' },
      { id: 'tuba', label: '大号 Tuba' },
      { id: 'harp', label: '竖琴 Harp' },
    ],
  },
  {
    id: 3,
    answerId: 'harpsichord',
    answerName: '羽管键琴 Harpsichord',
    color: '#2E4A75',
    notes: ['C4', 'E4', 'G4', 'C5', 'G4', 'E4'],
    hint: '清脆如珍珠拨弦，17 世纪巴洛克宫廷标配。',
    options: [
      { id: 'piano', label: '施坦威钢琴' },
      { id: 'harpsichord', label: '羽管键琴' },
      { id: 'celesta', label: '钢片琴' },
      { id: 'marimba', label: '马林巴木琴' },
    ],
  },
  {
    id: 4,
    answerId: 'french_horn',
    answerName: '圆号 French Horn',
    color: '#945C22',
    notes: ['C3', 'G3', 'E3', 'G3', 'C4'],
    hint: '温暖遥远的森林号角，拉直竟然藏着近 4 米黄铜管！',
    options: [
      { id: 'trumpet', label: '小号 Trumpet' },
      { id: 'french_horn', label: '圆号 French Horn' },
      { id: 'bassoon', label: '巴松 Bassoon' },
      { id: 'distortion_guitar', label: '失真电吉他' },
    ],
  },
];

const POLAROIDS = [
  {
    id: 'p1',
    num: '①',
    title: '青少年管弦乐队指南',
    artist: 'Benjamin Britten',
    tag: '四大家族点名神作',
    color: '#8F262E',
    q: '布里顿 青少年管弦乐队指南 现场',
    note: '17 分钟逐个拆解每件乐器，最后用华丽赋格把全场拧成一股绳。',
  },
  {
    id: 'p2',
    num: '②',
    title: '波莱罗 (Boléro)',
    artist: 'Maurice Ravel',
    tag: '配器滚雪球教科书',
    color: '#275851',
    q: '拉威尔 波莱罗 切利比达克 现场',
    note: '同一旋律演 18 遍却越来越燃——人类历史上最极致的音色叠加魔法。',
  },
  {
    id: 'p3',
    num: '③',
    title: 'Kind of Blue (So What)',
    artist: 'Miles Davis',
    tag: '爵士铜管 × 贝斯天花板',
    color: '#945C22',
    q: 'Miles Davis So What 现场',
    note: '听戴维斯的小号、科特兰的萨克斯与低音贝斯如何在深夜温柔对话。',
  },
  {
    id: 'p4',
    num: '④',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    tag: '摇滚电吉他 × 歌剧钢琴',
    color: '#632524',
    q: 'Queen Bohemian Rhapsody 现场',
    note: '古典钢琴、歌剧多声部合唱与失真电吉他 Solo 史诗级化学反应！',
  },
];

export default function InstrumentQuizAndScrapbook() {
  const [answers, setAnswers] = useState<Record<number, TimbreType>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const playQuestion = async (q: Question) => {
    await ensureAudioUnlocked();
    await ensureInstrumentFast(q.answerId, 12000);
    activateSource(`quiz-${q.id}`, { label: `盲听考场 · 第 ${q.id} 题`, emotion: 'QUIZ', color: q.color }, 2200);
    q.notes.forEach((n, i) => {
      playToneVoice(n, q.answerId, i * 0.3, i === q.notes.length - 1 ? 0.75 : 0.34, 0.9);
    });
  };

  const correctCount = QUESTIONS.filter((q) => answers[q.id] === q.answerId).length;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-16">
      {/* 4-Question Blind Ear Test */}
      <div className="bg-black/32 backdrop-blur-md rounded-3xl p-5 sm:p-8 text-[#F3EDE0] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#F5D82B]">
              BLIND EAR TEST · 盲听辨器考场
            </span>
            <h3 className="font-editorial text-2xl sm:text-4xl font-black mt-1">
              不看答案，听 3 秒猜猜它是谁？
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5D82B] text-[#171717] font-mono-tech text-xs font-extrabold">
              <Award className="w-4 h-4" />
              得分 {correctCount} / {QUESTIONS.length}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
                title="重测"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {QUESTIONS.map((q) => {
            const picked = answers[q.id];
            const isRight = picked === q.answerId;
            return (
              <div key={q.id} className="bg-white/7 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-bold opacity-75">QUESTION 0{q.id}</span>
                  <button
                    type="button"
                    onClick={() => playQuestion(q)}
                    className="tactile-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F3EDE0] text-[#171717] text-xs font-extrabold cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> 播放考题
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const selected = picked === opt.id;
                    const revealRight = picked && opt.id === q.answerId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                        className={`tactile-btn px-3 py-2 rounded-xl text-xs font-bold text-left cursor-pointer transition-all ${
                          revealRight
                            ? 'bg-[#4F7F26] text-white'
                            : selected && !isRight
                              ? 'bg-[#C83E22] text-white'
                              : 'bg-white/10 hover:bg-white/20 text-white/90'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <p className="text-xs text-[#F3EDE0]/85 leading-relaxed">
                    {isRight ? '✨ 答对了！' : `💡 正确答案是 ${q.answerName} — `}
                    {q.hint}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Polaroid Collage Real Listening List */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
          <div>
            <span className="font-mono-tech text-xs text-[#F5D82B] tracking-widest uppercase">
              SCRAPBOOK · 延展实听拼贴
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl font-black text-[#F3EDE0] mt-1">
              4 部让你彻底爱上乐器音色的神作
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {POLAROIDS.map((p, i) => {
            const done = !!checked[p.id];
            const rot = i % 2 === 0 ? 'rotate-0 sm:-rotate-1' : 'rotate-0 sm:rotate-1';
            return (
              <div key={p.id} className={`polaroid-card p-3.5 rounded-sm text-[#171717] ${rot}`}>
                <div
                  className="aspect-[4/3] rounded-xs p-4 flex flex-col justify-between text-white"
                  style={{ backgroundColor: p.color }}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-hand text-3xl leading-none">{p.num}</span>
                    <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full bg-black/25">{p.tag}</span>
                  </div>
                  <div>
                    <div className="font-extrabold text-base leading-snug">{p.title}</div>
                    <div className="font-mono-tech text-[11px] opacity-85 mt-0.5">{p.artist}</div>
                  </div>
                </div>
                <p className="text-xs text-[#383633] leading-relaxed mt-3 min-h-[3.2rem]">{p.note}</p>
                <div className="mt-3 pt-2.5 border-t border-dashed border-black/20 flex items-center justify-between">
                  <a
                    href={`https://search.bilibili.com/all?keyword=${encodeURIComponent(p.q)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono-tech font-bold px-2.5 py-1 rounded bg-[#171717] text-white"
                  >
                    B站实听 <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setChecked((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                    className={`tactile-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                      done ? 'bg-[#4F7F26] text-white' : 'bg-[#EFECE3] text-[#171717]'
                    }`}
                  >
                    <Check className="w-3 h-3" /> {done ? '已听' : '打卡'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
