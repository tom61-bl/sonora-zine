import React, { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  markSourceStopped,
  playBassNote,
  playDrum,
  playToneVoice,
  registerStopHandler,
} from '../lib/audioEngine';

interface Act {
  id: string;
  num: string;
  title: string;
  en: string;
  tension: number;
  layers: { brass: number; strings: number; woodwind: number; timpani: number };
  punchline: string;
  playCue: () => number; // returns ms
}

const ACTS: Act[] = [
  {
    id: 'expo',
    num: '01',
    title: '呈示部 · 命运敲门',
    en: 'EXPOSITION',
    tension: 70,
    layers: { brass: 92, strings: 75, woodwind: 25, timpani: 70 },
    punchline: '施坦威钢琴八度强音 + 弦乐猛砸“哒哒哒—咚”四音动机，紧接着温柔第二主题出场——矛盾立起！',
    playCue: () => {
      const hit = (notes: string[], low: string, t: number, d: number) => {
        playToneVoice(notes, 'piano', t, d, 0.98);
        playToneVoice(notes, 'strings', t, d, 0.68);
        playBassNote(low, t, d, 0.9);
      };
      hit(['G3', 'G4'], 'G2', 0, 0.15);
      hit(['G3', 'G4'], 'G2', 0.17, 0.15);
      hit(['G3', 'G4'], 'G2', 0.34, 0.15);
      hit(['Eb3', 'Eb4'], 'Eb2', 0.54, 0.72);
      playDrum('timpani', 0.54);

      hit(['F3', 'F4'], 'F2', 1.32, 0.15);
      hit(['F3', 'F4'], 'F2', 1.49, 0.15);
      hit(['F3', 'F4'], 'F2', 1.66, 0.15);
      hit(['D3', 'D4'], 'D2', 1.86, 0.76);
      playDrum('timpani', 1.86);

      // Gentle 2nd theme answer on real piano + solo violin
      playToneVoice('Bb4', 'piano', 2.65, 0.28);
      playToneVoice('Eb5', 'piano', 2.86, 0.28);
      playToneVoice('F5', 'piano', 3.07, 0.28);
      playToneVoice('G5', 'piano', 3.28, 0.65);
      playToneVoice(['Eb3', 'G3', 'Bb3'], 'strings', 2.65, 1.1, 0.65);
      return 3980;
    },
  },
  {
    id: 'dev',
    num: '02',
    title: '展开部 · 风暴厮杀',
    en: 'DEVELOPMENT',
    tension: 96,
    layers: { brass: 98, strings: 94, woodwind: 42, timpani: 95 },
    punchline: '动机被撕碎、钢琴与弦乐疯狂转调撞击、减七和弦翻涌——戏剧张力一路飙升到 96%！',
    playCue: () => {
      const hits: [string[], string, number, number][] = [
        [['F3', 'Ab3', 'C4', 'F4'], 'F2', 0, 0.15],
        [['F3', 'Ab3', 'C4', 'F4'], 'F2', 0.16, 0.15],
        [['F3', 'Ab3', 'C4', 'F4'], 'F2', 0.32, 0.15],
        [['D3', 'Ab3', 'B3', 'F4'], 'D2', 0.5, 0.45],
        [['G3', 'B3', 'D4', 'G4'], 'G2', 0.98, 0.15],
        [['G3', 'B3', 'D4', 'G4'], 'G2', 1.14, 0.15],
        [['G3', 'B3', 'D4', 'G4'], 'G2', 1.3, 0.15],
        [['Ab3', 'C4', 'Eb4', 'Ab4'], 'Ab2', 1.48, 0.48],
        [['B3', 'D4', 'F4', 'Ab4'], 'G2', 2.0, 0.95],
      ];
      hits.forEach(([n, low, t, d]) => {
        playToneVoice(n, 'piano', t, d, 0.96);
        playToneVoice(n, 'strings', t, d, 0.76);
        playBassNote(low, t, d, 0.88);
      });
      playDrum('timpani', 0.5);
      playDrum('timpani', 1.48);
      playDrum('timpani', 2.0);
      return 3100;
    },
  },
  {
    id: 'recap',
    num: '03',
    title: '再现部 · 孤独双簧管',
    en: 'RECAPITULATION',
    tension: 44,
    layers: { brass: 38, strings: 32, woodwind: 96, timpani: 20 },
    punchline: '急刹车！钢琴强音轰鸣突然消失，只剩一把真实双簧管在废墟里轻叹——全曲最催泪留白！',
    playCue: () => {
      playToneVoice(['G3', 'G4'], 'piano', 0, 0.15, 0.95);
      playToneVoice(['G3', 'G4'], 'piano', 0.17, 0.15, 0.95);
      playToneVoice(['G3', 'G4'], 'piano', 0.34, 0.15, 0.95);
      playToneVoice(['Eb3', 'Eb4'], 'piano', 0.52, 0.62, 0.95);
      playBassNote('Eb2', 0.52, 0.62, 0.88);
      // Sudden lonely real Oboe solo!
      const solo: [string, number, number][] = [
        ['G4', 1.3, 0.45],
        ['Ab4', 1.78, 0.24],
        ['G4', 2.05, 0.24],
        ['F4', 2.32, 0.26],
        ['Eb4', 2.62, 0.95],
      ];
      solo.forEach(([n, t, d]) => playToneVoice(n, 'woodwind', t, d, 0.92));
      return 3700;
    },
  },
  {
    id: 'coda',
    num: '04',
    title: '尾声 · 英雄凯旋',
    en: 'CODA',
    tension: 92,
    layers: { brass: 96, strings: 92, woodwind: 68, timpani: 98 },
    punchline: '小调翻盘大调！定音鼓连锤 + 钢琴与小提琴齐奏冲破云层，完成从挣扎到胜利的终极升华。',
    playCue: () => {
      playToneVoice(['C3', 'G3', 'C4', 'Eb4'], 'piano', 0, 0.5, 0.92);
      playToneVoice(['C3', 'G3', 'C4', 'Eb4'], 'strings', 0, 0.5, 0.78);
      playDrum('timpani', 0);
      playToneVoice(['G3', 'B3', 'D4', 'G4'], 'piano', 0.5, 0.5, 0.95);
      playToneVoice(['G3', 'B3', 'D4', 'G4'], 'strings', 0.5, 0.5, 0.8);
      playDrum('timpani', 0.5);
      playToneVoice(['C3', 'G3', 'C4', 'E4'], 'piano', 1.0, 0.52, 0.96);
      playToneVoice('E5', 'violin', 1.0, 0.52, 0.88);
      playToneVoice(['C3', 'G3', 'C4', 'E4', 'G4', 'C5'], 'piano', 1.5, 1.15, 1.0);
      playToneVoice(['C3', 'G3', 'C4', 'E4'], 'strings', 1.5, 1.15, 0.88);
      playToneVoice('C5', 'violin', 1.5, 1.15, 0.92);
      playBassNote('C2', 1.5, 1.15, 0.95);
      playDrum('timpani', 1.5);
      return 2850;
    },
  },
];

