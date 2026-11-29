export type GenreId = 'classical' | 'jazz' | 'rock' | 'pop' | 'world' | 'screen';

export interface CanonicalTrack {
  id: string;
  title: string;
  artist: string;
  year: string;
  cueTime: string;
  listeningNote: string;
  bilibiliQuery: string;
  youtubeQuery: string;
  localAudioFile: string;
  tag: string;
}

export interface GenreRadarProfile {
  id: GenreId;
  name: string;
  en: string;
  color: string;
  textColor: string;
  tagline: string;
  // [宏观结构, 即兴自由度, 节奏律动, 和声深度, 制作与声景, 传唱直觉]
  scores: [number, number, number, number, number, number];
}

export const RADAR_AXES = [
  '宏观结构',
  '即兴自由',
  '节奏律动',
  '和声深度',
  '声景制作',
  '传唱直觉',
] as const;

export const GENRE_RADAR_PROFILES: GenreRadarProfile[] = [
  {
    id: 'classical',
    name: '古典音乐',
    en: 'CLASSICAL',
    color: '#1E4AD8',
    textColor: '#FFFFFF',
    tagline: '书面总谱撑起跨世纪的宏大时间建筑',
    scores: [98, 22, 54, 96, 68, 52],
  },
  {
    id: 'jazz',
    name: '爵士乐',
    en: 'JAZZ',
    color: '#F5A623',
    textColor: '#171717',
    tagline: '蓝调摇摆与高叠和弦上的即时现场对话',
    scores: [64, 98, 92, 95, 58, 56],
  },
  {
    id: 'rock',
    name: '摇滚乐',
    en: 'ROCK',
    color: '#F2353C',
    textColor: '#FFFFFF',
    tagline: '电吉他过载失真与强力和弦的物理冲撞',
    scores: [72, 62, 86, 65, 84, 82],
  },
  {
    id: 'pop',
    name: '流行 / R&B / 嘻哈',
    en: 'POP · HIP-HOP',
    color: '#FF5AA5',
    textColor: '#171717',
    tagline: '三分钟钩子工程、灵歌律动与采样切片',
    scores: [74, 58, 95, 68, 94, 98],
  },
  {
    id: 'world',
    name: '民族与世界传统',
    en: 'FOLK & WORLD',
    color: '#00A66C',
    textColor: '#FFFFFF',
    tagline: '跳出十二平均律的微分音、留白与复节奏',
    scores: [68, 84, 90, 74, 48, 72],
  },
  {
    id: 'screen',
    name: '电子与影视配乐',
    en: 'ELECTRONIC · OST',
    color: '#0088E8',
    textColor: '#FFFFFF',
    tagline: '把音色雕成空间，让动机紧贴画面呼吸',
    scores: [86, 44, 82, 82, 99, 78],
  },
];

