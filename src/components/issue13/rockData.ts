export type RockEraId = 'dawn' | 'classic' | 'punk' | 'altmetal' | 'modern';

export type RockArchetypeId =
  | 'power-chord'
  | 'odd-meter'
  | 'blues-bend'
  | 'quiet-loud';

export interface RockTrack {
  id: string;
  title: string;
  chineseTitle: string;
  artist: string;
  album: string;
  year: string;
  eraId: RockEraId;
  eraLabel: string;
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

export interface RockEra {
  id: RockEraId;
  years: string;
  name: string;
  enName: string;
  toneSignature: string;
  youthScene: string;
  story: string;
  accent: string;
  textColor: string;
  trackIds: string[];
}

export interface PedalPreset {
  id: 'clean' | 'overdrive' | 'distortion';
  label: string;
  enLabel: string;
  subtitle: string;
  gain: number;
  tone: number;
  reverb: number;
  trackId: string;
  accent: string;
  textColor: string;
  earNote: string;
}

export interface RiffGameRound {
  id: string;
  roundNumber: string;
  trackId: string;
  correctArchetype: RockArchetypeId;
  hint: string;
  explanation: string;
  stickerCode: string;
  stickerTitle: string;
  stickerColor: string;
  stickerTextColor: string;
}

export interface LivehouseTicket {
  id: string;
  venue: string;
  city: string;
  year: string;
  band: string;
  vibe: string;
  seatCode: string;
  color: string;
  textColor: string;
}

export const ROCK_TRACKS: Record<string, RockTrack> = {
  'chuck-berry-johnny': {
    id: 'chuck-berry-johnny',
    title: 'Johnny B. Goode',
    chineseTitle: '强尼要变好',
    artist: 'Chuck Berry',
    album: 'Berry Is On Top',
    year: '1958',
    eraId: 'dawn',
    eraLabel: '50s 摇滚破晓',
    gearTag: '空心电吉他清音',
    cueTime: '0:00 — 0:18 经典双音推弦前奏',
    listeningNote:
      '电吉他第一次从伴奏席冲到舞台最前方。清脆明亮的空心琴体带着微弱电子管边缘破音，一上来就把蓝调双音切成高速奔跑的切分节奏。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e5/e3/7d/e5e37d79-825b-5412-c7d3-17e0c0858e97/mzaf_2407643628638675650.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/74/86/9f/74869f4f-c52b-289b-31a7-9ac9fec31e2d/06UMGIM70785.rgb.jpg/100x100bb.jpg',
    color: '#F59F00',
    textColor: '#18181B',
    bilibiliQuery: 'Chuck Berry Johnny B Goode 原版',
    youtubeQuery: 'Chuck Berry Johnny B Goode original 1958',
  },
  'velvet-sunday-morning': {
    id: 'velvet-sunday-morning',
    title: 'Sunday Morning',
    chineseTitle: '星期天早晨',
    artist: 'The Velvet Underground & Nico',
    album: 'The Velvet Underground & Nico',
    year: '1967',
    eraId: 'dawn',
    eraLabel: '60s 地下艺术',
    gearTag: '钢片琴 × 清音延迟',
    cueTime: '0:00 — 0:30 恍惚的晨光脉冲',
    listeningNote:
      '当西海岸正忙着歌唱鲜花与阳光，纽约地下室里的丝绒地下用极简和弦、钢片琴与冷冽人声，替日后所有独立摇滚和低保真美学种下了第一颗种子。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4f/4f/d7/4f4fd781-75fa-d0f7-b6b6-54f4eb525f03/mzaf_1100325313778209968.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/92/93/39/9293397f-a707-237e-ec7e-0ca613a67e3c/06UMGIM04143.rgb.jpg/100x100bb.jpg',
    color: '#18181B',
    textColor: '#F59F00',
    bilibiliQuery: 'The Velvet Underground Sunday Morning',
    youtubeQuery: 'The Velvet Underground Sunday Morning',
  },
  'jimi-hendrix-purple-haze': {
    id: 'jimi-hendrix-purple-haze',
    title: 'Purple Haze',
    chineseTitle: '紫雾',
    artist: 'The Jimi Hendrix Experience',
    album: 'Are You Experienced',
    year: '1967',
    eraId: 'dawn',
    eraLabel: '60s 迷幻电声',
    gearTag: '法兹失真 × 蓝调推弦',
    cueTime: '0:00 — 0:25 魔鬼三全音与法兹轰鸣',
    listeningNote:
      '开场两声撕裂空气的增四度把电吉他彻底变成了科幻乐器。左手大幅度布鲁斯推弦配合过载电子管箱体，把噪声和啸叫驯化成极具野性的旋律。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9f/99/84/9f9984a6-e21f-c2da-cf74-e66fb824573f/mzaf_12825826496232280545.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/00/67/45/006745f5-95d5-5a06-35ed-d515e9cfd7d8/dj.tbwlxwoh.jpg/100x100bb.jpg',
    color: '#C92A2A',
    textColor: '#F7F4EC',
    bilibiliQuery: 'Jimi Hendrix Purple Haze 原版',
    youtubeQuery: 'Jimi Hendrix Purple Haze Are You Experienced',
  },
  'led-zeppelin-whole-lotta-love': {
    id: 'led-zeppelin-whole-lotta-love',
    title: 'Whole Lotta Love',
    chineseTitle: '满满的爱',
    artist: 'Led Zeppelin',
    album: 'Led Zeppelin II',
    year: '1969',
    eraId: 'classic',
    eraLabel: '70s 硬摇滚巨兽',
    gearTag: 'Les Paul 温润过载',
    cueTime: '0:00 — 0:28 标志性重型布鲁斯连复段',
    listeningNote:
      '吉米·佩奇把温暖厚实的电子管过载推到甜区，每一记拨弦都像重锤砸在木地板上。后段声像左右疯狂甩动，宣告摇滚乐正式迈入巨型体育场时代。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8a/15/37/8a1537e5-9d18-7e44-4ca8-3295942263b6/mzaf_2401048427177636441.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/3d/bb/1a3dbb86-c1f8-737e-571f-d6b647a230be/dj.rhubuvkd.jpg/100x100bb.jpg',
    color: '#F59F00',
    textColor: '#18181B',
    bilibiliQuery: 'Led Zeppelin Whole Lotta Love',
    youtubeQuery: 'Led Zeppelin Whole Lotta Love Remastered',
  },
  'pink-floyd-money': {
    id: 'pink-floyd-money',
    title: 'Money',
    chineseTitle: '金钱',
    artist: 'Pink Floyd',
    album: 'The Dark Side of the Moon',
    year: '1973',
    eraId: 'classic',
    eraLabel: '70s 前卫概念',
    gearTag: '7/4 奇数拍 × 磁带拼贴',
    cueTime: '0:00 — 0:30 收银机硬币与七拍贝斯线',
    listeningNote:
      '把真实收银机和硬币撞击声剪成磁带循环，再套上一条狡黠的七拍贝斯线条。平时听习惯四拍摇滚的耳朵会突然踩空半步，前卫摇滚的实验野心一目了然。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/99/3e/e5/993ee5ea-6f6e-90c0-1206-1005ff67ed51/mzaf_5024889116279985513.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/be/6e/ba/be6ebade-739e-fc43-e430-e20162645c65/886445613940.jpg/100x100bb.jpg',
    color: '#18181B',
    textColor: '#F7F4EC',
    bilibiliQuery: 'Pink Floyd Money 原版',
    youtubeQuery: 'Pink Floyd Money Dark Side of the Moon',
  },
  'ramones-blitzkrieg-bop': {
    id: 'ramones-blitzkrieg-bop',
    title: 'Blitzkrieg Bop',
    chineseTitle: '闪电战舞步',
    artist: 'Ramones',
    album: 'Ramones',
    year: '1976',
    eraId: 'punk',
    eraLabel: '70s 纽约朋克',
    gearTag: '全下拨强力和弦',
    cueTime: '0:00 — 0:24 四声呐喊与极速强力和弦',
    listeningNote:
      '两分十二秒，三个强力和弦，吉他手全程高速向下扫弦不带一丝花哨独奏。它把摇滚乐从炫技的宏大叙事里拽回潮湿的小俱乐部，告诉年轻人拿起琴就能组乐队。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/02/b9/ef/02b9eff9-6a47-b1d5-1e35-90e146393e9c/mzaf_15432395312962636927.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music/v4/eb/c0/ab/ebc0ab80-e4df-08fd-64fd-e3c464e6c607/603497909629.jpg/100x100bb.jpg',
    color: '#C92A2A',
    textColor: '#F7F4EC',
    bilibiliQuery: 'Ramones Blitzkrieg Bop',
    youtubeQuery: 'Ramones Blitzkrieg Bop 1976',
  },
  'the-clash-london-calling': {
    id: 'the-clash-london-calling',
    title: 'London Calling',
    chineseTitle: '伦敦呼唤',
    artist: 'The Clash',
    album: 'London Calling',
    year: '1979',
    eraId: 'punk',
    eraLabel: '70s 伦敦朋克',
    gearTag: '切分刮弦 × 雷鬼律动',
    cueTime: '0:00 — 0:25 警报般的干脆吉他切音',
    listeningNote:
      '吉他像防空警报一样干脆地劈开夜色，贝斯却偷偷借来了牙买加雷鬼的弹性律动。冲撞乐队证明朋克也能拥有极高的音乐野心，同时正面刺向整个时代的焦虑。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/40/e5/65/40e5656c-e7db-9f1f-4890-d0f9b6c7b45f/mzaf_17665211272480329804.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/45/d7/17/45d71740-b204-de23-3f9e-f2f823296f1d/886443520721.jpg/100x100bb.jpg',
    color: '#18181B',
    textColor: '#F59F00',
    bilibiliQuery: 'The Clash London Calling',
    youtubeQuery: 'The Clash London Calling official',
  },
  'metallica-master-of-puppets': {
    id: 'metallica-master-of-puppets',
    title: 'Master of Puppets',
    chineseTitle: '木偶大师',
    artist: 'Metallica',
    album: 'Master of Puppets',
    year: '1986',
    eraId: 'altmetal',
    eraLabel: '80s 激流金属',
    gearTag: '高增益重失真 × 护弦闷音',
    cueTime: '0:00 — 0:30 刀锋般的极速闷音连复段',
    listeningNote:
      '把失真度拧到极限，再用手掌紧紧压住琴桥闷音，吉他波峰被彻底削平，化作高速运转的钢铁链锯。精密的变拍和双吉他和声让重金属有了交响乐般的骨架。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fc/41/b8/fc41b8d9-1946-643c-34b8-d48d99adb93a/mzaf_11376883454063654277.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b8/5a/82/b85a8259-60d9-bfaa-770a-2baac8380e87/858978005196.png/100x100bb.jpg',
    color: '#C92A2A',
    textColor: '#F7F4EC',
    bilibiliQuery: 'Metallica Master of Puppets 原版',
    youtubeQuery: 'Metallica Master of Puppets Remastered',
  },
  'nirvana-teen-spirit': {
    id: 'nirvana-teen-spirit',
    title: 'Smells Like Teen Spirit',
    chineseTitle: '少年心气',
    artist: 'Nirvana',
    album: 'Nevermind',
    year: '1991',
    eraId: 'altmetal',
    eraLabel: '90s 垃圾摇滚',
    gearTag: '清音主歌 × 暴烈踩踏失真',
    cueTime: '0:00 — 0:30 清音四和弦瞬间炸裂成失真海啸',
    listeningNote:
      '四小节干瘪单薄的清音吉他刚响完，脚尖狠狠踩下失真单块，整间屋子瞬间被嘶吼和军鼓吞没。这种极端的静噪动态反差，一夜之间改写了九十年代流行文化版图。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/65/49/4e/65494e02-b6d3-26d8-6b0c-9bd98dcf4d5d/mzaf_7665413316386155700.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/95/fd/b9/95fdb9b2-6d2b-92a6-97f2-51c1a6d77f1a/00602527874609.rgb.jpg/100x100bb.jpg',
    color: '#F59F00',
    textColor: '#18181B',
    bilibiliQuery: 'Nirvana Smells Like Teen Spirit',
    youtubeQuery: 'Nirvana Smells Like Teen Spirit Nevermind',
  },
  'radiohead-paranoid-android': {
    id: 'radiohead-paranoid-android',
    title: 'Paranoid Android',
    chineseTitle: '偏执机器人',
    artist: 'Radiohead',
    album: 'OK Computer',
    year: '1997',
    eraId: 'altmetal',
    eraLabel: '90s 另类艺术',
    gearTag: '多乐章拼接 × 锯齿失真',
    cueTime: '0:00 — 0:30 焦虑的木吉他分解与电子沙铃',
    listeningNote:
      '六分多钟里连续切换四个情绪迥异的段落，从冷峻的木吉他分解一路坠入歇斯底里的电吉他撕扯，精准捕捉了互联网前夜都市青年对科技与异化的隐秘不安。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/67/6c/04/676c04b5-624a-6101-2d63-dc9c971e2a4e/mzaf_680078368934998544.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/07/60/ba/0760ba0f-148c-b18f-d0ff-169ee96f3af5/634904078164.png/100x100bb.jpg',
    color: '#18181B',
    textColor: '#F7F4EC',
    bilibiliQuery: 'Radiohead Paranoid Android',
    youtubeQuery: 'Radiohead Paranoid Android OK Computer',
  },
  'sigur-ros-hoppipolla': {
    id: 'sigur-ros-hoppipolla',
    title: 'Hoppípolla',
    chineseTitle: '跳进水洼',
    artist: 'Sigur Rós',
    album: 'Takk...',
    year: '2005',
    eraId: 'modern',
    eraLabel: '00s 冰岛后摇',
    gearTag: '巨型混响 × 提琴弓拉吉他',
    cueTime: '0:00 — 0:30 钢琴星光与冰原般铺开的混响',
    listeningNote:
      '冰岛人干脆抛弃了传统主歌副歌的套路，用大提琴弓擦过电吉他琴弦，再把混响推向教堂穹顶。摇滚乐卸下愤怒的拳头，变成一场缓慢升空的声景电影。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ad/da/59/adda5942-513b-8cc7-c0b5-d580e19c37bc/mzaf_18208108812196817078.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/ce/3e/b8/ce3eb805-fb13-0200-5856-081ed0014e13/190296926952.jpg/100x100bb.jpg',
    color: '#F59F00',
    textColor: '#18181B',
    bilibiliQuery: 'Sigur Ros Hoppipolla',
    youtubeQuery: 'Sigur Ros Hoppipolla official',
  },
  'arctic-monkeys-do-i-wanna-know': {
    id: 'arctic-monkeys-do-i-wanna-know',
    title: 'Do I Wanna Know?',
    chineseTitle: '我真的想知道吗',
    artist: 'Arctic Monkeys',
    album: 'AM',
    year: '2013',
    eraId: 'modern',
    eraLabel: '10s 车库复兴',
    gearTag: '厚重法兹单音 × 嘻哈底鼓',
    cueTime: '0:00 — 0:30 踩着凌晨鼓点的黏稠吉他连复段',
    listeningNote:
      '一记沉重底鼓拖出深夜霓虹里的吉他单音，音色黏稠得像融化的沥青。谢菲尔德男孩把车库摇滚的粗粝和现代嘻哈的低频律动揉在一起，让电吉他重新占领流媒体时代。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/cb/ba/71cbbaa1-016b-0e73-dfc2-9f4ede9ddfc0/mzaf_16266777024198047150.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/69/9c/b5/699cb5d6-115c-ff73-9d26-e57ea4350d72/887828031795.png/100x100bb.jpg',
    color: '#C92A2A',
    textColor: '#F7F4EC',
    bilibiliQuery: 'Arctic Monkeys Do I Wanna Know',
    youtubeQuery: 'Arctic Monkeys Do I Wanna Know official',
  },
};

export const ROCK_TRACK_ORDER: string[] = [
  'chuck-berry-johnny',
  'velvet-sunday-morning',
  'jimi-hendrix-purple-haze',
  'led-zeppelin-whole-lotta-love',
  'pink-floyd-money',
  'ramones-blitzkrieg-bop',
  'the-clash-london-calling',
  'metallica-master-of-puppets',
  'nirvana-teen-spirit',
  'radiohead-paranoid-android',
  'sigur-ros-hoppipolla',
  'arctic-monkeys-do-i-wanna-know',
];

export const ROCK_ERAS: RockEra[] = [
  {
    id: 'dawn',
    years: '1955 — 1968',
    name: '插电破晓与迷幻爆炸',
    enName: 'ROCK & ROLL / PSYCHEDELIA',
    toneSignature: '清脆空心琴 → 法兹失真与推弦啸叫',
    youthScene: '点唱机舞厅、嬉皮公社与纽约地下工厂',
    story:
      '当查克·贝里把布鲁斯推向高速舞池，青少年第一次拥有了父辈完全听不懂的专属语言。短短十年间，吉米·亨德里克斯又用失真和回授把电吉他推向迷幻太空，而纽约地下室里的丝绒地下则悄悄种下了冷峻的艺术叛逆。',
    accent: '#F59F00',
    textColor: '#18181B',
    trackIds: [
      'chuck-berry-johnny',
      'velvet-sunday-morning',
      'jimi-hendrix-purple-haze',
    ],
  },
  {
    id: 'classic',
    years: '1969 — 1975',
    name: '巨型音箱与前卫实验',
    enName: 'HARD ROCK / PROG',
    toneSignature: '电子管饱满过载 × 奇数拍概念长卷',
    youthScene: '十万人露天体育场与唱片机前的整张聆听',
    story:
      '随着大功率音箱矩阵落地，摇滚乐从三分钟单曲成长为恢弘的专辑艺术。齐柏林飞艇用沉重连复段锻造出硬摇滚骨架，平克·弗洛伊德则把收银机、七拍律动与宏大哲思装进黑胶唱片，证明电声乐队也能搭建交响级建筑。',
    accent: '#C92A2A',
    textColor: '#F7F4EC',
    trackIds: ['led-zeppelin-whole-lotta-love', 'pink-floyd-money'],
  },
  {
    id: 'punk',
    years: '1976 — 1980',
    name: '三和弦朋克起义',
    enName: 'PUNK / POST-PUNK',
    toneSignature: '零炫技强力和弦 × 高速下拨刮弦',
    youthScene: '纽约 CBGB 泥泞地板与伦敦街头油印传单',
    story:
      '面对越来越昂贵、越来越像贵族沙龙的体育场摇滚，纽约与伦敦的穷苦青年抄起二手电吉他掀起反叛。雷蒙斯用两分钟极速扫弦撕碎门槛，冲撞乐队把雷鬼和街头怒火融进鼓点，让每一个普通人相信自己也能站在舞台中央。',
    accent: '#18181B',
    textColor: '#F59F00',
    trackIds: ['ramones-blitzkrieg-bop', 'the-clash-london-calling'],
  },
  {
    id: 'altmetal',
    years: '1986 — 1998',
    name: '重金属铁壁与另类世代',
    enName: 'THRASH / GRUNGE / ALT',
    toneSignature: '极限削波重失真 × 静噪动态切换',
    youthScene: '西雅图阴雨车库、格子衬衫与午夜 MTV',
    story:
      '八十年代的金属乐队把速度、闷音和失真推向物理极限，九十年代初西雅图地下场景又以撕裂的静噪反差横扫全球排行榜。紧接着电台司令在千禧年前夕拆解吉他结构，替一代人写下了直面数字焦虑的另类圣经。',
    accent: '#C92A2A',
    textColor: '#F7F4EC',
    trackIds: [
      'metallica-master-of-puppets',
      'nirvana-teen-spirit',
      'radiohead-paranoid-android',
    ],
  },
  {
    id: 'modern',
    years: '2000 — 2015',
    name: '后摇声景与车库复兴',
    enName: 'POST-ROCK / INDIE REVIVAL',
    toneSignature: '教堂级巨型混响 × 低频黏稠法兹',
    youthScene: '午夜耳机独处、音乐节草坪与流媒体歌单',
    story:
      '进入新世纪，电吉他不再只有一种咆哮姿势。冰岛乐队用提琴弓和无边混响把音墙变成极光般的风景，而来自英国工业小城的北极猴子则把尖锐连复段嫁接到律动底鼓之上，让摇滚乐在算法时代依然保有滚烫的体温。',
    accent: '#F59F00',
    textColor: '#18181B',
    trackIds: ['sigur-ros-hoppipolla', 'arctic-monkeys-do-i-wanna-know'],
  },
];

export const PEDAL_PRESETS: PedalPreset[] = [
  {
    id: 'clean',
    label: '清音 Clean',
    enLabel: 'CLEAN AMP',
    subtitle: 'Chuck Berry · Johnny B. Goode',
    gain: 14,
    tone: 72,
    reverb: 24,
    trackId: 'chuck-berry-johnny',
    accent: '#F59F00',
    textColor: '#18181B',
    earNote:
      '信号波峰保持圆润完整，琴弦金属光泽与拨片触弦的颗粒感一清二楚，几乎没有削波压缩。',
  },
  {
    id: 'overdrive',
    label: '过载 Overdrive',
    enLabel: 'TUBE DRIVE',
    subtitle: 'Led Zeppelin · Whole Lotta Love',
    gain: 58,
    tone: 56,
    reverb: 34,
    trackId: 'led-zeppelin-whole-lotta-love',
    accent: '#C92A2A',
    textColor: '#F7F4EC',
    earNote:
      '输入电平把电子管推入柔和饱和区，波峰开始圆滑削顶，泛音变厚、延音拉长，同时保留手指轻重动态。',
  },
  {
    id: 'distortion',
    label: '重失真 Distortion',
    enLabel: 'HIGH-GAIN FUZZ',
    subtitle: 'Metallica · Master of Puppets',
    gain: 94,
    tone: 78,
    reverb: 18,
    trackId: 'metallica-master-of-puppets',
    accent: '#18181B',
    textColor: '#F59F00',
    earNote:
      '极端增益把正弦波狠狠削成锯齿方波，高频毛刺密集炸开，配合右手护弦闷音能切出钢铁般的冲击墙。',
  },
];

export const ARCHETYPE_OPTIONS: {
  id: RockArchetypeId;
  label: string;
  shortDesc: string;
}[] = [
  {
    id: 'power-chord',
    label: '强力和弦直冲',
    shortDesc: '去掉三音、高速下拨、直接推进',
  },
  {
    id: 'odd-meter',
    label: '奇数拍前卫',
    shortDesc: '打破 4/4 惯性、七拍循环错位',
  },
  {
    id: 'blues-bend',
    label: '布鲁斯推弦',
    shortDesc: '手指推高音高、法兹毛刺嘶鸣',
  },
  {
    id: 'quiet-loud',
    label: '静噪动态反差',
    shortDesc: '清音潜伏后瞬间踩下失真炸裂',
  },
];

export const RIFF_GAME_ROUNDS: RiffGameRound[] = [
  {
    id: 'round-1',
    roundNumber: 'CLIP 01',
    trackId: 'ramones-blitzkrieg-bop',
    correctArchetype: 'power-chord',
    hint: '留意吉他手几乎不换把位、一口气向下猛扫的密集节奏块。',
    explanation:
      '这是 Ramones 的《Blitzkrieg Bop》。省略三音的强力和弦在失真下不会浑浊，全下拨扫弦带来朋克最具代表性的直冲推力。',
    stickerCode: 'STOMP-76',
    stickerTitle: '下拨强力和弦贴纸',
    stickerColor: '#C92A2A',
    stickerTextColor: '#F7F4EC',
  },
  {
    id: 'round-2',
    roundNumber: 'CLIP 02',
    trackId: 'pink-floyd-money',
    correctArchetype: 'odd-meter',
    hint: '跟着贝斯低音从一数到七，感受循环末尾突然少掉一拍的摇晃感。',
    explanation:
      '这是 Pink Floyd 的《Money》。7/4 奇数拍配合真实收银机声响采样，把前卫摇滚的节拍实验写进了畅销金曲。',
    stickerCode: 'PRISM-74',
    stickerTitle: '七拍棱镜单块贴纸',
    stickerColor: '#18181B',
    stickerTextColor: '#F59F00',
  },
  {
    id: 'round-3',
    roundNumber: 'CLIP 03',
    trackId: 'jimi-hendrix-purple-haze',
    correctArchetype: 'blues-bend',
    hint: '听高音弦被手指硬生生推上去的哭腔滑音，以及粗粝的法兹毛刺。',
    explanation:
      '这是 The Jimi Hendrix Experience 的《Purple Haze》。蓝调五声音阶推弦叠加法兹失真，把电吉他彻底变成了会咆哮的嗓子。',
    stickerCode: 'FUZZ-67',
    stickerTitle: '法兹推弦电子管贴纸',
    stickerColor: '#F59F00',
    stickerTextColor: '#18181B',
  },
  {
    id: 'round-4',
    roundNumber: 'CLIP 04',
    trackId: 'nirvana-teen-spirit',
    correctArchetype: 'quiet-loud',
    hint: '注意开场干瘦的清音刮弦，几秒后失真踏板瞬间把音量墙掀翻。',
    explanation:
      '这是 Nirvana 的《Smells Like Teen Spirit》。先用清音压低张力，再踩下失真彻底引爆，这套静噪公式定义了九十年代另类摇滚。',
    stickerCode: 'DS1-91',
    stickerTitle: '静噪踩踏失真贴纸',
    stickerColor: '#C92A2A',
    stickerTextColor: '#F7F4EC',
  },
];

export const LIVEHOUSE_TICKETS: LivehouseTicket[] = [
  {
    id: 'ticket-cbgb',
    venue: 'CBGB & OMFUG',
    city: 'NEW YORK · 东村',
    year: '1976',
    band: 'Ramones',
    vibe: '贴满油印传单的窄长走廊，三分钟一首连演二十首不带喘气。',
    seatCode: 'STANDING · $3.00',
    color: '#C92A2A',
    textColor: '#F7F4EC',
  },
  {
    id: 'ticket-marquee',
    venue: 'The Marquee Club',
    city: 'LONDON · 苏豪区',
    year: '1967',
    band: 'Jimi Hendrix',
    vibe: '电子管音箱烤得空气发烫，台下站着半个伦敦的吉他手目瞪口呆。',
    seatCode: 'DOOR 09 · 10s',
    color: '#F59F00',
    textColor: '#18181B',
  },
  {
    id: 'ticket-maxs',
    venue: "Max's Kansas City",
    city: 'NEW YORK · 曼哈顿',
    year: '1967',
    band: 'The Velvet Underground',
    vibe: '霓虹暗红的后厅，墨镜、黑皮衣与冷冽的电提琴在烟雾里碰撞。',
    seatCode: 'BACK ROOM · #13',
    color: '#18181B',
    textColor: '#F59F00',
  },
  {
    id: 'ticket-offramp',
    venue: 'The Off Ramp Café',
    city: 'SEATTLE · 西雅图',
    year: '1991',
    band: 'Nirvana',
    vibe: '门外下着绵密冷雨，门内法兰绒衬衫撞在一起，失真踏板彻夜未停。',
    seatCode: 'GA FLOOR · $5.00',
    color: '#C92A2A',
    textColor: '#F7F4EC',
  },
  {
    id: 'ticket-earlscourt',
    venue: 'Earls Court Arena',
    city: 'LONDON · 伯爵宫',
    year: '1973',
    band: 'Pink Floyd',
    vibe: '四声道环绕音箱把收银机声甩过头顶，光束在烟雾里划出棱镜。',
    seatCode: 'TIER A · ROW 7',
    color: '#18181B',
    textColor: '#F7F4EC',
  },
  {
    id: 'ticket-leadmill',
    venue: 'The Leadmill',
    city: 'SHEFFIELD · 谢菲尔德',
    year: '2006',
    band: 'Arctic Monkeys',
    vibe: '砖墙工业旧厂房里挤满本地学生，连复段刚响起全场啤酒杯已经飞上天。',
    seatCode: 'PIT PASS · £9.50',
    color: '#F59F00',
    textColor: '#18181B',
  },
];
