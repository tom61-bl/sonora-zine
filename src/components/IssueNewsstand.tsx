import React, { useMemo, useState } from 'react';
import { Search, Shuffle, ArrowUpRight, Headphones } from 'lucide-react';
import {
  ISSUES,
  ISSUE_CATEGORIES,
  getIssueHref,
  type IssueCategory,
} from '../data/issues';

interface Props {
  base: string;
}

export default function IssueNewsstand({ base }: Props) {
  const [category, setCategory] = useState<IssueCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ISSUES.filter((issue) => {
      if (category !== 'all' && issue.category !== category) return false;
      if (!q) return true;
      return (
        issue.id.includes(q) ||
        issue.short.toLowerCase().includes(q) ||
        issue.titleZh.toLowerCase().includes(q) ||
        issue.titleEn.toLowerCase().includes(q) ||
        issue.subtitle.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const handleRandomIssue = () => {
    const pick = ISSUES[Math.floor(Math.random() * ISSUES.length)];
    window.location.href = getIssueHref(base, pick.slug);
  };

  return (
    <div className="min-h-screen bg-[#111114] text-[#F5F1E8] pt-24 pb-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Masthead */}
        <section className="mb-12 sm:mb-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.22em] text-[#F5D82B] mb-3">
                SONORA ZINE · INTERACTIVE MUSIC NEWSSTAND
              </p>
              <h1 className="font-editorial text-5xl sm:text-7xl font-black leading-[1.02] text-white">
                声色志 · 20 期全书架
              </h1>
              <p className="text-base sm:text-lg text-white/70 max-w-2xl mt-4 leading-relaxed">
                用耳朵与手指翻阅的互动音乐杂志。每一期都是独立的色彩世界、可演奏的 Web Audio 实验室与严选真声唱片墙。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRandomIssue}
                className="tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5D82B] hover:bg-[#ffe14d] text-[#171717] font-bold text-sm cursor-pointer"
              >
                <Shuffle className="w-4 h-4" />
                <span>随机翻开一期</span>
              </button>
              <a
                href={getIssueHref(base, '')}
                className="tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/18 text-white border border-white/15 font-bold text-sm"
              >
                <Headphones className="w-4 h-4" />
                <span>从 ISSUE 01 开始</span>
              </a>
            </div>
          </div>

          {/* Filter + Search Bar */}
          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              {ISSUE_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`shrink-0 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F5F1E8] text-[#111114]'
                        : 'bg-white/[0.06] text-white/75 hover:bg-white/[0.12] hover:text-white'
                    }`}
                  >
                    {cat.labelZh}
                  </button>
                );
              })}
            </div>

            <label className="relative block w-full md:w-72">
              <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索期刊、作曲家、流派..."
                aria-label="搜索 20 期期刊"
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white/[0.07] border border-white/12 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#F5D82B]"
              />
            </label>
          </div>
        </section>

        {/* Visual Zine Cover Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-12 text-center">
            <p className="font-editorial text-2xl text-white">没有找到匹配的期刊</p>
            <p className="text-sm text-white/60 mt-2">试试清空搜索词，或切换到「全部 20 期」。</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-5 px-4 py-2 rounded-full bg-[#F5D82B] text-[#171717] text-xs font-bold cursor-pointer"
            >
              重置筛选
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((issue) => (
              <a
                key={issue.id}
                href={getIssueHref(base, issue.slug)}
                className="group relative rounded-3xl overflow-hidden flex flex-col justify-between min-h-[250px] p-6 transition-transform duration-200 hover:-translate-y-1.5 shadow-xl border border-white/10"
                style={{
                  backgroundColor: issue.coverBgHex,
                  color: issue.coverInkHex,
                }}
              >
                {/* Oversized Bleeding Issue Number */}
                <span
                  aria-hidden="true"
                  className="font-display font-extrabold text-[7.5rem] leading-none absolute -bottom-5 -right-2 opacity-15 select-none pointer-events-none transition-transform duration-300 group-hover:scale-105"
                >
                  {issue.id}
                </span>

                {/* Top Spine */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-bold tracking-widest px-2.5 py-1 rounded-full bg-black/15 backdrop-blur-xs">
                    ISSUE {issue.id} · {issue.short}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Editorial Cover Title */}
                <div className="relative z-10 mt-8">
                  <h2 className="font-editorial text-2xl sm:text-[1.65rem] font-black leading-snug">
                    {issue.titleZh}
                  </h2>
                  <p className="text-xs font-medium opacity-75 mt-2 line-clamp-1">
                    {issue.titleEn}
                  </p>
                </div>

                {/* Bottom Chapter Pills Preview */}
                <div className="relative z-10 mt-5 pt-4 border-t border-current/15 flex items-center justify-between text-[11px] font-mono-tech opacity-85">
                  <span>{issue.navItems.length} 个互动章节</span>
                  <span className="font-bold">立即试听 →</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
