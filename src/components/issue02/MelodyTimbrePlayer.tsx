import React, { useEffect, useRef, useState } from 'react';
import { Play, Square, Loader2, Shuffle } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  markSourceStopped,
  playToneVoice,
  registerStopHandler,
} from '../../lib/audioEngine';
import { ALL_PITCHED_INSTRUMENTS, transposeFromC } from './instrumentData';

interface MelodyDef {
  id: string;
  title: string;
  genre: string;
  genreColor: string;
  stepMs: number;
  swing?: number;
  // semitone offsets from C
  notes: (number | null)[];
  recommendedInst: string;
  tip: string;
}

const MELODIES: MelodyDef[] = [
  {
    id: 'fly-me',
    title: 'Fly Me to the Moon',
    genre: '爵士标准',
    genreColor: '#C28F2C',
    stepMs: 310,
    swing: 0.25,
    notes: [12, 11, 9, 7, 5, 7, 9, 12, 11, 9, 7, 5, 4],
    recommendedInst: 'trumpet',
    tip: '试试用「小号」或「长号」吹这段爵士摇摆下行旋律，午夜俱乐部味瞬间拉满！',
  },
  {
    id: 'take-five',
    title: 'Take Five (5/4 拍)',
    genre: '酷爵士',
    genreColor: '#945C22',
    stepMs: 250,
    swing: 0.22,
    notes: [3, 5, 6, 7, 10, 7, 6, 5, 3, 0],
    recommendedInst: 'clarinet',
    tip: '换成「单簧管」或「颤音琴」演奏这段 5/4 蓝调旋律，丝滑又复古！',
  },
  {
    id: 'blue-porcelain',
    title: '青花瓷 · 五声流行 Hook',
    genre: '华语流行',
    genreColor: '#275851',
    stepMs: 280,
    notes: [7, 4, 2, 0, 2, 4, 7, 9, 7, 4, 2, 4],
    recommendedInst: 'flute',
    tip: '用「长笛」「古琴」或「失真电吉他」分别试一遍——同条五声旋律，气质天差地别！',
  },
  {
    id: 'canon-pop',
    title: '卡农进行 · 流行金曲线',
    genre: '流行经典',
    genreColor: '#8F262E',
    stepMs: 300,
    notes: [4, 2, 0, -1, -3, -5, -3, -1, 0],
    recommendedInst: 'violin',
    tip: '300 年来最洗脑的下行旋律线，试试用「原声木吉他」vs「大提琴」听听差别。',
  },
  {
    id: 'ode-joy',
    title: '贝多芬《欢乐颂》',
    genre: '古典颂歌',
    genreColor: '#1B3252',
    stepMs: 290,
    notes: [4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, 4, 2, 2],
    recommendedInst: 'piano',
    tip: '试试让「大号」或「教堂管风琴」来演《欢乐颂》，瞬间变成神殿史诗！',
  },
  {
    id: 'swan-lake',
    title: '柴可夫斯基《天鹅湖》',
    genre: '古典芭蕾',
    genreColor: '#2D4D33',
    stepMs: 350,
    notes: [9, 4, 5, 7, 9, 7, 5, 4, 2, 4, 5, 4],
    recommendedInst: 'oboe',
    tip: '原版是双簧管的神级独奏！把它换成「巴松」或「钢片琴」，立刻变成童话奇观。',
  },
  {
    id: 'jasmine',
    title: '中国民歌《茉莉花》',
    genre: '东方民谣',
    genreColor: '#1D3840',
    stepMs: 300,
    notes: [4, 4, 7, 9, 12, 12, 9, 7, 7, 9, 7],
    recommendedInst: 'guqin',
    tip: '试试让欧洲巴洛克的「羽管键琴」来弹《茉莉花》，东西方穿越碰撞！',
  },
  {
    id: 'fate',
    title: '贝多芬《命运》动机',
    genre: '古典史诗',
    genreColor: '#632524',
    stepMs: 210,
    notes: [7, 7, 7, 3, null, 5, 5, 5, 2],
    recommendedInst: 'distortion_guitar',
    tip: '拿「失真电吉他」弹《命运》——原来贝多芬 200 年前就已经在写重金属 Riff 了！',
  },
];