export const CANONICAL_TRACKS: Record<GenreId, CanonicalTrack[]> = {
  classical: [
    {
      id: 'bach-bwv1007',
      title: '《G 大调第一无伴奏大提琴组曲》前奏曲 BWV 1007',
      artist: '巴赫 · 推荐卡萨尔斯 / 马友友录音',
      year: 'c.1720',
      cueTime: '00:00 — 01:10',
      listeningNote: '留意单旋律大提琴如何用连绵分解琶音，在人耳里同时撑起低音根音与上方和声两层空间。',
      bilibiliQuery: '巴赫 G大调第一无伴奏大提琴组曲 马友友',
      youtubeQuery: 'Bach Cello Suite No 1 Prelude Yo-Yo Ma',
      localAudioFile: 'bach-bwv1007.mp3',
      tag: '巴洛克复调',
    },
    {
      id: 'beethoven-sym5',
      title: '《c 小调第五交响曲》第一乐章 Op.67',
      artist: '贝多芬 · 推荐小克莱伯指挥维也纳爱乐',
      year: '1808',
      cueTime: '03:00 附近',
      listeningNote: '全乐队在急促撞击后突然收声，双簧管在彻底寂静里吹出一段短暂却刺骨的孤独独白。',
      bilibiliQuery: '贝多芬第五交响曲 小克莱伯 维也纳爱乐',
      youtubeQuery: 'Beethoven Symphony 5 Carlos Kleiber Vienna Philharmonic',
      localAudioFile: 'beethoven-sym5.mp3',
      tag: '古典奏鸣曲式',
    },
    {
      id: 'debussy-lamer',
      title: '《大海》第一乐章《从黎明到正午的海上》',
      artist: '德彪西 · 推荐阿巴多 / 布列兹指挥版',
      year: '1905',
      cueTime: '02:15 — 04:00',
      listeningNote: '听法国印象派如何放弃直白主旋律，改用木管碎片、竖琴水纹与弦乐颤音拼出海面光影。',
      bilibiliQuery: '德彪西 大海 阿巴多',
      youtubeQuery: 'Debussy La Mer Claudio Abbado',
      localAudioFile: 'debussy-lamer.mp3',
      tag: '印象派色块',
    },
  ],
  jazz: [
    {
      id: 'miles-sowhat',
      title: '《So What》',
      artist: 'Miles Davis · 专辑 Kind of Blue',
      year: '1959',
      cueTime: '00:00 — 01:35',
      listeningNote: '调式爵士的开山坐标。听开篇贝斯与钢琴的冷静问答，以及小号与萨克斯轮流独奏时的巨大留白。',
      bilibiliQuery: 'Miles Davis So What Kind of Blue',
      youtubeQuery: 'Miles Davis So What official audio',
      localAudioFile: 'miles-sowhat.mp3',
      tag: '调式爵士',
    },
    {
      id: 'brubeck-takefive',
      title: '《Take Five》',
      artist: 'The Dave Brubeck Quartet',
      year: '1959',
      cueTime: '01:55 鼓手独奏',
      listeningNote: '五四奇数拍的传世范本。钢琴与贝斯稳稳咬住三加二律动，中音萨克斯在其上滑行，随后交棒给鼓手即兴。',
      bilibiliQuery: 'Dave Brubeck Take Five 原版',
      youtubeQuery: 'Dave Brubeck Take Five official',
      localAudioFile: 'brubeck-takefive.mp3',
      tag: '5/4 奇数摇摆',
    },
    {
      id: 'evans-debby',
      title: '《Waltz for Debby》',
      artist: 'Bill Evans Trio · 村锋俱乐部现场',
      year: '1961',
      cueTime: '00:45 — 02:30',
      listeningNote: '钢琴、低音提琴与鼓不再是主配关系，而是三方平等对话。留心背景里酒杯轻碰与低语构成的真实临场感。',
      bilibiliQuery: 'Bill Evans Waltz for Debby Village Vanguard',
      youtubeQuery: 'Bill Evans Trio Waltz for Debby 1961',
      localAudioFile: 'evans-debby.mp3',
      tag: '室内乐三重奏',
    },
  ],
  rock: [
    {
      id: 'beatles-aday',
      title: '《A Day in the Life》',
      artist: 'The Beatles · 专辑 Sgt. Pepper',
      year: '1967',
      cueTime: '01:45 & 03:50 管弦爬升',
      listeningNote: '录音室艺术摇滚的分水岭。民谣木吉他声线滑入四十人管弦乐团的无调性爬升，最终落在长达四十秒的钢琴齐奏余震上。',
      bilibiliQuery: 'The Beatles A Day in the Life',
      youtubeQuery: 'The Beatles A Day in the Life remastered',
      localAudioFile: 'beatles-aday.mp3',
      tag: '录音室艺术摇滚',
    },
    {
      id: 'pinkfloyd-time',
      title: '《Time》',
      artist: 'Pink Floyd · 专辑 The Dark Side of the Moon',
      year: '1973',
      cueTime: '03:30 电吉他独奏',
      listeningNote: '前卫摇滚概念专辑的巅峰样本。开场钟表齐鸣切入冷峻鼓点，大卫·吉尔摩随后拉出极具歌唱性的推弦长音。',
      bilibiliQuery: 'Pink Floyd Time Dark Side of the Moon',
      youtubeQuery: 'Pink Floyd Time official audio',
      localAudioFile: 'pinkfloyd-time.mp3',
      tag: '前卫概念专辑',
    },
    {
      id: 'queen-bohemian',
      title: '《Bohemian Rhapsody》',
      artist: 'Queen',
      year: '1975',
      cueTime: '03:03 歌剧段 → 04:08 重金属齐奏',
      listeningNote: '彻底抛弃副歌循环的摇滚歌剧，在六分钟里无缝拼接清唱合唱、钢琴叙事、多轨歌剧对唱与硬摇滚爆裂齐奏。',
      bilibiliQuery: 'Queen Bohemian Rhapsody 官方',
      youtubeQuery: 'Queen Bohemian Rhapsody official video',
      localAudioFile: 'queen-bohemian.mp3',
      tag: '摇滚歌剧',
    },
  ],
  pop: [
    {
      id: 'mj-billiejean',
      title: '《Billie Jean》',
      artist: 'Michael Jackson · 制作人 Quincy Jones',
      year: '1982',
      cueTime: '00:00 — 00:35 前奏引擎',
      listeningNote: '现代流行工业的精密教科书。干脆利落的真鼓打底，两小节贝斯律动一进来就锁死了整首歌的呼吸频率。',
      bilibiliQuery: 'Michael Jackson Billie Jean 官方',
      youtubeQuery: 'Michael Jackson Billie Jean official video',
      localAudioFile: 'mj-billiejean.mp3',
      tag: '流行制作范本',
    },
    {
      id: 'marvin-whatsgoingon',
      title: '《What’s Going On》',
      artist: 'Marvin Gaye',
      year: '1971',
      cueTime: '00:00 — 01:15 派对入场',
      listeningNote: '灵魂乐与当代 R&B 的精神高地。人群谈笑声自然溶进温暖弦乐与康加鼓，多轨叠加的人声如低语般直击人心。',
      bilibiliQuery: 'Marvin Gaye Whats Going On',
      youtubeQuery: 'Marvin Gaye Whats Going On official audio',
      localAudioFile: 'marvin-whatsgoingon.mp3',
      tag: '灵歌与 R&B',
    },
    {
      id: 'kendrick-alright',
      title: '《Alright》',
      artist: 'Kendrick Lamar · 制作人 Pharrell Williams',
      year: '2015',
      cueTime: '00:25 — 01:20 切分流',
      listeningNote: '普利策奖得主的当代嘻哈杰作。爵士萨克斯切片在暗涌鼓点里穿梭，人声说唱以高密度内部押韵与切分拍层层推进。',
      bilibiliQuery: 'Kendrick Lamar Alright',
      youtubeQuery: 'Kendrick Lamar Alright official audio',
      localAudioFile: 'kendrick-alright.mp3',
      tag: '当代爵士嘻哈',
    },
  ],
  world: [
    {
      id: 'guan-liushui',
      title: '古琴曲《流水》',
      artist: '管平湖 · 1950 年代历史录音',
      year: '1950s',
      cueTime: '03:20 七十二滚拂',
      listeningNote: '曾刻在金唱片上随旅行者号飞向深空的东方之声。前段清雅克制，中段滚拂技法骤然掀起浩荡江涛，尾音则留给指尖滑弦的余韵。',
      bilibiliQuery: '管平湖 流水 古琴 原版录音',
      youtubeQuery: 'Guan Pinghu Flowing Water Guqin',
      localAudioFile: 'guan-liushui.mp3',
      tag: '东亚古琴美学',
    },
    {
      id: 'piazzolla-libertango',
      title: '《Libertango》',
      artist: 'Ástor Piazzolla',
      year: '1974',
      cueTime: '00:00 — 01:20 班多钮推进',
      listeningNote: '阿根廷新探戈革命的宣言。班多钮手风琴用锋利的重音切分，把布宜诺斯艾利斯街头舞曲推向融合巴赫对位与爵士张力的艺术高度。',
      bilibiliQuery: 'Piazzolla Libertango 1974 原版',
      youtubeQuery: 'Astor Piazzolla Libertango 1974 original',
      localAudioFile: 'piazzolla-libertango.mp3',
      tag: '拉美新探戈',
    },
    {
      id: 'ravi-raga',
      title: '《Raga Bhimpalasi》',
      artist: 'Ravi Shankar · 西塔琴与塔布拉鼓',
      year: '1960s',
      cueTime: '02:00 散板滑音 → 中段加速',
      listeningNote: '印度古典拉格体系的绝佳入口。坦布拉琴拉出恒定低音嗡鸣，西塔琴在其上用极细微的拉弦微分音缓缓铺陈，待塔布拉鼓加入后步步提速。',
      bilibiliQuery: 'Ravi Shankar Raga Bhimpalasi 西塔琴',
      youtubeQuery: 'Ravi Shankar Raga Bhimpalasi sitar',
      localAudioFile: 'ravi-raga.mp3',
      tag: '南亚拉格微分音',
    },
  ],
  screen: [
    {
      id: 'sakamoto-merry',
      title: '《Merry Christmas Mr. Lawrence》',
      artist: '坂本龙一 · 1983 电影原声带',
      year: '1983',
      cueTime: '00:00 — 01:40 主题显现',
      listeningNote: '东方五声调式与西洋弦乐、原声钢琴的绝美相遇。克制工整的分解织体下，藏着宿命般的凛冽与温柔。',
      bilibiliQuery: '坂本龙一 Merry Christmas Mr Lawrence 原声',
      youtubeQuery: 'Ryuichi Sakamoto Merry Christmas Mr Lawrence original',
      localAudioFile: 'sakamoto-merry.mp3',
      tag: '东方影乐诗意',
    },
    {
      id: 'zimmer-cornfield',
      title: '《Cornfield Chase》',
      artist: 'Hans Zimmer · 《星际穿越》原声带',
      year: '2014',
      cueTime: '01:02 巨型管风琴全开',
      listeningNote: '在伦敦圣殿教堂实地录制的百年巨型管风琴。极简三连音琶音像时钟齿轮般逐层叠加，把日常田野瞬间拉升至深空敬畏感。',
      bilibiliQuery: 'Hans Zimmer Cornfield Chase 星际穿越 原声',
      youtubeQuery: 'Hans Zimmer Cornfield Chase Interstellar OST',
      localAudioFile: 'zimmer-cornfield.mp3',
      tag: '极简管风琴史诗',
    },
    {
      id: 'hisaishi-summer',
      title: '《Summer》',
      artist: '久石让 · 《菊次郎的夏天》原声带',
      year: '1999',
      cueTime: '00:00 — 00:55 弦乐拨奏对话',
      listeningNote: '原声钢琴与弦乐拨奏轻快接力，寥寥几笔明澈的节奏重音，便勾勒出蝉鸣与晴空交织的夏日公路记忆。',
      bilibiliQuery: '久石让 Summer 菊次郎的夏天 原声',
      youtubeQuery: 'Joe Hisaishi Summer Kikujiro OST',
      localAudioFile: 'hisaishi-summer.mp3',
      tag: '原声弦乐叙事',
    },
    {
      id: 'daftpunk-giorgio',
      title: '《Giorgio by Moroder》',
      artist: 'Daft Punk · 专辑 Random Access Memories',
      year: '2013',
      cueTime: '01:48 合成器脉冲点燃 → 05:20 爵士乐队齐奏',
      listeningNote: '电子舞曲与真实录音室乐队的九分钟史诗对话。开篇由电子先驱莫罗德尔亲口讲述合成器如何打破规则，随后真鼓、弦乐与模块化合成器轮番爆发。',
      bilibiliQuery: 'Daft Punk Giorgio by Moroder',
      youtubeQuery: 'Daft Punk Giorgio by Moroder official audio',
      localAudioFile: 'daftpunk-giorgio.mp3',
      tag: '模拟合成 × 真乐队',
    },
  ],
};

