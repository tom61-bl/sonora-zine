export interface TchaikTrack {
  id: string;
  opus: string;
  title: string;
  subtitle: string;
  performer: string;
  cueTime: string;
  listeningNote: string;
  previewUrl: string;
  artworkUrl: string;
  bilibiliQuery: string;
  youtubeQuery: string;
  color: string;
  textColor: string;
  badge: string;
}

export const TCHAIK_TRACKS: Record<string, TchaikTrack> = {
  'op31-slavonic': {
    id: 'op31-slavonic',
    opus: 'Op. 31',
    title: '《斯拉夫进行曲》',
    subtitle: 'Marche Slave in B-flat minor',
    performer: '伯恩斯坦指挥纽约爱乐乐团',
    cueTime: '开篇低音弦乐暗涌 → 中段沙俄国歌铜管齐鸣',
    listeningNote: '从低音提琴与中提琴拖曳的悲怆葬礼鼓点起步，双簧管吹出塞尔维亚民谣，最终在定音鼓与全铜管合奏中冲向炽热凯旋。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/59/fe/d7/59fed7ce-8058-097e-f9a8-123b3f24bea5/mzaf_81156787345608594.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music/8d/68/d5/mzi.uahbbuxm.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 斯拉夫进行曲 伯恩斯坦 纽约爱乐',
    youtubeQuery: 'Tchaikovsky Marche Slave Op 31 Bernstein New York Philharmonic',
    color: '#C82829',
    textColor: '#FFFFFF',
    badge: '上半场 · 第一曲',
  },
  'op33-rococo-theme': {
    id: 'op33-rococo-theme',
    opus: 'Op. 33 · 主题',
    title: '《洛可可主题变奏曲》主题陈述',
    subtitle: 'Thema. Moderato semplice',
    performer: '帕布罗·费兰德斯（大提琴）× 瑞典室内乐团',
    cueTime: '00:00 — 01:30 轻盈圆号引子与大提琴主题',
    listeningNote: '没有厚重长号与大鼓，圆号轻轻点出古典沙龙的序幕，独奏大提琴像十八世纪羽毛笔般勾勒出清澈典雅的莫扎特式旋律。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/97/18/88/97188885-df0e-2018-6946-8a47bfa676aa/mzaf_13813678628729596558.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ac/f6/69/acf66968-14f5-ed83-78fe-9bb0acaba584/196872811230.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 洛可可主题变奏曲 罗斯特罗波维奇 卡拉扬',
    youtubeQuery: 'Tchaikovsky Variations on a Rococo Theme Op 33 Rostropovich',
    color: '#0D8A72',
    textColor: '#FFFFFF',
    badge: '洛可可 · 主题',
  },
  'op33-rococo-var3': {
    id: 'op33-rococo-var3',
    opus: 'Op. 33 · 第三变奏',
    title: '第三变奏：持续的行板',
    subtitle: 'Variation III. Andante sostenuto',
    performer: '埃德加·莫罗（大提琴）× 琉森交响乐团',
    cueTime: '全曲最动人的大提琴高音区歌唱',
    listeningNote: '旋律转入温暖的 C 大调，大提琴攀上高音弦像人声咏叹调般缓缓呼吸，是全曲最让人心头发软的抒情时刻。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0d/da/7d/0dda7d19-47b2-c225-26d2-2af210afebb3/mzaf_8329532367286752574.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4b/98/89/4b98891d-69ea-ba69-71ce-395ca7baca13/5021732430700.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 洛可可主题变奏曲 第三变奏',
    youtubeQuery: 'Tchaikovsky Rococo Variations Var III Andante sostenuto',
    color: '#0D8A72',
    textColor: '#FFFFFF',
    badge: '洛可可 · 抒情核',
  },
  'op33-rococo-var7': {
    id: 'op33-rococo-var7',
    opus: 'Op. 33 · 第七变奏与尾声',
    title: '第七变奏与急板尾声',
    subtitle: 'Variation VII & Coda. Allegro vivo',
    performer: '安德烈·约尼查（大提琴）× 捷杰耶夫 / 慕尼黑爱乐',
    cueTime: '大提琴极速飞弓与全乐队冲刺',
    listeningNote: '独奏家左手在指板高把位疾驰，右手跳弓如火花四溅，用一场令人屏息的炫技烟火为上半场画下爽利句点。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1d/57/cc/1d57cc98-a2d1-bb93-46d8-8c287bf4b467/mzaf_2511018867245735474.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1d/00/4d/1d004d29-c7b7-8346-7cc2-1dc95041c2d6/793052112905.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 洛可可主题变奏曲 尾声 现场',
    youtubeQuery: 'Tchaikovsky Rococo Variations Var VII Coda',
    color: '#0D8A72',
    textColor: '#FFFFFF',
    badge: '洛可可 · 炫技终曲',
  },
  'op36-mov1': {
    id: 'op36-mov1',
    opus: 'Op. 36 · 第一乐章',
    title: '第一乐章：命运号角与风暴',
    subtitle: 'I. Andante sostenuto — Moderato con anima',
    performer: '罗日杰斯特文斯基指挥伦敦交响乐团',
    cueTime: '00:00 命运号角齐鸣 → 9/8 拍摇摆不安主部',
    listeningNote: '圆号与大管一开场就吹出冷酷的命运宣判。柴可夫斯基在书信里写，这股无法逃脱的力量像达摩克利斯之剑悬在头顶。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5d/18/61/5d1861b1-30f5-013b-f489-e659fed0e502/mzaf_15586516843973586444.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/71/ae/89/71ae8948-a4e5-77d6-72f0-f17e37fc1af8/0822231902027_cover.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 第四交响曲 第一乐章 穆拉文斯基',
    youtubeQuery: 'Tchaikovsky Symphony No 4 Movement 1 Mravinsky',
    color: '#16388C',
    textColor: '#FFFFFF',
    badge: '第四交响曲 · I',
  },
  'op36-mov2': {
    id: 'op36-mov2',
    opus: 'Op. 36 · 第二乐章',
    title: '第二乐章：孤独双簧管的冬夜民谣',
    subtitle: 'II. Andantino in modo di canzona',
    performer: '诺塞达指挥伦敦交响乐团',
    cueTime: '开篇双簧管独白与弦乐拨奏伴奏',
    listeningNote: '像疲惫不堪的深夜独自坐在桌前，一把双簧管吹出俄国苍茫的忧郁歌谣，怀念已逝的青春却又无力回到过去。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/15/e4/ec/15e4ec65-dc67-b248-9b21-142705de77d4/mzaf_4235610715744541034.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b0/31/be/b031bed9-42ad-5bf1-2aaf-a1f9ecd07734/0822231181064_cover.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 第四交响曲 第二乐章',
    youtubeQuery: 'Tchaikovsky Symphony No 4 Movement 2 Andantino',
    color: '#16388C',
    textColor: '#FFFFFF',
    badge: '第四交响曲 · II',
  },
  'op36-mov3': {
    id: 'op36-mov3',
    opus: 'Op. 36 · 第三乐章',
    title: '第三乐章：全弦乐拨奏的雪粒幻梦',
    subtitle: 'III. Scherzo. Pizzicato ostinato',
    performer: '诺塞达指挥伦敦交响乐团',
    cueTime: '全体弦乐手放下琴弓，纯手指拨弦齐奏',
    listeningNote: '音乐厅现场最令人叫绝的声景奇观！六十多位弦乐手全程用手指拨弦，像微醺时的零碎幻象，中段木管与军乐铜管悄然穿行。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8f/00/9c/8f009c30-a5e1-823b-52b9-b7d3170dab76/mzaf_10764524951703697243.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b0/31/be/b031bed9-42ad-5bf1-2aaf-a1f9ecd07734/0822231181064_cover.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 第四交响曲 第三乐章 拨奏',
    youtubeQuery: 'Tchaikovsky Symphony No 4 Movement 3 Pizzicato ostinato',
    color: '#16388C',
    textColor: '#FFFFFF',
    badge: '第四交响曲 · III',
  },
  'op36-mov4': {
    id: 'op36-mov4',
    opus: 'Op. 36 · 第四乐章',
    title: '第四乐章：小白桦狂欢与冲破命运',
    subtitle: 'IV. Finale. Allegro con fuoco',
    performer: '诺塞达指挥伦敦交响乐团',
    cueTime: '开篇火山爆发 → 命运号角卷土重来 → 狂喜尾声',
    listeningNote: '全乐队以烈火般的速射冲入俄国民歌《田野里有一棵小白桦》。命运号角中途再度闯入，但这次乐团用更炽热的欢腾将其彻底吞没。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/39/8a/6b/398a6ba1-6953-6597-41c8-1506c1a0d982/mzaf_13247553246810126198.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b0/31/be/b031bed9-42ad-5bf1-2aaf-a1f9ecd07734/0822231181064_cover.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 第四交响曲 第四乐章 穆拉文斯基',
    youtubeQuery: 'Tchaikovsky Symphony No 4 Movement 4 Finale',
    color: '#16388C',
    textColor: '#FFFFFF',
    badge: '第四交响曲 · IV',
  },
  'ext-swanlake': {
    id: 'ext-swanlake',
    opus: 'Op. 20 · 1876',
    title: '《天鹅湖》第二幕天鹅主题',
    subtitle: 'Swan Lake: Act II Scene',
    performer: '俄罗斯国家交响乐团',
    cueTime: '竖琴水纹上浮起的双簧管宿命旋律',
    listeningNote: '与本场曲目单写于同一年！他用交响乐的戏剧张力彻底改写了芭蕾舞剧只作伴奏的历史。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/0b/bc/d4/0bbcd416-4a12-b7ba-e62e-f14e5b3e56e1/mzaf_8122275071329675535.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music/v4/6c/2a/9e/6c2a9ebf-4a97-7852-80aa-d75bc63c3ac4/747313293278.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 天鹅湖 场景 交响乐团',
    youtubeQuery: 'Tchaikovsky Swan Lake Act II Scene Orchestra',
    color: '#1E4AD8',
    textColor: '#FFFFFF',
    badge: '芭蕾童话',
  },
  'ext-piano1': {
    id: 'ext-piano1',
    opus: 'Op. 23 · 1875',
    title: '《第一钢琴协奏曲》第一乐章',
    subtitle: 'Piano Concerto No. 1 in B-flat minor',
    performer: '范·克莱本（钢琴）× 康德拉申指挥 RCA 交响乐团',
    cueTime: '四声圆号呼唤与雷霆钢琴柱式和弦',
    listeningNote: '1958 年首届柴可夫斯基大赛金奖传奇实录。开篇那段只出现一次就再不重来的史诗主题，是古典乐史最豪迈的序幕。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4a/f4/95/4af495c1-3ad6-ec45-b31a-4f0e5eca1feb/mzaf_9765123698563127426.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/92/36/cc/9236ccc9-99f1-ca16-20aa-ece1ea56ddb7/mzi.znaljorg.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 第一钢琴协奏曲 范克莱本 阿格里奇',
    youtubeQuery: 'Tchaikovsky Piano Concerto No 1 Van Cliburn',
    color: '#FFCB1F',
    textColor: '#171717',
    badge: '协奏巅峰',
  },
  'ext-1812': {
    id: 'ext-1812',
    opus: 'Op. 49 · 1880',
    title: '《1812 序曲》',
    subtitle: '1812 Festival Overture',
    performer: '乌克兰国家交响乐团',
    cueTime: '马赛曲与东正教圣咏的对撞及真实礼炮',
    listeningNote: '《斯拉夫进行曲》的姊妹史诗篇，把真实火炮与教堂钟声直接写进总谱，展现老柴无与伦比的宏大场面调度。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ef/6c/d2/ef6cd24d-aa41-2fcd-9220-c9cce8ca7b88/mzaf_13798105301945090746.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Features114/v4/ef/df/b7/efdfb713-2935-0dfc-05e0-bbbe3a2daf8d/dj.aomjdzqh.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 1812序曲 真实礼炮 交响乐团',
    youtubeQuery: 'Tchaikovsky 1812 Overture Finale Orchestra',
    color: '#C82829',
    textColor: '#FFFFFF',
    badge: '斯拉夫史诗',
  },
  'ext-nutcracker': {
    id: 'ext-nutcracker',
    opus: 'Op. 71 · 1892',
    title: '《胡桃夹子》花之圆舞曲',
    subtitle: 'Waltz of the Flowers',
    performer: '伦敦交响乐团',
    cueTime: '竖琴华彩流泻引出圆号华丽圆舞曲',
    listeningNote: '晚年柴可夫斯基内心深处依然住着孩子。华丽竖琴分解和弦之后，圆号与弦乐旋转出冬夜最甜美的糖霜光泽。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f9/7b/3f/f97b3f56-4180-ebd4-b273-758db51cc44d/mzaf_12143907608890856596.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music/2a/5a/22/mzi.ztjwabfb.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 胡桃夹子 花之圆舞曲',
    youtubeQuery: 'Tchaikovsky Nutcracker Waltz of the Flowers LSO',
    color: '#FF5AA5',
    textColor: '#171717',
    badge: '冬夜童话',
  },
  'ext-sym6': {
    id: 'ext-sym6',
    opus: 'Op. 74 · 1893',
    title: '《第六交响曲「悲怆」》终乐章',
    subtitle: 'IV. Finale: Adagio lamentoso',
    performer: '伯恩斯坦指挥纽约爱乐乐团',
    cueTime: '打破惯例以慢板收尾，弦乐声部缓缓熄灭',
    listeningNote: '首演九天后柴可夫斯基辞世。如果说《第四》最终冲破命运狂喜，这部绝笔则像心跳渐弱，最终沉入低音提琴的彻底寂静。',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4d/0c/a0/4d0ca0d9-b660-7e42-274a-1ff4bfafe90a/mzaf_7959769937467197335.plus.aac.p.m4a',
    artworkUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b2/c3/c4/b2c3c4bb-b7b3-dba5-fdae-1b1cdecc83dc/00028941960429.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: '柴可夫斯基 第六交响曲 悲怆 第四乐章 伯恩斯坦',
    youtubeQuery: 'Tchaikovsky Symphony No 6 Movement 4 Bernstein',
    color: '#5B2C6F',
    textColor: '#FFFFFF',
    badge: '悲剧绝笔',
  },
};

