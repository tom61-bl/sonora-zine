export type GameMoodCategory = 'camp' | 'story' | 'boss' | 'indie';

export type AdaptiveStateId = 'camp' | 'stealth' | 'alert' | 'boss';

export interface GameOstTrack {
  id: string;
  title: string;
  chineseTitle: string;
  game: string;
  composer: string;
  album: string;
  year: string;
  category: GameMoodCategory;
  categoryLabel: string;
  cueTime: string;
  listeningNote: string;
  color: string;
  textColor: string;
  previewUrl: string;
  artworkUrl: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

export interface AdaptiveGameState {
  id: AdaptiveStateId;
  code: string;
  label: string;
  english: string;
  defaultIntensity: number;
  range: [number, number];
  accent: string;
  textColor: string;
  sceneDesc: string;
  engineRule: string;
  exitCueBar: number;
  trackId: string;
}

export interface GameAudioEra {
  id: string;
  eraTag: string;
  years: string;
  title: string;
  hardware: string;
  accent: string;
  textColor: string;
  summary: string;
  breakthrough: string;
  trackId: string;
}

export type GameplaySlotId = 'camp-rest' | 'explore-puzzle' | 'tragic-story' | 'boss-phase2';

export interface GameplaySlotOption {
  id: GameplaySlotId;
  label: string;
  tag: string;
  accent: string;
  textColor: string;
}

export interface BossOrCampChallenge {
  id: string;
  tapeCode: string;
  trackId: string;
  correctSlot: GameplaySlotId;
  audioClue: string;
  explanation: string;
}

export interface CartridgeArchiveCard {
  id: string;
  code: string;
  game: string;
  platform: string;
  composer: string;
  highlight: string;
  accent: string;
  textColor: string;
  trackId: string;
}

export const GAME_OST_TRACKS: Record<string, GameOstTrack> = {
  'hollow-dirtmouth': {
    id: 'hollow-dirtmouth',
    title: 'Dirtmouth',
    chineseTitle: '德特茅斯',
    game: '空洞骑士 Hollow Knight',
    composer: 'Christopher Larkin',
    album: 'Hollow Knight (Original Soundtrack)',
    year: '2017',
    category: 'camp',
    categoryLabel: '营地与探索',
    cueTime: '0:00 孤单钢琴点亮长椅',
    listeningNote:
      '稀疏的立式钢琴伴着微弱风声落下来，像推开一座早已废弃的地下小镇木门。每次从深渊爬回长椅存档，这几颗音符都会把紧绷的呼吸慢慢放平。',
    color: '#9EF01A',
    textColor: '#0E1117',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ff/42/8d/ff428d0f-78e2-0dd8-3e59-e512042dc064/mzaf_784502561841731457.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d0/02/e3/d002e325-299d-f87f-a737-7d7ad3c628ae/840095520225.jpg/100x100bb.jpg',
    bilibiliQuery: 'Hollow Knight Dirtmouth OST 原声',
    youtubeQuery: 'Christopher Larkin Dirtmouth Hollow Knight OST',
  },
  'celeste-resurrections': {
    id: 'celeste-resurrections',
    title: 'Resurrections',
    chineseTitle: '复生之梦',
    game: '蔚蓝 Celeste',
    composer: 'Lena Raine',
    album: 'Celeste (Original Soundtrack)',
    year: '2018',
    category: 'indie',
    categoryLabel: '独立神作',
    cueTime: '0:08 合成器脉冲逐层叠入',
    listeningNote:
      '从静谧的梦境钢琴出发，随着玩家在古代遗迹里越跑越快，芯片琶音与电子鼓点一层一层压上来。你几乎能靠耳朵听出自己离追击幻影还剩几步。',
    color: '#FF2E88',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/30/94/92/3094922d-6da1-6ba2-ab64-65fd03018268/mzaf_4811288415296610536.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/87/af/6a/87af6a5a-af86-974e-67d6-14d57550a0ee/840093227690.png/100x100bb.jpg',
    bilibiliQuery: 'Celeste Resurrections Lena Raine OST',
    youtubeQuery: 'Lena Raine Resurrections Celeste Original Soundtrack',
  },
  'hades-tartarus': {
    id: 'hades-tartarus',
    title: 'Out of Tartarus',
    chineseTitle: '冲出塔耳塔洛斯',
    game: '哈迪斯 Hades',
    composer: 'Darren Korb',
    album: 'Hades: Original Soundtrack',
    year: '2018',
    category: 'boss',
    categoryLabel: '战斗与 Boss',
    cueTime: '0:04 地中海拨弦撞上重型电吉他',
    listeningNote:
      '清空房间时只剩低沉的布祖基琴轻轻拨动，下一秒敌人刷出，失真吉他与硬摇滚鼓组立刻切入主轨道。每一场肉鸽遭遇战都在鼓点里提速。',
    color: '#FF2E88',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2c/a8/e9/2ca8e903-4b55-4f1f-25b5-ad5250b563cf/mzaf_5181291869704840477.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/d4/b1/34d4b1cd-8c65-0006-368b-4ee5b7bd28e1/859741990176_cover.jpg/100x100bb.jpg',
    bilibiliQuery: 'Hades Out of Tartarus Darren Korb OST',
    youtubeQuery: 'Darren Korb Out of Tartarus Hades Original Soundtrack',
  },
  'gow-main': {
    id: 'gow-main',
    title: 'God of War',
    chineseTitle: '战神主题',
    game: '战神 God of War',
    composer: 'Bear McCreary',
    album: 'God of War (PlayStation Soundtrack)',
    year: '2018',
    category: 'boss',
    categoryLabel: '战斗与 Boss',
    cueTime: '0:05 冰岛语低音合唱压境',
    listeningNote:
      '三个沉重下行的低音铜管音符就是奎托斯的背影。厚重的北欧男声合唱与牛皮战鼓叠在一起，哪怕还没挥出利维坦之斧，空气已经先结了霜。',
    color: '#0B3C78',
    textColor: '#9EF01A',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/68/e9/5d/68e95d05-9864-dbcf-d0ad-65f098d8627b/mzaf_4765404026437475808.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/7e/8d/aa/7e8daaab-32e9-b6da-2d14-12a26c6270fa/886446960623.jpg/100x100bb.jpg',
    bilibiliQuery: 'God of War Bear McCreary 战神主题 OST',
    youtubeQuery: 'Bear McCreary God of War PlayStation Soundtrack',
  },
  'nier-city': {
    id: 'nier-city',
    title: 'City Ruins - Rays of Light',
    chineseTitle: '废墟都市·光芒',
    game: '尼尔：机械纪元 NieR: Automata',
    composer: 'Keiichi Okabe',
    album: 'NieR:Automata Original Soundtrack',
    year: '2017',
    category: 'camp',
    categoryLabel: '营地与探索',
    cueTime: '0:02 造语女声浮在荒废高楼间',
    listeningNote:
      '冈部启一为同一座废墟都市录了静谧、中速、动态战斗与 8-bit 侵入四条完全对齐的音轨。你在残垣断壁间奔跑时，人声与打击乐会像水流一样自然淡入。',
    color: '#0B3C78',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/1c/9e/db1c9e05-3e2a-be17-d8e7-e96bc20d8aa9/mzaf_11386934776583667451.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ce/a1/e7/cea1e7fd-578f-a4d7-7aa7-e5caf90337f7/SQEX-170329_NeiRAm.jpg/100x100bb.jpg',
    bilibiliQuery: 'NieR Automata City Ruins Rays of Light OST',
    youtubeQuery: 'Keiichi Okabe City Ruins Rays of Light NieR Automata OST',
  },
  'journey-nascence': {
    id: 'journey-nascence',
    title: 'Nascence',
    chineseTitle: '初生',
    game: '风之旅人 Journey',
    composer: 'Austin Wintory',
    album: 'Journey (Original Video Game Soundtrack)',
    year: '2012',
    category: 'story',
    categoryLabel: '叙事与抒情',
    cueTime: '0:00 大提琴独奏牵起金色沙丘',
    listeningNote:
      '史上第一张获得格莱美提名的游戏原声。独奏大提琴代表孤独的红袍旅人，每当你在沙漠里偶遇另一位陌生玩家，竖琴与弦乐就会悄悄多出一份回响。',
    color: '#9EF01A',
    textColor: '#0E1117',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f5/87/ce/f587cebf-1fc8-536d-5f02-b731a00f286b/mzaf_4636556453145290271.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/7d/ad/f5/7dadf5df-5d35-bf8e-6de4-687ba900e860/859716768304.jpg/100x100bb.jpg',
    bilibiliQuery: 'Journey Nascence Austin Wintory 风之旅人 OST',
    youtubeQuery: 'Austin Wintory Nascence Journey Original Soundtrack',
  },
  'tlou-main': {
    id: 'tlou-main',
    title: 'The Last of Us',
    chineseTitle: '最后生还者主题',
    game: '最后生还者 The Last of Us',
    composer: 'Gustavo Santaolalla',
    album: 'The Last of Us (Video Game Soundtrack)',
    year: '2013',
    category: 'story',
    categoryLabel: '叙事与抒情',
    cueTime: '0:00 南美朗戈琴拨出末世尘土',
    listeningNote:
      '舍弃了传统末日大作惯用的宏大交响，只用一把干燥微哑的十弦朗戈琴反复低语。指腹擦过琴弦的细微杂音，把废墟里的疲惫与牵挂演得比台词更重。',
    color: '#0E1117',
    textColor: '#9EF01A',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/18/bb/7a/18bb7a0a-10bd-13d7-8d71-78a1c407a5f5/mzaf_7015665378801919271.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/95/7a/8b/957a8b8b-77a2-fa17-7d34-0d4ffef0151f/886443853973.jpg/100x100bb.jpg',
    bilibiliQuery: 'The Last of Us Gustavo Santaolalla 主题曲 OST',
    youtubeQuery: 'Gustavo Santaolalla The Last of Us Main Theme',
  },
  'ff-zanarkand': {
    id: 'ff-zanarkand',
    title: 'Zanarkand (Final Fantasy X)',
    chineseTitle: '致扎纳尔坎德',
    game: '最终幻想 X Final Fantasy X',
    composer: 'Nobuo Uematsu',
    album: 'Distant Worlds II: More Music from Final Fantasy',
    year: '2010',
    category: 'camp',
    categoryLabel: '营地与探索',
    cueTime: '0:00 篝火前的清冷钢琴三连音',
    listeningNote:
      '游戏开篇众人沉默围坐在将熄的篝火旁，植松伸夫用一段极简钢琴动机定住整趟旅途的底色。听见前六个音，老玩家就知道离别早已写进开头。',
    color: '#0B3C78',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6b/ec/55/6bec5550-840e-7122-bfd5-12706b2a84fe/mzaf_505083549643041130.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/6b/5c/c9/6b5cc909-404a-ef28-72f0-1603f705924a/892360002134_cover.jpg/100x100bb.jpg',
    bilibiliQuery: 'To Zanarkand 植松伸夫 最终幻想10 OST',
    youtubeQuery: 'Nobuo Uematsu Zanarkand Distant Worlds Final Fantasy X',
  },
  'ff-onewinged': {
    id: 'ff-onewinged',
    title: 'One-Winged Angel (Final Fantasy VII)',
    chineseTitle: '片翼天使',
    game: '最终幻想 VII Final Fantasy VII',
    composer: 'Nobuo Uematsu',
    album: 'Distant Worlds: Music from Final Fantasy',
    year: '2007',
    category: 'boss',
    categoryLabel: '战斗与 Boss',
    cueTime: '0:06 尖锐弦乐劈开拉丁合唱',
    listeningNote:
      '借鉴《春之祭》的不协和强音和《布兰诗歌》的拉丁语合唱，当萨菲罗斯的名字被整支合唱团齐声喊出，游戏配乐正式站上了交响乐团的领奖台。',
    color: '#FF2E88',
    textColor: '#FFFFFF',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c9/c9/b9/c9c9b98e-4371-d9b1-902f-5a5e8f68a00f/mzaf_272612916208524.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e3/ba/53/e3ba5358-f583-b4a1-261e-f817ef1e1674/892360002127_cover.jpg/100x100bb.jpg',
    bilibiliQuery: 'One Winged Angel 片翼天使 Distant Worlds',
    youtubeQuery: 'Nobuo Uematsu One-Winged Angel Distant Worlds',
  },
  'ori-nibel': {
    id: 'ori-nibel',
    title: 'Light of Nibel (feat. Aeralie Brighton)',
    chineseTitle: '尼布尔之光',
    game: '奥日与黑暗森林 Ori and the Blind Forest',
    composer: 'Gareth Coker',
    album: 'Ori and the Blind Forest (Original Soundtrack)',
    year: '2015',
    category: 'story',
    categoryLabel: '叙事与抒情',
    cueTime: '0:03 清澈女声托起森林管弦',
    listeningNote:
      '加雷斯·科克把一个三音短动机藏进全作几十首配乐里，到了尾声借女声哼唱与纳什维尔弦乐团一起托举出来，完成一场童话般的听觉闭环。',
    color: '#9EF01A',
    textColor: '#0E1117',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/95/c5/36/95c5368a-75fc-8e63-cdd3-cf44aff24c6a/mzaf_14737062123217860016.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b4/22/5d/b4225d9a-14aa-8695-8878-467a31a20bc0/889326158394_Cover.jpg/100x100bb.jpg',
    bilibiliQuery: 'Ori Light of Nibel Gareth Coker 奥日 OST',
    youtubeQuery: 'Gareth Coker Light of Nibel Ori and the Blind Forest',
  },
  'undertale-megalovania': {
    id: 'undertale-megalovania',
    title: 'Megalovania',
    chineseTitle: '狂妄之人',
    game: '传说之下 Undertale',
    composer: 'Toby Fox',
    album: 'Undertale Soundtrack',
    year: '2015',
    category: 'indie',
    categoryLabel: '独立神作',
    cueTime: '0:00 四个方波音符瞬间拉满警戒',
    listeningNote:
      '只靠前四个复古合成音符就能让全球玩家条件反射般坐直身子。托比·福克斯用不到一首歌的成本证明，只要旋律骨架足够锋利，芯片音色照样能掀起海啸。',
    color: '#0E1117',
    textColor: '#9EF01A',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ff/9d/27/ff9d270c-81b2-df99-80f5-5b87048ae88f/mzaf_16037815512034579723.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/68/72/02/6872023b-49d0-1a44-e824-c898bb62c7a3/841787181533.png/100x100bb.jpg',
    bilibiliQuery: 'Undertale Megalovania Toby Fox 原声',
    youtubeQuery: 'Toby Fox Megalovania Undertale Soundtrack',
  },
  'zelda-suite': {
    id: 'zelda-suite',
    title: 'Legend of Zelda: Suite',
    chineseTitle: '塞尔达传说交响组曲',
    game: '塞尔达传说 The Legend of Zelda',
    composer: 'London Philharmonic Orchestra & Andrew Skeet',
    album: 'The Greatest Video Game Music',
    year: '2011',
    category: 'camp',
    categoryLabel: '营地与探索',
    cueTime: '0:04 铜管齐鸣展开海拉鲁大陆',
    listeningNote:
      '1986 年近藤浩治在红白机仅有三条发声通道的芯片里写下这段冒险号角，二十五年后由伦敦爱乐乐团完整搬进音乐厅，听得出旋律本身跨越硬件的韧性。',
    color: '#0B3C78',
    textColor: '#9EF01A',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/31/75/04/317504d6-6895-73b4-3d9f-70214371e548/mzaf_6872660134955185836.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music/82/35/e6/mzi.ohxflbbf.jpg/100x100bb.jpg',
    bilibiliQuery: 'Legend of Zelda Suite London Philharmonic 塞尔达交响',
    youtubeQuery: 'London Philharmonic Orchestra Legend of Zelda Suite',
  },
};

export const GAME_TRACK_ORDER: string[] = [
  'hollow-dirtmouth',
  'celeste-resurrections',
  'hades-tartarus',
  'gow-main',
  'nier-city',
  'journey-nascence',
  'tlou-main',
  'ff-zanarkand',
  'ff-onewinged',
  'ori-nibel',
  'undertale-megalovania',
  'zelda-suite',
];

export const ADAPTIVE_GAME_STATES: AdaptiveGameState[] = [
  {
    id: 'camp',
    code: 'STATE 01',
    label: '安全营地',
    english: 'SAFE CAMP',
    defaultIntensity: 14,
    range: [0, 29],
    accent: '#9EF01A',
    textColor: '#0E1117',
    sceneDesc: '坐在长椅或篝火边整理背包，镜头拉远，四周只剩环境风声与稀疏琴键。',
    engineRule: '仅保留环境钢琴干轨，其余三层完全静音，等待玩家踏出安全区触发淡入。',
    exitCueBar: 4,
    trackId: 'hollow-dirtmouth',
  },
  {
    id: 'stealth',
    code: 'STATE 02',
    label: '迷雾潜行',
    english: 'MIST STEALTH',
    defaultIntensity: 44,
    range: [30, 59],
    accent: '#0B3C78',
    textColor: '#9EF01A',
    sceneDesc: '前方走廊出现巡逻守卫，玩家蹲伏贴墙，视角视野收窄，心跳开始加速。',
    engineRule: '低音脉动轨随距离自动推高音量，钢琴退居背景，保持随时切入战局的张力。',
    exitCueBar: 2,
    trackId: 'celeste-resurrections',
  },
  {
    id: 'alert',
    code: 'STATE 03',
    label: '敌群警报',
    english: 'COMBAT ALERT',
    defaultIntensity: 74,
    range: [60, 84],
    accent: '#FF2E88',
    textColor: '#FFFFFF',
    sceneDesc: '警报拉响，房间大门落锁，数名敌人从四面涌出，攻防节奏瞬间拉紧。',
    engineRule: '音频引擎卡在下一个小节线切入弦乐急奏与电吉他切分，无缝衔接战斗循环。',
    exitCueBar: 1,
    trackId: 'hades-tartarus',
  },
  {
    id: 'boss',
    code: 'STATE 04',
    label: 'Boss 决战',
    english: 'BOSS PHASE II',
    defaultIntensity: 96,
    range: [85, 100],
    accent: '#0E1117',
    textColor: '#9EF01A',
    sceneDesc: '首领血条见底进入二阶段变身，场地坍塌，所有配器与人声合唱全线压上。',
    engineRule: '水平重排立刻触发过渡桥段，铜管战鼓与合唱团满载拉满，钢琴让出全部频段。',
    exitCueBar: 1,
    trackId: 'gow-main',
  },
];

export const GAME_AUDIO_ERAS: GameAudioEra[] = [
  {
    id: 'era-8bit',
    eraTag: 'ERA 01 · 芯片极限',
    years: '1983–1989',
    title: '三条声道挤出整个冒险世界',
    hardware: 'FC / NES · 2 方波 + 1 三角波 + 噪声',
    accent: '#9EF01A',
    textColor: '#0E1117',
    summary:
      '早期家用机内存以 KB 计算，根本塞不下真实录音。作曲家只能写代码直接驱动芯片振荡，用极速琶音假装和弦，用白噪声模拟军鼓。',
    breakthrough: '硬件越窄，旋律钩子反而越硬。四十年过去，这些 8-bit 动机搬进交响音乐厅依然能全场起立。',
    trackId: 'zelda-suite',
  },
  {
    id: 'era-cd',
    eraTag: 'ERA 02 · 采样与光盘',
    years: '1990–2001',
    title: '当 CD 音轨带来真正的合唱团',
    hardware: 'SFC / PS1 / PS2 · 波表采样与光盘流媒体',
    accent: '#FF2E88',
    textColor: '#FFFFFF',
    summary:
      '光盘容量暴涨后，游戏终于能播放真实的乐器采样与人声。植松伸夫在《最终幻想 VII》终战里塞进拉丁语合唱，彻底改写了 Boss 战的听觉天花板。',
    breakthrough: '游戏配乐开始拥有堪比歌剧与电影的叙事体量，玩家第一次为一段过场音乐落下眼泪。',
    trackId: 'ff-onewinged',
  },
  {
    id: 'era-symphony',
    eraTag: 'ERA 03 · 实录交响与独立之声',
    years: '2002–2015',
    title: '从格莱美殿堂到一把南美小琴',
    hardware: 'PS3 / PC · 实录管弦乐团 + 独立音频美学',
    accent: '#0B3C78',
    textColor: '#9EF01A',
    summary:
      '3A 作品请来伦敦交响乐团进棚实录，独立游戏则反向做减法。奥斯汀·温特里凭《风之旅人》拿下格莱美提名，桑塔欧拉拉只凭一把朗戈琴就撑起末世废土。',
    breakthrough: '配乐不再盲目堆砌大编制，精准的独奏音色开始成为游戏的灵魂签名。',
    trackId: 'journey-nascence',
  },
  {
    id: 'era-adaptive',
    eraTag: 'ERA 04 · 动态音频中间件',
    years: '2016–NOW',
    title: '音乐学会读懂手柄上的每一次呼吸',
    hardware: 'Wwise / FMOD · 实时参数驱动 + 垂直分层',
    accent: '#0E1117',
    textColor: '#9EF01A',
    summary:
      '现代游戏把配乐拆成几十条独立分轨塞进 Wwise 或 FMOD 引擎。玩家的血量、移速、潜行视野甚至连击数，都在毫秒级实时指挥乐队怎么奏下一个小节。',
    breakthrough: '《尼尔：机械纪元》与《哈迪斯》证明，同一段配乐可以随着玩家操作生长出无数种只属于此刻的版本。',
    trackId: 'nier-city',
  },
];

export const GAMEPLAY_SLOTS: GameplaySlotOption[] = [
  {
    id: 'camp-rest',
    label: '营地喘息',
    tag: 'SAFE CAMP',
    accent: '#9EF01A',
    textColor: '#0E1117',
  },
  {
    id: 'explore-puzzle',
    label: '探索解谜',
    tag: 'EXPLORE',
    accent: '#0B3C78',
    textColor: '#9EF01A',
  },
  {
    id: 'tragic-story',
    label: '悲情叙事',
    tag: 'STORY CUTSCENE',
    accent: '#0E1117',
    textColor: '#FAF8F3',
  },
  {
    id: 'boss-phase2',
    label: 'Boss 二阶段',
    tag: 'FINAL BOSS',
    accent: '#FF2E88',
    textColor: '#FFFFFF',
  },
];

export const BOSS_OR_CAMP_CHALLENGES: BossOrCampChallenge[] = [
  {
    id: 'tape-a',
    tapeCode: 'TAPE A · #01',
    trackId: 'ff-zanarkand',
    correctSlot: 'camp-rest',
    audioClue: '留白极多的清冷钢琴三连音，没有任何打击乐催促脚步。',
    explanation:
      '这是《最终幻想 X》的《Zanarkand》。围坐篝火的静谧开场需要给玩家留出整理心情的呼吸感，属于典型的营地喘息槽位。',
  },
  {
    id: 'tape-b',
    tapeCode: 'TAPE B · #02',
    trackId: 'nier-city',
    correctSlot: 'explore-puzzle',
    audioClue: '轻盈流动的钢琴琶音配上悬浮人声，节奏平稳推进却不咄咄逼人。',
    explanation:
      '这是《尼尔：机械纪元》的《City Ruins - Rays of Light》。稳定的中速律动既陪伴漫长跑图，又方便引擎随时无缝切进战斗轨道。',
  },
  {
    id: 'tape-c',
    tapeCode: 'TAPE C · #03',
    trackId: 'tlou-main',
    correctSlot: 'tragic-story',
    audioClue: '沙哑干燥的十弦拨弦反复低吟，像压在胸口说不出口的遗憾。',
    explanation:
      '这是《最后生还者》主题曲。不靠音量压迫，只凭贴近耳膜的木质拨弦抓住人心，最适合承载高浓度的悲情叙事时刻。',
  },
  {
    id: 'tape-d',
    tapeCode: 'TAPE D · #04',
    trackId: 'ff-onewinged',
    correctSlot: 'boss-phase2',
    audioClue: '锋利急促的不协和弦乐撕开夜空，紧接着满编合唱团轰然压顶。',
    explanation:
      '这是《最终幻想 VII》的《One-Winged Angel》。极端的动态落差与拉丁语合唱，正是为毁天灭地的 Boss 二阶段量身定制。',
  },
];

export const CARTRIDGE_ARCHIVE_CARDS: CartridgeArchiveCard[] = [
  {
    id: 'cart-hollow',
    code: 'ROM-01',
    game: '空洞骑士 Hollow Knight',
    platform: 'INDIE · 2017',
    composer: 'Christopher Larkin',
    highlight: '长椅边最让人卸下防备的孤独钢琴',
    accent: '#9EF01A',
    textColor: '#0E1117',
    trackId: 'hollow-dirtmouth',
  },
  {
    id: 'cart-nier',
    code: 'ROM-02',
    game: '尼尔：机械纪元',
    platform: 'ACTION RPG · 2017',
    composer: 'Keiichi Okabe',
    highlight: '四态音轨无缝变形的动态音频教科书',
    accent: '#0B3C78',
    textColor: '#9EF01A',
    trackId: 'nier-city',
  },
  {
    id: 'cart-journey',
    code: 'ROM-03',
    game: '风之旅人 Journey',
    platform: 'ADVENTURE · 2012',
    composer: 'Austin Wintory',
    highlight: '首获格莱美提名的交互式大提琴交响',
    accent: '#FF2E88',
    textColor: '#FFFFFF',
    trackId: 'journey-nascence',
  },
  {
    id: 'cart-undertale',
    code: 'ROM-04',
    game: '传说之下 Undertale',
    platform: 'RPG · 2015',
    composer: 'Toby Fox',
    highlight: '四个芯片音符引爆全球二创的 Boss 神曲',
    accent: '#0E1117',
    textColor: '#9EF01A',
    trackId: 'undertale-megalovania',
  },
  {
    id: 'cart-ori',
    code: 'ROM-05',
    game: '奥日与黑暗森林',
    platform: 'PLATFORMER · 2015',
    composer: 'Gareth Coker',
    highlight: '三音动机贯穿全篇的森林人声史诗',
    accent: '#9EF01A',
    textColor: '#0E1117',
    trackId: 'ori-nibel',
  },
  {
    id: 'cart-gow',
    code: 'ROM-06',
    game: '战神 God of War',
    platform: 'ACTION · 2018',
    composer: 'Bear McCreary',
    highlight: '低音铜管与冰岛语合唱锻造的北欧铁幕',
    accent: '#0B3C78',
    textColor: '#FFFFFF',
    trackId: 'gow-main',
  },
];