export interface ClassicalEra {
  id: string;
  era: string;
  years: string;
  composers: string;
  textureDensity: number;
  orchestraSize: number;
  tonalFreedom: number;
  hallmark: string;
  detail: string;
  accent: string;
}

export const CLASSICAL_ERAS: ClassicalEra[] = [
  {
    id: 'baroque',
    era: '巴洛克时期',
    years: '1600 — 1750',
    composers: '巴赫 · 维瓦尔第 · 亨德尔',
    textureDensity: 92,
    orchestraSize: 28,
    tonalFreedom: 30,
    hallmark: '复调对位与通奏低音',
    detail: '多条独立旋律像建筑拱券一样相互咬合，羽管键琴与大提琴构筑稳定低音底座，追求庄严秩序与精密对位。',
    accent: '#FFD62E',
  },
  {
    id: 'classical',
    era: '古典主义',
    years: '1750 — 1820',
    composers: '海顿 · 莫扎特 · 贝多芬',
    textureDensity: 65,
    orchestraSize: 55,
    tonalFreedom: 48,
    hallmark: '奏鸣曲式与戏剧对比',
    detail: '主调音乐占据舞台中心，呈示、展开与再现三段结构如同剧本冲突。双管编制交响乐团正式定型，贝多芬则在晚期撑破了均衡边界。',
    accent: '#FF63A8',
  },
  {
    id: 'romantic',
    era: '浪漫主义',
    years: '1820 — 1900',
    composers: '肖邦 · 柏辽兹 · 马勒 · 柴可夫斯基',
    textureDensity: 84,
    orchestraSize: 96,
    tonalFreedom: 74,
    hallmark: '巨型管弦色彩与个人抒情',
    detail: '乐团编制扩张至百人以上，铜管与打击乐大幅增强。作曲家拥抱半音阶流动与标题叙事，让音乐直抒个体狂喜与悲恸。',
    accent: '#FF4B4B',
  },
  {
    id: 'modern',
    era: '印象派与 20 世纪',
    years: '1900 — 当代',
    composers: '德彪西 · 斯特拉文斯基 · 勋伯格',
    textureDensity: 88,
    orchestraSize: 82,
    tonalFreedom: 98,
    hallmark: '调性解放与音色独立',
    detail: '全音阶、五声音阶与不协和和弦不再等待解决。节奏重音剧烈错位，十二音体系与极简主义彻底改写了听觉语法。',
    accent: '#00D492',
  },
];