export interface StormTimelineNode {
  date: string;
  opus: string;
  title: string;
  mood: string;
  color: string;
  story: string;
  letterQuote: string;
}

export const STORM_TIMELINE: StormTimelineNode[] = [
  {
    date: '1876 年 9 月',
    opus: 'Op. 31',
    title: '《斯拉夫进行曲》五天写就',
    mood: '战火与民族悲怆',
    color: '#C82829',
    story: '俄土战争爆发前夕，莫斯科筹办伤兵慈善音乐会。柴可夫斯基翻开塞尔维亚民歌集，仅用五天便谱出这部从低音暗涌直冲凯旋的交响进行曲。',
    letterQuote: '“演出现场几乎引发了一场爱国风暴，全场起立欢呼。”——致弟弟莫杰斯特',
  },
  {
    date: '1876 年 12 月',
    opus: 'Op. 33',
    title: '逃回莫扎特时代的《洛可可》',
    mood: '清澈典雅的庇护所',
    color: '#0D8A72',
    story: '面对现实焦虑，柴可夫斯基为莫斯科音乐学院大提琴同事菲岑哈根写下这部轻盈灵动的变奏曲，彻底卸下沉重戏剧，只留下十八世纪沙龙的微风。',
    letterQuote: '“莫扎特是音乐界的基督，他让我重新相信秩序与纯洁。”',
  },
  {
    date: '1877 年 7 月',
    opus: '人生地震',
    title: '九周灾难婚姻与精神崩溃',
    mood: '濒临窒息的寒冬',
    color: '#5B2C6F',
    story: '为了堵住流言，他仓促迎娶素昧平生的仰慕者安东尼娜。婚后数周便陷入剧烈抑郁，甚至在初秋深夜走入冰冷的莫斯科河，最终被弟弟救往瑞士疗养。',
    letterQuote: '“我再也撑不住了，哪怕只剩音乐，我也必须逃离莫斯科。”',
  },
  {
    date: '1878 年 1 月',
    opus: 'Op. 36',
    title: '《第四交响曲》涅槃定稿',
    mood: '直面命运并冲破重围',
    color: '#16388C',
    story: '富孀梅克夫人伸出匿名援手，每年资助六千卢布换取彼此永不相见。在威尼斯与圣雷莫的冬日阳光下，柴可夫斯基写下他第一部真正意义上的命运交响曲。',
    letterQuote: '“这首交响曲只属于我们两人，献给我最好的朋友。”——致梅克夫人',
  },
];

