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
    layers: { brass: 85, strings: 75, woodwind: 25, timpani: 70 },
    punchline: '铜管 + 弦乐猛砸“哒哒哒—咚”四音动机，紧接着温柔第二主题出场——矛盾立起！',
    playCue: () => {
      const hit = (notes: string[], t: number, d: number) => {
        playToneVoice(notes, 'brass', t, d, 0.9);
        playToneVoice(notes, 'strings', t, d, 0.75);
      };
      hit(['G3', 'G4'], 0, 0.14);
      hit(['G3', 'G4'], 0.17, 0.14);
      hit(['G3', 'G4'], 0.34, 0.14);
      hit(['Eb3', 'Eb4'], 0.52, 0.65);
      playDrum('timpani', 0.52);

      hit(['F3', 'F4'], 1.28, 0.14);
      hit(['F3', 'F4'], 1.45, 0.14);
      hit(['F3', 'F4'], 1.62, 0.14);
      hit(['D3', 'D4'], 1.8, 0.68);
      playDrum('timpani', 1.8);

      // Gentle 2nd theme answer
      playToneVoice('Bb4', 'piano', 2.55, 0.2);
      playToneVoice('Eb5', 'piano', 2.75, 0.2);
      playToneVoice('F5', 'piano', 2.95, 0.2);
      playToneVoice('G5', 'piano', 3.15, 0.55);
      playToneVoice(['Eb3', 'G3', 'Bb3'], 'strings', 2.55, 1.0, 0.65);
      return 3850;
    },
  },
  {
    id: 'dev',
    num: '02',
    title: '展开部 · 风暴厮杀',
    en: 'DEVELOPMENT',
    tension: 96,
    layers: { brass: 98, strings: 95, woodwind: 45, timpani: 95 },
    punchline: '动机被撕碎、疯狂转调、减七和弦碰撞——全乐队像雷暴一样把张力推到 96%！',
    playCue: () => {
      const hits: [string[], number, number][] = [
        [['F3', 'Ab3', 'C4'], 0, 0.13],
        [['F3', 'Ab3', 'C4'], 0.15, 0.13],
        [['F3', 'Ab3', 'C4'], 0.3, 0.13],
        [['D3', 'Ab3', 'B3'], 0.48, 0.4],
        [['G3', 'B3', 'D4'], 0.94, 0.13],
        [['G3', 'B3', 'D4'], 1.09, 0.13],
        [['G3', 'B3', 'D4'], 1.24, 0.13],
        [['Ab3', 'C4', 'Eb4'], 1.42, 0.42],
        [['B3', 'D4', 'F4', 'Ab4'], 1.92, 0.85],
      ];
      hits.forEach(([n, t, d]) => {
        playToneVoice(n, 'brass', t, d, 0.92);
        playToneVoice(n, 'strings', t, d, 0.8);
      });
      playDrum('timpani', 0.48);
      playDrum('timpani', 1.42);
      playDrum('timpani', 1.92);
      playBassNote('G1', 1.92, 0.9, 0.9);
      return 2950;
    },
  },
  {
    id: 'recap',
    num: '03',
    title: '再现部 · 孤独双簧管',
    en: 'RECAPITULATION',
    tension: 44,
    layers: { brass: 30, strings: 35, woodwind: 96, timpani: 20 },
    punchline: '急刹车！轰鸣突然消失，只剩一把孤独的双簧管在废墟里轻叹——全曲最催泪留白！',
    playCue: () => {
      playToneVoice(['G3', 'G4'], 'brass', 0, 0.14, 0.85);
      playToneVoice(['G3', 'G4'], 'brass', 0.16, 0.14, 0.85);
      playToneVoice(['G3', 'G4'], 'brass', 0.32, 0.14, 0.85);
      playToneVoice(['Eb3', 'Eb4'], 'brass', 0.5, 0.55, 0.85);
      // Sudden lonely oboe solo!
      const solo: [string, number, number][] = [
        ['G4', 1.25, 0.42],
        ['Ab4', 1.72, 0.22],
        ['G4', 1.98, 0.22],
        ['F4', 2.24, 0.24],
        ['Eb4', 2.52, 0.85],
      ];
      solo.forEach(([n, t, d]) => playToneVoice(n, 'woodwind', t, d, 0.9));
      return 3550;
    },
  },
  {
    id: 'coda',
    num: '04',
    title: '尾声 · 英雄凯旋',
    en: 'CODA',
    tension: 92,
    layers: { brass: 96, strings: 92, woodwind: 70, timpani: 98 },
    punchline: '小调翻盘大调！定音鼓连锤 + 铜管冲破云层，完成从挣扎到胜利的终极升华。',
    playCue: () => {
      playToneVoice(['C3', 'G3', 'C4', 'Eb4'], 'strings', 0, 0.45, 0.85);
      playDrum('timpani', 0);
      playToneVoice(['G3', 'B3', 'D4', 'G4'], 'brass', 0.48, 0.45, 0.9);
      playDrum('timpani', 0.48);
      playToneVoice(['C3', 'G3', 'C4', 'E4'], 'strings', 0.96, 0.45, 0.92);
      playToneVoice(['C3', 'G3', 'C4', 'E4', 'G4'], 'brass', 1.44, 1.0, 0.98);
      playBassNote('C2', 1.44, 1.1, 0.95);
      playDrum('timpani', 1.44);
      return 2700;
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
        <svg viewBox="0 0 640 165" className="w-full h-36 sm:h-44">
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
              { name: '🎺 铜管 Brass', val: current.layers.brass, color: '#F5D82B' },
              { name: '🎻 弦乐 Strings', val: current.layers.strings, color: '#FF7A59' },
              { name: '🎷 木管 Woodwind', val: current.layers.woodwind, color: '#93C5FD' },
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
