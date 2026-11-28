import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, Disc3 } from 'lucide-react';

interface TrackCard {
  id: string;
  num: string;
  title: string;
  artist: string;
  genre: string;
  moodColor: string;
  rotate: string;
  note: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

const CARDS: TrackCard[] = [
  {
    id: 't1',
    num: '①',
    title: 'Oh! Susanna / 蜜雪冰城原曲',
    artist: 'Stephen Foster (1848)',
    genre: '民谣 × 阳光大调',
    moodColor: '#FF6B4A',
    rotate: 'rotate-0 sm:-rotate-2',
    note: '传唱近 200 年的五声+大调超级 Hook，听完你会对“口水歌”彻底改观。',
    bilibiliQuery: 'Oh Susanna 蜜雪冰城 原曲 乐理',
    youtubeQuery: 'Oh Susanna Stephen Foster',
  },
  {
    id: 't2',
    num: '②',
    title: 'Take Five (5/4 拍爵士神曲)',
    artist: 'The Dave Brubeck Quartet',
    genre: '酷爵士 × 奇数拍',
    moodColor: '#4F7F26',
    rotate: 'rotate-0 sm:rotate-1',
    note: '用你的耳朵数 1-2-3, 1-2！打破 4 拍引力后，鼓手与萨克斯对话美到窒息。',
    bilibiliQuery: 'Dave Brubeck Take Five 现场',
    youtubeQuery: 'Dave Brubeck Take Five',
  },
  {
    id: 't3',
    num: '③',
    title: '第五交响曲“命运”第一乐章',
    artist: 'Ludwig van Beethoven · 小克莱伯版',
    genre: '古典交响 × 史诗张力',
    moodColor: '#C83E22',
    rotate: 'rotate-0 sm:-rotate-1',
    note: '必听 Carlos Kleiber 指挥维也纳爱乐版！特别留意第 3 分钟那声令人落泪的双簧管独白。',
    bilibiliQuery: '小克莱伯 贝多芬第五交响曲 命运',
    youtubeQuery: 'Carlos Kleiber Beethoven Symphony 5',
  },
  {
    id: 't4',
    num: '④',
    title: 'Waltz for Debby & 流水（古琴）',
    artist: 'Bill Evans / 管平湖',
    genre: '爵士九和弦 × 东方留白',
    moodColor: '#2E5EAA',
    rotate: 'rotate-0 sm:rotate-2',
    note: '把这两首连着听：一边是纽约深夜微醺电钢/钢琴，一边是飞向太空的中国古琴留白。',
    bilibiliQuery: 'Bill Evans Waltz for Debby 管平湖 流水',
    youtubeQuery: 'Bill Evans Waltz for Debby',
  },
];

const STORAGE_KEY = 'sonora-issue01-checked';

export default function ScrapbookGallery() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const toggleCheck = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const doneCount = Object.values(checked).filter(Boolean).length;

  return (
    <div>
      {/* Progress sticker bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 bg-white/90 rounded-2xl px-5 py-3.5 shadow-lg">
        <div className="flex items-center gap-3">
          <Disc3 className="w-5 h-5 text-[#FF6B4A] animate-spin" style={{ animationDuration: '8s' }} />
          <div>
            <div className="font-bold text-sm sm:text-base">创刊号延展实听打卡 · 200 天全音乐计划 Day 1–4 联动</div>
            <div className="text-xs text-[#524F49]">点击卡片去 B 站或 YouTube 听完整原版，听完勾掉变成你的耳膜勋章</div>
          </div>
        </div>
        <div className="font-mono-tech text-xs font-bold px-3 py-1.5 rounded-full bg-[#18181B] text-[#FFD166]">
          进度 {doneCount} / {CARDS.length}
        </div>
      </div>

      {/* Polaroid Collage Grid (inspired by Pinterest Ref #2 bottom scrapbook) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CARDS.map((card) => {
          const isDone = !!checked[card.id];
          return (
            <div key={card.id} className={`polaroid-card relative p-3.5 rounded-sm ${card.rotate}`}>
              {/* Masking tape strip */}
              <div
                className="w-16 h-5 mx-auto -mt-6 mb-2 opacity-80 border border-black/10"
                style={{ backgroundColor: card.moodColor, transform: 'rotate(-2deg)' }}
              />

              {/* Album art color block */}
              <div
                className="aspect-[4/3] rounded-xs p-4 flex flex-col justify-between text-white relative overflow-hidden border border-[#18181B]/15"
                style={{ backgroundColor: card.moodColor }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-hand text-3xl leading-none">{card.num}</span>
                  <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full bg-black/25 backdrop-blur-xs">
                    {card.genre}
                  </span>
                </div>
                <div>
                  <div className="font-extrabold text-base leading-snug">{card.title}</div>
                  <div className="font-mono-tech text-[11px] opacity-85 mt-0.5">{card.artist}</div>
                </div>
              </div>

              {/* Handwritten caption */}
              <div className="pt-3.5 pb-1 px-0.5">
                <p className="text-xs leading-relaxed text-[#383633] min-h-[3.6rem]">{card.note}</p>

                <div className="mt-3 pt-3 border-t border-dashed border-[#18181B]/25 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <a
                      href={`https://search.bilibili.com/all?keyword=${encodeURIComponent(card.bilibiliQuery)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono-tech font-bold px-2 py-1 rounded border border-[#18181B] hover:bg-[#18181B] hover:text-white transition-colors"
                    >
                      <span>B站听</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(card.youtubeQuery)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono-tech font-bold px-2 py-1 rounded border border-[#18181B]/40 hover:border-[#18181B] transition-colors"
                    >
                      <span>YT</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleCheck(card.id)}
                    className={`tactile-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-bold border border-[#18181B] cursor-pointer ${
                      isDone ? 'bg-[#4F7F26] text-white border-[#4F7F26]' : 'bg-[#F5F1E8] text-[#18181B]'
                    }`}
                  >
                    <Check className="w-3 h-3" />
                    <span>{isDone ? '已听' : '打卡'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
