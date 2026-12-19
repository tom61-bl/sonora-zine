export interface ChineseTrack {
  id: string;
  title: string;
  subtitle: string;
  category: 'silk' | 'strings' | 'wind-opera' | 'fusion';
  categoryLabel: string;
  instrument: string;
  performer: string;
  badge: string;
  cueTime: string;
  listeningNote: string;
  previewUrl: string;
  artworkUrl: string;
  color: string;
  textColor: string;
  bilibiliQuery: string;
  youtubeQuery: string;
}

export const CHINESE_TRACKS: Record<string, ChineseTrack> = {
  'guqin-guangling': {
    id: 'guqin-guangling',
    title: '广陵散',
    subtitle: 'Guangling Strains · 古琴独奏',
    category: 'silk',
    categoryLabel: '琴筝丝竹',
    instrument: '古琴',
    performer: '管平湖（古琴泰斗）',
    badge: '古琴 · 金石风骨',
    cueTime: '全曲 22 分钟 · 听左手吟猱与大撮泼剌',
    listeningNote:
      '打破古琴只有清冷冥想的刻板印象。管平湖的指下满是魏晋风骨与金戈杀气，慢按慢滑之间，一根蚕丝弦竟能弹出青铜编钟般的沉雄回响。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/db/40/7d/db407dfb-4e68-1c1b-4ca2-8efdf765fa9a/mzaf_7021745210226922608.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music/83/ca/91/mzi.vfmisnip.jpg/100x100bb.jpg',
    color: '#1B4F9C',
    textColor: '#FFFFFF',
    bilibiliQuery: '管平湖 广陵散 古琴 完整版',
    youtubeQuery: 'Guan Pinghu Guangling San Guqin',
  },
  'guqin-meihua': {
    id: 'guqin-meihua',
    title: '梅花三弄',
    subtitle: 'Three Variations of Plum Blossom · 琴箫合奏',
    category: 'silk',
    categoryLabel: '琴筝丝竹',
    instrument: '古琴 · 洞箫',
    performer: '李祥霆（古琴与箫）',
    badge: '琴箫 · 泛音留白',
    cueTime: '听泛音高洁主题在三个音区次第重现',
    listeningNote:
      '所谓「三弄」，是将一段晶莹剔透的泛音旋律在不同弦位重复三次，恰似寒梅在风雪里三次舒展。洞箫的气声紧贴琴韵游走，是文人雅集最经典的呼吸感。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b8/bd/78/b8bd78c1-69cb-13d5-c140-3f267ae135fe/mzaf_15423231894494238364.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/21/0e/ae/210eaef7-f948-ff23-70eb-8e4fc2a5ec00/3616407610413.jpg/100x100bb.jpg',
    color: '#0F8B6D',
    textColor: '#FFFFFF',
    bilibiliQuery: '李祥霆 梅花三弄 琴箫合奏',
    youtubeQuery: 'Li Xiangting Three Variations of Plum Blossom Guqin Xiao',
  },
  'pipa-shimian': {
    id: 'pipa-shimian',
    title: '十面埋伏',
    subtitle: 'Ambush from All Sides · 琵琶武曲',
    category: 'strings',
    categoryLabel: '琵琶胡琴',
    instrument: '琵琶（武曲）',
    performer: '张强（中央音乐学院）',
    badge: '琵琶武曲 · 楚汉战场',
    cueTime: '听绞弦模拟刀剑相击与扫拂千军万马',
    listeningNote:
      '一把四弦木头乐器硬是演出了垓下之战的全景声效。留意右手高速轮指与左手把两根弦拧在一起的「绞弦」，那阵刺耳的金属摩擦声，就是两千年前的战鼓与嘶鸣。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/4c/10/b8/4c10b8b7-1c4a-10fc-4da8-9fcdac2b4128/mzaf_16594370523289474400.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/4e/e7/69/4ee7694d-bffd-d6c7-b714-51eb76be9fe8/cover.jpg/100x100bb.jpg',
    color: '#D1382B',
    textColor: '#FFFFFF',
    bilibiliQuery: '十面埋伏 琵琶独奏 名家现场',
    youtubeQuery: 'Ambush from All Sides Pipa solo',
  },
  'pipa-chunjiang': {
    id: 'pipa-chunjiang',
    title: '春江花月夜（夕阳箫鼓）',
    subtitle: 'Spring River and Flowers in the Moonlight · 琵琶文曲',
    category: 'strings',
    categoryLabel: '琵琶胡琴',
    instrument: '琵琶（文曲）',
    performer: '王范地（琵琶宗师）',
    badge: '琵琶文曲 · 江南长卷',
    cueTime: '听「鱼咬尾」乐句衔接与散板起收',
    listeningNote:
      '与《十面埋伏》同一把乐器，换上文曲技法便化作月色江波。中国器乐最迷人的「换头合尾」结构藏在每段末尾，每次回到同一句江水涟漪，心境却已移步换景。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/Music7/v4/bb/48/56/bb485640-a8d7-9ed9-4a6f-b90b3cdf7896/mzaf_2035365328584776936.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music/b9/35/27/mzi.jsgrnusg.jpg/100x100bb.jpg',
    color: '#1B4F9C',
    textColor: '#FFFFFF',
    bilibiliQuery: '王范地 春江花月夜 琵琶独奏',
    youtubeQuery: 'Wang Fandi Spring River Flowers Moonlight Pipa',
  },
  'erhu-erquan': {
    id: 'erhu-erquan',
    title: '二泉映月',
    subtitle: 'Moon Reflected on Second Spring · 二胡独奏',
    category: 'strings',
    categoryLabel: '琵琶胡琴',
    instrument: '二胡',
    performer: '于红梅（二胡名家）',
    badge: '二胡 · 苍凉叹息',
    cueTime: '听低音区宽厚揉弦与五度大跳的哽咽感',
    listeningNote:
      '盲人艺师阿炳在无锡街头拉出的不是软弱的哀叹，而是咬碎牙齿的倔强。二胡没有指板，指尖压在悬空琴弦上的每一次微颤，都像人声在暗夜里长叹。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/75/d9/e0/75d9e038-3140-2a06-cf95-3bcbeed834ba/mzaf_5978223398550345619.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/33/4d/56/334d56d6-badf-0d42-af75-d36c67e934eb/723385802068.png/100x100bb.jpg',
    color: '#171717',
    textColor: '#E8B838',
    bilibiliQuery: '二泉映月 二胡独奏 于红梅 闵惠芬',
    youtubeQuery: 'Moon Reflected on Second Spring Erhu Yu Hongmei',
  },
  'erhu-saima': {
    id: 'erhu-saima',
    title: '赛马',
    subtitle: 'Horse Racing · 二胡炫技名曲',
    category: 'strings',
    categoryLabel: '琵琶胡琴',
    instrument: '二胡',
    performer: '杨雪（中央音乐学院）',
    badge: '二胡 · 草原狂飙',
    cueTime: '听中段左手拨弦与尾声马嘶滑音',
    listeningNote:
      '谁说二胡只能演苦情戏？黄海怀用十六分音符快弓把内蒙古那达慕赛马场搬上舞台，中段右手甚至丢开弓子直接拨弦伴奏，尾声一道上滑音活脱脱就是骏马长嘶。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/cb/4d/b2/cb4db293-fdfd-493f-031f-667f1a01f996/mzaf_6211971660106215341.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/e6/3d/f0/e63df0ec-e78c-0703-248f-7fe681c94f36/cover.jpg/100x100bb.jpg',
    color: '#D1382B',
    textColor: '#FFFFFF',
    bilibiliQuery: '赛马 二胡独奏 现场版',
    youtubeQuery: 'Horse Racing Erhu solo Saima',
  },
  'guzheng-yuzhou': {
    id: 'guzheng-yuzhou',
    title: '渔舟唱晚',
    subtitle: "Fisherman's Song at Dusk · 古筝独奏",
    category: 'silk',
    categoryLabel: '琴筝丝竹',
    instrument: '古筝',
    performer: '潘文（古筝独奏）',
    badge: '古筝 · 水墨摇曳',
    cueTime: '听左手按滑润色与后段渐快的「花指」浪花',
    listeningNote:
      '古筝二十一根弦按五声音阶排布，右手拨出澄明水波，左手则在琴码左侧按压拉扯出「以韵补声」的滑音。后半段节奏逐层推快，渔船满载归航的桨声扑面而来。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/73/b9/63/73b963e9-f2b7-b913-85f4-b4d59af4e47a/mzaf_11844874389277543911.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/7f/94/21/7f9421b7-08b7-c824-1ddd-87a1ce2c8591/cover.jpg/100x100bb.jpg',
    color: '#0F8B6D',
    textColor: '#FFFFFF',
    bilibiliQuery: '渔舟唱晚 古筝独奏 经典版',
    youtubeQuery: 'Fishermans Song at Dusk Guzheng solo',
  },
  'dizi-gusu': {
    id: 'dizi-gusu',
    title: '姑苏行',
    subtitle: 'A Trip to Gusu · 曲笛独奏',
    category: 'wind-opera',
    categoryLabel: '吹打戏韵',
    instrument: '曲笛（竹笛）',
    performer: '俞逊发（笛坛宗师）',
    badge: '竹笛 · 昆曲清风',
    cueTime: '听笛膜微颤的明润共鸣与中段轻快小快板',
    listeningNote:
      '江先渭融合昆曲曲调写下的江南游记。曲笛比北方梆笛更粗长，贴上芦苇笛膜后，音色既有丝绸般的温润，又自带一丝清脆的沙鸣，仿佛晨雾散开后的苏州园林。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5f/a3/3c/5fa33cdd-9da9-6dc6-5a49-4a0468a4f3a5/mzaf_1198695651076697151.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/13/4e/7d/134e7df9-3f20-19a1-ccb8-23da84c58033/199538745832.jpg/100x100bb.jpg',
    color: '#0F8B6D',
    textColor: '#FFFFFF',
    bilibiliQuery: '俞逊发 姑苏行 竹笛独奏',
    youtubeQuery: 'Yu Xunfa Gusu Xing Chinese bamboo flute Dizi',
  },
  'suona-bainiao': {
    id: 'suona-bainiao',
    title: '百鸟朝凤',
    subtitle: 'Hundred Birds Paying Homage to the Phoenix · 唢呐',
    category: 'wind-opera',
    categoryLabel: '吹打戏韵',
    instrument: '唢呐',
    performer: '任同祥（唢呐泰斗）',
    badge: '唢呐 · 民间狂欢',
    cueTime: '听循环换气与布谷、画眉、知了百鸟竞鸣',
    listeningNote:
      '网友笑称「唢呐一响，全剧终」，其实这件从西域传入的簧管乐器早已长进华北大地。任同祥用唇舌控气与喀腔技法，把整片山林的鸟雀叽喳与红白喜事的滚烫烟火全吹活了。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/8e/6a/66/8e6a662a-b1cc-08e7-db9c-3092050dcbf0/mzaf_17504721425322760818.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b0/60/3b/b0603b7f-a953-3f9c-39a3-81bc01218522/cover.jpg/100x100bb.jpg',
    color: '#E8B838',
    textColor: '#171717',
    bilibiliQuery: '任同祥 百鸟朝凤 唢呐',
    youtubeQuery: 'Hundred Birds Paying Homage to the Phoenix Suona',
  },
  'jinghu-yeshenchen': {
    id: 'jinghu-yeshenchen',
    title: '夜深沉',
    subtitle: 'Deep Night · 京剧曲牌与京胡名曲',
    category: 'wind-opera',
    categoryLabel: '吹打戏韵',
    instrument: '京胡 · 京剧大鼓',
    performer: '华夏民族乐团（京胡独奏）',
    badge: '戏曲 · 霸王别姬',
    cueTime: '听京胡刚劲亮音与大鼓「紧拉慢唱」式推进',
    listeningNote:
      '脱胎于昆曲《思凡》的一句唱腔，被京剧琴师打磨成虞姬帐下舞剑的绝唱。京胡音色高亢穿云，配合京剧板鼓干脆利落的节奏切分，每一下都敲在戏迷的脊梁上。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/90/c3/ce/90c3cebc-4b14-a010-e337-3037ba0f30d3/mzaf_7466220827503955701.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/23/34/5b/23345bd0-b495-81ca-d481-c42051698643/cover.jpg/100x100bb.jpg',
    color: '#D1382B',
    textColor: '#FFFFFF',
    bilibiliQuery: '夜深沉 京胡 大鼓 霸王别姬',
    youtubeQuery: 'Ye Shen Chen Deep Night Jinghu Peking Opera',
  },
  'orch-liangzhu': {
    id: 'orch-liangzhu',
    title: '梁祝小提琴协奏曲',
    subtitle: 'The Butterfly Lovers Violin Concerto · 何占豪 / 陈钢',
    category: 'fusion',
    categoryLabel: '交响新声',
    instrument: '小提琴 · 交响乐团',
    performer: '吕思清 × 中国国家交响乐团',
    badge: '中西融合 · 越剧交响',
    cueTime: '听小提琴模仿二胡滑音与京剧「哭灵投坟」板腔',
    listeningNote:
      '1959 年两位上海音乐学院学生完成的历史性实验：用西洋奏鸣曲式装进越剧《梁山伯与祝英台》的唱腔。小提琴拉出二胡般细腻滑音，大锣与板鼓在抗婚段落轰然炸裂。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/a0/7d/3f/a07d3fd1-6f9c-b974-3a3f-94f5cc5580fb/mzaf_7312646027722171593.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/14/4f/c9/144fc9ed-9bf4-f48e-07e2-2b0d796ab272/636943588826.jpg/100x100bb.jpg',
    color: '#1B4F9C',
    textColor: '#FFFFFF',
    bilibiliQuery: '吕思清 梁祝 小提琴协奏曲 完整版',
    youtubeQuery: 'Lu Siqing Butterfly Lovers Violin Concerto',
  },
  'modern-crouchingtiger': {
    id: 'modern-crouchingtiger',
    title: '卧虎藏龙（主题曲）',
    subtitle: 'Crouching Tiger, Hidden Dragon · 谭盾 × 马友友',
    category: 'fusion',
    categoryLabel: '交响新声',
    instrument: '大提琴 · 民族管弦 × 交响乐团',
    performer: '马友友 × 谭盾 × 上海交响乐团与上海民族乐团',
    badge: '当代国乐 · 奥斯卡金像',
    cueTime: '听大提琴拉出马头琴苍茫感与巴乌、打击乐留白',
    listeningNote:
      '中国声音走向世界当代舞台的典范。谭盾让大提琴与二胡对话、让竹林风声与大鼓共振，不靠堆砌廉价古风套路，却在几秒内勾出竹海飞檐与江湖恩怨的东方气韵。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0a/1b/ac/0a1bacae-69c4-b752-a830-d7115fcc1cb0/mzaf_7662432892460557598.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2b/e7/5e/2be75e54-2b6b-58a2-ba2e-9acc6d975582/886445460292.jpg/100x100bb.jpg',
    color: '#171717',
    textColor: '#E8B838',
    bilibiliQuery: '谭盾 马友友 卧虎藏龙 原声现场',
    youtubeQuery: 'Tan Dun Yo-Yo Ma Crouching Tiger Hidden Dragon',
  },
};