export interface JazzEraNode {
  id: string;
  name: string;
  decade: string;
  icon: string;
  bpm: string;
  keyTrait: string;
  desc: string;
}

export const JAZZ_ERAS: JazzEraNode[] = [
  {
    id: 'neworleans',
    name: '新奥尔良早期爵士',
    decade: '1910s',
    icon: '🎺',
    bpm: '110 BPM',
    keyTrait: '集体即兴',
    desc: '铜管军乐、布鲁斯蓝调音与拉格泰姆切分拍在港口街头汇流，小号、单簧管与长号同时即兴交织。',
  },
  {
    id: 'swing',
    name: '大乐队摇摆时代',
    decade: '1930s',
    icon: '🎷',
    bpm: '140 BPM',
    keyTrait: '舞厅摇摆律动',
    desc: '萨克斯与铜管声部列阵对答，轻快的三连音摇摆拍让爵士成为全美舞厅最炙手可热的流行引擎。',
  },
  {
    id: 'bebop',
    name: '波普革命 Bebop',
    decade: '1940s',
    icon: '⚡',
    bpm: '220+ BPM',
    keyTrait: '高速和声炫技',
    desc: '查理·帕克与迪兹·吉莱斯皮把爵士请出舞池，以极速八分音符和复杂替代和弦确立现代艺术音乐地位。',
  },
  {
    id: 'coolmodal',
    name: '冷爵士与调式爵士',
    decade: '1950s',
    icon: '🧊',
    bpm: '105 BPM',
    keyTrait: '极简留白空间',
    desc: '迈尔斯·戴维斯放慢呼吸，减少频繁转调，让乐手在单一中古调式上舒展如水墨般的旋律线条。',
  },
  {
    id: 'free',
    name: '自由爵士 Free Jazz',
    decade: '1960s',
    icon: '🌀',
    bpm: '自由速度',
    keyTrait: '打破和弦网格',
    desc: '奥内特·科尔曼与约翰·科尔特兰挣脱固定小节与和声框架，探索呐喊般的原始声响与集体能量碰撞。',
  },
  {
    id: 'fusion',
    name: '融合与当代新爵士',
    decade: '1970s — 今',
    icon: '🎛️',
    bpm: '96 — 130 BPM',
    keyTrait: '电声 × 嘻哈跨界',
    desc: '电钢琴、电贝斯与合成器入场，如今更与嘻哈碎拍、新灵魂乐共生，成为青年独立厂牌的活力源泉。',
  },
];