const SOURCE_ID = 'sonata-timeline';

export default function SonataTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);

  const stop = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
    markSourceStopped(SOURCE_ID);
  };

  useEffect(() => {
    const off = registerStopHandler(SOURCE_ID, () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setIsPlaying(false);
    });
    return () => {
      stop();
      off();
    };
  }, []);

  const playAct = async (idx: number) => {
    setActiveIdx(idx);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const audioCtx = await ensureAudioUnlocked();
    if (!audioCtx) return;

    const act = ACTS[idx];
    const dur = act.playCue();
    setIsPlaying(true);
    activateSource(
      SOURCE_ID,
      { label: `张力山脉 · ${act.title}`, emotion: 'EPIC 史诗', color: '#CE4021' },
      dur
    );
    timerRef.current = window.setTimeout(() => {
      setIsPlaying(false);
      markSourceStopped(SOURCE_ID);
    }, dur);
  };

  const current = ACTS[activeIdx];
  const peaks = ACTS.map((a, i) => ({
    x: 80 + i * 160,
    y: 145 - a.tension * 1.12,
    ...a,
  }));

  return (
    <div className="space-y-6">
      {/* Mountain Tension Chart + Stacked Instrument Telemetry */}
      <div className="bg-[#231108]/88 rounded-3xl p-5 sm:p-7 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="font-mono-tech text-xs tracking-widest text-[#F5D82B]">
            DRAMATIC TOPOGRAPHY · 点击任意山峰听懂贝多芬如何控场
          </span>
          <button
            type="button"
            onClick={() => (isPlaying ? stop() : playAct(activeIdx))}
            className="tactile-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5D82B] text-[#171717] font-mono-tech text-xs font-extrabold cursor-pointer"
          >
            {isPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? '停止' : `播放 ${current.en}`}</span>
          </button>
        </div>

        {/* SVG Tension Mountain */}
        <svg viewBox="0 0 640 165" className="w-full h-36 sm:h-44" role="img" aria-label="奏鸣曲式张力山脉地形图">
          <defs>
            <linearGradient id="mountainFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5D82B" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#EB4946" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#231108" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={`M 0,152 L ${peaks[0].x},${peaks[0].y} C 160,${peaks[0].y} 160,${peaks[1].y} ${peaks[1].x},${peaks[1].y} C 320,${peaks[1].y} 320,${peaks[2].y} ${peaks[2].x},${peaks[2].y} C 480,${peaks[2].y} 480,${peaks[3].y} ${peaks[3].x},${peaks[3].y} L 640,152 Z`}
            fill="url(#mountainFill)"
          />
          <path
            d={`M ${peaks[0].x},${peaks[0].y} C 160,${peaks[0].y} 160,${peaks[1].y} ${peaks[1].x},${peaks[1].y} C 320,${peaks[1].y} 320,${peaks[2].y} ${peaks[2].x},${peaks[2].y} C 480,${peaks[2].y} 480,${peaks[3].y} ${peaks[3].x},${peaks[3].y}`}
            fill="none"
            stroke="#F5D82B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {peaks.map((p, i) => {
            const active = i === activeIdx;
            return (
              <g key={p.id} className="cursor-pointer" onClick={() => playAct(i)}>
                {/* Generous invisible thumb tap area for mobile */}
                <circle cx={p.x} cy={p.y} r="32" fill="transparent" />
                {active && <circle cx={p.x} cy={p.y} r="22" fill="#F5D82B" opacity="0.24" />}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={active ? 11 : 8}
                  fill={active ? '#F5D82B' : '#CE4021'}
                  stroke="#FAF6EE"
                  strokeWidth="2.5"
                />
                <text
                  x={p.x}
                  y={p.y - 18}
                  textAnchor="middle"
                  fill="#FAF6EE"
                  fontSize="14"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  {p.tension}%
                </text>
                <text
                  x={p.x}
                  y={158}
                  textAnchor="middle"
                  fill={active ? '#F5D82B' : 'rgba(250,246,238,0.7)'}
                  fontSize="13.5"
                  fontWeight="700"
                >
                  {p.num} {p.title.split(' · ')[0]}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Live 4-Instrument Energy Meters + Punchline */}
        <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-6 grid grid-cols-2 gap-3">
            {[
              { name: '🎹 钢琴 Piano', val: current.layers.brass, color: '#F5D82B' },
              { name: '🎻 弦乐 Strings', val: current.layers.strings, color: '#FF7A59' },
              { name: '🎷 双簧管 Oboe', val: current.layers.woodwind, color: '#93C5FD' },
              { name: '🥁 定音鼓 Timpani', val: current.layers.timpani, color: '#F9A8D4' },
            ].map((bar) => (
              <div key={bar.name}>
                <div className="flex justify-between text-[11px] font-mono-tech text-white/85 mb-1">
                  <span>{bar.name}</span>
                  <span>{bar.val}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${bar.val}%`, backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-6">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 mb-3">
              {ACTS.map((a, i) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => playAct(i)}
                  className={`tactile-btn px-3 py-2 sm:py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                    i === activeIdx
                      ? 'bg-[#F5D82B] text-[#171717]'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {a.num} {a.title.split(' · ')[1]}
                </button>
              ))}
            </div>
            <p className="text-sm sm:text-base text-[#FAF6EE]/95 leading-relaxed">{current.punchline}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
