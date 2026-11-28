import React, { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  markSourceStopped,
  playBassNote,
  playDrum,
  playToneVoice,
  registerStopHandler,
} from '../lib/audioEngine';

interface VersionSpec {
  id: 'A' | 'B' | 'C';
  title: string;
  sub: string;
  color: string;
  metrics: { harmony: number; groove: number; drama: number };
  quip: string;
}

const VERSIONS: VersionSpec[] = [
  {
    id: 'A',
    title: 'A · 素颜原味',
    sub: '单钢琴三和弦',
    color: '#1D4ED8',
    metrics: { harmony: 30, groove: 32, drama: 28 },
    quip: '剥去一切特效，干干净净，直白可爱但信息量很快听完。',
  },
  {
    id: 'B',
    title: 'B · 爵士微醺',
    sub: '电钢九和弦 + Swing 鼓',
    color: '#9333EA',
    metrics: { harmony: 94, groove: 86, drama: 58 },
    quip: '播放中无缝切过来！九和弦 + 轻踩镲瞬间把你丢进午夜蓝调酒吧。',
  },
  {
    id: 'C',
    title: 'C · 交响史诗',
    sub: '铜管弦乐 + 定音鼓',
    color: '#D93829',
    metrics: { harmony: 76, groove: 82, drama: 98 },
    quip: '加上大提琴低音和定音鼓，同一段小调瞬间变成电影终局大片！',
  },
];

const PHRASE = [
  { mel: 'E5', bass: 'C2', tri: ['C4', 'E4', 'G4'], jazz: ['C4', 'E4', 'G4', 'B4', 'D5'] },
  { mel: 'G5', bass: 'C2', tri: ['C4', 'E4', 'G4'], jazz: ['C4', 'E4', 'G4', 'B4', 'D5'] },
  { mel: 'A5', bass: 'A2', tri: ['A3', 'C4', 'E4'], jazz: ['A3', 'C4', 'E4', 'G4', 'B4'] },
  { mel: 'G5', bass: 'A2', tri: ['A3', 'C4', 'E4'], jazz: ['A3', 'C4', 'E4', 'G4', 'B4'] },
  { mel: 'F5', bass: 'F2', tri: ['F3', 'A3', 'C4'], jazz: ['F3', 'A3', 'C4', 'E4', 'G4'] },
  { mel: 'E5', bass: 'F2', tri: ['F3', 'A3', 'C4'], jazz: ['F3', 'A3', 'C4', 'E4', 'G4'] },
  { mel: 'D5', bass: 'G2', tri: ['G3', 'B3', 'D4'], jazz: ['G3', 'F4', 'A4', 'B4', 'E5'] },
  { mel: 'C5', bass: 'G2', tri: ['G3', 'B3', 'D4'], jazz: ['G3', 'F4', 'A4', 'B4', 'E5'] },
];

const SOURCE_ID = 'ab-compare-player';