export interface JazzImprovStage {
  step: string;
  label: string;
  en: string;
  bars: string;
  role: string;
  color: string;
}

export const JAZZ_IMPROV_STAGES: JazzImprovStage[] = [
  {
    step: '01',
    label: '主题陈述',
    en: 'THE HEAD',
    bars: '32 小节',
    role: '全队齐奏核心主旋律，确立调性、速度和情感基调，这是整场即兴的共同暗号。',
    color: '#1E4AD8',
  },
  {
    step: '02',
    label: '乐手轮流独奏',
    en: 'SOLO CHORUSES',
    bars: '每人 2–4 轮',
    role: '小号、萨克斯、钢琴依次接管话筒。节奏组托住和声骨架，独奏者在同样小节框架里即时写诗。',
    color: '#F2353C',
  },
  {
    step: '03',
    label: '四小节接力',
    en: 'TRADING FOURS',
    bars: '4 + 4 交替',
    role: '管乐或钢琴吹奏四小节，鼓手立刻接四小节独奏回击。乐手彼此抛接节奏梗，把现场推向高潮。',
    color: '#00A66C',
  },
  {
    step: '04',
    label: '主题回归',
    en: 'HEAD OUT',
    bars: '32 小节收束',
    role: '经过漫长冒险后全员回到开篇主旋律，用默契的眼神和收尾和弦画下句号。',
    color: '#8E3CC8',
  },
];

export interface RockSubgenre {
  id: string;
  name: string;
  en: string;
  x: number; // 编曲复杂度 10-92
  y: number; // 能量与失真烈度 12-92
  color: string;
  bands: string;
  desc: string;
  signature: string;
}

export const ROCK_SUBGENRES: RockSubgenre[] = [
  {
    id: 'blues-rock',
    name: '布鲁斯摇滚',
    en: 'Blues Rock',
    x: 28,
    y: 44,
    color: '#F5A623',
    bands: 'Cream · Jimi Hendrix · The Rolling Stones',
    desc: '把芝加哥电声布鲁斯推入电子管音箱过载区，保留十二小节骨架，却赋予吉他推弦滚烫的毛刺感。',
    signature: '五声布鲁斯推弦 + 温润电子管微破音',
  },
  {
    id: 'punk',
    name: '朋克摇滚',
    en: 'Punk Rock',
    x: 16,
    y: 84,
    color: '#FF5AA5',
    bands: 'Ramones · Sex Pistols · The Clash',
    desc: '向冗长吉他独奏宣战。三个强力和弦、两分钟直球冲刺、沙哑嘶吼，把舞台重新交还给车库里的年轻人。',
    signature: '极速下拨八分音符 + 强力和弦直冲',
  },
  {
    id: 'hard-rock',
    name: '硬摇滚与重金属',
    en: 'Hard Rock / Metal',
    x: 56,
    y: 90,
    color: '#F2353C',
    bands: 'Led Zeppelin · Black Sabbath · Metallica',
    desc: '失真度拉满，标志性低音吉他连复段像重锤敲击胸腔，双踩底鼓与高亢嗓音把物理压迫感推至极限。',
    signature: '厚重 Riff 连复段 + 高增益失真墙',
  },
  {
    id: 'prog-rock',
    name: '前卫摇滚',
    en: 'Progressive Rock',
    x: 88,
    y: 52,
    color: '#1E4AD8',
    bands: 'Pink Floyd · King Crimson · Yes',
    desc: '把古典交响乐章与奇数拍搬进摇滚专辑，动辄十分钟以上的史诗结构搭配合成器与概念叙事。',
    signature: '概念专辑叙事 + 奇数拍与多乐章',
  },
  {
    id: 'alt-indie',
    name: '另类与独立摇滚',
    en: 'Alt / Indie Rock',
    x: 64,
    y: 66,
    color: '#00A66C',
    bands: 'Radiohead · Nirvana · Arctic Monkeys',
    desc: '在静谧失落与爆裂宣泄之间自由切换，吸收电子实验、后朋克冷峻贝斯线与青年自省词作。',
    signature: '安静主歌 × 炸裂副歌动态落差',
  },
];

