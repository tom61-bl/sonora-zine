import React, { useState } from 'react';
import { GENRE_RADAR_PROFILES, RADAR_AXES, type GenreId } from './genreData';

function buildPolygonPoints(scores: readonly number[], cx: number, cy: number, maxR: number) {
  return scores
    .map((val, i) => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / scores.length;
      const r = (val / 100) * maxR;
      return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
    })
    .join(' ');
}

export default function GenreMatrixLab() {
  const [genreA, setGenreA] = useState<GenreId>('classical');
  const [genreB, setGenreB] = useState<GenreId>('jazz');

  const profileA = GENRE_RADAR_PROFILES.find((g) => g.id === genreA) ?? GENRE_RADAR_PROFILES[0];
  const profileB = GENRE_RADAR_PROFILES.find((g) => g.id === genreB) ?? GENRE_RADAR_PROFILES[1];

  const cx = 175;
  const cy = 160;
  const maxR = 112;

  return (
    <div className="bg-[#FAF8F3] text-[#171717] rounded-[2.5rem] p-5 sm:p-9 border-2 border-[#171717] shadow-[10px_10px_0_#171717]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#1E4AD8] text-white font-mono-tech text-[11px] font-extrabold tracking-widest uppercase">
            FINALE LAB · 六大题材六维雷达对比器
          </span>
          <h2 className="font-editorial font-black text-3xl sm:text-5xl mt-2 leading-tight">
            没有高下之分，只有重心不同
          </h2>
        </div>
        <p className="text-xs sm:text-sm max-w-md text-[#171717]/78 leading-relaxed">
          任选两种题材叠加对比。你会发现古典的宏观结构、爵士的即兴神经与流行的三分钟直觉，各自占领了完全不同的声学高地。
        </p>
      </div>

      {/* Dual Genre Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
        <div className="bg-white rounded-3xl p-4 border-2 border-[#171717]">
          <div className="font-mono-tech text-[11px] font-extrabold mb-2.5 flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full border border-[#171717]" style={{ backgroundColor: profileA.color }} />
            <span>题材 A · {profileA.name}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {GENRE_RADAR_PROFILES.map((g) => (
              <button
                key={`a-${g.id}`}
                type="button"
                onClick={() => setGenreA(g.id)}
                className={`tactile-btn touch-manipulation px-3 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#171717] ${
                  genreA === g.id ? 'shadow-[3px_3px_0_#171717] -translate-y-0.5' : 'bg-[#FAF8F3] text-[#171717]'
                }`}
                style={
                  genreA === g.id
                    ? { backgroundColor: g.color, color: g.textColor }
                    : undefined
                }
              >
                {g.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-4 border-2 border-[#171717]">
          <div className="font-mono-tech text-[11px] font-extrabold mb-2.5 flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full border border-[#171717]" style={{ backgroundColor: profileB.color }} />
            <span>题材 B · {profileB.name}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {GENRE_RADAR_PROFILES.map((g) => (
              <button
                key={`b-${g.id}`}
                type="button"
                onClick={() => setGenreB(g.id)}
                className={`tactile-btn touch-manipulation px-3 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#171717] ${
                  genreB === g.id ? 'shadow-[3px_3px_0_#171717] -translate-y-0.5' : 'bg-[#FAF8F3] text-[#171717]'
                }`}
                style={
                  genreB === g.id
                    ? { backgroundColor: g.color, color: g.textColor }
                    : undefined
                }
              >
                {g.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Radar SVG + 6-Axis Score Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 bg-[#171717] rounded-[2rem] p-4 flex items-center justify-center">
          <svg viewBox="0 0 350 320" className="w-full max-w-[350px] h-auto" role="img" aria-label="六维音乐题材雷达图">
            {/* Concentric Hex Grids */}
            {[25, 50, 75, 100].map((lvl) => (
              <polygon
                key={lvl}
                points={buildPolygonPoints([lvl, lvl, lvl, lvl, lvl, lvl], cx, cy, maxR)}
                fill="none"
                stroke="#FAF8F3"
                strokeOpacity={lvl === 100 ? 0.32 : 0.14}
                strokeWidth="1.2"
              />
            ))}

            {/* Axis Spokes & Labels */}
            {RADAR_AXES.map((axis, i) => {
              const angle = -Math.PI / 2 + (i * 2 * Math.PI) / RADAR_AXES.length;
              const x2 = cx + maxR * Math.cos(angle);
              const y2 = cy + maxR * Math.sin(angle);
              const lx = cx + (maxR + 24) * Math.cos(angle);
              const ly = cy + (maxR + 20) * Math.sin(angle);
              return (
                <g key={axis}>
                  <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#FAF8F3" strokeOpacity="0.2" strokeWidth="1" />
                  <text
                    x={lx}
                    y={ly + 4}
                    textAnchor="middle"
                    fill="#FFEB2B"
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    {axis}
                  </text>
                </g>
              );
            })}

            {/* Genre A Polygon */}
            <polygon
              points={buildPolygonPoints(profileA.scores, cx, cy, maxR)}
              fill={profileA.color}
              fillOpacity="0.34"
              stroke={profileA.color}
              strokeWidth="3"
            />
            {/* Genre B Polygon */}
            <polygon
              points={buildPolygonPoints(profileB.scores, cx, cy, maxR)}
              fill={profileB.color}
              fillOpacity="0.34"
              stroke={profileB.color}
              strokeWidth="3"
              strokeDasharray="6 3"
            />
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
            <div
              className="rounded-2xl p-3.5 border-2 border-[#171717]"
              style={{ backgroundColor: profileA.color, color: profileA.textColor }}
            >
              <div className="font-mono-tech text-[10px] font-extrabold opacity-80">实线 · {profileA.en}</div>
              <div className="font-editorial font-black text-xl">{profileA.name}</div>
              <div className="text-xs mt-1 opacity-90">{profileA.tagline}</div>
            </div>
            <div
              className="rounded-2xl p-3.5 border-2 border-[#171717]"
              style={{ backgroundColor: profileB.color, color: profileB.textColor }}
            >
              <div className="font-mono-tech text-[10px] font-extrabold opacity-80">虚线 · {profileB.en}</div>
              <div className="font-editorial font-black text-xl">{profileB.name}</div>
              <div className="text-xs mt-1 opacity-90">{profileB.tagline}</div>
            </div>
          </div>

          {RADAR_AXES.map((axis, i) => (
            <div key={axis} className="bg-white rounded-2xl px-4 py-2.5 border-2 border-[#171717]">
              <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                <span>{axis}</span>
                <span className="font-mono-tech">
                  <span style={{ color: profileA.color === '#FFCB1F' || profileA.color === '#F5A623' ? '#B45309' : profileA.color }}>
                    {profileA.scores[i]}
                  </span>
                  <span className="mx-1.5 text-[#171717]/35">vs</span>
                  <span style={{ color: profileB.color === '#FFCB1F' || profileB.color === '#F5A623' ? '#B45309' : profileB.color }}>
                    {profileB.scores[i]}
                  </span>
                </span>
              </div>
              <div className="space-y-1">
                <div className="h-2 rounded-full bg-[#171717]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${profileA.scores[i]}%`, backgroundColor: profileA.color }}
                  />
                </div>
                <div className="h-2 rounded-full bg-[#171717]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${profileB.scores[i]}%`, backgroundColor: profileB.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
