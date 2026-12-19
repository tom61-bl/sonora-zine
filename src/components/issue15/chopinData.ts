export type ChopinFormId = 'nocturne' | 'waltz' | 'mazurka' | 'etude' | 'ballade';
export type ChopinShelfCategory = 'all' | 'lyrical' | 'dance' | 'dramatic';

export interface ChopinTrack {
  id: string;
  opus: string;
  title: string;
  chineseTitle: string;
  formId: ChopinFormId;
  formLabel: string;
  shelfCategory: Exclude<ChopinShelfCategory, 'all'>;
  pianist: string;
  album: string;
  year: string;
  color: string;
  textColor: string;
  cueTime: string;
  listeningNote: string;
  previewUrl: string;
  artworkUrl: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

export const CHOPIN_TRACKS: Record<string, ChopinTrack> = {
  'nocturne-9-2-rubinstein': {
    id: 'nocturne-9-2-rubinstein',
    opus: 'Op. 9 No. 2',
    title: 'Nocturne in E-Flat Major',
    chineseTitle: '降E大调夜曲',
    formId: 'nocturne',
    formLabel: '夜曲',
    shelfCategory: 'lyrical',
    pianist: 'Arthur Rubinstein · 阿图尔·鲁宾斯坦',
    album: 'Chopin: Nocturnes (RCA)',
    year: '1967',
    color: '#1E2A4A',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 黄金歌唱性触键与从容呼吸',
    listeningNote:
      '鲁宾斯坦弹这首夜曲从不刻意卖弄伤感。左手低音像呼吸平稳的烛火，右手旋律却像美声女高音那样微微拖住高音再滑落，温暖又克制。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/14/c3/0b/14c30ba4-f94e-08d8-d691-f7f045a06064/mzaf_4258878573682678465.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/fa/f7/54/faf7540e-3346-b548-55d8-8617ce707554/dj.hbpmuqwc.jpg/100x100bb.jpg',
    bilibiliQuery: 'Rubinstein Chopin Nocturne Op 9 No 2',
    youtubeQuery: 'Arthur Rubinstein Chopin Nocturne Op 9 No 2',
  },
  'nocturne-27-2-pollini': {
    id: 'nocturne-27-2-pollini',
    opus: 'Op. 27 No. 2',
    title: 'Nocturne in D-Flat Major',
    chineseTitle: '降D大调夜曲',
    formId: 'nocturne',
    formLabel: '夜曲',
    shelfCategory: 'lyrical',
    pianist: 'Maurizio Pollini · 毛里齐奥·波里尼',
    album: 'Chopin: Nocturnes (DG)',
    year: '2005',
    color: '#2B3A67',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 左手六连音摇篮与银色高音',
    listeningNote:
      '肖邦最像月光的夜曲。波里尼用大理石般清透的触键，把左手绵密的六连音托成一层薄雾，让右手三度与六度双音在雾气上方缓缓浮现。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/54/e3/16/54e316ce-d5d3-69a7-04f2-8e83cf83d729/mzaf_18361019223656151325.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/85/81/ca/8581ca88-d131-397e-a481-eca7167205f9/00028947757184.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: 'Pollini Chopin Nocturne Op 27 No 2',
    youtubeQuery: 'Maurizio Pollini Chopin Nocturne Op 27 No 2',
  },
  'etude-10-3-pollini': {
    id: 'etude-10-3-pollini',
    opus: 'Op. 10 No. 3',
    title: 'Étude in E Major "Tristesse"',
    chineseTitle: '离别练习曲',
    formId: 'etude',
    formLabel: '练习曲',
    shelfCategory: 'lyrical',
    pianist: 'Maurizio Pollini · 毛里齐奥·波里尼',
    album: 'Chopin: Études (DG)',
    year: '1972',
    color: '#C96F7B',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 右手小指唱主旋律，内声部切分伴奏',
    listeningNote:
      '肖邦曾说自己从未写过比这更美的旋律。别被温柔表象骗了，演奏者的右手必须同时用外侧手指唱出长线条，再用拇指和食指控制内声部波纹。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/66/3b/1b/663b1b60-3ab6-3f43-0ee4-e3f9f5dd00c7/mzaf_3790363876991463176.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ff/9b/09/ff9b0978-71e2-7969-9b5d-4e03ca397178/00028947950714.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: 'Pollini Chopin Etude Op 10 No 3 Tristesse',
    youtubeQuery: 'Maurizio Pollini Chopin Etude Op 10 No 3',
  },
  'etude-10-12-pollini': {
    id: 'etude-10-12-pollini',
    opus: 'Op. 10 No. 12',
    title: 'Étude in C Minor "Revolutionary"',
    chineseTitle: '革命练习曲',
    formId: 'etude',
    formLabel: '练习曲',
    shelfCategory: 'dramatic',
    pianist: 'Maurizio Pollini · 毛里齐奥·波里尼',
    album: 'Chopin: Études (DG)',
    year: '1972',
    color: '#8E2A3B',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 左手十六分音符狂澜与右手悲愤呐喊',
    listeningNote:
      '1831年肖邦在斯图加特听闻华沙起义失败，左手奔腾不止的十六分音符像掀翻堤岸的暴雨，波里尼1972年这张录音至今仍是力量与清晰度的标杆。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/78/d8/68/78d868b5-87fa-ddf1-ad68-9c13f88374a4/mzaf_15217030450292839040.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ff/9b/09/ff9b0978-71e2-7969-9b5d-4e03ca397178/00028947950714.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: 'Pollini Chopin Revolutionary Etude Op 10 No 12',
    youtubeQuery: 'Maurizio Pollini Chopin Etude Op 10 No 12 Revolutionary',
  },
  'fantaisie-impromptu-horowitz': {
    id: 'fantaisie-impromptu-horowitz',
    opus: 'Op. 66',
    title: 'Fantaisie-Impromptu in C-Sharp Minor',
    chineseTitle: '幻想即兴曲',
    formId: 'etude',
    formLabel: '即兴曲',
    shelfCategory: 'dramatic',
    pianist: 'Vladimir Horowitz · 弗拉基米尔·霍洛维茨',
    album: 'Horowitz: The Last Recording (Sony)',
    year: '1990',
    color: '#D4A24C',
    textColor: '#171717',
    cueTime: '0:00–0:30 · 右手四对左手三的炫技交错',
    listeningNote:
      '肖邦生前藏在抽屉里不愿发表的手稿，却成了后世最受喜爱的名曲之一。右手四个音对左手三个音，在晚年霍洛维茨指下化作丝绸般流动的微光。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/17/d7/72/17d77235-f3e8-0055-899b-123db2107e38/mzaf_8269736262569995387.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Features/a9/8c/90/dj.lhwgejua.jpg/100x100bb.jpg',
    bilibiliQuery: 'Horowitz Chopin Fantaisie Impromptu Op 66',
    youtubeQuery: 'Vladimir Horowitz Chopin Fantaisie Impromptu Op 66',
  },
  'ballade-1-zimerman': {
    id: 'ballade-1-zimerman',
    opus: 'Op. 23',
    title: 'Ballade No. 1 in G Minor',
    chineseTitle: '第一叙事曲',
    formId: 'ballade',
    formLabel: '叙事曲',
    shelfCategory: 'dramatic',
    pianist: 'Krystian Zimerman · 克里斯蒂安·齐默尔曼',
    album: 'Chopin: Ballades - Barcarolle - Fantaisie (DG)',
    year: '1988',
    color: '#1E2A4A',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 那不勒斯六和弦序奏推开悲剧大幕',
    listeningNote:
      '肖邦把叙事曲从声乐诗篇改造成钢琴上的史诗电影。齐默尔曼1988年版开头的缓缓攀升像在暗室里点燃第一根火柴，随后把整段人生卷进狂风。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/85/b2/fd85b275-d4a5-2bb3-33e7-9b8b1bbf6694/mzaf_556450312992482636.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/b5/88/24/b588243d-28ef-f47a-db86-0c752285aaef/00028942309029.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: 'Zimerman Chopin Ballade No 1 Op 23',
    youtubeQuery: 'Krystian Zimerman Chopin Ballade No 1 Op 23',
  },
  'polonaise-53-blechacz': {
    id: 'polonaise-53-blechacz',
    opus: 'Op. 53',
    title: 'Polonaise in A-Flat Major "Heroic"',
    chineseTitle: '英雄波兰舞曲',
    formId: 'ballade',
    formLabel: '波兰舞曲',
    shelfCategory: 'dramatic',
    pianist: 'Rafał Blechacz · 拉法尔·布雷哈奇',
    album: 'Chopin: Polonaises (DG)',
    year: '2013',
    color: '#B87D2B',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 波兰骑士团的威严仪仗与切分重音',
    listeningNote:
      '波兰本土肖赛金奖得主布雷哈奇的演奏带着天然的贵族挺拔感。三拍子里沉重的步伐与华丽滚奏，让一台钢琴响出整支骑兵仪仗的荣耀。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4f/4c/e1/4f4ce1ec-8715-0eec-249a-ed9e9833f54c/mzaf_16113162076709188176.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/81/0e/a0810e19-77d4-fbc1-86b4-47d7e2ebb795/00028947912729.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: 'Blechacz Chopin Polonaise Op 53 Heroic',
    youtubeQuery: 'Rafal Blechacz Chopin Polonaise Op 53 Heroic',
  },
  'prelude-28-15-argerich': {
    id: 'prelude-28-15-argerich',
    opus: 'Op. 28 No. 15',
    title: 'Prelude in D-Flat Major "Raindrop"',
    chineseTitle: '雨滴前奏曲',
    formId: 'nocturne',
    formLabel: '前奏曲',
    shelfCategory: 'lyrical',
    pianist: 'Martha Argerich · 玛塔·阿格里奇',
    album: 'Chopin: Préludes & Piano Sonata No. 2 (DG)',
    year: '1977',
    color: '#3D5A80',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 持续滴落的降A音与马略卡岛冬雨',
    listeningNote:
      '1838年冬天肖邦与乔治·桑滞留马略卡岛修道院，屋檐积水滴答不停。阿格里奇让那个反复敲击的降A音从温柔雨丝慢慢浸透成沉重阴云。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/07/02/b6/0702b62c-72d6-deca-209c-3c784150f694/mzaf_16284562048016110958.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/72/d5/c6/72d5c6eb-abd9-6bbb-f804-91f989118201/16UMGIM27275.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: 'Argerich Chopin Prelude Op 28 No 15 Raindrop',
    youtubeQuery: 'Martha Argerich Chopin Prelude Op 28 No 15 Raindrop',
  },
  'waltz-64-2-rubinstein': {
    id: 'waltz-64-2-rubinstein',
    opus: 'Op. 64 No. 2',
    title: 'Waltz in C-Sharp Minor',
    chineseTitle: '升C小调圆舞曲',
    formId: 'waltz',
    formLabel: '圆舞曲',
    shelfCategory: 'dance',
    pianist: 'Arthur Rubinstein · 阿图尔·鲁宾斯坦',
    album: 'Chopin: Waltzes & Impromptus (RCA)',
    year: '1963',
    color: '#C96F7B',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 巴黎沙龙里的微醺旋转与叹息',
    listeningNote:
      '肖邦的圆舞曲从来给灵魂跳舞，而非给舞厅伴奏。鲁宾斯坦用轻轻上挑的三拍子，把升C小调的优雅忧愁和忽然加速的八分音符织成晚礼服的裙摆。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/6e/60/b9/6e60b93d-fb14-66ca-109c-3cc6a096a4fc/mzaf_14453111118139595712.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Features/bc/ad/3b/dj.mpaqrght.jpg/100x100bb.jpg',
    bilibiliQuery: 'Rubinstein Chopin Waltz Op 64 No 2',
    youtubeQuery: 'Arthur Rubinstein Chopin Waltz Op 64 No 2',
  },
  'mazurka-17-4-horowitz': {
    id: 'mazurka-17-4-horowitz',
    opus: 'Op. 17 No. 4',
    title: 'Mazurka in A Minor',
    chineseTitle: 'A小调玛祖卡',
    formId: 'mazurka',
    formLabel: '玛祖卡',
    shelfCategory: 'dance',
    pianist: 'Vladimir Horowitz · 弗拉基米尔·霍洛维茨',
    album: 'Vladimir Horowitz - The Last Romantic (DG)',
    year: '1985',
    color: '#D4A24C',
    textColor: '#171717',
    cueTime: '0:00–0:30 · 悬而未决的和弦与二三拍波兰乡愁',
    listeningNote:
      '这是肖邦最私密的日记本。霍洛维茨在81岁录下这一版，左手低音像远方村庄传来的风笛长音，右手在第二、三拍上欲言又止地停顿。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7d/d2/60/7dd260ed-3ceb-bd04-5d1b-be39e1529297/mzaf_10578026959228082849.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/40/b6/d4/40b6d4de-7eb6-92e2-5fd0-70e39575d948/00028941904522.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: 'Horowitz Chopin Mazurka Op 17 No 4',
    youtubeQuery: 'Vladimir Horowitz Chopin Mazurka Op 17 No 4',
  },
  'scherzo-2-rubinstein': {
    id: 'scherzo-2-rubinstein',
    opus: 'Op. 31',
    title: 'Scherzo No. 2 in B-Flat Minor',
    chineseTitle: '第二谐谑曲',
    formId: 'ballade',
    formLabel: '谐谑曲',
    shelfCategory: 'dance',
    pianist: 'Arthur Rubinstein · 阿图尔·鲁宾斯坦',
    album: 'Chopin: Ballades, Scherzi, Tarantelle (RCA)',
    year: '1959',
    color: '#1E2A4A',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 暗处低语的三连音与雷霆般的强音问答',
    listeningNote:
      '舒曼曾把这首曲子比作拜伦的诗，温柔与嘲讽在几秒钟内翻脸。开头极轻的低音三连音像黑夜里的试探，紧接着两个震耳欲聋的和弦破门而入。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/de/15/95/de15951e-7f00-a5c5-1c48-bc0348569109/mzaf_6022615072258282141.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Features/f8/83/45/dj.iwewwrti.jpg/100x100bb.jpg',
    bilibiliQuery: 'Rubinstein Chopin Scherzo No 2 Op 31',
    youtubeQuery: 'Arthur Rubinstein Chopin Scherzo No 2 Op 31',
  },
  'nocturne-9-2-ashkenazy': {
    id: 'nocturne-9-2-ashkenazy',
    opus: 'Op. 9 No. 2 (对照版)',
    title: 'Nocturne in E-Flat Major',
    chineseTitle: '降E大调夜曲 · 阿什肯纳齐版',
    formId: 'nocturne',
    formLabel: '大师对照',
    shelfCategory: 'lyrical',
    pianist: 'Vladimir Ashkenazy · 弗拉基米尔·阿什肯纳齐',
    album: 'Essential Chopin (Decca)',
    year: '1983',
    color: '#6B4E71',
    textColor: '#F8F4EC',
    cueTime: '0:00–0:30 · 更饱满的延音踏板与俄派浓墨抒情',
    listeningNote:
      '拿这一版和鲁宾斯坦并排听，立刻就能听出两位大师的呼吸差异。阿什肯纳齐把踏板踩得更深、速度更沉缓，给同样的旋律罩上一层丝绒夜色。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/64/69/5e/64695e0e-8703-4475-6aae-e43966f31cb0/mzaf_15484939720264876518.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b4/f1/93/b4f19381-422f-347b-d236-ba3d40eb9e91/06UMGIM65837.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: 'Ashkenazy Chopin Nocturne Op 9 No 2',
    youtubeQuery: 'Vladimir Ashkenazy Chopin Nocturne Op 9 No 2',
  },
};

export const CHOPIN_TRACK_ORDER: string[] = [
  'nocturne-9-2-rubinstein',
  'nocturne-27-2-pollini',
  'etude-10-3-pollini',
  'etude-10-12-pollini',
  'fantaisie-impromptu-horowitz',
  'ballade-1-zimerman',
  'polonaise-53-blechacz',
  'prelude-28-15-argerich',
  'waltz-64-2-rubinstein',
  'mazurka-17-4-horowitz',
  'scherzo-2-rubinstein',
  'nocturne-9-2-ashkenazy',
];

export interface ChopinFormInfo {
  id: ChopinFormId;
  name: string;
  enName: string;
  meter: string;
  accentBeats: number[]; // 1-indexed beats that receive emphasis
  totalBeats: number;
  tagline: string;
  color: string;
  textColor: string;
  scene: string;
  howToListen: string;
  trackId: string;
}

export const CHOPIN_FORMS: ChopinFormInfo[] = [
  {
    id: 'nocturne',
    name: '夜曲',
    enName: 'NOCTURNE',
    meter: '12/8 或 6/8',
    accentBeats: [1],
    totalBeats: 4,
    tagline: '钢琴模仿意大利歌剧女高音的深夜叹息',
    color: '#1E2A4A',
    textColor: '#F8F4EC',
    scene: '巴黎烛光沙龙的午夜，窗外刚停过一阵小雨，普莱耶尔钢琴的羊毛槌轻轻落下。',
    howToListen:
      '盯住左手大跨度分解和弦铺出的柔和海浪，右手旋律里那些细碎的颤音与倚音，全是从贝利尼歌剧咏叹调借来的呼吸装饰。',
    trackId: 'nocturne-9-2-rubinstein',
  },
  {
    id: 'waltz',
    name: '圆舞曲',
    enName: 'WALTZ',
    meter: '3/4 拍 · 第一拍重心',
    accentBeats: [1],
    totalBeats: 3,
    tagline: '脱下舞鞋，专为灵魂旋转的沙龙华尔兹',
    color: '#C96F7B',
    textColor: '#F8F4EC',
    scene: '罗斯柴尔德夫人的客厅，水晶吊灯晃动，却没人真的起身跳舞，所有人都在静听琴键打转。',
    howToListen:
      '左手稳稳落在第一拍低音，二三拍轻盈托起（嘣-恰-恰），右手却故意把乐句拉长或忽然加速，制造出微笑中带着一丝失落的眩晕。',
    trackId: 'waltz-64-2-rubinstein',
  },
  {
    id: 'mazurka',
    name: '玛祖卡',
    enName: 'MAZURKA',
    meter: '3/4 拍 · 第二或第三拍反常重音',
    accentBeats: [2, 3],
    totalBeats: 3,
    tagline: '流亡巴黎的波兰游子，写给故乡泥土的私密日记',
    color: '#D4A24C',
    textColor: '#171717',
    scene: '华沙郊外村庄的秋收酒馆，靴跟在木地板上用力一顿，带着一点倔强与微醺。',
    howToListen:
      '同样是三拍子，玛祖卡把重音故意甩到第二拍或第三拍，还会拉长第一拍的附点。只要听到一种“踉跄又迷人”的波兰乡愁摇曳，十有八九就是它。',
    trackId: 'mazurka-17-4-horowitz',
  },
  {
    id: 'etude',
    name: '练习曲',
    enName: 'ÉTUDE',
    meter: '高速跑动 · 单一技术极限',
    accentBeats: [1, 3],
    totalBeats: 4,
    tagline: '把枯燥手指体操变成惊心动魄的音乐会诗篇',
    color: '#8E2A3B',
    textColor: '#F8F4EC',
    scene: '在肖邦之前，练习曲只属于琴童的枯燥作业；肖邦用27首练习曲证明，每一种手指折磨都能长出风暴与眼泪。',
    howToListen:
      '听出那条从头到尾绝不松懈的织体引擎——比如《革命》左手永不停歇的十六分音符狂流，所有戏剧张力都建立在这种近乎残酷的专注上。',
    trackId: 'etude-10-12-pollini',
  },
  {
    id: 'ballade',
    name: '叙事曲',
    enName: 'BALLADE',
    meter: '6/4 或 6/8 · 史诗级长篇结构',
    accentBeats: [1, 4],
    totalBeats: 6,
    tagline: '十分钟演完一部波兰民族与个人命运的悲剧电影',
    color: '#2B3A67',
    textColor: '#F8F4EC',
    scene: '受波兰诗人密茨凯维奇史诗启发，肖邦亲手发明了“器乐叙事曲”，在八十八个黑白键上塞进整部交响戏剧。',
    howToListen:
      '留意情绪的剧烈起落：从低声吟诵般的序奏出发，经历温柔回忆、猛烈冲突，最后往往在令人窒息的急速尾声中轰然坠落。',
    trackId: 'ballade-1-zimerman',
  },
];

export interface ChopinQuizQuestion {
  id: string;
  clueTrackId: string;
  question: string;
  clueHint: string;
  correctId: ChopinFormId;
  options: { id: ChopinFormId; text: string }[];
  explanation: string;
}

export const CHOPIN_QUIZ: ChopinQuizQuestion[] = [
  {
    id: 'q1',
    clueTrackId: 'nocturne-27-2-pollini',
    question: '听这段左手绵密摇曳、右手高音像歌剧花腔般浮在月光里的录音，它属于哪种体裁？',
    clueHint: '留意左手持续起伏的六连音伴奏，以及右手如丝绸般缓缓拉长的歌唱线条。',
    correctId: 'nocturne',
    options: [
      { id: 'nocturne', text: '夜曲 Nocturne' },
      { id: 'mazurka', text: '玛祖卡 Mazurka' },
      { id: 'etude', text: '练习曲 Étude' },
      { id: 'ballade', text: '叙事曲 Ballade' },
    ],
    explanation:
      '这是波里尼演奏的《降D大调夜曲 Op.27 No.2》。左手宽广分解和弦配合右手美声歌唱线条，正是肖邦夜曲最经典的听觉签名。',
  },
  {
    id: 'q2',
    clueTrackId: 'mazurka-17-4-horowitz',
    question: '这段三拍子钢琴曲的重音总爱落在第二拍或第三拍，听起来欲言又止、带着淡淡乡愁，它是？',
    clueHint: '试着跟着数 1-2-3，你会发现重音并不老实待在第一拍，而是略带摇晃地停在后面。',
    correctId: 'mazurka',
    options: [
      { id: 'nocturne', text: '夜曲 Nocturne' },
      { id: 'mazurka', text: '玛祖卡 Mazurka' },
      { id: 'etude', text: '练习曲 Étude' },
      { id: 'ballade', text: '叙事曲 Ballade' },
    ],
    explanation:
      '这是霍洛维茨晚年录制的《A小调玛祖卡 Op.17 No.4》。二三拍反常重音加上悬空感极强的和声，让玛祖卡成为肖邦最像私人日记的波兰舞曲。',
  },
  {
    id: 'q3',
    clueTrackId: 'etude-10-12-pollini',
    question: '开头一声骤雷般的属九和弦，紧接着左手掀起永不停歇的十六分音符巨浪，这是哪种体裁？',
    clueHint: '全曲死死咬住同一种极高难度的左手跑动技术，却爆发出惊人的悲愤戏剧性。',
    correctId: 'etude',
    options: [
      { id: 'nocturne', text: '夜曲 Nocturne' },
      { id: 'mazurka', text: '玛祖卡 Mazurka' },
      { id: 'etude', text: '练习曲 Étude' },
      { id: 'ballade', text: '叙事曲 Ballade' },
    ],
    explanation:
      '这是波里尼演奏的《革命练习曲 Op.10 No.12》。肖邦把专门磨炼左手灵活性与耐力的技术课题，写成了对华沙沦陷最炽热的抗议。',
  },
  {
    id: 'q4',
    clueTrackId: 'ballade-1-zimerman',
    question: '开篇像说书人缓缓抬起头，在沉默与低回和弦里推开一部宏大悲剧的序幕，这是？',
    clueHint: '它既不跳三拍子舞步，也不执着单一手指跑动，而是用史诗长篇叙事的呼吸展开。',
    correctId: 'ballade',
    options: [
      { id: 'nocturne', text: '夜曲 Nocturne' },
      { id: 'mazurka', text: '玛祖卡 Mazurka' },
      { id: 'etude', text: '练习曲 Étude' },
      { id: 'ballade', text: '叙事曲 Ballade' },
    ],
    explanation:
      '这是齐默尔曼1988年录制的《G小调第一叙事曲 Op.23》。短短几秒的慢速攀升序奏，就足以把听众拉进波兰史诗的苍凉大幕。',
  },
];

export interface SalonVinylCard {
  id: string;
  trackId: string;
  badge: string;
  title: string;
  pianistShort: string;
  labelYear: string;
  reason: string;
  accent: string;
}

export const SALON_VINYLS: SalonVinylCard[] = [
  {
    id: 'vinyl-rubinstein-nocturnes',
    trackId: 'nocturne-9-2-rubinstein',
    badge: '黄金人声触键',
    title: 'Chopin: Nocturnes',
    pianistShort: 'Arthur Rubinstein',
    labelYear: 'RCA · 1967',
    reason: '听懂“肖邦式歌唱”的入门圣经，温暖、高贵，毫无矫揉造作。',
    accent: '#1E2A4A',
  },
  {
    id: 'vinyl-pollini-etudes',
    trackId: 'etude-10-12-pollini',
    badge: '现代技术坐标',
    title: 'Chopin: Études Op.10 & 25',
    pianistShort: 'Maurizio Pollini',
    labelYear: 'DG · 1972',
    reason: '半个世纪来难以逾越的练习曲标杆，每一颗高速音符都像激光雕刻。',
    accent: '#8E2A3B',
  },
  {
    id: 'vinyl-zimerman-ballades',
    trackId: 'ballade-1-zimerman',
    badge: '史诗架构巅峰',
    title: 'Chopin: 4 Ballades',
    pianistShort: 'Krystian Zimerman',
    labelYear: 'DG · 1988',
    reason: '把四首叙事曲弹成四部银幕大片，张力精密到令人屏息。',
    accent: '#2B3A67',
  },
  {
    id: 'vinyl-argerich-preludes',
    trackId: 'prelude-28-15-argerich',
    badge: '炽烈直觉美学',
    title: 'Chopin: 24 Préludes',
    pianistShort: 'Martha Argerich',
    labelYear: 'DG · 1977',
    reason: '火与冰同框的马略卡雨夜，一听就会被她敏锐的呼吸吸进去。',
    accent: '#3D5A80',
  },
  {
    id: 'vinyl-horowitz-last',
    trackId: 'mazurka-17-4-horowitz',
    badge: '末代浪漫幻彩',
    title: 'The Last Romantic',
    pianistShort: 'Vladimir Horowitz',
    labelYear: 'DG · 1985',
    reason: '八旬老将独一无二的色彩魔法，把玛祖卡的叹息弹进骨髓。',
    accent: '#D4A24C',
  },
  {
    id: 'vinyl-blechacz-polonaises',
    trackId: 'polonaise-53-blechacz',
    badge: '波兰本土正统',
    title: 'Chopin: Polonaises',
    pianistShort: 'Rafał Blechacz',
    labelYear: 'DG · 2013',
    reason: '2005年肖赛全满贯得主，重现波兰舞曲最挺拔的骑士骨骼。',
    accent: '#C96F7B',
  },
];
