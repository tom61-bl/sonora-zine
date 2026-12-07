import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, ExternalLink, Disc3, Compass } from 'lucide-react';

interface ConductorSchool {
  id: string;
  name: string;
  enName: string;
  orchestra: string;
  x: number; // 0 = 严守节拍器与古典纪律, 100 = 自由伸缩速度与浪漫主观
  y: number; // 0 = 古乐轻盈透明与颗粒感, 100 = 交响火山厚重与纪念碑体量
  tagline: string;
  color: string;
  tempoStyle: string;
  sonority: string;
  signatureTrack: string;
  description: string;
}

const CONDUCTORS: ConductorSchool[] = [
  {
    id: 'furtwangler',
    name: '威廉·富特文格勒',
    enName: 'Wilhelm Furtwängler',
    orchestra: '拜罗伊特节日乐团 / 柏林爱乐',
    x: 86,
    y: 90,
    tagline: '火山般的自由伸缩与形而上深渊',
    color: '#9E2E1D',
    tempoStyle: '极度自由的弹性速度，乐句如岩浆翻涌',
    sonority: '低音弦乐深不见底，铜管带着史诗般的暗金燃烧感',
    signatureTrack: '1951 拜罗伊特《第九交响曲》实况',
    description:
      '他拒绝把贝多芬当成精密钟表来演。在富特文格勒棒下，速度随着和声张力剧烈呼吸，1951 年拜罗伊特战后重开音乐会的《贝九》至今仍是人类录音史的震颤丰碑。',
  },
  {
    id: 'kleiber',
    name: '卡洛斯·克莱伯',
    enName: 'Carlos Kleiber',
    orchestra: '维也纳爱乐乐团',
    x: 62,
    y: 56,
    tagline: '凌厉电流与刀锋般的舞蹈推进',
    color: '#D9822B',
    tempoStyle: '如高压电流般向前疾驰，休止符里都绷着弓弦',
    sonority: '木管与弦乐声部交错清晰如刀刻，毫无多余脂肪',
    signatureTrack: '维也纳爱乐《第五》《第七交响曲》',
    description:
      '一生只留下极少唱片，却几乎张张封神。他把《第七交响曲》的节奏张力推到近乎失重狂喜的边缘，维也纳爱乐在他手里像一头随时腾空的猎豹。',
  },
  {
    id: 'karajan',
    name: '赫伯特·冯·卡拉扬',
    enName: 'Herbert von Karajan',
    orchestra: '柏林爱乐乐团',
    x: 42,
    y: 80,
    tagline: '辉煌丝滑的铜管雕塑与建筑光泽',
    color: '#B57B2C',
    tempoStyle: '稳健克制、大局统御力极强，高潮铺陈精准如建筑图纸',
    sonority: '标志性的柏林爱乐丝绒弦乐与密不透风的铜管音墙',
    signatureTrack: '1963 年柏林爱乐贝多芬交响曲全集',
    description:
      '1963 年全集塑造了整个二十世纪下半叶对贝多芬的标准听觉记忆。弦乐连奏如大理石般光滑饱满，英雄气概被雕琢得庄严而耀眼。',
  },
  {
    id: 'gardiner',
    name: '约翰·艾略特·加德纳',
    enName: 'John Eliot Gardiner',
    orchestra: '革命与浪漫乐团',
    x: 18,
    y: 22,
    tagline: '本真古乐的羊肠弦粗粝与疾风速度',
    color: '#4F7765',
    tempoStyle: '直面贝多芬当年令人咋舌的快板节拍器标记，毫不拖泥带水',
    sonority: '羊肠弦、自然圆号与硬槌定音鼓撞出十九世纪初的真实火药味',
    signatureTrack: 'Archiv 革命与浪漫乐团贝多芬全集',
    description:
      '卸下百年浪漫主义厚重滤镜，回到 1804 年维也纳首演现场的真实声压。定音鼓干脆利落像枪响，木管尖锐明亮，让你立刻听懂为什么当年观众觉得贝多芬太野蛮。',
  },
];

interface CanonicalRecording {
  id: string;
  work: string;
  movement: string;
  performers: string;
  timestampCue: string;
  note: string;
  bilibiliUrl: string;
  youtubeUrl: string;
}