export const COVER_SAMPLER_IDS = [
  'guqin-guangling',
  'pipa-shimian',
  'erhu-erquan',
  'modern-crouchingtiger',
];

export const TRACK_LIST_ORDER = [
  'guqin-guangling',
  'guqin-meihua',
  'pipa-shimian',
  'pipa-chunjiang',
  'erhu-erquan',
  'erhu-saima',
  'guzheng-yuzhou',
  'dizi-gusu',
  'suona-bainiao',
  'jinghu-yeshenchen',
  'orch-liangzhu',
  'modern-crouchingtiger',
];

export interface PentatonicNote {
  name: string;
  solfege: string;
  pitch: string;
  role: 'core' | 'chromatic';
  element: string;
  vibe: string;
  color: string;
}

export const PENTATONIC_SCALE: PentatonicNote[] = [
  {
    name: '宫',
    solfege: '1 (Do)',
    pitch: '主心骨',
    role: 'core',
    element: '土 · 宽厚中正',
    vibe: '大地般稳固的归宿感，明朗大气，如《茉莉花》《春节序曲》的欢腾骨架。',
    color: '#E8B838',
  },
  {
    name: '商',
    solfege: '2 (Re)',
    pitch: '金石清越',
    role: 'core',
    element: '金 · 肃杀明净',
    vibe: '带着秋风与侠客气息的清冽色彩，西北民歌与古琴古曲常以商调收束。',
    color: '#D1382B',
  },
  {
    name: '角',
    solfege: '3 (Mi)',
    pitch: '草木舒展',
    role: 'core',
    element: '木 · 雅致微忧',
    vibe: '不偏不倚的温润过渡，在江南丝竹里像轻舟滑过水面。',
    color: '#0F8B6D',
  },
  {
    name: '变徵',
    solfege: '#4 (Fi)',
    pitch: '偏音 · 戏剧张力',
    role: 'chromatic',
    element: '燕乐 / 雅乐偏音',
    vibe: '中国乐绝非只有五个音！加上变徵，立刻出现「风萧萧兮易水寒」的慷慨悲歌。',
    color: '#6B4C9A',
  },
  {
    name: '徵',
    solfege: '5 (Sol)',
    pitch: '热烈开阔',
    role: 'core',
    element: '火 · 昂扬奔放',
    vibe: '最具生命力与叙事感的调式中心，《十面埋伏》《赛马》皆借其势如破竹。',
    color: '#D1382B',
  },
  {
    name: '羽',
    solfege: '6 (La)',
    pitch: '幽深如水',
    role: 'core',
    element: '水 · 婉转深情',
    vibe: '最易勾动东方愁绪与诗意的音，《二泉映月》与大量古风抒情曲都在此游走。',
    color: '#1B4F9C',
  },
  {
    name: '变宫',
    solfege: '7 (Ti)',
    pitch: '偏音 · 游丝回转',
    role: 'chromatic',
    element: '雅乐偏音',
    vibe: '像水墨画里的一抹淡青点染，轻轻一蹭便把五声骨架拉出细腻的转折。',
    color: '#6B4C9A',
  },
];

