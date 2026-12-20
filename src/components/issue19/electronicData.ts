export type ElectronicWaveId = 'pioneers' | 'club-birth' | 'golden-90s' | 'uk-night' | 'festival-now';

export type BpmZoneId = 'trip-hop' | 'house' | 'techno' | 'dnb';

export interface ElectronicTrack {
  id: string;
  title: string;
  chineseTitle: string;
  artist: string;
  year: string;
  album: string;
  waveId: ElectronicWaveId;
  waveLabel: string;
  bpm: number;
  gearTag: string;
  cueTime: string;
  listeningNote: string;
  previewUrl: string;
  artworkUrl: string;
  color: string;
  textColor: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

export interface ElectronicWave {
  id: ElectronicWaveId;
  period: string;
  title: string;
  subtitle: string;
  bpmRange: string;
  accent: string;
  textColor: string;
  coreMachines: string[];
  summary: string;
  trackIds: string[];
}

export interface SynthPreset {
  id: string;
  name: string;
  subtitle: string;
  waveform: 'sawtooth' | 'square' | 'triangle';
  attack: number;   // 0.01 - 0.8s
  decay: number;    // 0.05 - 0.8s
  sustain: number;  // 0.0 - 1.0
  release: number;  // 0.05 - 1.0s
  cutoff: number;   // 200 - 8000 Hz
  resonance: number; // 0.5 - 16 Q
  noteHz: number;
  linkedTrackId: string;
  note: string;
}

export interface BpmZone {
  id: BpmZoneId;
  label: string;
  bpmBadge: string;
  vibe: string;
  color: string;
  textColor: string;
  drumCaption: string;
  /** 16-step pattern: 1 = hit, 0 = rest */
  kick: number[];
  snare: number[];
  hat: number[];
}

export interface BpmSortRound {
  id: string;
  trackId: string;
  zoneId: BpmZoneId;
  clue: string;
  revealNote: string;
}

export interface ClubWristband {
  id: string;
  venue: string;
  city: string;
  era: string;
  bpmTag: string;
  color: string;
  textColor: string;
  serial: string;
  story: string;
}

export const ELECTRONIC_TRACKS: Record<string, ElectronicTrack> = {
  'kraftwerk-the-model': {
    id: 'kraftwerk-the-model',
    title: 'The Model',
    chineseTitle: '模特',
    artist: 'Kraftwerk',
    year: '1978',
    album: 'The Man-Machine',
    waveId: 'pioneers',
    waveLabel: '合成先驱',
    bpm: 124,
    gearTag: 'Minimoog · 定制电子鼓垫',
    cueTime: '0:00 冰冷精准的模拟合成器前奏',
    listeningNote:
      '杜塞尔多夫实验室里流出的第一批纯电子流行旋律。合成器线条像精密机床车出来的零件，却奇异地带着冷淡的浪漫感。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6b/b3/3a/6bb33a38-4ce8-b8ec-a26f-785f1fe72ddf/mzaf_10609372884119317503.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b7/c1/48/b7c1481a-5a92-4b71-ee35-ab7c890770da/5099996602256.jpg/100x100bb.jpg',
    color: '#FF006E',
    textColor: '#F1F3F5',
    bilibiliQuery: 'Kraftwerk The Model 官方原版',
    youtubeQuery: 'Kraftwerk The Model official',
  },
  'brian-eno-ascent': {
    id: 'brian-eno-ascent',
    title: 'An Ending (Ascent)',
    chineseTitle: '终曲 · 升空',
    artist: 'Brian Eno',
    year: '1983',
    album: 'Apollo: Atmospheres and Soundtracks',
    waveId: 'pioneers',
    waveLabel: '环境音乐',
    bpm: 72,
    gearTag: 'Yamaha DX7 · 磁带循环混响',
    cueTime: '0:20 失重般缓慢展开的和声铺底',
    listeningNote:
      '原本写给阿波罗登月纪录片。长起音与漫长释音抹平了节拍边界，合成器在这里化作漂浮在暗蓝太空里的微光尘埃。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/39/f0/83/39f083d2-f807-039c-936c-819ff0fbb225/mzaf_2664632352612945926.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/99/3b/d1/993bd1fa-13ab-7898-6993-bc4da32be961/00724356364752.rgb.jpg/100x100bb.jpg',
    color: '#06283D',
    textColor: '#B8F200',
    bilibiliQuery: 'Brian Eno An Ending Ascent 原版',
    youtubeQuery: 'Brian Eno An Ending Ascent official',
  },
  'frankie-knuckles-your-love': {
    id: 'frankie-knuckles-your-love',
    title: 'Your Love',
    chineseTitle: '你的爱',
    artist: 'Frankie Knuckles',
    year: '1987',
    album: 'Trax Records Classic',
    waveId: 'club-birth',
    waveLabel: '芝加哥 House',
    bpm: 122,
    gearTag: 'Roland TR-909 · TB-303 贝斯线',
    cueTime: '0:15 标志性四四拍底鼓与上扬琶音',
    listeningNote:
      '芝加哥地下舞厅 The Warehouse 的心跳标本。每拍落地的 4/4 底鼓稳稳托住身体，清亮琶音让整个仓库在凌晨三点亮起来。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/63/f8/4a/63f84a51-4542-e2f0-ce9a-1e82c88e190a/mzaf_6582318388118202976.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1f/b9/db/1fb9db01-804f-6f37-7e66-ce50016e9473/196626085405.jpg/100x100bb.jpg',
    color: '#B8F200',
    textColor: '#06283D',
    bilibiliQuery: 'Frankie Knuckles Your Love 原版',
    youtubeQuery: 'Frankie Knuckles Your Love official',
  },
  'jeff-mills-the-bells': {
    id: 'jeff-mills-the-bells',
    title: 'The Bells',
    chineseTitle: '钟声',
    artist: 'Jeff Mills',
    year: '1997',
    album: 'The Bells - Single',
    waveId: 'club-birth',
    waveLabel: '底特律 Techno',
    bpm: 136,
    gearTag: 'Roland TR-909 · 极简循环采样',
    cueTime: '0:08 136 BPM 铁锤底鼓与金属钟响',
    listeningNote:
      '底特律工业废墟与未来科幻的结晶。整首曲子几乎只靠一串冷硬鼓点和不断逼近的金属钟声，却能在舞池制造出催眠般的离心力。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3f/2b/5d/3f2b5dfc-2662-9976-ebb7-e85d22c50a29/mzaf_11144074066125995399.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2b/6c/e0/2b6ce046-b8f5-6149-1f8a-d13afb9f3390/5787.jpg/100x100bb.jpg',
    color: '#06283D',
    textColor: '#F1F3F5',
    bilibiliQuery: 'Jeff Mills The Bells 原版',
    youtubeQuery: 'Jeff Mills The Bells official',
  },
  'aphex-twin-xtal': {
    id: 'aphex-twin-xtal',
    title: 'Xtal',
    chineseTitle: '晶体',
    artist: 'Aphex Twin',
    year: '1992',
    album: 'Selected Ambient Works 85-92',
    waveId: 'golden-90s',
    waveLabel: 'IDM 卧室电子',
    bpm: 128,
    gearTag: '改装模拟合成器 · 磁带失真底噪',
    cueTime: '0:12 朦胧女声采样切入温暖鼓机',
    listeningNote:
      '理查德·D·詹姆斯十来岁在英国康沃尔卧室录下的神作。老旧磁带嘶嘶底噪裹着空灵女声切片，证明电子乐也能让人安静落泪。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a1/a9/59/a1a9593a-f705-ca02-495f-2d83f83e4e49/mzaf_282027520707936830.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5f/b3/e0/5fb3e08d-c2cd-3da4-6ad7-c5dc61803683/cover.jpg/100x100bb.jpg',
    color: '#06283D',
    textColor: '#B8F200',
    bilibiliQuery: 'Aphex Twin Xtal 原版',
    youtubeQuery: 'Aphex Twin Xtal official',
  },
  'massive-attack-teardrop': {
    id: 'massive-attack-teardrop',
    title: 'Teardrop',
    chineseTitle: '泪滴',
    artist: 'Massive Attack',
    year: '1998',
    album: 'Mezzanine',
    waveId: 'golden-90s',
    waveLabel: '布里斯托 Trip-Hop',
    bpm: 77,
    gearTag: '心跳低频采样 · 羽管键琴音色',
    cueTime: '0:00 模拟胎动心跳的慢速沉重底鼓',
    listeningNote:
      '放慢到每分钟不到八十拍的布里斯托雨夜。清脆羽管键琴与伊丽莎白·弗雷泽脆弱的声线悬在深海般的低频之上，阴郁又迷人。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a3/a6/91/a3a691b0-8e49-399d-2585-ddcd6694c9f2/mzaf_16325826545413166648.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0a/98/55/0a98555b-8d9d-3b46-660a-b91261557d17/00724384559953.rgb.jpg/100x100bb.jpg',
    color: '#FF006E',
    textColor: '#F1F3F5',
    bilibiliQuery: 'Massive Attack Teardrop 官方原版',
    youtubeQuery: 'Massive Attack Teardrop official',
  },
  'portishead-glory-box': {
    id: 'portishead-glory-box',
    title: 'Glory Box',
    chineseTitle: '荣耀之盒',
    artist: 'Portishead',
    year: '1994',
    album: 'Dummy',
    waveId: 'golden-90s',
    waveLabel: '布里斯托 Trip-Hop',
    bpm: 80,
    gearTag: '黑胶炒豆采样 · 搓盘变速鼓组',
    cueTime: '0:10 刻意做旧的黑胶噪声与拖拍军鼓',
    listeningNote:
      '他们先把新录的乐器刻成黑胶唱片，故意磨花再放回采样器里切碎。贝丝·吉本斯烟雾般的唱腔把九十年代冷冽夜色锁进胶片里。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/40/b2/a4/40b2a45b-eacf-818f-7af6-f7f8b3885230/mzaf_16256497095178600689.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c1/71/93/c1719342-df7d-e9c5-c87c-53dae5afb289/00042282855329.rgb.jpg/100x100bb.jpg',
    color: '#06283D',
    textColor: '#F1F3F5',
    bilibiliQuery: 'Portishead Glory Box Dummy 原版',
    youtubeQuery: 'Portishead Glory Box official',
  },
  'daft-punk-around-the-world': {
    id: 'daft-punk-around-the-world',
    title: 'Around the World',
    chineseTitle: '环游世界',
    artist: 'Daft Punk',
    year: '1997',
    album: 'Homework',
    waveId: 'golden-90s',
    waveLabel: '法式过滤 House',
    bpm: 121,
    gearTag: 'Talkbox 声码器 · 低通扫频滤波',
    cueTime: '0:18 弹性放克贝斯与声码器人声循环',
    listeningNote:
      '整首歌只有一句歌词反复唱了一百四十四遍，靠的却是教科书级别的低通滤波器推拉。声波一收一放之间，巴黎卧室舞曲席卷全球。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4c/a5/d7/4ca5d77c-d5d9-efeb-9838-600f5b60bde8/mzaf_7271503176898847087.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/34/8d/c7/348dc71c-d75e-9baf-671a-994e9e74b018/dj.pimdxdmf.jpg/100x100bb.jpg',
    color: '#B8F200',
    textColor: '#06283D',
    bilibiliQuery: 'Daft Punk Around the World 原版',
    youtubeQuery: 'Daft Punk Around the World official',
  },
  'chemical-brothers-block-rockin': {
    id: 'chemical-brothers-block-rockin',
    title: "Block Rockin' Beats",
    chineseTitle: '震碎街区的节拍',
    artist: 'The Chemical Brothers',
    year: '1997',
    album: 'Dig Your Own Hole',
    waveId: 'golden-90s',
    waveLabel: 'Big Beat 碎拍',
    bpm: 108,
    gearTag: 'TB-303 酸声 · 过载碎拍采样',
    cueTime: '0:05 粗粝碎拍鼓点撞上尖啸合成贝斯',
    listeningNote:
      '把摇滚现场的冲撞能量直接灌进电子碎拍。失真贝斯像重型推土机一样碾过音响，宣告电子乐队正式接管露天音乐节主舞台。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/33/59/7b/33597bcb-8c82-6882-de18-7e2c28188c67/mzaf_8665126214156159651.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/54/c6/e4/54c6e459-524b-790c-80d6-5dee6cde1633/00724384295059.jpg/100x100bb.jpg',
    color: '#FF006E',
    textColor: '#F1F3F5',
    bilibiliQuery: 'The Chemical Brothers Block Rockin Beats 原版',
    youtubeQuery: 'The Chemical Brothers Block Rockin Beats official',
  },
  'burial-archangel': {
    id: 'burial-archangel',
    title: 'Archangel',
    chineseTitle: '大天使',
    artist: 'Burial',
    year: '2007',
    album: 'Untrue',
    waveId: 'uk-night',
    waveLabel: '伦敦 Dubstep',
    bpm: 138,
    gearTag: 'Sound Forge 手工错位节拍 · 雨声底噪',
    cueTime: '0:12 错拍 2-Step 鼓点与变调灵魂人声',
    listeningNote:
      '故意不用网格对齐，用鼠标在音频编辑器里手工拖出微醺摇晃的节拍。凌晨两点的伦敦夜班巴士窗外飘着细雨，孤独感扑面而来。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fd/80/ea/fd80eabb-293c-3f0f-f8eb-aa2fe01092e7/mzaf_11630702710896917232.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9d/0f/1c/9d0f1c2b-2fae-d8ac-3920-ce9ec5bc85b5/7982.jpg/100x100bb.jpg',
    color: '#06283D',
    textColor: '#B8F200',
    bilibiliQuery: 'Burial Archangel Untrue 原版',
    youtubeQuery: 'Burial Archangel official',
  },
  'disclosure-latch': {
    id: 'disclosure-latch',
    title: 'Latch',
    chineseTitle: '锁扣',
    artist: 'Disclosure & Sam Smith',
    year: '2012',
    album: 'Settle',
    waveId: 'uk-night',
    waveLabel: 'UK Garage 复兴',
    bpm: 122,
    gearTag: '切分弹跳贝斯 · 假声灵魂人声',
    cueTime: '0:25 弹性切分贝斯托起萨姆·史密斯高音',
    listeningNote:
      '英国劳伦斯兄弟把地下 2-Step 车库节拍擦亮后端上流行榜。低音鼓与合成器切分咬得严丝合缝，让整代听众重新爱上英伦舞曲。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4f/44/94/4f4494e5-8a5e-c9ef-548e-760cabd4fd80/mzaf_644961378672752727.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/57/93/e0/5793e0d6-4877-e015-ef54-3fd4eff87344/14UMGIM12348.rgb.jpg/100x100bb.jpg',
    color: '#B8F200',
    textColor: '#06283D',
    bilibiliQuery: 'Disclosure Latch Sam Smith 原版',
    youtubeQuery: 'Disclosure Latch Sam Smith official',
  },
  'fred-again-delilah': {
    id: 'fred-again-delilah',
    title: 'Delilah (pull me out of this)',
    chineseTitle: '拉我出深渊',
    artist: 'Fred again.. & Delilah Montagu',
    year: '2022',
    album: 'Actual Life 3',
    waveId: 'festival-now',
    waveLabel: '当代情绪舞池',
    bpm: 134,
    gearTag: '手机语音备忘录切片 · 现场打击垫',
    cueTime: '0:20 手机人声切片推向万人合唱爆发点',
    listeningNote:
      '把朋友随手录在手机里的语音变成合唱副歌。当代电子制作人把日记本搬进万人音乐节，冷峻机器再次长出了滚烫的泪腺。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b7/52/49/b75249d5-f30c-15bd-b6b6-2b2592a8273f/mzaf_16220054371150220513.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/b0/9c/b7/b09cb72c-cca9-5d66-bc9d-a9b5e5f86b22/5054197236389.jpg/100x100bb.jpg',
    color: '#FF006E',
    textColor: '#F1F3F5',
    bilibiliQuery: 'Fred again Delilah pull me out of this 原版',
    youtubeQuery: 'Fred again Delilah pull me out of this official',
  },
  /* Bonus authentic Jungle / DnB landmark used inside the 90-175 BPM Sorter game */
  'goldie-inner-city-life': {
    id: 'goldie-inner-city-life',
    title: 'Inner City Life',
    chineseTitle: '内城生活',
    artist: 'Goldie',
    year: '1994',
    album: 'Inner City Life - Single',
    waveId: 'golden-90s',
    waveLabel: 'Jungle · DnB',
    bpm: 168,
    gearTag: '高速 Amen Break 切片 · 808 超低音',
    cueTime: '0:15 168 BPM 疾走碎拍与深潜低频',
    listeningNote:
      '伦敦九十年代丛林舞曲的史诗坐标。高速切碎的阿门鼓点像霓虹雨幕疾驰，底层却压着极其从容的半速超低音贝斯。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f8/53/11/f8531121-7185-6809-b5ef-b77951dc3258/mzaf_1283873732990396984.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/d0/2c/15/d02c15b5-c6a6-27e7-cff3-8d0796e12700/190295567484.jpg/100x100bb.jpg',
    color: '#B8F200',
    textColor: '#06283D',
    bilibiliQuery: 'Goldie Inner City Life 原版',
    youtubeQuery: 'Goldie Inner City Life official',
  },
};

export const ELECTRONIC_TRACK_ORDER: string[] = [
  'kraftwerk-the-model',
  'brian-eno-ascent',
  'frankie-knuckles-your-love',
  'jeff-mills-the-bells',
  'aphex-twin-xtal',
  'massive-attack-teardrop',
  'portishead-glory-box',
  'daft-punk-around-the-world',
  'chemical-brothers-block-rockin',
  'burial-archangel',
  'disclosure-latch',
  'fred-again-delilah',
];

export const ELECTRONIC_WAVES: ElectronicWave[] = [
  {
    id: 'pioneers',
    period: '1970s – 1983',
    title: '实验室与太空电波',
    subtitle: 'Krautrock · Synth-Pop · Ambient',
    bpmRange: '70–124 BPM',
    accent: '#FF006E',
    textColor: '#F1F3F5',
    coreMachines: ['Minimoog', 'EMS VCS3', '磁带循环机'],
    summary:
      '战后德国与英国的音乐人不再模仿吉他乐队，直接用振荡器与磁带雕刻出未来城市和失重太空的声音风景。',
    trackIds: ['kraftwerk-the-model', 'brian-eno-ascent'],
  },
  {
    id: 'club-birth',
    period: '1984 – 1990',
    title: '芝加哥仓库与底特律工厂',
    subtitle: 'Chicago House · Detroit Techno',
    bpmRange: '120–138 BPM',
    accent: '#B8F200',
    textColor: '#06283D',
    coreMachines: ['Roland TR-808', 'Roland TR-909', 'TB-303'],
    summary:
      '二手乐器店里廉价滞销的日本鼓机，被美国中西部黑人 DJ 接上巨型低音炮，催生出改变全球夜生活的两大舞池引擎。',
    trackIds: ['frankie-knuckles-your-love', 'jeff-mills-the-bells'],
  },
  {
    id: 'golden-90s',
    period: '1991 – 1999',
    title: '九十年代大爆炸',
    subtitle: 'IDM · Trip-Hop · French House · Big Beat',
    bpmRange: '77–170 BPM',
    accent: '#06283D',
    textColor: '#B8F200',
    coreMachines: ['Akai MPC', '硬件采样器', 'Talkbox'],
    summary:
      '电子音乐同时裂变成卧室里的精密思考、布里斯托的阴郁雨夜，以及巴黎与曼彻斯特横扫排行榜的派对狂潮。',
    trackIds: [
      'aphex-twin-xtal',
      'massive-attack-teardrop',
      'portishead-glory-box',
      'daft-punk-around-the-world',
      'chemical-brothers-block-rockin',
    ],
  },
  {
    id: 'uk-night',
    period: '2005 – 2014',
    title: '伦敦深夜低音革命',
    subtitle: 'Dubstep · UK Garage · Bass Music',
    bpmRange: '122–140 BPM',
    accent: '#FF006E',
    textColor: '#F1F3F5',
    coreMachines: ['Sound Forge', 'Ableton Live', 'Sub-Bass 系统'],
    summary:
      '牙买加音响系统文化与伦敦海盗电台交汇，半速摇晃的 2-Step 切分与胸口发颤的超低音接管了整个新世纪初夜色。',
    trackIds: ['burial-archangel', 'disclosure-latch'],
  },
  {
    id: 'festival-now',
    period: '2015 – NOW',
    title: '笔记本与万人情绪合唱',
    subtitle: 'Boiler Room · Festival Live · Actual Life',
    bpmRange: '124–136 BPM',
    accent: '#B8F200',
    textColor: '#06283D',
    coreMachines: ['笔记本 DAW', '打击垫控制器', '手机现场采样'],
    summary:
      '一台笔记本加上一块打击垫就能站上万人草坪中央，随手录下的生活语音在低频落下的瞬间变成集体疗愈。',
    trackIds: ['fred-again-delilah'],
  },
];

export const SYNTH_PRESETS: SynthPreset[] = [
  {
    id: 'acid-303',
    name: '303 酸声尖啸',
    subtitle: '高共鸣 · 短衰减 · 锯齿波',
    waveform: 'sawtooth',
    attack: 0.01,
    decay: 0.22,
    sustain: 0.18,
    release: 0.14,
    cutoff: 1150,
    resonance: 12.5,
    noteHz: 110,
    linkedTrackId: 'chemical-brothers-block-rockin',
    note: '把截止频率拧低、共鸣推高，滤波器拐角会翘起尖锐峰顶，发出像液态金属滑过地板的 Acid 酸声。',
  },
  {
    id: 'eno-pad',
    name: '太空慢起音铺底',
    subtitle: '长起音 · 柔和低通 · 三角波',
    waveform: 'triangle',
    attack: 0.58,
    decay: 0.35,
    sustain: 0.78,
    release: 0.82,
    cutoff: 880,
    resonance: 1.4,
    noteHz: 220,
    linkedTrackId: 'brian-eno-ascent',
    note: '拉长 Attack 与 Release 让声音失去棱角，高频被低通温柔削平，听起来像缓缓升起的晨雾。',
  },
  {
    id: 'french-filter',
    name: '法式舞池扫频',
    subtitle: '中频明亮 · 饱满维持 · 锯齿波',
    waveform: 'sawtooth',
    attack: 0.03,
    decay: 0.28,
    sustain: 0.65,
    release: 0.22,
    cutoff: 2400,
    resonance: 5.2,
    noteHz: 164.8,
    linkedTrackId: 'daft-punk-around-the-world',
    note: 'Daft Punk 最爱在副歌前慢慢拧开 Cutoff 旋钮，让沉闷的声墙一层层亮起来，把舞池情绪推到顶峰。',
  },
  {
    id: 'detroit-stab',
    name: '底特律脉冲刺音',
    subtitle: '极快起音 · 干脆利落 · 方波',
    waveform: 'square',
    attack: 0.01,
    decay: 0.14,
    sustain: 0.08,
    release: 0.1,
    cutoff: 3600,
    resonance: 3.4,
    noteHz: 196,
    linkedTrackId: 'jeff-mills-the-bells',
    note: '极短的起音与衰减把声波切得像铆钉一样短促冷硬，完美契合 135 BPM 以上的工业 Techno 律动。',
  },
];

export const BPM_ZONES: BpmZone[] = [
  {
    id: 'trip-hop',
    label: 'Trip-Hop',
    bpmBadge: '75–95 BPM',
    vibe: '沉重拖拍 · 雨夜呼吸',
    color: '#FF006E',
    textColor: '#F1F3F5',
    drumCaption: '慢速碎拍：底鼓落在反拍空隙，军鼓拖后制造黏稠下坠感',
    kick:  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    hat:   [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
  },
  {
    id: 'house',
    label: 'House',
    bpmBadge: '118–126 BPM',
    vibe: '四四拍暖流 · 弹性摇摆',
    color: '#B8F200',
    textColor: '#06283D',
    drumCaption: 'Four-on-the-floor：1/5/9/13 每拍稳踩底鼓，反拍开镲带出轻盈摇摆',
    kick:  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    hat:   [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
  },
  {
    id: 'techno',
    label: 'Techno',
    bpmBadge: '130–142 BPM',
    vibe: '铁锤推进 · 催眠机械',
    color: '#06283D',
    textColor: '#B8F200',
    drumCaption: '高密度脉冲：更快更硬的 909 四拍底鼓配十六分音符连续闭镲推进',
    kick:  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    snare: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
    hat:   [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  },
  {
    id: 'dnb',
    label: 'DnB · Jungle',
    bpmBadge: '165–175 BPM',
    vibe: '疾速碎拍 · 半速超低音',
    color: '#FF006E',
    textColor: '#F1F3F5',
    drumCaption: '高速 Amen Break：军鼓密集切分高速奔跑，低音线却用半速压住重心',
    kick:  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0],
    hat:   [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1],
  },
];

export const BPM_SORT_ROUNDS: BpmSortRound[] = [
  {
    id: 'round-house',
    trackId: 'frankie-knuckles-your-love',
    zoneId: 'house',
    clue: '聆听底鼓是不是每拍均匀落地，速度刚好跟轻快小跑差不多',
    revealNote: 'Frankie Knuckles《Your Love》约 122 BPM，是芝加哥 House 最经典的四四拍暖流模板。',
  },
  {
    id: 'round-triphop',
    trackId: 'massive-attack-teardrop',
    zoneId: 'trip-hop',
    clue: '注意速度明显放慢，鼓点像深夜心跳一样沉重下坠',
    revealNote: 'Massive Attack《Teardrop》约 77 BPM，属于布里斯托慢速 Trip-Hop 区间。',
  },
  {
    id: 'round-techno',
    trackId: 'jeff-mills-the-bells',
    zoneId: 'techno',
    clue: '底鼓更快更冷硬，高频打击乐连成一条毫不喘息的直线',
    revealNote: 'Jeff Mills《The Bells》约 136 BPM，纯粹的底特律 909 工业 Techno 引擎。',
  },
  {
    id: 'round-dnb',
    trackId: 'goldie-inner-city-life',
    zoneId: 'dnb',
    clue: '碎拍军鼓瞬间提速到近 170 拍，像在伦敦高架桥上疾驰',
    revealNote: 'Goldie《Inner City Life》约 168 BPM，高速碎拍叠上半速超低音正是 Jungle / DnB 的招牌。',
  },
];

export const CLUB_WRISTBANDS: ClubWristband[] = [
  {
    id: 'wb-klingklang',
    venue: 'KLING KLANG STUDIO',
    city: '杜塞尔多夫 · DE',
    era: '1974',
    bpmTag: '124 BPM',
    color: '#FF006E',
    textColor: '#F1F3F5',
    serial: 'KK-7401',
    story: 'Kraftwerk 闭门焊接定制合成器的秘密工厂，现代电子乐从这里发出第一束电流。',
  },
  {
    id: 'wb-warehouse',
    venue: 'THE WAREHOUSE',
    city: '芝加哥 · US',
    era: '1977–1982',
    bpmTag: '122 BPM',
    color: '#B8F200',
    textColor: '#06283D',
    serial: 'WH-1982',
    story: 'House 音乐名字的发源地。Frankie Knuckles 在这座三层老仓库里把迪斯科改造成新宗教。',
  },
  {
    id: 'wb-berghain',
    venue: 'TRESOR / BERGHAIN',
    city: '柏林 · DE',
    era: '1991–NOW',
    bpmTag: '136 BPM',
    color: '#06283D',
    textColor: '#B8F200',
    serial: 'BLN-909',
    story: '废弃发电厂与地下金库化作全球 Techno 圣殿，贴住手机镜头，只留耳朵与低频共振。',
  },
  {
    id: 'wb-fabric',
    venue: 'FABRIC ROOM ONE',
    city: '伦敦 · UK',
    era: '1999–NOW',
    bpmTag: '140 / 170 BPM',
    color: '#FF006E',
    textColor: '#F1F3F5',
    serial: 'LDN-SUB',
    story: '地板下方埋着数百只震动传感器，Dubstep 与 Drum & Bass 的超低音直接从脚底传到脊背。',
  },
  {
    id: 'wb-boilerroom',
    venue: 'BOILER ROOM',
    city: '伦敦 · 全球直播',
    era: '2010–NOW',
    bpmTag: '132 BPM',
    color: '#B8F200',
    textColor: '#06283D',
    serial: 'BR-LIVE',
    story: '取消高高在上的 DJ 台，让观众紧紧围在打碟机四周，把地下派对现场直接推向全世界屏幕。',
  },
  {
    id: 'wb-mainstage',
    venue: 'MAIN STAGE FESTIVAL',
    city: '万人露天草坪',
    era: '2020s',
    bpmTag: '128 BPM',
    color: '#06283D',
    textColor: '#F1F3F5',
    serial: 'FEST-19',
    story: '激光切开夜空、十万支发光手环同时举起，曾经藏在地下室里的电流噪音长成了当代最大的集体仪式。',
  },
];