const RECORDINGS: CanonicalRecording[] = [
  {
    id: 'rec-eroica',
    work: '第三交响曲·英雄 Op.55',
    movement: '第一乐章 有活力的快板',
    performers: '奥托·克伦佩勒 / 爱乐乐团 · 或 克劳迪奥·阿巴多 / 柏林爱乐',
    timestampCue: '00:00 两记降 E 重锤 → 00:14 升 C 异音暗礁 → 08:30 展开部不协和音墙',
    note: '克伦佩勒版像花岗岩雕像般冷峻巍峨，阿巴多版则在凌厉的室内乐对话中透出耀眼光泽。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E8%B4%9D%E5%A4%9A%E8%8A%AC+%E7%AC%AC%E4%B8%89%E4%BA%A4%E5%93%8D%E6%9B%B2+%E5%85%8B%E4%BC%A6%E4%BD%A9%E5%8B%92+%E9%98%BF%E5%B7%B4%E5%A4%9A',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Beethoven+Symphony+3+Eroica+Klemperer+Abbado',
  },
  {
    id: 'rec-sym7',
    work: '第七交响曲 Op.92',
    movement: '第二乐章 小快板',
    performers: '卡洛斯·克莱伯 / 维也纳爱乐乐团',
    timestampCue: '00:04 中大提琴长短短步点 → 02:15 第一小提琴织入复调 → 05:10 全乐队悲壮高潮',
    note: '克莱伯对呼吸与重音的控制近乎魔术，让那条简单的低音节奏像宿命的脚步从远处步步逼近。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E5%B0%8F%E5%85%8B%E8%8E%B1%E4%BC%AF+%E8%B4%9D%E5%A4%9A%E8%8A%AC+%E7%AC%AC%E4%B8%83%E4%BA%A4%E5%93%8D%E6%9B%B2+%E7%AC%AC%E4%BA%8C%E4%B9%90%E7%AB%A0',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Carlos+Kleiber+Beethoven+Symphony+7+Allegretto+Vienna',
  },
  {
    id: 'rec-sym9',
    work: '第九交响曲·合唱 Op.125',
    movement: '第四乐章 欢乐颂终曲',
    performers: '富特文格勒 1951 拜罗伊特版 vs 伯恩斯坦 1989 柏林墙版',
    timestampCue: '00:00 恐怖不协和音裂开 → 02:45 大提琴低语欢乐颂 → 06:50 男中音破壁开唱',
    note: '两份跨越三十八年的历史现场：富特文格勒在战后废墟里燃起宗教般的悲怆烈火，伯恩斯坦在柏林墙倒塌之夜把歌词中的欢乐改唱成自由。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E5%AF%8C%E7%89%B9%E6%96%87%E6%A0%BC%E5%8B%92+1951+%E8%B4%9D%E4%B9%9D+%E4%BC%AF%E6%81%A9%E6%96%AF%E5%9D%A6+1989',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Beethoven+Symphony+9+Furtwangler+1951+Bernstein+1989',
  },
  {
    id: 'rec-op111',
    work: '第 32 号钢琴奏鸣曲 Op.111',
    movement: '第二乐章 阿里埃塔与变奏',
    performers: '安德拉斯·席夫 / 毛里齐奥·波利尼',
    timestampCue: '00:00 朴素 C 大调圣咏 → 06:20 第三变奏爵士布吉乌吉切分 → 13:10 高音区无尽星光颤音',
    note: '一八二二年的耳聋老人竟然在第三变奏里写出了比爵士乐早一百年的摇摆切分，随后在漫长颤音里抵达时间的尽头。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E8%B4%9D%E5%A4%9A%E8%8A%AC+Op.111+%E5%B8%AD%E5%A4%AB+%E6%B3%A2%E5%88%A9%E5%B0%BC',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Beethoven+Sonata+32+Op+111+Andras+Schiff+Pollini',
  },
  {
    id: 'rec-op132',
    work: '第 15 号弦乐四重奏 Op.132',
    movement: '第三乐章 神圣感恩之歌',
    performers: '意大利四重奏团 Quartetto Italiano',
    timestampCue: '00:00 利底亚调式缓慢圣咏 → 03:35 D 大调重获新生般的温暖舞步 → 11:40 灵魂彻底释怀',
    note: '意大利四重奏团的音色纯净如教堂清晨的微光，没有刻意炫技，只有经历生死之后的绝对宁静。',
    bilibiliUrl: 'https://search.bilibili.com/all?keyword=%E6%84%8F%E5%A4%A7%E5%88%A9%E5%9B%9B%E9%87%8D%E5%A5%8F+%E8%B4%9D%E5%A4%9A%E8%8A%AC+Op.132+%E7%A5%9E%E5%9C%A3%E6%84%9F%E6%81%A9%E4%B9%8B%E6%AD%8C',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Quartetto+Italiano+Beethoven+Op+132+Heiliger+Dankgesang',
  },
];

const STORAGE_KEY = 'sonora-issue08-beethoven-checkins';