export interface ElasticTimeStage {
  id: string;
  label: string;
  pinyin: string;
  tempoFeel: string;
  heightPct: number;
  calligraphy: string;
  description: string;
  example: string;
}

export const ELASTIC_TIME_STAGES: ElasticTimeStage[] = [
  {
    id: 'san-start',
    label: '散',
    pinyin: 'Sǎn · 散板入画',
    tempoFeel: '无固定节拍 · 自由呼吸',
    heightPct: 24,
    calligraphy: '提笔蘸墨，悬腕凝神',
    description:
      '没有指挥棒倒数 1-2-3-4。演奏者像在宣纸前深吸一口气，长短完全听从心境与余韵的自然消散。',
    example: '《春江花月夜》开篇琵琶滚拂，如江面暮霭渐起。',
  },
  {
    id: 'man',
    label: '慢',
    pinyin: 'Màn · 慢板展卷',
    tempoFeel: '一板三眼 · 从容吟咏',
    heightPct: 45,
    calligraphy: '中锋行笔，墨韵洇开',
    description:
      '律动慢慢浮现，但绝不机械死板。左手吟猱滑音有充足空间展开，每一粒音都拉出丰富的微音程弧线。',
    example: '《渔舟唱晚》前段，古筝按滑出夕阳波光。',
  },
  {
    id: 'zhong',
    label: '中',
    pinyin: 'Zhōng · 中板叙事',
    tempoFeel: '一板一眼 · 步履推进',
    heightPct: 68,
    calligraphy: '笔势连绵，转折生姿',
    description:
      '画面进入中景，乐句首尾相衔（「鱼咬尾」），情绪开始蓄势，对话感与戏剧张力逐步拉满。',
    example: '《姑苏行》中段轻快步履，游人穿梭园林曲径。',
  },
  {
    id: 'kuai',
    label: '快',
    pinyin: 'Kuài · 快板奔涌',
    tempoFeel: '流水板 / 紧打慢唱',
    heightPct: 96,
    calligraphy: '狂草飞白，一气呵成',
    description:
      '速度如江河入峡般层层叠起，轮指、花指、快弓与锣鼓把听众推向高潮，心跳直接与声浪同步。',
    example: '《十面埋伏》垓下酣战、《赛马》终段冲刺。',
  },
  {
    id: 'san-end',
    label: '散',
    pinyin: 'Sǎn · 散板留白',
    tempoFeel: '骤停余响 · 弦外之音',
    heightPct: 18,
    calligraphy: '收锋回笔，满纸留白',
    description:
      '高潮之后并不强行轰鸣收尾，而是蓦然收住速度，留给听众几秒寂静，让余音在空气里慢慢化开。',
    example: '《春江花月夜》尾声归舟远去，只余江声寂寂。',
  },
];

