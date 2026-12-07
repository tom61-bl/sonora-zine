import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { Play, Loader2, ExternalLink, Clock, CheckCircle2, Circle, Disc3 } from 'lucide-react';
import {
  audioState,
  ensureAudioUnlocked,
  preloadInstruments,
  playToneVoice,
  activateSource,
  type TimbreType,
} from '../../lib/audioEngine';

interface MasterVersion {
  id: string;
  artist: string;
  album: string;
  year: string;
  bpm: number;
  ensemble: string;
  accent: string;
  toneTag: string;
  intimacy: number; // 0-100
  harmonicColor: number; // 0-100
  tempoScore: number; // 0-100
  commentary: string;
  instruments: TimbreType[];
  motif: Array<{ time: number; notes: string | string[]; timbre: TimbreType; duration: number; velocity: number }>;
}

interface StandardSpec {
  id: 'autumn-leaves' | 'funny-valentine';
  title: string;
  cnTitle: string;
  composer: string;
  coreSkeleton: string;
  versions: MasterVersion[];
}

const STANDARDS: StandardSpec[] = [
  {
    id: 'autumn-leaves',
    title: 'Autumn Leaves',
    cnTitle: '枯叶',
    composer: 'Joseph Kosma · 1945',
    coreSkeleton: '同一组落叶般盘旋下行的四度循环和弦，落在四位大师手里却变成四部完全不同的电影。',
    versions: [
      {
        id: 'al-cannonball',
        artist: 'Cannonball Adderley & Miles Davis',
        album: "Somethin' Else",
        year: '1958',
        bpm: 112,
        ensemble: '五重奏 · 弱音小号 + 中音萨克斯',
        accent: '#2B6CE6',
        toneTag: '蓝音微醺经典',
        intimacy: 76,
        harmonicColor: 82,
        tempoScore: 54,
        commentary:
          '开场低音贝斯与钢琴先铺出深秋夜色，迈尔斯·戴维斯用弱音小号克制吐出主旋律，随后加农炮·阿德利的中音萨克斯如暖风拂过。',
        instruments: ['muted_trumpet', 'alto_sax', 'acoustic_bass', 'piano'],
        motif: [
          { time: 0.0, notes: 'G2', timbre: 'acoustic_bass', duration: 0.6, velocity: 0.84 },
          { time: 0.65, notes: 'C2', timbre: 'acoustic_bass', duration: 0.6, velocity: 0.82 },
          { time: 1.3, notes: 'F2', timbre: 'acoustic_bass', duration: 0.9, velocity: 0.86 },
          { time: 0.0, notes: ['Bb3', 'D4', 'F4'], timbre: 'piano', duration: 0.55, velocity: 0.68 },
          { time: 1.3, notes: ['A3', 'C4', 'E4'], timbre: 'piano', duration: 0.85, velocity: 0.7 },
          { time: 0.08, notes: 'G4', timbre: 'muted_trumpet', duration: 0.24, velocity: 0.82 },
          { time: 0.34, notes: 'A4', timbre: 'muted_trumpet', duration: 0.24, velocity: 0.84 },
          { time: 0.62, notes: 'Bb4', timbre: 'muted_trumpet', duration: 0.32, velocity: 0.86 },
          { time: 0.98, notes: 'Eb5', timbre: 'alto_sax', duration: 0.95, velocity: 0.84 },
        ],
      },
      {
        id: 'al-evans',
        artist: 'Bill Evans Trio',
        album: 'Portrait in Jazz',
        year: '1959',
        bpm: 158,
        ensemble: '钢琴三重奏 · 施坦威 + 旋律贝斯',
        accent: '#1D7A8C',
        toneTag: '三方平等对话',
        intimacy: 84,
        harmonicColor: 95,
        tempoScore: 76,
        commentary:
          '比尔·埃文斯彻底打破钢琴独霸、贝斯伴奏的旧习。贝斯手斯科特·拉法罗不再乖乖数拍，而是像第二把独奏乐器与钢琴互相抛接。',
        instruments: ['piano', 'acoustic_bass'],
        motif: [
          { time: 0.0, notes: 'C3', timbre: 'acoustic_bass', duration: 0.38, velocity: 0.84 },
          { time: 0.42, notes: 'Bb2', timbre: 'acoustic_bass', duration: 0.38, velocity: 0.8 },
          { time: 0.84, notes: 'A2', timbre: 'acoustic_bass', duration: 0.44, velocity: 0.84 },
          { time: 1.34, notes: 'D2', timbre: 'acoustic_bass', duration: 0.78, velocity: 0.86 },
          { time: 0.04, notes: ['E3', 'A3', 'B3', 'D4'], timbre: 'piano', duration: 0.45, velocity: 0.74 },
          { time: 0.56, notes: 'G4', timbre: 'piano', duration: 0.22, velocity: 0.84 },
          { time: 0.8, notes: 'A4', timbre: 'piano', duration: 0.22, velocity: 0.86 },
          { time: 1.04, notes: 'B4', timbre: 'piano', duration: 0.26, velocity: 0.88 },
          { time: 1.34, notes: ['F#3', 'A3', 'C4', 'E4'], timbre: 'piano', duration: 0.85, velocity: 0.78 },
        ],
      },
      {
        id: 'al-chet',
        artist: 'Chet Baker & Paul Desmond',
        album: 'Together / She Was Too Good to Me',
        year: '1974',
        bpm: 96,
        ensemble: '轻盈四重奏 · 抒情小号 + 颤音琴色',
        accent: '#D98A2B',
        toneTag: '晚秋玻璃诗意',
        intimacy: 94,
        harmonicColor: 74,
        tempoScore: 38,
        commentary:
          '查特·贝克几乎不炫耀高音，也不塞满音符。他把每个尾音吹得像秋天窗玻璃上的薄雾，慢到能听见空气震动。',
        instruments: ['trumpet', 'vibraphone', 'acoustic_bass'],
        motif: [
          { time: 0.0, notes: 'G2', timbre: 'acoustic_bass', duration: 0.72, velocity: 0.78 },
          { time: 0.78, notes: 'C2', timbre: 'acoustic_bass', duration: 0.95, velocity: 0.8 },
          { time: 0.1, notes: 'G4', timbre: 'trumpet', duration: 0.36, velocity: 0.76 },
          { time: 0.5, notes: 'A4', timbre: 'trumpet', duration: 0.34, velocity: 0.78 },
          { time: 0.88, notes: 'Bb4', timbre: 'trumpet', duration: 0.44, velocity: 0.8 },
          { time: 1.38, notes: 'Eb5', timbre: 'trumpet', duration: 0.95, velocity: 0.78 },
          { time: 0.86, notes: ['D4', 'F4', 'A4'], timbre: 'vibraphone', duration: 0.9, velocity: 0.68 },
        ],
      },
      {
        id: 'al-miles',
        artist: 'Miles Davis Quintet',
        album: 'Miles in Europe (Live)',
        year: '1964',
        bpm: 186,
        ensemble: '第二黄金五重奏 · 极速现场张力',
        accent: '#C43E2F',
        toneTag: '悬崖走钢丝',
        intimacy: 58,
        harmonicColor: 92,
        tempoScore: 92,
        commentary:
          '到了六十年代中期的欧洲现场，迈尔斯把这首伤感香颂推到近乎失控的疾速，和声随时游走在调性边缘，令人屏息。',
        instruments: ['trumpet', 'piano', 'acoustic_bass'],
        motif: [
          { time: 0.0, notes: 'G2', timbre: 'acoustic_bass', duration: 0.3, velocity: 0.9 },
          { time: 0.32, notes: 'Db2', timbre: 'acoustic_bass', duration: 0.3, velocity: 0.88 },
          { time: 0.64, notes: 'C2', timbre: 'acoustic_bass', duration: 0.3, velocity: 0.9 },
          { time: 0.96, notes: 'F2', timbre: 'acoustic_bass', duration: 0.65, velocity: 0.92 },
          { time: 0.04, notes: 'D5', timbre: 'trumpet', duration: 0.22, velocity: 0.92 },
          { time: 0.28, notes: 'F5', timbre: 'trumpet', duration: 0.24, velocity: 0.94 },
          { time: 0.56, notes: 'E5', timbre: 'trumpet', duration: 0.22, velocity: 0.9 },
          { time: 0.84, notes: 'Eb5', timbre: 'trumpet', duration: 0.72, velocity: 0.94 },
          { time: 0.32, notes: ['F3', 'Ab3', 'B3', 'Eb4'], timbre: 'piano', duration: 0.35, velocity: 0.82 },
          { time: 0.96, notes: ['E3', 'A3', 'C4', 'F4'], timbre: 'piano', duration: 0.72, velocity: 0.84 },
        ],
      },
    ],
  },
  {
    id: 'funny-valentine',
    title: 'My Funny Valentine',
    cnTitle: '我滑稽的情人',
    composer: 'Richard Rodgers & Lorenz Hart · 1937',
    coreSkeleton: 'c 小调里步步下坠的半音低音线，承载着爵士史上最脆弱、最深情的独白。',
    versions: [
      {
        id: 'mfv-chet',
        artist: 'Chet Baker',
        album: 'Chet Baker Sings',
        year: '1954',
        bpm: 64,
        ensemble: '无钢琴四重奏 · 贴耳清冷呼吸',
        accent: '#D98A2B',
        toneTag: '赤裸脆弱告白',
        intimacy: 98,
        harmonicColor: 70,
        tempoScore: 22,
        commentary:
          '整首曲子抽掉钢琴，只剩贝斯低声托住查特·贝克近乎耳语的嗓音与小号。没有修饰，也没有防备，每一丝气声都直击心口。',
        instruments: ['muted_trumpet', 'acoustic_bass'],
        motif: [
          { time: 0.0, notes: 'C2', timbre: 'acoustic_bass', duration: 0.75, velocity: 0.8 },
          { time: 0.82, notes: 'B1', timbre: 'acoustic_bass', duration: 0.75, velocity: 0.78 },
          { time: 1.64, notes: 'Bb1', timbre: 'acoustic_bass', duration: 0.95, velocity: 0.8 },
          { time: 0.06, notes: 'C4', timbre: 'muted_trumpet', duration: 0.34, velocity: 0.76 },
          { time: 0.44, notes: 'D4', timbre: 'muted_trumpet', duration: 0.34, velocity: 0.78 },
          { time: 0.82, notes: 'Eb4', timbre: 'muted_trumpet', duration: 0.72, velocity: 0.82 },
          { time: 1.64, notes: 'D4', timbre: 'muted_trumpet', duration: 0.95, velocity: 0.78 },
        ],
      },
      {
        id: 'mfv-miles',
        artist: 'Miles Davis',
        album: "Cookin' / My Funny Valentine (1964 Live)",
        year: '1956 / 1964',
        bpm: 72,
        ensemble: '哈蒙弱音器小号 + 深夜钢琴和弦',
        accent: '#2B6CE6',
        toneTag: '午夜孤独金属',
        intimacy: 92,
        harmonicColor: 88,
        tempoScore: 30,
        commentary:
          '迈尔斯把哈蒙弱音器凑近麦克风，吹出带着冷冽金属颗粒的长音。他懂得在最动人处突然停顿两拍，把沉默变成音乐的一部分。',
        instruments: ['muted_trumpet', 'piano', 'acoustic_bass'],
        motif: [
          { time: 0.0, notes: 'C2', timbre: 'acoustic_bass', duration: 0.8, velocity: 0.82 },
          { time: 0.88, notes: 'B1', timbre: 'acoustic_bass', duration: 0.8, velocity: 0.8 },
          { time: 1.74, notes: 'Ab1', timbre: 'acoustic_bass', duration: 0.95, velocity: 0.84 },
          { time: 0.04, notes: ['Eb3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 0.72, velocity: 0.7 },
          { time: 0.9, notes: ['Eb3', 'G3', 'Bb3', 'D4'], timbre: 'piano', duration: 0.78, velocity: 0.7 },
          { time: 0.22, notes: 'G4', timbre: 'muted_trumpet', duration: 0.56, velocity: 0.84 },
          { time: 0.94, notes: 'F#4', timbre: 'muted_trumpet', duration: 0.65, velocity: 0.82 },
          { time: 1.74, notes: 'G4', timbre: 'muted_trumpet', duration: 0.95, velocity: 0.84 },
        ],
      },
      {
        id: 'mfv-evans',
        artist: 'Bill Evans & Jim Hall',
        album: 'Undercurrent',
        year: '1962',
        bpm: 124,
        ensemble: '钢琴二重奏 · 印象派水彩和声',
        accent: '#1D7A8C',
        toneTag: '德彪西式水色',
        intimacy: 86,
        harmonicColor: 96,
        tempoScore: 58,
        commentary:
          '比尔·埃文斯把这首伤心情歌加速成流动的室内乐对位，用丰富的延伸和弦折射出宛如深水光影的印象派质地。',
        instruments: ['piano', 'vibraphone'],
        motif: [
          { time: 0.0, notes: ['C3', 'Eb3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 0.68, velocity: 0.74 },
          { time: 0.74, notes: ['B2', 'D3', 'F#3', 'A3', 'Eb4'], timbre: 'piano', duration: 0.68, velocity: 0.74 },
          { time: 1.48, notes: ['Bb2', 'D3', 'F3', 'A3', 'C4'], timbre: 'piano', duration: 0.95, velocity: 0.78 },
          { time: 0.16, notes: 'G4', timbre: 'vibraphone', duration: 0.42, velocity: 0.78 },
          { time: 0.64, notes: 'F#4', timbre: 'vibraphone', duration: 0.42, velocity: 0.76 },
          { time: 1.12, notes: 'F4', timbre: 'vibraphone', duration: 0.42, velocity: 0.78 },
          { time: 1.56, notes: 'E4', timbre: 'vibraphone', duration: 0.85, velocity: 0.8 },
        ],
      },
      {
        id: 'mfv-cannonball',
        artist: 'Cannonball Adderley & Bill Evans',
        album: 'Know What I Mean? 风格映照',
        year: '1961',
        bpm: 84,
        ensemble: '中音萨克斯 + 原声钢琴四重奏',
        accent: '#9B3D6B',
        toneTag: '丝绒暖调咏叹',
        intimacy: 88,
        harmonicColor: 84,
        tempoScore: 42,
        commentary:
          '换成中音萨克斯来诉说，原本清冷的夜色立刻裹上一层丝绒温度，强弱起伏带着歌唱家般的胸腔共鸣。',
        instruments: ['alto_sax', 'piano', 'acoustic_bass'],
        motif: [
          { time: 0.0, notes: 'C2', timbre: 'acoustic_bass', duration: 0.68, velocity: 0.84 },
          { time: 0.72, notes: 'B1', timbre: 'acoustic_bass', duration: 0.68, velocity: 0.82 },
          { time: 1.44, notes: 'Bb1', timbre: 'acoustic_bass', duration: 0.88, velocity: 0.84 },
          { time: 0.02, notes: ['Eb3', 'G3', 'B3', 'D4'], timbre: 'piano', duration: 0.62, velocity: 0.72 },
          { time: 1.44, notes: ['D3', 'F3', 'A3', 'C4'], timbre: 'piano', duration: 0.82, velocity: 0.74 },
          { time: 0.12, notes: 'Eb4', timbre: 'alto_sax', duration: 0.48, velocity: 0.86 },
          { time: 0.66, notes: 'F4', timbre: 'alto_sax', duration: 0.42, velocity: 0.88 },
          { time: 1.12, notes: 'G4', timbre: 'alto_sax', duration: 0.48, velocity: 0.9 },
          { time: 1.62, notes: 'D4', timbre: 'alto_sax', duration: 0.82, velocity: 0.84 },
        ],
      },
    ],
  },
];

interface CanonicalRecord {
  id: string;
  artist: string;
  album: string;
  track: string;
  year: string;
  tag: string;
  accent: string;
  timestamp: string;
  whyListen: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

const CANONICAL_ARCHIVE: CanonicalRecord[] = [
  {
    id: 'rec-kind-of-blue',
    artist: 'Miles Davis',
    album: 'Kind of Blue',
    track: 'So What / Blue in Green',
    year: '1959',
    tag: '入门圣经',
    accent: '#2B6CE6',
    timestamp: '0:00 钢琴贝斯开场 · 0:34 经典两音应答 · 1:35 迈尔斯独奏',
    whyListen: '爵士史上最畅销也最耐听的调式神作。全专几乎一遍过实录，零雕琢痕迹，深夜打开瞬间静心。',
    bilibiliQuery: 'Miles Davis Kind of Blue So What 原版',
    youtubeQuery: 'Miles Davis So What Official Audio',
  },
  {
    id: 'rec-village-vanguard',
    artist: 'Bill Evans Trio',
    album: 'Sunday at the Village Vanguard',
    track: 'Waltz for Debby',
    year: '1961',
    tag: '钢琴三重奏巅峰',
    accent: '#1D7A8C',
    timestamp: '0:00 三拍子华尔兹主题 · 1:48 拉法罗贝斯独奏 · 现场杯碟轻响',
    whyListen: '纽约前卫村俱乐部的珍贵实况。录音里甚至能听见台下酒杯轻碰与地铁轰鸣，三位乐手完成心灵感应般的互动。',
    bilibiliQuery: 'Bill Evans Trio Waltz for Debby Sunday at the Village Vanguard',
    youtubeQuery: 'Bill Evans Trio Waltz for Debby Village Vanguard',
  },
  {
    id: 'rec-moanin',
    artist: 'Art Blakey & The Jazz Messengers',
    album: "Moanin'",
    track: "Moanin'",
    year: '1958',
    tag: '蓝音硬波普标杆',
    accent: '#D98A2B',
    timestamp: '0:00 博比·蒂蒙斯福音钢琴呼唤 · 0:18 铜管齐声应答 · 1:20 李·摩根小号飙升',
    whyListen: '蓝音唱片最具代表性的灵魂摇摆。一问一答的布鲁斯钢琴主题极其抓耳，三秒就能让你跟着点头。',
    bilibiliQuery: "Art Blakey Moanin' Blue Note",
    youtubeQuery: "Art Blakey and the Jazz Messengers Moanin'",
  },
  {
    id: 'rec-autumn-leaves',
    artist: 'Cannonball Adderley (feat. Miles Davis)',
    album: "Somethin' Else",
    track: 'Autumn Leaves',
    year: '1958',
    tag: '标准曲教科书',
    accent: '#2563EB',
    timestamp: '0:00 暗夜序奏 · 0:46 迈尔斯弱音小号入场 · 4:32 加农炮萨克斯接棒',
    whyListen: '听懂同一首标准曲如何被雕琢成电影配乐般的神品，开场长达 45 秒的神秘铺垫堪称爵士编曲奇迹。',
    bilibiliQuery: 'Cannonball Adderley Miles Davis Autumn Leaves',
    youtubeQuery: "Cannonball Adderley Autumn Leaves Somethin' Else",
  },
  {
    id: 'rec-love-supreme',
    artist: 'John Coltrane',
    album: 'A Love Supreme',
    track: 'Part I: Acknowledgement',
    year: '1965',
    tag: '精神风暴',
    accent: '#9B3D6B',
    timestamp: '0:00 锣声与序幕 · 0:45 贝斯四音咒语 · 6:08 科尔特兰人声吟唱',
    whyListen: '把萨克斯吹成祈祷与赞美诗的巅峰之作。听四个简单音符如何在十二个调性里轮番升华，能量直穿脊背。',
    bilibiliQuery: 'John Coltrane A Love Supreme Part 1 Acknowledgement',
    youtubeQuery: 'John Coltrane A Love Supreme Acknowledgement',
  },
  {
    id: 'rec-funny-valentine',
    artist: 'Chet Baker',
    album: 'Chet Baker Sings',
    track: 'My Funny Valentine',
    year: '1954',
    tag: '人声与微醺夜色',
    accent: '#C43E2F',
    timestamp: '0:00 纯净人声直入 · 1:18 极简小号间奏',
    whyListen: '西海岸酷爵士最脆弱动人的剪影。没有宏大配器，只有少年般澄澈而略带忧郁的声线，两分二十秒就足够让人沦陷。',
    bilibiliQuery: 'Chet Baker My Funny Valentine 1954',
    youtubeQuery: 'Chet Baker My Funny Valentine',
  },
  {
    id: 'rec-getz-gilberto',
    artist: 'Stan Getz & João Gilberto',
    album: 'Getz/Gilberto',
    track: 'The Girl from Ipanema',
    year: '1964',
    tag: '波萨诺瓦海风',
    accent: '#0E9F6E',
    timestamp: '0:00 尼龙吉他切分 · 1:06 阿斯特鲁德英文吟唱 · 2:10 盖茨丝滑次中音萨克斯',
    whyListen: '巴西桑巴节拍遇上美国酷爵士萨克斯的世纪邂逅，阳光、海风与慵懒切分音融为一体，零门槛爱上爵士。',
    bilibiliQuery: 'Stan Getz Joao Gilberto The Girl from Ipanema',
    youtubeQuery: 'Stan Getz Joao Gilberto The Girl from Ipanema',
  },
];

const STORAGE_KEY = 'sonora-issue09-checked-records';

export default function StandardVersionDeck() {
  const audio = useStore(audioState);
  const [standardId, setStandardId] = useState<'autumn-leaves' | 'funny-valentine'>('autumn-leaves');
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCheckedIds(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleChecked = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const activeStandard = STANDARDS.find((s) => s.id === standardId) ?? STANDARDS[0];

  const playVersion = async (v: MasterVersion) => {
    setLoadingId(v.id);
    await ensureAudioUnlocked();
    await preloadInstruments(v.instruments, 12000);
    setLoadingId(null);

    activateSource(
      `issue09-std-${v.id}`,
      {
        label: `大师版本对照 · ${v.artist} (${activeStandard.title})`,
        emotion: v.toneTag,
        color: v.accent,
      },
      2600
    );

    v.motif.forEach((ev) => {
      playToneVoice(ev.notes, ev.timbre, ev.time, ev.duration * 1.18, ev.velocity);
    });
  };

  const progressPct = Math.round((checkedIds.length / CANONICAL_ARCHIVE.length) * 100);

  return (
    <div className="space-y-10">
      {/* Part 1: Multi-Master Standard Comparison Deck */}
      <div className="rounded-[2rem] bg-black/35 backdrop-blur-md p-5 sm:p-8 text-[#F3EFE6] shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F2B449] mb-2">
              <Disc3 className="w-3.5 h-3.5" />
              <span>INTERACTIVE LAB 03 · STANDARD VERSION DECK</span>
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl leading-tight">
              同一首标准曲的四位大师版本对照台
            </h3>
            <p className="text-xs sm:text-sm text-[#F3EFE6]/72 mt-1.5 max-w-2xl">
              {activeStandard.coreSkeleton}
            </p>
          </div>

          <div className="inline-flex p-1 rounded-full bg-white/10 self-start sm:self-auto">
            {STANDARDS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStandardId(s.id)}
                className={`tactile-btn touch-manipulation px-4 py-2 rounded-full text-xs font-extrabold transition-all ${
                  standardId === s.id
                    ? 'bg-[#F2B449] text-[#141416]'
                    : 'text-[#F3EFE6]/75 hover:text-white'
                }`}
              >
                {s.title} · {s.cnTitle}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeStandard.versions.map((v) => {
            const isPlaying = audio.isPlaying && audio.activeSourceId === `issue09-std-${v.id}`;
            const isLoading = loadingId === v.id;
            return (
              <div
                key={v.id}
                className={`rounded-3xl p-5 flex flex-col justify-between transition-all ${
                  isPlaying ? 'bg-white/15 ring-2 ring-[#F2B449]' : 'bg-white/7 hover:bg-white/10'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white"
                          style={{ backgroundColor: v.accent }}
                        >
                          {v.toneTag}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#F3EFE6]/60">
                          {v.year} · {v.bpm} BPM
                        </span>
                      </div>
                      <h4 className="font-editorial font-black text-xl leading-snug text-[#F3EFE6]">
                        {v.artist}
                      </h4>
                      <div className="font-mono-tech text-[11px] text-[#F2B449]/90 mt-0.5">
                        {v.album}
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] font-mono-tech text-[#F3EFE6]/65 mb-3">
                    {v.ensemble}
                  </div>

                  {/* Three-Metric Aesthetic Bars */}
                  <div className="grid grid-cols-3 gap-2.5 mb-3.5 bg-black/25 rounded-2xl p-3">
                    <div>
                      <div className="font-mono-tech text-[10px] text-[#F3EFE6]/55 mb-1">速度张力</div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full rounded-full bg-[#C43E2F]" style={{ width: `${v.tempoScore}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="font-mono-tech text-[10px] text-[#F3EFE6]/55 mb-1">私密温度</div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full rounded-full bg-[#F2B449]" style={{ width: `${v.intimacy}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="font-mono-tech text-[10px] text-[#F3EFE6]/55 mb-1">和声色彩</div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full rounded-full bg-[#2B6CE6]" style={{ width: `${v.harmonicColor}%` }} />
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#F3EFE6]/82 mb-4">
                    {v.commentary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void playVersion(v)}
                  className="tactile-btn touch-manipulation w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-extrabold text-xs sm:text-sm text-white"
                  style={{ backgroundColor: v.accent }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>加载原声采样...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>听此版本音色与和声走向</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Part 2: Canonical Real-Recording Listening Archive + LocalStorage Check-in */}
      <div id="archive" className="scroll-mt-24 rounded-[2rem] bg-[#F3EFE6] text-[#141416] p-5 sm:p-8 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.22em] text-[#13346E] mb-1.5">
              CANONICAL VINYL ARCHIVE · 七张传世原声唱片打卡单
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl leading-tight">
              把耳朵交给真实录音室与深夜现场
            </h3>
            <p className="text-xs sm:text-sm text-[#141416]/72 mt-1.5 max-w-2xl">
              网页里的原声采样帮你听懂结构，真正的爵士灵魂永远活在历史唱片里。按下面标好的精确时间戳去听原版实录，听完一张就打勾收藏进你的本地黑胶档案。
            </p>
          </div>

          <div className="shrink-0 rounded-2xl bg-[#141416] text-[#F3EFE6] px-4 py-3 min-w-[170px]">
            <div className="flex items-center justify-between font-mono-tech text-[11px] mb-1.5">
              <span className="text-[#F2B449]">已打卡唱片</span>
              <span className="font-bold">{checkedIds.length} / {CANONICAL_ARCHIVE.length}</span>
            </div>
            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#F2B449] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CANONICAL_ARCHIVE.map((rec) => {
            const isChecked = checkedIds.includes(rec.id);
            const biliUrl = `https://search.bilibili.com/all?keyword=${encodeURIComponent(rec.bilibiliQuery)}`;
            const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(rec.youtubeQuery)}`;

            return (
              <div
                key={rec.id}
                className={`rounded-3xl p-5 flex flex-col justify-between transition-all ${
                  isChecked ? 'bg-[#0E1F40] text-[#F3EFE6]' : 'bg-white text-[#141416] shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white"
                          style={{ backgroundColor: rec.accent }}
                        >
                          {rec.tag}
                        </span>
                        <span className={`font-mono-tech text-[11px] ${isChecked ? 'text-[#F3EFE6]/65' : 'text-[#141416]/55'}`}>
                          {rec.year}
                        </span>
                      </div>
                      <h4 className="font-editorial font-black text-xl leading-snug">{rec.album}</h4>
                      <div className={`text-xs font-bold mt-0.5 ${isChecked ? 'text-[#F2B449]' : 'text-[#13346E]'}`}>
                        {rec.artist} · {rec.track}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleChecked(rec.id)}
                      aria-label={isChecked ? `取消打卡 ${rec.album}` : `打卡 ${rec.album}`}
                      className={`tactile-btn touch-manipulation shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold ${
                        isChecked
                          ? 'bg-[#F2B449] text-[#141416]'
                          : 'bg-[#141416]/8 text-[#141416] hover:bg-[#141416]/15'
                      }`}
                    >
                      {isChecked ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>已听</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5" />
                          <span>打卡</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div
                    className={`inline-flex items-start gap-1.5 px-3 py-1.5 rounded-xl font-mono-tech text-[11px] mb-3 ${
                      isChecked ? 'bg-white/10 text-[#F2B449]' : 'bg-[#0E1F40]/7 text-[#0E1F40]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{rec.timestamp}</span>
                  </div>

                  <p className={`text-xs sm:text-[13px] leading-relaxed mb-4 ${isChecked ? 'text-[#F3EFE6]/85' : 'text-[#141416]/80'}`}>
                    {rec.whyListen}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-current/10">
                  <a
                    href={biliUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`tactile-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold ${
                      isChecked
                        ? 'bg-[#F2B449] text-[#141416]'
                        : 'bg-[#141416] text-[#F3EFE6] hover:bg-[#0E1F40]'
                    }`}
                  >
                    <span>B站直听原版</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={ytUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`tactile-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold ${
                      isChecked
                        ? 'bg-white/15 text-[#F3EFE6] hover:bg-white/25'
                        : 'bg-[#141416]/10 text-[#141416] hover:bg-[#141416]/20'
                    }`}
                  >
                    <span>YouTube 原版</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
