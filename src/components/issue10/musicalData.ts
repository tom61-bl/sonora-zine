export type MusicalRegionId = 'broadway' | 'westend' | 'french' | 'austro';
export type DramaEngineId = 'opening' | 'iwant' | 'eleven' | 'reprise' | 'counterpoint';

export interface MusicalTrack {
  id: string;
  title: string;
  chineseTitle: string;
  show: string;
  showEn: string;
  year: string;
  region: MusicalRegionId;
  regionLabel: string;
  engineId: DramaEngineId;
  engineLabel: string;
  performer: string;
  album: string;
  cueTime: string;
  listeningNote: string;
  previewUrl: string;
  artworkUrl: string;
  color: string;
  textColor: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

export const MUSICAL_TRACKS: Record<string, MusicalTrack> = {
  'hamilton-opening': {
    id: 'hamilton-opening',
    title: 'Alexander Hamilton',
    chineseTitle: '亚历山大·汉密尔顿',
    show: '哈密尔顿',
    showEn: 'Hamilton',
    year: '2015',
    region: 'broadway',
    regionLabel: '纽约百老汇',
    engineId: 'opening',
    engineLabel: 'Opening 开场定调',
    performer: 'Leslie Odom, Jr., Lin-Manuel Miranda & 百老汇原版卡司',
    album: 'Hamilton (Original Broadway Cast Recording)',
    cueTime: '00:00 弦乐拨奏起拍 · 01:50 主角现身',
    listeningNote:
      '全剧四分钟的极速人物小传。死敌伯尔在冷峻的弦乐拨奏与底鼓上率先发问，随后每个关键角色依次报上自己与汉密尔顿的宿命纠葛，把历史课本瞬间改写成高密度说唱叙事。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/eb/0f/bf/eb0fbf21-bbe3-3b24-25b4-600c3fa2a646/mzaf_17989862539568639783.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/38/a0/07/38a007fe-dc73-56af-082c-5668aab3e466/075679909183.jpg/100x100bb.jpg',
    color: '#D62828',
    textColor: '#FFFFFF',
    bilibiliQuery: 'Hamilton Alexander Hamilton 原版现场 中英字幕',
    youtubeQuery: 'Alexander Hamilton Original Broadway Cast',
  },
  'hamilton-myshot': {
    id: 'hamilton-myshot',
    title: 'My Shot',
    chineseTitle: '我的机会',
    show: '哈密尔顿',
    showEn: 'Hamilton',
    year: '2015',
    region: 'broadway',
    regionLabel: '纽约百老汇',
    engineId: 'iwant',
    engineLabel: 'I Want Song 渴望之歌',
    performer: 'Lin-Manuel Miranda, Daveed Diggs & 百老汇原版卡司',
    album: 'Hamilton (Original Broadway Cast Recording)',
    cueTime: '00:12 切分说唱切入 · 02:30 群像合唱升温',
    listeningNote:
      '年轻移民在酒馆里喊出的野心宣言。密集的内韵、突然停顿的伴奏留白与不断叠加的同伴应和，把一个穷小子想改变世界的焦灼脉搏直接打进听众胸口。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/9c/57/0c9c578d-f3b9-8a83-4216-0ddab4750546/mzaf_7333458641335775347.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/38/a0/07/38a007fe-dc73-56af-082c-5668aab3e466/075679909183.jpg/100x100bb.jpg',
    color: '#FFCA28',
    textColor: '#171717',
    bilibiliQuery: 'Hamilton My Shot 原版现场 中英字幕',
    youtubeQuery: 'My Shot Hamilton Original Broadway Cast',
  },
  'lesmis-dream': {
    id: 'lesmis-dream',
    title: 'I Dreamed a Dream',
    chineseTitle: '我曾有梦',
    show: '悲惨世界',
    showEn: 'Les Misérables',
    year: '1985',
    region: 'westend',
    regionLabel: '伦敦西区',
    engineId: 'reprise',
    engineLabel: 'Reprise 主题回响',
    performer: 'Patti LuPone · 1985 伦敦西区原版卡司',
    album: 'Les Misérables (Original 1985 London Cast Recording)',
    cueTime: '00:25 轻声追忆 · 02:15 撕裂式转调爆发',
    listeningNote:
      '芳汀被工厂开除、卖掉长发后的绝望独白。前半段像摇篮曲般轻柔，中段大提琴与铜管骤然加厚，把命运碾碎尊严的痛感一步步推向失控边缘，这段旋律还会在终场以幽灵般的重唱回归。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/07/02/5c/07025c46-c217-712b-086e-a6b0561c4775/mzaf_11670421194930145272.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/de/d8/5e/ded85eb3-509a-53e7-e3f1-16fbfcd60c64/825646943937.jpg/100x100bb.jpg',
    color: '#1D2D50',
    textColor: '#FFFFFF',
    bilibiliQuery: '悲惨世界 I Dreamed a Dream 现场 中英字幕',
    youtubeQuery: 'I Dreamed a Dream Patti LuPone Les Miserables Original London Cast',
  },
  'lesmis-oneday': {
    id: 'lesmis-oneday',
    title: 'One Day More',
    chineseTitle: '只待明日',
    show: '悲惨世界',
    showEn: 'Les Misérables',
    year: '1985',
    region: 'westend',
    regionLabel: '伦敦西区',
    engineId: 'counterpoint',
    engineLabel: 'Counterpoint 多声部对位',
    performer: '1985 伦敦西区原版全卡司群像',
    album: 'Les Misérables (Original 1985 London Cast Recording)',
    cueTime: '00:00 冉阿让起调 · 02:05 七条人物旋律同时交织',
    listeningNote:
      '音乐剧史上最震撼的第一幕终曲。革命学生、恋人、警探沙威、德纳第夫妇与冉阿让各自唱着全剧先前出现过的专属动机，最后在行军鼓点里严丝合缝地叠成一座宏伟复调教堂。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/99/c9/f4/99c9f42d-3e5f-0dce-5bd7-6864b3d5e737/mzaf_1562242282486169074.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/de/d8/5e/ded85eb3-509a-53e7-e3f1-16fbfcd60c64/825646943937.jpg/100x100bb.jpg',
    color: '#D62828',
    textColor: '#FFFFFF',
    bilibiliQuery: '悲惨世界 One Day More 十周年 现场 中英字幕',
    youtubeQuery: 'One Day More Les Miserables Original London Cast',
  },
  'phantom-title': {
    id: 'phantom-title',
    title: 'The Phantom of the Opera',
    chineseTitle: '歌剧魅影主题曲',
    show: '歌剧魅影',
    showEn: 'The Phantom of the Opera',
    year: '1986',
    region: 'westend',
    regionLabel: '伦敦西区',
    engineId: 'opening',
    engineLabel: 'Opening 哥特主题动机',
    performer: 'Sarah Brightman & Michael Crawford · 1986 伦敦原卡',
    album: 'The Phantom of the Opera (Original 1986 London Cast)',
    cueTime: '00:00 管风琴下行半音 · 03:20 女高音极限花腔',
    listeningNote:
      '管风琴轰出的五个下行半音像巴黎歌剧院地下湖的暗流，紧接着电子摇滚鼓点与美声花腔正面相撞。韦伯用这组哥特摇滚动机把恐怖、迷恋与催眠感焊死在一起。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d0/60/dd/d060dd76-ee5f-079f-e831-338027d45a79/mzaf_14748774032643105874.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/f4/bb/54f4bbec-d035-e304-d0bd-7ec85d55ab3b/731454392822.jpg/100x100bb.jpg',
    color: '#1D2D50',
    textColor: '#FFFFFF',
    bilibiliQuery: '歌剧魅影 主题曲 25周年 现场 中英字幕',
    youtubeQuery: 'The Phantom of the Opera Sarah Brightman Michael Crawford 1986',
  },
  'phantom-music': {
    id: 'phantom-music',
    title: 'The Music of the Night',
    chineseTitle: '夜之乐章',
    show: '歌剧魅影',
    showEn: 'The Phantom of the Opera',
    year: '1986',
    region: 'westend',
    regionLabel: '伦敦西区',
    engineId: 'iwant',
    engineLabel: '角色诱惑咏叹调',
    performer: 'Michael Crawford · 1986 伦敦原卡',
    album: 'The Phantom of the Opera (Original 1986 London Cast)',
    cueTime: '00:18 气声轻唤 · 03:45 降A高音强收',
    listeningNote:
      '从地下暗河驶入烛光巢穴后，摇滚鼓点彻底退场。魅影用几乎贴在耳边的弱声气唱慢慢展开宽广的普契尼式弦乐长句，在温柔诱惑与占有欲之间游走。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0e/63/55/0e6355c1-efcc-2c20-b648-37a324375021/mzaf_814758155882952659.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/f4/bb/54f4bbec-d035-e304-d0bd-7ec85d55ab3b/731454392822.jpg/100x100bb.jpg',
    color: '#FF4D8D',
    textColor: '#FFFFFF',
    bilibiliQuery: '歌剧魅影 The Music of the Night 现场 中英字幕',
    youtubeQuery: 'The Music of the Night Michael Crawford Original London Cast',
  },
  'wicked-gravity': {
    id: 'wicked-gravity',
    title: 'Defying Gravity',
    chineseTitle: '对抗重力',
    show: '魔法坏女巫',
    showEn: 'Wicked',
    year: '2003',
    region: 'broadway',
    regionLabel: '纽约百老汇',
    engineId: 'eleven',
    engineLabel: '第一幕燃爆终曲',
    performer: 'Idina Menzel & Kristin Chenoweth · 2003 百老汇原卡',
    album: 'Wicked (Original Broadway Cast Recording)',
    cueTime: '01:55 姐妹决裂对话 · 04:45 腾空真声怒音',
    listeningNote:
      '从两位女孩在强权面前的分道扬镳开始，艾芙芭拒绝顺从规则，骑上扫帚冲向剧场穹顶。乐队在最后三十秒层层升调，伊迪娜·门泽尔那声撕裂天际的战吼让整个中场休息都在发烫。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c6/5d/a0/c65da0df-7e30-5e8f-3d22-9bbd0fe3a305/mzaf_10903228488945746761.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/15/f6/4d/15f64dc7-6ee9-a29a-4846-c22488cca889/06UMGIM10671.rgb.jpg/100x100bb.jpg',
    color: '#0F8B6D',
    textColor: '#FFFFFF',
    bilibiliQuery: 'Wicked Defying Gravity Idina Menzel 现场 中英字幕',
    youtubeQuery: 'Defying Gravity Idina Menzel Kristin Chenoweth Wicked OBC',
  },
  'chicago-tango': {
    id: 'chicago-tango',
    title: 'Cell Block Tango',
    chineseTitle: '监狱探戈',
    show: '芝加哥',
    showEn: 'Chicago',
    year: '1975',
    region: 'broadway',
    regionLabel: '纽约百老汇',
    engineId: 'counterpoint',
    engineLabel: '爵士歌舞群像叙事',
    performer: 'Chita Rivera & 1975 百老汇原版卡司',
    album: 'Chicago: A Musical Vaudeville (Original Broadway Cast)',
    cueTime: '00:00 六个单词循环低语 · 01:10 探戈铜管炸场',
    listeningNote:
      '六个女囚用爵士探戈讲述自己为什么把伴侣送进棺材。尖锐的哑音小号、弹性低音贝斯与冷酷的念白节奏咬合得天衣无缝，把黑色幽默和舞台肢体张力拉满。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/18/99/c7/1899c727-e5b9-4803-e6cc-0b3704642efa/mzaf_10512654923822678549.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ce/1e/11/ce1e11b2-803d-c2a7-a003-d50e7d6ff535/mzi.qtavgbux.jpg/100x100bb.jpg',
    color: '#D62828',
    textColor: '#FFFFFF',
    bilibiliQuery: 'Chicago Cell Block Tango 芝加哥 监狱探戈 中英字幕',
    youtubeQuery: 'Cell Block Tango Chita Rivera Original Broadway Cast Chicago',
  },
  'mozart-assasymphonie': {
    id: 'mozart-assasymphonie',
    title: "L'Assasymphonie",
    chineseTitle: '杀戮交响曲',
    show: '摇滚莫扎特',
    showEn: "Mozart, l'Opéra Rock",
    year: '2009',
    region: 'french',
    regionLabel: '法语摇滚音乐剧',
    engineId: 'eleven',
    engineLabel: '法式摇滚爆裂独唱',
    performer: 'Florent Mothe · 2009 法国原版卡司',
    album: "Mozart l'Opéra Rock (Original French Cast)",
    cueTime: '00:00 古典弦乐急奏 · 00:55 电吉他副歌炸裂',
    listeningNote:
      '宫廷乐长萨列里对莫扎特既痴迷又嫉妒的分裂自白。巴洛克羽管键琴般的急促弦乐直接撞上失真电吉他与撕裂摇滚嗓，这就是法语音乐剧把单曲写得像摇滚演唱会主打的秘诀。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/56/1a/fc/561afc49-67fb-b600-ebd1-4cf329dd7846/mzaf_13523234794327283469.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music/1e/0a/db/mzi.vzasulio.jpg/100x100bb.jpg',
    color: '#FF4D8D',
    textColor: '#FFFFFF',
    bilibiliQuery: '摇滚莫扎特 杀戮交响曲 Florent Mothe 现场 中法字幕',
    youtubeQuery: "L'assasymphonie Florent Mothe Mozart l'Opera Rock",
  },
  'elisabeth-ich': {
    id: 'elisabeth-ich',
    title: 'Ich gehör nur mir',
    chineseTitle: '我只属于我自己',
    show: '伊丽莎白',
    showEn: 'Elisabeth',
    year: '1992',
    region: 'austro',
    regionLabel: '德奥暗黑史诗',
    engineId: 'iwant',
    engineLabel: 'I Want 独立宣言',
    performer: '维也纳剧院原版乐团与卡司 · Vereinigte Bühnen Wien',
    album: 'Elisabeth - Aktuelles Cast Album (Wien)',
    cueTime: '00:15 钢琴孤寂铺垫 · 02:10 交响铜管拔地而起',
    listeningNote:
      '年轻的茜茜公主拒绝被哈布斯堡宫廷规训成金丝雀。德语辅音的棱角配上维也纳式厚重交响弦乐，唱出一种冷冽、倔强且带着宿命悲剧底色的自由宣言。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fa/4e/e2/fa4ee23d-780e-dc9c-a2d2-033e7ca8d8cb/mzaf_2168120387064252347.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2f/9f/8c/2f9f8c7f-47bf-50a3-2925-29ea506da270/9120006680530_cover.jpg/100x100bb.jpg',
    color: '#1D2D50',
    textColor: '#FFFFFF',
    bilibiliQuery: '伊丽莎白 我只属于我自己 Ich gehor nur mir 维也纳 现场 中德字幕',
    youtubeQuery: 'Ich gehor nur mir Elisabeth Wien',
  },
  'cats-memory': {
    id: 'cats-memory',
    title: 'Memory',
    chineseTitle: '回忆',
    show: '猫',
    showEn: 'Cats',
    year: '1981',
    region: 'westend',
    regionLabel: '伦敦西区',
    engineId: 'eleven',
    engineLabel: "11 o'clock Number 压轴催泪弹",
    performer: 'Elaine Paige · 1981 伦敦原版卡司',
    album: 'Cats (Original 1981 London Cast)',
    cueTime: '00:10 孤月钢琴 · 02:45 升调全团涌动',
    listeningNote:
      '落魄的魅力猫葛丽兹贝拉在午夜垃圾场里向同类伸出手。前半段脆弱得像随时会熄灭的烛火，后半段半音阶陡然升调，把全剧从嬉闹群舞瞬间抬升到对衰老与原谅的凝视。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/87/ed/4e/87ed4e7f-9c3c-9369-1046-194191502d17/mzaf_17578055788442225156.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/80/a8/77/80a87714-4518-4d55-4ffa-91236d9ab194/602508548000.jpg/100x100bb.jpg',
    color: '#FFCA28',
    textColor: '#171717',
    bilibiliQuery: '猫 Memory Elaine Paige 现场 中英字幕',
    youtubeQuery: 'Memory Elaine Paige Cats Original 1981 London Cast',
  },
  'rent-seasons': {
    id: 'rent-seasons',
    title: 'Seasons of Love',
    chineseTitle: '爱的季节',
    show: '吉屋出租',
    showEn: 'Rent',
    year: '1996',
    region: 'broadway',
    regionLabel: '纽约百老汇',
    engineId: 'reprise',
    engineLabel: '第二幕开场福音合唱',
    performer: 'Anthony Rapp, Idina Menzel & 1996 百老汇原版卡司',
    album: 'Rent (Original Broadway Cast Recording)',
    cueTime: '00:00 钢琴和弦与齐唱 · 01:35 女高音福音飙音',
    listeningNote:
      '五十二万五千六百分钟，要拿什么来衡量一年？九十年代的纽约东村青年把摇滚与黑人福音和声搬上百老汇，演员排成一字站到台沿直视观众，用最朴素的钢琴伴奏唱出生命的重量。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/68/33/c368333a-52a2-0350-6e6a-03fff7f6738e/mzaf_7570027868231857066.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/be/3f/27/be3f2788-6cd6-7068-44d3-96ee2bd8bc0f/00602547869074.rgb.jpg/100x100bb.jpg',
    color: '#FF4D8D',
    textColor: '#FFFFFF',
    bilibiliQuery: 'Rent Seasons of Love 1996 百老汇原卡 中英字幕',
    youtubeQuery: 'Seasons of Love Rent Original Broadway Cast 1996',
  },
};

export const MUSICAL_TRACK_ORDER = [
  'hamilton-opening',
  'hamilton-myshot',
  'lesmis-dream',
  'lesmis-oneday',
  'phantom-title',
  'phantom-music',
  'wicked-gravity',
  'chicago-tango',
  'mozart-assasymphonie',
  'elisabeth-ich',
  'cats-memory',
  'rent-seasons',
];

export interface DramaEngineItem {
  id: DramaEngineId;
  num: string;
  enTitle: string;
  zhTitle: string;
  timing: string;
  color: string;
  textColor: string;
  tagline: string;
  howItWorks: string;
  listenFor: string[];
  trackId: string;
  secondaryTrackId?: string;
}

export const DRAMA_ENGINES: DramaEngineItem[] = [
  {
    id: 'opening',
    num: '01',
    enTitle: 'OPENING NUMBER',
    zhTitle: '开场定调曲',
    timing: '大幕拉开 0–8 分钟',
    color: '#D62828',
    textColor: '#FFFFFF',
    tagline: '三分钟交代世界观、音乐语汇与游戏规则。',
    howItWorks:
      '开场曲决定整场戏的呼吸频率。作曲家在这里亮出全剧最核心的节拍与主旋律，让观众立刻明白今晚走进的是十八世纪革命酒馆、维多利亚哥特地下湖，还是纸醉金迷的爵士芝加哥。',
    listenFor: [
      '留意第一个出现的标志性乐器音色：管风琴、说唱鼓组或爵士铜管。',
      '群像成员轮流报幕时，旋律往往埋着后面各条支线的核心动机。',
    ],
    trackId: 'hamilton-opening',
    secondaryTrackId: 'phantom-title',
  },
  {
    id: 'iwant',
    num: '02',
    enTitle: '"I WANT" SONG',
    zhTitle: '渴望之歌',
    timing: '第一幕前 15 分钟',
    color: '#FFCA28',
    textColor: '#171717',
    tagline: '主角把内心最滚烫的欲望摊在聚光灯下。',
    howItWorks:
      '几乎所有经典音乐剧都会在开场不久给主角一首定魂独唱。它回答一个最关键的问题：这个人到底想要什么？从《哈密尔顿》的建功立业到《伊丽莎白》的拒绝枷锁，观众一旦听懂这首歌，就和主角绑上了同一根命运绳。',
    listenFor: [
      '主歌通常克制试探，副歌突然拔高音区并拓宽和声，象征愿望冲破现实天花板。',
      '记住它的核心乐句，下半场主角幻灭或觉醒时，它往往会变形回来。',
    ],
    trackId: 'hamilton-myshot',
    secondaryTrackId: 'elisabeth-ich',
  },
  {
    id: 'eleven',
    num: '03',
    enTitle: "11 O'CLOCK NUMBER",
    zhTitle: '十一点压轴核弹',
    timing: '第二幕尾声 · 散场前 15 分钟',
    color: '#FF4D8D',
    textColor: '#FFFFFF',
    tagline: '当晚最能把全场观众从座椅上掀起来的一首歌。',
    howItWorks:
      '旧时百老汇晚场八点半开演，晚上十一点左右正好来到全剧最高潮。作曲家必须在这里放出一颗情绪核弹，让主角完成终极顿悟、反击或告别，哪怕你看完只记得一首歌，通常就是它。',
    listenFor: [
      '常见套路是极静起手，再通过一到两次半音阶强行升调把情绪推至爆裂。',
      '高潮段往往伴随真声强混长音，鼓组与铜管全面齐奏。',
    ],
    trackId: 'cats-memory',
    secondaryTrackId: 'wicked-gravity',
  },
  {
    id: 'reprise',
    num: '04',
    enTitle: 'REPRISE',
    zhTitle: '主题复现与刀片回响',
    timing: '剧情反转或结局时刻',
    color: '#1D2D50',
    textColor: '#FFFFFF',
    tagline: '同一段旋律换个速度与配器回来，杀伤力直接翻倍。',
    howItWorks:
      '音乐剧最擅长用听觉记忆发刀。上半场甜蜜欢快的主题，到了下半场剥离鼓点、改由单把钢琴或孤寂弦乐慢速拉出，词句几乎未改，人却已经物是人非。你不需要台词解释，耳朵瞬间就懂了时间流逝。',
    listenFor: [
      '对比第一次听见时的速度、调性大小调切换与伴奏厚度。',
      '有时甚至换由死敌或遗孤来唱主角的旋律，制造宿命轮回感。',
    ],
    trackId: 'lesmis-dream',
    secondaryTrackId: 'rent-seasons',
  },
  {
    id: 'counterpoint',
    num: '05',
    enTitle: 'COUNTERPOINT',
    zhTitle: '多声部复调碰撞',
    timing: '第一幕终曲 / 多线交汇点',
    color: '#0F8B6D',
    textColor: '#FFFFFF',
    tagline: '几组人物各唱各的心事，合起来却严丝合缝。',
    howItWorks:
      '电影靠交叉剪辑表现同一时刻的不同战场，音乐剧靠复调对位。作曲家提前把几位主角的旋律设计在同一组和声进行上，到了大战前夜，所有声部同时叠唱，观众的耳朵一秒获得上帝视角。',
    listenFor: [
      '试着先单独盯住一个角色的声音，再退后一步听它们如何像齿轮一样咬合。',
      '《悲惨世界》的 One Day More 是教科书级巅峰，七路人马在同一段进行曲里爆发。',
    ],
    trackId: 'lesmis-oneday',
    secondaryTrackId: 'chicago-tango',
  },
];

export interface MusicalRegionInfo {
  id: MusicalRegionId;
  name: string;
  enName: string;
  city: string;
  badge: string;
  color: string;
  textColor: string;
  headline: string;
  dna: string;
  musicStyle: string;
  stageVibe: string;
  shows: string[];
  trackIds: string[];
  stats: { label: string; value: number }[];
}

export const MUSICAL_REGIONS: MusicalRegionInfo[] = [
  {
    id: 'broadway',
    name: '纽约百老汇',
    enName: 'BROADWAY · NEW YORK',
    city: '曼哈顿 42 街剧场区',
    badge: '歌舞叙事引擎',
    color: '#D62828',
    textColor: '#FFFFFF',
    headline: '故事、舞蹈与流行工业的精密咬合',
    dna: '百老汇最讲究书本音乐剧的叙事纪律：每一首歌都必须推动人物做出选择，舞蹈本身就是台词。从爵士摇摆、摇滚福音到嘻哈说唱，美国当代流行乐种总能第一时间被百老汇吸收并改造成舞台核武器。',
    musicStyle: '爵士大乐队、灵魂乐、嘻哈说唱、高能量真声强混唱法',
    stageVibe: '节奏飞快、群舞整齐如刀锋、现场乐池律动感极强',
    shows: ['哈密尔顿', '魔法坏女巫', '芝加哥', '吉屋出租'],
    trackIds: ['hamilton-opening', 'wicked-gravity', 'chicago-tango'],
    stats: [
      { label: '叙事推进密度', value: 96 },
      { label: '群舞律动指数', value: 94 },
      { label: '流行跨界速度', value: 98 },
    ],
  },
  {
    id: 'westend',
    name: '伦敦西区',
    enName: 'WEST END · LONDON',
    city: '沙夫茨伯里大道',
    badge: '史诗宣叙剧场',
    color: '#1D2D50',
    textColor: '#FFFFFF',
    headline: '从头唱到尾的交响巨制与巨型舞美',
    dna: '八十年代起，以韦伯与勋伯格为代表的伦敦西区开创了全本清唱剧式巨型音乐剧。极少念白，所有冲突全部写进交响配器与歌剧级主导动机里，吊灯坠落、街垒旋转与华美声浪共同构成压倒性的剧场奇观。',
    musicStyle: '大型管弦乐队、歌剧美声与流行跨界、严密的主导动机网络',
    stageVibe: '宏大厚重、史诗悲剧感强、旋转舞台与巨型实景装置',
    shows: ['悲惨世界', '歌剧魅影', '猫', '玛蒂尔达'],
    trackIds: ['lesmis-oneday', 'phantom-title', 'cats-memory'],
    stats: [
      { label: '交响史诗体量', value: 98 },
      { label: '主导动机织体', value: 95 },
      { label: '舞美奇观指数', value: 94 },
    ],
  },
  {
    id: 'french',
    name: '法语音乐剧',
    enName: 'COMÉDIE MUSICALE · PARIS',
    city: '巴黎体育馆与巡演大场',
    badge: '摇滚电音演唱会',
    color: '#FF4D8D',
    textColor: '#FFFFFF',
    headline: '唱跳分离的法式浪漫与高颜值电吉他现场',
    dna: '法语音乐剧天生带着香颂与摇滚演唱会的血液。他们大胆实行唱跳分离：主唱只管站定爆发惊人的摇滚高音与法式深情，高难度现代舞与杂技交给专业舞团完成。先发冠军单曲专辑、再进大剧场演出的模式，造就了无数洗脑金曲。',
    musicStyle: '失真电吉他、合成器电子、法式香颂旋律、极具辨识度的摇滚撕裂嗓',
    stageVibe: '华丽暗黑巴洛克服装、万人体育馆式声光舞美、情绪直给上头',
    shows: ['摇滚莫扎特', '巴黎圣母院', '罗密欧与朱丽叶', '摇滚红与黑'],
    trackIds: ['mozart-assasymphonie'],
    stats: [
      { label: '单曲洗脑抓耳', value: 97 },
      { label: '摇滚电音能量', value: 96 },
      { label: '视觉华丽浪漫', value: 95 },
    ],
  },
  {
    id: 'austro',
    name: '德奥音乐剧',
    enName: 'DEUTSCHSPRACHIGES · WIEN',
    city: '维也纳雷蒙德与荣格剧院',
    badge: '暗黑哲思史诗',
    color: '#FFCA28',
    textColor: '#171717',
    headline: '古典交响底色下的宿命、死神与历史叩问',
    dna: '坐拥维也纳百年交响传统，德奥音乐剧偏爱厚重的历史人物传记与人性暗面。死神可以是迷人的摇滚情人，莫扎特背负着无法摆脱的童年神童阴影。德语硬朗的咬字与宏大管弦乐叠加，自带一股冷冽而庄严的悲剧张力。',
    musicStyle: '维也纳交响化配器、冷峻摇滚鼓点、戏剧张力极强的德语宣叙',
    stageVibe: '象征主义舞美、宿命论哲学思考、严肃深刻且后劲绵长',
    shows: ['伊丽莎白', '莫扎特！', '蝴蝶梦', '吸血鬼之舞'],
    trackIds: ['elisabeth-ich'],
    stats: [
      { label: '交响乐团厚度', value: 96 },
      { label: '暗黑哲思深度', value: 98 },
      { label: '戏剧悲剧后劲', value: 95 },
    ],
  },
];

export interface MusicalQuizQuestion {
  id: string;
  question: string;
  clueTrackId: string;
  clueHint: string;
  options: { id: string; text: string }[];
  correctId: string;
  explanation: string;
}

export const MUSICAL_QUIZ: MusicalQuizQuestion[] = [
  {
    id: 'q1',
    question: '点开音频听 15 秒：多位主角各唱各的词句与旋律，最后叠成气势磅礴的合唱。这属于音乐剧五大引擎中的哪一种？',
    clueTrackId: 'lesmis-oneday',
    clueHint: '听觉线索：《悲惨世界》One Day More 1985 伦敦原卡',
    options: [
      { id: 'a', text: 'I Want Song（渴望之歌）' },
      { id: 'b', text: 'Counterpoint（多声部复调碰撞）' },
      { id: 'c', text: 'Overture（纯器乐序曲）' },
    ],
    correctId: 'b',
    explanation:
      '正是 Counterpoint 多声部复调碰撞！勋伯格把冉阿让、马吕斯、沙威与革命学生的独立动机严丝合缝地叠在同一组和声进行上，一首歌演完五条支线的大战前夜。',
  },
  {
    id: 'q2',
    question: '听听这首开场不久的酒馆宣言：主角用密集说唱宣告自己绝不浪费翻身机会。它在戏剧结构里扮演什么功能？',
    clueTrackId: 'hamilton-myshot',
    clueHint: '听觉线索：《哈密尔顿》My Shot 2015 百老汇原卡',
    options: [
      { id: 'a', text: 'I Want Song：确立主角的核心欲望与行动目标' },
      { id: 'b', text: '11 o’clock Number：散场前十五分钟的压轴收尾' },
      { id: 'c', text: 'Entr’acte：中场休息结束后的纯器乐过场' },
    ],
    correctId: 'a',
    explanation:
      '这就是教科书级的 I Want Song。无论风格是传统百老汇还是嘻哈说唱，只要主角在开场早期把内心最深的渴望亮给观众，整部剧的戏剧发动机就正式点火了。',
  },
  {
    id: 'q3',
    question: '古典急促弦乐直接撞上失真电吉他与撕裂法语摇滚嗓，舞台常采用唱跳分离。这最符合哪块音乐剧版图的标志性风格？',
    clueTrackId: 'mozart-assasymphonie',
    clueHint: '听觉线索：《摇滚莫扎特》L’Assasymphonie 2009 法国原卡',
    options: [
      { id: 'a', text: '纽约百老汇传统爵士歌舞剧' },
      { id: 'b', text: '法语摇滚音乐剧 Comédie Musicale' },
      { id: 'c', text: '伦敦西区维多利亚纯美声轻歌剧' },
    ],
    correctId: 'b',
    explanation:
      '答对了！法语音乐剧极其擅长把巴洛克或历史题材嫁接到现代摇滚与电音上，主唱专注爆发极致的单曲感染力，群舞与特技交由专业舞团完成。',
  },
  {
    id: 'q4',
    question: '为什么音乐剧里同一段旋律常常在下半场突然变慢、变轻、甚至换个人来唱（Reprise）？',
    clueTrackId: 'lesmis-dream',
    clueHint: '听觉线索：《悲惨世界》I Dreamed a Dream 1985 伦敦原卡',
    options: [
      { id: 'a', text: '因为作曲家灵感枯竭，只好直接复用旧段落凑时长' },
      { id: 'b', text: '利用听觉记忆制造时空对比，不靠大段台词也能让情绪瞬间破防' },
      { id: 'c', text: '为了让现场乐池里的乐手可以少翻几页总谱' },
    ],
    correctId: 'b',
    explanation:
      'Reprise 是音乐剧最锋利的情感手术刀。观众大脑早已记住初听那段旋律时的幸福或憧憬，当它在命运崩塌后以残缺慢速的方式回来，巨大的心理落差会瞬间击穿防线。',
  },
];

export interface PlaybillCard {
  id: string;
  show: string;
  showEn: string;
  regionLabel: string;
  vibeTag: string;
  entryLevel: string;
  color: string;
  textColor: string;
  pitch: string;
  trackId: string;
}

export const PLAYBILL_CARDS: PlaybillCard[] = [
  {
    id: 'pb-hamilton',
    show: '哈密尔顿',
    showEn: 'HAMILTON',
    regionLabel: '百老汇 · 2015',
    vibeTag: '嘻哈说唱 × 历史权谋',
    entryLevel: '新手闭眼冲',
    color: '#FFCA28',
    textColor: '#171717',
    pitch: '两万字高密度歌词没有一句废话，用节奏与韵脚把建国史写成热血群像大片。',
    trackId: 'hamilton-opening',
  },
  {
    id: 'pb-lesmis',
    show: '悲惨世界',
    showEn: 'LES MISÉRABLES',
    regionLabel: '伦敦西区 · 1985',
    vibeTag: '全本清唱 × 史诗催泪',
    entryLevel: '必看镇馆之宝',
    color: '#D62828',
    textColor: '#FFFFFF',
    pitch: '如果一生只进一次音乐剧剧场，听完十周年或二十五周年纪念场就会彻底明白什么是史诗。',
    trackId: 'lesmis-oneday',
  },
  {
    id: 'pb-phantom',
    show: '歌剧魅影',
    showEn: 'THE PHANTOM OF THE OPERA',
    regionLabel: '伦敦西区 · 1986',
    vibeTag: '哥特摇滚 × 华丽吊灯',
    entryLevel: '经典入坑首选',
    color: '#1D2D50',
    textColor: '#FFFFFF',
    pitch: '管风琴一响鸡皮疙瘩就起来，把地下迷宫、美声花腔与暗黑浪漫写进几代人的共同记忆。',
    trackId: 'phantom-title',
  },
  {
    id: 'pb-wicked',
    show: '魔法坏女巫',
    showEn: 'WICKED',
    regionLabel: '百老汇 · 2003',
    vibeTag: '双女主成长 × 燃爆高音',
    entryLevel: '爽感天花板',
    color: '#0F8B6D',
    textColor: '#FFFFFF',
    pitch: '颠覆《绿野仙踪》的反派视角，姐妹情谊与冲破偏见的腾空一唱让人全程热血沸腾。',
    trackId: 'wicked-gravity',
  },
  {
    id: 'pb-mozart',
    show: '摇滚莫扎特',
    showEn: "MOZART, L'OPÉRA ROCK",
    regionLabel: '法语摇滚 · 2009',
    vibeTag: '巴洛克电吉他 × 宿敌美学',
    entryLevel: '上头停不下来',
    color: '#FF4D8D',
    textColor: '#FFFFFF',
    pitch: '把古典天才拍成叛逆摇滚巨星，每首单曲都像演唱会主打，视觉与旋律双倍上头。',
    trackId: 'mozart-assasymphonie',
  },
  {
    id: 'pb-elisabeth',
    show: '伊丽莎白',
    showEn: 'ELISABETH',
    regionLabel: '维也纳德奥 · 1992',
    vibeTag: '暗黑宫廷 × 死神宿命',
    entryLevel: '深度剧迷心头好',
    color: '#171717',
    textColor: '#FFCA28',
    pitch: '撕开童话茜茜公主滤镜，用维也纳交响乐讲述灵魂、自由与死神纠缠一生的冷冽寓言。',
    trackId: 'elisabeth-ich',
  },
];