export interface InstrumentItem {
  id: string;
  name: string;
  enName: string;
  bayin: string;
  camp: 'wen' | 'wu';
  campLabel: string;
  tagline: string;
  anatomy: string;
  signatureTech: string;
  mustHear: string;
  trackId?: string;
  accentColor: string;
}

export const INSTRUMENT_ATLAS: InstrumentItem[] = [
  {
    id: 'guqin',
    name: '古琴',
    enName: 'Guqin · 七弦琴',
    bayin: '丝 · 弹拨',
    camp: 'wen',
    campLabel: '丝竹清雅 · 文',
    tagline: '三千年文人的精神书房，十三徽藏尽泛音宇宙',
    anatomy:
      '桐木为面、梓木为底，七根弦张于无品琴面，可发出散音（苍厚如地）、泛音（清越如天）、按音（细腻如人）三种天地人音色。',
    signatureTech: '吟、猱、绰、注——左手在琴弦上走出的微音程游走，是单音水墨美学的最高峰。',
    mustHear: '管平湖《广陵散》、李祥霆《梅花三弄》',
    trackId: 'guqin-guangling',
    accentColor: '#1B4F9C',
  },
  {
    id: 'pipa',
    name: '琵琶',
    enName: 'Pipa · 民乐之王',
    bayin: '丝 · 弹拨',
    camp: 'wu',
    campLabel: '文武双绝 · 金石',
    tagline: '大珠小珠落玉盘，亦能一把木琴演出十万铁骑',
    anatomy:
      '源自丝路胡琵琶，经唐宋汉化定型为梨形共鸣箱、四弦六相二十四品，音域宽广且兼具清脆颗粒与狂暴爆发力。',
    signatureTech: '轮指（五指连弹化点为线）、扫拂（千军万马）、绞弦（刀枪撞击的金属噪音美学）。',
    mustHear: '张强《十面埋伏》（武曲）、王范地《春江花月夜》（文曲）',
    trackId: 'pipa-shimian',
    accentColor: '#D1382B',
  },
  {
    id: 'erhu',
    name: '二胡',
    enName: 'Erhu · 胡琴之魂',
    bayin: '丝 · 拉弦',
    camp: 'wen',
    campLabel: '丝竹清雅 · 文',
    tagline: '两根弦夹住马尾弓，拉出最逼近人类声带的喜怒哀乐',
    anatomy:
      '琴筒蒙蟒皮，两根弦间夹入马尾弓，完全没有指板依托。音准全凭左手悬空按弦与指腹压力掌控。',
    signatureTech: '压揉与滑音——稍增指力便产生叹息般的微升微降，既能苍凉哽咽，也能快弓赛马。',
    mustHear: '于红梅《二泉映月》、杨雪《赛马》',
    trackId: 'erhu-erquan',
    accentColor: '#171717',
  },
  {
    id: 'guzheng',
    name: '古筝',
    enName: 'Guzheng · 廿一弦水墨',
    bayin: '丝 · 弹拨',
    camp: 'wen',
    campLabel: '丝竹清雅 · 文',
    tagline: '右手泼墨流水，左手以韵补声的东方竖琴',
    anatomy:
      '常见二十一弦，以雁柱（琴码）支起五声音阶。高音清亮如碎玉，低音浑厚似古钟。',
    signatureTech: '刮奏（行云流水）、摇指（绵长歌唱）、左手按滑（在码左压出 4、7 偏音与颤韵）。',
    mustHear: '潘文《渔舟唱晚》',
    trackId: 'guzheng-yuzhou',
    accentColor: '#0F8B6D',
  },
  {
    id: 'dixiao',
    name: '笛箫',
    enName: 'Dizi & Xiao · 竹林清风',
    bayin: '竹 · 吹管',
    camp: 'wen',
    campLabel: '丝竹清雅 · 文',
    tagline: '横吹竹笛明媚清亮，竖吹洞箫幽远如烟',
    anatomy:
      '竹笛贴有极薄芦苇笛膜，气流震动笛膜产生独特的明亮金属泛音；洞箫无膜、管长，音色温厚带气声。',
    signatureTech: '花舌、历音、垛音（北方梆笛热辣）；叠音、打音、气震音（江南曲笛与洞箫婉转）。',
    mustHear: '俞逊发《姑苏行》、李祥霆《梅花三弄》',
    trackId: 'dizi-gusu',
    accentColor: '#0F8B6D',
  },
  {
    id: 'suona',
    name: '唢呐',
    enName: 'Suona · 民间声压王者',
    bayin: '木 / 金 · 双簧吹管',
    camp: 'wu',
    campLabel: '金石铿锵 · 武',
    tagline: '百乐之王，一开嗓就掀翻屋顶的生命力图腾',
    anatomy:
      '木制锥形管身配铜制喇叭碗与苇哨，穿透力在民族乐队里无人能敌，从宫廷仪仗一路吹进民间红白喜事。',
    signatureTech: '循环换气（连吹数分钟不换气）、唇舌喀腔（精准模仿百鸟啼鸣与戏曲人声）。',
    mustHear: '任同祥《百鸟朝凤》',
    trackId: 'suona-bainiao',
    accentColor: '#E8B838',
  },
  {
    id: 'bianzhong',
    name: '编钟',
    enName: 'Bianzhong · 礼乐青铜',
    bayin: '金 · 敲击',
    camp: 'wu',
    campLabel: '金石铿锵 · 武',
    tagline: '两千四百年前的声学黑科技：一钟双音，十二律俱全',
    anatomy:
      '以曾侯乙编钟为巅峰，扁圆合瓦形青铜钟体打破圆形钟的漫长混响，敲击正鼓部与侧鼓部可发出精确相差三度的两个乐音。',
    signatureTech: '金声玉振——以编钟起音、编磬收尾，奠定中华礼乐「中正平和」的宏大声场。',
    mustHear: '湖北博物馆曾侯乙编钟复原演奏、谭盾《交响曲1997》',
    accentColor: '#E8B838',
  },
  {
    id: 'luogu',
    name: '戏曲锣鼓',
    enName: 'Opera Percussion · 场面灵魂',
    bayin: '金 / 革 · 打击乐',
    camp: 'wu',
    campLabel: '金石铿锵 · 武',
    tagline: '板鼓指挥全场，大锣定乾坤的东方剧场引擎',
    anatomy:
      '由单皮鼓（板鼓）、大锣、铙钹、小锣组成「武场四大件」，板鼓鼓师其实就是戏曲乐队的无声总指挥。',
    signatureTech: '急急风、冲头、长锤——用几十套固定锣鼓经精准卡住演员的亮相、翻跟头与生死抉择。',
    mustHear: '京剧曲牌《夜深沉》、赵季平《霸王别姬》',
    trackId: 'jinghu-yeshenchen',
    accentColor: '#D1382B',
  },
];

