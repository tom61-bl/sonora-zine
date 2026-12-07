import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import { Play, Square, Loader2, Volume2, Sparkles } from 'lucide-react';
import {
  audioState,
  ensureAudioUnlocked,
  preloadInstruments,
  playToneVoice,
  activateSource,
  markSourceStopped,
} from '../../lib/audioEngine';
import RealHighlightPlayer from '../RealHighlightPlayer';
import type { RealHighlightId } from '../../lib/realHighlights';

interface AcousticNote {
  time: number;
  notes: string | string[];
  timbre: 'piano' | 'acoustic_bass';
  duration: number;
  velocity: number;
}

interface MusicianState {
  role: string;
  instrument: string;
  status: 'lead' | 'comp' | 'walk' | 'trade' | 'rest';
  statusLabel: string;
  detail: string;
}

interface SessionPhase {
  id: string;
  code: string;
  title: string;
  enTitle: string;
  timeRange: string;
  durationPct: number;
  accent: string;
  summary: string;
  earCue: string;
  highlightId: RealHighlightId;
  highlightTitle: string;
  highlightSub: string;
  musicians: MusicianState[];
  harmonyLabel: string;
  harmonyEvents: AcousticNote[];
  totalMs: number;
}

const SESSION_PHASES: SessionPhase[] = [
  {
    id: 'head-in',
    code: '01',
    title: '主题呈示',
    enTitle: 'HEAD IN',
    timeRange: '0:00 — 0:50',
    durationPct: 16,
    accent: '#2B6CE6',
    summary:
      '全团齐奏标准曲的主旋律，像圆桌辩论前先宣读议题。小号与萨克斯齐声立住主调，立式贝斯用稳定的四分音符铺路，钢琴轻点九和弦留出呼吸。',
    earCue: '听点：先听下方原盘实录感受真实乐队的空间感，再点施坦威与贝斯拆听背后的 ii–V–I 和声骨架。',
    highlightId: 'i09-so-what',
    highlightTitle: '原盘范例 · Miles Davis《So What》主题开场',
    highlightSub: '听贝斯与钢琴的著名一问一答如何立住全曲主题',
    musicians: [
      { role: '小号', instrument: 'Trumpet', status: 'lead', statusLabel: '齐奏主旋律', detail: '清晰勾勒主题线条' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', status: 'lead', statusLabel: '八度叠音', detail: '与小号并行增厚质感' },
      { role: '钢琴', instrument: 'Steinway Piano', status: 'comp', statusLabel: '温和铺底', detail: '反拍轻点九和弦色彩' },
      { role: '立式贝斯', instrument: 'Upright Bass', status: 'walk', statusLabel: '稳步前行', detail: '每拍一音牵引和声走向' },
    ],
    harmonyLabel: 'Dm9 → G13 → Cmaj9',
    harmonyEvents: [
      { time: 0.0, notes: 'D2', timbre: 'acoustic_bass', duration: 0.5, velocity: 0.86 },
      { time: 0.52, notes: 'F2', timbre: 'acoustic_bass', duration: 0.5, velocity: 0.8 },
      { time: 1.04, notes: 'G2', timbre: 'acoustic_bass', duration: 0.5, velocity: 0.86 },
      { time: 1.56, notes: 'B2', timbre: 'acoustic_bass', duration: 0.5, velocity: 0.82 },
      { time: 2.08, notes: 'C2', timbre: 'acoustic_bass', duration: 1.15, velocity: 0.9 },
      { time: 0.08, notes: ['F3', 'A3', 'C4', 'E4'], timbre: 'piano', duration: 0.85, velocity: 0.72 },
      { time: 1.12, notes: ['F3', 'A3', 'B3', 'E4'], timbre: 'piano', duration: 0.85, velocity: 0.74 },
      { time: 2.1, notes: ['E3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 1.25, velocity: 0.76 },
    ],
    totalMs: 3600,
  },
  {
    id: 'trumpet-solo',
    code: '02',
    title: '小号即兴独奏',
    enTitle: 'TRUMPET SOLO',
    timeRange: '0:50 — 2:15',
    durationPct: 24,
    accent: '#D98A2B',
    summary:
      '萨克斯手退后半步收起号嘴，舞台灯光聚焦小号。弱音器带来贴近耳边的沙哑私语，乐句长短错落，故意在强拍之后半拍才落音，制造迷人的摇摆延迟感。',
    earCue: '听点：留意钢琴如何只在小号喘气的空隙里轻推一把，绝不抢话。',
    highlightId: 'i09-autumn-leaves',
    highlightTitle: '原盘范例 · Miles Davis《Autumn Leaves》弱音小号',
    highlightSub: '听迈尔斯如何在留白与呼吸之间展开抒情叙事',
    musicians: [
      { role: '小号', instrument: 'Muted Trumpet', status: 'lead', statusLabel: '即兴主角', detail: '用切分乐句讲述全新故事' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', status: 'rest', statusLabel: '退居台侧', detail: '倾听回应，准备下一轮接棒' },
      { role: '钢琴', instrument: 'Steinway Piano', status: 'comp', statusLabel: '留白托举', detail: '在独奏换气处点出和声提示' },
      { role: '立式贝斯', instrument: 'Upright Bass', status: 'walk', statusLabel: '稳定引力', detail: '持续推进四拍律动' },
    ],
    harmonyLabel: '小号背后的留白伴奏',
    harmonyEvents: [
      { time: 0.0, notes: 'G2', timbre: 'acoustic_bass', duration: 0.48, velocity: 0.84 },
      { time: 0.5, notes: 'A2', timbre: 'acoustic_bass', duration: 0.48, velocity: 0.78 },
      { time: 1.0, notes: 'Bb2', timbre: 'acoustic_bass', duration: 0.48, velocity: 0.82 },
      { time: 1.5, notes: 'B2', timbre: 'acoustic_bass', duration: 0.48, velocity: 0.78 },
      { time: 2.0, notes: 'C2', timbre: 'acoustic_bass', duration: 1.05, velocity: 0.86 },
      { time: 0.68, notes: ['F3', 'A3', 'Bb3', 'D4'], timbre: 'piano', duration: 0.48, velocity: 0.66 },
      { time: 1.72, notes: ['E3', 'Ab3', 'Bb3', 'D4'], timbre: 'piano', duration: 0.52, velocity: 0.68 },
      { time: 2.04, notes: ['Eb3', 'G3', 'Bb3', 'D4'], timbre: 'piano', duration: 1.15, velocity: 0.72 },
    ],
    totalMs: 3500,
  },
  {
    id: 'piano-solo',
    code: '03',
    title: '钢琴即兴独奏',
    enTitle: 'PIANO SOLO',
    timeRange: '2:15 — 3:40',
    durationPct: 24,
    accent: '#1D7A8C',
    summary:
      '管乐全部安静下来，空间瞬间变得开阔通透。钢琴手左手用无根音和弦维持爵士色彩，右手像流动的水银跑出连串抒情乐句，与立式贝斯展开亲密二重对话。',
    earCue: '听点：听左手低沉克制的点奏与右手灵巧单音如何在同一架施坦威上分饰两角。',
    highlightId: 'i09-waltz-debby',
    highlightTitle: '原盘范例 · Bill Evans Trio《Waltz for Debby》',
    highlightSub: '前卫村现场实录 · 钢琴与立式贝斯的黄金对话',
    musicians: [
      { role: '小号', instrument: 'Trumpet', status: 'rest', statusLabel: '安静倾听', detail: '把空间完全让给节奏组' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', status: 'rest', statusLabel: '安静倾听', detail: '观察钢琴手的和声替代' },
      { role: '钢琴', instrument: 'Steinway Piano', status: 'lead', statusLabel: '双手叙事', detail: '左手无根音伴奏 + 右手流动即兴' },
      { role: '立式贝斯', instrument: 'Upright Bass', status: 'walk', statusLabel: '贴身对话', detail: '音域上移与钢琴形成呼应' },
    ],
    harmonyLabel: '施坦威双手即兴示范',
    harmonyEvents: [
      { time: 0.0, notes: 'D2', timbre: 'acoustic_bass', duration: 0.5, velocity: 0.84 },
      { time: 0.52, notes: 'A2', timbre: 'acoustic_bass', duration: 0.5, velocity: 0.8 },
      { time: 1.04, notes: 'G2', timbre: 'acoustic_bass', duration: 0.5, velocity: 0.84 },
      { time: 1.56, notes: 'F2', timbre: 'acoustic_bass', duration: 0.5, velocity: 0.8 },
      { time: 2.08, notes: 'C2', timbre: 'acoustic_bass', duration: 1.15, velocity: 0.88 },
      { time: 0.0, notes: ['F3', 'A3', 'C4', 'E4'], timbre: 'piano', duration: 0.85, velocity: 0.65 },
      { time: 1.04, notes: ['F3', 'Ab3', 'B3', 'Eb4'], timbre: 'piano', duration: 0.85, velocity: 0.68 },
      { time: 2.08, notes: ['E3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 1.25, velocity: 0.72 },
      { time: 0.16, notes: 'E5', timbre: 'piano', duration: 0.28, velocity: 0.82 },
      { time: 0.46, notes: 'D5', timbre: 'piano', duration: 0.24, velocity: 0.78 },
      { time: 0.72, notes: 'C5', timbre: 'piano', duration: 0.3, velocity: 0.84 },
      { time: 1.18, notes: 'B4', timbre: 'piano', duration: 0.32, velocity: 0.86 },
      { time: 1.56, notes: 'D5', timbre: 'piano', duration: 0.34, velocity: 0.88 },
      { time: 2.12, notes: 'B4', timbre: 'piano', duration: 1.05, velocity: 0.84 },
    ],
    totalMs: 3600,
  },
  {
    id: 'trading-4s',
    code: '04',
    title: '四小节火花接力',
    enTitle: 'TRADING 4s',
    timeRange: '3:40 — 5:00',
    durationPct: 20,
    accent: '#C43E2F',
    summary:
      '现场气氛推向最高潮。乐手不再独自演完一整段，而是每人只吹四小节就把话筒甩给下一位或鼓手。前一位抛出切分动机，后一位顺着尾音反击，火花四溅。',
    earCue: '听点：注意原盘里鼓手、钢琴与铜管如何用短促的呼应把张力层层推高。',
    highlightId: 'i09-moanin',
    highlightTitle: "原盘范例 · Art Blakey《Moanin'》乐队呼应",
    highlightSub: '听硬波普现场极具肌肉感的问答接力与鼓点推进',
    musicians: [
      { role: '小号', instrument: 'Trumpet', status: 'trade', statusLabel: '第 1 棒抛球', detail: '短促高亮的号角切分' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', status: 'trade', statusLabel: '第 2 棒回击', detail: '厚实浑厚的反问乐句' },
      { role: '钢琴与鼓', instrument: 'Piano & Drums', status: 'trade', statusLabel: '第 3 棒火花', detail: '反拍强音与鼓花接力' },
      { role: '立式贝斯', instrument: 'Upright Bass', status: 'walk', statusLabel: '高速引擎', detail: '咬死拍子不让接力脱轨' },
    ],
    harmonyLabel: '布鲁斯问答和声骨架',
    harmonyEvents: [
      { time: 0.0, notes: 'F2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.88 },
      { time: 0.46, notes: 'Ab2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.84 },
      { time: 0.92, notes: 'Bb2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.86 },
      { time: 1.38, notes: 'C2', timbre: 'acoustic_bass', duration: 0.9, velocity: 0.9 },
      { time: 0.02, notes: ['F3', 'Ab3', 'C4', 'Eb4'], timbre: 'piano', duration: 0.34, velocity: 0.82 },
      { time: 0.48, notes: ['F3', 'A3', 'C4', 'Eb4'], timbre: 'piano', duration: 0.34, velocity: 0.86 },
      { time: 0.94, notes: ['Eb3', 'G3', 'Bb3', 'D4'], timbre: 'piano', duration: 0.42, velocity: 0.84 },
      { time: 1.44, notes: ['C3', 'E3', 'Bb3', 'Eb4'], timbre: 'piano', duration: 0.9, velocity: 0.88 },
    ],
    totalMs: 2800,
  },
  {
    id: 'head-out',
    code: '05',
    title: '主题回归与尾声',
    enTitle: 'HEAD OUT',
    timeRange: '5:00 — 6:00',
    durationPct: 16,
    accent: '#E2A43B',
    summary:
      '经历漫长远游后，乐手交换眼神，重新吹回开头那段熟悉的主题。最后两小节故意放慢速度，全团在饱满的大九和弦里轻轻悬停，台下响起掌声。',
    earCue: '听点：结尾和弦没有落在单调的大三和弦上，而是加上九度与十三度泛音，余韵微醺。',
    highlightId: 'i09-funny-valentine',
    highlightTitle: '原盘范例 · Chet Baker《My Funny Valentine》尾声余韵',
    highlightSub: '听西海岸酷爵士如何在极简留白中缓缓落幕',
    musicians: [
      { role: '小号', instrument: 'Trumpet', status: 'lead', statusLabel: '回归收束', detail: '再次吹响开场主旋律' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', status: 'lead', statusLabel: '和声叠映', detail: '用温暖三度音烘托尾声' },
      { role: '钢琴', instrument: 'Steinway Piano', status: 'comp', statusLabel: '终结九和弦', detail: '轻扫 Cmaj9 悬停余韵' },
      { role: '立式贝斯', instrument: 'Upright Bass', status: 'walk', statusLabel: '低音落定', detail: '拨响深沉低音 C2 收尾' },
    ],
    harmonyLabel: '温暖爵士终止式 Cmaj9',
    harmonyEvents: [
      { time: 0.0, notes: 'D2', timbre: 'acoustic_bass', duration: 0.65, velocity: 0.84 },
      { time: 0.72, notes: 'G2', timbre: 'acoustic_bass', duration: 0.65, velocity: 0.86 },
      { time: 1.44, notes: 'C2', timbre: 'acoustic_bass', duration: 1.75, velocity: 0.9 },
      { time: 0.04, notes: ['F3', 'A3', 'C4', 'E4'], timbre: 'piano', duration: 0.65, velocity: 0.72 },
      { time: 0.76, notes: ['F3', 'A3', 'B3', 'E4'], timbre: 'piano', duration: 0.65, velocity: 0.74 },
      { time: 1.46, notes: ['C3', 'E3', 'G3', 'B3', 'D4', 'A4'], timbre: 'piano', duration: 1.85, velocity: 0.78 },
    ],
    totalMs: 3600,
  },
];

export function JazzCoverSampler() {
  return (
    <div className="mt-7">
      <div className="flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#F2B449] mb-3">
        <Volume2 className="w-3.5 h-3.5" />
        <span>ORIGINAL MASTER CLIPS · 先听两段真正的蓝音与纽约午夜原盘</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <RealHighlightPlayer
          trackId="i09-so-what"
          title="Miles Davis · So What"
          subtitle="1959《Kind of Blue》调式爵士圣经"
          accentColor="#2B6CE6"
          compact
        />
        <RealHighlightPlayer
          trackId="i09-take-five"
          title="Dave Brubeck · Take Five"
          subtitle="1959 五拍子摇摆传奇原声实录"
          accentColor="#D98A2B"
          compact
        />
      </div>
    </div>
  );
}

export default function JazzSessionTimeline() {
  const audio = useStore(audioState);
  const [activePhaseId, setActivePhaseId] = useState<string>(SESSION_PHASES[0].id);
  const [loadingHarmony, setLoadingHarmony] = useState(false);

  const phase = SESSION_PHASES.find((p) => p.id === activePhaseId) ?? SESSION_PHASES[0];
  const sourceId = `issue09-harmony-${phase.id}`;
  const isPlayingHarmony = audio.isPlaying && audio.activeSourceId === sourceId;

  const playHarmony = async (target: SessionPhase) => {
    const sid = `issue09-harmony-${target.id}`;
    if (audio.isPlaying && audio.activeSourceId === sid) {
      markSourceStopped(sid);
      return;
    }

    setLoadingHarmony(true);
    await ensureAudioUnlocked();
    await preloadInstruments(['piano', 'acoustic_bass'], 12000);
    setLoadingHarmony(false);

    activateSource(
      sid,
      {
        label: `施坦威钢琴 + 立式贝斯 · ${target.title} (${target.harmonyLabel})`,
        emotion: 'STEINWAY & BASS',
        color: target.accent,
      },
      target.totalMs
    );

    target.harmonyEvents.forEach((ev) => {
      playToneVoice(ev.notes, ev.timbre, ev.time, ev.duration * 1.18, ev.velocity);
    });
  };

  const statusBadgeStyle = (status: MusicianState['status']) => {
    switch (status) {
      case 'lead':
        return 'bg-[#F2B449] text-[#141416]';
      case 'trade':
        return 'bg-[#C43E2F] text-[#F3EFE6]';
      case 'comp':
        return 'bg-[#2B6CE6] text-[#F3EFE6]';
      case 'walk':
        return 'bg-[#1D7A8C] text-[#F3EFE6]';
      default:
        return 'bg-white/10 text-[#F3EFE6]/60';
    }
  };

  return (
    <div className="rounded-[2rem] bg-black/35 backdrop-blur-md p-5 sm:p-8 text-[#F3EFE6] shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F2B449] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE LAB 01 · 6-MINUTE LIVE ANATOMY</span>
          </div>
          <h3 className="font-editorial font-black text-2xl sm:text-4xl text-[#F3EFE6] leading-tight">
            爵士现场六分钟演进解剖轴
          </h3>
          <p className="text-xs sm:text-sm text-[#F3EFE6]/72 mt-1.5 max-w-2xl">
            切换下方五个演进阶段，直接聆听对应真实历史原盘与四位乐手的分工变化，也可以用施坦威钢琴和立式贝斯拆听背后的和声骨架。
          </p>
        </div>

        <button
          type="button"
          onClick={() => void playHarmony(phase)}
          className="tactile-btn touch-manipulation shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-extrabold text-xs sm:text-sm shadow-lg"
          style={{
            backgroundColor: isPlayingHarmony ? '#F3EFE6' : phase.accent,
            color: isPlayingHarmony ? '#141416' : '#FFFFFF',
          }}
        >
          {loadingHarmony ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>加载施坦威采样...</span>
            </>
          ) : isPlayingHarmony ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              <span>停止和声骨架</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>钢琴+贝斯拆听：{phase.harmonyLabel}</span>
            </>
          )}
        </button>
      </div>

      {/* Desktop Proportional Blue Note Timeline Bar */}
      <div className="hidden md:flex items-stretch gap-2 mb-6">
        {SESSION_PHASES.map((p) => {
          const selected = p.id === phase.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePhaseId(p.id)}
              style={{ flexGrow: p.durationPct, flexBasis: 0 }}
              className={`tactile-btn text-left rounded-2xl p-3.5 transition-all relative overflow-hidden ${
                selected
                  ? 'bg-[#F3EFE6] text-[#141416] shadow-xl -translate-y-0.5'
                  : 'bg-white/8 hover:bg-white/14 text-[#F3EFE6]'
              }`}
            >
              <div className="h-1.5 w-10 rounded-full mb-2.5" style={{ backgroundColor: p.accent }} />
              <div className="font-mono-tech text-[10px] opacity-70">{p.timeRange}</div>
              <div className="font-editorial font-black text-base mt-0.5 leading-snug">{p.title}</div>
              <div className="font-mono-tech text-[10px] tracking-wider opacity-65 mt-0.5">{p.enTitle}</div>
            </button>
          );
        })}
      </div>

      {/* Mobile Compact Phase Switcher (390px zero overflow) */}
      <div className="grid grid-cols-2 gap-2 md:hidden mb-5">
        {SESSION_PHASES.map((p) => {
          const selected = p.id === phase.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePhaseId(p.id)}
              className={`tactile-btn touch-manipulation text-left rounded-2xl p-3 transition-all ${
                selected ? 'bg-[#F3EFE6] text-[#141416]' : 'bg-white/8 text-[#F3EFE6]'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono-tech text-[10px] font-bold" style={{ color: selected ? '#141416' : p.accent }}>
                  {p.code}
                </span>
                <span className="font-mono-tech text-[10px] opacity-65">{p.timeRange}</span>
              </div>
              <div className="font-editorial font-black text-sm leading-tight">{p.title}</div>
            </button>
          );
        })}
      </div>

      {/* Active Phase Spotlight + 4-Musician Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Narrative + Real Master Recording Highlight */}
        <div
          className="lg:col-span-6 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
          style={{
            background: `linear-gradient(145deg, ${phase.accent}33 0%, rgba(14, 31, 64, 0.72) 100%)`,
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span
                className="px-3 py-1 rounded-full font-mono-tech text-[11px] font-bold text-white"
                style={{ backgroundColor: phase.accent }}
              >
                PHASE {phase.code} · {phase.enTitle}
              </span>
              <span className="font-mono-tech text-xs text-[#F3EFE6]/70">{phase.timeRange}</span>
            </div>
            <h4 className="font-editorial font-black text-2xl sm:text-3xl mb-3">{phase.title}</h4>
            <p className="text-sm leading-relaxed text-[#F3EFE6]/88 mb-3">{phase.summary}</p>
            <div className="rounded-2xl bg-black/30 p-3 text-xs leading-relaxed text-[#F2B449]">
              {phase.earCue}
            </div>
          </div>

          <RealHighlightPlayer
            key={phase.id}
            trackId={phase.highlightId}
            title={phase.highlightTitle}
            subtitle={phase.highlightSub}
            accentColor={phase.accent}
            compact
          />
        </div>

        {/* Right 4-Musician Role Matrix */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {phase.musicians.map((m) => (
            <div
              key={`${phase.id}-${m.role}`}
              className={`rounded-2xl p-4 transition-all flex flex-col justify-between ${
                m.status === 'rest' ? 'bg-white/4 opacity-70' : 'bg-white/9'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-bold text-sm text-[#F3EFE6]">{m.role}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${statusBadgeStyle(m.status)}`}>
                    {m.statusLabel}
                  </span>
                </div>
                <div className="font-mono-tech text-[10px] text-[#F3EFE6]/55 mb-2">{m.instrument}</div>
                <p className="text-xs leading-relaxed text-[#F3EFE6]/82">{m.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
