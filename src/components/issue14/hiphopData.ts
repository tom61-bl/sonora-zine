export type TrackRole = 'source' | 'hiphop' | 'beatmaker';

export interface HiphopTrack {
  id: string;
  title: string;
  chineseTitle: string;
  artist: string;
  album: string;
  year: string;
  role: TrackRole;
  roleLabel: string;
  eraTag: string;
  bpm: number;
  producer: string;
  color: string;
  textColor: string;
  previewUrl: string;
  artworkUrl: string;
  cueTime: string;
  listeningNote: string;
  pairId?: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

export interface SamplePair {
  id: string;
  code: string;
  label: string;
  yearSpan: string;
  technique: string;
  sourceId: string;
  hiphopId: string;
  producer: string;
  bpmShift: string;
  story: string;
  listeningTip: string;
  accentColor: string;
}

export interface DetectiveRound {
  id: string;
  clueNumber: string;
  sourceId: string;
  clueHint: string;
  options: { trackId: string; label: string; sub: string }[];
  answerId: string;
  revealHeadline: string;
  craftStory: string;
}

export interface CrateVinylCard {
  id: string;
  code: string;
  title: string;
  artist: string;
  year: string;
  diggingSpot: string;
  shopNote: string;
  stampColor: string;
  stampText: string;
}

export const HIPHOP_TRACKS: Record<string, HiphopTrack> = {
  'james-brown-funky-drummer': {
    id: 'james-brown-funky-drummer',
    title: 'Funky Drummer',
    chineseTitle: '放克鼓手',
    artist: 'James Brown',
    album: 'Foundations of Funk: A Brand New Bag',
    year: '1970',
    role: 'source',
    roleLabel: '采样母带 · Funk',
    eraTag: '1970 辛辛那提录音室',
    bpm: 101,
    producer: 'James Brown (Drums: Clyde Stubblefield)',
    color: '#FFD43B',
    textColor: '#111111',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/40/b8/e1/40b8e150-3545-50a9-ddfc-a990bd575f8d/mzaf_4610911892180429258.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5c/36/12/5c3612ff-8196-3637-9e69-81afce66f356/06UMGIM27986.rgb.jpg/100x100bb.jpg',
    cueTime: '全曲核心在鼓手独奏的 8 小节 Break',
    listeningNote:
      '鼓手 Clyde Stubblefield 左手军鼓的鬼音轻重交错，右手踩镲像生锈弹簧一样紧绷，这几秒鼓点后来撑起了超过一千八百首嘻哈与电子单曲。',
    pairId: 'pair-funk',
    bilibiliQuery: 'James Brown Funky Drummer 原版',
    youtubeQuery: 'James Brown Funky Drummer 1970',
  },
  'public-enemy-fight-the-power': {
    id: 'public-enemy-fight-the-power',
    title: 'Fight the Power',
    chineseTitle: '反抗强权',
    artist: 'Public Enemy',
    album: 'Fear of a Black Planet',
    year: '1989',
    role: 'hiphop',
    roleLabel: '黄金采样 · 东岸',
    eraTag: '1989 纽约长岛',
    bpm: 106,
    producer: 'The Bomb Squad',
    color: '#FF5D5D',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e1/61/32/e1613217-35ee-c7f2-560c-450c1f9034c0/mzaf_6375906548184350106.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5f/56/ff/5f56ff7b-71b3-3e5f-208a-3b20d96bb4b0/06UMGIM21173.rgb.jpg/100x100bb.jpg',
    cueTime: '开场 0:00 立刻轰出加速版 Funky Drummer 鼓组',
    listeningNote:
      '制作团队 Bomb Squad 把十几个老唱片片段叠成噪音高墙，底层最硬的骨架正是提速后的 Funky Drummer，听起来像整条布鲁克林大街都在齐步震动。',
    pairId: 'pair-funk',
    bilibiliQuery: 'Public Enemy Fight the Power',
    youtubeQuery: 'Public Enemy Fight the Power official',
  },
  'ahmad-jamal-i-love-music': {
    id: 'ahmad-jamal-i-love-music',
    title: 'I Love Music',
    chineseTitle: '我爱音乐',
    artist: 'Ahmad Jamal Trio',
    album: 'The Awakening',
    year: '1970',
    role: 'source',
    roleLabel: '采样母带 · Jazz',
    eraTag: '1970 芝加哥爵士三重奏',
    bpm: 88,
    producer: 'Ahmad Jamal Trio',
    color: '#1C4ED8',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a6/bb/3a/a6bb3a68-e4dd-112d-99c8-92e675d5a83d/mzaf_2283626994108113339.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/37/43/4a/37434a57-0146-7340-472e-ea57c841d8c6/06UMGIM01896.rgb.jpg/100x100bb.jpg',
    cueTime: '留意中段清冽的钢琴琶音与留白呼吸',
    listeningNote:
      'Ahmad Jamal 弹琴从不把和弦塞满，那些像水滴落在夜色里的钢琴下行乐句，隔了二十四年被东岸制作人 Pete Rock 一把捞进了街头史诗。',
    pairId: 'pair-jazz',
    bilibiliQuery: 'Ahmad Jamal Trio I Love Music The Awakening',
    youtubeQuery: 'Ahmad Jamal I Love Music The Awakening',
  },
  'nas-the-world-is-yours': {
    id: 'nas-the-world-is-yours',
    title: 'The World Is Yours',
    chineseTitle: '世界属于你',
    artist: 'Nas',
    album: 'Illmatic',
    year: '1994',
    role: 'hiphop',
    roleLabel: '黄金采样 · Boom-Bap',
    eraTag: '1994 纽约皇后桥',
    bpm: 88,
    producer: 'Pete Rock',
    color: '#111111',
    textColor: '#FFD43B',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6b/eb/df/6bebdf12-1eaf-dc29-7ef0-5d9852fc595f/mzaf_12432531786190381240.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b9/eb/cc/b9ebccbc-5ba4-2cdb-5332-b065739abd9a/886444567619.jpg/100x100bb.jpg',
    cueTime: '前奏钢琴循环一落针就定住皇后区的夜雾',
    listeningNote:
      'Pete Rock 只切出 Ahmad Jamal 钢琴里最忧郁的两小节，底下垫上厚重的低音鼓与粗颗粒黑胶底噪，让二十岁 Nas 的说唱像一篇冷静的都市散文。',
    pairId: 'pair-jazz',
    bilibiliQuery: 'Nas The World Is Yours Illmatic',
    youtubeQuery: 'Nas The World Is Yours official',
  },
  'charmels-as-long-as-ive-got-you': {
    id: 'charmels-as-long-as-ive-got-you',
    title: "As Long As I've Got You",
    chineseTitle: '只要有你',
    artist: 'The Charmels',
    album: 'Stax/Volt Complete Singles Vol. 9',
    year: '1967',
    role: 'source',
    roleLabel: '采样母带 · Soul',
    eraTag: '1967 孟菲斯 Stax 唱片',
    bpm: 90,
    producer: 'Isaac Hayes & David Porter',
    color: '#FFD43B',
    textColor: '#111111',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/49/f5/27/49f52713-e8c8-7536-75c4-7d215410cc19/mzaf_898659941031769778.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music/2d/da/3f/mzi.rskdtjnq.jpg/100x100bb.jpg',
    cueTime: '0:00 开场 4 秒吉他与钢琴齐奏的下行旋律',
    listeningNote:
      '原本是一首温柔的南方灵魂乐情歌，前奏那串微苦的下行钢琴和弦在 1967 年几乎没激起水花，却在二十六年后成了纽约地下室的镇山之宝。',
    pairId: 'pair-soul',
    bilibiliQuery: "The Charmels As Long As I've Got You",
    youtubeQuery: "The Charmels As Long As I've Got You 1967",
  },
  'wu-tang-cream': {
    id: 'wu-tang-cream',
    title: 'C.R.E.A.M.',
    chineseTitle: '钞票支配一切',
    artist: 'Wu-Tang Clan',
    album: 'Enter the Wu-Tang (36 Chambers)',
    year: '1993',
    role: 'hiphop',
    roleLabel: '黄金采样 · 纽约地下',
    eraTag: '1993 斯塔滕岛',
    bpm: 90,
    producer: 'RZA',
    color: '#111111',
    textColor: '#FFD43B',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ab/55/e4/ab55e45e-57e7-14a5-fc8a-328db6902615/mzaf_13093576392304646646.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/ab/93/61/ab93616a-e4ec-6976-180e-01d4bb32af6b/886446512969.jpg/100x100bb.jpg',
    cueTime: '全曲贯穿的低保真钢琴循环与干涩军鼓',
    listeningNote:
      'RZA 把 The Charmels 的前奏倒进 12-bit 采样机里压出沙哑颗粒感，温暖情歌瞬间变成寒冬街头生存实录，整首歌只靠这一个循环撑满四分钟。',
    pairId: 'pair-soul',
    bilibiliQuery: 'Wu-Tang Clan C.R.E.A.M.',
    youtubeQuery: 'Wu-Tang Clan C.R.E.A.M. official',
  },
  'ronnie-foster-mystic-brew': {
    id: 'ronnie-foster-mystic-brew',
    title: 'Mystic Brew',
    chineseTitle: '神秘佳酿',
    artist: 'Ronnie Foster',
    album: 'Two Headed Freap',
    year: '1972',
    role: 'source',
    roleLabel: '采样母带 · Jazz-Funk',
    eraTag: '1972 Blue Note 厂牌',
    bpm: 91,
    producer: 'Ronnie Foster',
    color: '#1C4ED8',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/35/f2/67/35f26785-b7d6-eb8b-ef4c-583ee366e442/mzaf_14854619078824180058.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f8/17/1c/f8171c4b-98c8-b6ce-c5d4-c491397717b6/00602537840113.rgb.jpg/100x100bb.jpg',
    cueTime: '听 Hammond B3 电风琴和贝斯摇曳的迷幻律动',
    listeningNote:
      'Ronnie Foster 的电风琴带着温热电流，鼓组松弛得像午夜酒馆里的慢烟。许多爵士迷未必记得这张专辑，但它却是九十年代爵士说唱的秘密电源。',
    pairId: 'pair-tribe',
    bilibiliQuery: 'Ronnie Foster Mystic Brew',
    youtubeQuery: 'Ronnie Foster Mystic Brew 1972',
  },
  'atcq-electric-relaxation': {
    id: 'atcq-electric-relaxation',
    title: 'Electric Relaxation',
    chineseTitle: '电流松弛感',
    artist: 'A Tribe Called Quest',
    album: 'Midnight Marauders',
    year: '1993',
    role: 'hiphop',
    roleLabel: '黄金采样 · 爵士说唱',
    eraTag: '1993 纽约皇后区',
    bpm: 91,
    producer: 'Q-Tip',
    color: '#FF5D5D',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1b/1a/f2/1b1af283-3a8d-71ce-79a9-7c6ebdb26ca4/mzaf_8096826353053836454.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d1/90/11/d1901153-4595-7f2f-12d2-661be9eef883/012414149022.jpg/100x100bb.jpg',
    cueTime: '电风琴切分与 Q-Tip / Phife Dawg 双人接力',
    listeningNote:
      'Q-Tip 用低通滤波把原曲高频削圆，只留最酥软的电风琴尾音和弹跳贝斯线，再让两道声线一高一低交替切入，堪称爵士说唱教科书。',
    pairId: 'pair-tribe',
    bilibiliQuery: 'A Tribe Called Quest Electric Relaxation',
    youtubeQuery: 'A Tribe Called Quest Electric Relaxation official',
  },
  'curtis-mayfield-move-on-up': {
    id: 'curtis-mayfield-move-on-up',
    title: 'Move On Up',
    chineseTitle: '继续向上',
    artist: 'Curtis Mayfield',
    album: 'Curtis',
    year: '1970',
    role: 'source',
    roleLabel: '采样母带 · Soul',
    eraTag: '1970 芝加哥灵魂乐',
    bpm: 138,
    producer: 'Curtis Mayfield',
    color: '#FFD43B',
    textColor: '#111111',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/20/f6/44/20f644fc-c02c-0529-01d9-02bd1f7a7a5c/mzaf_7807299748384861091.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/89/e0/c3/89e0c34e-0362-9f16-5e31-57ccea6716f5/603497880720.jpg/100x100bb.jpg',
    cueTime: '开场即冲出的拉丁康加鼓与金色铜管齐奏',
    listeningNote:
      'Curtis Mayfield 用炽热的康加鼓配小号号角，把七十年代黑人社区的昂扬希望吹得闪闪发亮，这组铜管动机天生就带着凯旋游行的气场。',
    pairId: 'pair-brass',
    bilibiliQuery: 'Curtis Mayfield Move On Up 1970',
    youtubeQuery: 'Curtis Mayfield Move On Up official',
  },
  'kanye-touch-the-sky': {
    id: 'kanye-touch-the-sky',
    title: 'Touch the Sky (feat. Lupe Fiasco)',
    chineseTitle: '触碰天际',
    artist: 'Kanye West',
    album: 'Late Registration',
    year: '2005',
    role: 'hiphop',
    roleLabel: '黄金采样 · 灵魂切片',
    eraTag: '2005 芝加哥 × 纽约',
    bpm: 106,
    producer: 'Just Blaze',
    color: '#1C4ED8',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/45/03/92/450392a8-9829-b7fd-8a6b-b8b8831d3790/mzaf_14545688503375738268.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/0e/90/3c/0e903c43-9d81-f91b-90f1-727a58f7fb2c/00602498824030.rgb.jpg/100x100bb.jpg',
    cueTime: '开场铜管重新切片后变成每拍一次的重拳推进',
    listeningNote:
      '制作人 Just Blaze 没照搬原曲疾跑节奏，而是放慢速度、重新排列铜管短句，把七十年代灵魂乐改造成千禧年体育场级的胜利颂歌。',
    pairId: 'pair-brass',
    bilibiliQuery: 'Kanye West Touch the Sky Lupe Fiasco',
    youtubeQuery: 'Kanye West Touch the Sky official',
  },
  'j-dilla-dont-cry': {
    id: 'j-dilla-dont-cry',
    title: "Don't Cry",
    chineseTitle: '别哭',
    artist: 'J Dilla',
    album: 'Donuts',
    year: '2006',
    role: 'beatmaker',
    roleLabel: '律动革命 · 无量化',
    eraTag: '2006 底特律 × 洛杉矶',
    bpm: 84,
    producer: 'J Dilla',
    color: '#FF5D5D',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d6/6e/8f/d66e8fb9-a2db-6a46-11dc-65feebcafabb/mzaf_13391691656049244074.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/63/d3/c5/63d3c537-ac30-86e7-8e69-8a03a5346209/792.jpg/100x100bb.jpg',
    cueTime: '留意灵魂乐人声如何被切成会“呼吸”的碎句',
    listeningNote:
      'J Dilla 在病床上用便携唱机和采样器完成《Donuts》。他关掉机器自动对齐，把 The Escorts 的老灵魂人声切碎再重组，让冰冷的鼓机长出了醉酒般的真人脉搏。',
    bilibiliQuery: "J Dilla Don't Cry Donuts",
    youtubeQuery: "J Dilla Don't Cry Donuts",
  },
  'kendrick-alright': {
    id: 'kendrick-alright',
    title: 'Alright',
    chineseTitle: '一切都会好起来',
    artist: 'Kendrick Lamar',
    album: 'To Pimp a Butterfly',
    year: '2015',
    role: 'beatmaker',
    roleLabel: '当代演进 · 爵士放克',
    eraTag: '2015 加州康普顿',
    bpm: 110,
    producer: 'Pharrell Williams & Sounwave',
    color: '#111111',
    textColor: '#FFD43B',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3b/27/4e/3b274eab-c2de-84c5-a68d-4f78f3269bac/mzaf_16117050990489545534.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b5/a6/91/b5a69171-5232-3d5b-9c15-8963802f83dd/15UMGIM15814.rgb.jpg/100x100bb.jpg',
    cueTime: '萨克斯即兴撕裂声与弹跳低音的现代合体',
    listeningNote:
      '当采样版权成本水涨船高，Kendrick 干脆请来 Terrace Martin、Thundercat 等当代爵士乐手现场演奏，再像切老黑胶一样把实录素材重新剪辑成当代街头圣歌。',
    bilibiliQuery: 'Kendrick Lamar Alright To Pimp a Butterfly',
    youtubeQuery: 'Kendrick Lamar Alright official',
  },
};

export const HIPHOP_TRACK_ORDER: string[] = [
  'james-brown-funky-drummer',
  'public-enemy-fight-the-power',
  'ahmad-jamal-i-love-music',
  'nas-the-world-is-yours',
  'charmels-as-long-as-ive-got-you',
  'wu-tang-cream',
  'ronnie-foster-mystic-brew',
  'atcq-electric-relaxation',
  'curtis-mayfield-move-on-up',
  'kanye-touch-the-sky',
  'j-dilla-dont-cry',
  'kendrick-alright',
];

export const SAMPLE_PAIRS: SamplePair[] = [
  {
    id: 'pair-funk',
    code: 'PAIR 01',
    label: '八小节鼓手独奏 → 街头抗议号角',
    yearSpan: '1970 → 1989',
    technique: 'Breakbeat 提速循环 + 多层噪声拼贴',
    sourceId: 'james-brown-funky-drummer',
    hiphopId: 'public-enemy-fight-the-power',
    producer: 'The Bomb Squad',
    bpmShift: '101 → 106 BPM',
    story:
      'James Brown 在录音室里随口喊了一句让鼓手单独打几拍，没想到 Clyde Stubblefield 这八小节成了嘻哈音乐的通用发动机。Public Enemy 把它加快五拍，再叠上警笛般的铜管碎音，整首歌立刻有了游行队列的压迫感。',
    listeningTip: '先听原曲轻巧弹跳的军鼓鬼音，再切到 Public Enemy，感受鼓点被压紧提速后的冲击力。',
    accentColor: '#FF5D5D',
  },
  {
    id: 'pair-jazz',
    code: 'PAIR 02',
    label: '芝加哥爵士钢琴 → 皇后区午夜史诗',
    yearSpan: '1970 → 1994',
    technique: '两小节钢琴截取 + 滤波重塑',
    sourceId: 'ahmad-jamal-i-love-music',
    hiphopId: 'nas-the-world-is-yours',
    producer: 'Pete Rock',
    bpmShift: '88 → 88 BPM',
    story:
      'Ahmad Jamal 原本在长达七分钟的爵士即兴里缓缓铺陈，Pete Rock 却像拿手术刀一样，只裁下最澄澈的两小节钢琴下行，配上深沉的 SP-1200 底鼓，替二十岁的 Nas 搭出一座夜色里的水泥舞台。',
    listeningTip: '对照两首歌里同一串清脆的钢琴下行音符，原曲在宽阔酒馆里漂浮，新曲则被钉进了稳健的 Boom-Bap 骨架。',
    accentColor: '#1C4ED8',
  },
  {
    id: 'pair-soul',
    code: 'PAIR 03',
    label: '孟菲斯甜蜜情歌 → 纽约冷峻街景',
    yearSpan: '1967 → 1993',
    technique: '12-bit 降采样粗糙化 + 单循环催眠',
    sourceId: 'charmels-as-long-as-ive-got-you',
    hiphopId: 'wu-tang-cream',
    producer: 'RZA',
    bpmShift: '90 → 90 BPM',
    story:
      '同一段旋律，换个语境就能改写情绪温度。The Charmels 唱着温柔爱意，RZA 却把前奏拉进廉价采样机里降比特率、加厚黑胶尘土声，让原本明亮的钢琴和弦散发出寒夜路灯般的孤寂。',
    listeningTip: '重点听开场 4 秒的下行和弦：在 Stax 唱片里它是恋人的呢喃，在 Wu-Tang 地下室里它成了生存法则的注脚。',
    accentColor: '#FFD43B',
  },
  {
    id: 'pair-tribe',
    code: 'PAIR 04',
    label: 'Blue Note 电风琴 → 丝滑爵士说唱',
    yearSpan: '1972 → 1993',
    technique: '低通滤波消刺 + 切分重排',
    sourceId: 'ronnie-foster-mystic-brew',
    hiphopId: 'atcq-electric-relaxation',
    producer: 'Q-Tip',
    bpmShift: '91 → 91 BPM',
    story:
      'Q-Tip 最拿手的是给老唱片“修边”。他把 Ronnie Foster 原曲里略显张扬的高频拧暗，只保留暖融融的电风琴和弦与贝斯弹性，像在深夜台灯下铺开一块旧绒毯，托住两位说唱手轻松的对话。',
    listeningTip: '注意电风琴的音色明暗变化：原曲清亮开放，A Tribe Called Quest 版本更圆润贴耳，留出中高频给说唱咬字。',
    accentColor: '#FF5D5D',
  },
  {
    id: 'pair-brass',
    code: 'PAIR 05',
    label: '七十年代灵魂铜管 → 千禧年凯旋战歌',
    yearSpan: '1970 → 2005',
    technique: '降速切片重组 + 现代重鼓叠层',
    sourceId: 'curtis-mayfield-move-on-up',
    hiphopId: 'kanye-touch-the-sky',
    producer: 'Just Blaze',
    bpmShift: '138 → 106 BPM',
    story:
      '大多数人采样是把慢歌加快，Just Blaze 偏偏反着来。他把 Curtis Mayfield 狂奔的 138 BPM 铜管拆成独立乐句，放慢并重新码在 106 BPM 的硬朗鼓点上，每一记小号都像拳击手出场时的聚光灯。',
    listeningTip: '听听原曲疾驰的康加鼓和铜管，再点开 Touch the Sky，感受“拆句重组”如何把奔跑变成大步昂首。',
    accentColor: '#1C4ED8',
  },
];

export const DETECTIVE_ROUNDS: DetectiveRound[] = [
  {
    id: 'round-1',
    clueNumber: 'CASE 01',
    sourceId: 'charmels-as-long-as-ive-got-you',
    clueHint: '盯紧前 4 秒那串带着微苦下行感的钢琴与吉他齐奏。',
    options: [
      { trackId: 'wu-tang-cream', label: 'Wu-Tang Clan — C.R.E.A.M.', sub: '1993 · RZA 制作' },
      { trackId: 'kanye-touch-the-sky', label: 'Kanye West — Touch the Sky', sub: '2005 · Just Blaze 制作' },
      { trackId: 'public-enemy-fight-the-power', label: 'Public Enemy — Fight the Power', sub: '1989 · Bomb Squad 制作' },
    ],
    answerId: 'wu-tang-cream',
    revealHeadline: '破案成功！RZA 把 1967 年 Stax 情歌改造成了纽约街头圣经',
    craftStory:
      'RZA 在斯塔滕岛地下室里把这段四秒前奏塞进 Ensoniq ASR-10，轻微降速并保留粗糙的磁带颗粒，让甜蜜灵魂乐瞬间变出冷硬的街头质感。',
  },
  {
    id: 'round-2',
    clueNumber: 'CASE 02',
    sourceId: 'ahmad-jamal-i-love-music',
    clueHint: '听清脆又带留白的爵士钢琴下行琶音，它在哪张东岸神专里反复回响？',
    options: [
      { trackId: 'atcq-electric-relaxation', label: 'A Tribe Called Quest — Electric Relaxation', sub: '1993 · Q-Tip 制作' },
      { trackId: 'nas-the-world-is-yours', label: 'Nas — The World Is Yours', sub: '1994 · Pete Rock 制作' },
      { trackId: 'j-dilla-dont-cry', label: "J Dilla — Don't Cry", sub: '2006 · J Dilla 制作' },
    ],
    answerId: 'nas-the-world-is-yours',
    revealHeadline: '破案成功！Pete Rock 从《The Awakening》里挖出了《Illmatic》的灵魂',
    craftStory:
      'Pete Rock 靠这组清冽的钢琴循环，为 Nas 营造出既冷静又辽阔的都市夜色。直到今天，Ahmad Jamal 这张 1970 年专辑依然是所有说唱制作人的必藏黑胶。',
  },
  {
    id: 'round-3',
    clueNumber: 'CASE 03',
    sourceId: 'curtis-mayfield-move-on-up',
    clueHint: '这阵灿烂得像游行庆典的铜管号角，被谁放慢重组进了千禧年经典？',
    options: [
      { trackId: 'kanye-touch-the-sky', label: 'Kanye West — Touch the Sky', sub: '2005 · Just Blaze 制作' },
      { trackId: 'nas-the-world-is-yours', label: 'Nas — The World Is Yours', sub: '1994 · Pete Rock 制作' },
      { trackId: 'wu-tang-cream', label: 'Wu-Tang Clan — C.R.E.A.M.', sub: '1993 · RZA 制作' },
    ],
    answerId: 'kanye-touch-the-sky',
    revealHeadline: '破案成功！Just Blaze 把 138 BPM 铜管改成了 106 BPM 的重拳凯歌',
    craftStory:
      '把原曲最激昂的铜管拆成几块独立切片重新排列，既保留了 Curtis Mayfield 的昂扬灵魂，又腾出了足够空间让 Kanye 与 Lupe Fiasco 放声说唱。',
  },
  {
    id: 'round-4',
    clueNumber: 'CASE 04',
    sourceId: 'ronnie-foster-mystic-brew',
    clueHint: '暖洋洋的电风琴摇曳节拍，是哪首 1993 年爵士说唱金曲的秘密底座？',
    options: [
      { trackId: 'public-enemy-fight-the-power', label: 'Public Enemy — Fight the Power', sub: '1989 · Bomb Squad 制作' },
      { trackId: 'atcq-electric-relaxation', label: 'A Tribe Called Quest — Electric Relaxation', sub: '1993 · Q-Tip 制作' },
      { trackId: 'kendrick-alright', label: 'Kendrick Lamar — Alright', sub: '2015 · Pharrell 制作' },
    ],
    answerId: 'atcq-electric-relaxation',
    revealHeadline: '破案成功！Q-Tip 用低通滤波把 Blue Note 电风琴磨成了天鹅绒',
    craftStory:
      '去掉刺耳高频、保留低音弹跳，Q-Tip 证明了好的采样不一定大声喧哗，把老唱片修剪得恰到好处，反而最让人忍不住跟着点头。',
  },
  {
    id: 'round-5',
    clueNumber: 'CASE 05',
    sourceId: 'james-brown-funky-drummer',
    clueHint: '音乐史上被采样最多次的军鼓鬼音，曾撑起哪首 1989 年的街头抗议金曲？',
    options: [
      { trackId: 'wu-tang-cream', label: 'Wu-Tang Clan — C.R.E.A.M.', sub: '1993 · RZA 制作' },
      { trackId: 'public-enemy-fight-the-power', label: 'Public Enemy — Fight the Power', sub: '1989 · Bomb Squad 制作' },
      { trackId: 'nas-the-world-is-yours', label: 'Nas — The World Is Yours', sub: '1994 · Pete Rock 制作' },
    ],
    answerId: 'public-enemy-fight-the-power',
    revealHeadline: '破案成功！Clyde Stubblefield 的八小节鼓点点燃了整场街头呐喊',
    craftStory:
      'Bomb Squad 像拼贴达达主义海报一样往鼓组上叠加了十几层碎片，而 Funky Drummer 精准的切分律动，像一根铁轴牢牢撑住了整座声墙。',
  },
];

export const CRATE_CARDS: CrateVinylCard[] = [
  {
    id: 'crate-1',
    code: 'BIN A-01',
    title: 'In the Jungle Groove',
    artist: 'James Brown',
    year: '1970 / 1986',
    diggingSpot: '布朗克斯公园派对 · 双唱机区',
    shopNote: '所有 DJ 淘碟清单的第一行：把两个同款唱片的 Break 首尾相接，嘻哈派对就此诞生。',
    stampColor: '#FFD43B',
    stampText: '#111111',
  },
  {
    id: 'crate-2',
    code: 'BIN B-07',
    title: 'The Awakening',
    artist: 'Ahmad Jamal Trio',
    year: '1970',
    diggingSpot: '纽约二手爵士箱 · 5 美元特价区',
    shopNote: '一张专辑养活了 Nas、Common 与 Pete Rock，翻到它时手指总会沾满幸福的灰尘。',
    stampColor: '#1C4ED8',
    stampText: '#FFFFFF',
  },
  {
    id: 'crate-3',
    code: 'BIN C-14',
    title: 'Midnight Marauders',
    artist: 'A Tribe Called Quest',
    year: '1993',
    diggingSpot: '皇后区地下唱片店 · 试听台',
    shopNote: '把 Blue Note 爵士老盘与街头说唱缝得毫无接痕，证明温和与锋利可以并存。',
    stampColor: '#FF5D5D',
    stampText: '#FFFFFF',
  },
  {
    id: 'crate-4',
    code: 'BIN D-36',
    title: 'Enter the Wu-Tang (36 Chambers)',
    artist: 'Wu-Tang Clan',
    year: '1993',
    diggingSpot: '斯塔滕岛地下室 · 磁带复制架',
    shopNote: '邵氏功夫片对白撞上 Stax 灵魂乐切片，用最粗糙的 12-bit 采样机造出最硬的江湖。',
    stampColor: '#111111',
    stampText: '#FFD43B',
  },
  {
    id: 'crate-5',
    code: 'BIN E-31',
    title: 'Donuts',
    artist: 'J Dilla',
    year: '2006',
    diggingSpot: '底特律 × 洛杉矶 · MPC-3000 工位',
    shopNote: '三十一首像遗书一样炽热的纯伴奏切片，彻底解放了后世所有节拍制作人的时间网格。',
    stampColor: '#FF5D5D',
    stampText: '#FFFFFF',
  },
  {
    id: 'crate-6',
    code: 'BIN F-15',
    title: 'To Pimp a Butterfly',
    artist: 'Kendrick Lamar',
    year: '2015',
    diggingSpot: '康普顿 × 现代录音棚 · 爵士乐手区',
    shopNote: '把半个世纪的灵魂、放克、自由爵士重新拧成一股绳，让采样美学在现场演奏里重生。',
    stampColor: '#1C4ED8',
    stampText: '#FFFFFF',
  },
];
