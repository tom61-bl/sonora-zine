import React, { useEffect, useRef, useState } from 'react';
import { Play, Square, Repeat, Loader2 } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  markSourceStopped,
  playToneVoice,
  preloadInstruments,
  registerStopHandler,
} from '../../lib/audioEngine';
import { FAMILIES, transposeFromC, type FamilySpec, type InstrumentItem } from './instrumentData';

interface Props {
  familyId: string;
}

export default function FamilyRelayStage({ familyId }: Props) {
  const family: FamilySpec = FAMILIES.find((f) => f.id === familyId) ?? FAMILIES[0];
  const sourceId = `family-relay-${family.id}`;

  const [activeIdx, setActiveIdx] = useState(0);
  const [rhythmIdx, setRhythmIdx] = useState(0);
  const [mode, setMode] = useState<'idle' | 'single' | 'relay'>('idle');
  const [loading, setLoading] = useState(false);
  const [beatCursor, setBeatCursor] = useState(-1);
  const timersRef = useRef<number[]>([]);

  const activeInst: InstrumentItem = family.instruments[activeIdx];
  const rhythm = family.rhythms[rhythmIdx];

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const stopPlayback = () => {
    clearTimers();
    setMode('idle');
    setBeatCursor(-1);
    markSourceStopped(sourceId);
  };

  useEffect(() => {
    const off = registerStopHandler(sourceId, () => {
      clearTimers();
      setMode('idle');
      setBeatCursor(-1);
    });
    return () => {
      clearTimers();
      off();
    };
  }, [sourceId]);

  const scheduleInstrumentPhrase = (inst: InstrumentItem, rIdx: number, startDelayMs: number, instIdx: number) => {
    const pat = family.rhythms[rIdx];
    pat.notes.forEach((semi, sIdx) => {
      const tid = window.setTimeout(() => {
        setActiveIdx(instIdx);
        setBeatCursor(sIdx);
        if (semi !== null) {
          const note = transposeFromC(semi, inst.octaveShift);
          playToneVoice(note, inst.id, 0, pat.durations[sIdx] ?? 0.35, 0.9);
        }
      }, startDelayMs + sIdx * pat.stepMs);
      timersRef.current.push(tid);
    });
    return pat.notes.length * pat.stepMs;
  };

  const playSingle = async (instIdx: number, rIdx = rhythmIdx) => {
    clearTimers();
    setActiveIdx(instIdx);
    const inst = family.instruments[instIdx];
    setLoading(true);
    await ensureAudioUnlocked();
    await ensureInstrumentFast(inst.id, 12000);
    setLoading(false);

    const pat = family.rhythms[rIdx];
    const totalMs = pat.notes.length * pat.stepMs + 350;

    setMode('single');
    activateSource(
      sourceId,
      {
        label: `${family.name} · ${inst.name} 演奏「${pat.name}」`,
        emotion: inst.en.toUpperCase(),
        color: inst.color,
      },
      totalMs
    );

    scheduleInstrumentPhrase(inst, rIdx, 0, instIdx);
    timersRef.current.push(
      window.setTimeout(() => {
        setMode('idle');
        setBeatCursor(-1);
        markSourceStopped(sourceId);
      }, totalMs)
    );
  };

  const playRelay = async () => {
    if (mode === 'relay') {
      stopPlayback();
      return;
    }
    clearTimers();
    setLoading(true);
    await preloadInstruments(family.instruments.map((i) => i.id));
    setLoading(false);

    const pat = family.rhythms[rhythmIdx];
    const phraseMs = pat.notes.length * pat.stepMs + 260;
    const totalMs = phraseMs * family.instruments.length + 300;

    setMode('relay');
    activateSource(
      sourceId,
      {
        label: `${family.name} 逐一接力轮奏 · 「${pat.name}」`,
        emotion: `RELAY ${family.chapterNum}`,
        color: family.instruments[0].color,
      },
      totalMs
    );

    family.instruments.forEach((inst, i) => {
      scheduleInstrumentPhrase(inst, rhythmIdx, i * phraseMs, i);
    });

    timersRef.current.push(
      window.setTimeout(() => {
        setMode('idle');
        setBeatCursor(-1);
        markSourceStopped(sourceId);
      }, totalMs)
    );
  };

  const switchRhythm = (nextRIdx: number) => {
    setRhythmIdx(nextRIdx);
    if (mode !== 'idle') {
      void playSingle(activeIdx, nextRIdx);
    }
  };

  // Dynamic deep mineral aurora gradient that smoothly morphs to the active instrument!
  const bgStyle = {
    background: `radial-gradient(ellipse at 18% 18%, ${activeInst.color} 0%, transparent 62%), radial-gradient(ellipse at 86% 84%, ${activeInst.gradientTo} 0%, transparent 64%), linear-gradient(155deg, ${family.baseBg} 0%, #120E10 100%)`,
  };

  return (
    <section
      id={family.anchorId}
      style={bgStyle}
      onPointerEnter={() => {
        // Quietly warm up this chapter's real instruments when user enters the section!
        if (typeof window !== 'undefined') {
          void preloadInstruments(family.instruments.slice(0, 3).map((i) => i.id), 12000);
        }
      }}
      className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-8 text-[#F3EDE0] transition-all duration-700"
    >
      {/* Giant subtle collage display background word */}
      <div
        className="font-display font-extrabold text-[20vw] sm:text-[11rem] leading-none text-white/[0.06] absolute -top-4 -right-4 select-none pointer-events-none tracking-tighter"
        aria-hidden="true"
      >
        {family.bgWord}
      </div>

      {/* Delicate floating hand-drawn ornament */}
      <span
        className="hidden md:block absolute top-14 left-8 font-hand text-2xl opacity-35 -rotate-6 select-none"
        style={{ color: family.accentText }}
      >
        {family.en}
      </span>

      <div className="max-w-5xl mx-auto relative z-10 space-y-7">
        {/* Compact Poetic Header (Zero long essay!) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-widest uppercase mb-2 opacity-80" style={{ color: family.accentText }}>
              <span>CHAPTER {family.chapterNum}</span>
              <span>·</span>
              <span>{family.instruments.length} 件真采样乐器</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-6xl font-black tracking-tight leading-none">
              {family.name}
            </h2>
            <p className="text-sm sm:text-base text-[#F3EDE0]/82 max-w-xl mt-3 leading-relaxed">
              {family.intro}
            </p>
          </div>

          {/* Family Rhythm Selector + One-Click Relay Button */}
          <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
            <div className="inline-flex items-center bg-black/30 backdrop-blur-sm p-1 rounded-full gap-1">
              {family.rhythms.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => switchRhythm(i)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    rhythmIdx === i ? 'bg-[#F3EDE0] text-[#171717]' : 'text-[#F3EDE0]/75 hover:text-white'
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={playRelay}
              className="tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold shadow-lg cursor-pointer transition-colors"
              style={{
                backgroundColor: mode === 'relay' ? '#F5D82B' : family.accentText,
                color: '#171717',
              }}
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : mode === 'relay' ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Repeat className="w-4 h-4" />
              )}
              <span>{mode === 'relay' ? '停止接力轮奏' : '一键家族逐一轮奏 (Relay)'}</span>
            </button>
          </div>
        </div>

        {/* Neighboring Color Instrument Selector Pills (Each glows with its own mineral shade!) */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
          {family.instruments.map((inst, i) => {
            const isSel = i === activeIdx;
            return (
              <button
                key={inst.id}
                type="button"
                onClick={() => playSingle(i)}
                className={`tactile-btn group relative px-4 py-3 rounded-2xl text-left cursor-pointer transition-all flex-1 min-w-[135px] ${
                  isSel ? 'ring-2 ring-[#F3EDE0] scale-[1.03] shadow-xl' : 'opacity-80 hover:opacity-100'
                }`}
                style={{
                  background: `linear-gradient(135deg, ${inst.color} 0%, ${inst.gradientTo} 100%)`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-sm sm:text-base text-white">{inst.name}</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-white/85 shrink-0" style={{ opacity: isSel && mode !== 'idle' ? 1 : 0.3 }} />
                </div>
                <div className="font-mono-tech text-[10px] text-white/75 mt-0.5">{inst.vibeTag}</div>
              </button>
            );
          })}
        </div>

        {/* Floating Collage Spotlight + Chapter-Specific Visual Micro-Chart (No heavy grid boxes!) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Active Instrument Poetic Portrait */}
          <div className="lg:col-span-5 bg-black/32 backdrop-blur-md rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className="font-mono-tech text-[11px] font-bold px-2.5 py-0.5 rounded-full text-[#171717]"
                  style={{ backgroundColor: family.accentText }}
                >
                  {activeInst.vibeTag}
                </span>
                <span className="font-mono-tech text-xs opacity-65">{activeInst.en}</span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl font-black mb-2">{activeInst.name}</h3>
              <p className="text-sm sm:text-base text-[#F3EDE0]/90 leading-relaxed">{activeInst.quip}</p>
            </div>

            {/* Live Rhythm Beat Ribbon */}
            <div className="mt-5 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-tech text-[10px] opacity-65">当前律动 · {rhythm.sub}</span>
                <button
                  type="button"
                  onClick={() => (mode === 'single' ? stopPlayback() : playSingle(activeIdx))}
                  className="tactile-btn inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
                >
                  {mode !== 'idle' ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                  <span>{mode !== 'idle' ? '停止' : '独奏'}</span>
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                {rhythm.notes.map((n, bIdx) => (
                  <span
                    key={bIdx}
                    className="h-2.5 flex-1 rounded-full transition-all duration-150"
                    style={{
                      backgroundColor:
                        beatCursor === bIdx ? '#F5D82B' : n === null ? 'rgba(255,255,255,0.08)' : activeInst.color,
                      transform: beatCursor === bIdx ? 'scaleY(1.6)' : 'scaleY(1)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Chapter-Specific Visual Infographic Chart */}
          <div className="lg:col-span-7 bg-black/32 backdrop-blur-md rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest opacity-80 mb-4" style={{ color: family.accentText }}>
              ✦ {family.chartTitle}
            </div>

            {family.chartType === 'range' && (
              <div className="space-y-3">
                <div className="flex justify-between font-mono-tech text-[10px] opacity-50 px-1">
                  <span>C1 低音极地</span>
                  <span>C4 中央C</span>
                  <span>C7 高音云端</span>
                </div>
                {family.instruments.map((inst, i) => (
                  <button
                    key={inst.id}
                    type="button"
                    onClick={() => playSingle(i)}
                    className="w-full text-left group cursor-pointer"
                  >
                    <div className="flex justify-between text-xs mb-1">
                      <span className={`font-bold ${i === activeIdx ? 'text-[#F5D82B]' : 'text-white/85'}`}>{inst.name}</span>
                      <span className="font-mono-tech text-[10px] opacity-70">{inst.metricLabel}</span>
                    </div>
                    <div className="h-3.5 rounded-full bg-white/8 relative overflow-hidden">
                      <div
                        className="h-full rounded-full absolute top-0 transition-all duration-300"
                        style={{
                          left: `${inst.rangeStartPct}%`,
                          width: `${inst.rangeWidthPct}%`,
                          backgroundColor: i === activeIdx ? '#F5D82B' : inst.color,
                          opacity: i === activeIdx ? 1 : 0.85,
                        }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {(family.chartType === 'overtone' || family.chartType === 'length' || family.chartType === 'mechanism') && (
              <div className="space-y-3">
                {family.instruments.map((inst, i) => (
                  <button
                    key={inst.id}
                    type="button"
                    onClick={() => playSingle(i)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="flex justify-between text-xs mb-1">
                      <span className={`font-bold ${i === activeIdx ? 'text-[#F5D82B]' : 'text-white/85'}`}>{inst.name}</span>
                      <span className="font-mono-tech text-[11px] opacity-80">{inst.metricLabel}</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${inst.metricVal}%`,
                          backgroundColor: i === activeIdx ? '#F5D82B' : inst.color,
                        }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {family.chartType === 'decay' && (
              <div>
                <svg viewBox="0 0 420 135" className="w-full h-32" role="img" aria-label="乐器家族声学特征图谱">
                  <line x1="16" y1="115" x2="404" y2="115" stroke="white" strokeOpacity="0.18" />
                  {family.instruments.map((inst, i) => {
                    const endX = 50 + inst.metricVal * 3.4;
                    const active = i === activeIdx;
                    return (
                      <path
                        key={inst.id}
                        d={`M 20,115 L 34,26 Q ${(34 + endX) / 2},105 ${endX},115`}
                        fill={active ? '#F5D82B' : inst.color}
                        fillOpacity={active ? 0.35 : 0.14}
                        stroke={active ? '#F5D82B' : inst.color}
                        strokeWidth={active ? 3 : 1.5}
                      />
                    );
                  })}
                  <text x="34" y="16" fill="#F3EDE0" fontSize="10" fontFamily="JetBrains Mono">敲击瞬间</text>
                  <text x="320" y="130" fill="#F3EDE0" fillOpacity="0.6" fontSize="10" fontFamily="JetBrains Mono">余韵时间 →</text>
                </svg>
                <div className="flex flex-wrap gap-2 mt-1">
                  {family.instruments.map((inst, i) => (
                    <span
                      key={inst.id}
                      className={`text-[11px] font-mono-tech px-2 py-0.5 rounded-full ${
                        i === activeIdx ? 'bg-[#F5D82B] text-[#171717] font-bold' : 'bg-white/10 text-white/70'
                      }`}
                    >
                      {inst.name} {inst.metricLabel}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {family.chartType === 'clipping' && (
              <div>
                <svg viewBox="0 0 420 130" className="w-full h-32" role="img" aria-label="乐器家族声学特征图谱">
                  <line x1="0" y1="65" x2="420" y2="65" stroke="white" strokeOpacity="0.14" strokeDasharray="4 4" />
                  {/* Clean sine vs Overdrive vs Clipped Distortion */}
                  <path
                    d="M 10,65 Q 45,12 80,65 T 150,65 T 220,65 T 290,65 T 360,65 T 410,65"
                    fill="none"
                    stroke="#9E5A32"
                    strokeWidth={activeIdx <= 1 ? 3.5 : 1.5}
                    opacity={activeIdx <= 1 ? 1 : 0.35}
                  />
                  <path
                    d="M 10,65 L 25,22 L 65,22 L 80,65 L 95,108 L 135,108 L 150,65 L 165,22 L 205,22 L 220,65 L 235,108 L 275,108 L 290,65 L 305,22 L 345,22 L 360,65 L 375,108 L 410,108"
                    fill="none"
                    stroke="#F5D82B"
                    strokeWidth={activeIdx === 2 ? 3.5 : 1.5}
                    opacity={activeIdx === 2 ? 1 : 0.3}
                  />
                  <text x="16" y="18" fill="#F5C4A1" fontSize="10" fontFamily="JetBrains Mono">
                    {activeIdx === 2 ? '⚡ 声波顶部被电流削平 → 失真咆哮！' : '光滑原声曲线 vs 过载削波对比'}
                  </text>
                </svg>
                <div className="flex flex-wrap gap-2 mt-1">
                  {family.instruments.map((inst, i) => (
                    <span
                      key={inst.id}
                      className={`text-[11px] font-mono-tech px-2 py-0.5 rounded-full ${
                        i === activeIdx ? 'bg-[#F5D82B] text-[#171717] font-bold' : 'bg-white/10 text-white/70'
                      }`}
                    >
                      {inst.name} · {inst.metricLabel}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
