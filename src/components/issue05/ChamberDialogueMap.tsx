import React, { useState } from 'react';
import { Volume2, Play, Loader2 } from 'lucide-react';
import { useStore } from '@nanostores/react';
import {
  audioState,
  ensureAudioUnlocked,
  preloadInstruments,
  ensureInstrumentFast,
  playToneVoice,
  activateSource,
  type TimbreType,
} from '../../lib/audioEngine';

interface VoiceNode {
  id: string;
  label: string;
  role: string;
  timbre: TimbreType;
  sampleNotes: string[];
  x: number;
  y: number;
  r: number;
  color: string;
}

interface TopologyMode {
  id: 'solo' | 'trio' | 'quartet' | 'concerto' | 'symphony';
  tabLabel: string;
  title: string;
  metaphor: string;
  description: string;
  nodes: VoiceNode[];
  edges: [string, string, boolean?][]; // [from, to, dashed?]
  dialogueSteps: { nodeId: string; delay: number; duration: number; notes: string[]; velocity: number }[];
}

const TOPOLOGIES: TopologyMode[] = [
  {
    id: 'solo',
    tabLabel: '独奏 Solo',
    title: '单核独白与隐伏复调',
    metaphor: '一个人在回音廊里同时扮演提问者与回答者',
    description:
      '独奏乐器表面只有一条发声线索，作曲家却通过大幅度跳进与低音保持，在人耳听觉记忆里编织出双声部甚至三声部对位。',
    nodes: [
      {
        id: 'cello-low',
        label: '低音根基',
        role: '大提琴 C 弦共鸣',
        timbre: 'cello',
        sampleNotes: ['G2', 'D3'],
        x: 260,
        y: 196,
        r: 28,
        color: '#8F262E',
      },
      {
        id: 'cello-mid',
        label: '和声中轴',
        role: '大提琴 G/D 弦织体',
        timbre: 'cello',
        sampleNotes: ['B3', 'D4'],
        x: 165,
        y: 112,
        r: 25,
        color: '#C98A63',
      },
      {
        id: 'cello-top',
        label: '歌唱主线',
        role: '大提琴 A 弦独白',
        timbre: 'cello',
        sampleNotes: ['G4', 'F#4'],
        x: 355,
        y: 112,
        r: 25,
        color: '#D9A75A',
      },
    ],
    edges: [
      ['cello-low', 'cello-mid'],
      ['cello-mid', 'cello-top'],
      ['cello-top', 'cello-low', true],
    ],
    dialogueSteps: [
      { nodeId: 'cello-low', delay: 0.02, duration: 0.9, notes: ['G2'], velocity: 0.85 },
      { nodeId: 'cello-mid', delay: 0.34, duration: 0.85, notes: ['D3', 'B3'], velocity: 0.78 },
      { nodeId: 'cello-top', delay: 0.72, duration: 1.05, notes: ['G4'], velocity: 0.88 },
      { nodeId: 'cello-mid', delay: 1.24, duration: 0.85, notes: ['A3'], velocity: 0.76 },
      { nodeId: 'cello-low', delay: 1.62, duration: 1.2, notes: ['G2', 'B3'], velocity: 0.84 },
    ],
  },
  {
    id: 'trio',
    tabLabel: '钢琴三重奏',
    title: '黄金三角力学平衡',
    metaphor: '钢琴铺设大地与节奏步履，两件弦乐在空中此起彼伏',
    description:
      '钢琴凭借宽广音域和明确击弦颗粒稳住和声骨架，大提琴与小提琴则卸下低音重担，得以专注歌唱与情绪接力。',
    nodes: [
      {
        id: 'piano',
        label: '钢琴底座',
        role: '和声与律动支柱',
        timbre: 'piano',
        sampleNotes: ['Eb2', 'Bb2', 'G3', 'Eb4'],
        x: 260,
        y: 196,
        r: 32,
        color: '#2B4C7E',
      },
      {
        id: 'violin',
        label: '小提琴',
        role: '明亮高音叙事',
        timbre: 'violin',
        sampleNotes: ['Bb4', 'G4'],
        x: 155,
        y: 92,
        r: 27,
        color: '#D9A75A',
      },
      {
        id: 'cello',
        label: '大提琴',
        role: '温厚中低音咏叹',
        timbre: 'cello',
        sampleNotes: ['Eb3', 'G3'],
        x: 365,
        y: 92,
        r: 27,
        color: '#8F262E',
      },
    ],
    edges: [
      ['piano', 'violin'],
      ['piano', 'cello'],
      ['violin', 'cello'],
    ],
    dialogueSteps: [
      { nodeId: 'piano', delay: 0.02, duration: 1.1, notes: ['C3', 'Eb3', 'G3'], velocity: 0.76 },
      { nodeId: 'cello', delay: 0.22, duration: 1.35, notes: ['G3'], velocity: 0.86 },
      { nodeId: 'piano', delay: 0.95, duration: 1.0, notes: ['G2', 'D3', 'F3'], velocity: 0.74 },
      { nodeId: 'violin', delay: 1.08, duration: 1.4, notes: ['Eb5'], velocity: 0.88 },
      { nodeId: 'piano', delay: 1.82, duration: 1.25, notes: ['C3', 'Eb3', 'G3', 'C4'], velocity: 0.8 },
    ],
  },
  {
    id: 'quartet',
    tabLabel: '弦乐四重奏',
    title: '四位平等智者的圆桌思辨',
    metaphor: '歌德所言：四位充满智慧的人在彼此交谈',
    description:
      '第一小提琴、第二小提琴、中提琴与大提琴同属擦弦家族，没有主角与伴奏的固定等级，主题在四把琴之间像接力棒一样自由抛接。',
    nodes: [
      {
        id: 'v1',
        label: '第一小提琴',
        role: '高音引领与破题',
        timbre: 'violin',
        sampleNotes: ['A4', 'D5'],
        x: 145,
        y: 112,
        r: 27,
        color: '#D9A75A',
      },
      {
        id: 'v2',
        label: '第二小提琴',
        role: '内声部呼应与穿梭',
        timbre: 'violin',
        sampleNotes: ['F#4', 'A4'],
        x: 260,
        y: 64,
        r: 25,
        color: '#C98A63',
      },
      {
        id: 'viola',
        label: '中提琴',
        role: '暗哑丰润的粘合剂',
        timbre: 'viola',
        sampleNotes: ['D4', 'F#4'],
        x: 375,
        y: 112,
        r: 26,
        color: '#8F262E',
      },
      {
        id: 'cello-q',
        label: '大提琴',
        role: '低音基石与反问者',
        timbre: 'cello',
        sampleNotes: ['D2', 'A2', 'D3'],
        x: 260,
        y: 204,
        r: 28,
        color: '#2B4C7E',
      },
    ],
    edges: [
      ['v1', 'v2'],
      ['v2', 'viola'],
      ['viola', 'cello-q'],
      ['cello-q', 'v1'],
      ['v1', 'viola', true],
      ['v2', 'cello-q', true],
    ],
    dialogueSteps: [
      { nodeId: 'cello-q', delay: 0.02, duration: 1.9, notes: ['D3'], velocity: 0.82 },
      { nodeId: 'viola', delay: 0.42, duration: 1.6, notes: ['A3'], velocity: 0.78 },
      { nodeId: 'v2', delay: 0.84, duration: 1.4, notes: ['F#4'], velocity: 0.8 },
      { nodeId: 'v1', delay: 1.26, duration: 1.45, notes: ['D5'], velocity: 0.88 },
    ],
  },
  {
    id: 'concerto',
    tabLabel: '协奏曲 1 vs 80',
    title: '孤胆英雄与庞大乐团的竞奏',
    metaphor: '一个人站在舞台最前沿，与身后八十位乐手博弈、和解再飙技',
    description:
      '协奏曲的戏剧张力来自体量悬殊的对峙。独奏家先以高音穿透力划开乐团声墙，在乐章尾声的华彩乐段更让全团彻底静默，只留一人凭空起舞。',
    nodes: [
      {
        id: 'soloist',
        label: '独奏小提琴',
        role: '锋线主角与华彩焦点',
        timbre: 'violin',
        sampleNotes: ['E5', 'G5', 'B5'],
        x: 130,
        y: 138,
        r: 31,
        color: '#D9A75A',
      },
      {
        id: 'orch-strings',
        label: '弦乐群',
        role: '浪潮般的宽广托举',
        timbre: 'strings',
        sampleNotes: ['E3', 'B3', 'E4'],
        x: 345,
        y: 80,
        r: 28,
        color: '#8F262E',
      },
      {
        id: 'orch-winds',
        label: '木管声部',
        role: '细腻回应与回声',
        timbre: 'oboe',
        sampleNotes: ['B4', 'G4'],
        x: 385,
        y: 146,
        r: 25,
        color: '#3D7A6E',
      },
      {
        id: 'orch-brass',
        label: '铜管与定音鼓',
        role: '戏剧重音与全奏声浪',
        timbre: 'french_horn',
        sampleNotes: ['E3', 'B3'],
        x: 335,
        y: 205,
        r: 27,
        color: '#6E2A30',
      },
    ],
    edges: [
      ['soloist', 'orch-strings'],
      ['soloist', 'orch-winds'],
      ['soloist', 'orch-brass'],
      ['orch-strings', 'orch-winds', true],
      ['orch-winds', 'orch-brass', true],
    ],
    dialogueSteps: [
      { nodeId: 'orch-strings', delay: 0.02, duration: 1.0, notes: ['E3', 'G3', 'B3'], velocity: 0.8 },
      { nodeId: 'orch-brass', delay: 0.06, duration: 0.95, notes: ['E3', 'B3'], velocity: 0.82 },
      { nodeId: 'soloist', delay: 0.72, duration: 0.6, notes: ['B4'], velocity: 0.9 },
      { nodeId: 'soloist', delay: 1.12, duration: 0.75, notes: ['E5'], velocity: 0.94 },
      { nodeId: 'orch-winds', delay: 1.64, duration: 1.1, notes: ['G4'], velocity: 0.82 },
    ],
  },
  {
    id: 'symphony',
    tabLabel: '交响曲 100',
    title: '四大家族合筑声音圣殿',
    metaphor: '没有单一独奏明星，整个百人乐团就是一件完整的乐器',
    description:
      '交响曲依靠弦乐、木管、铜管、打击乐四大板块的色彩拼贴推进宏大叙事，一个极短的动机可以在四十分钟内生长成整座山脉。',
    nodes: [
      {
        id: 'sym-strings',
        label: '弦乐地基',
        role: '连绵不绝的织体海洋',
        timbre: 'strings',
        sampleNotes: ['C3', 'G3', 'C4', 'E4'],
        x: 165,
        y: 96,
        r: 29,
        color: '#8F262E',
      },
      {
        id: 'sym-winds',
        label: '木管色彩',
        role: '孤寂吟唱与田园气息',
        timbre: 'flute',
        sampleNotes: ['G4', 'E5'],
        x: 355,
        y: 96,
        r: 26,
        color: '#3D7A6E',
      },
      {
        id: 'sym-brass',
        label: '铜管号角',
        role: '史诗宣告与声压巅峰',
        timbre: 'french_horn',
        sampleNotes: ['C3', 'G3', 'C4'],
        x: 355,
        y: 194,
        r: 28,
        color: '#D9A75A',
      },
      {
        id: 'sym-timp',
        label: '定音鼓与低音',
        role: '心脏脉搏与雷鸣推进',
        timbre: 'timpani',
        sampleNotes: ['C2', 'G2'],
        x: 165,
        y: 194,
        r: 27,
        color: '#2B4C7E',
      },
    ],
    edges: [
      ['sym-strings', 'sym-winds'],
      ['sym-winds', 'sym-brass'],
      ['sym-brass', 'sym-timp'],
      ['sym-timp', 'sym-strings'],
      ['sym-strings', 'sym-brass', true],
    ],
    dialogueSteps: [
      { nodeId: 'sym-timp', delay: 0.02, duration: 1.0, notes: ['C2'], velocity: 0.88 },
      { nodeId: 'sym-strings', delay: 0.14, duration: 1.85, notes: ['C3', 'G3', 'E4'], velocity: 0.82 },
      { nodeId: 'sym-winds', delay: 0.56, duration: 1.3, notes: ['G5'], velocity: 0.8 },
      { nodeId: 'sym-brass', delay: 1.02, duration: 1.5, notes: ['C4', 'G4'], velocity: 0.88 },
      { nodeId: 'sym-timp', delay: 1.52, duration: 1.0, notes: ['G2'], velocity: 0.84 },
    ],
  },
];

