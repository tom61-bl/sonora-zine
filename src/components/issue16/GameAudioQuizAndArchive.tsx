import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  Gamepad2,
  Sparkles,
} from 'lucide-react';
import {
  BOSS_OR_CAMP_CHALLENGES,
  GAMEPLAY_SLOTS,
  GAME_OST_TRACKS,
  CARTRIDGE_ARCHIVE_CARDS,
  type GameplaySlotId,
} from './gameAudioData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

const STORAGE_KEY = 'sonora-issue16-cartridges';

export default function BossOrCampQuiz() {
  const playback = useStore(realTrackState);
  const [assignments, setAssignments] = useState<Record<string, GameplaySlotId>>({});
  const [submitted, setSubmitted] = useState(false);
  const [collected, setCollected] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCollected(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleCartridge = (id: string) => {
    setCollected((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const assignSlot = (challengeId: string, slotId: GameplaySlotId) => {
    if (submitted) return;
    setAssignments((prev) => {
      const next = { ...prev };
      // Keep 1-to-1 slot mapping by clearing any other clip holding this slot
      for (const key of Object.keys(next)) {
        if (next[key] === slotId) {
          delete next[key];
        }
      }
      next[challengeId] = slotId;
      return next;
    });
  };

  const resetGame = () => {
    setAssignments({});
    setSubmitted(false);
  };

  const assignedCount = Object.keys(assignments).length;
  const allAssigned = assignedCount === BOSS_OR_CAMP_CHALLENGES.length;
  const score = BOSS_OR_CAMP_CHALLENGES.filter(
    (c) => assignments[c.id] === c.correctSlot,
  ).length;

  const badge =
    !submitted
      ? null
      : score === 4
        ? {
            title: '金牌音频总监',
            desc: '四条原声全部严丝合缝，动态切轨直觉拉满。',
            bg: '#9EF01A',
            text: '#0E1117',
          }
        : score >= 2
          ? {
              title: '银牌关卡策划',
              desc: '大方向抓得很准，再听一次就能拿捏每条音轨的呼吸。',
              bg: '#0B3C78',
              text: '#9EF01A',
            }
          : {
              title: '铜牌新手玩家',
              desc: '别急着冲 Boss 房，先对照解析重新听一遍钢琴与合唱的反差。',
              bg: '#FF2E88',
              text: '#FFFFFF',
            };

  return (
    <div className="space-y-16">
      {/* ==================== PART 1: PLAYABLE LEVEL-SLOT MATCHING MINI-GAME ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#0E1117] text-[#9EF01A] font-mono-tech text-xs font-extrabold mb-2">
              MINI-GAME · 关卡槽位匹配考场
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#0E1117]">
              听音轨，把 4 段原声塞进正确关卡
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#0E1117] shadow-[4px_4px_0_#0E1117] font-mono-tech text-xs sm:text-sm font-extrabold">
            <Trophy className="w-4 h-4 text-[#FF2E88]" />
            <span>
              {submitted
                ? `最终得分：${score} / 4`
                : `已装填槽位：${assignedCount} / 4`}
            </span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#0E1117]/80 leading-relaxed mb-6 max-w-3xl">
          下面四卷隐藏卡带来自四部经典游戏。先点播放键盲听 30 秒，再把每卷卡带指派给最匹配的gameplay时刻（每个槽位限放一卷），全部装填完毕后点击验证即可解锁勋章。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {BOSS_OR_CAMP_CHALLENGES.map((item) => {
            const track = GAME_OST_TRACKS[item.trackId];
            const pickedSlot = assignments[item.id];
            const isCorrect = submitted && pickedSlot === item.correctSlot;
            const isWrong = submitted && pickedSlot !== item.correctSlot;

            const isCurrent = track && playback.activeTrackId === track.id;
            const isPlaying = Boolean(isCurrent && playback.status === 'playing');
            const isLoading = Boolean(isCurrent && playback.status === 'loading');

            return (
              <div
                key={item.id}
                className="bg-white text-[#0E1117] rounded-[2rem] p-5 sm:p-6 border-2 border-[#0E1117] shadow-[7px_7px_0_#0E1117] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-extrabold px-3 py-1 rounded-full bg-[#0B3C78] text-[#9EF01A]">
                      {item.tapeCode}
                    </span>

                    {track && (
                      <button
                        type="button"
                        onClick={() =>
                          toggleRealTrack({
                            id: track.id,
                            title: submitted
                              ? `${track.title} · ${track.game}`
                              : `${item.tapeCode} · 盲听卡带`,
                            artist: submitted ? track.composer : '游戏原声盲听挑战',
                            previewUrl: track.previewUrl,
                            color: track.color,
                            genreLabel: '关卡考场',
                          })
                        }
                        className="tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF2E88] text-white border-2 border-[#0E1117] text-xs font-extrabold shadow-[2px_2px_0_#0E1117]"
                      >
                        {isLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : isPlaying ? (
                          <Square className="w-3 h-3 fill-current" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-current" />
                        )}
                        <span>{isPlaying ? '暂停盲听' : '播放卡带 (30s)'}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-[#0E1117]/80 leading-relaxed">
                    听觉特征：{item.audioClue}
                  </p>

                  {/* 4 Slot Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {GAMEPLAY_SLOTS.map((slot) => {
                      const isSelected = pickedSlot === slot.id;
                      const isRightSlot = submitted && slot.id === item.correctSlot;
                      const isWrongPick = submitted && isSelected && slot.id !== item.correctSlot;

                      return (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={submitted}
                          onClick={() => assignSlot(item.id, slot.id)}
                          className={`tactile-btn touch-manipulation px-3 py-2.5 rounded-xl border-2 text-left transition-all ${
                            isRightSlot
                              ? 'bg-[#9EF01A] text-[#0E1117] border-[#0E1117] font-extrabold'
                              : isWrongPick
                                ? 'bg-[#FF2E88] text-white border-[#0E1117] font-extrabold'
                                : isSelected
                                  ? 'bg-[#0E1117] text-[#9EF01A] border-[#0E1117] font-extrabold shadow-[2px_2px_0_#9EF01A]'
                                  : 'bg-[#FAF8F3] text-[#0E1117] border-[#0E1117]/25 hover:border-[#0E1117] font-bold'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs sm:text-sm">{slot.label}</span>
                            {isRightSlot && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                            {isWrongPick && <XCircle className="w-4 h-4 shrink-0" />}
                          </div>
                          <div className="font-mono-tech text-[9px] opacity-70 mt-0.5">
                            {slot.tag}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {submitted && (
                  <div
                    className={`p-3.5 rounded-2xl border-2 border-[#0E1117] text-xs leading-relaxed ${
                      isCorrect ? 'bg-[#9EF01A]/30' : 'bg-[#FF2E88]/12'
                    }`}
                  >
                    <span className="font-extrabold mr-1.5">
                      {isCorrect ? '精准命中：' : isWrong ? '真身揭晓：' : '答案揭晓：'}
                    </span>
                    {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Submit / Achievement Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={!allAssigned || submitted}
              onClick={() => setSubmitted(true)}
              className={`tactile-btn touch-manipulation px-6 py-3 rounded-full border-2 border-[#0E1117] font-extrabold text-sm shadow-[4px_4px_0_#0E1117] ${
                allAssigned && !submitted
                  ? 'bg-[#9EF01A] text-[#0E1117]'
                  : 'bg-[#0E1117]/15 text-[#0E1117]/45 cursor-not-allowed'
              }`}
            >
              {submitted ? '已揭晓本轮战绩' : '提交槽位并解锁勋章'}
            </button>

            <button
              type="button"
              onClick={resetGame}
              className="tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white border-2 border-[#0E1117] font-extrabold text-sm text-[#0E1117]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>重新洗牌</span>
            </button>
          </div>

          {badge && (
            <div
              className="flex items-center gap-3 px-5 py-3 rounded-2xl border-2 border-[#0E1117] shadow-[5px_5px_0_#0E1117]"
              style={{ backgroundColor: badge.bg, color: badge.text }}
            >
              <Sparkles className="w-5 h-5 shrink-0" />
              <div>
                <div className="font-editorial font-black text-base">
                  解锁成就 · {badge.title}
                </div>
                <div className="text-xs opacity-90">{badge.desc}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==================== PART 2: 6 HANDHELD CARTRIDGE CHECK-IN CARDS ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#0B3C78] text-[#9EF01A] font-mono-tech text-xs font-extrabold mb-2">
              CARTRIDGE DECK · 6 张卡带原声打卡
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#0E1117]">
              点亮你的掌机原声卡带墙
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0E1117] text-[#9EF01A] font-mono-tech text-xs sm:text-sm font-extrabold">
            <Gamepad2 className="w-4 h-4" />
            <span>已收录卡带：{collected.length} / 6</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CARTRIDGE_ARCHIVE_CARDS.map((card) => {
            const isCollected = collected.includes(card.id);
            const track = GAME_OST_TRACKS[card.trackId];
            const isCurrent = track && playback.activeTrackId === track.id;
            const isPlaying = Boolean(isCurrent && playback.status === 'playing');

            return (
              <div
                key={card.id}
                className={`rounded-[1.75rem] border-2 border-[#0E1117] p-4 sm:p-5 transition-all flex flex-col justify-between gap-4 ${
                  isCollected
                    ? 'bg-[#0E1117] text-[#FAF8F3] shadow-[6px_6px_0_#9EF01A]'
                    : 'bg-white text-[#0E1117] shadow-[5px_5px_0_#0E1117]'
                }`}
              >
                <div>
                  {/* Cartridge Top Grip Grooves */}
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-dashed border-current/20">
                    <span
                      className="px-2.5 py-0.5 rounded-md font-mono-tech text-[10px] font-extrabold border border-[#0E1117]"
                      style={{ backgroundColor: card.accent, color: card.textColor }}
                    >
                      {card.code}
                    </span>
                    <span className="font-mono-tech text-[10px] opacity-65">{card.platform}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    {track && (
                      <img
                        src={track.artworkUrl}
                        alt={card.game}
                        loading="lazy"
                        decoding="async"
                        width={96}
                        height={96}
                        className="w-12 h-12 rounded-xl border-2 border-[#0E1117] object-cover shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <h3 className="font-editorial font-black text-lg leading-snug">
                        {card.game}
                      </h3>
                      <p className="font-mono-tech text-[11px] opacity-70 truncate">
                        {card.composer}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed opacity-85 mt-3">{card.highlight}</p>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  {track && (
                    <button
                      type="button"
                      onClick={() =>
                        toggleRealTrack({
                          id: track.id,
                          title: `${track.title} · ${track.game}`,
                          artist: track.composer,
                          previewUrl: track.previewUrl,
                          color: track.color,
                          genreLabel: '卡带收藏',
                        })
                      }
                      className="tactile-btn touch-manipulation inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full bg-[#FF2E88] text-white border-2 border-[#0E1117] text-[11px] font-extrabold"
                    >
                      {isPlaying ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Play className="w-3 h-3 fill-current" />
                      )}
                      <span>{isPlaying ? '停止' : '试听'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleCartridge(card.id)}
                    className={`tactile-btn touch-manipulation flex-1 px-3 py-2 rounded-full border-2 border-[#0E1117] font-extrabold text-xs ${
                      isCollected
                        ? 'bg-[#9EF01A] text-[#0E1117]'
                        : 'bg-[#FAF8F3] text-[#0E1117] hover:bg-[#9EF01A]'
                    }`}
                  >
                    {isCollected ? '✓ 已插卡收藏' : '+ 打卡收录'}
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
