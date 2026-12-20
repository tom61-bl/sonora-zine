export type VocalCategoryId =
  | 'sacred-opera'
  | 'soul-power'
  | 'polyphony-acappella'
  | 'eastern-overtone';

export type VoiceCountAnswerId =
  | 'one-dual'
  | 'one-layered'
  | 'choir-unison'
  | 'five-acappella';

export interface VocalTrack {
  id: string;
  title: string;
  chineseTitle: string;
  artist: string;
  album: string;
  year: string;
  categoryId: VocalCategoryId;
  categoryLabel: string;
  vocalTag: string;
  rangeNote: string;
  cueTime: string;
  listeningNote: string;
  previewUrl: string;
  artworkUrl: string;
  color: string;
  textColor: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

export interface VocalStyleRange {
  id: string;
  name: string;
  enName: string;
  comfortLow: number; // MIDI note number (C2=36 .. C7=96)
  comfortHigh: number;
  extremeLow: number;
  extremeHigh: number;
  overtoneLow?: number;
  overtoneHigh?: number;
  rangeText: string;
  resonancePos: number; // 0..100 (Chest -> Oral -> Head/Overtone)
  acousticTrait: string;
  bodyCue: string;
  trackId: string;
  accent: string;
  textColor: string;
}

export interface VoiceCountRound {
  id: string;
  roundNumber: string;
  trackId: string;
  correctAnswer: VoiceCountAnswerId;
  clue: string;
  acousticSecret: string;
  sealCode: string;
  sealTitle: string;
  sealColor: string;
  sealTextColor: string;
}

export interface BoxSeatArchive {
  id: string;
  venue: string;
  location: string;
  era: string;
  acousticFeature: string;
  seatCode: string;
  memoryNote: string;
  color: string;
  textColor: string;
}

export const VOCAL_TRACKS: Record<string, VocalTrack> = {
  'silos-sanctus': {
    id: 'silos-sanctus',
    title: 'Misa Mozárabe: VIII. Sanctus',
    chineseTitle: '圣哉经 · 格里高利圣咏',
    artist: 'Benedictine Monks of Santo Domingo de Silos',
    album: 'The Mystery of Santo Domingo de Silos',
    year: '1969',
    categoryId: 'sacred-opera',
    categoryLabel: '圣殿与歌剧',
    vocalTag: '修道院单声部齐唱',
    rangeNote: 'G2 — D4',
    cueTime: '0:00 — 0:30 石穹顶下的漫长尾音',
    listeningNote:
      '几十位修士在石砌回廊里齐声吐气，没有乐器伴奏，也没有节拍器催促。石壁把单薄的旋律拖出四秒以上的自然混响，让空气本身变成了和声。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7c/58/57/7c585734-f82b-b0fa-cddb-3a9427329a92/mzaf_2998065390197753069.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/4e/b3/f7/4eb3f7d3-fa1c-886c-ffc6-040609ff1745/00028944539929.rgb.jpg/100x100bb.jpg',
    color: '#E9C46A',
    textColor: '#1E1428',
    bilibiliQuery: 'Santo Domingo de Silos Sanctus 格里高利圣咏',
    youtubeQuery: 'Benedictine Monks of Santo Domingo de Silos Sanctus',
  },
  'pavarotti-nessun': {
    id: 'pavarotti-nessun',
    title: 'Turandot, Act III: "Nessun dorma!"',
    chineseTitle: '今夜无人入睡',
    artist: 'Luciano Pavarotti & Zubin Mehta',
    album: 'Luciano Pavarotti - The Best',
    year: '1973',
    categoryId: 'sacred-opera',
    categoryLabel: '圣殿与歌剧',
    vocalTag: '歌剧男高音 · 3000Hz 穿透力',
    rangeNote: 'D3 — B4',
    cueTime: '0:00 — 0:30 穿透整支管弦乐团的金属泛音',
    listeningNote:
      '不用麦克风也能盖过百人交响乐团，靠的正是喉腔压缩出的歌手共振峰。帕瓦罗蒂把高音 B4 送出时像一道镀金的铜管光束，饱满却毫无嘶吼感。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/3f/da/b63fda1c-cee1-4c37-22ca-59da23f74b27/mzaf_8272834082626477578.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/7b/7c/57/7b7c5758-64ee-0805-808a-25579ed9b892/00028947568162.rgb.jpg/100x100bb.jpg',
    color: '#C2410C',
    textColor: '#FAF6F0',
    bilibiliQuery: '帕瓦罗蒂 今夜无人入睡 Nessun Dorma 1973',
    youtubeQuery: 'Luciano Pavarotti Nessun Dorma Zubin Mehta',
  },
  'callas-casta': {
    id: 'callas-casta',
    title: 'Norma, Act I: Casta diva',
    chineseTitle: '圣洁的女神',
    artist: 'Maria Callas & Tullio Serafin',
    album: 'Pure Maria Callas',
    year: '1954',
    categoryId: 'sacred-opera',
    categoryLabel: '圣殿与歌剧',
    vocalTag: '戏剧花腔女高音',
    rangeNote: 'F4 — B♭5',
    cueTime: '0:00 — 0:30 绵长如丝绸的气息线条',
    listeningNote:
      '卡拉斯的声音带着一丝暗色绒面质感。她把贝里尼极其脆弱的长乐句托在均匀的呼气柱上，连换气缝隙都藏进了颤音的波纹里。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/67/14/8c/67148c61-28c8-0c20-8870-30b8a4233b6f/mzaf_8746902570850698150.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/70/04/dd/7004ddd1-0502-7574-7f48-39ec4375dfb6/825646262946.jpg/100x100bb.jpg',
    color: '#6D28D9',
    textColor: '#FAF6F0',
    bilibiliQuery: '玛丽亚卡拉斯 圣洁的女神 Casta Diva',
    youtubeQuery: 'Maria Callas Casta Diva Norma Serafin',
  },
  'jaroussky-vedro': {
    id: 'jaroussky-vedro',
    title: 'Giustino: Vedrò con mio diletto',
    chineseTitle: '我将欣喜相见',
    artist: 'Philippe Jaroussky & Ensemble Matheus',
    album: 'Vivaldi: Heroes',
    year: '2005',
    categoryId: 'sacred-opera',
    categoryLabel: '圣殿与歌剧',
    vocalTag: '假声男高音 · 头腔悬停',
    rangeNote: 'B3 — F5',
    cueTime: '0:00 — 0:30 剔透如琉璃的巴洛克头声',
    listeningNote:
      '成年男性仅靠声带边缘轻柔振动，就能唱出接近女中音与女高音的澄澈音区。雅罗斯基几乎剥离了胸腔厚重感，让声音像羽毛一样悬在弦乐上方。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/f4/ab/71/f4ab7125-a3ab-424e-6b54-482778042d32/mzaf_15365885304871210625.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a4/8e/30/a48e30bd-ef05-642d-0beb-e94534430222/0094636341453_1425x1425_300dpi.jpg/100x100bb.jpg',
    color: '#4C1D95',
    textColor: '#FAF6F0',
    bilibiliQuery: 'Philippe Jaroussky Vedro con mio diletto',
    youtubeQuery: 'Philippe Jaroussky Vedro con mio diletto Vivaldi',
  },
  'aretha-respect': {
    id: 'aretha-respect',
    title: 'Respect',
    chineseTitle: '尊重',
    artist: 'Aretha Franklin',
    album: 'I Never Loved a Man the Way I Love You',
    year: '1967',
    categoryId: 'soul-power',
    categoryLabel: '灵歌与强声',
    vocalTag: '福音强混声 · 爆破切分',
    rangeNote: 'G3 — F5',
    cueTime: '0:00 — 0:30 教堂福音式的炽热喊唱',
    listeningNote:
      '艾瑞莎把黑人教堂礼拜里的即兴呼告搬进了录音棚。每一个字头都带着强劲的声门闭合爆发力，副歌拼写字母时，胸声直接把铜管组压了下去。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/99/74/40/997440f5-f543-165d-321a-5a64245a6c1c/mzaf_7740075940996149397.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d1/31/ee/d131eec4-614c-d661-b580-3dc32b8547e8/603497896622.jpg/100x100bb.jpg',
    color: '#C2410C',
    textColor: '#FAF6F0',
    bilibiliQuery: 'Aretha Franklin Respect 1967 原版',
    youtubeQuery: 'Aretha Franklin Respect 1967 official',
  },
  'nina-feeling': {
    id: 'nina-feeling',
    title: 'Feeling Good',
    chineseTitle: '感觉真好',
    artist: 'Nina Simone',
    album: 'I Put a Spell On You',
    year: '1965',
    categoryId: 'soul-power',
    categoryLabel: '灵歌与强声',
    vocalTag: '低沉女中音 · 近场颗粒感',
    rangeNote: 'E3 — C5',
    cueTime: '0:00 — 0:30 无伴奏开场的深沉砂砾质感',
    listeningNote:
      '麦克风把妮娜·西蒙唇齿间的气流与胸腔低频颗粒放大到耳边。她不急着飙高音，只用略微拖后的爵士拍点与沙哑尾音，就撑起了整片夜空的重量。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/37/1e/4a/371e4a5b-e1ad-2538-b3ad-51ba97ba1927/mzaf_408951216543324718.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/18/db/05/18db0507-f276-d93d-a4a7-e856a3f1590a/13UAAIM08283.rgb.jpg/100x100bb.jpg',
    color: '#1E1428',
    textColor: '#E9C46A',
    bilibiliQuery: 'Nina Simone Feeling Good 1965 原版',
    youtubeQuery: 'Nina Simone Feeling Good 1965 original',
  },
  'queen-somebody': {
    id: 'queen-somebody',
    title: 'Somebody To Love',
    chineseTitle: '寻爱之人',
    artist: 'Queen',
    album: 'A Day At The Races',
    year: '1976',
    categoryId: 'soul-power',
    categoryLabel: '灵歌与强声',
    vocalTag: '摇滚歌剧主唱 × 多轨合唱墙',
    rangeNote: 'F2 — A♭5',
    cueTime: '0:00 — 0:30 三人叠录出的百人福音唱诗班',
    listeningNote:
      '弗雷迪·墨丘利的声带具备罕见的宽广跨度与高频泛音毛刺。这首歌把三位乐队成员的人声反复叠录成上百条音轨，筑起一座摇滚史上最宏大的声墙。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/54/c1/d154c15d-d528-76c7-f748-b05dfb29a0c1/mzaf_18037013541971714698.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/54/7c/fb/547cfbf0-1df2-9907-20a9-b486d3e832c4/602527644202.jpg/100x100bb.jpg',
    color: '#6D28D9',
    textColor: '#FAF6F0',
    bilibiliQuery: 'Queen Somebody To Love 1976 原版',
    youtubeQuery: 'Queen Somebody To Love official',
  },
  'whitney-always': {
    id: 'whitney-always',
    title: 'I Will Always Love You',
    chineseTitle: '我将永远爱你',
    artist: 'Whitney Houston',
    album: 'The Bodyguard (Original Soundtrack Album)',
    year: '1992',
    categoryId: 'soul-power',
    categoryLabel: '灵歌与强声',
    vocalTag: '流行强混声极限 · 弱收到全开',
    rangeNote: 'F#3 — G#5',
    cueTime: '0:00 — 0:30 从清唱气声跃向全开强声的跨度',
    listeningNote:
      '惠特尼先用近乎耳语的无伴奏弱声拉住听众，再在鼓点炸裂的瞬间彻底打开咽腔共鸣。从微弱气息到巨浪般的强混声，音准与支撑纹丝不动。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/03/d2/1a/03d21aca-c69e-09af-03ef-118004e68ab5/mzaf_17408932698913708736.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/82/f3/e9/82f3e968-8174-c5eb-7fc5-36384d050129/dj.mdauihuy.jpg/100x100bb.jpg',
    color: '#E9C46A',
    textColor: '#1E1428',
    bilibiliQuery: 'Whitney Houston I Will Always Love You 1992',
    youtubeQuery: 'Whitney Houston I Will Always Love You official',
  },
  'mcferrin-happy': {
    id: 'mcferrin-happy',
    title: "Don't Worry, Be Happy",
    chineseTitle: '别担心，开心点',
    artist: 'Bobby McFerrin',
    album: 'Simple Pleasures',
    year: '1988',
    categoryId: 'polyphony-acappella',
    categoryLabel: '阿卡贝拉与多轨',
    vocalTag: '单人八轨纯人声乐队',
    rangeNote: 'E2 — C5',
    cueTime: '0:00 — 0:30 拍胸膛与口哨拼出的整支乐队',
    listeningNote:
      '整首歌里找不到一件传统乐器。鲍比·麦克费林一人分饰贝斯手、切分和弦、拍打胸口制造的鼓点以及主唱口哨，靠八条叠录人声拿下公告牌冠军。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/89/57/92/895792e3-563f-d840-5c09-65a872c8f702/mzaf_5070569243041448906.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/be/15/97/be159727-1ea2-73bb-c9a8-03e320bb064d/13UABIM59265.rgb.jpg/100x100bb.jpg',
    color: '#E9C46A',
    textColor: '#1E1428',
    bilibiliQuery: 'Bobby McFerrin Dont Worry Be Happy 原版',
    youtubeQuery: 'Bobby McFerrin Dont Worry Be Happy official',
  },
  'pentatonix-daft': {
    id: 'pentatonix-daft',
    title: 'Daft Punk',
    chineseTitle: '蠢朋克纯人声组曲',
    artist: 'Pentatonix',
    album: 'PTX, Vol. II',
    year: '2013',
    categoryId: 'polyphony-acappella',
    categoryLabel: '阿卡贝拉与多轨',
    vocalTag: '现代五人阿卡贝拉 · 人声合成器',
    rangeNote: 'C2 — G5',
    cueTime: '0:00 — 0:30 用嘴唇与声带复刻电子舞曲',
    listeningNote:
      '五张嘴直接接管了一整套电子合成器与鼓机。低音主唱下潜到胸腔极低频，口技鼓手负责底鼓与军鼓瞬态，另外三人精准咬合出机械感十足的电音和声。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/20/62/af206241-f03f-4b47-aae0-c4816835e220/mzaf_9944384785324674941.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music4/v4/2d/70/11/2d70110c-b5cc-a3a8-6afa-c419aca885eb/886444622547.jpg/100x100bb.jpg',
    color: '#6D28D9',
    textColor: '#FAF6F0',
    bilibiliQuery: 'Pentatonix Daft Punk 阿卡贝拉',
    youtubeQuery: 'Pentatonix Daft Punk official video',
  },
  'huun-chiraa': {
    id: 'huun-chiraa',
    title: 'Chiraa-Khoor ("The Yellow Trotter")',
    chineseTitle: '骏马奇拉霍尔 · 图瓦呼麦',
    artist: 'Huun-Huur-Tu',
    album: "The Orphan's Lament",
    year: '1994',
    categoryId: 'eastern-overtone',
    categoryLabel: '草原呼麦与东方戏腔',
    vocalTag: '喉音基频 × 哨音泛音双声部',
    rangeNote: 'D2 基音 + A4–C6 泛音',
    cueTime: '0:00 — 0:30 一个喉咙同时奏出低音与长笛',
    listeningNote:
      '歌者用假声带压出低沉如马蹄滚雷的持续基音，同时精细改变舌位与唇形，把声带泛音列里的高频单音放大成清脆哨声，一个人就能唱出完整的二重奏。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/67/72/4a/67724af9-047f-9f16-d55e-73d97fcfe9ff/mzaf_3077989354000322388.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1e/0b/5c/1e0b5c5b-b8db-84e8-5387-b03fd2291a7f/00016351645821_Cover.jpg/100x100bb.jpg',
    color: '#C2410C',
    textColor: '#FAF6F0',
    bilibiliQuery: 'Huun Huur Tu Chiraa Khoor 呼麦',
    youtubeQuery: 'Huun Huur Tu Chiraa-Khoor',
  },
  'mei-bawang': {
    id: 'mei-bawang',
    title: 'Farewell To My Concubine',
    chineseTitle: '霸王别姬 · 京剧乾旦唱腔',
    artist: 'Mei Lanfang (梅兰芳)',
    album: 'Masterpieces of Beijing Opera, Vol. 13',
    year: '1930s',
    categoryId: 'eastern-overtone',
    categoryLabel: '草原呼麦与东方戏腔',
    vocalTag: '京剧梅派 · 颅腔窄共鸣与行腔',
    rangeNote: 'D4 — B5',
    cueTime: '0:00 — 0:30 穿透锣鼓与京胡的清亮脑后音',
    listeningNote:
      '和西洋美声追求圆润宽大的咽腔不同，梅兰芳把声音高度集中在前额与脑后窄点上。咬字归韵如珠落玉盘，纤细却带着极强的穿透力，能在露天戏台直抵后排。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/53/a0/02/53a0027a-cfe9-5e8b-277f-5c7c2cb222e1/mzaf_5895237237723798240.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/05/00/5f/05005f91-1c56-9be6-1d26-3d0f10a46ccd/mzi.kvemiihj.jpg/100x100bb.jpg',
    color: '#1E1428',
    textColor: '#FAF6F0',
    bilibiliQuery: '梅兰芳 霸王别姬 看大王在帐中 原声',
    youtubeQuery: 'Mei Lanfang Farewell To My Concubine Peking Opera',
  },
};

export const VOCAL_TRACK_LIST: VocalTrack[] = Object.values(VOCAL_TRACKS);

export const COVER_SAMPLER_IDS = [
  'silos-sanctus',
  'pavarotti-nessun',
  'huun-chiraa',
  'pentatonix-daft',
];

export const VOCAL_CATEGORY_FILTERS: { id: 'all' | VocalCategoryId; label: string }[] = [
  { id: 'all', label: '全部 12 场名演' },
  { id: 'sacred-opera', label: '圣殿与歌剧' },
  { id: 'soul-power', label: '灵歌与强声' },
  { id: 'polyphony-acappella', label: '阿卡贝拉' },
  { id: 'eastern-overtone', label: '呼麦与戏腔' },
];

// Piano range C2 (MIDI 36) to C7 (MIDI 96)
export const VOCAL_STYLES: VocalStyleRange[] = [
  {
    id: 'gregorian-bass',
    name: '男低音 · 格里高利圣咏',
    enName: 'Bass / Gregorian Chant',
    comfortLow: 40, // E2
    comfortHigh: 60, // C4
    extremeLow: 36, // C2
    extremeHigh: 64, // E4
    rangeText: 'E2 — C4 (极限 C2)',
    resonancePos: 16,
    acousticTrait: '胸腔低频共鸣主导，声带厚实闭合，依靠石墙混响拉长纯五度泛音。',
    bodyCue: '手掌贴在胸口说话时能感到明显震动，这正是低音圣咏的共鸣支点。',
    trackId: 'silos-sanctus',
    accent: '#E9C46A',
    textColor: '#1E1428',
  },
  {
    id: 'opera-tenor',
    name: '歌剧男高音',
    enName: 'Dramatic Tenor',
    comfortLow: 48, // C3
    comfortHigh: 69, // A4
    extremeLow: 45, // A2
    extremeHigh: 72, // C5
    rangeText: 'C3 — A4 (High C5)',
    resonancePos: 48,
    acousticTrait: '胸口支点与面罩共鸣并存，在 2800–3200Hz 集中能量，穿透交响乐池。',
    bodyCue: '保持喉位稳定下沉，像打哈欠一样撑开咽腔，高音才不会挤成细线。',
    trackId: 'pavarotti-nessun',
    accent: '#C2410C',
    textColor: '#FAF6F0',
  },
  {
    id: 'countertenor',
    name: '假声男高音',
    enName: 'Countertenor',
    comfortLow: 55, // G3
    comfortHigh: 76, // E5
    extremeLow: 52, // E3
    extremeHigh: 81, // A5
    rangeText: 'G3 — E5 (极限 A5)',
    resonancePos: 82,
    acousticTrait: '成年男性以声带边缘轻柔振动发声，头腔轻盈悬浮，音色如银笛剔透。',
    bodyCue: '几乎卸掉胸腔重量，让气息轻贴上颚与眉心，换来无重力般的巴洛克线条。',
    trackId: 'jaroussky-vedro',
    accent: '#6D28D9',
    textColor: '#FAF6F0',
  },
  {
    id: 'coloratura-soprano',
    name: '戏剧与花腔女高音',
    enName: 'Coloratura Soprano',
    comfortLow: 60, // C4
    comfortHigh: 84, // C6
    extremeLow: 57, // A3
    extremeHigh: 89, // F6
    rangeText: 'C4 — C6 (花腔至 F6)',
    resonancePos: 88,
    acousticTrait: '高位置头腔共鸣高度集中，声带拉长变薄，可完成高速跳进与悬停长音。',
    bodyCue: '气息像竖直托起喷泉水柱，越往高音区走，下腹支撑越稳、喉咙越放松。',
    trackId: 'callas-casta',
    accent: '#4C1D95',
    textColor: '#FAF6F0',
  },
  {
    id: 'soul-diva',
    name: '灵歌强声与转音',
    enName: 'Soul Belt & Melisma',
    comfortLow: 53, // F3
    comfortHigh: 77, // F5
    extremeLow: 50, // D3
    extremeHigh: 84, // C6
    rangeText: 'F3 — F5 (强混至 C6)',
    resonancePos: 42,
    acousticTrait: '高比例真声带入中高音区（Belting），配合极速五声音阶转音与近场气声。',
    bodyCue: '口腔打开更接近说话状态，情感起伏直接写在声门瞬间的挤压与释放里。',
    trackId: 'aretha-respect',
    accent: '#C2410C',
    textColor: '#FAF6F0',
  },
  {
    id: 'khoomei',
    name: '图瓦 / 蒙古呼麦',
    enName: 'Tuvan Khoomei Overtone',
    comfortLow: 38, // D2
    comfortHigh: 45, // A2
    extremeLow: 36, // C2
    extremeHigh: 48, // C3
    overtoneLow: 69, // A4
    overtoneHigh: 86, // D6
    rangeText: '基音 D2–A2 + 泛音 A4–D6',
    resonancePos: 95,
    acousticTrait: '双频段同时发声！喉部压出低沉持续音，口腔化身可变滤波器挑出哨音泛音。',
    bodyCue: '舌尖轻抵上齿龈并微调口腔容积，就能在同一条基音上吹出整段旋律。',
    trackId: 'huun-chiraa',
    accent: '#1E1428',
    textColor: '#E9C46A',
  },
  {
    id: 'peking-dan',
    name: '京剧花旦 / 乾旦',
    enName: 'Peking Opera Dan',
    comfortLow: 62, // D4
    comfortHigh: 81, // A5
    extremeLow: 60, // C4
    extremeHigh: 86, // D6
    rangeText: 'D4 — A5 (窄共鸣穿透)',
    resonancePos: 76,
    acousticTrait: '依靠小嗓与脑后音把能量聚焦到窄频带，在锣鼓和京胡齐鸣中依然清晰利落。',
    bodyCue: '讲究字头咬准、字腹拉长、字尾归韵，声线如钢丝般细韧而有弹性。',
    trackId: 'mei-bawang',
    accent: '#6D28D9',
    textColor: '#FAF6F0',
  },
];

export const VOICE_COUNT_OPTIONS: {
  id: VoiceCountAnswerId;
  shortLabel: string;
  desc: string;
}[] = [
  { id: 'one-dual', shortLabel: '1 人 · 双声部泛音', desc: '单人喉音基频 + 口腔哨音泛音' },
  { id: 'one-layered', shortLabel: '1 人 · 多轨叠录', desc: '同一位歌手分饰八条纯人声轨' },
  { id: 'choir-unison', shortLabel: '修道院齐唱单旋律', desc: '数十位男声齐唱 + 石室混响' },
  { id: 'five-acappella', shortLabel: '5 人无伴奏阿卡贝拉', desc: '低音 + 人声打击 + 三声部和声' },
];

export const VOICE_COUNT_ROUNDS: VoiceCountRound[] = [
  {
    id: 'round-1',
    roundNumber: '01',
    trackId: 'huun-chiraa',
    correctAnswer: 'one-dual',
    clue: '仔细听低沉的持续震动上方，那条像竹笛一样飘起的细亮旋律。',
    acousticSecret:
      '其实只有一位呼麦歌手在发声！低音来自声带与假声带联合振动，高处的哨音来自口腔精准共振放大的高次泛音列。',
    sealCode: 'OVERTONE',
    sealTitle: '泛音双声印',
    sealColor: '#C2410C',
    sealTextColor: '#FAF6F0',
  },
  {
    id: 'round-2',
    roundNumber: '02',
    trackId: 'mcferrin-happy',
    correctAnswer: 'one-layered',
    clue: '贝斯线、和弦、拍打节奏与轻快口哨同时响起，录音棚里站了几个人？',
    acousticSecret:
      '全曲只有鲍比·麦克费林一个人！他把低音贝斯、拍胸膛的鼓声、和声与主唱口哨分八次录进磁带，零乐器登顶流行榜。',
    sealCode: '8-TRACK',
    sealTitle: '单人乐队印',
    sealColor: '#E9C46A',
    sealTextColor: '#1E1428',
  },
  {
    id: 'round-3',
    roundNumber: '03',
    trackId: 'silos-sanctus',
    correctAnswer: 'choir-unison',
    clue: '空气里浮着厚重的和声余韵，但所有人唱的音高其实完全一致吗？',
    acousticSecret:
      '这是一组修士齐唱的纯单声部格里高利圣咏。你听到的丰满和声感，来自修道院高耸石穹顶把前一个音的余波叠进下一个音里。',
    sealCode: 'CLOISTER',
    sealTitle: '圣殿回响印',
    sealColor: '#1E1428',
    sealTextColor: '#E9C46A',
  },
  {
    id: 'round-4',
    roundNumber: '04',
    trackId: 'pentatonix-daft',
    correctAnswer: 'five-acappella',
    clue: '听起来像装满了电子合成器与鼓机，其实现场连一根吉他弦都没有。',
    acousticSecret:
      '这是五人阿卡贝拉团体 Pentatonix。一名极低音歌手托底，一名口技鼓手模拟电子节拍，三位主唱切分出合成器般的密集和声。',
    sealCode: 'ACAPPELLA',
    sealTitle: '五声织体印',
    sealColor: '#6D28D9',
    sealTextColor: '#FAF6F0',
  },
];

export const BOX_SEAT_ARCHIVES: BoxSeatArchive[] = [
  {
    id: 'silos-abbey',
    venue: '西洛斯圣多明各修道院',
    location: '西班牙 · 布尔戈斯',
    era: '中世纪 — 1969',
    acousticFeature: '4.5 秒天然石室混响',
    seatCode: 'NAVE · 01',
    memoryNote: '清晨石柱尚带寒意，单旋律人声在穹顶下缓慢晕开成金色云雾。',
    color: '#E9C46A',
    textColor: '#1E1428',
  },
  {
    id: 'la-scala',
    venue: '米兰斯卡拉歌剧院',
    location: '意大利 · 米兰',
    era: '1954 · 卡拉斯之夜',
    acousticFeature: '马蹄形木质包厢反射',
    seatCode: 'PALCO · 2B',
    memoryNote: '没有扩音设备，三层红丝绒包厢里依然能听清女高音换气的轻颤。',
    color: '#6D28D9',
    textColor: '#FAF6F0',
  },
  {
    id: 'apollo-harlem',
    venue: '哈莱姆阿波罗剧院',
    location: '美国 · 纽约',
    era: '1967 · 灵歌黄金年',
    acousticFeature: '近场铝带麦与现场欢呼',
    seatCode: 'BALCONY · 08',
    memoryNote: '台上一句福音式呼告落下，全场观众立刻接住拍点一起起立回应。',
    color: '#C2410C',
    textColor: '#FAF6F0',
  },
  {
    id: 'tuva-steppe',
    venue: '叶尼塞河谷草原',
    location: '图瓦 · 克孜勒',
    era: '1994 · 呼麦田野实录',
    acousticFeature: '开阔风声与岩石回声',
    seatCode: 'STEPPE · 04',
    memoryNote: '歌者面向山崖试音，喉音低鸣撞上岩壁后，哨音泛音仿佛从风里生出。',
    color: '#1E1428',
    textColor: '#E9C46A',
  },
  {
    id: 'wembley-arena',
    venue: '伦敦录音室与万人场馆',
    location: '英国 · 伦敦',
    era: '1976 · 多轨合唱实验',
    acousticFeature: '模拟磁带叠录声墙',
    seatCode: 'STUDIO · A1',
    memoryNote: '二十四轨磁带反复叠加到几乎透明，只为让三位乐手唱出百人圣歌。',
    color: '#6D28D9',
    textColor: '#FAF6F0',
  },
  {
    id: 'jixiang-opera',
    venue: '北京老戏园茶座',
    location: '中国 · 北京',
    era: '1930s · 梅派黄金期',
    acousticFeature: '木质藻井聚音台口',
    seatCode: 'TEA BOX · 06',
    memoryNote: '锣鼓歇住的半拍寂静里，乾旦一声清亮高腔穿过满堂茶香直抵二楼。',
    color: '#C2410C',
    textColor: '#FAF6F0',
  },
];