export default function ChamberDialogueMap() {
  const [activeModeId, setActiveModeId] = useState<TopologyMode['id']>('quartet');
  const [litNodeId, setLitNodeId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const state = useStore(audioState);

  const mode = TOPOLOGIES.find((t) => t.id === activeModeId) ?? TOPOLOGIES[2];

  const handleNodeClick = async (node: VoiceNode) => {
    setLitNodeId(node.id);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) return;
    await ensureInstrumentFast(node.timbre, 8000);
    activateSource(
      `node-${node.id}`,
      {
        label: `${mode.tabLabel} · 单独试听 ${node.label}（${node.role}）`,
        emotion: node.label,
        color: node.color,
      },
      1500
    );
    playToneVoice(node.sampleNotes, node.timbre, 0.02, 1.25, 0.86);
    window.setTimeout(() => {
      setLitNodeId((prev) => (prev === node.id ? null : prev));
    }, 1250);
  };

  const playFullDialogue = async () => {
    setLoading(true);
    const ctx = await ensureAudioUnlocked();
    if (!ctx) {
      setLoading(false);
      return;
    }
    const uniqueTimbres = Array.from(new Set(mode.nodes.map((n) => n.timbre)));
    await preloadInstruments(uniqueTimbres, 8000);
    setLoading(false);

    activateSource(
      `dialogue-${mode.id}`,
      {
        label: `声部对话演示 · ${mode.title}`,
        emotion: mode.tabLabel,
        color: '#8F262E',
      },
      2900
    );

    mode.dialogueSteps.forEach((step) => {
      const node = mode.nodes.find((n) => n.id === step.nodeId);
      if (!node) return;
      playToneVoice(step.notes, node.timbre, step.delay, step.duration, step.velocity);
      window.setTimeout(() => setLitNodeId(step.nodeId), Math.round(step.delay * 1000));
    });
    window.setTimeout(() => setLitNodeId(null), 2700);
  };

  const nodeMap = new Map(mode.nodes.map((n) => [n.id, n]));

  return (
    <div className="rounded-[2.2rem] bg-[#F4EFE6] text-[#1D2230] p-5 sm:p-8 shadow-[0_24px_60px_rgba(15,18,28,0.32)]">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.18em] uppercase text-[#8F262E]">
            INTERACTIVE CHART 02 · VOICE TOPOLOGY
          </span>
          <h3 className="font-editorial font-black text-3xl sm:text-4xl mt-1 text-[#1D2230]">
            声部对话拓扑图：听清谁在主导，谁在托举
          </h3>
        </div>

        <button
          type="button"
          onClick={playFullDialogue}
          disabled={loading}
          className="tactile-btn touch-manipulation inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E2638] text-[#F4EFE6] hover:bg-[#8F262E] text-xs sm:text-sm font-extrabold cursor-pointer transition-colors"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : state.activeSourceId === `dialogue-${mode.id}` && state.isPlaying ? (
            <Volume2 className="w-4 h-4 text-[#D9A75A] animate-pulse" />
          ) : (
            <Play className="w-4 h-4 fill-current" />
          )}
          <span>{loading ? '载入乐器采样…' : '播放完整声部对话'}</span>
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {TOPOLOGIES.map((t) => {
          const active = t.id === mode.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveModeId(t.id)}
              className={`tactile-btn touch-manipulation px-3.5 py-2 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
                active
                  ? 'bg-[#8F262E] text-[#F4EFE6] shadow-md'
                  : 'bg-[#1D2230]/8 text-[#1D2230]/80 hover:bg-[#1D2230]/15'
              }`}
            >
              {t.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Desktop Interactive SVG Topology */}
        <div className="lg:col-span-7">
          <div className="hidden md:block rounded-[1.8rem] bg-[#1E2638] p-4 shadow-inner">
            <svg
              viewBox="0 0 520 265"
              className="w-full h-auto select-none"
              role="img"
              aria-label={`${mode.title} 交互拓扑图`}
            >
              {/* Connection edges */}
              {mode.edges.map(([fromId, toId, dashed], idx) => {
                const a = nodeMap.get(fromId);
                const b = nodeMap.get(toId);
                if (!a || !b) return null;
                const highlight = litNodeId === fromId || litNodeId === toId;
                return (
                  <line
                    key={idx}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={highlight ? '#D9A75A' : '#F4EFE6'}
                    strokeOpacity={highlight ? 0.9 : 0.25}
                    strokeWidth={highlight ? 2.6 : 1.5}
                    strokeDasharray={dashed ? '5 5' : undefined}
                  />
                );
              })}

              {/* Interactive clickable nodes */}
              {mode.nodes.map((node) => {
                const isLit = litNodeId === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => void handleNodeClick(node)}
                    className="cursor-pointer"
                  >
                    {isLit && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.r + 12}
                        fill={node.color}
                        fillOpacity="0.28"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r}
                      fill={node.color}
                      stroke={isLit ? '#F4EFE6' : 'rgba(244,239,230,0.45)'}
                      strokeWidth={isLit ? 3 : 1.5}
                    />
                    <text
                      x={node.x}
                      y={node.y - 2}
                      textAnchor="middle"
                      fill="#F4EFE6"
                      fontSize="11"
                      fontWeight="800"
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 13}
                      textAnchor="middle"
                      fill="#F4EFE6"
                      fillOpacity="0.82"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      点击发声
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Vertical Topology Stack (390px zero overflow) */}
          <div className="block md:hidden space-y-2.5">
            {mode.nodes.map((node) => {
              const isLit = litNodeId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => void handleNodeClick(node)}
                  className={`w-full tactile-btn touch-manipulation flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-all cursor-pointer ${
                    isLit ? 'ring-2 ring-[#D9A75A] scale-[1.01]' : ''
                  }`}
                  style={{ backgroundColor: node.color, color: '#F4EFE6' }}
                >
                  <div>
                    <div className="font-extrabold text-sm">{node.label}</div>
                    <div className="text-xs opacity-85 mt-0.5">{node.role}</div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/25 font-mono-tech text-[10px]">
                    <Volume2 className="w-3 h-3" />
                    试听
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Commentary + Individual Voice Chips */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-2">
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#8F262E]">
              ARCHITECTURAL METAPHOR
            </span>
            <h4 className="font-editorial font-black text-2xl sm:text-3xl leading-snug text-[#1D2230]">
              {mode.title}
            </h4>
            <p className="font-editorial italic text-base sm:text-lg text-[#6E2A30]">
              {mode.metaphor}
            </p>
            <p className="text-sm leading-relaxed text-[#1D2230]/82 pt-1">
              {mode.description}
            </p>
          </div>

          <div className="pt-2">
            <div className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[#1D2230]/55 mb-2">
              点击任意声部单独试听真实乐器音色
            </div>
            <div className="flex flex-wrap gap-2">
              {mode.nodes.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => void handleNodeClick(n)}
                  className="tactile-btn touch-manipulation inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-[#F4EFE6] cursor-pointer shadow-sm"
                  style={{ backgroundColor: n.color }}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{n.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