export interface QuizQuestion {
  id: string;
  clue: string;
  options: { label: string; correct?: boolean }[];
  explanation: string;
}

export const CHINESE_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    clue: '西方交响乐常靠纵向和弦建筑制造张力，而中国传统器乐（如古琴、二胡）最核心的表现密码是什么？',
    options: [
      { label: 'A. 严格对齐节拍器的机械四拍子' },
      { label: 'B. 单音线条上的微音程润色（吟猱滑音）与留白气韵', correct: true },
      { label: 'C. 每首曲子都必须同时用上十件铜管乐器' },
    ],
    explanation:
      '答对了！中国乐就像水墨写意，讲究「一音生万象」。音与音之间怎么滑、怎么颤、怎么停顿留白，比同时堆叠多少个和弦更见功力。',
  },
  {
    id: 'q2',
    clue: '同一把琵琶，既能弹出《春江花月夜》的江南月色，也能弹出《十面埋伏》的刀光剑影。后者模拟兵器撞击的标志性绝技叫什么？',
    options: [
      { label: 'A. 绞弦（将两根琴弦拧在一起拨弹）', correct: true },
      { label: 'B. 泛音（轻触弦面发出清透高音）' },
      { label: 'C. 气震音（用气息抖动控制音高）' },
    ],
    explanation:
      '精准命中！《十面埋伏》把「噪音」变成最高级的戏剧音效——左手绞弦加右手狂扫，一把木头乐器硬生生打出战场的金铁交鸣。',
  },
  {
    id: 'q3',
    clue: '许多中国大型器乐曲（如《春江花月夜》《渔舟唱晚》）不按固定速度一路到底，而是遵循哪种极具呼吸感的弹性时间结构？',
    options: [
      { label: 'A. 快—快—慢—极慢' },
      { label: 'B. 散—慢—中—快—散', correct: true },
      { label: 'C. 永远保持 120 BPM 恒定不变' },
    ],
    explanation:
      '没错！「散—慢—中—快—散」就像展开一幅手卷：散板自由起笔，慢中快层层推涌至狂澜，最后再骤然回到散板留白，余味无穷。',
  },
  {
    id: 'q4',
    clue: '1959 年诞生的《梁祝小提琴协奏曲》之所以成为中西融合里程碑，最关键的创举在于？',
    options: [
      { label: 'A. 完全不用西洋乐器，只用二胡演奏' },
      { label: 'B. 用西洋交响奏鸣曲框架，深植越剧唱腔、二胡滑音与戏曲板腔', correct: true },
      { label: 'C. 直接把莫扎特的旋律改了中文歌名' },
    ],
    explanation:
      '满分洞察！何占豪与陈钢让小提琴学着二胡去滑音、让交响乐团按戏曲「紧拉慢唱」呼吸，证明中国音乐基因完全可以与世界任何乐种共生。',
  },
];

