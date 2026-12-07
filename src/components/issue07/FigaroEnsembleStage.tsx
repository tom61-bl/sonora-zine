import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Square, Users, Loader2 } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  markSourceStopped,
  playToneVoice,
  registerStopHandler,
  type TimbreType,
} from '../../lib/audioEngine';

interface StageLayer {
  step: number;
  voicesCount: number;
  stageTitle: string;
  keyAndTempo: string;
  characters: string[];
  dramaSummary: string;
  musicalSecret: string;
  accent: string;
  voices: Array<{
    name: string;
    role: string;
    register: string;
    timbre: TimbreType;
    motif: Array<{ note: string; delay: number; duration: number; vel: number }>;
  }>;
}

const FIGARO_LAYERS: StageLayer[] = [
  {
    step: 1,
    voicesCount: 2,
    stageTitle: '二重唱 · 撬锁对峙',
    keyAndTempo: '降 E 大调 · 快板',
    characters: ['阿尔马维瓦伯爵', '伯爵夫人罗西娜'],
    dramaSummary:
      '暴怒的伯爵拿着铁钳逼迫夫人打开更衣室大门，以为里面藏着情敌；夫人明知里面躲着侍女苏珊娜，却仍强作镇定与丈夫针锋相对。',
    musicalSecret:
      '大提琴与低音弦乐紧咬出怒气冲冲的切分动机，小提琴在上声部焦急答话，二人声部交错抢拍，像一场刀光剑影的室内剑术。',
    accent: '#D94B5C',
    voices: [
      {
        name: '伯爵',
        role: '男中音 · 怒火审问',
        register: '低音区',
        timbre: 'cello',
        motif: [
          { note: 'Eb3', delay: 0.0, duration: 0.42, vel: 0.88 },
          { note: 'G3', delay: 0.36, duration: 0.36, vel: 0.85 },
          { note: 'Bb3', delay: 0.72, duration: 0.6, vel: 0.92 },
        ],
      },
      {
        name: '伯爵夫人',
        role: '女高音 · 紧张周旋',
        register: '中高音区',
        timbre: 'violin',
        motif: [
          { note: 'G4', delay: 0.2, duration: 0.45, vel: 0.82 },
          { note: 'Ab4', delay: 0.62, duration: 0.45, vel: 0.86 },
          { note: 'G4', delay: 1.05, duration: 0.68, vel: 0.84 },
        ],
      },
    ],
  },
  {
    step: 2,
    voicesCount: 3,
    stageTitle: '三重唱 · 衣柜魔术',
    keyAndTempo: '降 B 大调 · 优雅小步舞曲',
    characters: ['伯爵', '伯爵夫人', '苏珊娜'],
    dramaSummary:
      '更衣室门开了，走出来的竟然是从容行礼的侍女苏珊娜。伯爵当场石化，夫人自己也松了口气，三个人各怀惊讶唱出极其优雅的讽刺圆舞。',
    musicalSecret:
      '音乐瞬间从剑拔弩张切换成轻盈的三拍子。长笛轻巧跳进高声部，完美勾勒苏珊娜眨眼微笑的机灵神态。',
    accent: '#E8C587',
    voices: [
      {
        name: '伯爵',
        role: '尴尬赔罪',
        register: '低音区',
        timbre: 'cello',
        motif: [
          { note: 'Bb2', delay: 0.0, duration: 0.55, vel: 0.76 },
          { note: 'F3', delay: 0.5, duration: 0.55, vel: 0.78 },
        ],
      },
      {
        name: '伯爵夫人',
        role: '借坡下驴',
        register: '中音区',
        timbre: 'viola',
        motif: [
          { note: 'D4', delay: 0.16, duration: 0.55, vel: 0.8 },
          { note: 'Eb4', delay: 0.66, duration: 0.62, vel: 0.84 },
        ],
      },
      {
        name: '苏珊娜',
        role: '女高音 · 灵巧解围',
        register: '高音区',
        timbre: 'flute',
        motif: [
          { note: 'F5', delay: 0.25, duration: 0.34, vel: 0.86 },
          { note: 'D5', delay: 0.56, duration: 0.34, vel: 0.84 },
          { note: 'Bb4', delay: 0.88, duration: 0.68, vel: 0.88 },
        ],
      },
    ],
  },
  {
    step: 3,
    voicesCount: 4,
    stageTitle: '四重唱 · 费加罗圆谎',
    keyAndTempo: 'G 大调 · 活泼快板',
    characters: ['伯爵', '伯爵夫人', '苏珊娜', '费加罗'],
    dramaSummary:
      '男主角费加罗大步走进房间催促婚礼开场，却立刻被伯爵拿出一封匿名信盘问。夫人与苏珊娜在背后拼命使眼色递暗号，费加罗临场急智接招。',
    musicalSecret:
      '单簧管与圆号加入对话，声部正式分裂成两大阵营：伯爵单独一条审讯线，费加罗与两位女士组成一条默契的地下同盟线。',
    accent: '#7AC7B8',
    voices: [
      {
        name: '伯爵',
        role: '抛出匿名信',
        register: '低音区',
        timbre: 'cello',
        motif: [
          { note: 'G2', delay: 0.0, duration: 0.5, vel: 0.84 },
          { note: 'D3', delay: 0.48, duration: 0.52, vel: 0.86 },
        ],
      },
      {
        name: '费加罗',
        role: '男低音 · 机智周旋',
        register: '中低音区',
        timbre: 'french_horn',
        motif: [
          { note: 'G3', delay: 0.12, duration: 0.42, vel: 0.84 },
          { note: 'B3', delay: 0.48, duration: 0.42, vel: 0.86 },
          { note: 'D4', delay: 0.84, duration: 0.62, vel: 0.9 },
        ],
      },
      {
        name: '伯爵夫人',
        role: '暗送暗号',
        register: '中音区',
        timbre: 'clarinet',
        motif: [
          { note: 'D4', delay: 0.22, duration: 0.52, vel: 0.8 },
          { note: 'G4', delay: 0.72, duration: 0.68, vel: 0.84 },
        ],
      },
      {
        name: '苏珊娜',
        role: '快速提醒',
        register: '高音区',
        timbre: 'flute',
        motif: [
          { note: 'B4', delay: 0.3, duration: 0.32, vel: 0.82 },
          { note: 'D5', delay: 0.6, duration: 0.34, vel: 0.86 },
          { note: 'G5', delay: 0.92, duration: 0.65, vel: 0.9 },
        ],
      },
    ],
  },
  {
    step: 4,
    voicesCount: 5,
    stageTitle: '五重唱 · 醉酒园丁破局',
    keyAndTempo: 'F 大调 · 急板闯入',
    characters: ['伯爵', '伯爵夫人', '苏珊娜', '费加罗', '园丁安东尼奥'],
    dramaSummary:
      '眼看危机刚被摆平，喝得醉醺醺的园丁抱着摔碎的花盆闯进门，大喊有人刚才从阳台跳了下去。费加罗眼疾手快立刻假装崴脚顶包。',
    musicalSecret:
      '双簧管带着滑稽的断奏蹦跳进来，五个人的语速骤然翻倍。莫扎特用精密的节奏错位，让醉汉的嘟囔和贵族的质问听起来像一台精密发条钟。',
    accent: '#E89B5B',
    voices: [
      {
        name: '伯爵',
        role: '抓到把柄',
        register: '低音区',
        timbre: 'cello',
        motif: [
          { note: 'F2', delay: 0.0, duration: 0.46, vel: 0.86 },
          { note: 'C3', delay: 0.44, duration: 0.54, vel: 0.88 },
        ],
      },
      {
        name: '费加罗',
        role: '假装崴脚顶包',
        register: '中低音区',
        timbre: 'french_horn',
        motif: [
          { note: 'A3', delay: 0.14, duration: 0.38, vel: 0.84 },
          { note: 'C4', delay: 0.5, duration: 0.52, vel: 0.88 },
        ],
      },
      {
        name: '园丁安东尼奥',
        role: '醉汉碎花盆',
        register: '中音区',
        timbre: 'oboe',
        motif: [
          { note: 'C4', delay: 0.24, duration: 0.24, vel: 0.88 },
          { note: 'D4', delay: 0.46, duration: 0.24, vel: 0.84 },
          { note: 'F4', delay: 0.68, duration: 0.54, vel: 0.9 },
        ],
      },
      {
        name: '伯爵夫人',
        role: '暗中焦急',
        register: '中高音区',
        timbre: 'clarinet',
        motif: [
          { note: 'F4', delay: 0.32, duration: 0.48, vel: 0.8 },
          { note: 'A4', delay: 0.78, duration: 0.62, vel: 0.84 },
        ],
      },
      {
        name: '苏珊娜',
        role: '见招拆招',
        register: '高音区',
        timbre: 'flute',
        motif: [
          { note: 'C5', delay: 0.38, duration: 0.36, vel: 0.84 },
          { note: 'F5', delay: 0.74, duration: 0.7, vel: 0.9 },
        ],
      },
    ],
  },
  {
    step: 5,
    voicesCount: 7,
    stageTitle: '七重唱 · 全面失控的完美复调',
    keyAndTempo: '降 E 大调 · 辉煌急板终局',
    characters: [
      '伯爵',
      '伯爵夫人',
      '苏珊娜',
      '费加罗',
      '玛尔切丽娜',
      '巴尔托洛',
      '巴西利奥',
    ],
    dramaSummary:
      '追债的玛尔切丽娜、医生巴尔托洛与八卦大师巴西利奥手持婚约一拥而入。舞台上七个人分成截然对立的两派同时大喊，各自说着完全不同的台词，情绪彻底沸腾。',
    musicalSecret:
      '全曲回到开场的降 E 大调完成宏大闭环。弦乐全奏、木管齐鸣、圆号托底，七条人声线在极高速中交织成毫无杂音的和声瀑布，这是人类歌剧史最巅峰的群戏奇迹。',
    accent: '#F0C975',
    voices: [
      {
        name: '伯爵 + 巴尔托洛',
        role: '低音同盟 · 得意宣判',
        register: '低音基石',
        timbre: 'cello',
        motif: [
          { note: 'Eb2', delay: 0.0, duration: 0.62, vel: 0.9 },
          { note: 'Bb2', delay: 0.52, duration: 0.62, vel: 0.9 },
          { note: 'Eb3', delay: 1.04, duration: 0.95, vel: 0.94 },
        ],
      },
      {
        name: '费加罗',
        role: '正面反击',
        register: '男中低音',
        timbre: 'french_horn',
        motif: [
          { note: 'G3', delay: 0.1, duration: 0.45, vel: 0.86 },
          { note: 'Bb3', delay: 0.56, duration: 0.48, vel: 0.88 },
          { note: 'Eb4', delay: 1.06, duration: 0.9, vel: 0.92 },
        ],
      },
      {
        name: '巴西利奥',
        role: '火上浇油',
        register: '男高音',
        timbre: 'viola',
        motif: [
          { note: 'Bb3', delay: 0.2, duration: 0.44, vel: 0.82 },
          { note: 'D4', delay: 0.64, duration: 0.46, vel: 0.85 },
          { note: 'Eb4', delay: 1.08, duration: 0.88, vel: 0.88 },
        ],
      },
      {
        name: '玛尔切丽娜',
        role: '挥舞婚约',
        register: '女中音',
        timbre: 'oboe',
        motif: [
          { note: 'Eb4', delay: 0.26, duration: 0.42, vel: 0.86 },
          { note: 'F4', delay: 0.68, duration: 0.44, vel: 0.88 },
          { note: 'G4', delay: 1.1, duration: 0.86, vel: 0.92 },
        ],
      },
      {
        name: '伯爵夫人',
        role: '强压怒火',
        register: '抒情女高音',
        timbre: 'clarinet',
        motif: [
          { note: 'G4', delay: 0.32, duration: 0.45, vel: 0.84 },
          { note: 'Ab4', delay: 0.74, duration: 0.45, vel: 0.86 },
          { note: 'Bb4', delay: 1.12, duration: 0.88, vel: 0.9 },
        ],
      },
      {
        name: '苏珊娜 + 全弦乐',
        role: '高音华彩冲顶',
        register: '最高声部',
        timbre: 'flute',
        motif: [
          { note: 'Bb4', delay: 0.38, duration: 0.38, vel: 0.86 },
          { note: 'D5', delay: 0.76, duration: 0.38, vel: 0.9 },
          { note: 'Eb5', delay: 1.14, duration: 0.95, vel: 0.95 },
        ],
      },
    ],
  },
];

