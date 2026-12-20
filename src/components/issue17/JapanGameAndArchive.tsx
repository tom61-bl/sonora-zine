import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  Disc3,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  JAPAN_TRACKS,
  SHIBUYA_OBI_CARDS,
  TOKYO_ROUTER_ROUNDS,
  TOKYO_SCENE_SLOTS,
  type TokyoSlotId,
} from './japanData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

const OBI_STORAGE_KEY = 'sonora-issue17-shibuya-obi-checkins';

export default function TokyoMoodRouter() {
  const playback = useStore(realTrackState);
  const [selectedSlots, setSelectedSlots] = useState<Record<string, TokyoSlotId>>({});
  const [checkedObis, setCheckedObis] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(OBI_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCheckedObis(parsed);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const toggleObi = (id: string) => {
    setCheckedObis((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(OBI_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const correctRounds = TOKYO_ROUTER_ROUNDS.filter(
    (round) => selectedSlots[round.id] === round.correctSlot
  );
  const answeredCount = Object.keys(selectedSlots).length;
  const score = correctRounds.length;

  return (
    <div className="space-y-16">
      {/* ==================== PART A: TOKYO ONE-DAY MOOD ROUTER GAME ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#1D4ED8] text-[#F8F5EE] font-mono-tech text-xs font-extrabold mb-2">
              PLAYABLE MINI-GAME · 东京一日行程配歌
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#14141F]">
              四盘未知磁带，放进东京的四个时刻
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#14141F] shadow-[4px_4px_0_#14141F] font-mono-tech text-xs sm:text-sm font-extrabold">
              <Award className="w-4 h-4 text-[#FF6B35]" />
              <span>
                已配对行程 {score} / {TOKYO_ROUTER_ROUNDS.length}
              </span>
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setSelectedSlots({})}
                className="tactile-btn p-2 rounded-full bg-[#F8F5EE] border-2 border-[#14141F] text-[#14141F] touch-manipulation"
                aria-label="重置东京一日配歌小游戏"
                title="重新开始"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 4 Time-of-Day Tokyo Itinerary Strip */}
        <div className="bg-[#14141F] text-[#F8F5EE] rounded-[1.8rem] p-4 sm:p-5 border-2 border-[#14141F] shadow-[7px_7px_0_#1D4ED8] mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold text-[#FF6B35] uppercase">
              <MapPin className="w-3.5 h-3.5" />
              TOKYO 24H SOUNDTRACK MAP · 东京时刻表
            </span>
            <span className="font-mono-tech text-[11px] text-[#F8F5EE]/75">
              {score === TOKYO_ROUTER_ROUNDS.length
                ? '四个时段的耳机原声全部就位，你的东京漫游片单已解锁'
                : '先点击每张磁带试听原声，再把它指派给最合拍的东京时刻'}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {TOKYO_SCENE_SLOTS.map((slot) => {
              const matchedRound = TOKYO_ROUTER_ROUNDS.find(
                (r) => r.correctSlot === slot.id && selectedSlots[r.id] === slot.id
              );
              const matchedTrack = matchedRound ? JAPAN_TRACKS[matchedRound.trackId] : null;
              return (
                <div
                  key={slot.id}
                  className={`rounded-2xl p-3 border-2 transition-all ${
                    matchedTrack
                      ? 'border-[#F8F5EE] -rotate-1 shadow-[3px_3px_0_#FF6B35]'
                      : 'border-dashed border-[#F8F5EE]/25 bg-[#1F2032]'
                  }`}
                  style={
                    matchedTrack
                      ? { backgroundColor: slot.color, color: slot.textColor }
                      : undefined
                  }
                >
                  <div className="font-mono-tech text-[10px] font-extrabold opacity-80">
                    {slot.timeLabel}
                  </div>
                  <div className="font-editorial font-black text-base mt-0.5">{slot.sceneName}</div>
                  <p className="text-[11px] leading-snug opacity-80 mt-1">
                    {matchedTrack ? `✓ ${matchedTrack.title}` : slot.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Playable Cassette Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TOKYO_ROUTER_ROUNDS.map((round) => {
            const track = JAPAN_TRACKS[round.trackId];
            const chosen = selectedSlots[round.id];
            const isCorrect = chosen === round.correctSlot;
            const isWrong = Boolean(chosen && chosen !== round.correctSlot);
            const isCurrent = playback.activeTrackId === track.id;
            const isPlaying = isCurrent && playback.status === 'playing';
            const isLoading = isCurrent && playback.status === 'loading';

            return (
              <div
                key={round.id}
                className="bg-white rounded-[1.75rem] p-5 border-2 border-[#14141F] shadow-[6px_6px_0_#14141F] flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#14141F] text-[#FF6B35] font-mono-tech text-[11px] font-extrabold">
                      {round.cassetteCode}
                    </span>
                    {chosen && (
                      <span
                        className={`inline-flex items-center gap-1 font-mono-tech text-xs font-extrabold ${
                          isCorrect ? 'text-[#1D4ED8]' : 'text-[#FF4DA6]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> 配对成功
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> 再听一遍气味
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      toggleRealTrack({
                        id: track.id,
                        title: isCorrect ? track.title : round.cassetteCode,
                        artist: isCorrect ? track.artist : '东京一日行程盲听磁带',
                        previewUrl: track.previewUrl,
                        color: track.color,
                        genreLabel: '东京配歌挑战',
                      })
                    }
                    className={`tactile-btn w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-extrabold text-sm border-2 border-[#14141F] touch-manipulation ${
                      isPlaying
                        ? 'bg-[#FF4DA6] text-[#14141F]'
                        : 'bg-[#1D4ED8] text-[#F8F5EE] hover:bg-[#14141F]'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        磁带装填中…
                      </>
                    ) : isPlaying ? (
                      <>
                        <Square className="w-4 h-4 fill-current" />
                        停止播放 · {Math.round(playback.currentTime)}s
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        播放这盘未知磁带
                      </>
                    )}
                  </button>

                  <p className="mt-3 text-xs sm:text-sm text-[#14141F]/75 leading-relaxed">
                    <Sparkles className="w-3.5 h-3.5 inline mr-1 text-[#FF6B35]" />
                    声音提示：{round.hint}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {TOKYO_SCENE_SLOTS.map((slot) => {
                    const isPicked = chosen === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() =>
                          setSelectedSlots((prev) => ({
                            ...prev,
                            [round.id]: slot.id,
                          }))
                        }
                        className={`tactile-btn px-3 py-2 rounded-xl border-2 border-[#14141F] text-left transition-all touch-manipulation ${
                          isPicked
                            ? isCorrect
                              ? 'bg-[#1D4ED8] text-[#F8F5EE]'
                              : 'bg-[#FF4DA6] text-[#14141F]'
                            : 'bg-[#F8F5EE] text-[#14141F] hover:bg-[#FF6B35]/20'
                        }`}
                      >
                        <div className="font-mono-tech text-[10px] opacity-80">
                          {slot.timeLabel}
                        </div>
                        <div className="font-editorial font-black text-xs sm:text-sm">
                          {slot.sceneName}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {isCorrect && (
                  <div className="p-3 rounded-xl bg-[#1D4ED8]/10 border border-[#1D4ED8] flex items-center gap-3">
                    <img
                      src={track.artworkUrl}
                      alt={track.title}
                      loading="lazy"
                      decoding="async"
                      width={96}
                      height={96}
                      className="w-11 h-11 rounded-lg border border-[#14141F] object-cover shrink-0"
                    />
                    <div className="text-xs leading-relaxed text-[#14141F]">
                      <div className="font-extrabold text-[#1D4ED8]">
                        {track.title} · {track.artist.split('·')[0].trim()}
                      </div>
                      <p className="mt-0.5">{round.revealNote}</p>
                    </div>
                  </div>
                )}

                {isWrong && (
                  <p className="text-xs font-bold text-[#14141F]/70">
                    这个时段的气氛略有出入，换一个东京场景再试试。
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== PART B: 6 SHIBUYA OBI-STRIP VINYL CHECK-IN CARDS ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FF6B35] text-[#14141F] border-2 border-[#14141F] font-mono-tech text-xs font-extrabold mb-2">
              SHIBUYA OBI-STRIP ARCHIVE · 6 VINYL CHECK-INS
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl text-[#14141F]">
              涩谷唱片行腰封打卡墙
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#14141F] text-[#F8F5EE] font-mono-tech text-xs font-extrabold">
            <Disc3 className="w-4 h-4 text-[#FF4DA6]" />
            <span>
              已盖章收藏 {checkedObis.length} / {SHIBUYA_OBI_CARDS.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SHIBUYA_OBI_CARDS.map((card) => {
            const track = JAPAN_TRACKS[card.trackId];
            const stamped = checkedObis.includes(card.id);

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => toggleObi(card.id)}
                className={`tactile-btn text-left rounded-[1.5rem] border-2 border-[#14141F] overflow-hidden flex transition-all touch-manipulation ${
                  stamped
                    ? 'bg-[#14141F] text-[#F8F5EE] shadow-[6px_6px_0_#FF4DA6]'
                    : 'bg-white text-[#14141F] shadow-[5px_5px_0_#14141F] hover:-translate-y-0.5'
                }`}
              >
                {/* Authentic Japanese Obi Strip */}
                <div
                  className="w-16 shrink-0 p-2.5 flex flex-col justify-between items-center text-center border-r-2 border-[#14141F]"
                  style={{ backgroundColor: card.obiColor, color: card.obiText }}
                >
                  <span className="font-mono-tech text-[9px] font-extrabold tracking-tight">
                    {card.catalogNo}
                  </span>
                  <span className="font-editorial font-black text-xs leading-tight my-2">
                    {card.obiTitle}
                  </span>
                  <span className="font-mono-tech text-[10px] font-extrabold">{card.priceYen}</span>
                </div>

                {/* Vinyl Sleeve Content */}
                <div className="p-4 flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] opacity-70">{card.sideTag}</div>
                      <div className="font-editorial font-black text-base truncate mt-0.5">
                        {track.title}
                      </div>
                    </div>
                    <img
                      src={track.artworkUrl}
                      alt={track.title}
                      loading="lazy"
                      decoding="async"
                      width={96}
                      height={96}
                      className="w-11 h-11 rounded-lg border border-[#14141F] object-cover shrink-0"
                    />
                  </div>

                  <p className="text-[11px] leading-snug opacity-80 mt-2">{card.obiCopy}</p>

                  <div className="mt-3 pt-2 border-t border-dashed border-current/25 flex items-center justify-between font-mono-tech text-[11px] font-extrabold">
                    <span>{track.year}</span>
                    <span className={stamped ? 'text-[#FF4DA6]' : 'text-[#1D4ED8]'}>
                      {stamped ? '● 已收入唱片袋' : '+ 盖章打卡'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
