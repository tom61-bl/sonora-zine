import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, ExternalLink, Headphones, Volume2, Loader2, Compass } from 'lucide-react';
import {
  ensureAudioUnlocked,
  preloadInstruments,
  playToneVoice,
  activateSource,
  type TimbreType,
} from '../../lib/audioEngine';

interface RecordingItem {
  id: string;
  genreTag: string;
  moodKey: string;
  moodLabel: string;
  moodHint: string;
  composer: string;
  work: string;
  performer: string;
  timestamp: string;
  listenGuide: string;
  bilibiliUrl: string;
  youtubeUrl: string;
  accent: string;
  previewTimbres: TimbreType[];
  previewChord: { timbre: TimbreType; notes: string[]; delay: number; duration: number; velocity: number }[];
}

const ARCHIVE_RECORDS: RecordingItem[] = [
  {
    id: 'bach-cello-1',
    genreTag: '独奏 · SOLO',
    moodKey: 'midnight',
    moodLabel: '深夜独处',
    moodHint: '只需要一个人和一束台灯',
    composer: '巴赫 J.S. Bach',
    work: 'G 大调第一无伴奏大提琴组曲 BWV 1007 · 前奏曲',
    performer: '帕布罗·卡萨尔斯 / 罗斯特罗波维奇',
    timestamp: '00:00 — 02:30',
    listenGuide: '听单把大提琴怎样靠连绵琶音在空气里同时撑起低音、和声与歌唱三层空间。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E5%B7%B4%E8%B5%AB+%E6%97%A0%E4%BC%B4%E5%A5%8F%E5%A4%A7%E6%8F%90%E7%90%B4+BWV1007+%E5%8D%A1%E8%90%A8%E5%B0%94%E6%96%AF',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Bach+Cello+Suite+No+1+BWV+1007+Rostropovich+Casals',
    accent: '#9BB7D4',
    previewTimbres: ['cello'],
    previewChord: [
      { timbre: 'cello', notes: ['G2'], delay: 0.02, duration: 0.9, velocity: 0.84 },
      { timbre: 'cello', notes: ['D3'], delay: 0.3, duration: 0.85, velocity: 0.78 },
      { timbre: 'cello', notes: ['B3'], delay: 0.58, duration: 1.1, velocity: 0.88 },
    ],
  },
  {
    id: 'schubert-trio-2',
    genreTag: '钢琴三重奏 · TRIO',
    moodKey: 'rainy-study',
    moodLabel: '雨夜漫步',
    moodHint: '克制忧郁里的温暖步履',
    composer: '舒伯特 F. Schubert',
    work: '降 E 大调第二钢琴三重奏 D.929 · 第二乐章行板',
    performer: '美艺三重奏 Beaux Arts Trio',
    timestamp: '00:00 — 02:45',
    listenGuide: '留意钢琴像钟摆般稳定的 c 小调步伐，以及大提琴率先唱出哀婉主题后小提琴的温柔接力。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E8%88%92%E4%BC%AF%E7%89%B9+%E7%AC%AC%E4%BA%8C%E9%92%A2%E7%90%B4%E4%B8%89%E9%87%8D%E5%A5%8F+D929+%E7%BE%8E%E8%89%BA%E4%B8%89%E9%87%8D%E5%A5%8F',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Schubert+Piano+Trio+No+2+D929+Andante+Beaux+Arts+Trio',
    accent: '#D9A75A',
    previewTimbres: ['piano', 'cello', 'violin'],
    previewChord: [
      { timbre: 'piano', notes: ['C3', 'Eb3', 'G3'], delay: 0.02, duration: 1.2, velocity: 0.76 },
      { timbre: 'cello', notes: ['G3'], delay: 0.24, duration: 1.35, velocity: 0.86 },
      { timbre: 'violin', notes: ['Eb5'], delay: 0.82, duration: 1.2, velocity: 0.84 },
    ],
  },
  {
    id: 'beethoven-op131',
    genreTag: '弦乐四重奏 · QUARTET',
    moodKey: 'deep-thought',
    moodLabel: '书房思辨',
    moodHint: '听四位智者用音符辩论',
    composer: '海顿 / 贝多芬',
    work: '海顿《云雀》Op.64 No.5 & 贝多芬《升 c 小调四重奏》Op.131',
    performer: '哈根四重奏 / 阿班·贝尔格四重奏',
    timestamp: '海顿 00:18 · 贝多芬 00:00 — 03:20',
    listenGuide: '海顿让第一小提琴在均匀拨动里拔地而起，贝多芬则用七乐章不间断的缓慢赋格直抵哲学深处。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E8%B4%9D%E5%A4%9A%E8%8A%AC+%E5%BC%A6%E4%B9%90%E5%9B%9B%E9%87%8D%E5%A5%8F+Op131+%E9%98%BF%E7%8F%AD%E8%B4%9D%E5%B0%94%E6%A0%BC',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Beethoven+String+Quartet+Op+131+Alban+Berg+Quartett',
    accent: '#C98A63',
    previewTimbres: ['cello', 'viola', 'violin'],
    previewChord: [
      { timbre: 'cello', notes: ['C#3'], delay: 0.02, duration: 1.6, velocity: 0.8 },
      { timbre: 'viola', notes: ['G#3'], delay: 0.35, duration: 1.4, velocity: 0.78 },
      { timbre: 'violin', notes: ['E4', 'C#5'], delay: 0.72, duration: 1.3, velocity: 0.85 },
    ],
  },
  {
    id: 'mendelssohn-vc',
    genreTag: '协奏曲 · CONCERTO',
    moodKey: 'breakthrough',
    moodLabel: '逆风破局',
    moodHint: '需要一点孤胆英雄的冲劲',
    composer: '门德尔松 F. Mendelssohn',
    work: 'e 小调小提琴协奏曲 Op.64 · 第一乐章',
    performer: '亚沙·海菲茨 / 希拉里·哈恩',
    timestamp: '00:03 开篇直入 · 06:30 华彩乐段',
    listenGuide: '全曲取消冗长乐团前奏，第三秒独奏小提琴便冲破弦乐震音，中段华彩乐段将孤勇与炫技推到极致。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E9%97%A8%E5%BE%B7%E5%B0%94%E6%9D%BE+e%E5%B0%8F%E8%B0%83%E5%B0%8F%E6%8F%90%E7%90%B4%E5%8D%8F%E5%A5%8F%E6%9B%B2+%E5%B8%8C%E6%8B%89%E9%87%8C%E5%93%88%E6%81%A9',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Mendelssohn+Violin+Concerto+Op+64+Hilary+Hahn+Heifetz',
    accent: '#C45B49',
    previewTimbres: ['strings', 'violin'],
    previewChord: [
      { timbre: 'strings', notes: ['E3', 'G3', 'B3'], delay: 0.02, duration: 1.3, velocity: 0.78 },
      { timbre: 'violin', notes: ['B4'], delay: 0.32, duration: 0.6, velocity: 0.88 },
      { timbre: 'violin', notes: ['E5'], delay: 0.72, duration: 1.15, velocity: 0.92 },
    ],
  },
  {
    id: 'dvorak-sym9',
    genreTag: '交响曲 · SYMPHONY',
    moodKey: 'epic',
    moodLabel: '震撼史诗',
    moodHint: '想被百人声浪迎面包裹',
    composer: '德沃夏克 A. Dvořák',
    work: 'e 小调第九交响曲《自新大陆》Op.95 · 第二与第四乐章',
    performer: '卡拉扬指挥维也纳爱乐 / 伊万·费舍尔',
    timestamp: '第二乐章 00:45 英国管 · 第四乐章 00:10 铜管劈开',
    listenGuide: '先听双簧管家族低音成员英国管唱出思乡长歌，再切到终曲乐章感受全团铜管与弦乐合筑的滔天巨浪。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E5%BE%B7%E6%B2%83%E5%A4%8F%E5%85%8B+%E8%87%AA%E6%96%B0%E5%A4%A7%E9%99%86+%E5%8D%A1%E6%8B%89%E6%89%AC+%E7%BB%B4%E4%B9%9F%E7%BA%B3%E7%88%B1%E4%B9%90',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Dvorak+Symphony+No+9+New+World+Karajan+Vienna+Philharmonic',
    accent: '#A8323B',
    previewTimbres: ['strings', 'french_horn', 'timpani'],
    previewChord: [
      { timbre: 'timpani', notes: ['E2'], delay: 0.02, duration: 1.0, velocity: 0.9 },
      { timbre: 'strings', notes: ['E3', 'B3', 'E4'], delay: 0.06, duration: 1.8, velocity: 0.84 },
      { timbre: 'french_horn', notes: ['B3', 'E4', 'G4'], delay: 0.25, duration: 1.6, velocity: 0.88 },
    ],
  },
  {
    id: 'mozart-figaro',
    genreTag: '歌剧 · OPERA',
    moodKey: 'drama',
    moodLabel: '沉浸看剧',
    moodHint: '人声与戏剧张力同时爆发',
    composer: '莫扎特 W.A. Mozart',
    work: '歌剧《费加罗的婚礼》K.492 · 第二幕终曲重唱',
    performer: '卡尔·伯姆 / 勒内·雅各布斯指挥',
    timestamp: '第二幕终曲 00:00 — 20:00 逐人叠加奇观',
    listenGuide: '从伯爵夫妇两人猜忌起手，角色每隔数分钟逐一破门而入，最终七个声部各唱各的心思却织成严丝合缝的喜剧大厦。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E8%8E%AB%E6%89%8E%E7%89%B9+%E8%B4%B9%E5%8A%A0%E7%BD%97%E7%9A%84%E5%A9%9A%E7%A4%BC+%E7%AC%AC%E4%BA%8C%E5%B9%95%E7%BB%88%E6%9B%B2+%E4%BC%AF%E5%A7%86',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Mozart+Le+nozze+di+Figaro+Act+2+Finale+Karl+Bohm',
    accent: '#7D4E7A',
    previewTimbres: ['flute', 'oboe', 'strings'],
    previewChord: [
      { timbre: 'strings', notes: ['Eb3', 'Bb3', 'G4'], delay: 0.02, duration: 1.3, velocity: 0.8 },
      { timbre: 'oboe', notes: ['G4'], delay: 0.26, duration: 1.0, velocity: 0.82 },
      { timbre: 'flute', notes: ['Eb5'], delay: 0.56, duration: 1.1, velocity: 0.84 },
    ],
  },
];