export interface RococoVariationItem {
  id: string;
  label: string;
  tempo: string;
  keyMood: string;
  technique: string;
  tip: string;
  trackId?: string;
}

export const ROCOCO_VARIATIONS: RococoVariationItem[] = [
  {
    id: 'theme',
    label: '主题 Thema',
    tempo: 'Moderato semplice',
    keyMood: 'A 大调 · 明朗古典',
    technique: '大提琴中音区纯净歌唱',
    tip: '记住这十六小节清澈旋律，接下来七段变奏都是它的七副装束。',
    trackId: 'op33-rococo-theme',
  },
  {
    id: 'var1',
    label: '第一变奏',
    tempo: 'Tempo della Thema',
    keyMood: 'A 大调 · 轻快三连音',
    technique: '流畅分解音型与长笛应答',
    tip: '大提琴像踩着细碎舞步，木管轻声在背后伴舞。',
  },
  {
    id: 'var2',
    label: '第二变奏',
    tempo: 'Tempo della Thema',
    keyMood: 'A 大调 · 活泼对答',
    technique: '大提琴与弦乐团快速抛接',
    tip: '注意独奏与乐团你一句我一句的俏皮抢话。',
  },
  {
    id: 'var3',
    label: '第三变奏 ★',
    tempo: 'Andante sostenuto',
    keyMood: 'C 大调 · 深情咏叹',
    technique: '高音区绵长连弓歌唱',
    tip: '全曲最催泪的抒情核心！闭眼感受大提琴像人声般的呼吸起伏。',
    trackId: 'op33-rococo-var3',
  },
  {
    id: 'var4',
    label: '第四变奏',
    tempo: 'Andante grazioso',
    keyMood: 'A 大调 · 优雅花腔',
    technique: '精致装饰音与跳弓',
    tip: '从深情瞬间切回洛可可宫廷的纤细精巧。',
  },
  {
    id: 'var5',
    label: '第五变奏 + 华彩',
    tempo: 'Allegro moderato',
    keyMood: 'A 大调 · 炫技独舞',
    technique: '颤音华彩 Cadenza 独奏',
    tip: '乐团突然静默，舞台完全交给大提琴家独自炫技——切记华彩结束先别鼓掌！',
  },
  {
    id: 'var6',
    label: '第六变奏',
    tempo: 'Andante',
    keyMood: 'd 小调 · 暗夜叹息',
    technique: '唯一的小调变奏，深沉内省',
    tip: '全曲唯一蒙上俄国冬日阴影的片刻，为终曲爆发蓄力。',
  },
  {
    id: 'var7',
    label: '第七变奏 & 尾声 ★',
    tempo: 'Allegro vivo',
    keyMood: 'A 大调 · 火焰冲刺',
    technique: '极速跳弓、泛音与高把位疾驰',
    tip: '大提琴炫技全开，乐团齐鸣收尾——这时可以尽情献上热烈掌声！',
    trackId: 'op33-rococo-var7',
  },
];

