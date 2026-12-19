import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  CheckCircle2,
  XCircle,
  Award,
  Ticket,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import {
  ARCHETYPE_OPTIONS,
  LIVEHOUSE_TICKETS,
  RIFF_GAME_ROUNDS,
  ROCK_TRACKS,
  type RockArchetypeId,
} from './rockData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

const TICKET_STORAGE_KEY = 'sonora-issue13-livehouse-tickets';

export default function RiffOrChordGame() {
  const playback = useStore(realTrackState);
  const [answers, setAnswers] = useState<Record<string, RockArchetypeId>>({});
  const [checkedTickets, setCheckedTickets] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(TICKET_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCheckedTickets(parsed);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const toggleTicket = (id: string) => {
    setCheckedTickets((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(TICKET_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const unlockedStickers = RIFF_GAME_ROUNDS.filter(
    (round) => answers[round.id] === round.correctArchetype
  );
  const answeredCount = Object.keys(answers).length;
  const score = unlockedStickers.length;

  return (
    <div className="space-y-16">
      {/* ==================== PART A: RIFF OR CHORD BLIND-LISTENING GAME ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#18181B] text-[#F59F00] font-mono-tech text-xs font-extrabold mb-2">
              BLIND LISTENING GAME · 4 REAL CLIPS
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#18181B]">
              盲听辨音：解锁复古单块贴纸
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#18181B] shadow-[4px_4px_0_#18181B] font-mono-tech text-xs sm:text-sm font-extrabold">
              <Award className="w-4 h-4 text-[#C92A2A]" />
              <span>
                已解锁贴纸 {score} / {RIFF_GAME_ROUNDS.length}
              </span>
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="tactile-btn p-2 rounded-full bg-[#F7F4EC] border-2 border-[#18181B] text-[#18181B] touch-manipulation"
                aria-label="重新开始盲听挑战"
                title="重新开始"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Sticker Pedalboard Tray */}
        <div className="bg-[#18181B] text-[#F7F4EC] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#18181B] shadow-[6px_6px_0_#C92A2A] mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono-tech text-[11px] font-extrabold text-[#F59F00] uppercase">
              PEDALBOARD STICKER CASE · 效果器贴纸盒
            </span>
            <span className="font-mono-tech text-[11px] text-[#F7F4EC]/70">
              {score === RIFF_GAME_ROUNDS.length
                ? '全套贴纸集齐，你的耳朵已经通过试音！'
                : '每听对一题，立刻点亮一枚限量复古贴纸'}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {RIFF_GAME_ROUNDS.map((round) => {
              const unlocked = answers[round.id] === round.correctArchetype;
              return (
                <div
                  key={round.id}
                  className={`rounded-xl p-3 border-2 transition-all ${
                    unlocked
                      ? 'border-[#F59F00] -rotate-1 shadow-[3px_3px_0_#F59F00]'
                      : 'border-dashed border-[#F7F4EC]/25 bg-[#27272A]/60 text-[#F7F4EC]/40'
                  }`}
                  style={
                    unlocked
                      ? {
                          backgroundColor: round.stickerColor,
                          color: round.stickerTextColor,
                        }
                      : undefined
                  }
                >
                  <div className="font-mono-tech text-[10px] font-extrabold tracking-wider">
                    {round.stickerCode}
                  </div>
                  <div className="font-editorial font-black text-xs sm:text-sm mt-0.5">
                    {unlocked ? round.stickerTitle : '待解锁贴纸'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Blind-Listening Rounds */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {RIFF_GAME_ROUNDS.map((round) => {
            const track = ROCK_TRACKS[round.trackId];
            const picked = answers[round.id];
            const isAnswered = Boolean(picked);
            const isCorrect = picked === round.correctArchetype;
            const isCurrent = track && playback.activeTrackId === track.id;
            const isPlaying = isCurrent && playback.status === 'playing';
            const isLoading = isCurrent && playback.status === 'loading';

            return (
              <div
                key={round.id}
                className="bg-white text-[#18181B] rounded-[2rem] p-5 sm:p-6 border-2 border-[#18181B] shadow-[7px_7px_0_#18181B] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#18181B] text-[#F59F00]">
                      {round.roundNumber}
                    </span>

                    {track && (
                      <button
                        type="button"
                        onClick={() =>
                          toggleRealTrack({
                            id: track.id,
                            title: isAnswered ? track.title : `盲听线索 ${round.roundNumber}`,
                            artist: isAnswered ? track.artist : '猜猜它属于哪类技法',
                            previewUrl: track.previewUrl,
                            color: track.color,
                            genreLabel: '盲听挑战',
                          })
                        }
                        className={`tactile-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-[#18181B] font-mono-tech text-xs font-extrabold touch-manipulation ${
                          isPlaying
                            ? 'bg-[#C92A2A] text-[#F7F4EC]'
                            : 'bg-[#F59F00] text-[#18181B]'
                        }`}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" /> 加载中
                          </>
                        ) : isPlaying ? (
                          <>
                            <Square className="w-3 h-3 fill-current" /> 停止试听
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" /> 播放盲听原声
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-[#18181B]/80 mb-4 leading-relaxed">
                    {round.hint}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                    {ARCHETYPE_OPTIONS.map((opt) => {
                      const isThisPicked = picked === opt.id;
                      const isThisCorrect = opt.id === round.correctArchetype;

                      let btnStyle =
                        'bg-[#F7F4EC] text-[#18181B] border-[#18181B] hover:bg-[#F59F00]/25';
                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle = 'bg-[#18181B] text-[#F59F00] border-[#18181B]';
                        } else if (isThisPicked) {
                          btnStyle = 'bg-[#C92A2A] text-[#F7F4EC] border-[#18181B]';
                        } else {
                          btnStyle =
                            'bg-[#F7F4EC]/50 text-[#18181B]/45 border-[#18181B]/25';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [round.id]: opt.id }))
                          }
                          className={`tactile-btn text-left p-3 rounded-xl border-2 transition-all touch-manipulation ${btnStyle}`}
                        >
                          <div className="font-editorial font-black text-sm leading-tight">
                            {opt.label}
                          </div>
                          <div className="font-mono-tech text-[10px] opacity-80 mt-0.5">
                            {opt.shortDesc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isAnswered && track && (
                  <div
                    className={`rounded-2xl p-3.5 border-2 border-[#18181B] text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-[#F59F00]/25 text-[#18181B]'
                        : 'bg-[#C92A2A]/12 text-[#18181B]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-extrabold mb-1.5">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-[#18181B] shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#C92A2A] shrink-0" />
                      )}
                      <span>
                        {isCorrect
                          ? `判断准确 · 已解锁「${round.stickerTitle}」`
                          : '差了一点，听听揭晓解析'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 mt-2">
                      <img
                        src={track.artworkUrl}
                        alt={track.title}
                        loading="lazy"
                        decoding="async"
                        width={96}
                        height={96}
                        className="w-10 h-10 rounded-lg border border-[#18181B] object-cover shrink-0"
                      />
                      <p className="text-[#18181B]/90">{round.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== PART B: 6 LIVEHOUSE TICKET CHECK-IN CARDS ==================== */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#C92A2A] text-[#F7F4EC] font-mono-tech text-xs font-extrabold mb-2">
              LIVEHOUSE STUB ARCHIVE · 6 LEGENDARY GIGS
            </span>
            <h3 className="font-editorial font-black text-3xl sm:text-5xl text-[#18181B]">
              传奇现场票根打卡墙
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#18181B] text-[#F59F00] font-mono-tech text-xs sm:text-sm font-extrabold">
            <Ticket className="w-4 h-4" />
            <span>
              已检票入场 {checkedTickets.length} / {LIVEHOUSE_TICKETS.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LIVEHOUSE_TICKETS.map((ticket) => {
            const stamped = checkedTickets.includes(ticket.id);
            return (
              <button
                key={ticket.id}
                type="button"
                onClick={() => toggleTicket(ticket.id)}
                className={`tactile-btn relative text-left rounded-[1.6rem] p-5 border-2 border-[#18181B] transition-all touch-manipulation ${
                  stamped
                    ? 'bg-[#18181B] text-[#F7F4EC] shadow-[6px_6px_0_#C92A2A] -rotate-1'
                    : 'bg-white text-[#18181B] shadow-[5px_5px_0_#18181B] hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b-2 border-dashed border-current/25">
                  <span
                    className="px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-extrabold border border-[#18181B]"
                    style={{
                      backgroundColor: ticket.color,
                      color: ticket.textColor,
                    }}
                  >
                    {ticket.year} · {ticket.city}
                  </span>
                  <span className="font-mono-tech text-[10px] font-bold opacity-70">
                    {ticket.seatCode}
                  </span>
                </div>

                <div className="font-editorial font-black text-xl leading-tight">
                  {ticket.venue}
                </div>
                <div
                  className={`font-mono-tech text-xs font-extrabold mt-1 ${
                    stamped ? 'text-[#F59F00]' : 'text-[#C92A2A]'
                  }`}
                >
                  LIVE: {ticket.band}
                </div>
                <p
                  className={`text-xs leading-relaxed mt-2.5 ${
                    stamped ? 'text-[#F7F4EC]/80' : 'text-[#18181B]/75'
                  }`}
                >
                  {ticket.vibe}
                </p>

                <div className="mt-4 pt-2.5 border-t border-dashed border-current/20 flex items-center justify-between font-mono-tech text-[11px] font-extrabold">
                  <span>{stamped ? 'ADMITTED · 已盖章入场' : '点击检票打卡'}</span>
                  <Sparkles
                    className={`w-4 h-4 ${
                      stamped ? 'text-[#F59F00]' : 'opacity-30'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
