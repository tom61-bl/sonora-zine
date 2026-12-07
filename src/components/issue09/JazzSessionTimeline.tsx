import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '@nanostores/react';
import { Play, Square, Loader2, Volume2, Sparkles } from 'lucide-react';
import {
  audioState,
  ensureAudioUnlocked,
  preloadInstruments,
  playToneVoice,
  activateSource,
  registerStopHandler,
  markSourceStopped,
  type TimbreType,
} from '../../lib/audioEngine';

interface AcousticEvent {
  time: number;
  notes: string | string[];
  timbre: TimbreType;
  duration: number;
  velocity: number;
}

interface MusicianState {
  role: string;
  instrument: string;
  timbre: TimbreType;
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
  musicians: MusicianState[];
  instrumentsNeeded: TimbreType[];
  events: AcousticEvent[];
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
      '全团齐奏标准曲的主旋律，像圆桌辩论前先宣读议题。小号与萨克斯齐声立住主调，贝斯用稳定的四分音符铺路，钢琴轻点七和弦留出呼吸。',
    earCue: '听点：记住这段旋律轮廓，接下来五分钟的所有即兴都在围绕它的和声骨架做变奏。',
    musicians: [
      { role: '小号', instrument: 'Trumpet', timbre: 'trumpet', status: 'lead', statusLabel: '齐奏主旋律', detail: '清晰勾勒主题线条' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', timbre: 'tenor_sax', status: 'lead', statusLabel: '八度叠音', detail: '与小号并行增厚铜木质感' },
      { role: '钢琴', instrument: 'Steinway Piano', timbre: 'piano', status: 'comp', statusLabel: '温和铺底', detail: '反拍轻点九和弦色彩' },
      { role: '立式贝斯', instrument: 'Upright Bass', timbre: 'acoustic_bass', status: 'walk', statusLabel: '稳步前行', detail: '每拍一音牵引和声走向' },
    ],
    instrumentsNeeded: ['trumpet', 'tenor_sax', 'piano', 'acoustic_bass'],
    events: [
      // Walking bass ii - V - I in C (Dm7 -> G7 -> Cmaj9)
      { time: 0.0, notes: 'D2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.86 },
      { time: 0.46, notes: 'F2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.8 },
      { time: 0.92, notes: 'A2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.84 },
      { time: 1.38, notes: 'Ab2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.78 },
      { time: 1.84, notes: 'G2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.88 },
      { time: 2.3, notes: 'B2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.8 },
      { time: 2.76, notes: 'D3', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.82 },
      { time: 3.22, notes: 'Db3', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.78 },
      { time: 3.68, notes: 'C2', timbre: 'acoustic_bass', duration: 0.85, velocity: 0.9 },
      // Piano comping (rootless acoustic voicings)
      { time: 0.28, notes: ['F3', 'A3', 'C4', 'E4'], timbre: 'piano', duration: 0.55, velocity: 0.68 },
      { time: 1.24, notes: ['F3', 'A3', 'C4', 'E4'], timbre: 'piano', duration: 0.35, velocity: 0.64 },
      { time: 2.12, notes: ['F3', 'A3', 'B3', 'E4'], timbre: 'piano', duration: 0.58, velocity: 0.7 },
      { time: 3.68, notes: ['E3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 1.05, velocity: 0.74 },
      // Trumpet + Tenor Sax unison Head melody with swing timing
      { time: 0.02, notes: 'A4', timbre: 'trumpet', duration: 0.42, velocity: 0.84 },
      { time: 0.02, notes: 'A3', timbre: 'tenor_sax', duration: 0.42, velocity: 0.74 },
      { time: 0.48, notes: 'C5', timbre: 'trumpet', duration: 0.28, velocity: 0.88 },
      { time: 0.48, notes: 'C4', timbre: 'tenor_sax', duration: 0.28, velocity: 0.78 },
      { time: 0.8, notes: 'E5', timbre: 'trumpet', duration: 0.58, velocity: 0.9 },
      { time: 0.8, notes: 'E4', timbre: 'tenor_sax', duration: 0.58, velocity: 0.8 },
      { time: 1.84, notes: 'D5', timbre: 'trumpet', duration: 0.4, velocity: 0.86 },
      { time: 1.84, notes: 'D4', timbre: 'tenor_sax', duration: 0.4, velocity: 0.76 },
      { time: 2.3, notes: 'B4', timbre: 'trumpet', duration: 0.32, velocity: 0.82 },
      { time: 2.66, notes: 'A4', timbre: 'trumpet', duration: 0.44, velocity: 0.84 },
      { time: 2.66, notes: 'A3', timbre: 'tenor_sax', duration: 0.44, velocity: 0.75 },
      { time: 3.68, notes: 'G4', timbre: 'trumpet', duration: 1.0, velocity: 0.88 },
      { time: 3.68, notes: 'G3', timbre: 'tenor_sax', duration: 1.0, velocity: 0.78 },
    ],
    totalMs: 4900,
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
    musicians: [
      { role: '小号', instrument: 'Muted Trumpet', timbre: 'muted_trumpet', status: 'lead', statusLabel: '即兴主角', detail: '用切分乐句讲述全新故事' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', timbre: 'tenor_sax', status: 'rest', statusLabel: '退居台侧', detail: '倾听回应，准备下一轮接棒' },
      { role: '钢琴', instrument: 'Steinway Piano', timbre: 'piano', status: 'comp', statusLabel: '留白托举', detail: '在独奏换气处点出和声提示' },
      { role: '立式贝斯', instrument: 'Upright Bass', timbre: 'acoustic_bass', status: 'walk', statusLabel: '稳定引力', detail: '持续推进四拍律动' },
    ],
    instrumentsNeeded: ['muted_trumpet', 'piano', 'acoustic_bass'],
    events: [
      { time: 0.0, notes: 'D2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.84 },
      { time: 0.45, notes: 'E2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.78 },
      { time: 0.9, notes: 'F2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.82 },
      { time: 1.35, notes: 'F#2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.79 },
      { time: 1.8, notes: 'G2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.86 },
      { time: 2.25, notes: 'A2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.8 },
      { time: 2.7, notes: 'B2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.84 },
      { time: 3.15, notes: 'G2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.8 },
      { time: 3.6, notes: 'C2', timbre: 'acoustic_bass', duration: 0.9, velocity: 0.88 },
      // Sparse conversational piano comping
      { time: 0.62, notes: ['F3', 'A3', 'C4', 'E4'], timbre: 'piano', duration: 0.42, velocity: 0.65 },
      { time: 2.42, notes: ['F3', 'Ab3', 'B3', 'E4'], timbre: 'piano', duration: 0.48, velocity: 0.68 },
      { time: 3.62, notes: ['E3', 'A3', 'B3', 'D4'], timbre: 'piano', duration: 0.95, velocity: 0.72 },
      // Muted trumpet blues-tinged swing phrase
      { time: 0.14, notes: 'C5', timbre: 'muted_trumpet', duration: 0.24, velocity: 0.82 },
      { time: 0.44, notes: 'D5', timbre: 'muted_trumpet', duration: 0.36, velocity: 0.88 },
      { time: 0.94, notes: 'F5', timbre: 'muted_trumpet', duration: 0.28, velocity: 0.92 },
      { time: 1.24, notes: 'Eb5', timbre: 'muted_trumpet', duration: 0.24, velocity: 0.84 },
      { time: 1.52, notes: 'D5', timbre: 'muted_trumpet', duration: 0.46, velocity: 0.86 },
      { time: 2.1, notes: 'B4', timbre: 'muted_trumpet', duration: 0.26, velocity: 0.8 },
      { time: 2.38, notes: 'Ab4', timbre: 'muted_trumpet', duration: 0.32, velocity: 0.84 },
      { time: 2.78, notes: 'A4', timbre: 'muted_trumpet', duration: 0.34, velocity: 0.86 },
      { time: 3.16, notes: 'B4', timbre: 'muted_trumpet', duration: 0.38, velocity: 0.84 },
      { time: 3.64, notes: 'D5', timbre: 'muted_trumpet', duration: 0.95, velocity: 0.9 },
    ],
    totalMs: 4800,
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
      '管乐全部安静下来，空间瞬间变得开阔通透。钢琴手左手用无根音和弦维持爵士色彩，右手像流动的水银跑出连串三连音与半音经过音，与贝斯展开亲密二重对话。',
    earCue: '听点：听左手低沉克制的点奏与右手灵巧单音如何在同一架施坦威上分饰两角。',
    musicians: [
      { role: '小号', instrument: 'Trumpet', timbre: 'trumpet', status: 'rest', statusLabel: '安静倾听', detail: '把空间完全让给节奏组' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', timbre: 'tenor_sax', status: 'rest', statusLabel: '安静倾听', detail: '观察钢琴手的和声替代' },
      { role: '钢琴', instrument: 'Steinway Piano', timbre: 'piano', status: 'lead', statusLabel: '双手叙事', detail: '左手和声伴奏 + 右手流动即兴' },
      { role: '立式贝斯', instrument: 'Upright Bass', timbre: 'acoustic_bass', status: 'walk', statusLabel: '贴身对话', detail: '音域上移与钢琴形成呼应' },
    ],
    instrumentsNeeded: ['piano', 'acoustic_bass'],
    events: [
      // Upright bass melodic walk
      { time: 0.0, notes: 'D2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.84 },
      { time: 0.44, notes: 'A2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.8 },
      { time: 0.88, notes: 'C3', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.82 },
      { time: 1.32, notes: 'B2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.78 },
      { time: 1.76, notes: 'G2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.85 },
      { time: 2.2, notes: 'D3', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.8 },
      { time: 2.64, notes: 'F2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.82 },
      { time: 3.08, notes: 'G2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.8 },
      { time: 3.52, notes: 'C2', timbre: 'acoustic_bass', duration: 0.95, velocity: 0.88 },
      // Left-hand rootless jazz piano voicings
      { time: 0.0, notes: ['F3', 'A3', 'C4', 'E4'], timbre: 'piano', duration: 0.7, velocity: 0.64 },
      { time: 1.76, notes: ['F3', 'Ab3', 'B3', 'Eb4'], timbre: 'piano', duration: 0.65, velocity: 0.66 },
      { time: 3.52, notes: ['E3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 1.1, velocity: 0.7 },
      // Right-hand Bill Evans style lyrical acoustic piano solo
      { time: 0.16, notes: 'E5', timbre: 'piano', duration: 0.24, velocity: 0.82 },
      { time: 0.42, notes: 'D5', timbre: 'piano', duration: 0.2, velocity: 0.78 },
      { time: 0.64, notes: 'C5', timbre: 'piano', duration: 0.24, velocity: 0.84 },
      { time: 0.92, notes: 'A4', timbre: 'piano', duration: 0.34, velocity: 0.86 },
      { time: 1.3, notes: 'G4', timbre: 'piano', duration: 0.28, velocity: 0.8 },
      { time: 1.62, notes: 'Ab4', timbre: 'piano', duration: 0.22, velocity: 0.84 },
      { time: 1.9, notes: 'B4', timbre: 'piano', duration: 0.28, velocity: 0.88 },
      { time: 2.22, notes: 'D5', timbre: 'piano', duration: 0.26, velocity: 0.9 },
      { time: 2.5, notes: 'F5', timbre: 'piano', duration: 0.24, velocity: 0.86 },
      { time: 2.78, notes: 'E5', timbre: 'piano', duration: 0.26, velocity: 0.84 },
      { time: 3.08, notes: 'D5', timbre: 'piano', duration: 0.32, velocity: 0.82 },
      { time: 3.54, notes: 'B4', timbre: 'piano', duration: 0.95, velocity: 0.86 },
    ],
    totalMs: 4800,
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
      '现场气氛推向最高潮。乐手不再独自演完一整段，而是每人只吹四小节就把话筒甩给下一位。萨克斯抛出一个尖锐动机，小号立刻顺着尾音反击，颤音琴在缝隙里溅起金属火花。',
    earCue: '听点：注意每两秒一次的乐器切换，后一位乐手常常借用前一位的尾音继续发展。',
    musicians: [
      { role: '小号', instrument: 'Trumpet', timbre: 'trumpet', status: 'trade', statusLabel: '第 1 棒抛球', detail: '短促高亮的号角切分' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', timbre: 'tenor_sax', status: 'trade', statusLabel: '第 2 棒回击', detail: '厚实浑厚的反问乐句' },
      { role: '颤音琴', instrument: 'Vibraphone', timbre: 'vibraphone', status: 'trade', statusLabel: '第 3 棒点睛', detail: '清脆金属泛音收束火花' },
      { role: '立式贝斯', instrument: 'Upright Bass', timbre: 'acoustic_bass', status: 'walk', statusLabel: '高速引擎', detail: '咬死拍子不让接力脱轨' },
    ],
    instrumentsNeeded: ['trumpet', 'tenor_sax', 'vibraphone', 'acoustic_bass'],
    events: [
      // Brisk walking bass pulse
      { time: 0.0, notes: 'C2', timbre: 'acoustic_bass', duration: 0.36, velocity: 0.88 },
      { time: 0.38, notes: 'E2', timbre: 'acoustic_bass', duration: 0.36, velocity: 0.82 },
      { time: 0.76, notes: 'G2', timbre: 'acoustic_bass', duration: 0.36, velocity: 0.86 },
      { time: 1.14, notes: 'A2', timbre: 'acoustic_bass', duration: 0.36, velocity: 0.84 },
      { time: 1.52, notes: 'D2', timbre: 'acoustic_bass', duration: 0.36, velocity: 0.88 },
      { time: 1.9, notes: 'F2', timbre: 'acoustic_bass', duration: 0.36, velocity: 0.82 },
      { time: 2.28, notes: 'A2', timbre: 'acoustic_bass', duration: 0.36, velocity: 0.86 },
      { time: 2.66, notes: 'G2', timbre: 'acoustic_bass', duration: 0.36, velocity: 0.88 },
      { time: 3.04, notes: 'B2', timbre: 'acoustic_bass', duration: 0.36, velocity: 0.84 },
      { time: 3.42, notes: 'C2', timbre: 'acoustic_bass', duration: 0.85, velocity: 0.92 },
      // Call 1: Trumpet burst
      { time: 0.04, notes: 'G4', timbre: 'trumpet', duration: 0.2, velocity: 0.9 },
      { time: 0.28, notes: 'Bb4', timbre: 'trumpet', duration: 0.22, velocity: 0.92 },
      { time: 0.56, notes: 'C5', timbre: 'trumpet', duration: 0.2, velocity: 0.94 },
      { time: 0.82, notes: 'E5', timbre: 'trumpet', duration: 0.45, velocity: 0.95 },
      // Response 2: Tenor Sax answering down an octave
      { time: 1.52, notes: 'D4', timbre: 'tenor_sax', duration: 0.22, velocity: 0.88 },
      { time: 1.78, notes: 'F4', timbre: 'tenor_sax', duration: 0.22, velocity: 0.92 },
      { time: 2.04, notes: 'A4', timbre: 'tenor_sax', duration: 0.24, velocity: 0.94 },
      { time: 2.32, notes: 'G4', timbre: 'tenor_sax', duration: 0.46, velocity: 0.9 },
      // Spark 3: Vibraphone shimmer turnaround
      { time: 2.94, notes: ['F4', 'A4', 'B4', 'E5'], timbre: 'vibraphone', duration: 0.42, velocity: 0.84 },
      { time: 3.42, notes: ['E4', 'G4', 'B4', 'D5'], timbre: 'vibraphone', duration: 0.95, velocity: 0.88 },
    ],
    totalMs: 4600,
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
      '经历漫长远游后，小号与萨克斯交换眼神，重新吹回开头那段熟悉的主题。最后两小节故意放慢速度，全团在饱满的九和弦里轻轻悬停，台下响起掌声。',
    earCue: '听点：结尾和弦没有落在单调的纯大三和弦上，而是加上了九度与十三度泛音，余韵微醺。',
    musicians: [
      { role: '小号', instrument: 'Trumpet', timbre: 'trumpet', status: 'lead', statusLabel: '回归收束', detail: '再次吹响开场主旋律' },
      { role: '次中音萨克斯', instrument: 'Tenor Sax', timbre: 'tenor_sax', status: 'lead', statusLabel: '和声叠映', detail: '用温暖三度音烘托尾声' },
      { role: '钢琴', instrument: 'Steinway Piano', timbre: 'piano', status: 'comp', statusLabel: '终结九和弦', detail: '轻扫 Cmaj9 悬停余韵' },
      { role: '立式贝斯', instrument: 'Upright Bass', timbre: 'acoustic_bass', status: 'walk', statusLabel: '低音落定', detail: '拨响深沉低音 C2 收尾' },
    ],
    instrumentsNeeded: ['trumpet', 'tenor_sax', 'piano', 'acoustic_bass', 'vibraphone'],
    events: [
      { time: 0.0, notes: 'D2', timbre: 'acoustic_bass', duration: 0.55, velocity: 0.84 },
      { time: 0.62, notes: 'G2', timbre: 'acoustic_bass', duration: 0.55, velocity: 0.86 },
      { time: 1.28, notes: 'C2', timbre: 'acoustic_bass', duration: 1.8, velocity: 0.9 },
      { time: 0.0, notes: 'A4', timbre: 'trumpet', duration: 0.5, velocity: 0.84 },
      { time: 0.0, notes: 'F4', timbre: 'tenor_sax', duration: 0.5, velocity: 0.76 },
      { time: 0.62, notes: 'B4', timbre: 'trumpet', duration: 0.55, velocity: 0.86 },
      { time: 0.62, notes: 'G4', timbre: 'tenor_sax', duration: 0.55, velocity: 0.78 },
      { time: 1.28, notes: 'D5', timbre: 'trumpet', duration: 1.7, velocity: 0.88 },
      { time: 1.28, notes: 'E4', timbre: 'tenor_sax', duration: 1.7, velocity: 0.78 },
      { time: 0.02, notes: ['F3', 'A3', 'C4', 'E4'], timbre: 'piano', duration: 0.55, velocity: 0.7 },
      { time: 0.64, notes: ['F3', 'A3', 'B3', 'E4'], timbre: 'piano', duration: 0.58, velocity: 0.72 },
      { time: 1.3, notes: ['C3', 'E3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 1.8, velocity: 0.78 },
      { time: 1.48, notes: ['G4', 'B4', 'D5', 'E5'], timbre: 'vibraphone', duration: 1.6, velocity: 0.7 },
    ],
    totalMs: 3600,
  },
];

interface CoverVoice {
  id: string;
  label: string;
  sub: string;
  timbre: TimbreType;
  accent: string;
  events: Array<{ time: number; notes: string | string[]; duration: number; velocity: number }>;
}

const COVER_QUARTET: CoverVoice[] = [
  {
    id: 'cover-trumpet',
    label: '弱音小号',
    sub: 'Muted Trumpet',
    timbre: 'muted_trumpet',
    accent: '#D98A2B',
    events: [
      { time: 0.0, notes: 'A4', duration: 0.34, velocity: 0.84 },
      { time: 0.36, notes: 'C5', duration: 0.24, velocity: 0.88 },
      { time: 0.64, notes: 'D5', duration: 0.44, velocity: 0.9 },
      { time: 1.16, notes: 'B4', duration: 0.8, velocity: 0.84 },
    ],
  },
  {
    id: 'cover-sax',
    label: '次中音萨克斯',
    sub: 'Tenor Sax',
    timbre: 'tenor_sax',
    accent: '#C43E2F',
    events: [
      { time: 0.0, notes: 'E4', duration: 0.3, velocity: 0.82 },
      { time: 0.34, notes: 'G4', duration: 0.28, velocity: 0.86 },
      { time: 0.66, notes: 'Bb4', duration: 0.34, velocity: 0.9 },
      { time: 1.04, notes: 'A4', duration: 0.85, velocity: 0.84 },
    ],
  },
  {
    id: 'cover-piano',
    label: '施坦威爵士钢琴',
    sub: 'Steinway Comp',
    timbre: 'piano',
    accent: '#2B6CE6',
    events: [
      { time: 0.0, notes: ['D3', 'F3', 'A3', 'C4', 'E4'], duration: 0.68, velocity: 0.76 },
      { time: 0.74, notes: ['G3', 'B3', 'E4', 'F4', 'A4'], duration: 0.68, velocity: 0.78 },
      { time: 1.48, notes: ['C3', 'E3', 'G3', 'B3', 'D4'], duration: 1.15, velocity: 0.8 },
    ],
  },
  {
    id: 'cover-bass',
    label: '立式贝斯漫步',
    sub: 'Walking Bass',
    timbre: 'acoustic_bass',
    accent: '#1D7A8C',
    events: [
      { time: 0.0, notes: 'D2', duration: 0.42, velocity: 0.88 },
      { time: 0.44, notes: 'F2', duration: 0.42, velocity: 0.82 },
      { time: 0.88, notes: 'G2', duration: 0.42, velocity: 0.86 },
      { time: 1.32, notes: 'B2', duration: 0.42, velocity: 0.82 },
      { time: 1.76, notes: 'C2', duration: 0.8, velocity: 0.9 },
    ],
  },
];

export function JazzCoverSampler() {
  const audio = useStore(audioState);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const playVoice = async (voice: CoverVoice) => {
    setLoadingId(voice.id);
    await ensureAudioUnlocked();
    await preloadInstruments([voice.timbre], 12000);
    setLoadingId(null);

    const sourceId = `issue09-${voice.id}`;
    activateSource(
      sourceId,
      {
        label: `蓝音原声试听 · ${voice.label} (${voice.sub})`,
        emotion: 'ACOUSTIC JAZZ',
        color: voice.accent,
      },
      2600
    );

    voice.events.forEach((ev) => {
      playToneVoice(ev.notes, voice.timbre, ev.time, ev.duration * 1.18, ev.velocity);
    });
  };

  return (
    <div className="mt-7">
      <div className="flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#F2B449] mb-3">
        <Volume2 className="w-3.5 h-3.5" />
        <span>TAP ACOUSTIC COMBO · 纯原声爵士四重奏试音</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {COVER_QUARTET.map((v) => {
          const isActive = audio.isPlaying && audio.activeSourceId === `issue09-${v.id}`;
          const isLoading = loadingId === v.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => void playVoice(v)}
              className={`tactile-btn touch-manipulation text-left px-3.5 py-3 rounded-2xl backdrop-blur-md transition-all ${
                isActive
                  ? 'bg-[#F2B449] text-[#141416] shadow-lg'
                  : 'bg-white/8 hover:bg-white/15 text-[#F3EFE6]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: isActive ? '#141416' : v.accent }}
                />
                {isLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin opacity-80" />
                ) : (
                  <Play className="w-3.5 h-3.5 opacity-80" />
                )}
              </div>
              <div className="font-bold text-xs sm:text-sm leading-tight">{v.label}</div>
              <div className={`font-mono-tech text-[10px] mt-0.5 ${isActive ? 'text-[#141416]/75' : 'text-[#F3EFE6]/60'}`}>
                {v.sub}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function JazzSessionTimeline() {
  const audio = useStore(audioState);
  const [activePhaseId, setActivePhaseId] = useState<string>(SESSION_PHASES[0].id);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(-1);
  const timersRef = useRef<number[]>([]);

  const phase = SESSION_PHASES.find((p) => p.id === activePhaseId) ?? SESSION_PHASES[0];
  const sourceId = `issue09-session-${phase.id}`;
  const isPlayingPhase = audio.isPlaying && audio.activeSourceId === sourceId;

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    const unreg = registerStopHandler(sourceId, () => {
      clearTimers();
      setActiveStepIdx(-1);
    });
    return () => {
      unreg();
      clearTimers();
    };
  }, [sourceId]);

  const stopPlayback = () => {
    clearTimers();
    setActiveStepIdx(-1);
    markSourceStopped(sourceId);
  };

  const playPhase = async (target: SessionPhase) => {
    setActivePhaseId(target.id);
    const sid = `issue09-session-${target.id}`;
    if (audio.isPlaying && audio.activeSourceId === sid) {
      stopPlayback();
      return;
    }

    clearTimers();
    setLoadingKey(target.id);
    await ensureAudioUnlocked();
    await preloadInstruments(target.instrumentsNeeded, 12000);
    setLoadingKey(null);

    activateSource(
      sid,
      {
        label: `爵士现场解剖 · ${target.title} (${target.enTitle})`,
        emotion: target.timeRange,
        color: target.accent,
      },
      target.totalMs
    );

    target.events.forEach((ev) => {
      playToneVoice(ev.notes, ev.timbre, ev.time, ev.duration * 1.18, ev.velocity);
    });

    // Subtle visual progress pulses synchronized to phase beats
    for (let i = 0; i < 4; i++) {
      const tId = window.setTimeout(() => setActiveStepIdx(i), Math.round((target.totalMs / 4.4) * i));
      timersRef.current.push(tId);
    }
    const endId = window.setTimeout(() => setActiveStepIdx(-1), target.totalMs);
    timersRef.current.push(endId);
  };

  const playSingleRole = async (m: MusicianState) => {
    const roleKey = `role-${phase.id}-${m.timbre}`;
    setLoadingKey(roleKey);
    await ensureAudioUnlocked();
    await preloadInstruments([m.timbre], 12000);
    setLoadingKey(null);

    const sid = `issue09-${roleKey}`;
    activateSource(
      sid,
      {
        label: `单声部拆听 · ${m.role} (${m.instrument})`,
        emotion: m.statusLabel,
        color: phase.accent,
      },
      2400
    );

    const roleEvents = phase.events.filter((e) => e.timbre === m.timbre);
    if (roleEvents.length > 0) {
      const minT = Math.min(...roleEvents.map((e) => e.time));
      roleEvents.slice(0, 6).forEach((ev) => {
        playToneVoice(ev.notes, ev.timbre, Math.max(0, ev.time - minT), ev.duration * 1.18, ev.velocity);
      });
    } else {
      // Resting musician plays a brief soft check tone
      playToneVoice(m.timbre === 'tenor_sax' ? 'A3' : 'C4', m.timbre, 0, 0.75, 0.72);
    }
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
            点击任意段落，立刻聆听对应阶段的原声四重奏乐句，同时观察四位乐手如何在主奏、留白托举与退场之间无缝交棒。
          </p>
        </div>

        <button
          type="button"
          onClick={() => void playPhase(phase)}
          className="tactile-btn touch-manipulation shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-extrabold text-xs sm:text-sm shadow-lg"
          style={{
            backgroundColor: isPlayingPhase ? '#F3EFE6' : phase.accent,
            color: isPlayingPhase ? '#141416' : '#FFFFFF',
          }}
        >
          {loadingKey === phase.id ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>加载原声采样...</span>
            </>
          ) : isPlayingPhase ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              <span>停止当前段落</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>试听「{phase.title}」四重奏</span>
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
              onClick={() => void playPhase(p)}
              style={{ flexGrow: p.durationPct, flexBasis: 0 }}
              className={`tactile-btn text-left rounded-2xl p-3.5 transition-all relative overflow-hidden ${
                selected
                  ? 'bg-[#F3EFE6] text-[#141416] shadow-xl -translate-y-0.5'
                  : 'bg-white/8 hover:bg-white/14 text-[#F3EFE6]'
              }`}
            >
              <div
                className="h-1.5 w-10 rounded-full mb-2.5"
                style={{ backgroundColor: p.accent }}
              />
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
              onClick={() => void playPhase(p)}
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
        {/* Left Narrative Column */}
        <div
          className="lg:col-span-5 rounded-3xl p-5 sm:p-6 flex flex-col justify-between"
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
            <p className="text-sm leading-relaxed text-[#F3EFE6]/88 mb-4">{phase.summary}</p>
          </div>

          <div className="rounded-2xl bg-black/30 p-3.5 text-xs leading-relaxed text-[#F2B449]">
            {phase.earCue}
          </div>
        </div>

        {/* Right 4-Musician Role Matrix */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {phase.musicians.map((m, idx) => {
            const roleKey = `role-${phase.id}-${m.timbre}`;
            const isRoleLoading = loadingKey === roleKey;
            const pulse = isPlayingPhase && activeStepIdx === idx && m.status !== 'rest';
            return (
              <div
                key={`${phase.id}-${m.role}`}
                className={`rounded-2xl p-4 transition-all flex flex-col justify-between ${
                  m.status === 'rest'
                    ? 'bg-white/4 opacity-70'
                    : pulse
                      ? 'bg-white/16 ring-2 ring-[#F2B449]'
                      : 'bg-white/9'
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
                  <p className="text-xs leading-relaxed text-[#F3EFE6]/80">{m.detail}</p>
                </div>

                <button
                  type="button"
                  onClick={() => void playSingleRole(m)}
                  className="tactile-btn touch-manipulation mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-mono-tech font-bold text-[#F2B449] hover:text-white self-start"
                >
                  {isRoleLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  <span>单独听{m.role}声部</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
