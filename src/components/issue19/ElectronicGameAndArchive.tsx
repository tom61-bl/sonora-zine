import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  Play,
  Square,
  Loader2,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Gauge,
  Ticket,
} from 'lucide-react';
import {
  BPM_SORT_ROUNDS,
  BPM_ZONES,
  CLUB_WRISTBANDS,
  ELECTRONIC_TRACKS,
  type BpmZoneId,
} from './electronicData';
import { realTrackState, toggleRealTrack } from '../issue03/realAudioPlayer';

function DrumPatternStrip({ zoneId }: { zoneId: BpmZoneId }) {
  const zone = BPM_ZONES.find((z) => z.id === zoneId);
  if (!zone) return null;

  const rows: { label: string; steps: number[]; activeBg: string }[] = [
    { label: 'KICK', steps: zone.kick, activeBg: '#FF006E' },
    { label: 'SNARE', steps: zone.snare, activeBg: '#B8F200' },
    { label: 'HI-HAT', steps: zone.hat, activeBg: '#38BDF8' },
  ];

  return (
    <div className="mt-3 bg-[#06283D] text-[#F1F3F5] rounded-2xl p-3.5 border border-[#06283D]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <span className="font-mono-tech text-[11px] font-extrabold text-[#B8F200]">
          16-STEP DRUM GRID · {zone.label} ({zone.bpmBadge})
        </span>
        <span className="text-[11px] text-white/75">{zone.drumCaption}</span>
      </div>

      <div className="space-y-1.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center gap-2">
            <span className="w-11 shrink-0 font-mono-tech text-[10px] font-bold text-white/70">
              {row.label}
            </span>
            <div className="grid grid-cols-[repeat(16,minmax(0,1fr))] gap-[2px] sm:gap-1 flex-1 min-w-0">
              {row.steps.map((hit, idx) => (
                <div
                  key={idx}
                  className={`h-4 rounded-[3px] border ${
                    idx % 4 === 0 ? 'border-white/40' : 'border-white/15'
                  }`}
                  style={{
                    backgroundColor: hit ? row.activeBg : 'rgba(255,255,255,0.06)',
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BpmGenreSorter() {
  const playback = useStore(realTrackState);
  const [answers, setAnswers] = useState<Record<string, BpmZoneId>>({});
  const [checkedBands, setCheckedBands] = useState<Record<string, boolean>>({
    'wb-warehouse': true,
  });

  const answeredCount = Object.keys(answers).length;
  const correctCount = BPM_SORT_ROUNDS.filter((r) => answers[r.id] === r.zoneId).length;
  const bandCount = Object.values(checkedBands).filter(Boolean).length;

  const handleSelect = (roundId: string, zoneId: BpmZoneId) => {
    setAnswers((prev) => ({ ...prev, [roundId]: zoneId }));
  };

  const resetGame = () => {
    setAnswers({});
  };

  const toggleBand = (id: string) => {
    setCheckedBands((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-12">
      {/* ==================== PART A: 90-175 BPM DANCEFLOOR SORTER ==================== */}
      <div>
        <div className="relative mb-6">
          <div className="font-display font-extrabold text-[14vw] sm:text-[7.5rem] leading-[0.85] tracking-tighter text-[#06283D]/10 select-none">
            90–175 BPM
          </div>
          <div className="flex flex-wrap items-center gap-3 -mt-4 sm:-mt-8">
            <span className="px-3.5 py-1 rounded-full bg-[#06283D] text-[#B8F200] font-mono-tech text-xs font-extrabold">
              PART 05 · 舞池速度标尺挑战
            </span>
            <h2 className="font-editorial font-black text-3xl sm:text-5xl text-[#06283D]">
              听四段真声，把它们放回对应的 BPM 坐标
            </h2>
          </div>
        </div>

        {/* Speedometer Ruler Legend */}
        <div className="bg-[#06283D] text-[#F1F3F5] rounded-[1.75rem] p-4 sm:p-5 border-2 border-[#06283D] shadow-[6px_6px_0_#B8F200] mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-extrabold text-[#B8F200]">
              <Gauge className="w-4 h-4" />
              BPM 速度标尺 · 从深夜心跳到高速碎拍
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-xs font-bold text-white/85">
                已完成 {answeredCount}/4 · 答对 {correctCount}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={resetGame}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-mono-tech font-bold"
                >
                  <RotateCcw className="w-3 h-3" /> 重来
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {BPM_ZONES.map((z) => (
              <div
                key={z.id}
                className="rounded-xl p-2.5 border border-white/15 bg-white/6"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-extrabold text-xs text-[#B8F200]">{z.label}</span>
                  <span className="font-mono-tech text-[10px] text-white/75">{z.bpmBadge}</span>
                </div>
                <p className="text-[11px] text-white/70 mt-0.5">{z.vibe}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Playable Blind Listening Rounds */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {BPM_SORT_ROUNDS.map((round, idx) => {
            const track = ELECTRONIC_TRACKS[round.trackId];
            if (!track) return null;

            const chosen = answers[round.id];
            const isAnswered = Boolean(chosen);
            const isCorrect = chosen === round.zoneId;

            const isCurrent = playback.activeTrackId === track.id;
            const isPlaying = isCurrent && playback.status === 'playing';
            const isLoading = isCurrent && playback.status === 'loading';

            return (
              <div
                key={round.id}
                className="bg-white rounded-[1.75rem] p-5 border-2 border-[#06283D] shadow-[6px_6px_0_#06283D] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#06283D] text-[#B8F200] font-mono-tech text-[11px] font-extrabold">
                      CLIP 0{idx + 1} · 真实母带盲听
                    </span>
                    {isAnswered && (
                      <span
                        className={`inline-flex items-center gap-1 font-mono-tech text-xs font-extrabold ${
                          isCorrect ? 'text-emerald-700' : 'text-[#FF006E]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> 归位正确
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> 再听鼓点速度
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  {/* Play Blind Track Button */}
                  <button
                    type="button"
                    onClick={() =>
                      toggleRealTrack({
                        id: track.id,
                        title: isAnswered ? track.title : `舞池盲听片段 #0${idx + 1}`,
                        artist: isAnswered ? track.artist : 'SONORA BPM 标尺挑战',
                        previewUrl: track.previewUrl,
                        color: '#FF006E',
                        genreLabel: '盲听挑战',
                      })
                    }
                    className={`tactile-btn w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-extrabold text-xs sm:text-sm border-2 border-[#06283D] mb-3 touch-manipulation ${
                      isPlaying
                        ? 'bg-[#FF006E] text-white'
                        : 'bg-[#B8F200] text-[#06283D]'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        载入真声片段…
                      </>
                    ) : isPlaying ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        停止试听 · {Math.floor(playback.currentTime)}s
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        播放片段 0{idx + 1}（盲听判断 BPM）
                      </>
                    )}
                  </button>

                  <p className="text-xs text-[#06283D]/75 mb-3">
                    听感提示：{round.clue}
                  </p>

                  {/* 4 Zone Choice Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    {BPM_ZONES.map((z) => {
                      const picked = chosen === z.id;
                      const isRightZone = z.id === round.zoneId;
                      let btnStyle = 'bg-[#F1F3F5] text-[#06283D] border-[#06283D]/35 hover:border-[#06283D]';
                      if (isAnswered && isRightZone) {
                        btnStyle = 'bg-[#B8F200] text-[#06283D] border-[#06283D] font-extrabold';
                      } else if (picked && !isRightZone) {
                        btnStyle = 'bg-[#FF006E] text-white border-[#06283D] font-extrabold';
                      }

                      return (
                        <button
                          key={z.id}
                          type="button"
                          onClick={() => handleSelect(round.id, z.id)}
                          className={`px-3 py-2 rounded-xl border-2 text-left transition-all touch-manipulation ${btnStyle}`}
                        >
                          <div className="text-xs font-extrabold">{z.label}</div>
                          <div className="font-mono-tech text-[10px] opacity-80">{z.bpmBadge}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Reveal Identity + 16-Step Drum Pattern */}
                {isAnswered && (
                  <div className="mt-4 pt-3 border-t border-dashed border-[#06283D]/25">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={track.artworkUrl}
                        alt={track.title}
                        loading="lazy"
                        decoding="async"
                        width={96}
                        height={96}
                        className="w-10 h-10 rounded-lg border border-[#06283D] object-cover shrink-0"
                      />
                      <p className="text-xs leading-relaxed text-[#06283D]/90 font-medium">
                        {round.revealNote}
                      </p>
                    </div>
                    <DrumPatternStrip zoneId={round.zoneId} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== PART B: 6 CLUB & FESTIVAL WRISTBAND CHECK-IN ==================== */}
      <div className="bg-[#06283D] text-[#F1F3F5] rounded-[2rem] p-5 sm:p-7 border-2 border-[#06283D] shadow-[8px_8px_0_#FF006E]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-extrabold text-[#B8F200] tracking-wider uppercase">
              <Ticket className="w-4 h-4" />
              CLUB WRISTBAND ARCHIVE · 六枚舞池入场手环
            </div>
            <h3 className="font-editorial font-black text-2xl sm:text-3xl mt-1">
              点亮你最想走进去的六座电子现场
            </h3>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-[#B8F200] text-[#06283D] font-mono-tech text-xs font-extrabold">
            已佩戴 {bandCount} / {CLUB_WRISTBANDS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CLUB_WRISTBANDS.map((wb) => {
            const active = Boolean(checkedBands[wb.id]);
            return (
              <button
                key={wb.id}
                type="button"
                onClick={() => toggleBand(wb.id)}
                className={`text-left rounded-2xl border-2 p-4 transition-all touch-manipulation relative overflow-hidden ${
                  active
                    ? 'bg-[#F1F3F5] text-[#06283D] border-[#B8F200] shadow-[4px_4px_0_#B8F200]'
                    : 'bg-white/6 text-[#F1F3F5] border-white/20 hover:border-[#B8F200]'
                }`}
              >
                {/* Woven wristband top stripe */}
                <div
                  className="h-2 -mx-4 -mt-4 mb-3"
                  style={{ backgroundColor: wb.color }}
                />

                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono-tech text-[10px] font-extrabold tracking-widest opacity-75">
                    {wb.serial} · {wb.era}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full font-mono-tech text-[10px] font-extrabold"
                    style={{ backgroundColor: wb.color, color: wb.textColor }}
                  >
                    {active ? '已佩戴 ✓' : wb.bpmTag}
                  </span>
                </div>

                <div className="font-display font-extrabold text-base sm:text-lg leading-tight">
                  {wb.venue}
                </div>
                <div className={`font-mono-tech text-[11px] mt-0.5 mb-2 ${active ? 'text-[#FF006E] font-bold' : 'text-[#B8F200]'}`}>
                  {wb.city}
                </div>
                <p className={`text-xs leading-relaxed ${active ? 'text-[#06283D]/85' : 'text-white/75'}`}>
                  {wb.story}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
