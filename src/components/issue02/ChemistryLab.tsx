import React, { useEffect, useRef, useState } from 'react';
import { Play, Square, Sparkles, Loader2 } from 'lucide-react';
import {
  activateSource,
  ensureAudioUnlocked,
  playToneVoice,
  preloadInstruments,
  registerStopHandler,
  markSourceStopped,
  type TimbreType,
} from '../../lib/audioEngine';

interface AlchemyOption {
  id: TimbreType;
  name: string;
  color: string;
  bright: number;
  warm: number;
  edge: number;
  octave: number;
}

const LEAD_POOL: AlchemyOption[] = [
  { id: 'violin', name: '🎻 小提琴', color: '#8F262E', bright: 88, warm: 76, edge: 68, octave: 4 },
  { id: 'cello', name: '🎻 大提琴', color: '#4E221D', bright: 42, warm: 96, edge: 52, octave: 3 },
  { id: 'flute', name: '🎷 长笛', color: '#477471', bright: 92, warm: 58, edge: 26, octave: 4 },
  { id: 'oboe', name: '🎷 双簧管', color: '#2D4D33', bright: 72, warm: 66, edge: 74, octave: 4 },
  { id: 'trumpet', name: '🎺 小号', color: '#C28F2C', bright: 94, warm: 55, edge: 88, octave: 4 },
  { id: 'distortion_guitar', name: '⚡ 失真电吉他', color: '#632524', bright: 84, warm: 45, edge: 98, octave: 3 },
  { id: 'celesta', name: '✨ 钢片琴', color: '#5C7C9E', bright: 96, warm: 62, edge: 18, octave: 5 },
  { id: 'guqin', name: '🎋 东方古琴', color: '#1D3840', bright: 52, warm: 82, edge: 36, octave: 4 },
];

const ACCOMP_POOL: AlchemyOption[] = [
  { id: 'piano', name: '🎹 施坦威钢琴', color: '#1B3252', bright: 70, warm: 88, edge: 42, octave: 3 },
  { id: 'harp', name: '🪄 古典竖琴', color: '#7D4B43', bright: 82, warm: 78, edge: 22, octave: 3 },
  { id: 'strings', name: '🎻 交响弦乐群', color: '#6E2034', bright: 68, warm: 92, edge: 56, octave: 3 },
  { id: 'acoustic_guitar', name: '🎸 原声木吉他', color: '#9E5A32', bright: 66, warm: 85, edge: 48, octave: 3 },
  { id: 'electric_bass', name: '🎸 电贝斯', color: '#3B2020', bright: 28, warm: 82, edge: 76, octave: 2 },
  { id: 'djembe', name: '🥁 非洲鼓', color: '#874329', bright: 55, warm: 72, edge: 88, octave: 4 },
  { id: 'timpani', name: '🥁 交响定音鼓', color: '#46223C', bright: 32, warm: 70, edge: 92, octave: 2 },
];

interface Recipe {
  id: string;
  title: string;
  lead: TimbreType;
  accomp: TimbreType;
  bonus?: TimbreType;
  verdict: string;
}

const RECIPES: Recipe[] = [
  { id: 'r1', title: '大提琴 × 施坦威钢琴', lead: 'cello', accomp: 'piano', verdict: '秋日壁炉般的深情倾诉——勃拉姆斯与古典室内乐最催泪的黄金组合。' },
  { id: 'r2', title: '长笛 × 古典竖琴', lead: 'flute', accomp: 'harp', verdict: '德彪西式的水光与仙境！银色气流落在竖琴涟漪上，瞬间失重漂浮。' },
  { id: 'r3', title: '失真电吉他 × 交响弦乐', lead: 'distortion_guitar', accomp: 'strings', bonus: 'timpani', verdict: '前卫摇滚与史诗电影核爆！金属电流撕开丝绒弦乐，像 Queen 与 Pink Floyd 降临。' },
  { id: 'r4', title: '小提琴 × 木吉他 × 贝斯', lead: 'violin', accomp: 'acoustic_guitar', bonus: 'electric_bass', verdict: '民谣摇滚的田园诗意！原声木质共振加上稳健电贝斯，温暖又自由。' },
  { id: 'r5', title: '小号 × 电贝斯 × 非洲鼓', lead: 'trumpet', accomp: 'djembe', bonus: 'electric_bass', verdict: 'Jazz-Funk 部落派对！鎏金铜管遇上西非心跳与弹跳贝斯，根本坐不住！' },
  { id: 'r6', title: '钢片琴 × 古典竖琴', lead: 'celesta', accomp: 'harp', verdict: '《胡桃夹子》魔法星光夜——纯净高频泛音交织出冬夜下雪的童话感。' },
];