export interface PopTimelinePoint {
  sec: string;
  section: string;
  energy: number;
  layers: number;
  hookNote: string;
}

export const POP_STRUCTURE_CURVE: PopTimelinePoint[] = [
  { sec: '0:00', section: '前奏 Intro', energy: 34, layers: 2, hookNote: '前 7 秒丢出辨识度最高的鼓点或贝斯动机，抓住听众注意力。' },
  { sec: '0:18', section: '主歌 Verse 1', energy: 46, layers: 3, hookNote: '配器故意留白，让人声贴耳讲故事，为副歌积蓄落差。' },
  { sec: '0:42', section: '导歌 Pre-Chorus', energy: 68, layers: 5, hookNote: '和声上行、滚奏军鼓抬升气压，制造即将起跳的失重感。' },
  { sec: '0:56', section: '副歌 Chorus 1', energy: 92, layers: 8, hookNote: '记忆钩子全开！高音区主唱、和声叠轨与低频轰鸣同步爆发。' },
  { sec: '1:30', section: '主歌 Verse 2', energy: 58, layers: 4, hookNote: '比第一段多加一层吉他切分或沙锤，维持新鲜感不掉速。' },
  { sec: '2:10', section: '桥段 Bridge', energy: 74, layers: 6, hookNote: '短暂跳去新和弦或半拍放空，打破重复疲劳，准备最终冲刺。' },
  { sec: '2:35', section: '终极副歌 Final', energy: 100, layers: 10, hookNote: '转音即兴、升半音或全乐器齐奏，把多巴胺峰值锁死在三分钟内。' },
];

export const HIPHOP_SAMPLE_LINEAGE = [
  {
    source: 'James Brown《Funky Drummer》(1970)',
    technique: '6 秒真鼓碎拍循环切片',
    modern: 'Public Enemy / Dr. Dre / 数百首黄金时代嘻哈底座',
    color: '#FFCB1F',
  },
  {
    source: '70 年代冷门灵魂乐黑胶人声',
    technique: '加速升调 + MPC 打击垫重切节奏',
    modern: 'Kanye West / J Dilla 的灵魂采样美学',
    color: '#00D492',
  },
  {
    source: '硬波普爵士萨克斯与电钢琴乐句',
    technique: '低通滤波 + 贴耳干脆军鼓叠层',
    modern: 'A Tribe Called Quest / Kendrick Lamar《Alright》',
    color: '#38BDF8',
  },
];

export interface WorldMusicRegion {
  id: string;
  region: string;
  en: string;
  badge: string;
  tuning: string;
  instruments: string;
  aesthetic: string;
  detail: string;
  accent: string;
}

