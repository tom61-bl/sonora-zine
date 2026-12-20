export type JapanCategoryId = 'citypop' | 'anime' | 'modern' | 'trad';

export interface JapanTrack {
  id: string;
  title: string;
  chineseTitle: string;
  artist: string;
  year: string;
  album: string;
  categoryId: JapanCategoryId;
  categoryLabel: string;
  obiCatalog: string;
  bpm: number;
  harmonicTag: string;
  cueTime: string;
  listeningNote: string;
  color: string;
  textColor: string;
  previewUrl: string;
  artworkUrl: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

export const JAPAN_TRACKS: Record<string, JapanTrack> = {
  'plastic-love': {
    id: 'plastic-love',
    title: 'Plastic Love',
    chineseTitle: '塑料之爱',
    artist: '竹内まりや · Mariya Takeuchi',
    year: '1984',
    album: 'Expressions (MOON Version)',
    categoryId: 'citypop',
    categoryLabel: '都会霓虹 City Pop',
    obiCatalog: 'MOON-28018',
    bpm: 102,
    harmonicTag: '大七和弦 · 切分贝斯',
    cueTime: '0:00 弦乐扫入 · 0:24 贝斯定调',
    listeningNote:
      '山下达郎担任编曲，把美式迪斯科贝斯与清亮弦乐织在一起，竹内玛莉亚克制的声线自带东京深夜的疏离温度。',
    color: '#1D4ED8',
    textColor: '#F8F5EE',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9d/de/a8/9ddea8ea-2ba4-c29b-2bdc-d411239fe80c/mzaf_15077054009562163230.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1b/bf/7d/1bbf7d0d-fe41-4e4b-29d0-7feb373a9e4c/190295078515.jpg/100x100bb.jpg',
    bilibiliQuery: '竹内玛莉亚 Plastic Love 官方版',
    youtubeQuery: 'Mariya Takeuchi Plastic Love official',
  },
  'stay-with-me': {
    id: 'stay-with-me',
    title: 'Mayonaka no Door ~ Stay With Me',
    chineseTitle: '真夜中的门',
    artist: '松原みき · Miki Matsubara',
    year: '1979',
    album: 'Pocket Park',
    categoryId: 'citypop',
    categoryLabel: '都会霓虹 City Pop',
    obiCatalog: 'C25A-0077',
    bpm: 124,
    harmonicTag: 'IV–V–iii–vi · 爵士铜管',
    cueTime: '0:00 电钢与踩镲 · 副歌升腾',
    listeningNote:
      '十九岁的松原美纪把林哲司写就的王道进行唱得清透微涩，四十多年后在短视频时代重新点亮全球耳机。',
    color: '#FF4DA6',
    textColor: '#14141F',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5c/a4/e4/5ca4e4b9-296d-6a3a-7d00-cbf14a2c750f/mzaf_8959131982691784733.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/06/eb/b1/06ebb16a-7e31-5818-4be9-684cb57622dc/PA00204086_0_234544_jacket.jpg/100x100bb.jpg',
    bilibiliQuery: '松原美纪 真夜中的门 Stay With Me',
    youtubeQuery: 'Miki Matsubara Mayonaka no Door Stay With Me',
  },
  'four-am': {
    id: 'four-am',
    title: '4:00 A.M.',
    chineseTitle: '凌晨四点',
    artist: '大貫妙子 · Taeko Onuki',
    year: '1978',
    album: 'MIGNONNE',
    categoryId: 'citypop',
    categoryLabel: '都会霓虹 City Pop',
    obiCatalog: 'RVL-8035',
    bpm: 94,
    harmonicTag: '悬浮九和弦 · 弦乐留白',
    cueTime: '0:00 细碎合成器 · 尾奏和声层叠',
    listeningNote:
      '坂本龙一操刀编曲，细密电钢琴铺开凌晨未眠的湿润街面，大贯妙子近乎耳语的嗓音把孤独酿成琥珀色。',
    color: '#1D4ED8',
    textColor: '#F8F5EE',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7c/3d/4e/7c3d4e80-9a67-06f3-1fe4-5ff797915ce5/mzaf_9236926402338949876.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/83/9c/45/839c451c-4a4c-45f1-2bc8-1f5e41800434/4560427466828.jpg/100x100bb.jpg',
    bilibiliQuery: '大贯妙子 4:00 A.M. MIGNONNE',
    youtubeQuery: 'Taeko Onuki 4:00 A.M. official',
  },
  'remember-summer': {
    id: 'remember-summer',
    title: 'Remember Summer Days',
    chineseTitle: '重温夏日时光',
    artist: '杏里 · Anri',
    year: '1983',
    album: 'Timely!!',
    categoryId: 'citypop',
    categoryLabel: '都会霓虹 City Pop',
    obiCatalog: '28K-63',
    bpm: 118,
    harmonicTag: '放克扫弦 · 铜管重拍',
    cueTime: '0:00 弹跳贝斯 · 铜管齐奏切入',
    listeningNote:
      '角松敏生制作的夏日海岸律动，干脆的吉他切音混着咸湿海风，让人一秒驶上湘南傍晚的国道 134 号。',
    color: '#FF6B35',
    textColor: '#14141F',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bb/ee/f5/bbeef507-a99f-ab39-d8df-034764ceeae6/mzaf_7439258020893308746.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/72/26/5d/72265d48-d844-8217-1944-288436a50820/mzi.jgyybcqg.jpg/100x100bb.jpg',
    bilibiliQuery: '杏里 Remember Summer Days Timely',
    youtubeQuery: 'Anri Remember Summer Days Timely',
  },
  'energy-flow': {
    id: 'energy-flow',
    title: 'energy flow',
    chineseTitle: '能量之流',
    artist: '坂本龍一 · Ryuichi Sakamoto',
    year: '1998',
    album: 'BTTB (20th Anniversary Edition)',
    categoryId: 'modern',
    categoryLabel: '电子先驱与极简钢琴',
    obiCatalog: 'WPC6-10028',
    bpm: 72,
    harmonicTag: '留白延音 · 东方五声色彩',
    cueTime: '0:00 钢琴落键 · 缓慢呼吸感',
    listeningNote:
      '日本公信榜史上首支夺冠的纯器乐单曲。坂本龙一放慢右手触键，让每一个琴弦衰减的余韵都成为旋律本身。',
    color: '#14141F',
    textColor: '#F8F5EE',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cd/b8/27/cdb82769-fea4-7c7f-c82b-12edb88adab3/mzaf_964291779459291899.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/a6/46/c1/a646c1a0-14a3-6aa0-4726-7ee982a6d3a3/190295553692.jpg/100x100bb.jpg',
    bilibiliQuery: '坂本龙一 energy flow BTTB',
    youtubeQuery: 'Ryuichi Sakamoto energy flow official',
  },
  'rydeen-ymo': {
    id: 'rydeen-ymo',
    title: 'RYDEEN',
    chineseTitle: '雷电',
    artist: 'Yellow Magic Orchestra (YMO)',
    year: '1979',
    album: 'Solid State Survivor (2018 Remaster)',
    categoryId: 'modern',
    categoryLabel: '电子先驱与极简钢琴',
    obiCatalog: 'ALR-6022',
    bpm: 142,
    harmonicTag: '合成器脉冲 · 东方五声疾驰',
    cueTime: '0:00 电子马蹄声 · 合成器主旋律',
    listeningNote:
      '高桥幸宏作曲，细野晴臣与坂本龙一用模拟合成器拼出疾驰的东方电音，直接启发了八十年代街机游戏与底特律电子乐。',
    color: '#FF6B35',
    textColor: '#14141F',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4b/c6/8e/4bc68e8d-8327-9361-cae1-54d30ea9dee2/mzaf_5984938520240034238.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/57/a8/44/57a84446-4695-aff1-4f77-cd3529a032d1/4560427446622.jpg/100x100bb.jpg',
    bilibiliQuery: 'YMO RYDEEN Yellow Magic Orchestra',
    youtubeQuery: 'Yellow Magic Orchestra RYDEEN official',
  },
  'summer-hisaishi': {
    id: 'summer-hisaishi',
    title: 'Summer',
    chineseTitle: '菊次郎的夏天',
    artist: '久石譲 · Joe Hisaishi',
    year: '1999',
    album: '菊次郎の夏 OST',
    categoryId: 'anime',
    categoryLabel: '动画与银幕原声',
    obiCatalog: 'POCH-1790',
    bpm: 112,
    harmonicTag: '极简钢琴动机 · 弦乐拨奏',
    cueTime: '0:00 弹跳钢琴前奏 · 弦乐接力',
    listeningNote:
      '简单到孩童都能哼出的六音动机，经由弦乐拨奏与大提琴铺底，立刻唤起蝉鸣、西瓜与烈日柏油路的画面感。',
    color: '#FF6B35',
    textColor: '#14141F',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/72/15/1d/72151daa-4bc4-e757-003b-03d8bfdb5474/mzaf_8123774891067663580.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/53/3c/79/533c7931-cf83-b3d5-515d-935e770568ba/20UMGIM02999.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: '久石让 Summer 菊次郎的夏天 原声',
    youtubeQuery: 'Joe Hisaishi Summer Kikujiro OST',
  },
  'sparkle-radwimps': {
    id: 'sparkle-radwimps',
    title: 'Sparkle (Movie Ver.)',
    chineseTitle: '火花',
    artist: 'RADWIMPS',
    year: '2016',
    album: 'Your Name. (君の名は。)',
    categoryId: 'anime',
    categoryLabel: '动画与银幕原声',
    obiCatalog: 'UPCH-20423',
    bpm: 128,
    harmonicTag: '钢琴琶音 · 王道副歌爆发',
    cueTime: '0:00 晶莹钢琴 · 彗星坠落高潮',
    listeningNote:
      '野田洋次郎用精准的钢琴分解和弦模拟陨石划破黄昏的轨迹，摇滚乐队编制在后半段陡然推高整部动画的情感张力。',
    color: '#1D4ED8',
    textColor: '#F8F5EE',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/56/0f/14/560f1404-345d-d210-239b-3defefe3763f/mzaf_13852268595428667741.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/56/b3/8c/56b38c05-1728-402c-016c-c1e4b0635be8/4988031167618_cover.jpg/100x100bb.jpg',
    bilibiliQuery: 'RADWIMPS Sparkle 你的名字',
    youtubeQuery: 'RADWIMPS Sparkle Your Name official',
  },
  'vogel-sawano': {
    id: 'vogel-sawano',
    title: 'Vogel im Käfig',
    chineseTitle: '笼中鸟',
    artist: '澤野弘之 · Hiroyuki Sawano',
    year: '2013',
    album: 'TVアニメ「進撃の巨人」OST',
    categoryId: 'anime',
    categoryLabel: '动画与银幕原声',
    obiCatalog: 'PCCG-01351',
    bpm: 148,
    harmonicTag: '小调史诗铜管 · 德语咏叹',
    cueTime: '0:00 悲怆大提琴 · 铜管与人声炸裂',
    listeningNote:
      '泽野弘之标志性的混合管弦乐写法，把德语女声吟唱、重型鼓点与厚重铜管层层堆叠，把绝望推到近乎窒息的临界点。',
    color: '#14141F',
    textColor: '#F8F5EE',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8e/43/d9/8e43d9c2-9dfb-8b99-6517-e0d74b5bcc0a/mzaf_2688520740365651492.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d8/58/18/d858188c-a96d-a98c-e8ca-ae6f70e2825e/PCCG_01351_itunes.png/100x100bb.jpg',
    bilibiliQuery: '泽野弘之 Vogel im Kafig 进击的巨人',
    youtubeQuery: 'Hiroyuki Sawano Vogel im Kafig official',
  },
  'lemon-yonezu': {
    id: 'lemon-yonezu',
    title: 'Lemon',
    chineseTitle: '柠檬',
    artist: '米津玄師 · Kenshi Yonezu',
    year: '2018',
    album: 'STRAY SHEEP',
    categoryId: 'modern',
    categoryLabel: '电子先驱与极简钢琴',
    obiCatalog: 'SRCL-9749',
    bpm: 87,
    harmonicTag: '高密度转调 · 涩谷系编曲细节',
    cueTime: '0:00 清唱开篇 · 副歌低音脉冲',
    listeningNote:
      '出身 Vocaloid 创作生态的米津玄师，在哀悼主题里埋进奇特的采样敲击声与密集和声转换，写出了平成末年最具辨识度的流行金曲。',
    color: '#FF4DA6',
    textColor: '#14141F',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/65/7f/13/657f135e-5a19-b5d3-d2fe-5fe8fb6d7ce9/mzaf_14260489868462530323.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6b/0f/0b/6b0f0b3d-e842-5ee1-83a8-1b12142a9dfd/dj.bpfbtyiy.jpg/100x100bb.jpg',
    bilibiliQuery: '米津玄师 Lemon 官方 MV',
    youtubeQuery: 'Kenshi Yonezu Lemon official',
  },
  marunouchi: {
    id: 'marunouchi',
    title: '丸ノ内サディスティック',
    chineseTitle: '丸之内虐待狂',
    artist: '椎名林檎 · Sheena Ringo',
    year: '1999',
    album: '無罪モラトリアム',
    categoryId: 'modern',
    categoryLabel: '电子先驱与极简钢琴',
    obiCatalog: 'TOCT-24065',
    bpm: 98,
    harmonicTag: 'IVmaj7–III7–vi7–I7 · 爵士摇滚',
    cueTime: '0:00 钢琴微醺切分 · 弹跳贝斯线',
    listeningNote:
      '四组带代理属七的爵士和弦循环往复，椎名林檎把东京地铁丸之内线的站名唱得狡黠危险，催生了日本乐坛著名的“丸之内进行”。',
    color: '#FF4DA6',
    textColor: '#14141F',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/37/5b/db375b13-efac-1fe8-734c-e7063ad423b7/mzaf_10097837818368163292.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/bd/da/b4/bddab4d2-176e-6438-76dc-54bd4eac3914/18UMGIM22257.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: '椎名林檎 丸之内虐待狂 原版',
    youtubeQuery: 'Sheena Ringo Marunouchi Sadistic',
  },
  'haru-no-umi': {
    id: 'haru-no-umi',
    title: '春の海 (Haru no Umi)',
    chineseTitle: '春之海',
    artist: '宮城道雄 & 吉田晴風 · Michio Miyagi',
    year: '1929',
    album: '春の海 / 宮城道雄の箏',
    categoryId: 'trad',
    categoryLabel: '传统邦乐与和声基因',
    obiCatalog: 'VDR-1089',
    bpm: 66,
    harmonicTag: '都节阴音阶 · 筝与尺八二重奏',
    cueTime: '0:00 十三弦筝涌浪 · 尺八气声掠过',
    listeningNote:
      '作曲家宫城道雄亲自抚筝、吉田晴风吹奏尺八的珍贵历史录音。都节阴音阶的小二度张力把濑户内海清晨的潮汐与海鸥画进空气里。',
    color: '#1D4ED8',
    textColor: '#F8F5EE',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/95/32/6a/95326a62-91b0-54b4-f748-c6272862703d/mzaf_4129702288536993164.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/7f/83/af/7f83afa0-57a6-644d-f8b6-66d639500020/VDR-1089.jpg/100x100bb.jpg',
    bilibiliQuery: '宫城道雄 春之海 筝 尺八',
    youtubeQuery: 'Michio Miyagi Haru no Umi Koto Shakuhachi',
  },
};

export const JAPAN_TRACK_ORDER = [
  'plastic-love',
  'stay-with-me',
  'four-am',
  'remember-summer',
  'rydeen-ymo',
  'energy-flow',
  'summer-hisaishi',
  'sparkle-radwimps',
  'vogel-sawano',
  'marunouchi',
  'lemon-yonezu',
  'haru-no-umi',
] as const;

export const COVER_SAMPLER_IDS = ['plastic-love', 'summer-hisaishi', 'rydeen-ymo'] as const;

export type ProgressionModeId = 'odo' | 'miyako' | 'maj7';

export interface ProgressionMode {
  id: ProgressionModeId;
  title: string;
  japaneseLabel: string;
  formula: string;
  moodColor: string;
  textColor: string;
  summary: string;
  earCue: string;
  stripNotes: {
    degree: string;
    label: string;
    tone: string;
    accent: string;
  }[];
  linkedTrackIds: string[];
}

export const PROGRESSION_MODES: ProgressionMode[] = [
  {
    id: 'odo',
    title: '王道进行',
    japaneseLabel: '王道進行 · IV–V–iii–vi',
    formula: 'Fmaj7 → G7 → Em7 → Am7',
    moodColor: '#FF4DA6',
    textColor: '#14141F',
    summary:
      '日本流行歌与动画片尾曲最偏爱的催泪引擎。四级起步自带奔跑推力，转入三级小和弦时忽然泛起酸楚，最后稳稳落进六级小调的余韵。',
    earCue: '留意副歌第三拍那一下微酸的转折，像黄昏电车驶过河岸铁桥。',
    stripNotes: [
      { degree: 'IV', label: 'Fmaj7', tone: '仰望起飞', accent: '#FF6B35' },
      { degree: 'V', label: 'G7', tone: '张力推高', accent: '#FF4DA6' },
      { degree: 'iii', label: 'Em7', tone: '酸楚折返', accent: '#1D4ED8' },
      { degree: 'vi', label: 'Am7', tone: '深情落脚', accent: '#14141F' },
    ],
    linkedTrackIds: ['stay-with-me', 'sparkle-radwimps'],
  },
  {
    id: 'miyako',
    title: '都节阴音阶',
    japaneseLabel: '都節音階 · Miyako-bushi',
    formula: 'D – E♭ – G – A – B♭ – D',
    moodColor: '#1D4ED8',
    textColor: '#F8F5EE',
    summary:
      '江户时代筝曲与尺八沉淀下来的五声骨血。两个紧贴的小二度半音（D–E♭ 与 A–B♭）制造出清冷、幽微又带锋芒的东方夜色。',
    earCue: '听尺八滑音压低半个音高时的呼吸摩擦，以及坂本龙一钢琴里的稀疏留白。',
    stripNotes: [
      { degree: '1', label: 'D', tone: '主音定锚', accent: '#14141F' },
      { degree: '♭2', label: 'E♭', tone: '幽微半音', accent: '#1D4ED8' },
      { degree: '4', label: 'G', tone: '空灵四度', accent: '#FF6B35' },
      { degree: '5', label: 'A', tone: '悬停骨干', accent: '#14141F' },
      { degree: '♭6', label: 'B♭', tone: '落樱叹息', accent: '#FF4DA6' },
    ],
    linkedTrackIds: ['haru-no-umi', 'energy-flow'],
  },
  {
    id: 'maj7',
    title: 'City Pop 大七和弦',
    japaneseLabel: '都会テンション · Maj7 & 9th',
    formula: 'IVmaj7 → III7 → vi7 → I7',
    moodColor: '#FF6B35',
    textColor: '#14141F',
    summary:
      '在三和弦顶上轻轻叠进大七度与九度延伸音，去掉非黑即白的喜怒，换来微醺、光滑、浮在涩谷霓虹半空的都会松弛感。',
    earCue: '电钢琴轻敲出晶莹的七音摩擦，贝斯在拍子后半拍弹性切入。',
    stripNotes: [
      { degree: 'IVmaj7', label: 'Fmaj7', tone: '霓虹微醺', accent: '#FF6B35' },
      { degree: 'III7', label: 'E7(♯9)', tone: '爵士挑逗', accent: '#FF4DA6' },
      { degree: 'vi7', label: 'Am7', tone: '深夜丝绒', accent: '#1D4ED8' },
      { degree: 'I7', label: 'C9', tone: '漂浮回环', accent: '#14141F' },
    ],
    linkedTrackIds: ['plastic-love', 'marunouchi', 'four-am'],
  },
];

export interface JapanSceneChapter {
  id: string;
  tag: string;
  years: string;
  title: string;
  location: string;
  accent: string;
  textColor: string;
  description: string;
  sonicSignature: string;
  trackIds: string[];
}

export const JAPAN_SCENE_CHAPTERS: JapanSceneChapter[] = [
  {
    id: 'trad-roots',
    tag: 'SIDE A · 01',
    years: '1929 — 留白之源',
    title: '竹管气声与十三弦的潮汐',
    location: '京都茶室 · 濑户内海',
    accent: '#1D4ED8',
    textColor: '#F8F5EE',
    description:
      '日本传统邦乐并不急着填满每一拍，尺八吹口漏出的风声与筝弦震动后的沉默同样算作音符。这种对“间”的偏爱，后来悄悄流进了坂本龙一的钢琴和久石让的银幕配乐。',
    sonicSignature: '都节阴音阶 · 气声滑音 · 留白“间”',
    trackIds: ['haru-no-umi', 'energy-flow'],
  },
  {
    id: 'citypop-night',
    tag: 'SIDE A · 02',
    years: '1978 — 1985',
    title: '高架桥夜景与黑胶黄金时代',
    location: '六本木 · 湘南国道 134 号',
    accent: '#FF6B35',
    textColor: '#14141F',
    description:
      '经济高速增长期的东京录音室里，音乐人把美国西海岸放克、爵士和声与顶级模拟母带工艺熔成一炉。大贯妙子、松原美纪、杏里与竹内玛莉亚留下了永不褪色的夏日霓虹。',
    sonicSignature: '大七延伸和弦 · 切分贝斯 · 铜管点缀',
    trackIds: ['plastic-love', 'stay-with-me', 'four-am', 'remember-summer'],
  },
  {
    id: 'synth-cinema',
    tag: 'SIDE B · 03',
    years: '1979 — 2013',
    title: '合成器脉冲与银幕史诗',
    location: '涩谷录影棚 · 动画剧场',
    accent: '#FF4DA6',
    textColor: '#14141F',
    description:
      'YMO 用合成器把东方旋律送进全球迪斯科舞池，久石让与泽野弘之则把日本影视与动画原声锻造成情绪放大器，一个用六音钢琴点亮夏天，一个用德语合唱掀翻高墙。',
    sonicSignature: '模拟脉冲 · 极简动机 · 混合管弦爆发',
    trackIds: ['rydeen-ymo', 'summer-hisaishi', 'vogel-sawano'],
  },
  {
    id: 'modern-tokyo',
    tag: 'SIDE B · 04',
    years: '1999 — 2020s',
    title: '涉谷系、二次元与高密度摇滚',
    location: '新宿地下场馆 · 涉谷十字路口',
    accent: '#14141F',
    textColor: '#F8F5EE',
    description:
      '从椎名林檎的丸之内爵士摇滚，到 RADWIMPS 与米津玄师在动画电影与互联网浪潮里写出的高转调金曲，当代日本流行乐把复杂和声藏进了让人一听上瘾的副歌里。',
    sonicSignature: '丸之内进行 · 密集转调 · 摇滚叙事张力',
    trackIds: ['marunouchi', 'sparkle-radwimps', 'lemon-yonezu'],
  },
];

export type TokyoSlotId = 'morning-tea' | 'afternoon-train' | 'sunset-coast' | 'midnight-crossing';

export interface TokyoSceneSlot {
  id: TokyoSlotId;
  timeLabel: string;
  sceneName: string;
  detail: string;
  color: string;
  textColor: string;
}

export const TOKYO_SCENE_SLOTS: TokyoSceneSlot[] = [
  {
    id: 'morning-tea',
    timeLabel: '07:15 AM',
    sceneName: '清晨茶屋',
    detail: '障子纸透进柔白晨光，庭院水琴窟轻响，空气里有微凉的煎茶香。',
    color: '#1D4ED8',
    textColor: '#F8F5EE',
  },
  {
    id: 'afternoon-train',
    timeLabel: '14:30 PM',
    sceneName: '午后高架电车',
    detail: '树影斜斜掠过车窗，远处操场传来蝉鸣，脚尖忍不住跟着铁轨打拍。',
    color: '#FF6B35',
    textColor: '#14141F',
  },
  {
    id: 'sunset-coast',
    timeLabel: '18:10 PM',
    sceneName: '傍晚海边公路',
    detail: '橘红色晚霞把太平洋海面烧亮，摇下车窗，晚风卷着放克吉他吹进车厢。',
    color: '#FF4DA6',
    textColor: '#14141F',
  },
  {
    id: 'midnight-crossing',
    timeLabel: '03:50 AM',
    sceneName: '凌晨霓虹十字路口',
    detail: '末班车早已停运，柏油路反射着蓝粉灯牌，耳机里只剩温柔孤单的电钢琴。',
    color: '#14141F',
    textColor: '#F8F5EE',
  },
];

export interface TokyoRouterRound {
  id: string;
  cassetteCode: string;
  trackId: string;
  correctSlot: TokyoSlotId;
  hint: string;
  revealNote: string;
}

export const TOKYO_ROUTER_ROUNDS: TokyoRouterRound[] = [
  {
    id: 'clip-1',
    cassetteCode: 'TAPE #01 · 未知磁带 A',
    trackId: 'remember-summer',
    correctSlot: 'sunset-coast',
    hint: '干脆的放克吉他切音配铜管齐奏，带着 1983 年的海岸暖风。',
    revealNote: '杏里《Remember Summer Days》正是为湘南落日公路量身打造的放克都会歌。',
  },
  {
    id: 'clip-2',
    cassetteCode: 'TAPE #02 · 未知磁带 B',
    trackId: 'haru-no-umi',
    correctSlot: 'morning-tea',
    hint: '十三弦筝拨出清透波纹，尺八带着竹管气声缓缓升起。',
    revealNote: '宫城道雄与吉田晴风《春の海》，让清晨茶屋的每一寸留白都活了起来。',
  },
  {
    id: 'clip-3',
    cassetteCode: 'TAPE #03 · 未知磁带 C',
    trackId: 'four-am',
    correctSlot: 'midnight-crossing',
    hint: '细碎合成器与湿润电钢琴交织，女声轻柔得像凌晨四点的自言自语。',
    revealNote: '大贯妙子《4:00 A.M.》，坂本龙一的编曲把东京凌晨的孤单涂成了深蓝色。',
  },
  {
    id: 'clip-4',
    cassetteCode: 'TAPE #04 · 未知磁带 D',
    trackId: 'summer-hisaishi',
    correctSlot: 'afternoon-train',
    hint: '明快弹跳的钢琴动机反复回旋，像阳光在午后车窗上跳格子。',
    revealNote: '久石让《Summer》，最适合放进午后晃晃悠悠的高架电车耳机里。',
  },
];

export interface ShibuyaObiCard {
  id: string;
  trackId: string;
  obiTitle: string;
  obiCopy: string;
  catalogNo: string;
  priceYen: string;
  sideTag: string;
  obiColor: string;
  obiText: string;
}

export const SHIBUYA_OBI_CARDS: ShibuyaObiCard[] = [
  {
    id: 'obi-plastic',
    trackId: 'plastic-love',
    obiTitle: '竹内まりや',
    obiCopy: '山下達郎プロデュース・都会の夜を彩る永遠の名盤',
    catalogNo: 'MOON-28018',
    priceYen: '¥2,800',
    sideTag: 'SIDE A · 45RPM',
    obiColor: '#1D4ED8',
    obiText: '#F8F5EE',
  },
  {
    id: 'obi-pocket',
    trackId: 'stay-with-me',
    obiTitle: '松原みき',
    obiCopy: '真夜中のドアを叩く・1979年デビュー盤',
    catalogNo: 'C25A-0077',
    priceYen: '¥2,500',
    sideTag: 'SIDE A · 33RPM',
    obiColor: '#FF4DA6',
    obiText: '#14141F',
  },
  {
    id: 'obi-ymo',
    trackId: 'rydeen-ymo',
    obiTitle: 'Y.M.O.',
    obiCopy: '世界を震撼させたテクノポップの金字塔',
    catalogNo: 'ALR-6022',
    priceYen: '¥2,500',
    sideTag: 'SIDE B · STEREO',
    obiColor: '#FF6B35',
    obiText: '#14141F',
  },
  {
    id: 'obi-bttb',
    trackId: 'energy-flow',
    obiTitle: '坂本龍一',
    obiCopy: 'ピアノという原点へ帰る・静寂と光の記録',
    catalogNo: 'WPC6-10028',
    priceYen: '¥3,059',
    sideTag: 'SIDE A · PIANO',
    obiColor: '#14141F',
    obiText: '#F8F5EE',
  },
  {
    id: 'obi-muzai',
    trackId: 'marunouchi',
    obiTitle: '椎名林檎',
    obiCopy: '新宿系自作自演屋・衝撃のファーストアルバム',
    catalogNo: 'TOCT-24065',
    priceYen: '¥3,059',
    sideTag: 'SIDE B · JAZZ ROCK',
    obiColor: '#FF4DA6',
    obiText: '#14141F',
  },
  {
    id: 'obi-kikujiro',
    trackId: 'summer-hisaishi',
    obiTitle: '久石譲',
    obiCopy: '北野武監督作品・忘れられない夏の記憶',
    catalogNo: 'POCH-1790',
    priceYen: '¥2,854',
    sideTag: 'SIDE A · OST',
    obiColor: '#FF6B35',
    obiText: '#14141F',
  },
];