// Exclude non-pitched rock_drums from melody player
const PLAYABLE = ALL_PITCHED_INSTRUMENTS.filter((i) => i.id !== 'rock_drums');
const SOURCE_ID = 'melody-timbre-jukebox';

export default function MelodyTimbrePlayer() {
  const [melodyIdx, setMelodyIdx] = useState(0);
  const [instIdx, setInstIdx] = useState(() => Math.max(0, PLAYABLE.findIndex((i) => i.id === 'trumpet')));
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cursor, setCursor] = useState(-1);

  const instRef = useRef(PLAYABLE[instIdx]);
  const melodyRef = useRef(MELODIES[melodyIdx]);
  const playingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const currentInst = PLAYABLE[instIdx];
  const currentMelody = MELODIES[melodyIdx];
  instRef.current = currentInst;
  melodyRef.current = currentMelody;

  const stopLoop = () => {
    playingRef.current = false;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
    setCursor(-1);
    markSourceStopped(SOURCE_ID);
  };

  useEffect(() => {
    const off = registerStopHandler(SOURCE_ID, () => {
      playingRef.current = false;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setIsPlaying(false);
      setCursor(-1);
    });
    return () => {
      stopLoop();
      off();
    };
  }, []);

  const tick = () => {
    if (!playingRef.current) return;
    const mel = melodyRef.current;
    const inst = instRef.current;
    const i = stepRef.current % mel.notes.length;
    setCursor(i);

    const semi = mel.notes[i];
    if (semi !== null) {
      const note = transposeFromC(semi, inst.octaveShift);
      const isLast = i === mel.notes.length - 1;
      playToneVoice(note, inst.id, 0, isLast ? 0.72 : (mel.stepMs / 1000) * 1.15, 0.9);
    }

    stepRef.current = i + 1;
    const sw = mel.swing ?? 0;
    const base = mel.stepMs;
    const extraPause = i === mel.notes.length - 1 ? 450 : 0;
    const delay = (i % 2 === 0 ? base * (1 + sw) : base * (1 - sw)) + extraPause;
    timerRef.current = window.setTimeout(tick, Math.max(120, delay));
  };

  const startPlayback = async (targetInstIdx = instIdx, targetMelodyIdx = melodyIdx) => {
    const inst = PLAYABLE[targetInstIdx];
    const mel = MELODIES[targetMelodyIdx];
    instRef.current = inst;
    melodyRef.current = mel;

    setLoading(true);
    await ensureAudioUnlocked();
    await ensureInstrumentFast(inst.id, 12000);
    setLoading(false);

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    playingRef.current = true;
    stepRef.current = 0;
    setIsPlaying(true);
    activateSource(SOURCE_ID, {
      label: `点唱机 · ${inst.name} 演奏《${mel.title}》`,
      emotion: mel.genre,
      color: inst.color,
    });
    tick();
  };

  const selectMelody = (mIdx: number) => {
    setMelodyIdx(mIdx);
    const rec = PLAYABLE.findIndex((p) => p.id === MELODIES[mIdx].recommendedInst);
    const nextInst = rec >= 0 ? rec : instIdx;
    setInstIdx(nextInst);
    void startPlayback(nextInst, mIdx);
  };

  const selectInstrument = async (iIdx: number) => {
    setInstIdx(iIdx);
    const inst = PLAYABLE[iIdx];
    instRef.current = inst;
    setLoading(true);
    await ensureAudioUnlocked();
    await ensureInstrumentFast(inst.id, 12000);
    setLoading(false);

    if (!playingRef.current) {
      void startPlayback(iIdx, melodyIdx);
    } else {
      activateSource(SOURCE_ID, {
        label: `点唱机 · ${inst.name} 演奏《${melodyRef.current.title}》`,
        emotion: melodyRef.current.genre,
        color: inst.color,
      });
    }
  };

  const surpriseMe = () => {
    const rMel = Math.floor(Math.random() * MELODIES.length);
    const rInst = Math.floor(Math.random() * PLAYABLE.length);
    setMelodyIdx(rMel);
    setInstIdx(rInst);
    void startPlayback(rInst, rMel);
  };

  return (
    <div
      className="rounded-3xl p-5 sm:p-8 text-[#F3EDE0] shadow-2xl transition-all duration-500 relative overflow-hidden"
      style={{
        background: `radial-gradient(circle at 82% 18%, ${currentInst.color} 0%, transparent 56%), linear-gradient(145deg, #171820 0%, #261C1B 100%)`,
      }}
    >
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#F5D82B]">
            INTERACTIVE JUKEBOX · 选一段经典，换任意乐器实时重演
          </span>
          <h3 className="font-editorial text-2xl sm:text-3xl font-black mt-1">
            此刻：<span style={{ color: '#F5D82B' }}>{currentInst.name}</span> × 《{currentMelody.title}》
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={surpriseMe}
            className="tactile-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/22 text-xs font-bold cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> 随机整活
          </button>
          <button
            type="button"
            onClick={() => (isPlaying ? stopLoop() : startPlayback())}
            className="tactile-btn inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#F5D82B] text-[#171717] font-mono-tech text-xs font-extrabold cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : isPlaying ? (
              <Square className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>{isPlaying ? '停止' : '开始演奏'}</span>
          </button>
        </div>
      </div>

      {/* Glowing Color Melody Ribbon Visualizer */}
      <div className="bg-black/35 rounded-2xl p-4 mb-6">
        <div className="flex items-end justify-between gap-1.5 h-20">
          {currentMelody.notes.map((semi, i) => {
            const active = cursor === i;
            const heightPct = semi === null ? 10 : Math.max(22, Math.min(100, ((semi + 6) / 20) * 100));
            return (
              <div
                key={i}
                className="flex-1 rounded-t-xl transition-all duration-150"
                style={{
                  height: `${heightPct}%`,
                  backgroundColor: active ? '#F5D82B' : semi === null ? 'rgba(255,255,255,0.08)' : currentInst.color,
                  opacity: active ? 1 : semi === null ? 0.3 : 0.72,
                  transform: active ? 'scaleY(1.12)' : 'scaleY(1)',
                  transformOrigin: 'bottom',
                }}
              />
            );
          })}
        </div>
        <p className="text-xs sm:text-sm text-[#F3EDE0]/85 mt-3">
          <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full bg-white/15 mr-2">{currentMelody.genre}</span>
          {currentMelody.tip}
        </p>
      </div>

      {/* Step 1: Pick Melody (Classical + Jazz + Pop) */}
      <div className="mb-6">
        <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-2.5">
          ① 选择旋律（古典 · 爵士 · 流行）
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {MELODIES.map((m, i) => {
            const active = i === melodyIdx;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => selectMelody(i)}
                className={`tactile-btn px-3 py-2.5 rounded-xl text-left cursor-pointer transition-all ${
                  active ? 'bg-[#F3EDE0] text-[#171717] shadow-lg' : 'bg-white/8 text-white/85 hover:bg-white/16'
                }`}
              >
                <div className="font-mono-tech text-[10px] opacity-70">{m.genre}</div>
                <div className="font-bold text-xs sm:text-sm truncate mt-0.5">{m.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Pick Any Instrument across 6 Families (Hot-Swaps Live!) */}
      <div>
        <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-2.5">
          ② 播放中随时点换乐器（6 大家族色系）
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {PLAYABLE.map((inst, i) => {
            const active = i === instIdx;
            return (
              <button
                key={inst.id}
                type="button"
                onClick={() => selectInstrument(i)}
                className={`tactile-btn px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all ${
                  active ? 'ring-2 ring-[#F5D82B] scale-105 text-white shadow-md' : 'text-white/85 opacity-80 hover:opacity-100'
                }`}
                style={{ backgroundColor: inst.color }}
              >
                {inst.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