export interface Sym4Movement {
  num: string;
  title: string;
  tempo: string;
  duration: string;
  tension: number;
  fatePresence: string;
  spotlightInstrument: string;
  letterMeaning: string;
  liveCue: string;
  trackId: string;
}

export const SYM4_MOVEMENTS: Sym4Movement[] = [
  {
    num: 'I',
    title: '命运的宣判与摇摆风暴',
    tempo: 'Andante sostenuto — Moderato con anima',
    duration: '约 18 分钟',
    tension: 96,
    fatePresence: '核心登场 × 4 次突袭',
    spotlightInstrument: '圆号 · 大管 · 单簧管',
    letterMeaning: '柴可夫斯基在信中直言：开篇铜管齐鸣便是命运本身，它不容妥协，一次次碾碎人们对幸福的短暂幻想。',
    liveCue: '开场第 1 秒屏息听圆号齐奏；中段单簧管吹出甜蜜圆舞曲幻梦时，留意铜管如何冷酷闯入打断。',
    trackId: 'op36-mov1',
  },
  {
    num: 'II',
    title: '孤独双簧管的冬夜民谣',
    tempo: 'Andantino in modo di canzona',
    duration: '约 9 分钟',
    tension: 52,
    fatePresence: '暂时退场 · 回忆喘息',
    spotlightInstrument: '双簧管独奏 · 大提琴',
    letterMeaning: '工作一天后独自坐在桌前，翻开书本却读不进去，脑海里涌起对逝去岁月的淡淡忧伤。',
    liveCue: '盯住乐团中央的双簧管首席，在极轻的弦乐拨奏上吹出全曲最纯净的俄国忧郁民歌。',
    trackId: 'op36-mov2',
  },
  {
    num: 'III',
    title: '全弦乐拨奏的微醺幻境',
    tempo: 'Scherzo. Pizzicato ostinato',
    duration: '约 5 分钟',
    tension: 66,
    fatePresence: '无命运 · 轻盈奇观',
    spotlightInstrument: '全体弦乐拨奏 · 短笛与铜管',
    letterMeaning: '没有具体悲喜，像喝过几杯酒后脑海里闪过的零碎画面：远方传来醉汉歌谣与军乐队脚步声。',
    liveCue: '肉眼必看名场面！全体小提琴、中提琴、大提琴与低音提琴手全程不用琴弓，只靠手指拨弦。',
    trackId: 'op36-mov3',
  },
  {
    num: 'IV',
    title: '小白桦狂欢与冲破重围',
    tempo: 'Finale. Allegro con fuoco',
    duration: '约 9 分钟',
    tension: 100,
    fatePresence: '终极决战 · 被喜悦吞没',
    spotlightInstrument: '全铜管 · 铙钹定音鼓 · 木管',
    letterMeaning: '若你在自己身上找不到快乐，就走进人群吧。命运号角虽再次降临，但人间欢腾足以让你活下去。',
    liveCue: '留意木管奏出俄国民歌《小白桦》，随后命运号角突然回马枪，最后三分钟乐团以惊人速度狂飙收尾。',
    trackId: 'op36-mov4',
  },
];

