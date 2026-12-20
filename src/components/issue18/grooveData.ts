export type GrooveRegionId = 'west-africa' | 'cuba-salsa' | 'brazil-south' | 'jamaica-fusion';

export interface GrooveTrack {
  id: string;
  title: string;
  chineseTitle: string;
  artist: string;
  year: string;
  album: string;
  regionId: GrooveRegionId;
  regionLabel: string;
  rhythmTag: string;
  bpm: number;
  cueTime: string;
  listeningNote: string;
  previewUrl: string;
  artworkUrl: string;
  color: string;
  textColor: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

export const GROOVE_TRACKS: Record<string, GrooveTrack> = {
  'fela-zombie': {
    id: 'fela-zombie',
    title: 'Zombie',
    chineseTitle: '行尸走肉',
    artist: 'Fela Kuti',
    year: '1976',
    album: 'Zombie',
    regionId: 'west-africa',
    regionLabel: '西非阿弗洛节拍',
    rhythmTag: 'Afrobeat · 呼应式复节奏',
    bpm: 118,
    cueTime: '00:00–00:30 · 军号齐奏与切分鼓点',
    listeningNote:
      '托尼·艾伦的架子鼓把底鼓和踩镲拆成错落咬合的齿轮，萨克斯风与人声像广场游行般一呼一应，十几分钟的律动越滚越热。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/02/af/1f/02af1f27-97c5-2592-302d-6e7f716f8a0b/mzaf_3361936751477078986.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6b/aa/9b/6baa9b5e-d508-63ac-7327-e29043205984/720841206194_Cover.jpg/100x100bb.jpg',
    color: '#9B2226',
    textColor: '#FAF3E3',
    bilibiliQuery: 'Fela Kuti Zombie live',
    youtubeQuery: 'Fela Kuti Zombie official audio',
  },
  'youssou-7seconds': {
    id: 'youssou-7seconds',
    title: '7 Seconds (Duet With Neneh Cherry)',
    chineseTitle: '七秒钟',
    artist: "Youssou N'Dour & Neneh Cherry",
    year: '1994',
    album: 'The Guide (Wommat)',
    regionId: 'west-africa',
    regionLabel: '塞内加尔姆巴拉克斯',
    rhythmTag: 'Mbalax · 沙巴尔鼓脉冲',
    bpm: 75,
    cueTime: '00:05–00:30 · 沃洛夫语高音与缓慢脉冲',
    listeningNote:
      '恩杜尔把达喀尔街头急促的沙巴尔手鼓放慢成深沉呼吸，沃洛夫语、法语与英语在同一条低音线上自然交汇。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b8/f0/44/b8f0447b-a6fd-0d07-0865-015cf3219021/mzaf_8299834836992802727.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music/cc/9c/b6/mzi.xjgugmig.jpg/100x100bb.jpg',
    color: '#009B72',
    textColor: '#FAF3E3',
    bilibiliQuery: 'Youssou NDour Neneh Cherry 7 Seconds',
    youtubeQuery: 'Youssou NDour Neneh Cherry 7 Seconds official',
  },
  'bvsc-chan-chan': {
    id: 'bvsc-chan-chan',
    title: 'Chan Chan',
    chineseTitle: '昌昌',
    artist: 'Buena Vista Social Club',
    year: '1997',
    album: 'Buena Vista Social Club',
    regionId: 'cuba-salsa',
    regionLabel: '古巴颂乐',
    rhythmTag: 'Son Cubano · 2-3 克拉维',
    bpm: 84,
    cueTime: '00:00–00:30 · 特雷斯琴与低音提琴切分',
    listeningNote:
      '四组和弦循环往复，特雷斯六弦琴拨出阳光晒过的木质脆响，邦戈鼓顺着隐形克拉维骨架轻推着脚步往前晃。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6e/c3/0c/6ec30c1a-0458-6ecf-9c9d-8cefa4e45714/mzaf_13929773776901713828.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/93/8b/5a938b3e-a74d-9c8b-dcf1-c9c1f83498da/4050538455618.jpg/100x100bb.jpg',
    color: '#F77F00',
    textColor: '#1B1714',
    bilibiliQuery: 'Buena Vista Social Club Chan Chan live',
    youtubeQuery: 'Buena Vista Social Club Chan Chan official',
  },
  'tito-oye-como-va': {
    id: 'tito-oye-como-va',
    title: 'Oye Cómo Va',
    chineseTitle: '听听这律动',
    artist: 'Tito Puente',
    year: '1963',
    album: 'The Latin World Of Tito Puente',
    regionId: 'cuba-salsa',
    regionLabel: '曼波与恰恰',
    rhythmTag: 'Cha-cha-chá · 蒂姆巴莱斯鼓',
    bpm: 126,
    cueTime: '00:00–00:30 · 长笛领奏与金属双鼓敲击',
    listeningNote:
      '蒂托·普恩特站在东哈莱姆舞厅中央猛敲金属双鼓，干脆的鼓边击打与长笛短句来回抛球，整间大厅立刻热得发烫。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0f/76/b9/0f76b9a9-31a1-e25d-5a57-7b39aa2d1928/mzaf_14463785038631714464.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/a3/9f/a3/a39fa3f5-797e-33a7-94ff-b25fe0fa89e1/18CRGIM08617.rgb.jpg/100x100bb.jpg',
    color: '#9B2226',
    textColor: '#FAF3E3',
    bilibiliQuery: 'Tito Puente Oye Como Va',
    youtubeQuery: 'Tito Puente Oye Como Va original 1963',
  },
  'celia-carnaval': {
    id: 'celia-carnaval',
    title: 'La Vida Es un Carnaval',
    chineseTitle: '人生如狂欢节',
    artist: 'Celia Cruz',
    year: '1998',
    album: 'La Vida Es un Carnaval: Baile Total',
    regionId: 'cuba-salsa',
    regionLabel: '萨尔萨狂欢',
    rhythmTag: 'Salsa · 铜管爆发与三二拍',
    bpm: 104,
    cueTime: '00:00–00:30 · 小号齐鸣与阿苏卡尔式呼喊',
    listeningNote:
      '萨尔萨女王把苦涩唱成热烈的街头庆典，钢琴蒙图诺反复切入正拍缝隙，铜管群像礼花一样在副歌齐齐炸开。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6f/f9/2e/6ff92e11-47b3-8084-6a42-bb3efbf11d1d/mzaf_3007570206376941106.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/22/3b/1a223bd0-2620-fdbf-c561-f1aee5cee9eb/00602567162544.rgb.jpg/100x100bb.jpg',
    color: '#F77F00',
    textColor: '#1B1714',
    bilibiliQuery: 'Celia Cruz La Vida Es Un Carnaval',
    youtubeQuery: 'Celia Cruz La Vida Es Un Carnaval official',
  },
  'getz-ipanema': {
    id: 'getz-ipanema',
    title: 'The Girl from Ipanema',
    chineseTitle: '伊帕内玛女孩',
    artist: 'Stan Getz & João Gilberto',
    year: '1964',
    album: 'Getz/Gilberto',
    regionId: 'brazil-south',
    regionLabel: '巴西波萨诺瓦',
    rhythmTag: 'Bossa Nova · 尼龙弦切分',
    bpm: 130,
    cueTime: '00:00–00:30 · 吉他拇指低音与微醺女声',
    listeningNote:
      '若昂·吉尔贝托把里约街头震耳的桑巴鼓队缩进一把尼龙弦吉他，大拇指稳守低音，其余四指在缝隙里轻轻摇曳。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/3b/27/e93b2721-7cac-6bdf-99ff-3a8d82bfb047/mzaf_5923480656059840825.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/54/04/b8/5404b8fd-3dbf-9fe1-0513-4611c4dec84e/06UMGIM14182.rgb.jpg/100x100bb.jpg',
    color: '#009B72',
    textColor: '#FAF3E3',
    bilibiliQuery: 'Stan Getz Joao Gilberto Girl from Ipanema',
    youtubeQuery: 'Stan Getz Joao Gilberto The Girl from Ipanema',
  },
  'jobim-wave': {
    id: 'jobim-wave',
    title: 'Wave',
    chineseTitle: '海浪',
    artist: 'Antônio Carlos Jobim',
    year: '1967',
    album: 'Wave',
    regionId: 'brazil-south',
    regionLabel: '巴西波萨诺瓦',
    rhythmTag: 'Bossa Nova · 爵士七和弦摇曳',
    bpm: 136,
    cueTime: '00:00–00:30 · 钢琴滑音与长号温柔铺底',
    listeningNote:
      '若宾用大七和弦与半音下行描绘科帕卡巴纳海面的碎光，鼓刷贴着军鼓皮轻擦，像赤脚踩在午后微凉的湿沙上。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/83/ba/5d/83ba5d49-7653-0bef-b8c3-9f6ab7860845/mzaf_2858694914923001373.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f9/4d/d3/f94dd36b-5729-9d63-7a1c-30c4a0b5fb98/14UMGIM16954.rgb.jpg/100x100bb.jpg',
    color: '#009B72',
    textColor: '#FAF3E3',
    bilibiliQuery: 'Antonio Carlos Jobim Wave 1967',
    youtubeQuery: 'Antonio Carlos Jobim Wave official',
  },
  'piazzolla-libertango': {
    id: 'piazzolla-libertango',
    title: 'Libertango',
    chineseTitle: '自由探戈',
    artist: 'Astor Piazzolla',
    year: '1974',
    album: 'Ritratto di Astor Piazzolla, Vol. 2',
    regionId: 'brazil-south',
    regionLabel: '阿根廷新探戈',
    rhythmTag: 'Nuevo Tango · 3+3+2 锋利切分',
    bpm: 138,
    cueTime: '00:00–00:30 · 班多钮手风琴与弦乐急冲',
    listeningNote:
      '皮亚佐拉把传统舞厅探戈拆成锋利的 3+3+2 切分重音，班多钮手风琴风箱猛推时带着冷峻金属光泽，紧张得让人屏息。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d7/db/e7/d7dbe7aa-6337-37bb-1254-8e69c8403591/mzaf_7347667849899081498.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/ae/3a/47/ae3a4776-ebb8-dbef-f2f1-d1cb04647ef8/8034125841035.jpg/100x100bb.jpg',
    color: '#9B2226',
    textColor: '#FAF3E3',
    bilibiliQuery: 'Astor Piazzolla Libertango 1974',
    youtubeQuery: 'Astor Piazzolla Libertango original 1974',
  },
  'marley-could-you-be-loved': {
    id: 'marley-could-you-be-loved',
    title: 'Could You Be Loved',
    chineseTitle: '你可愿被爱',
    artist: 'Bob Marley & The Wailers',
    year: '1980',
    album: 'Uprising',
    regionId: 'jamaica-fusion',
    regionLabel: '牙买加雷鬼',
    rhythmTag: 'Reggae · 反拍切分与重低音',
    bpm: 103,
    cueTime: '00:00–00:30 · 贝斯弹跳与吉他反拍脆切',
    listeningNote:
      '电吉他只在每个弱拍缝隙干脆地削出一记短音，把正拍大方让给厚实贝斯和底鼓，这种留白反而让肩膀忍不住跟着点。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/82/fc/99/82fc998e-d1ed-c2a6-4642-1d907e6a12d8/mzaf_14571973186305665956.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/80/61/a5/8061a5cc-3372-7679-7396-e42e86041d21/15UMGIM05274.rgb.jpg/100x100bb.jpg',
    color: '#F77F00',
    textColor: '#1B1714',
    bilibiliQuery: 'Bob Marley Could You Be Loved',
    youtubeQuery: 'Bob Marley Could You Be Loved official',
  },
  'burna-last-last': {
    id: 'burna-last-last',
    title: 'Last Last',
    chineseTitle: '到头来',
    artist: 'Burna Boy',
    year: '2022',
    album: 'Love, Damini',
    regionId: 'west-africa',
    regionLabel: '当代非洲流行',
    rhythmTag: 'Afrofusion · 日志鼓与切分摇摆',
    bpm: 88,
    cueTime: '00:00–00:30 · 人声采样切片与弹性鼓点',
    listeningNote:
      '尼日利亚新生代把千禧年节奏布鲁斯采样缝进当代西非鼓组，沙锤细碎铺底，底鼓踩出松弛却极具推进感的现代舞池律动。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/42/c0/0f/42c00f8b-fff6-2529-70c3-861c21143c0a/mzaf_2842108628707526245.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ca/eb/31/caeb3173-eaf0-0cd5-65ea-585adfe312ba/075679745156.jpg/100x100bb.jpg',
    color: '#009B72',
    textColor: '#FAF3E3',
    bilibiliQuery: 'Burna Boy Last Last',
    youtubeQuery: 'Burna Boy Last Last official',
  },
  'wizkid-essence': {
    id: 'wizkid-essence',
    title: 'Essence (feat. Tems)',
    chineseTitle: '纯粹',
    artist: 'Wizkid',
    year: '2020',
    album: 'Made In Lagos',
    regionId: 'west-africa',
    regionLabel: '当代非洲流行',
    rhythmTag: 'Afrobeats · 拉各斯丝滑切分',
    bpm: 104,
    cueTime: '00:00–00:30 · 温润电钢琴与轻巧鼓边',
    listeningNote:
      '拉各斯夜风吹进全球流行榜单的标志性单曲。鼓边敲出轻盈的西非五拍轮廓，电钢琴与慵懒女声把躁动熬成了丝绒质感。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b3/dc/ba/b3dcba73-7f33-9abe-089c-73557a6dcb54/mzaf_16412591162283722395.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b0/09/8e/b0098ed0-ef53-f2b5-386a-c8e6181f3c8a/886448775256.jpg/100x100bb.jpg',
    color: '#009B72',
    textColor: '#FAF3E3',
    bilibiliQuery: 'Wizkid Essence Tems',
    youtubeQuery: 'Wizkid Essence feat Tems official',
  },
  'santana-black-magic': {
    id: 'santana-black-magic',
    title: 'Black Magic Woman / Gypsy Queen',
    chineseTitle: '黑魔法女郎',
    artist: 'Santana',
    year: '1970',
    album: 'Abraxas',
    regionId: 'jamaica-fusion',
    regionLabel: '拉丁摇滚跨界',
    rhythmTag: 'Latin Rock · 康加鼓撞击电吉他',
    bpm: 124,
    cueTime: '00:00–00:30 · 滚烫康加鼓与迷幻长延音',
    listeningNote:
      '卡洛斯·桑塔纳把古巴康加鼓和铁铃直接搬上旧金山摇滚舞台，电吉他长延音在滚烫的手鼓浪潮里盘旋升空。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/92/6d/69/926d691a-5811-3500-1757-2553e0cc212b/mzaf_12276019040190466737.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/30/03/7f/30037fd6-3292-1806-c806-5341391c9aac/886444593038.jpg/100x100bb.jpg',
    color: '#9B2226',
    textColor: '#FAF3E3',
    bilibiliQuery: 'Santana Black Magic Woman live',
    youtubeQuery: 'Santana Black Magic Woman Abraxas',
  },
};

export const GROOVE_TRACK_ORDER: string[] = [
  'fela-zombie',
  'youssou-7seconds',
  'bvsc-chan-chan',
  'tito-oye-como-va',
  'celia-carnaval',
  'getz-ipanema',
  'jobim-wave',
  'piazzolla-libertango',
  'marley-could-you-be-loved',
  'burna-last-last',
  'wizkid-essence',
  'santana-black-magic',
];

export const REGION_FILTERS: { id: 'all' | GrooveRegionId; label: string }[] = [
  { id: 'all', label: '全部 12 首' },
  { id: 'west-africa', label: '西非与非洲流行' },
  { id: 'cuba-salsa', label: '古巴与萨尔萨' },
  { id: 'brazil-south', label: '巴西与阿根廷' },
  { id: 'jamaica-fusion', label: '牙买加与拉丁摇滚' },
];

export type RhythmPatternId = 'poly-3v2' | 'son-clave' | 'bossa-nova' | 'reggae-offbeat';

export interface RhythmPatternSpec {
  id: RhythmPatternId;
  shortLabel: string;
  title: string;
  origin: string;
  steps: number;
  defaultBpm: number;
  outerLabel: string;
  innerLabel: string;
  outerHits: number[];
  innerHits: number[];
  altOuterLabel?: string;
  altOuterHits?: number[];
  story: string;
  referenceTrackIds: string[];
}

export const RHYTHM_PATTERNS: RhythmPatternSpec[] = [
  {
    id: 'poly-3v2',
    shortLabel: '3 vs 2 西非复节奏',
    title: '三打二：两条时间线在同一圆环里咬合',
    origin: '西非约鲁巴与埃维鼓乐',
    steps: 12,
    defaultBpm: 112,
    outerLabel: '外环 · 3 拍循环（铜铃 / 高音鼓）',
    innerLabel: '内环 · 2 拍循环（低音底鼓）',
    outerHits: [0, 4, 8],
    innerHits: [0, 6],
    story:
      '同一段 12 等分圆环里，外环每 4 格敲一次形成三连脉动，内环每 6 格落一次稳住两拍重心。两者在第 1 格重合，中间错开拉扯，耳朵能在三拍舞步与二拍行进之间自由切换。',
    referenceTrackIds: ['fela-zombie', 'youssou-7seconds'],
  },
  {
    id: 'son-clave',
    shortLabel: 'Son Clave 克拉维',
    title: '五记木棒敲出拉丁世界的隐形脊椎',
    origin: '古巴哈瓦那与东哈莱姆',
    steps: 16,
    defaultBpm: 96,
    outerLabel: '外环 · 3-2 克拉维（前松后紧五击）',
    innerLabel: '内环 · 低音提琴 Tumbao 切分',
    outerHits: [0, 3, 6, 10, 12],
    innerHits: [3, 6, 11, 14],
    altOuterLabel: '外环 · 2-3 克拉维（前紧后松五击）',
    altOuterHits: [2, 4, 8, 11, 14],
    story:
      '两根硬木棒在两小节十六格里只敲五下，却决定了整支萨尔萨乐队的呼吸方向。你可以随时切换 3-2 与 2-3 两种排布，观察重音怎样从前半环倒向后半环。',
    referenceTrackIds: ['bvsc-chan-chan', 'tito-oye-como-va'],
  },
  {
    id: 'bossa-nova',
    shortLabel: 'Bossa Nova 切分',
    title: '把桑巴鼓队装进一把尼龙弦吉他',
    origin: '巴西里约热内卢',
    steps: 16,
    defaultBpm: 124,
    outerLabel: '外环 · 吉他手指切分和弦',
    innerLabel: '内环 · 拇指低音（模仿苏多鼓）',
    outerHits: [0, 3, 6, 10, 13],
    innerHits: [0, 4, 8, 12],
    story:
      '内环四拍稳稳踩出低音脉搏，外环和弦却故意躲开第三拍正点，提前半拍落弦。正是这几处轻巧的错位，让波萨诺瓦听起来既松弛又带着海浪推涌的弹性。',
    referenceTrackIds: ['getz-ipanema', 'jobim-wave'],
  },
  {
    id: 'reggae-offbeat',
    shortLabel: 'Reggae 反拍重音',
    title: '让出正拍，把力量全部砸进弱拍缝隙',
    origin: '牙买加金斯敦',
    steps: 16,
    defaultBpm: 92,
    outerLabel: '外环 · 吉他 Skank 反拍脆切',
    innerLabel: '内环 · One Drop 第三拍底鼓军鼓',
    outerHits: [2, 6, 10, 14],
    innerHits: [8],
    story:
      '大多数流行歌把第一拍敲得震天响，雷鬼却反其道而行之。第一拍经常干脆留空，电吉他只切在四组弱拍缝隙上，所有重力集中砸在第三拍，形成独一无二的慵懒弹跳。',
    referenceTrackIds: ['marley-could-you-be-loved', 'burna-last-last'],
  },
];

export type GrooveEngineId = 'offbeat' | 'clave' | 'bossa' | 'polyrhythm';

export const GROOVE_ENGINE_OPTIONS: {
  id: GrooveEngineId;
  label: string;
  shortDesc: string;
}[] = [
  { id: 'offbeat', label: '反拍切分', shortDesc: '弱拍吉他短切 · 留白弹跳' },
  { id: 'clave', label: '克拉维五拍', shortDesc: '3-2 / 2-3 木棒骨架驱动' },
  { id: 'bossa', label: '爵士轻桑巴', shortDesc: '尼龙弦切分 · 柔和海风感' },
  { id: 'polyrhythm', label: '呼应式复节奏', shortDesc: '多层鼓点交织 · 管乐问答' },
];

export interface GrooveGameRound {
  id: string;
  roundNumber: string;
  trackId: string;
  correctEngine: GrooveEngineId;
  hint: string;
  explanation: string;
  stampCode: string;
  stampTitle: string;
  stampColor: string;
  stampTextColor: string;
}

export const GROOVE_GAME_ROUNDS: GrooveGameRound[] = [
  {
    id: 'round-1',
    roundNumber: 'TRACK 01',
    trackId: 'marley-could-you-be-loved',
    correctEngine: 'offbeat',
    hint: '留意电吉他出现的位置，它是不是故意躲开了每一个正拍？',
    explanation:
      '这是鲍勃·马利的《Could You Be Loved》。吉他与键盘死死咬住每个弱拍缝隙做短促切音，把正拍留给肥厚贝斯呼吸，属于最典型的牙买加雷鬼反拍切分。',
    stampCode: 'KINGSTON · 1980',
    stampTitle: '反拍弹跳印章',
    stampColor: '#F77F00',
    stampTextColor: '#1B1714',
  },
  {
    id: 'round-2',
    roundNumber: 'TRACK 02',
    trackId: 'bvsc-chan-chan',
    correctEngine: 'clave',
    hint: '听听特雷斯琴与手鼓之间，是不是有一条反复循环的五拍隐形骨架？',
    explanation:
      '这是远景社交俱乐部的《Chan Chan》。全曲贴着 2-3 颂乐克拉维呼吸，贝斯总在重拍前提前半拍滑入，拉出古巴街头特有的温暖摇摆。',
    stampCode: 'HAVANA · 1997',
    stampTitle: '克拉维脊柱印章',
    stampColor: '#9B2226',
    stampTextColor: '#FAF3E3',
  },
  {
    id: 'round-3',
    roundNumber: 'TRACK 03',
    trackId: 'getz-ipanema',
    correctEngine: 'bossa',
    hint: '感受这把尼龙弦吉他与轻柔鼓刷，它把狂欢节鼓声放慢成了什么质感？',
    explanation:
      '这是《The Girl from Ipanema》。吉尔贝托把传统桑巴节拍微缩进一把木吉他里，配上酷派爵士萨克斯风，奠定了爵士轻桑巴的标准听感。',
    stampCode: 'RIO · 1964',
    stampTitle: '伊帕内玛海风章',
    stampColor: '#009B72',
    stampTextColor: '#FAF3E3',
  },
  {
    id: 'round-4',
    roundNumber: 'TRACK 04',
    trackId: 'fela-zombie',
    correctEngine: 'polyrhythm',
    hint: '细听鼓点、切分吉他与铜管齐奏，它们是否像齿轮一样多轨并行？',
    explanation:
      '这是费拉·库蒂的《Zombie》。西非复节奏鼓组叠加放克贝斯与军号呼应，每件乐器各自成环又严丝合缝，构成了极具催眠张力的阿弗洛节拍。',
    stampCode: 'LAGOS · 1976',
    stampTitle: '拉各斯圣殿鼓章',
    stampColor: '#1B1714',
    stampTextColor: '#F77F00',
  },
];

export interface GroovePassportStop {
  id: string;
  city: string;
  venue: string;
  era: string;
  ritual: string;
  accent: string;
}

export const GROOVE_PASSPORT_STOPS: GroovePassportStop[] = [
  {
    id: 'lagos-shrine',
    city: '拉各斯 · 尼日利亚',
    venue: 'Afrika Shrine 非洲圣殿现场',
    era: '1970s–NOW',
    ritual: '站在铜管方阵前，跟着十二分钟不间断的复节奏鼓点一起喊出应答句。',
    accent: '#9B2226',
  },
  {
    id: 'havana-oldtown',
    city: '哈瓦那 · 古巴',
    venue: '老城海堤与旧唱片店',
    era: '1930s–1997',
    ritual: '拿两根红木棒敲出 3-2 克拉维，听见转角酒吧飘出特雷斯琴与朗姆酒香。',
    accent: '#F77F00',
  },
  {
    id: 'rio-ipanema',
    city: '里约热内卢 · 巴西',
    venue: '伊帕内玛海滩黄昏咖啡馆',
    era: '1958–1967',
    ritual: '在海风吹凉石砖的傍晚，细数尼龙弦吉他怎样避开第三拍正点落音。',
    accent: '#009B72',
  },
  {
    id: 'buenos-aires-milonga',
    city: '布宜诺斯艾利斯 · 阿根廷',
    venue: '圣特尔莫深夜探戈舞厅',
    era: '1960s–1974',
    ritual: '屏息等待班多钮手风琴切入 3+3+2 锋利重音，感受空气瞬间绷紧的瞬间。',
    accent: '#9B2226',
  },
  {
    id: 'kingston-tuffgong',
    city: '金斯敦 · 牙买加',
    venue: 'Tuff Gong 录音棚与街头音响系统',
    era: '1970s–1980',
    ritual: '把耳朵贴近低音炮，体会第一拍干脆留白后第三拍砸落胸口的弹性。',
    accent: '#F77F00',
  },
  {
    id: 'nyc-spanish-harlem',
    city: '纽约 · 东哈莱姆',
    venue: 'Palladium 舞厅跨大西洋交汇口',
    era: '1960s–1990s',
    ritual: '见证古巴克拉维、波多黎各手鼓与纽约爵士铜管在一座屋顶下炼出萨尔萨。',
    accent: '#009B72',
  },
];