const DUET_MELODY = ['E4', 'G4', 'A4', 'B4', 'C5', 'B4', 'A4', 'G4'];
const DUET_CHORDS = [
  ['A3', 'C4', 'E4'],
  ['A3', 'C4', 'E4'],
  ['F3', 'A3', 'C4'],
  ['F3', 'A3', 'C4'],
  ['C3', 'G3', 'E4'],
  ['C3', 'G3', 'E4'],
  ['G3', 'B3', 'D4'],
  ['G3', 'B3', 'D4'],
];
const DUET_BASS = ['A2', 'A2', 'F2', 'F2', 'C2', 'C2', 'G2', 'G2'];

const SOURCE_ID = 'chemistry-alchemy-lab';

function buildVerdict(lead: AlchemyOption, accomp: AlchemyOption): string {
  const preset = RECIPES.find((r) => r.lead === lead.id && r.accomp === accomp.id);
  if (preset) return preset.verdict;
  if (lead.id === 'distortion_guitar' && (accomp.id === 'harp' || accomp.id === 'piano')) {
    return '赛博古典反差！狂暴失真撞上高贵原声拨弦，戏剧冲突拉满！';
  }
  if (lead.id === 'guqin' && (accomp.id === 'electric_bass' || accomp.id === 'djembe')) {
    return '新国风跨界实验！千年山水留白踩上现代律动节拍，自带电影预告片质感。';
  }
  if (accomp.id === 'djembe') {
    return `部落心跳注入！非洲鼓的原始脉冲瞬间激活了${lead.name}的狂野一面。`;
  }
  if (accomp.id === 'timpani') {
    return `史诗加冕！定音鼓的深沉雷鸣把${lead.name}托举到了交响音乐厅的高潮。`;
  }
  return `${lead.name}的鲜明轮廓遇上${accomp.name}的质感托底——两种材质互补，调出了独一无二的声色！`;
}