export default function FigaroEnsembleStage() {
  const [activeStep, setActiveStep] = useState<number>(5);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeVoiceIdx, setActiveVoiceIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const currentLayer = FIGARO_LAYERS.find((l) => l.step === activeStep) ?? FIGARO_LAYERS[4];

  useEffect(() => {
    const unregister = registerStopHandler('figaro-ensemble-stage', () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setIsPlaying(false);
      setActiveVoiceIdx(null);
    });
    return unregister;
  }, []);

  const playEnsembleLayer = async (layer: StageLayer) => {
    setActiveStep(layer.step);
    if (isPlaying && activeStep === layer.step) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setIsPlaying(false);
      setActiveVoiceIdx(null);
      markSourceStopped('figaro-ensemble-stage');
      return;
    }

    setIsLoading(true);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) {
      setIsLoading(false);
      return;
    }

    const timbres = Array.from(new Set<TimbreType>([...layer.voices.map((v) => v.timbre), 'strings']));
    await Promise.all(timbres.map((t) => ensureInstrumentFast(t, 10000)));
    setIsLoading(false);

    const maxEnd = Math.max(
      ...layer.voices.flatMap((v) => v.motif.map((m) => m.delay + m.duration))
    );
    const totalMs = Math.round((maxEnd + 0.5) * 1000);

    activateSource(
      'figaro-ensemble-stage',
      {
        label: `《费加罗的婚礼》第二幕终曲 · ${layer.voicesCount} 声部叠入演示`,
        emotion: `${layer.voicesCount} 重唱`,
        color: layer.accent,
      },
      totalMs
    );

    setIsPlaying(true);

    layer.voices.forEach((voice, idx) => {
      voice.motif.forEach((m, noteIdx) => {
        const microSwing = ((idx + noteIdx) % 3 - 1) * 0.008;
        playToneVoice(
          m.note,
          voice.timbre,
          Math.max(0.01, m.delay + microSwing),
          m.duration * 1.2,
          m.vel
        );
      });
    });

    if (layer.voicesCount >= 5) {
      playToneVoice(['Eb3', 'G3', 'Bb3', 'Eb4'], 'strings', 1.1, 1.15, 0.72);
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setIsPlaying(false);
      setActiveVoiceIdx(null);
    }, totalMs);
  };

  const playSingleVoice = async (voiceIdx: number) => {
    const voice = currentLayer.voices[voiceIdx];
    if (!voice) return;

    setIsLoading(true);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) {
      setIsLoading(false);
      return;
    }
    await ensureInstrumentFast(voice.timbre, 10000);
    setIsLoading(false);

    const maxEnd = Math.max(...voice.motif.map((m) => m.delay + m.duration));
    const totalMs = Math.round((maxEnd + 0.35) * 1000);

    activateSource(
      'figaro-ensemble-stage',
      {
        label: `单声部拆听 · ${voice.name}（${voice.timbre} 音色）`,
        emotion: voice.register,
        color: currentLayer.accent,
      },
      totalMs
    );

    setActiveVoiceIdx(voiceIdx);
    voice.motif.forEach((m) => {
      playToneVoice(m.note, voice.timbre, Math.max(0.01, m.delay), m.duration * 1.22, m.vel);
    });

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setActiveVoiceIdx(null);
    }, totalMs);
  };

  return (
    <div className="relative rounded-[2.2rem] bg-black/38 backdrop-blur-md p-5 sm:p-8 text-[#F5EFE6] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.7)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E8C587]">
            INTERACTIVE CHART 02 · OPERA ENSEMBLE ARCHITECTURE
          </div>
          <h3 className="font-editorial font-black text-2xl sm:text-4xl text-[#F5EFE6] mt-1.5">
            《费加罗的婚礼》第二幕终曲：从 2 人到 7 人的声部叠加奇观
          </h3>
          <p className="text-xs sm:text-sm text-[#F5EFE6]/72 mt-1.5 max-w-2xl leading-relaxed">
            点击下方五个戏剧节点，看莫扎特如何在二十分钟不间断的音乐里，把房间里的角色一路叠到七人同台。每次切换都会触发真实管弦乐声部叠加试听。
          </p>
        </div>

        <button
          type="button"
          onClick={() => void playEnsembleLayer(currentLayer)}
          className="tactile-btn touch-manipulation shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E8C587] to-[#D4A154] text-[#171219] font-extrabold text-xs sm:text-sm shadow-lg cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              载入真实木管与弦乐
            </>
          ) : isPlaying ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              停止 {currentLayer.voicesCount} 声部合奏
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" />
              试听当前 {currentLayer.voicesCount} 重唱织体
            </>
          )}
        </button>
      </div>

      {/* 5-Stage Progression Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-7">
        {FIGARO_LAYERS.map((layer) => {
          const isCurrent = layer.step === activeStep;
          return (
            <button
              key={layer.step}
              type="button"
              onClick={() => void playEnsembleLayer(layer)}
              className={`tactile-btn touch-manipulation text-left rounded-2xl p-3 transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-gradient-to-br from-[#7A2330] to-[#2B1726] shadow-[0_10px_28px_-8px_rgba(217,75,92,0.55)]'
                  : 'bg-white/6 hover:bg-white/12'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] font-bold text-[#E8C587]">
                  STAGE 0{layer.step}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-extrabold text-[#F5EFE6]">
                  <Users className="w-3 h-3 text-[#E8C587]" />
                  {layer.voicesCount}人
                </span>
              </div>
              <div className="font-bold text-xs sm:text-sm text-[#F5EFE6] mt-1.5 leading-snug">
                {layer.stageTitle.split(' · ')[1]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Desktop Semi-Circular Opera Stage Visualization */}
      <div className="hidden md:block relative rounded-3xl bg-gradient-to-b from-[#161B30] to-[#0D1020] p-6 mb-6 overflow-hidden">
        {/* Stage Spotlight Glow */}
        <div
          className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[28rem] h-48 rounded-full opacity-35 blur-3xl"
          style={{ background: currentLayer.accent }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between mb-4">
          <span className="font-mono-tech text-[11px] text-[#E8C587] uppercase tracking-widest">
            VIENNA BURGTHEATER STAGE · {currentLayer.keyAndTempo}
          </span>
          <span className="font-mono-tech text-[11px] text-[#F5EFE6]/60">
            点击任意角色气泡，可单独拆听该声部音色
          </span>
        </div>

        {/* Arc of Voices */}
        <div className="relative z-10 grid grid-cols-6 gap-3 items-end pt-4 pb-2">
          {currentLayer.voices.map((v, idx) => {
            const isSoloActive = activeVoiceIdx === idx;
            const arcLift =
              currentLayer.voices.length <= 2
                ? 0
                : Math.round(
                    Math.sin((idx / Math.max(1, currentLayer.voices.length - 1)) * Math.PI) * 26
                  );
            return (
              <button
                key={v.name}
                type="button"
                onClick={() => void playSingleVoice(idx)}
                style={{ transform: `translateY(-${arcLift}px)` }}
                className={`tactile-btn touch-manipulation text-left rounded-2xl p-3.5 transition-all cursor-pointer ${
                  currentLayer.voices.length === 2
                    ? 'col-span-3'
                    : currentLayer.voices.length === 3
                      ? 'col-span-2'
                      : currentLayer.voices.length === 4
                        ? 'col-span-3 lg:col-span-3'
                        : 'col-span-2'
                } ${
                  isSoloActive || isPlaying
                    ? 'bg-[#7A2330]/75 shadow-[0_0_24px_rgba(232,197,135,0.3)]'
                    : 'bg-white/8 hover:bg-white/14'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-mono-tech text-[10px] text-[#E8C587] uppercase">
                    {v.timbre}
                  </span>
                  <Volume2 className="w-3.5 h-3.5 text-[#F5EFE6]/70" />
                </div>
                <div className="font-editorial font-black text-lg text-[#F5EFE6]">{v.name}</div>
                <div className="text-[11px] text-[#F5EFE6]/72 mt-0.5">{v.role}</div>
              </button>
            );
          })}
        </div>

        {/* Orchestra Pit Curve */}
        <div className="mt-5 pt-3 border-t border-dashed border-[#E8C587]/25 text-center font-mono-tech text-[11px] tracking-[0.25em] text-[#E8C587]/70 uppercase">
          ORCHESTRA PIT · 维也纳宫廷乐团声部密度：{Math.round((currentLayer.voicesCount / 7) * 100)}%
        </div>
      </div>

      {/* Mobile Vertical Voice Stack (Zero Overflow at 390px) */}
      <div className="block md:hidden space-y-2.5 mb-6">
        <div className="font-mono-tech text-[11px] text-[#E8C587]">
          {currentLayer.keyAndTempo} · 点角色单听声部
        </div>
        {currentLayer.voices.map((v, idx) => (
          <button
            key={v.name}
            type="button"
            onClick={() => void playSingleVoice(idx)}
            className={`tactile-btn touch-manipulation w-full text-left rounded-2xl p-3.5 flex items-center justify-between gap-3 cursor-pointer ${
              activeVoiceIdx === idx || isPlaying ? 'bg-[#7A2330]/70' : 'bg-white/8'
            }`}
          >
            <div>
              <div className="font-editorial font-black text-base text-[#F5EFE6]">{v.name}</div>
              <div className="text-xs text-[#F5EFE6]/72 mt-0.5">
                {v.role} · {v.register}
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/35 font-mono-tech text-[10px] text-[#E8C587]">
              <Volume2 className="w-3 h-3" />
              {v.timbre}
            </span>
          </button>
        ))}
      </div>

      {/* Drama & Musical Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-3xl bg-white/6 p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E8C587] mb-1.5">
            场上局势 · STAGE PLOT
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[#F5EFE6]/86">
            {currentLayer.dramaSummary}
          </p>
        </div>
        <div className="rounded-3xl bg-white/6 p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF93A1] mb-1.5">
            作曲机关 · MUSICAL ARCHITECTURE
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[#F5EFE6]/86">
            {currentLayer.musicalSecret}
          </p>
        </div>
      </div>
    </div>
  );
}
