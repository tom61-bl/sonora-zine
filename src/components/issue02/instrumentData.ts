import type { TimbreType } from '../../lib/audioEngine';

export interface InstrumentItem {
  id: TimbreType;
  name: string;
  en: string;
  color: string;
  gradientTo: string;
  vibeTag: string;
  quip: string;
  octaveShift: number; // relative to middle register (0 = C4, -1 = C3, -2 = C2, +1 = C5)
  metricVal: number; // for chapter-specific micro-chart (0..100)
  metricLabel: string;
  rangeStartPct: number; // 0..100 across C1..C7
  rangeWidthPct: number;
}

export interface RhythmPattern {
  id: string;
  name: string;
  sub: string;
  stepMs: number;
  // semitone offsets from C in instrument's natural octave, or null for rest
  notes: (number | null)[];
  durations: number[]; // in seconds
}

export interface FamilySpec {
  id: string;
  anchorId: string;
  chapterNum: string;
  name: string;
  en: string;
  bgWord: string;
  baseBg: string;
  accentText: string;
  intro: string;
  chartTitle: string;
  chartType: 'range' | 'overtone' | 'length' | 'mechanism' | 'decay' | 'clipping';
  rhythms: [RhythmPattern, RhythmPattern];
  instruments: InstrumentItem[];
}

const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export function transposeFromC(semitones: number, baseOctave: number): string {
  const total = baseOctave * 12 + semitones;
  const oct = Math.floor(total / 12);
  const pc = ((total % 12) + 12) % 12;
  return `${NOTE_NAMES[pc]}${Math.max(1, Math.min(6, oct))}`;
}