export interface ArchiveStamp {
  id: string;
  seal: string;
  title: string;
  instrument: string;
  moment: string;
  color: string;
}

export const ARCHIVE_STAMPS: ArchiveStamp[] = [
  {
    id: 's1',
    seal: '金石',
    title: '广陵散 · 魏晋杀气',
    instrument: '古琴 · 管平湖',
    moment: '听出古琴不只是清淡养生，也能有青铜般的铿锵骨气',
    color: '#1B4F9C',
  },
  {
    id: 's2',
    seal: '垓下',
    title: '十面埋伏 · 绞弦听战',
    instrument: '琵琶 · 张强',
    moment: '捕捉到琵琶绞弦与扫拂模拟出的铁骑冲锋声场',
    color: '#D1382B',
  },
  {
    id: 's3',
    seal: '映月',
    title: '二泉映月 · 悬弦叹息',
    instrument: '二胡 · 于红梅',
    moment: '感受无指板压揉在低音区拉出的苍凉与不屈',
    color: '#171717',
  },
  {
    id: 's4',
    seal: '朝凤',
    title: '百鸟朝凤 · 循环换气',
    instrument: '唢呐 · 任同祥',
    moment: '听见唢呐用唇舌技法活灵活现学出山林百鸟争鸣',
    color: '#E8B838',
  },
  {
    id: 's5',
    seal: '化蝶',
    title: '梁祝 · 越剧入交响',
    instrument: '小提琴 × 交响 · 吕思清',
    moment: '听懂西洋小提琴如何借滑音与板腔讲好中国故事',
    color: '#0F8B6D',
  },
  {
    id: 's6',
    seal: '竹海',
    title: '卧虎藏龙 · 当代留白',
    instrument: '大提琴 × 民乐 · 谭盾 / 马友友',
    moment: '体会大提琴、二胡与大鼓如何在留白里撑起东方江湖',
    color: '#D1382B',
  },
];