export const WORLD_MUSIC_REGIONS: WorldMusicRegion[] = [
  {
    id: 'east-asia',
    region: '东亚古乐与民乐',
    en: 'EAST ASIA',
    badge: '五声留白',
    tuning: '宫商角徵羽五声调式 + 走音滑韵',
    instruments: '古琴 · 琵琶 · 尺八 · 雅乐笙',
    aesthetic: '韵在音外，重单音的微幅揉弦与静默呼吸',
    detail: '中国古琴不追求西洋交响的音量轰炸，左手在琴弦上吟猱绰注，让同一个音在衰减过程里生出山水般的线条变化。',
    accent: '#FFCB1F',
  },
  {
    id: 'south-asia',
    region: '南亚印度拉格',
    en: 'SOUTH ASIA',
    badge: '微分音程',
    tuning: '22 律什鲁蒂微分音 + 恒定低音嗡鸣',
    instruments: '西塔琴 · 塔布拉鼓 · 坦布拉琴',
    aesthetic: '不靠功能和声转调，而在时间里层层盘旋加速',
    detail: '每一套拉格都对应特定时辰与情绪。乐手先用散板缓慢勾勒音阶性格，待塔布拉鼓精密周期节拍入场后掀起即兴风暴。',
    accent: '#FF5AA5',
  },
  {
    id: 'west-africa',
    region: '西非鼓乐复节奏',
    en: 'WEST AFRICA',
    badge: '多层复拍',
    tuning: '人声呼应式吟唱 + 说话鼓音高语调',
    instruments: '非洲鼓 Djembe · 说话鼓 · 科拉琴',
    aesthetic: '二对三、四对三的多重节奏网同步驱动身体',
    detail: '西非音乐是现代爵士、放克与嘻哈的节奏源头。不同鼓手同时敲击交错的重音周期，彼此咬合出极强律动引力。',
    accent: '#F2353C',
  },
  {
    id: 'latin',
    region: '拉美探戈与桑巴',
    en: 'LATIN AMERICA',
    badge: '切分脉冲',
    tuning: '欧洲小调和声 × 非洲克拉维切分律动',
    instruments: '班多钮手风琴 · 尼龙弦吉他 · 康加鼓',
    aesthetic: '炽烈戏剧张力与摇曳松弛并存的舞步密码',
    detail: '阿根廷探戈在 3+3+2 重音里藏着锋利的悲喜，巴西波萨诺瓦则把桑巴鼓点揉进轻声细语的爵士吉他和弦。',
    accent: '#38BDF8',
  },
  {
    id: 'celtic-flamenco',
    region: '凯尔特与弗拉门戈',
    en: 'CELTIC & IBERIA',
    badge: '民间叙事',
    tuning: '多利亚调式 / 弗里吉亚西班牙调式',
    instruments: '爱尔兰风笛 · 小提琴 · 弗拉门戈吉他与击掌',
    aesthetic: '舞步节奏、轮指扫弦与苍凉人声融为一体',
    detail: '安达卢西亚的弗拉门戈把十二拍循环、急促轮指与舞者鞋跟踏板编成火焰；爱尔兰凯尔特舞曲则在三连音跳跃中透出苍茫海风。',
    accent: '#A78BFA',
  },
];

export interface ScreenSoundSchool {
  id: string;
  name: string;
  en: string;
  bpm: string;
  coreTool: string;
  feature: string;
  example: string;
  accent: string;
}

export const SCREEN_SOUND_SCHOOLS: ScreenSoundSchool[] = [
  {
    id: 'club',
    name: '舞曲脉冲',
    en: 'CLUB PULSE',
    bpm: '120 — 140 BPM',
    coreTool: 'TR-808/909 鼓机 · 滤波器扫频',
    feature: '以精准四四底鼓与低频合成贝斯构建身体引力，靠长线条滤波器开合精准控制舞池能量起落。',
    example: 'House · Techno · Daft Punk',
    accent: '#C8F93B',
  },
  {
    id: 'ambient',
    name: '氛围声景',
    en: 'AMBIENT SPACE',
    bpm: '无固定拍速',
    coreTool: '磁带延迟 · 颗粒合成 · 实地采样',
    feature: '把节奏退居幕后，让音色本身像雾气或光线一样缓慢流动，既可专注聆听，也能悄悄重塑房间空气。',
    example: 'Brian Eno · 坂本龙一晚期实验',
    accent: '#FFCB1F',
  },
  {
    id: 'leitmotif',
    name: '银幕交响动机',
    en: 'SCREEN LEITMOTIF',
    bpm: '紧贴剪辑呼吸',
    coreTool: '管弦乐团 + 管风琴 + 主题变奏',
    feature: '为人物与命运绑定专属短小旋律动机，随剧情欢愉或崩塌反复变形，用几秒钟让观众瞬间落泪。',
    example: 'Hans Zimmer · 久石让 · John Williams',
    accent: '#FF5AA5',
  },
  {
    id: 'adaptive',
    name: '游戏动态交互配乐',
    en: 'ADAPTIVE GAME AUDIO',
    bpm: '实时状态切换',
    coreTool: '分轨垂直叠层 + 水平无缝跳转',
    feature: '曲子没有固定终点。玩家推门探索时只有稀疏钢琴，一旦遭遇 Boss，弦乐与打击乐分轨毫秒级切入。',
    example: '《塞尔达传说：旷野之息》·《黑神话：悟空》',
    accent: '#FFFFFF',
  },
];

export interface GenreQuizItem {
  id: string;
  clue: string;
  options: { label: string; correct: boolean }[];
  explanation: string;
}

