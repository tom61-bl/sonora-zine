import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  Search,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Disc3,
  Stamp,
} from 'lucide-react';
import {
  HIPHOP_TRACKS,
  DETECTIVE_ROUNDS,
  CRATE_CARDS,
} from './hiphopData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

const CRATE_STORAGE_KEY = 'sonora-issue14-crates-v1';

export default function HiphopGameAndArchive() {
  const playback = useStore(realTrackState);

  // Sample Detective Game state
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [answeredMap, setAnsweredMap] = useState<Record<string, boolean>>({});

  // 6 Crate-digging vinyl check-in stamps
  const [stampedIds, setStampedIds] = useState<string[]>(['crate-1']);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CRATE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setStampedIds(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleStamp = (id: string) => {
    setStampedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(CRATE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const currentRound = DETECTIVE_ROUNDS[roundIdx] ?? DETECTIVE_ROUNDS[0];
  const clueTrack = HIPHOP_TRACKS[currentRound.sourceId];
  const answerTrack = HIPHOP_TRACKS[currentRound.answerId];

  const isClueCurrent = playback.activeTrackId === clueTrack.id;
  const isCluePlaying = isClueCurrent && playback.status === 'playing';
  const isClueLoading = isClueCurrent && playback.status === 'loading';

  const isAnswerCurrent = playback.activeTrackId === answerTrack.id;
  const isAnswerPlaying = isAnswerCurrent && playback.status === 'playing';

  const handlePick = (trackId: string) => {
    if (pickedId !== null) return;
    setPickedId(trackId);
    const isCorrect = trackId === currentRound.answerId;
    if (!answeredMap[currentRound.id]) {
      setAnsweredMap((prev) => ({ ...prev, [currentRound.id]: isCorrect }));
      if (isCorrect) setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    setPickedId(null);
    setRoundIdx((idx) => (idx + 1) % DETECTIVE_ROUNDS.length);
  };

  const handleReset = () => {
    setRoundIdx(0);
    setPickedId(null);
    setScore(0);
    setAnsweredMap({});
  };

  const solvedCount = Object.keys(answeredMap).length;

  return (
    <div className="space-y-14">
      {/* ==================== PART A: SAMPLE DETECTIVE GAME ==================== */}
      <div className="bg-[#111111] text-[#FAF8F3] rounded-[2.2rem] p-5 sm:p-8 border-2 border-[#111111] shadow-[10px_10px_0_#FFD43B]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b-2 border-dashed border-white/20">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD43B] text-[#111111] font-mono-tech text-[11px] font-extrabold mb-2">
              <Search className="w-3.5 h-3.5" />
              <span>SAMPLE DETECTIVE · 采样侦探配对赛</span>
            </div>
            <h2 className="font-editorial font-black text-3xl sm:text-4xl text-white">
              听 30 秒复古母带，找出它藏在哪首嘻哈经典里
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-3.5 py-2 rounded-2xl bg-white/10 border border-white/20 font-mono-tech text-xs font-extrabold text-[#FFD43B]">
              战绩 {score} / {DETECTIVE_ROUNDS.length}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="p-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white touch-manipulation"
              title="重新开始"
              aria-label="重新开始侦探赛"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Round Selector Dots */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          {DETECTIVE_ROUNDS.map((r, idx) => {
            const done = answeredMap[r.id];
            const active = idx === roundIdx;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRoundIdx(idx);
                  setPickedId(null);
                }}
                className={`px-3 py-1.5 rounded-full font-mono-tech text-xs font-extrabold border-2 transition-all touch-manipulation ${
                  active
                    ? 'bg-[#FFD43B] text-[#111111] border-white'
                    : done === true
                      ? 'bg-[#1C4ED8] text-white border-[#1C4ED8]'
                      : done === false
                        ? 'bg-[#FF5D5D] text-white border-[#FF5D5D]'
                        : 'bg-white/10 text-white/75 border-white/20 hover:border-white/50'
                }`}
              >
                {r.clueNumber}
              </button>
            );
          })}
        </div>

        {/* Clue Tape Box */}
        <div className="bg-[#FAF8F3] text-[#111111] rounded-[1.75rem] p-5 border-2 border-[#111111] mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <img
                src={clueTrack.artworkUrl}
                alt={`${clueTrack.artist} ${clueTrack.title}`}
                loading="lazy"
                decoding="async"
                width={96}
                height={96}
                className={`w-16 h-16 rounded-2xl border-2 border-[#111111] object-cover shrink-0 ${
                  isCluePlaying ? 'animate-spin' : ''
                }`}
                style={isCluePlaying ? { animationDuration: '6s' } : undefined}
              />
              <div className="min-w-0">
                <div className="font-mono-tech text-[11px] font-extrabold text-[#1C4ED8]">
                  {currentRound.clueNumber} · 线索母带 ({clueTrack.year})
                </div>
                <div className="font-editorial font-black text-xl sm:text-2xl truncate">
                  {clueTrack.title}
                </div>
                <div className="font-mono-tech text-xs text-[#111111]/70 truncate">
                  {clueTrack.artist} · {clueTrack.roleLabel}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                toggleRealTrack({
                  id: clueTrack.id,
                  title: clueTrack.title,
                  artist: clueTrack.artist,
                  previewUrl: clueTrack.previewUrl,
                  color: clueTrack.color,
                  genreLabel: '侦探线索母带',
                })
              }
              className={`tactile-btn px-5 py-3 rounded-2xl border-2 border-[#111111] font-extrabold text-sm inline-flex items-center justify-center gap-2 shrink-0 touch-manipulation ${
                isCluePlaying ? 'bg-[#FF5D5D] text-white' : 'bg-[#FFD43B] text-[#111111]'
              }`}
            >
              {isClueLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>加载线索…</span>
                </>
              ) : isCluePlaying ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>停止线索 · {Math.round(playback.currentTime)}s</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>播放 30s 线索原声</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-3 pt-3 border-t border-dashed border-[#111111]/20 text-xs sm:text-sm font-bold text-[#111111]/80">
            侦探提示：{currentRound.clueHint}
          </p>
        </div>

        {/* 3 Hip-Hop Suspect Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {currentRound.options.map((opt) => {
            const isPicked = pickedId === opt.trackId;
            const isAnswer = opt.trackId === currentRound.answerId;
            const revealed = pickedId !== null;

            let cardStyle = 'bg-white/10 text-white border-white/25 hover:border-[#FFD43B] hover:bg-white/15';
            if (revealed) {
              if (isAnswer) {
                cardStyle = 'bg-[#FFD43B] text-[#111111] border-white';
              } else if (isPicked && !isAnswer) {
                cardStyle = 'bg-[#FF5D5D] text-white border-white';
              } else {
                cardStyle = 'bg-white/5 text-white/50 border-white/10';
              }
            }

            return (
              <button
                key={opt.trackId}
                type="button"
                disabled={revealed}
                onClick={() => handlePick(opt.trackId)}
                className={`text-left p-4 rounded-2xl border-2 transition-all touch-manipulation ${cardStyle}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-editorial font-black text-base leading-snug">{opt.label}</div>
                  {revealed && isAnswer && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                  {revealed && isPicked && !isAnswer && <XCircle className="w-5 h-5 shrink-0" />}
                </div>
                <div className="font-mono-tech text-[11px] opacity-80 mt-1">{opt.sub}</div>
              </button>
            );
          })}
        </div>

        {/* Reveal Panel */}
        {pickedId !== null && (
          <div className="mt-5 p-5 rounded-2xl bg-[#1C4ED8] text-white border-2 border-white/30 space-y-3">
            <div className="font-editorial font-black text-lg sm:text-xl text-[#FFD43B]">
              {pickedId === currentRound.answerId ? currentRound.revealHeadline : `差一点！正解是 ${answerTrack.artist} — ${answerTrack.title}`}
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-white/95">
              {currentRound.craftStory}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  toggleRealTrack({
                    id: answerTrack.id,
                    title: answerTrack.title,
                    artist: answerTrack.artist,
                    previewUrl: answerTrack.previewUrl,
                    color: answerTrack.color,
                    genreLabel: answerTrack.roleLabel,
                  })
                }
                className="tactile-btn px-4 py-2 rounded-xl bg-[#FFD43B] text-[#111111] border-2 border-[#111111] font-extrabold text-xs inline-flex items-center gap-1.5 touch-manipulation"
              >
                {isAnswerPlaying ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>停止正解曲目</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>立刻听正解：{answerTrack.title}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 rounded-xl bg-[#111111] text-white border-2 border-white/30 font-extrabold text-xs hover:bg-white hover:text-[#111111] transition-colors touch-manipulation"
              >
                {solvedCount >= DETECTIVE_ROUNDS.length ? '继续切换案件 →' : '下一宗采样案件 →'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ==================== PART B: 6 CRATE-DIGGING VINYL CHECK-IN CARDS ==================== */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#1C4ED8] text-white border-2 border-[#111111] font-mono-tech text-xs font-extrabold mb-2">
              CRATE-DIGGING PASSPORT · 淘碟打卡箱
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-4xl text-[#111111]">
              六张值得翻箱倒柜的传世黑胶
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD43B] border-2 border-[#111111] shadow-[3px_3px_0_#111111] font-mono-tech text-xs font-extrabold">
            <Disc3 className="w-4 h-4" />
            <span>已收入黑胶箱：{stampedIds.length} / {CRATE_CARDS.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CRATE_CARDS.map((card) => {
            const stamped = stampedIds.includes(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => toggleStamp(card.id)}
                className={`text-left p-5 rounded-[1.75rem] border-2 border-[#111111] transition-all touch-manipulation relative overflow-hidden ${
                  stamped
                    ? 'bg-white shadow-[6px_6px_0_#111111] -translate-y-0.5'
                    : 'bg-[#FAF8F3] shadow-[4px_4px_0_rgba(17,17,17,0.2)] opacity-90 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-extrabold border border-[#111111]"
                    style={{ backgroundColor: card.stampColor, color: card.stampText }}
                  >
                    {card.code} · {card.year}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono-tech text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                      stamped
                        ? 'bg-[#111111] text-[#FFD43B] border-[#111111]'
                        : 'bg-transparent text-[#111111]/55 border-[#111111]/30'
                    }`}
                  >
                    <Stamp className="w-3 h-3" />
                    <span>{stamped ? '已淘到' : '点击打卡'}</span>
                  </span>
                </div>

                <h4 className="font-editorial font-black text-xl leading-snug text-[#111111]">
                  {card.title}
                </h4>
                <p className="font-mono-tech text-xs font-bold text-[#1C4ED8] mt-0.5">
                  {card.artist} · {card.diggingSpot}
                </p>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#111111]/80 mt-2.5">
                  {card.shopNote}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