export default function ABComparePlayer() {
  const [version, setVersion] = useState<'A' | 'B' | 'C'>('A');
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(-1);

  const versionRef = useRef<'A' | 'B' | 'C'>('A');
  const playingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const idxRef = useRef(0);

  versionRef.current = version;

  const stopLoop = () => {
    playingRef.current = false;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
    setStep(-1);
    markSourceStopped(SOURCE_ID);
  };

  useEffect(() => {
    const off = registerStopHandler(SOURCE_ID, () => {
      playingRef.current = false;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setIsPlaying(false);
      setStep(-1);
    });
    return () => {
      stopLoop();
      off();
    };
  }, []);

  const tick = () => {
    if (!playingRef.current) return;
    const i = idxRef.current % PHRASE.length;
    setStep(i);
    const p = PHRASE[i];
    const v = versionRef.current;

    if (v === 'A') {
      playToneVoice(p.mel, 'piano', 0, 0.34, 0.85);
      if (i % 2 === 0) playToneVoice(p.tri, 'piano', 0, 0.65, 0.7);
    } else if (v === 'B') {
      playToneVoice(p.mel, 'rhodes', 0, 0.42, 0.85);
      if (i % 2 === 0) {
        playToneVoice(p.jazz, 'rhodes', 0, 0.72, 0.78);
        playBassNote(p.bass, 0, 0.7, 0.75);
      }
      playDrum('hihat');
      if (i % 4 === 2) playDrum('snare');
    } else {
      playToneVoice(p.mel, 'violin', 0, 0.48, 0.92);
      playToneVoice(p.mel, 'brass', 0, 0.42, 0.8);
      if (i % 2 === 0) {
        playToneVoice(p.tri, 'strings', 0, 0.82, 0.85);
        playBassNote(p.bass, 0, 0.82, 0.9);
        playDrum('timpani');
      }
      if (i % 4 === 2) playDrum('clap');
    }

    idxRef.current = (i + 1) % PHRASE.length;
    const delay = v === 'B' ? (i % 2 === 0 ? 470 : 340) : 400;
    timerRef.current = window.setTimeout(tick, delay);
  };

  const togglePlay = async () => {
    if (playingRef.current) {
      stopLoop();
      return;
    }
    await ensureAudioUnlocked();
    playingRef.current = true;
    idxRef.current = 0;
    setIsPlaying(true);
    const cur = VERSIONS.find((x) => x.id === versionRef.current)!;
    activateSource(SOURCE_ID, { label: `A/B/C 盲听 · ${cur.title}`, emotion: 'COMPARE', color: cur.color });
    tick();
  };

  const selectVersion = async (vId: 'A' | 'B' | 'C') => {
    setVersion(vId);
    versionRef.current = vId;
    const cur = VERSIONS.find((x) => x.id === vId)!;
    await ensureAudioUnlocked();
    if (!playingRef.current) {
      playingRef.current = true;
      idxRef.current = 0;
      setIsPlaying(true);
      tick();
    }
    activateSource(SOURCE_ID, { label: `A/B/C 盲听 · ${cur.title}`, emotion: 'COMPARE', color: cur.color });
  };

  const cur = VERSIONS.find((x) => x.id === version)!;

  // 3-Axis Radar Chart Geometry (Wider viewBox so labels never clip on mobile!)
  const cx = 135;
  const cy = 112;
  const R = 74;
  const axisPoint = (angleDeg: number, pct: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const dist = (pct / 100) * R;
    return `${(cx + Math.cos(rad) * dist).toFixed(1)},${(cy + Math.sin(rad) * dist).toFixed(1)}`;
  };
  const radarPoly = [
    axisPoint(0, cur.metrics.harmony),
    axisPoint(120, cur.metrics.groove),
    axisPoint(240, cur.metrics.drama),
  ].join(' ');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
      {/* Left: Morphing 3-Axis Radar SVG Chart */}
      <div className="lg:col-span-5 bg-white/75 backdrop-blur-sm rounded-3xl p-4 sm:p-5 flex flex-col items-center shadow-lg">
        <div className="font-mono-tech text-[11px] font-bold tracking-widest text-[#524F49] mb-1">
          SONIC RADAR · 编曲三维雷达图
        </div>
        <svg viewBox="0 0 270 212" className="w-60 h-48 sm:w-64 sm:h-52">
          {[33, 66, 100].map((lvl) => (
            <polygon
              key={lvl}
              points={[axisPoint(0, lvl), axisPoint(120, lvl), axisPoint(240, lvl)].join(' ')}
              fill="none"
              stroke="#171717"
              strokeOpacity="0.14"
              strokeWidth="1.2"
            />
          ))}
          {[0, 120, 240].map((deg) => {
            const [x2, y2] = axisPoint(deg, 100).split(',');
            return <line key={deg} x1={cx} y1={cy} x2={x2} y2={y2} stroke="#171717" strokeOpacity="0.15" />;
          })}

          {/* Dynamic Version Radar Polygon */}
          <polygon
            points={radarPoly}
            fill={cur.color}
            fillOpacity="0.32"
            stroke={cur.color}
            strokeWidth="3"
            strokeLinejoin="round"
            style={{ transition: 'all 360ms ease' }}
          />

          <text x={cx} y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill="#171717">
            和声色彩 {cur.metrics.harmony}
          </text>
          <text x="225" y="176" textAnchor="middle" fontSize="12" fontWeight="800" fill="#171717">
            律动 {cur.metrics.groove}
          </text>
          <text x="45" y="176" textAnchor="middle" fontSize="12" fontWeight="800" fill="#171717">
            张力 {cur.metrics.drama}
          </text>
        </svg>

        {/* Live 8-Beat Progress Dots */}
        <div className="flex items-center gap-1.5 mt-1">
          {PHRASE.map((_, i) => (
            <span
              key={i}
              className="w-2.5 h-2.5 rounded-full transition-all"
              style={{
                backgroundColor: step === i ? cur.color : 'rgba(23,23,23,0.16)',
                transform: step === i ? 'scale(1.35)' : 'scale(1)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Right: Seamless A/B/C Tactile Switchers */}
      <div className="lg:col-span-7 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <span className="font-hand text-2xl text-[#D93829]">直接点 A / B / C 无缝切换听感 →</span>
          <button
            type="button"
            onClick={togglePlay}
            className="tactile-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono-tech font-bold text-white cursor-pointer shadow-md"
            style={{ backgroundColor: cur.color }}
          >
            {isPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? '停止对比' : '循环播放'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {VERSIONS.map((v) => {
            const active = v.id === version;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => selectVersion(v.id)}
                className={`tactile-btn p-4 rounded-2xl text-left cursor-pointer shadow-md transition-all ${
                  active ? '-translate-y-1 scale-[1.03]' : 'bg-white/75 hover:bg-white'
                }`}
                style={active ? { backgroundColor: v.color, color: '#FFFFFF' } : { color: '#171717' }}
              >
                <div className="font-extrabold text-base">{v.title}</div>
                <div className={`text-xs mt-1 ${active ? 'text-white/90' : 'text-[#524F49]'}`}>{v.sub}</div>
              </button>
            );
          })}
        </div>

        <p className="bg-white/70 rounded-2xl px-4 py-3 text-sm sm:text-base text-[#171717] leading-relaxed">
          {cur.quip}
        </p>
      </div>
    </div>
  );
}