export const GENRE_QUIZ_ITEMS: GenreQuizItem[] = [
  {
    id: 'q1',
    clue: '你在一段录音里听到：开头是极简贝斯与钢琴的冷静问答，接着小号手在长达十六小节的单一调式里自由吹奏，最后回到开篇旋律。这最符合哪类音乐的核心结构？',
    options: [
      { label: '调式爵士的「主题 — 独奏 — 回归」轮转', correct: true },
      { label: '巴洛克时期的四声部赋格对位', correct: false },
      { label: '朋克摇滚的三和弦直线冲刺', correct: false },
    ],
    explanation: '精准！这就是 Miles Davis《So What》奠定的调式爵士结构：用极简调式框架取代密集转调，为乐手腾出广阔的即兴呼吸空间。',
  },
  {
    id: 'q2',
    clue: '一首 3 分钟曲子在前 7 秒立刻抛出抓耳鼓点，主歌配器刻意稀疏，第 55 秒副歌瞬间叠满人声和声与厚重低频，2 分 15 秒跳去新和弦桥段后再推向最终高潮。这是什么工艺？',
    options: [
      { label: '印度古典拉格的散板滑音展开', correct: false },
      { label: '现代流行工业的能量曲线与钩子工程', correct: true },
      { label: '古典奏鸣曲式的双主题展开部', correct: false },
    ],
    explanation: '答对了！当代流行金曲像精密时钟一样调度配器层数与情绪落差，确保听众在三分钟内经历层层递进的多巴胺峰值。',
  },
  {
    id: 'q3',
    clue: '你在曲中几乎听不到西洋式的密集和弦进行，反而是低音弦拉出恒定不变的嗡鸣，上方主奏乐器用极细腻的拉弦微分音缓缓爬升，随后手鼓加入并越敲越快。它来自哪个文化区？',
    options: [
      { label: '阿根廷新探戈', correct: false },
      { label: '南亚印度古典拉格体系', correct: true },
      { label: '爱尔兰凯尔特民间舞曲', correct: false },
    ],
    explanation: '听得真细！坦布拉琴的持续低音嗡鸣、西塔琴的微分音滑奏与塔布拉鼓的周期节拍，正是印度古典拉格最具辨识度的声音坐标。',
  },
  {
    id: 'q4',
    clue: '为什么贝多芬《第五交响曲》和 Hans Zimmer《星际穿越》配乐虽然相隔两百年，却同样能用极少音符制造窒息般的戏剧压迫？',
    options: [
      { label: '两者都依赖高增益电吉他失真墙', correct: false },
      { label: '两者都围绕短小核心动机做层层变奏与声部叠加', correct: true },
      { label: '两者都完全放弃了书面总谱', correct: false },
    ],
    explanation: '满分洞察！从贝多芬的四音符命运敲门，到汉斯·季默在巨型管风琴上层层堆叠的三连音琶音，动机发展法跨越了两个世纪。',
  },
];

export interface MilestoneVinyl {
  id: string;
  genre: string;
  album: string;
  artist: string;
  year: string;
  color: string;
  textColor: string;
  rotate: string;
  reason: string;
}

export const MILESTONE_VINYLS: MilestoneVinyl[] = [
  {
    id: 'v-classical',
    genre: '01 古典',
    album: 'Beethoven: Symphonies 5 & 7',
    artist: 'Carlos Kleiber / VPO',
    year: '1975',
    color: '#1E4AD8',
    textColor: '#FFFFFF',
    rotate: '-2deg',
    reason: '乐迷公认最具雷霆张力的第五交响曲录音，听见古典总谱如何像火焰般燃烧。',
  },
  {
    id: 'v-jazz',
    genre: '02 爵士',
    album: 'Kind of Blue',
    artist: 'Miles Davis',
    year: '1959',
    color: '#FFCB1F',
    textColor: '#171717',
    rotate: '1.8deg',
    reason: '爵士史销量与口碑双冠王，午夜蓝调留白美学的永恒教科书。',
  },
  {
    id: 'v-rock',
    genre: '03 摇滚',
    album: 'The Dark Side of the Moon',
    artist: 'Pink Floyd',
    year: '1973',
    color: '#F2353C',
    textColor: '#FFFFFF',
    rotate: '-1.5deg',
    reason: '无缝衔接的概念专辑奇观，用时钟、心跳与电吉他叩问时间与存在。',
  },
  {
    id: 'v-pop',
    genre: '04 流行',
    album: 'Thriller / To Pimp a Butterfly',
    artist: 'MJ (1982) · Kendrick (2015)',
    year: '1982 / 2015',
    color: '#FF5AA5',
    textColor: '#171717',
    rotate: '2.2deg',
    reason: '一张定义现代流行制作天花板，一张把爵士嘻哈推上普利策艺术殿堂。',
  },
  {
    id: 'v-world',
    genre: '05 世界',
    album: '古琴大师管平湖 · Libertango',
    artist: '管平湖 · Ástor Piazzolla',
    year: '1950s / 1974',
    color: '#00A66C',
    textColor: '#FFFFFF',
    rotate: '-1.8deg',
    reason: '一静一动两端极境：东方古琴的深空留白与南美探戈的炽烈刀锋。',
  },
  {
    id: 'v-screen',
    genre: '06 配乐',
    album: 'Interstellar · Random Access Memories',
    artist: 'Hans Zimmer · Daft Punk',
    year: '2013 — 2014',
    color: '#0088E8',
    textColor: '#FFFFFF',
    rotate: '1.4deg',
    reason: '教堂真管风琴遇上模拟合成器复兴，证明前沿声景永远离不开真实空气震动。',
  },
];