export default function ConductorSchoolMap() {
  const [selectedId, setSelectedId] = useState<string>('kleiber');
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCheckedIds(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const active = CONDUCTORS.find((c) => c.id === selectedId) ?? CONDUCTORS[1];

  return (
    <div className="space-y-8">
      {/* Part 1: 2D Conductor Interpretation Coordinate Map */}
      <div className="rounded-[2.2rem] bg-[#181516]/92 backdrop-blur-md p-5 sm:p-8 text-[#F5EFE6] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.72)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E6B86A]">
              <Compass className="w-3.5 h-3.5" />
              INTERPRETATION COORDINATES
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl mt-1 text-[#F6F0E4]">
              同一份贝多芬，四种截然不同的灵魂
            </h3>
            <p className="text-xs sm:text-sm text-[#D6C7B6] mt-1">
              点击坐标系里的指挥大师，看他们如何在速度自由度与交响体量之间做出美学抉择。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Desktop 2D Coordinate Plane */}
          <div className="lg:col-span-7">
            <div className="hidden sm:block relative rounded-[1.8rem] bg-[#231E1F] p-5">
              <svg
                viewBox="0 0 460 320"
                className="w-full h-auto overflow-visible select-none"
                role="img"
                aria-label="贝多芬四大指挥学派二维诠释坐标图"
              >
                {/* Soft Quadrant Washes */}
                <rect x="44" y="28" width="186" height="122" rx="14" fill="#B57B2C" fillOpacity="0.08" />
                <rect x="234" y="28" width="186" height="122" rx="14" fill="#9E2E1D" fillOpacity="0.14" />
                <rect x="44" y="154" width="186" height="122" rx="14" fill="#4F7765" fillOpacity="0.12" />
                <rect x="234" y="154" width="186" height="122" rx="14" fill="#D9822B" fillOpacity="0.08" />

                {/* Axes */}
                <line x1="44" y1="152" x2="420" y2="152" stroke="#F5EFE6" strokeOpacity="0.22" strokeDasharray="4 5" />
                <line x1="232" y1="28" x2="232" y2="276" stroke="#F5EFE6" strokeOpacity="0.22" strokeDasharray="4 5" />

                {/* Axis Endpoint Labels */}
                <text x="232" y="16" textAnchor="middle" fill="#E6B86A" fontSize="11" fontWeight="700">
                  ▲ 宏大厚重 · 纪念碑体量
                </text>
                <text x="232" y="298" textAnchor="middle" fill="#9CC4B2" fontSize="11" fontWeight="700">
                  ▼ 轻盈透明 · 本真颗粒感
                </text>
                <text x="44" y="314" textAnchor="start" fill="#B8A99A" fontSize="10" className="font-mono-tech">
                  ◀ 严守节拍器纪律
                </text>
                <text x="420" y="314" textAnchor="end" fill="#F08A5D" fontSize="10" className="font-mono-tech">
                  自由呼吸与主观张力 ▶
                </text>

                {/* Conductor Nodes */}
                {CONDUCTORS.map((c) => {
                  const cx = 44 + (c.x / 100) * 376;
                  const cy = 276 - (c.y / 100) * 248;
                  const isSelected = c.id === selectedId;
                  return (
                    <g
                      key={c.id}
                      onClick={() => setSelectedId(c.id)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle cx={cx} cy={cy} r={24} fill={c.color} fillOpacity="0.28" />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 13 : 9}
                        fill={c.color}
                        stroke="#F6F0E4"
                        strokeWidth={isSelected ? 3 : 1.5}
                      />
                      <text
                        x={cx}
                        y={cy - (isSelected ? 19 : 15)}
                        textAnchor="middle"
                        fill={isSelected ? '#F6F0E4' : '#D6C7B6'}
                        fontSize={isSelected ? '13' : '11.5'}
                        fontWeight={isSelected ? '800' : '600'}
                      >
                        {c.name.split('·').pop()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Mobile Conductor Pill Selector */}
            <div className="grid grid-cols-2 gap-2.5 sm:hidden">
              {CONDUCTORS.map((c) => {
                const isSelected = c.id === selectedId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`text-left rounded-2xl p-3.5 transition-all touch-manipulation ${
                      isSelected ? 'bg-[#9E2E1D] text-[#F6F0E4]' : 'bg-white/8 text-[#D6C7B6]'
                    }`}
                  >
                    <div className="font-editorial font-black text-base">{c.name}</div>
                    <div className="font-mono-tech text-[10px] opacity-80 mt-0.5">{c.orchestra}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conductor Dossier Card */}
          <div className="lg:col-span-5 rounded-[1.8rem] bg-[#EFE6D5] text-[#1D191A] p-5 sm:p-6 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)]">
            <div className="flex items-center justify-between gap-2">
              <span
                className="px-2.5 py-0.5 rounded-full text-white font-mono-tech text-[11px] font-bold"
                style={{ backgroundColor: active.color }}
              >
                {active.enName}
              </span>
              <span className="font-mono-tech text-[11px] text-[#6B5A4E]">
                自由度 {active.x} · 体量 {active.y}
              </span>
            </div>

            <h4 className="font-editorial font-black text-2xl sm:text-3xl mt-2.5">
              {active.name}
            </h4>
            <div className="text-xs font-bold text-[#9E2E1D] mt-0.5">{active.orchestra}</div>

            <p className="mt-3 text-sm leading-relaxed text-[#2C2522]">{active.description}</p>

            <div className="mt-4 space-y-2.5 rounded-2xl bg-[#231F20]/6 p-4 text-xs leading-relaxed">
              <div>
                <span className="font-bold text-[#9E2E1D]">速度脉搏：</span>
                <span className="text-[#2C2522]">{active.tempoStyle}</span>
              </div>
              <div>
                <span className="font-bold text-[#9E2E1D]">乐团音色：</span>
                <span className="text-[#2C2522]">{active.sonority}</span>
              </div>
              <div>
                <span className="font-bold text-[#9E2E1D]">镇馆实录：</span>
                <span className="text-[#2C2522] font-semibold">{active.signatureTrack}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Canonical Real Recordings Archive with localStorage Check-in */}
      <div className="rounded-[2.2rem] bg-[#EFE6D5] text-[#1D191A] p-5 sm:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#1D191A]/15">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9E2E1D] font-bold">
              <Disc3 className="w-3.5 h-3.5" />
              CANONICAL ARCHIVE · 权威实录打卡单
            </span>
            <h3 className="font-editorial font-black text-2xl sm:text-4xl mt-1">
              五张必听原声坐标
            </h3>
            <p className="text-xs sm:text-sm text-[#5C4E45] mt-1">
              真正的交响乐与弦乐四重奏只属于音乐厅空气里的震动。点开任意版本直听完整实录，听完打钩留存你的本机听单进度。
            </p>
          </div>

          <div className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#231F20] text-[#E6B86A] font-mono-tech text-xs font-bold">
            <span>已打卡</span>
            <span className="text-base text-white">
              {checkedIds.length} / {RECORDINGS.length}
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-3.5">
          {RECORDINGS.map((rec) => {
            const done = checkedIds.includes(rec.id);
            return (
              <div
                key={rec.id}
                className={`rounded-[1.5rem] p-4 sm:p-5 transition-all ${
                  done ? 'bg-[#231F20] text-[#F5EFE6]' : 'bg-[#F8F3EA] text-[#1D191A]'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleCheck(rec.id)}
                      aria-label={done ? `取消打卡 ${rec.work}` : `打卡 ${rec.work}`}
                      className="mt-0.5 shrink-0 cursor-pointer touch-manipulation"
                    >
                      {done ? (
                        <CheckCircle2 className="w-6 h-6 text-[#E6B86A]" />
                      ) : (
                        <Circle className="w-6 h-6 text-[#9E2E1D]/60 hover:text-[#9E2E1D]" />
                      )}
                    </button>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h4 className="font-editorial font-black text-lg sm:text-xl">
                          {rec.work}
                        </h4>
                        <span
                          className={`text-xs font-bold ${
                            done ? 'text-[#E6B86A]' : 'text-[#9E2E1D]'
                          }`}
                        >
                          {rec.movement}
                        </span>
                      </div>

                      <div
                        className={`text-xs font-bold ${
                          done ? 'text-[#D6C7B6]' : 'text-[#5C4E45]'
                        }`}
                      >
                        推荐版本：{rec.performers}
                      </div>

                      <div
                        className={`font-mono-tech text-[11px] rounded-xl px-3 py-1.5 inline-block ${
                          done
                            ? 'bg-white/10 text-[#F4C97A]'
                            : 'bg-[#9E2E1D]/10 text-[#7A2417]'
                        }`}
                      >
                        听点坐标：{rec.timestampCue}
                      </div>

                      <p
                        className={`text-xs sm:text-sm leading-relaxed pt-0.5 ${
                          done ? 'text-[#E3D8CA]' : 'text-[#3A312D]'
                        }`}
                      >
                        {rec.note}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap md:flex-col gap-2 shrink-0 pl-9 md:pl-0">
                    <a
                      href={rec.bilibiliUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-colors ${
                        done
                          ? 'bg-[#9E2E1D] hover:bg-[#B53822] text-white'
                          : 'bg-[#231F20] hover:bg-[#9E2E1D] text-[#F6F0E4]'
                      }`}
                    >
                      <span>B站实录</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={rec.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-colors ${
                        done
                          ? 'bg-white/12 hover:bg-white/20 text-[#F6F0E4]'
                          : 'bg-[#231F20]/10 hover:bg-[#231F20]/20 text-[#1D191A]'
                      }`}
                    >
                      <span>YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
