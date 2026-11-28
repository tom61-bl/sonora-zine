import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { playGenreDNA, type GenreDNAId } from '../lib/audioEngine';

interface DNANode {
  id: GenreDNAId;
  x: number;
  y: number;
  title: string;
  sub: string;
  color: string;
  story: string;
}

const NODES: DNANode[] = [
  { id: 'bach', x: 115, y: 55, title: '巴赫复调', sub: '1720 巴洛克', color: '#CE4021', story: '巴赫的分解和弦与低音进行，300 年后依然是全球流行金曲的骨架！' },
  { id: 'pop', x: 325, y: 55, title: '流行万能和弦', sub: '卡农 / 4536251', color: '#EB4946', story: '从帕赫贝尔卡农到现代爆款流行歌，换皮不换骨的黄金情感公式。' },

  { id: 'africa', x: 115, y: 155, title: '非洲复节奏', sub: '律动祖先', color: '#528725', story: '多层交错的鼓点切分，是整个现代流行音乐帝国的节奏心脏。' },
  { id: 'blues', x: 295, y: 155, title: '布鲁斯蓝调', sub: '12小节哭音', color: '#1D4ED8', story: '压低半音的“蓝调音”直接生出了爵士、摇滚、R&B 与灵魂乐！' },
  { id: 'jazz', x: 505, y: 118, title: '爵士九和弦', sub: 'Swing 即兴', color: '#9333EA', story: '布鲁斯遇上欧洲复杂和声，诞生了最自由的微醺即兴艺术。' },
  { id: 'rock', x: 505, y: 192, title: '摇滚强力和弦', sub: '失真反叛', color: '#171717', story: '给布鲁斯插上电吉他并把音量拧爆，青春荷尔蒙瞬间引爆全球。' },

  { id: 'debussy', x: 145, y: 268, title: '德彪西印象派', sub: '全音阶光影', color: '#0284C7', story: '用音符画水波与云雾，直接启发了百年后的日系动漫配乐与现代爵士。' },
  { id: 'hisaishi', x: 385, y: 268, title: '久石让 / 电影配乐', sub: '五声+印象和声', color: '#EA580C', story: '东方五声旋律 + 法国印象派和声 = 一秒把你拉进宫崎骏的夏天。' },

  { id: 'guqin', x: 145, y: 356, title: '古琴留白', sub: '一音胜千音', color: '#2E7D32', story: '不塞满音符，让余韵和寂静自己说话——东方千年的极简哲学。' },
  { id: 'ambient', x: 385, y: 356, title: '极简 & 氛围电子', sub: 'Brian Eno / 坂本龙一', color: '#0F766E', story: '西方现代大师向东方留白取经，创造出像空气一样治愈的声音空间。' },
];

const EDGES: [GenreDNAId, GenreDNAId][] = [
  ['bach', 'pop'],
  ['africa', 'blues'],
  ['blues', 'jazz'],
  ['blues', 'rock'],
  ['debussy', 'hisaishi'],
  ['debussy', 'jazz'],
  ['guqin', 'ambient'],
];

export default function MusicDNAChart() {
  const [selected, setSelected] = useState<DNANode>(NODES[2]);

  const handleClick = (node: DNANode) => {
    setSelected(node);
    playGenreDNA(node.id, node.title, node.color);
  };

  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

  return (
    <div className="space-y-4">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-4 sm:p-6 shadow-xl overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono-tech text-xs font-bold tracking-widest text-[#171717]/70">
            MUSIC DNA TREE · 点击任意基因节点，直接听 2 秒流派血脉！
          </span>
          <span className="font-hand text-2xl text-[#EB4946]">原来它们都是亲戚！</span>
        </div>

        <svg viewBox="0 0 640 405" className="w-full min-w-[520px] h-auto">
          {/* Connecting curved gene lines */}
          {EDGES.map(([aId, bId], i) => {
            const a = byId[aId];
            const b = byId[bId];
            const mx = (a.x + b.x) / 2;
            const active = selected.id === aId || selected.id === bId;
            return (
              <path
                key={i}
                d={`M ${a.x},${a.y} C ${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`}
                fill="none"
                stroke={active ? selected.color : '#171717'}
                strokeOpacity={active ? 0.85 : 0.22}
                strokeWidth={active ? 3.5 : 2}
                strokeDasharray={active ? undefined : '6 5'}
              />
            );
          })}

          {/* Clickable Genre Sticker Pills */}
          {NODES.map((n) => {
            const isSel = selected.id === n.id;
            return (
              <g
                key={n.id}
                transform={`translate(${n.x}, ${n.y})`}
                onClick={() => handleClick(n)}
                className="cursor-pointer"
              >
                {isSel && <rect x="-82" y="-29" width="164" height="58" rx="29" fill={n.color} opacity="0.22" />}
                <rect
                  x="-74"
                  y="-23"
                  width="148"
                  height="46"
                  rx="23"
                  fill={isSel ? n.color : '#FFFFFF'}
                  stroke={n.color}
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="-2"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="800"
                  fill={isSel ? '#FFFFFF' : '#171717'}
                >
                  🔊 {n.title}
                </text>
                <text
                  x="0"
                  y="14"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isSel ? 'rgba(255,255,255,0.88)' : '#524F49'}
                >
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Active Node Insight Strip */}
        <div
          className="mt-4 rounded-2xl px-4 py-3 text-white flex items-center gap-3 transition-colors duration-300"
          style={{ backgroundColor: selected.color }}
        >
          <Volume2 className="w-5 h-5 shrink-0" />
          <div className="text-sm sm:text-base font-medium">
            <strong className="mr-2">{selected.title}：</strong>
            {selected.story}
          </div>
        </div>
      </div>
    </div>
  );
}