export default function ChemistryLab() {
  const [leadIdx, setLeadIdx] = useState(5); // default: Distortion Guitar x Strings!
  const [accompIdx, setAccompIdx] = useState(2);
  const [bonusInst, setBonusInst] = useState<TimbreType | undefined>('timpani');
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(-1);

  const playingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const idxRef = useRef(0);
  const stateRef = useRef({ lead: LEAD_POOL[leadIdx], accomp: ACCOMP_POOL[accompIdx], bonus: bonusInst });

  const lead = LEAD_POOL[leadIdx];
  const accomp = ACCOMP_POOL[accompIdx];
  stateRef.current = { lead, accomp, bonus: bonusInst };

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
    const i = idxRef.current % DUET_MELODY.length;
    setStep(i);
    const { lead: L, accomp: A, bonus: B } = stateRef.current;

    // Lead melody (adjust octave for cello/distortion guitar/celesta)
    let melNote = DUET_MELODY[i];
    if (L.octave === 3) melNote = melNote.replace('4', '3').replace('5', '4');
    if (L.octave === 5) melNote = melNote.replace('4', '5').replace('5', '6');
    playToneVoice(melNote, L.id, 0, 0.45, 0.9);

    // Accompaniment
    if (A.id === 'djembe') {
      playToneVoice(i % 2 === 0 ? 'C3' : 'G4', 'djembe', 0, 0.25, 0.9);
      if (i % 2 === 1) playToneVoice('E5', 'djembe', 0.19, 0.2, 0.85);
    } else if (A.id === 'electric_bass' || A.id === 'timpani') {
      playToneVoice(DUET_BASS[i], A.id, 0, 0.55, 0.92);
    } else if (i % 2 === 0) {
      playToneVoice(DUET_CHORDS[i], A.id, 0, 0.88, 0.78);
    }

    if (B) {
      if (B === 'timpani' && i % 2 === 0) playToneVoice(DUET_BASS[i], 'timpani', 0, 0.65, 0.88);
      if (B === 'electric_bass') playToneVoice(DUET_BASS[i], 'electric_bass', 0, 0.45, 0.88);
    }

    idxRef.current = i + 1;
    timerRef.current = window.setTimeout(tick, 380);
  };

  const startAlchemy = async (lIdx = leadIdx, aIdx = accompIdx, bonus = bonusInst) => {
    const L = LEAD_POOL[lIdx];
    const A = ACCOMP_POOL[aIdx];
    stateRef.current = { lead: L, accomp: A, bonus };

    setLoading(true);
    await ensureAudioUnlocked();
    const list: TimbreType[] = [L.id, A.id];
    if (bonus) list.push(bonus);
    await preloadInstruments(list);
    setLoading(false);

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    playingRef.current = true;
    idxRef.current = 0;
    setIsPlaying(true);
    activateSource(SOURCE_ID, {
      label: `跨界炼金 · ${L.name} + ${A.name}`,
      emotion: 'ALCHEMY',
      color: L.color,
    });
    tick();
  };

  const pickRecipe = (r: Recipe) => {
    const lIdx = Math.max(0, LEAD_POOL.findIndex((x) => x.id === r.lead));
    const aIdx = Math.max(0, ACCOMP_POOL.findIndex((x) => x.id === r.accomp));
    setLeadIdx(lIdx);
    setAccompIdx(aIdx);
    setBonusInst(r.bonus);
    void startAlchemy(lIdx, aIdx, r.bonus);
  };

  // Blended 3-Axis Radar metrics
  const brightness = Math.round((lead.bright + accomp.bright) / 2);
  const warmth = Math.round((lead.warm + accomp.warm) / 2);
  const tension = Math.round((lead.edge * 0.6 + accomp.edge * 0.4));

  const cx = 135;
  const cy = 110;
  const R = 72;
  const pt = (deg: number, val: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return `${(cx + Math.cos(rad) * (val / 100) * R).toFixed(1)},${(cy + Math.sin(rad) * (val / 100) * R).toFixed(1)}`;
  };
  const radarPoly = [pt(0, brightness), pt(120, warmth), pt(240, tension)].join(' ');

  return (
    <div
      className="rounded-3xl p-5 sm:p-8 text-[#F3EDE0] shadow-2xl transition-all duration-700"
      style={{
        background: `radial-gradient(circle at 20% 25%, ${lead.color} 0%, transparent 55%), radial-gradient(circle at 82% 78%, ${accomp.color} 0%, transparent 58%), linear-gradient(155deg, #171216 0%, #0E0C10 100%)`,
      }}
    >
      {/* 6 Curated Cross-Genre Recipes */}
      <div className="mb-7">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#F5D82B]">
            ✦ 6 组殿堂级跨界配方 · 一键试听化学反应
          </span>
          <button
            type="button"
            onClick={() => (isPlaying ? stopLoop() : startAlchemy())}
            className="tactile-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5D82B] text-[#171717] font-mono-tech text-xs font-extrabold cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : isPlaying ? (
              <Square className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>{isPlaying ? '停止合奏' : '合奏当前配方'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {RECIPES.map((r) => {
            const active = lead.id === r.lead && accomp.id === r.accomp;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => pickRecipe(r)}
                className={`tactile-btn p-3.5 rounded-2xl text-left cursor-pointer transition-all ${
                  active ? 'bg-[#F3EDE0] text-[#171717] shadow-xl scale-[1.02]' : 'bg-white/10 text-white hover:bg-white/18'
                }`}
              >
                <div className="font-extrabold text-sm flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{r.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Free Mix Bench + Dual-Color Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Free Mix Selectors */}
        <div className="lg:col-span-7 space-y-5 bg-black/32 backdrop-blur-md rounded-3xl p-5">
          <div>
            <div className="font-mono-tech text-[11px] text-white/65 mb-2">槽位 A · 选择主奏乐器</div>
            <div className="flex flex-wrap gap-1.5">
              {LEAD_POOL.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setLeadIdx(i);
                    setBonusInst(undefined);
                    void startAlchemy(i, accompIdx, undefined);
                  }}
                  className={`tactile-btn px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all ${
                    i === leadIdx ? 'ring-2 ring-[#F5D82B] text-white scale-105' : 'text-white/80 opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: item.color }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono-tech text-[11px] text-white/65 mb-2">槽位 B · 选择伴奏 / 节奏乐器</div>
            <div className="flex flex-wrap gap-1.5">
              {ACCOMP_POOL.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setAccompIdx(i);
                    setBonusInst(undefined);
                    void startAlchemy(leadIdx, i, undefined);
                  }}
                  className={`tactile-btn px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all ${
                    i === accompIdx ? 'ring-2 ring-[#F5D82B] text-white scale-105' : 'text-white/80 opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: item.color }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/12">
            <div className="flex items-center gap-1.5 mb-2">
              {DUET_MELODY.map((_, i) => (
                <span
                  key={i}
                  className="h-2 flex-1 rounded-full transition-all"
                  style={{ backgroundColor: step === i ? '#F5D82B' : 'rgba(255,255,255,0.14)' }}
                />
              ))}
            </div>
            <p className="text-sm sm:text-base text-[#F3EDE0]/95 leading-relaxed">
              <span className="font-hand text-xl text-[#F5D82B] mr-2">炼金反应:</span>
              {buildVerdict(lead, accomp)}
            </p>
          </div>
        </div>

        {/* Right: Dual-Color Aurora Orb + 3-Axis Radar */}
        <div className="lg:col-span-5 bg-black/32 backdrop-blur-md rounded-3xl p-5 flex flex-col items-center">
          <div className="font-mono-tech text-[11px] uppercase tracking-widest text-white/70 mb-1">
            ALCHEMY RADAR · 音色化学反应图
          </div>
          <svg viewBox="0 0 270 212" className="w-60 h-48 sm:w-64 sm:h-52" role="img" aria-label="乐器化学反应三维声学雷达图">
            <defs>
              <linearGradient id="alchemyGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={lead.color} stopOpacity="0.85" />
                <stop offset="100%" stopColor={accomp.color} stopOpacity="0.85" />
              </linearGradient>
            </defs>
            {[33, 66, 100].map((lvl) => (
              <polygon
                key={lvl}
                points={[pt(0, lvl), pt(120, lvl), pt(240, lvl)].join(' ')}
                fill="none"
                stroke="white"
                strokeOpacity="0.16"
              />
            ))}
            <polygon
              points={radarPoly}
              fill="url(#alchemyGrad)"
              stroke="#F5D82B"
              strokeWidth="2.5"
              strokeLinejoin="round"
              style={{ transition: 'all 400ms ease' }}
            />
            <text x={cx} y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill="#F3EDE0">
              亮度 {brightness}
            </text>
            <text x="225" y="176" textAnchor="middle" fontSize="12" fontWeight="800" fill="#F3EDE0">
              温度 {warmth}
            </text>
            <text x="45" y="176" textAnchor="middle" fontSize="12" fontWeight="800" fill="#F3EDE0">
              张力 {tension}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