export const TCHAIK_QUIZ = [
  {
    id: 'tq1',
    clue: '你在音乐会现场看到一个奇观：整整五分钟里，台上六十多位弦乐手全部放下琴弓，只用手指飞快拨弦，中间穿插着像游行队伍般的木管与铜管。你正在听哪一段？',
    options: [
      { label: '《第四交响曲》第三乐章（全弦乐拨奏谐谑曲）', correct: true },
      { label: '《斯拉夫进行曲》开篇葬礼进行曲', correct: false },
      { label: '《洛可可主题变奏曲》第三变奏', correct: false },
    ],
    explanation: '答对了！Pizzicato ostinato（持续拨奏）正是《第四交响曲》第三乐章的独门绝技，现场视觉与听觉冲击力都极强。',
  },
  {
    id: 'tq2',
    clue: '《洛可可主题变奏曲》虽然写于柴可夫斯基最焦虑的 1876 年底，听起来却异常清澈轻盈、毫无铜管轰鸣。这是因为他在向哪位作曲家致敬？',
    options: [
      { label: '理查德·瓦格纳', correct: false },
      { label: '沃尔夫冈·阿马德乌斯·莫扎特', correct: true },
      { label: '埃克托·柏辽兹', correct: false },
    ],
    explanation: '精准！柴可夫斯基一生视莫扎特为精神灯塔，《洛可可》刻意缩减乐团编制，向十八世纪古典秩序致敬。',
  },
  {
    id: 'tq3',
    clue: '《第四交响曲》第四乐章欢腾到一半，整个乐团突然刹停，圆号与全铜管吹出冷酷沉重的齐奏动机。这串音符来自哪里？',
    options: [
      { label: '《斯拉夫进行曲》里的沙俄国歌', correct: false },
      { label: '第一乐章开篇第 1 秒的「命运号角」卷土重来', correct: true },
      { label: '《天鹅湖》里的双簧管主题', correct: false },
    ],
    explanation: '听得太敏锐了！这是柴可夫斯基最擅长的循环主题手法：命运在狂欢中再次敲门，但终乐章没有屈服，而是用更炽热的欢呼冲破阴霾。',
  },
  {
    id: 'tq4',
    clue: '为什么今晚曲目单里的三部作品（Op.31、Op.33、Op.36）被我们称为「十八个月里的三副面孔」？',
    options: [
      { label: '它们分别写于老柴的少年、中年与晚年', correct: false },
      { label: '它们全部写于 1876—1878 年，横跨战火、优雅逃避与婚姻崩溃后的重生', correct: true },
      { label: '它们都是由梅克夫人亲自执笔配器', correct: false },
    ],
    explanation: '满分理解！短短一年半里，从 Op.31 的民族激情到 Op.33 的古典避风港，再到 Op.36 的撕裂与新生，这场音乐会就是老柴灵魂的立体切片。',
  },
];

export const CONCERT_BINGO = [
  { id: 'b1', tag: 'Op.31 听点', text: '听出《斯拉夫进行曲》开篇低音弦乐如葬礼鼓点般的暗涌，直到铜管炸出《天佑沙皇》' },
  { id: 'b2', tag: 'Op.33 听点', text: '在《洛可可》第三变奏里，感受大提琴攀上高音弦时近似人声的颤音呼吸' },
  { id: 'b3', tag: '现场礼仪', text: '《洛可可》第五变奏大提琴华彩独奏结束后忍住不鼓掌，等待第七变奏终曲火花落地' },
  { id: 'b4', tag: 'Op.36 · I', text: '被第四交响曲开场第 1 秒的圆号「命运号角」直击胸口' },
  { id: 'b5', tag: 'Op.36 · III', text: '亲眼见证第三乐章全体弦乐手同时收起琴弓、只用手指拨弦的震撼场面' },
  { id: 'b6', tag: 'Op.36 · IV', text: '在终乐章狂欢中捕捉到命运号角卷土重来，并跟着最后三分钟的冲刺起鸡皮疙瘩' },
];