export const FAMILIES: FamilySpec[] = [
  {
    id: 'strings',
    anchorId: 'fam-strings',
    chapterNum: '01',
    name: '弦乐家族',
    en: 'STRINGS · 漆木酒红系',
    bgWord: 'STRINGS',
    baseBg: '#3A1419',
    accentText: '#F4C9A8',
    intro: '百年枫木与马尾弓毛的摩擦。体型越娇小，嗓音越炽热高亢；体型越庞大，共鸣越深沉如大地。',
    chartTitle: '音域领地分布图 · 体型越大，领地越深',
    chartType: 'range',
    rhythms: [
      {
        id: 'waltz',
        name: '3/4 维也纳圆舞曲',
        sub: '蓬-嚓-嚓 优雅起伏',
        stepMs: 320,
        notes: [0, 4, 7, 12, 7, 4],
        durations: [0.55, 0.28, 0.28, 0.55, 0.28, 0.35],
      },
      {
        id: 'drama',
        name: '戏剧性快弓推进',
        sub: '小调紧绷张力',
        stepMs: 220,
        notes: [0, 3, 7, 3, 8, 7, 3, 0],
        durations: [0.24, 0.24, 0.24, 0.24, 0.3, 0.24, 0.24, 0.45],
      },
    ],
    instruments: [
      { id: 'violin', name: '小提琴', en: 'Violin', color: '#8F262E', gradientTo: '#4B1218', vibeTag: '炽热女高音', quip: '交响乐团的第一主角，如绸缎般穿透云端。', octaveShift: 4, metricVal: 94, metricLabel: 'G3–E7', rangeStartPct: 48, rangeWidthPct: 46 },
      { id: 'viola', name: '中提琴', en: 'Viola', color: '#6E2034', gradientTo: '#350E1A', vibeTag: '隐忍暖男', quip: '略带鼻音的暗哑温润，藏在乐队中央最懂悲悯。', octaveShift: 3, metricVal: 74, metricLabel: 'C3–A5', rangeStartPct: 35, rangeWidthPct: 38 },
      { id: 'cello', name: '大提琴', en: 'Cello', color: '#4E221D', gradientTo: '#240E0C', vibeTag: '最像人声', quip: '浑厚深情的男中音，一拉弓就让人想叹气。', octaveShift: 2, metricVal: 54, metricLabel: 'C2–A4', rangeStartPct: 18, rangeWidthPct: 38 },
      { id: 'contrabass', name: '低音提琴', en: 'Contrabass', color: '#2A1514', gradientTo: '#120909', vibeTag: '大地基石', quip: '比人还高的大块头，负责让地板微微震动。', octaveShift: 1, metricVal: 26, metricLabel: 'E1–G3', rangeStartPct: 4, rangeWidthPct: 30 },
      { id: 'harp', name: '古典竖琴', en: 'Harp', color: '#7D4B43', gradientTo: '#3E221E', vibeTag: '流动星光', quip: '47 根弦的指尖涟漪，一扫弦就把画面拖进梦境。', octaveShift: 4, metricVal: 86, metricLabel: 'C1–G7', rangeStartPct: 12, rangeWidthPct: 76 },
    ],
  },
  {
    id: 'woodwinds',
    anchorId: 'fam-woodwinds',
    chapterNum: '02',
    name: '木管家族',
    en: 'WOODWINDS · 孔雀松青系',
    bgWord: 'WINDS',
    baseBg: '#16312B',
    accentText: '#BCE3D8',
    intro: '把呼吸吹进木管与芦苇哨片。没有两件木管长得一样，它们的个性从晨雾飞鸟一直延伸到幽默老顽童。',
    chartTitle: '泛音明亮指纹 · 无哨片纯净 vs 双簧片穿透',
    chartType: 'overtone',
    rhythms: [
      {
        id: 'pastoral',
        name: '6/8 田园牧歌',
        sub: '山谷微风摇曳',
        stepMs: 280,
        notes: [4, 7, 9, 7, 4, 2],
        durations: [0.42, 0.26, 0.42, 0.26, 0.42, 0.55],
      },
      {
        id: 'staccato',
        name: '巴洛克跳音对话',
        sub: '轻巧灵动颗粒感',
        stepMs: 200,
        notes: [0, 4, 7, 4, 5, 9, 7, 0],
        durations: [0.18, 0.18, 0.18, 0.18, 0.18, 0.18, 0.22, 0.42],
      },
    ],
    instruments: [
      { id: 'piccolo', name: '短笛', en: 'Piccolo', color: '#67918C', gradientTo: '#2E4C49', vibeTag: '云端哨兵', quip: '全团最小却最响亮，轻轻一吹就能盖过百人乐队。', octaveShift: 5, metricVal: 98, metricLabel: '无哨片·极亮', rangeStartPct: 68, rangeWidthPct: 30 },
      { id: 'flute', name: '长笛', en: 'Flute', color: '#477471', gradientTo: '#1F3A38', vibeTag: '月光气流', quip: '银管空气流淌，纯净无杂质，像森林里的清晨露水。', octaveShift: 4, metricVal: 82, metricLabel: '无哨片·纯净', rangeStartPct: 50, rangeWidthPct: 40 },
      { id: 'clarinet', name: '单簧管', en: 'Clarinet', color: '#275851', gradientTo: '#112B27', vibeTag: '丝滑奶油', quip: '从古典到爵士通吃，中低音区像融化的黑巧克力。', octaveShift: 4, metricVal: 66, metricLabel: '单簧片·圆润', rangeStartPct: 34, rangeWidthPct: 44 },
      { id: 'oboe', name: '双簧管', en: 'Oboe', color: '#2D4D33', gradientTo: '#142618', vibeTag: '定音女王', quip: '天生带一丝忧郁穿透力，连整个交响乐团都要跟它对音。', octaveShift: 4, metricVal: 78, metricLabel: '双簧片·穿透', rangeStartPct: 44, rangeWidthPct: 34 },
      { id: 'bassoon', name: '巴松', en: 'Bassoon', color: '#1B3122', gradientTo: '#0B170F', vibeTag: '冷面喜剧人', quip: '木管里的低音老爷爷，既能讲冷笑话也能深情悲叹。', octaveShift: 2, metricVal: 42, metricLabel: '双簧片·醇厚', rangeStartPct: 16, rangeWidthPct: 34 },
    ],
  },
  {
    id: 'brass',
    anchorId: 'fam-brass',
    chapterNum: '03',
    name: '铜管家族',
    en: 'BRASS · 古铜鎏金系',
    bgWord: 'BRASS',
    baseBg: '#3D2212',
    accentText: '#F6DCA6',
    intro: '金属管身里压缩的雷霆与荣耀。它们平时安静坐在后排，一旦起身齐奏，整个音乐厅的空气都会燃烧。',
    chartTitle: '管身拉直长度图 · 圆号竟然藏了近 4 米铜管！',
    chartType: 'length',
    rhythms: [
      {
        id: 'fanfare',
        name: '4/4 凯旋号角',
        sub: '英雄出征进行曲',
        stepMs: 260,
        notes: [0, 0, 7, 7, 12, 11, 7],
        durations: [0.22, 0.22, 0.36, 0.22, 0.45, 0.25, 0.65],
      },
      {
        id: 'jazz-brass',
        name: '爵士摇摆铜管',
        sub: '蓝调切分律动',
        stepMs: 280,
        notes: [0, 3, 5, 6, 7, 10, 7],
        durations: [0.26, 0.26, 0.2, 0.26, 0.35, 0.26, 0.55],
      },
    ],
    instruments: [
      { id: 'trumpet', name: '小号', en: 'Trumpet', color: '#C28F2C', gradientTo: '#6B4810', vibeTag: '锋芒荣耀', quip: '古典里吹响凯旋，爵士里则是深夜最迷人的浪子。', octaveShift: 4, metricVal: 26, metricLabel: '拉直 1.4 米', rangeStartPct: 45, rangeWidthPct: 35 },
      { id: 'french_horn', name: '圆号', en: 'French Horn', color: '#945C22', gradientTo: '#4A2B0C', vibeTag: '森林贵族', quip: '最温柔的铜管，自带山谷回声，也是最容易吹破音的贵族。', octaveShift: 3, metricVal: 68, metricLabel: '拉直 3.7 米', rangeStartPct: 28, rangeWidthPct: 42 },
      { id: 'trombone', name: '长号', en: 'Trombone', color: '#6B3A19', gradientTo: '#331909', vibeTag: '滑音史诗', quip: '靠伸缩拉管变音，庄严时像神殿大门，俏皮时又能滑稽滑音。', octaveShift: 3, metricVal: 52, metricLabel: '拉直 2.7 米', rangeStartPct: 20, rangeWidthPct: 36 },
      { id: 'tuba', name: '大号', en: 'Tuba', color: '#3D2212', gradientTo: '#1A0D06', vibeTag: '巨兽引擎', quip: '重达十余公斤的黄铜巨兽，一口气吐出地动山摇的低音。', octaveShift: 2, metricVal: 100, metricLabel: '拉直 5.5 米', rangeStartPct: 4, rangeWidthPct: 28 },
    ],
  },
  {
    id: 'keys',
    anchorId: 'fam-keys',
    chapterNum: '04',
    name: '键盘与拨弦',
    en: 'KEYS & PLUCKED · 午夜普鲁士蓝系',
    bgWord: 'KEYS',
    baseBg: '#15243C',
    accentText: '#D6E4F5',
    intro: '同样是黑白琴键，内部藏着截然不同的机关：琴槌砸弦、羽管拨弦、巨型风箱吹气，还有东方指尖的千年余韵。',
    chartTitle: '内部发声机关图 · 击弦 / 拨弦 / 气流 / 敲钢片',
    chartType: 'mechanism',
    rhythms: [
      {
        id: 'arpeggio',
        name: '巴赫流水琶音',
        sub: '颗粒分明的复调律动',
        stepMs: 210,
        notes: [0, 4, 7, 12, 16, 12, 7, 4],
        durations: [0.35, 0.35, 0.35, 0.35, 0.45, 0.35, 0.35, 0.5],
      },
      {
        id: 'nocturne',
        name: '夜曲摇曳呼吸',
        sub: '温柔抒情切分',
        stepMs: 340,
        notes: [0, 7, 11, 14, 12, 7],
        durations: [0.6, 0.45, 0.45, 0.65, 0.45, 0.75],
      },
    ],
    instruments: [
      { id: 'piano', name: '施坦威钢琴', en: 'Grand Piano', color: '#1B3252', gradientTo: '#0C1728', vibeTag: '乐器之王', quip: '毛毡琴槌击弦，从耳语到雷霆，一台琴就是半个交响乐团。', octaveShift: 4, metricVal: 95, metricLabel: '击弦 · 全能', rangeStartPct: 5, rangeWidthPct: 90 },
      { id: 'harpsichord', name: '羽管键琴', en: 'Harpsichord', color: '#2E4A75', gradientTo: '#16243D', vibeTag: '巴洛克珍珠', quip: '用鸟羽拨弦，清脆璀璨、无法渐强，自带 17 世纪宫廷滤镜。', octaveShift: 4, metricVal: 72, metricLabel: '拨弦 · 颗粒', rangeStartPct: 24, rangeWidthPct: 60 },
      { id: 'organ', name: '教堂管风琴', en: 'Pipe Organ', color: '#222E4A', gradientTo: '#0E1424', vibeTag: '建筑即乐器', quip: '数千根金属音管齐鸣，气势恢宏如神明降临与星际穿越。', octaveShift: 3, metricVal: 98, metricLabel: '气流 · 永恒', rangeStartPct: 2, rangeWidthPct: 94 },
      { id: 'celesta', name: '钢片琴', en: 'Celesta', color: '#5C7C9E', gradientTo: '#2A3F57', vibeTag: '魔法星屑', quip: '敲击钢片发出天籁微光——《哈利波特》与《糖梅仙子》的秘密武器。', octaveShift: 5, metricVal: 64, metricLabel: '击钢片 · 星光', rangeStartPct: 52, rangeWidthPct: 40 },
      { id: 'guqin', name: '东方古琴/筝', en: 'Oriental Pluck', color: '#1D3840', gradientTo: '#0C1A1F', vibeTag: '山水留白', quip: '一拨一按尽是留白余韵，用最少的音符画出最远的意境。', octaveShift: 4, metricVal: 58, metricLabel: '指拨 · 余韵', rangeStartPct: 30, rangeWidthPct: 48 },
    ],
  },
  {
    id: 'percussion',
    anchorId: 'fam-percussion',
    chapterNum: '05',
    name: '打击乐家族',
    en: 'PERCUSSION · 火山岩紫系（含非洲鼓）',
    bgWord: 'PULSE',
    baseBg: '#2C1627',
    accentText: '#F0CFE3',
    intro: '人类最古老的心跳语言。从非洲部落手拍羊皮的狂野复节奏，到音乐厅里定音鼓与管钟的庄严共鸣。',
    chartTitle: '敲击余韵衰减曲线 · 干脆利落 vs 悠长钟鸣',
    chartType: 'decay',
    rhythms: [
      {
        id: 'african',
        name: '西非 3:2 部落复节奏',
        sub: '原始心跳切分律动',
        stepMs: 210,
        notes: [0, 7, 12, 7, 0, 12, 7, 4],
        durations: [0.22, 0.18, 0.22, 0.18, 0.25, 0.18, 0.22, 0.3],
      },
      {
        id: 'symphonic',
        name: '交响定音鼓推进',
        sub: '重拍奠基与钟声回响',
        stepMs: 300,
        notes: [0, null, 7, 0, 12, null, 7, 0],
        durations: [0.55, 0.2, 0.45, 0.5, 0.65, 0.2, 0.45, 0.75],
      },
    ],
    instruments: [
      { id: 'djembe', name: '非洲鼓', en: 'Djembe', color: '#874329', gradientTo: '#3D1B0F', vibeTag: '部落心脏', quip: '赤手拍出低、中、高三种音色，是现代一切律动的共同祖先。', octaveShift: 4, metricVal: 32, metricLabel: '0.3s 极速干脆', rangeStartPct: 22, rangeWidthPct: 26 },
      { id: 'timpani', name: '定音鼓', en: 'Timpani', color: '#46223C', gradientTo: '#1F0D1B', vibeTag: '有音高的雷鸣', quip: '脚踩踏板可以实时调音高，交响乐团高潮前的终极推手。', octaveShift: 2, metricVal: 60, metricLabel: '1.2s 深沉滚动', rangeStartPct: 10, rangeWidthPct: 24 },
      { id: 'marimba', name: '马林巴木琴', en: 'Marimba', color: '#743B2E', gradientTo: '#361912', vibeTag: '热带暖木', quip: '红木琴键配共鸣管，像温暖的雨点敲打在实木屋檐上。', octaveShift: 4, metricVal: 45, metricLabel: '0.6s 温润木质', rangeStartPct: 30, rangeWidthPct: 48 },
      { id: 'vibraphone', name: '颤音琴', en: 'Vibraphone', color: '#5E4566', gradientTo: '#2B1E30', vibeTag: '爵士微光', quip: '铝片下方藏着旋转风扇，让声音自带梦幻颤音与午夜霓虹感。', octaveShift: 4, metricVal: 78, metricLabel: '2.2s 梦幻颤音', rangeStartPct: 44, rangeWidthPct: 38 },
      { id: 'tubular_bells', name: '管钟', en: 'Tubular Bells', color: '#36283B', gradientTo: '#17101A', vibeTag: '教堂钟声', quip: '两米长金属管一锤敲下，余韵庄严绵长，常预示宿命降临。', octaveShift: 4, metricVal: 98, metricLabel: '4.0s 教堂余韵', rangeStartPct: 48, rangeWidthPct: 32 },
    ],
  },
  {
    id: 'rock',
    anchorId: 'fam-rock',
    chapterNum: '06',
    name: '摇滚电声家族',
    en: 'ROCK ELECTRIC · 复古真空管烟熏系',
    bgWord: 'ROCK',
    baseBg: '#291516',
    accentText: '#F5C4A1',
    intro: '当原声木头接上拾音器与真空管音箱，声波被电流推到过载咆哮——青春、反叛与荷尔蒙瞬间有了形状。',
    chartTitle: '声波失真进化图 · 从光滑正弦到电流削波咆哮',
    chartType: 'clipping',
    rhythms: [
      {
        id: 'hard-rock',
        name: '4/4 硬摇滚强力推进',
        sub: '电吉他 Riff × 重击节拍',
        stepMs: 220,
        notes: [4, 4, 7, 9, 4, 4, 10, 9],
        durations: [0.24, 0.24, 0.3, 0.32, 0.24, 0.24, 0.28, 0.45],
      },
      {
        id: 'blues-shuffle',
        name: '布鲁斯 Shuffle 摇摆',
        sub: '沧桑蓝调切分 Riff',
        stepMs: 260,
        notes: [0, 3, 5, 6, 7, 3, 0],
        durations: [0.3, 0.26, 0.26, 0.24, 0.34, 0.26, 0.55],
      },
    ],
    instruments: [
      { id: 'acoustic_guitar', name: '原声木吉他', en: 'Acoustic Guitar', color: '#9E5A32', gradientTo: '#4B2814', vibeTag: '民谣篝火', quip: '钢弦与木箱的直接拥抱，一把琴就能撑起整首民谣故事。', octaveShift: 3, metricVal: 22, metricLabel: '0% 失真·原声', rangeStartPct: 26, rangeWidthPct: 48 },
      { id: 'clean_guitar', name: '电吉他清音', en: 'Clean Electric', color: '#7D3F2A', gradientTo: '#3A1B11', vibeTag: '晶莹复古', quip: '未加失真的电吉他清澈如玻璃，是爵士与 City Pop 的灵魂。', octaveShift: 3, metricVal: 44, metricLabel: '20% 暖管微染', rangeStartPct: 28, rangeWidthPct: 48 },
      { id: 'distortion_guitar', name: '失真电吉他', en: 'Distortion Guitar', color: '#632524', gradientTo: '#2E0E0E', vibeTag: '电流咆哮', quip: '把放大器拧爆将声波顶部削平，激发出最令人肾上腺素飙升的泛音。', octaveShift: 3, metricVal: 96, metricLabel: '95% 削波咆哮', rangeStartPct: 28, rangeWidthPct: 48 },
      { id: 'electric_bass', name: '电贝斯', en: 'Electric Bass', color: '#3B2020', gradientTo: '#1A0D0D', vibeTag: '隐形操控者', quip: '平时你以为没听到它，一旦关掉它，整支乐队瞬间失去灵魂与地心引力。', octaveShift: 2, metricVal: 62, metricLabel: '低频律动地基', rangeStartPct: 6, rangeWidthPct: 30 },
      { id: 'rock_drums', name: '摇滚架子鼓', en: 'Rock Drum Kit', color: '#26191D', gradientTo: '#110A0C', vibeTag: '全场发动机', quip: '手脚并用掌控全场脉冲，一记军鼓就能让万人体育场同时起跳。', octaveShift: 4, metricVal: 84, metricLabel: '脉冲能量核', rangeStartPct: 14, rangeWidthPct: 38 },
    ],
  },
];

export const ALL_PITCHED_INSTRUMENTS: (InstrumentItem & { familyName: string; familyId: string })[] = FAMILIES.flatMap((f) =>
  f.instruments.map((inst) => ({ ...inst, familyName: f.name, familyId: f.id }))
);
