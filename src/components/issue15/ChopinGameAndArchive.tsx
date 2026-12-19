import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  CheckCircle2,
  XCircle,
  Award,
  Disc3,
  Scale,
  Sparkles,
} from 'lucide-react';
import {
  CHOPIN_QUIZ,
  CHOPIN_TRACKS,
  SALON_VINYLS,
} from './chopinData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

const STORAGE_KEY = 'sonora-issue15-vinyl-stamps';

export default function ChopinFormMatcher() {
  const playback = useStore(realTrackState);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [stamps, setStamps] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setStamps(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleStamp = (id: string) => {
    setStamps((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = CHOPIN_QUIZ.filter((q) => answers[q.id] === q.correctId).length;

  const rubinstein = CHOPIN_TRACKS['nocturne-9-2-rubinstein'];
  const ashkenazy = CHOPIN_TRACKS['nocturne-9-2-ashkenazy'];

  return (
    <div className="space-y-14">
      {/* ==================== PART 1: BLIND FORM MATCHING GAME ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#1E2A4A] text-[#D4A24C] font-mono-tech text-xs font-extrabold mb-2">
              BLIND LISTENING · 体裁盲听小游戏
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#1E2A4A]">
              闭眼听十秒，认出它是哪一种肖邦
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#171717] shadow-[4px_4px_0_#171717] font-mono-tech text-xs sm:text-sm font-extrabold">
            <Award className="w-4 h-4 text-[#C96F7B]" />
            <span>
              当前战绩：{correctCount} / {CHOPIN_QUIZ.length}
              {answeredCount === CHOPIN_QUIZ.length
                ? correctCount === CHOPIN_QUIZ.length
                  ? ' · 沙龙金耳朵'
                  : ' · 已完成盲听'
                : ''}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CHOPIN_QUIZ.map((q, index) => {
            const track = CHOPIN_TRACKS[q.clueTrackId];
            const picked = answers[q.id];
            const isCorrect = picked === q.correctId;
            const isCurrent = track && playback.activeTrackId === track.id;
            const isPlaying = isCurrent && playback.status === 'playing';
            const isLoading = isCurrent && playback.status === 'loading';

            return (
              <div
                key={q.id}
                className="bg-white text-[#171717] rounded-[2rem] p-5 sm:p-6 border-2 border-[#171717] shadow-[7px_7px_0_#171717] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#1E2A4A] text-[#D4A24C]">
                      CLIP 0{index + 1}
                    </span>
                    {track && (
                      <button
                        type="button"
                        onClick={() =>
                          toggleRealTrack({
                            id: track.id,
                            title: picked ? `${track.chineseTitle} (${track.opus})` : `盲听线索 #0${index + 1}`,
                            artist: picked ? track.pianist : '大师真琴盲听题',
                            previewUrl: track.previewUrl,
                            color: track.color,
                            genreLabel: picked ? track.formLabel : '盲听挑战',
                          })
                        }
                        className="tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C96F7B] text-white border-2 border-[#171717] text-[11px] font-extrabold"
                      >
                        {isLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : isPlaying ? (
                          <Square className="w-3 h-3 fill-current" />
                        ) : (
                          <Play className="w-3 h-3 fill-current" />
                        )}
                        <span>{isPlaying ? '暂停线索' : '播放盲听片段'}</span>
                      </button>
                    )}
                  </div>

                  <p className="font-bold text-sm sm:text-base leading-snug mb-1.5 text-[#1E2A4A]">
                    {q.question}
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#171717]/60 mb-4">{q.clueHint}</p>

                  <div className="space-y-2">
                    {q.options.map((opt) => {
                      const chosen = picked === opt.id;
                      const showRight = Boolean(picked) && opt.id === q.correctId;
                      const showWrong = chosen && opt.id !== q.correctId;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                          className={`tactile-btn touch-manipulation w-full text-left px-3.5 py-2.5 rounded-2xl border-2 text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition-all ${
                            showRight
                              ? 'bg-[#1E2A4A] text-[#D4A24C] border-[#171717]'
                              : showWrong
                                ? 'bg-[#C96F7B] text-white border-[#171717]'
                                : 'bg-[#F8F4EC] text-[#171717] border-[#171717]/30 hover:border-[#171717]'
                          }`}
                        >
                          <span>{opt.text}</span>
                          {showRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                          {showWrong && <XCircle className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {picked && (
                  <div
                    className={`mt-4 p-3.5 rounded-2xl border-2 border-[#171717] text-xs leading-relaxed ${
                      isCorrect ? 'bg-[#D4A24C]/20' : 'bg-[#C96F7B]/15'
                    }`}
                  >
                    <div className="font-extrabold mb-1 text-[#1E2A4A]">
                      {isCorrect ? '✦ 判断精准' : '✦ 揭晓真身'}
                    </div>
                    <p className="text-[#171717]/85">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== PART 2: TWO PIANISTS, ONE NOCTURNE ==================== */}
      <div className="bg-[#1E2A4A] text-[#F8F4EC] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#171717] shadow-[8px_8px_0_#D4A24C]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4A24C] text-[#171717] font-mono-tech text-[11px] font-extrabold mb-2">
              <Scale className="w-3.5 h-3.5" />
              <span>MASTER COMPARISON · 同一首 Op. 9 No. 2 盲比</span>
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl">
              同样的黑白键，两位大师听出两种月光
            </h3>
          </div>
        </div>

        <p className="text-xs sm:text-sm leading-relaxed text-[#F8F4EC]/85 mb-6 max-w-3xl">
          古典音乐最上瘾的乐趣，就是听两位大师演绎完全相同的乐谱。轮流按下左右两张卡片的播放键，留意开头前三秒的触键重量、左手伴奏的音量比例，以及旋律句尾停顿的时间差。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              track: rubinstein,
              tag: 'VERSION A · 贵族沙龙派 (1967)',
              traits: ['速度更从容流畅，像午夜轻声交谈', '踏板通透克制，装饰音颗粒清晰', '情感温暖克制，点到为止'],
              btnBg: '#D4A24C',
              btnFg: '#171717',
            },
            {
              track: ashkenazy,
              tag: 'VERSION B · 俄派丝绒抒情 (1983)',
              traits: ['速度略微沉缓，强调长线条的叹息', '延音踏板更饱满，和声像丝绒包裹', '高音区歌唱张力更浓烈深情'],
              btnBg: '#C96F7B',
              btnFg: '#F8F4EC',
            },
          ].map(({ track, tag, traits, btnBg, btnFg }) => {
            const isCurrent = playback.activeTrackId === track.id;
            const isPlaying = isCurrent && playback.status === 'playing';
            const isLoading = isCurrent && playback.status === 'loading';

            return (
              <div
                key={track.id}
                className={`rounded-[1.6rem] bg-[#F8F4EC] text-[#171717] p-5 border-2 border-[#171717] flex flex-col justify-between ${
                  isPlaying ? 'ring-4 ring-[#D4A24C]' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className="font-mono-tech text-[10px] font-extrabold text-[#C96F7B]">
                        {tag}
                      </span>
                      <h4 className="font-editorial font-black text-xl text-[#1E2A4A] mt-0.5">
                        {track.pianist}
                      </h4>
                      <p className="font-mono-tech text-[11px] text-[#171717]/60">{track.album}</p>
                    </div>
                    <img
                      src={track.artworkUrl}
                      alt={track.pianist}
                      loading="lazy"
                      decoding="async"
                      width={96}
                      height={96}
                      className="w-12 h-12 rounded-xl border-2 border-[#171717] object-cover shrink-0"
                    />
                  </div>

                  <ul className="space-y-1.5 mb-4 text-xs sm:text-[13px] text-[#171717]/85">
                    {traits.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#D4A24C] shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    toggleRealTrack({
                      id: track.id,
                      title: `${track.chineseTitle} (${track.opus})`,
                      artist: track.pianist,
                      previewUrl: track.previewUrl,
                      color: track.color,
                      genreLabel: '大师对照',
                    })
                  }
                  className="tactile-btn touch-manipulation w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#171717] font-extrabold text-xs sm:text-sm"
                  style={
                    isPlaying || isLoading
                      ? { backgroundColor: '#171717', color: '#D4A24C' }
                      : { backgroundColor: btnBg, color: btnFg }
                  }
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isPlaying ? (
                    <Square className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                  <span>{isPlaying ? '正在对比试听中…' : '切到这一版对比'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== PART 3: 6 SALON VINYL COLLECTION CARDS ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#C96F7B] text-white font-mono-tech text-xs font-extrabold mb-2">
              SALON ARCHIVE · 6 张沙龙黑胶藏品卡
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl text-[#1E2A4A]">
              带走你的肖邦私藏黑胶单
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E2A4A] text-[#D4A24C] border-2 border-[#171717] font-mono-tech text-xs font-extrabold">
            <Disc3 className="w-4 h-4" />
            <span>已盖章收藏：{stamps.length} / {SALON_VINYLS.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SALON_VINYLS.map((card) => {
            const track = CHOPIN_TRACKS[card.trackId];
            const collected = stamps.includes(card.id);
            const isPlaying =
              track && playback.activeTrackId === track.id && playback.status === 'playing';

            return (
              <div
                key={card.id}
                className={`rounded-[1.75rem] bg-white p-5 border-2 border-[#171717] shadow-[5px_5px_0_#171717] flex flex-col justify-between transition-transform ${
                  collected ? '-translate-y-0.5 ring-2 ring-[#D4A24C]' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <span
                        className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech font-extrabold text-[#F8F4EC] mb-1.5"
                        style={{ backgroundColor: card.accent }}
                      >
                        {card.badge}
                      </span>
                      <h4 className="font-editorial font-black text-lg text-[#1E2A4A] leading-snug">
                        {card.title}
                      </h4>
                      <p className="font-mono-tech text-[11px] text-[#171717]/65">
                        {card.pianistShort} · {card.labelYear}
                      </p>
                    </div>
                    {track && (
                      <img
                        src={track.artworkUrl}
                        alt={card.title}
                        loading="lazy"
                        decoding="async"
                        width={96}
                        height={96}
                        className="w-12 h-12 rounded-full border-2 border-[#171717] object-cover shrink-0"
                      />
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-[#171717]/80 mb-4">{card.reason}</p>
                </div>

                <div className="flex gap-2 pt-3 border-t border-dashed border-[#171717]/20">
                  {track && (
                    <button
                      type="button"
                      onClick={() =>
                        toggleRealTrack({
                          id: track.id,
                          title: `${track.chineseTitle} (${track.opus})`,
                          artist: track.pianist,
                          previewUrl: track.previewUrl,
                          color: track.color,
                          genreLabel: track.formLabel,
                        })
                      }
                      className="tactile-btn touch-manipulation inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#F8F4EC] border-2 border-[#171717] text-xs font-extrabold text-[#1E2A4A]"
                    >
                      {isPlaying ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                      <span>{isPlaying ? '暂停' : '试听'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleStamp(card.id)}
                    className={`tactile-btn touch-manipulation flex-1 px-3 py-2 rounded-full border-2 border-[#171717] text-xs font-extrabold transition-colors ${
                      collected
                        ? 'bg-[#D4A24C] text-[#171717]'
                        : 'bg-[#1E2A4A] text-[#F8F4EC]'
                    }`}
                  >
                    {collected ? '✦ 已收入黑胶架' : '+ 盖章收藏'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