const STORAGE_KEY = 'sonora-issue05-archive-v1';

export default function GenreDecisionArchive() {
  const [selectedMood, setSelectedMood] = useState<string>('midnight');
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);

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

  const playPreview = async (rec: RecordingItem) => {
    setLoadingId(rec.id);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) {
      setLoadingId(null);
      return;
    }
    await preloadInstruments(rec.previewTimbres, 8000);
    setLoadingId(null);

    activateSource(
      `archive-${rec.id}`,
      {
        label: `${rec.genreTag} 音色坐标 · ${rec.work}`,
        emotion: rec.moodLabel,
        color: rec.accent,
      },
      2200
    );

    rec.previewChord.forEach((step) => {
      playToneVoice(step.notes, step.timbre, step.delay, step.duration, step.velocity);
    });
  };

  const matched =
    ARCHIVE_RECORDS.find((r) => r.moodKey === selectedMood) ?? ARCHIVE_RECORDS[0];

  return (
    <div className="space-y-8">
      {/* Part A: Listening-Mood Decision Matrix */}
      <div className="rounded-[2.2rem] bg-black/32 backdrop-blur-md text-[#F4EFE6] p-5 sm:p-8 shadow-[0_24px_65px_rgba(0,0,0,0.4)]">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <span className="font-mono-tech text-[11px] font-bold tracking-[0.18em] uppercase text-[#D9A75A] inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              INTERACTIVE CHART 03 · LISTENING DECISION MATRIX
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-1">
              此刻想听什么体裁？按听觉场景一键匹配
            </h3>
          </div>
          <span className="font-mono-tech text-xs text-[#F4EFE6]/65">
            已打卡 {checkedIds.length} / {ARCHIVE_RECORDS.length} 座声场坐标
          </span>
        </div>

        {/* 6 Mood Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
          {ARCHIVE_RECORDS.map((item) => {
            const active = item.moodKey === selectedMood;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedMood(item.moodKey);
                  void playPreview(item);
                }}
                className={`tactile-btn touch-manipulation rounded-2xl p-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F4EFE6] text-[#171717] shadow-lg -translate-y-0.5'
                    : 'bg-white/8 text-[#F4EFE6]/80 hover:bg-white/15'
                }`}
              >
                <div className="font-extrabold text-sm">{item.moodLabel}</div>
                <div className="text-[11px] opacity-75 mt-1 leading-snug">
                  {item.moodHint}
                </div>
              </button>
            );
          })}
        </div>

        {/* Matched Spotlight Card */}
        <div className="rounded-[1.8rem] bg-[#F4EFE6] text-[#1D2230] p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-mono-tech font-extrabold text-[#171717]"
                  style={{ backgroundColor: matched.accent }}
                >
                  {matched.genreTag}
                </span>
                <span className="font-mono-tech text-xs font-bold text-[#6E2A30]">
                  听点坐标：{matched.timestamp}
                </span>
              </div>
              <h4 className="font-editorial font-black text-2xl sm:text-3xl leading-snug">
                {matched.work}
              </h4>
              <div className="text-xs sm:text-sm font-bold text-[#1D2230]/70">
                {matched.composer} · 推荐版本：{matched.performer}
              </div>
              <p className="text-sm leading-relaxed text-[#1D2230]/86 pt-1">
                {matched.listenGuide}
              </p>
            </div>

            <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => void playPreview(matched)}
                disabled={loadingId === matched.id}
                className="tactile-btn touch-manipulation inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#1E2638] text-[#F4EFE6] hover:bg-[#8F262E] text-xs font-extrabold cursor-pointer transition-colors"
              >
                {loadingId === matched.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#D9A75A]" />
                )}
                <span>试听该编制原声织体</span>
              </button>

              <div className="flex gap-2">
                <a
                  href={matched.bilibiliUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial tactile-btn inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#8F262E] text-[#F4EFE6] text-xs font-bold"
                >
                  <Headphones className="w-3.5 h-3.5" />
                  <span>B站实听</span>
                  <ExternalLink className="w-3 h-3 opacity-75" />
                </a>
                <a
                  href={matched.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial tactile-btn inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1D2230]/12 text-[#1D2230] hover:bg-[#1D2230]/20 text-xs font-bold"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3 opacity-75" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Full Canonical Recording Archive with LocalStorage Check-in */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {ARCHIVE_RECORDS.map((rec) => {
          const done = checkedIds.includes(rec.id);
          return (
            <div
              key={rec.id}
              className={`rounded-[1.8rem] p-5 transition-all backdrop-blur-md ${
                done
                  ? 'bg-[#F4EFE6] text-[#1D2230] shadow-xl'
                  : 'bg-black/28 text-[#F4EFE6]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-extrabold text-[#171717]"
                    style={{ backgroundColor: rec.accent }}
                  >
                    {rec.genreTag}
                  </span>
                  <h4 className="font-editorial font-black text-xl leading-snug pt-1">
                    {rec.work}
                  </h4>
                  <div
                    className={`text-xs font-bold ${
                      done ? 'text-[#1D2230]/65' : 'text-[#F4EFE6]/65'
                    }`}
                  >
                    {rec.performer}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleChecked(rec.id)}
                  aria-label={`标记已听 ${rec.work}`}
                  className={`tactile-btn touch-manipulation shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer ${
                    done
                      ? 'bg-[#1E2638] text-[#D9A75A]'
                      : 'bg-white/10 text-[#F4EFE6]/85 hover:bg-white/20'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Circle className="w-3.5 h-3.5" />
                  )}
                  <span>{done ? '已听' : '打卡'}</span>
                </button>
              </div>

              <p
                className={`text-xs sm:text-sm leading-relaxed mt-3 ${
                  done ? 'text-[#1D2230]/82' : 'text-[#F4EFE6]/80'
                }`}
              >
                {rec.listenGuide}
              </p>

              <div className="mt-4 pt-3 border-t border-current/12 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-bold opacity-75">
                  {rec.timestamp}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void playPreview(rec)}
                    className={`tactile-btn touch-manipulation inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                      done
                        ? 'bg-[#1D2230]/10 text-[#1D2230]'
                        : 'bg-white/12 text-[#F4EFE6]'
                    }`}
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>音色</span>
                  </button>
                  <a
                    href={rec.bilibiliUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#8F262E] text-[#F4EFE6] text-[11px] font-bold"
                  >
                    <span>B站</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                  <a
                    href={rec.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`tactile-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      done
                        ? 'bg-[#1D2230] text-[#F4EFE6]'
                        : 'bg-[#F4EFE6] text-[#171717]'
                    }`}
                  >
                    <span>YT</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
