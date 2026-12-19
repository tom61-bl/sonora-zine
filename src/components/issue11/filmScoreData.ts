export interface FilmTrack {
  id: string;
  title: string;
  film: string;
  year: string;
  composer: string;
  director: string;
  performer: string;
  genre: 'sci-fi' | 'drama' | 'noir-nostalgia' | 'fantasy' | 'eastern';
  genreLabel: string;
  eraTag: string;
  techniqueTag: string;
  cueTime: string;
  listeningNote: string;
  previewUrl: string;
  artworkUrl: string;
  bilibiliQuery: string;
  youtubeQuery: string;
  color: string;
  textColor: string;
  filmCode: string;
}

export const FILM_TRACKS: Record<string, FilmTrack> = {
  'starwars-imperial': {
    id: 'starwars-imperial',
    title: "The Imperial March (Darth Vader's Theme)",
    film: '星球大战：帝国反击战',
    year: '1980',
    composer: 'John Williams 约翰·威廉姆斯',
    director: 'Irvin Kershner',
    performer: 'John Williams & London Symphony Orchestra',
    genre: 'sci-fi',
    genreLabel: '科幻史诗',
    eraTag: '1980 · 交响复兴',
    techniqueTag: '主导动机 Leitmotif',
    cueTime: '00:00 小军鼓与低音弦乐齐步 → 00:09 铜管宣告帝国降临',
    listeningNote:
      '全影史最著名的反派动机。降小六度与三连音进行曲节拍叠加，只要前三个铜管音符响起，哪怕达斯·维达还没走入镜头，观众已经感受到绝对权力的窒息压迫。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ac/74/e4/ac74e4a8-c0cc-d1be-c860-69b4352aa5bb/mzaf_929035722676796506.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/0a/5d/af/0a5daf0f-34f0-6413-9b8c-fe668663b3dd/18UMGIM22122.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: '帝国进行曲 约翰威廉姆斯 伦敦交响乐团 现场',
    youtubeQuery: 'The Imperial March John Williams London Symphony Orchestra',
    color: '#E63946',
    textColor: '#FFFFFF',
    filmCode: 'REEL 01 · 35MM',
  },
  'inception-time': {
    id: 'inception-time',
    title: 'Time',
    film: '盗梦空间 Inception',
    year: '2010',
    composer: 'Hans Zimmer 汉斯·季默',
    director: 'Christopher Nolan',
    performer: 'Hans Zimmer · Original Motion Picture Soundtrack',
    genre: 'sci-fi',
    genreLabel: '科幻史诗',
    eraTag: '2010 · 声音建筑',
    techniqueTag: '管弦与电声融合',
    cueTime: '00:00 极简四和弦钢琴 → 01:40 低频铜管与失真电吉他筑起音墙',
    listeningNote:
      '整首曲子几乎只围绕四个缓慢循环的和弦推进，却用层层叠加的弦乐、低音铜管与电子合成低频，把梦境苏醒与重返现实的失重感推向眩晕高潮，最后瞬间抽空只剩孤独钢琴。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/1d/a4/e01da4a2-a75f-7ebf-9971-3d49e17efc57/mzaf_10500078769097048384.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2b/62/eb/2b62ebd7-aa99-988a-0fee-714162f6fbeb/093624965008.jpg/100x100bb.jpg',
    bilibiliQuery: '盗梦空间 Time Hans Zimmer 现场版',
    youtubeQuery: 'Hans Zimmer Time Inception Official Soundtrack',
    color: '#00A8E8',
    textColor: '#141414',
    filmCode: 'REEL 02 · IMAX',
  },
  'interstellar-cornfield': {
    id: 'interstellar-cornfield',
    title: 'Cornfield Chase',
    film: '星际穿越 Interstellar',
    year: '2014',
    composer: 'Hans Zimmer 汉斯·季默',
    director: 'Christopher Nolan',
    performer: 'Hans Zimmer · Original Motion Picture Soundtrack',
    genre: 'sci-fi',
    genreLabel: '科幻史诗',
    eraTag: '2014 · 管风琴宇宙',
    techniqueTag: '音色建筑学',
    cueTime: '00:00 极简钢琴琶音 → 00:48 伦敦圣殿教堂管风琴轰然铺展',
    listeningNote:
      '诺兰给季默的命题作文只有一页关于父爱的信，连电影类型都没告诉他。季默用教堂管风琴替代传统科幻合成器，让每一次气流震动都像宇宙呼吸，把玉米地追逐写成人类仰望星空的序章。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/ee/23/3aee2300-f6f7-a006-e20f-28092e814cbe/mzaf_1624587954644600228.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f4/5b/73/f45b735a-8d7a-9713-b217-0f8e1593c28b/794043201943.jpg/100x100bb.jpg',
    bilibiliQuery: '星际穿越 Cornfield Chase Hans Zimmer 原声',
    youtubeQuery: 'Cornfield Chase Hans Zimmer Interstellar Soundtrack',
    color: '#FFB703',
    textColor: '#141414',
    filmCode: 'REEL 03 · 70MM',
  },
  'schindler-theme': {
    id: 'schindler-theme',
    title: "Theme from Schindler's List",
    film: '辛德勒的名单',
    year: '1993',
    composer: 'John Williams 约翰·威廉姆斯',
    director: 'Steven Spielberg',
    performer: 'John Williams, Itzhak Perlman & Boston Symphony Orchestra',
    genre: 'drama',
    genreLabel: '历史剧情',
    eraTag: '1993 · 人道悲歌',
    techniqueTag: '独奏乐器拟人化',
    cueTime: '00:00 帕尔曼独奏小提琴切入 → 01:12 乐团弦乐极克制地托底',
    listeningNote:
      '当威廉姆斯看完粗剪，对斯皮尔伯格说这部片子需要比我更好的作曲家，斯皮尔伯格回他：我知道，但他们都去世了。帕尔曼揉弦中克制的颤抖，让一把小提琴承担了百万生灵的悼词。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/87/66/5f/87665fc0-803f-a5a9-e2c8-1650fa8d2971/mzaf_2983154669099044974.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5b/9e/40/5b9e404f-0c3e-1950-f83d-19ea359c6e34/00008811096922.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: '辛德勒的名单主题曲 帕尔曼 小提琴 现场',
    youtubeQuery: "Theme from Schindler's List Itzhak Perlman John Williams",
    color: '#E63946',
    textColor: '#FFFFFF',
    filmCode: 'REEL 04 · B&W',
  },
  'oppenheimer-music': {
    id: 'oppenheimer-music',
    title: 'Can You Hear the Music',
    film: '奥本海默 Oppenheimer',
    year: '2023',
    composer: 'Ludwig Göransson 路德维希·戈兰松',
    director: 'Christopher Nolan',
    performer: 'Ludwig Göransson · Original Motion Picture Soundtrack',
    genre: 'drama',
    genreLabel: '历史剧情',
    eraTag: '2023 · 量子变速',
    techniqueTag: '节拍加速与科学听觉化',
    cueTime: '00:00 单把小提琴粒子震颤 → 00:45 21 次连续变速推向裂变临界点',
    listeningNote:
      '不到两分钟内隐藏了 21 次精密速度变化，乐手全靠耳机节拍器硬核演奏。戈兰松用小提琴滑音模拟电子跃迁，把量子力学从抽象公式变成一场令人心跳骤停的听觉核裂变。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0d/b0/b8/0db0b839-4fbc-2bb6-e280-3c9dc1302cf2/mzaf_12466660795519790459.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/27/fa/ca/27faca2e-7f7a-cf17-ae3e-647294d52713/697.jpg/100x100bb.jpg',
    bilibiliQuery: '奥本海默 Can You Hear the Music 配乐解析',
    youtubeQuery: 'Can You Hear the Music Ludwig Goransson Oppenheimer',
    color: '#FFB703',
    textColor: '#141414',
    filmCode: 'REEL 05 · IMAX',
  },
  'godfather-waltz': {
    id: 'godfather-waltz',
    title: 'The Godfather Waltz',
    film: '教父 The Godfather',
    year: '1972',
    composer: 'Nino Rota 尼诺·罗塔',
    director: 'Francis Ford Coppola',
    performer: 'Nino Rota & Carlo Savina · Original Soundtrack',
    genre: 'noir-nostalgia',
    genreLabel: '黑帮与怀旧',
    eraTag: '1972 · 西西里宿命',
    techniqueTag: '音画对位与地域音色',
    cueTime: '00:00 孤寂独奏小号起调 → 00:32 手风琴与弦乐转入三拍子华尔兹',
    listeningNote:
      '黑帮片通常用紧张打击乐制造威慑，尼诺·罗塔却用一把微微沙哑的独奏小号和三拍子西西里民谣华尔兹，把血腥家族写成一场优雅而无法逃脱的古典悲剧。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2a/ab/2f/2aab2f1a-b279-79f3-b87a-e7f55a72d194/mzaf_93647210689196135.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2f/60/1d/2f601d13-4531-dbdc-bb25-334be4a1018f/00602547196729.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: '教父原声 The Godfather Waltz Nino Rota',
    youtubeQuery: 'The Godfather Waltz Nino Rota Original Soundtrack',
    color: '#E63946',
    textColor: '#FFFFFF',
    filmCode: 'REEL 06 · 35MM',
  },
  'paradiso-love': {
    id: 'paradiso-love',
    title: 'Love Theme',
    film: '天堂电影院 Cinema Paradiso',
    year: '1988',
    composer: 'Ennio Morricone 埃尼奥·莫里康内',
    director: 'Giuseppe Tornatore',
    performer: 'Ennio Morricone · Original Motion Picture Soundtrack',
    genre: 'noir-nostalgia',
    genreLabel: '黑帮与怀旧',
    eraTag: '1988 · 银幕情书',
    techniqueTag: '情感延迟释放',
    cueTime: '00:00 温柔弦乐如胶片光束亮起 → 00:55 旋律爬升至回忆决堤点',
    listeningNote:
      '由莫里康内与儿子安德烈共同谱写。终幕三分钟里，成年多多独自坐在放映厅观看老放映员留下的接吻镜头剪辑，整段画面没有一句台词，全靠这首弦乐把三十年遗憾化作银幕泪光。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/Music/v4/6c/92/08/6c92089e-856a-5ab0-3263-09997bdb4845/mzaf_4517677511183619037.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e8/67/c8/e867c8c3-dbe2-5a91-4f90-1fb79240e0a6/dj.pkxyvver.png/100x100bb.jpg',
    bilibiliQuery: '天堂电影院 Love Theme 莫里康内 现场',
    youtubeQuery: 'Cinema Paradiso Love Theme Ennio Morricone',
    color: '#00A8E8',
    textColor: '#141414',
    filmCode: 'REEL 07 · 35MM',
  },
  'ecstasy-gold': {
    id: 'ecstasy-gold',
    title: 'The Ecstasy of Gold',
    film: '黄金三镖客',
    year: '1966',
    composer: 'Ennio Morricone 埃尼奥·莫里康内',
    director: 'Sergio Leone',
    performer: 'Ennio Morricone · Original Motion Picture Soundtrack',
    genre: 'noir-nostalgia',
    genreLabel: '黑帮与怀旧',
    eraTag: '1966 · 西部歌剧',
    techniqueTag: '先有音乐后剪辑',
    cueTime: '00:00 钢琴与女高音吟唱 → 01:10 铜管与合唱轰鸣掀起墓地狂奔',
    listeningNote:
      '导演莱昂内坚持先录完配乐再上片场放给演员听。当图科在五千座墓碑间疯狂奔跑，镜头剪辑节拍完全踩在女高音埃达·德尔奥索与管弦乐不断抬升的声浪上，彻底改写西部片美学。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/43/d6/5443d6d2-574c-1352-aa76-cd4d4c0540a7/mzaf_3946620439450132340.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/4f/1b/0a/4f1b0a74-1951-bd22-3b1a-ad516eb0ec13/00724359862156.rgb.jpg/100x100bb.jpg',
    bilibiliQuery: '黄金三镖客 The Ecstasy of Gold 莫里康内',
    youtubeQuery: 'The Ecstasy of Gold Ennio Morricone Official',
    color: '#FFB703',
    textColor: '#141414',
    filmCode: 'REEL 08 · SCOPE',
  },
  'spirited-summer': {
    id: 'spirited-summer',
    title: "One Summer's Day (あの夏へ)",
    film: '千与千寻 Spirited Away',
    year: '2001',
    composer: 'Joe Hisaishi 久石让',
    director: '宫崎骏 Hayao Miyazaki',
    performer: 'Joe Hisaishi · Original Soundtrack',
    genre: 'fantasy',
    genreLabel: '奇幻动画',
    eraTag: '2001 · 神隐钢琴',
    techniqueTag: '四度音程与留白',
    cueTime: '00:00 晶莹钢琴高音切入 → 00:48 弦乐温柔拥抱成长的悸动',
    listeningNote:
      '久石让刻意避开甜腻的三度大调和弦，用带有东方悬疑与清澈感的四度音程和留白停顿，把十岁少女误入神明世界的不安、好奇与告别童年全部藏进几颗钢琴单音里。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/bf/a2/a2bfa255-786b-551c-2433-f40d5b7cbb6e/mzaf_6741552970465711655.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/12/dc/cf/12dccf7e-32ce-12e8-03fe-37574d6c2197/TKCA-72165.jpg/100x100bb.jpg',
    bilibiliQuery: '千与千寻 那个夏天 久石让 武道馆',
    youtubeQuery: "One Summer's Day Joe Hisaishi Spirited Away OST",
    color: '#00A8E8',
    textColor: '#141414',
    filmCode: 'REEL 09 · ANIME',
  },
  'lotr-hobbits': {
    id: 'lotr-hobbits',
    title: 'Concerning Hobbits',
    film: '指环王：护戒使者',
    year: '2001',
    composer: 'Howard Shore 霍华德·肖',
    director: 'Peter Jackson',
    performer: 'Howard Shore · Original Motion Picture Soundtrack',
    genre: 'fantasy',
    genreLabel: '奇幻动画',
    eraTag: '2001 · 中土世界观',
    techniqueTag: '族群音色地图',
    cueTime: '00:00 凯尔特锡哨吹响晨光 → 00:40 民间小提琴与大提琴轻快起舞',
    listeningNote:
      '霍华德·肖为中土世界的每个种族分配了专属乐器家族：精灵是空灵合唱，矮人是粗犷男声，魔多是金属工业打击乐，而夏尔霍比特人则是温润的爱尔兰锡哨与乡村小提琴。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cd/1e/2c/cd1e2c74-a074-aa60-ec24-8abee7dcec43/mzaf_12399500222028997548.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/cd/de/f5/cddef582-a63b-1119-8983-53105a8f494d/mzi.bwecfgra.jpg/100x100bb.jpg',
    bilibiliQuery: '指环王 Concerning Hobbits Howard Shore 原声',
    youtubeQuery: 'Concerning Hobbits Howard Shore Lord of the Rings',
    color: '#FFB703',
    textColor: '#141414',
    filmCode: 'REEL 10 · 35MM',
  },
  'lastemperor-main': {
    id: 'lastemperor-main',
    title: 'The Last Emperor (Theme)',
    film: '末代皇帝 The Last Emperor',
    year: '1987',
    composer: 'Ryuichi Sakamoto 坂本龙一',
    director: 'Bernardo Bertolucci',
    performer: 'Ryuichi Sakamoto · Original Soundtrack',
    genre: 'eastern',
    genreLabel: '东方美学',
    eraTag: '1987 · 紫禁城回响',
    techniqueTag: '中西调式交融',
    cueTime: '00:00 宏阔西洋弦乐铺陈 → 00:35 中国五声音阶与二胡韵味浮现',
    listeningNote:
      '坂本龙一在片场客串甘粕正彦，杀青后临时受命在两周内狂写四十多段配乐。他把西方宏大管弦乐与东方五声旋律编织在一起，写出了封建帝国落幕时的孤绝与时代沧桑。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/43/fe/b8/43feb864-cebb-0dc9-b515-53d043ffe4b8/mzaf_13664364095558590978.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e2/3a/8a/e23a8ac2-280e-82b1-bfd7-fee1c06c9cee/05099951940157.jpg/100x100bb.jpg',
    bilibiliQuery: '末代皇帝 坂本龙一 原声 现场',
    youtubeQuery: 'The Last Emperor Theme Ryuichi Sakamoto Original Soundtrack',
    color: '#E63946',
    textColor: '#FFFFFF',
    filmCode: 'REEL 11 · 35MM',
  },
  'inmood-yumeji': {
    id: 'inmood-yumeji',
    title: "Yumeji's Theme",
    film: '花样年华 In the Mood for Love',
    year: '2000',
    composer: 'Shigeru Umebayashi 梅林茂',
    director: '王家卫 Wong Kar-wai',
    performer: 'Shigeru Umebayashi · Original Motion Picture Soundtrack',
    genre: 'eastern',
    genreLabel: '东方美学',
    eraTag: '2000 · 旗袍慢镜',
    techniqueTag: '重复循环与克制暗涌',
    cueTime: '00:00 拨弦建立摇曳三拍 → 00:14 独奏大提琴与弦乐拉出宿命华尔兹',
    listeningNote:
      '王家卫在《花样年华》中九次使用这段不足两分半钟的华尔兹。每一次周慕云与苏丽珍在昏黄雨巷擦肩，慢镜头配合紧绷的大提琴拨奏，替两个永远不敢开口的成年人说尽隐忍。',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8e/1e/b4/8e1eb4b4-ca41-d608-31b8-b508253cefac/mzaf_12511313421681514115.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4c/91/18/4c911843-e35e-6710-b611-8cd48eb19ec6/cover.jpg/100x100bb.jpg',
    bilibiliQuery: '花样年华 Yumejis Theme 梅林茂',
    youtubeQuery: "Yumeji's Theme Shigeru Umebayashi In the Mood for Love",
    color: '#00A8E8',
    textColor: '#141414',
    filmCode: 'REEL 12 · 35MM',
  },
};

export const FILM_TRACK_LIST: FilmTrack[] = Object.values(FILM_TRACKS);

/* ==================== SECTION 1: SAME RAINY SCENE, 3 MUSICAL LENSES ==================== */
export interface RainSceneLens {
  id: string;
  label: string;
  genreTag: string;
  trackId: string;
  tintOverlay: string;
  accentColor: string;
  subtitle: string;
  psychology: string;
  directorNote: string;
}

export const RAIN_SCENE_LENSES: RainSceneLens[] = [
  {
    id: 'noir',
    label: '版本 A · 宿命黑帮片',
    genreTag: '配乐：《教父》小号华尔兹',
    trackId: 'godfather-waltz',
    tintOverlay: 'from-[#141414]/80 via-[#4A1216]/65 to-[#141414]/90',
    accentColor: '#E63946',
    subtitle: '“今晚过后，他再也回不了西西里。”',
    psychology:
      '独奏小号的沙哑拖音与缓慢三拍子，立刻把画面里的雨夜男人改写成背负血债的家族掌舵人。雨滴不再清爽，而是宿命降临前的倒计时。',
    directorNote: '同样一秒画面，音乐把人物身份从路人变成了悲剧枭雄。',
  },
  {
    id: 'arthouse',
    label: '版本 B · 东方克制文艺片',
    genreTag: '配乐：《花样年华》梦二主题',
    trackId: 'inmood-yumeji',
    tintOverlay: 'from-[#1B1711]/75 via-[#6E4B1F]/55 to-[#141414]/88',
    accentColor: '#FFB703',
    subtitle: '“如果多一张船票，你会不会跟我走？”',
    psychology:
      '拨弦三拍子与大提琴的细密拉锯，让时间自动放慢成 24 帧抽格。你瞬间觉得伞下站着一个刚与爱人错身、却永远不会回头的寂寞灵魂。',
    directorNote: '观众大脑会自动补全前史——音乐替镜头拍完了没拍出来的那段戏。',
  },
  {
    id: 'scifi',
    label: '版本 C · 科幻悬疑大片',
    genreTag: '配乐：《盗梦空间》Time',
    trackId: 'inception-time',
    tintOverlay: 'from-[#071824]/80 via-[#004A6E]/60 to-[#141414]/90',
    accentColor: '#00A8E8',
    subtitle: '“如果雨滴开始倒流，说明我们还在第二层梦境。”',
    psychology:
      '极简钢琴与持续抬升的低频音墙注入巨大失重感。普通街灯突然像某种信号塔，观众本能地开始怀疑眼前的现实世界是不是一场模拟实验。',
    directorNote: '配乐决定了电影的类型锚点：它比台词更早通知你的杏仁核该害怕还是该流泪。',
  },
];

/* ==================== SECTION 2: 4 FILM SCORING TECHNIQUES ==================== */
export interface ScoreTechnique {
  id: string;
  number: string;
  name: string;
  english: string;
  tagline: string;
  color: string;
  textColor: string;
  mechanism: string;
  howToSpot: string;
  classicCase: string;
  trackId: string;
  diagramSteps: { label: string; detail: string }[];
}

export const SCORE_TECHNIQUES: ScoreTechnique[] = [
  {
    id: 'leitmotif',
    number: '01',
    name: '主导动机',
    english: 'LEITMOTIF',
    tagline: '给人物、物品或命运贴上专属声音指纹',
    color: '#FFB703',
    textColor: '#141414',
    mechanism:
      '源自瓦格纳歌剧的叙事黑科技：为角色、阵营或情感编写一段极短的标志性旋律。随着剧情推进，作曲家通过改变配器、速度或调式，让动机“跟着角色一起成长或黑化”。',
    howToSpot:
      '下次看系列大片时，留意反派或宝物还没出场前，乐队里是不是先悄悄飘出了那几个熟悉的音符。',
    classicCase:
      '《星球大战》里的《帝国进行曲》代表达斯·维达的钢铁意志；到了《绝地归来》他临终摘下面具时，同一个旋律改由柔弱的竖琴与长笛极慢吹出，暴君瞬间变回垂暮父亲。',
    trackId: 'starwars-imperial',
    diagramSteps: [
      { label: '首次绑定', detail: '角色登场 + 清晰旋律原型（全铜管强奏）' },
      { label: '变形暗示', detail: '换小提琴或放慢节奏，透露人物内心动摇' },
      { label: '无画先声', detail: '人未现身动机先响，瞬间拉满悬念' },
    ],
  },
  {
    id: 'counterpoint',
    number: '02',
    name: '音画同步 vs 音画对位',
    english: 'MICKEY-MOUSING vs COUNTERPOINT',
    tagline: '顺着画面放大情绪，还是反着画面制造寒意？',
    color: '#E63946',
    textColor: '#FFFFFF',
    mechanism:
      '音画同步让音乐严丝合缝地追随动作与情绪（奔跑配急弦、重逢配大提琴）；而更高级的“音画对位”故意让音乐与画面背道而驰——越是残酷暴力，音乐越优雅平静，在反差中生出深层悲悯或冷峻讽刺。',
    howToSpot:
      '遇到打斗、暗杀或灾难场面，如果配乐突然响起华尔兹、圣咏或童谣，那就是导演正在使用高阶对位手法。',
    classicCase:
      '《教父》洗礼蒙太奇中，教堂圣洁管风琴与五场冷血暗杀平行剪辑；《教父华尔兹》则用怀旧小号将黑手党血火写成一场家族挽歌。',
    trackId: 'godfather-waltz',
    diagramSteps: [
      { label: '音画同步', detail: '紧张镜头 + 急促打击乐 → 肾上腺素加倍' },
      { label: '音画对位', detail: '暴力或悲剧 + 优雅华尔兹 → 震撼心理反差' },
      { label: '高级留白', detail: '音乐拒绝替你喊口号，把判断权交回观众' },
    ],
  },
  {
    id: 'silence',
    number: '03',
    name: '彻底静默的核武器',
    english: 'THE POWER OF SILENCE',
    tagline: '影史最震耳欲聋的声音，往往是突然拔掉所有音轨',
    color: '#00A8E8',
    textColor: '#141414',
    mechanism:
      '当交响乐团已经把声压推到 100 分贝，突然在最关键的 1 秒把所有配乐、甚至环境音全部抽空，观众的耳朵会因为巨大的真空反差而产生生理性的屏息与眩晕。',
    howToSpot:
      '大场面高潮前，如果音乐突然断崖式消失，别以为影院音箱坏了——这是最顶级的情绪引爆器。',
    classicCase:
      '《奥本海默》三位一体核爆闪光瞬间彻底静音长达数十秒，把光速与声速的物理时间差变成最令人战栗的心理煎熬；《盗梦空间》结尾音乐骤停只留陀螺轻响。',
    trackId: 'oppenheimer-music',
    diagramSteps: [
      { label: '持续蓄压', detail: '21 次变速与层层弦乐把神经拧到极限' },
      { label: '真空抽离', detail: '高潮前一帧瞬间归零，制造听觉悬崖' },
      { label: '延迟引爆', detail: '巨响或孤单钢琴落回，冲击力翻倍' },
    ],
  },
  {
    id: 'sound-design',
    number: '04',
    name: '管弦与声音设计融合',
    english: 'ORCHESTRA MEETS SOUND DESIGN',
    tagline: '当秒表滴答、教堂管风琴与合成器不再分家',
    color: '#141414',
    textColor: '#FFB703',
    mechanism:
      '当代电影配乐早已打破“乐器演奏旋律 + 音效师负责噪音”的分界。作曲家直接把秒表滴答、金属摩擦、引擎低频或经过极端降速的旧唱片编进总谱，让整个影院变成一座震动乐器。',
    howToSpot:
      '听听那些让你坐立难安的现代大片：背景里似有若无的节拍声、深海般的次低频，往往既是环境音效也是配乐骨架。',
    classicCase:
      '汉斯·季默在《星际穿越》用伦敦圣殿教堂巨型管风琴模拟宇宙失重，《盗梦空间》著名的低音铜管“BRAAAM”其实是将法国香颂《无怨无悔》放慢几十倍重构而成。',
    trackId: 'interstellar-cornfield',
    diagramSteps: [
      { label: '现实采样', detail: '怀表秒针、风沙低吼、金属回声进入音色库' },
      { label: '物理重塑', detail: '极端拉伸速度与音高，化日常噪音为巨兽低吟' },
      { label: '空间共振', detail: '管弦乐团与次低频声场合体，直接震动胸腔' },
    ],
  },
];

/* ==================== SECTION 3: 5 GENERATIONS OF FILM COMPOSERS ==================== */
export interface ComposerGeneration {
  id: string;
  genCode: string;
  era: string;
  title: string;
  subtitle: string;
  accentColor: string;
  textColor: string;
  signatureSound: string;
  keyInstruments: string[];
  genres: string[];
  masters: { name: string; films: string; trademark: string }[];
  featuredTrackIds: string[];
}

export const COMPOSER_GENERATIONS: ComposerGeneration[] = [
  {
    id: 'gen-1',
    genCode: 'GEN 01',
    era: '1960s — 1970s',
    title: '欧洲旋律与歌剧传统',
    subtitle: '把街头民谣、口哨与歌剧悲情搬上银幕',
    accentColor: '#E63946',
    textColor: '#FFFFFF',
    signatureSound:
      '不迷信庞大交响堆砌，偏爱极具辨识度的单一器乐与人声：一把沙哑小号、一声荒漠口哨、一段女高音吟唱，就能撑起整部电影的灵魂。',
    keyInstruments: ['独奏小号', '无词女高音', '手风琴', '电吉他颤音'],
    genres: ['经典黑帮片', '通心粉西部片', '意大利怀旧剧情'],
    masters: [
      {
        name: '尼诺·罗塔 Nino Rota',
        films: '《教父》《甜蜜的生活》《八部半》',
        trademark: '把西西里民间舞曲与马戏团圆舞曲写成带着宿命感的电影挽歌。',
      },
      {
        name: '埃尼奥·莫里康内 Ennio Morricone',
        films: '《黄金三镖客》《天堂电影院》《海上钢琴师》',
        trademark: '一生写过 500 余部配乐，既能玩转野性人声实验，也能写出最催泪的弦乐情书。',
      },
    ],
    featuredTrackIds: ['godfather-waltz', 'ecstasy-gold', 'paradiso-love'],
  },
  {
    id: 'gen-2',
    genCode: 'GEN 02',
    era: '1970s — 2000s',
    title: '好莱坞交响史诗复兴',
    subtitle: '百人管弦乐团重回银幕中心，用主导动机建构神话',
    accentColor: '#FFB703',
    textColor: '#141414',
    signatureSound:
      '继承晚期浪漫派（瓦格纳、霍尔斯特、柴可夫斯基）的辉煌配器，用极其清晰的旋律主题和庞大铜管弦乐，为科幻太空与魔幻中土赋予人类史诗的重量。',
    keyInstruments: ['全编制铜管组', '百人交响弦乐', '独奏小提琴', '凯尔特锡哨'],
    genres: ['太空歌剧', '奇幻史诗', '历史人道剧情'],
    masters: [
      {
        name: '约翰·威廉姆斯 John Williams',
        films: '《星球大战》《辛德勒的名单》《侏罗纪公园》《哈利·波特》',
        trademark: '54 次奥斯卡提名纪录保持者，既能轰鸣宇宙战舰，也能用一把小提琴低声垂泪。',
      },
      {
        name: '霍华德·肖 Howard Shore',
        films: '《指环王》三部曲、《沉默的羔羊》',
        trademark: '为《指环王》写了超过 90 个彼此勾连的族群与器乐动机，堪称影史音乐百科全书。',
      },
    ],
    featuredTrackIds: ['starwars-imperial', 'schindler-theme', 'lotr-hobbits'],
  },
  {
    id: 'gen-3',
    genCode: 'GEN 03',
    era: '1980s — 2000s',
    title: '东方诗意与极简留白',
    subtitle: '以静制动，用四度音程、五声韵味与慢镜呼吸写尽隐忍',
    accentColor: '#00A8E8',
    textColor: '#141414',
    signatureSound:
      '拒绝欧美大片式的全时段情绪填满，善于运用钢琴单音、大提琴重复乐句与东方五声调式，在画面留白处让记忆与遗憾自然发酵。',
    keyInstruments: ['原声钢琴', '独奏大提琴', '中式五声弦乐', '极简拨弦'],
    genres: ['东方奇幻动画', '历史文艺史诗', '作者电影'],
    masters: [
      {
        name: '久石让 Joe Hisaishi',
        films: '《千与千寻》《龙猫》《菊次郎的夏天》',
        trademark: '融合极简主义重复乐型与澄澈钢琴旋律，成为几代人的童年情绪记忆库。',
      },
      {
        name: '坂本龙一 & 梅林茂',
        films: '《末代皇帝》《圣诞快乐，劳伦斯先生》《花样年华》',
        trademark: '用克制而优雅的弦乐织体，为东方历史沧桑与含蓄情感定下国际级银幕美学。',
      },
    ],
    featuredTrackIds: ['spirited-summer', 'lastemperor-main', 'inmood-yumeji'],
  },
  {
    id: 'gen-4',
    genCode: 'GEN 04',
    era: '2000s — 2010s',
    title: '声音建筑与电声管弦',
    subtitle: '打破乐器与音效边界，让整座影院共振',
    accentColor: '#141414',
    textColor: '#FFB703',
    signatureSound:
      '弱化传统华丽长旋律，转而用极简四和弦循环、巨型管风琴、电吉他失真与次低频脉冲堆叠出宏伟建筑般的音墙，重塑了 21 世纪全球商业大片听感。',
    keyInstruments: ['教堂管风琴', '低音铜管墙', '模块化合成器', '弦乐脉冲'],
    genres: ['硬核科幻', '烧脑悬疑', '现代战争史诗'],
    masters: [
      {
        name: '汉斯·季默 Hans Zimmer',
        films: '《盗梦空间》《星际穿越》《沙丘》《黑暗骑士》',
        trademark: '现代声音设计型配乐的奠基人，把“音色质感”提升到与“旋律线条”同等高度。',
      },
    ],
    featuredTrackIds: ['inception-time', 'interstellar-cornfield'],
  },
  {
    id: 'gen-5',
    genCode: 'GEN 05',
    era: '2020s — NOW',
    title: '当代声学实验派',
    subtitle: '把跨界制作、物理概念与管弦极限演奏合二为一',
    accentColor: '#E63946',
    textColor: '#FFFFFF',
    signatureSound:
      '新一代作曲家横跨流行制作、嘻哈节拍与古典管弦，敢于用 21 次微观变速、倒放人声、非传统弦乐泛音去具象化抽象的科学思维与当代焦虑。',
    keyInstruments: ['实验独奏小提琴', '精密变速弦乐', '倒放模拟合成器', '打击声景'],
    genres: ['历史传记惊悚', '新世代科幻', '跨界类型片'],
    masters: [
      {
        name: '路德维希·戈兰松 Ludwig Göransson',
        films: '《奥本海默》《信条》《黑豹》《曼达洛人》',
        trademark: '两届奥斯卡最佳原创配乐得主，用声学实验证明传统小提琴也能发出最锋利的未来之声。',
      },
    ],
    featuredTrackIds: ['oppenheimer-music'],
  },
];

/* ==================== SECTION 5: FILM SCORE QUIZ (4 QUESTIONS) ==================== */
export interface FilmQuizQuestion {
  id: string;
  clue: string;
  options: { label: string; correct: boolean }[];
  explanation: string;
}

export const FILM_QUIZ: FilmQuizQuestion[] = [
  {
    id: 'fq1',
    clue: '电影里反派还没有露面，只拍到一扇紧闭的太空舱门，背景却先飘出一段低沉的三连音铜管旋律，观众立刻知道“他来了”。这运用了哪项核心配乐技法？',
    options: [
      { label: '主导动机（Leitmotif）的“无画先声”', correct: true },
      { label: '完全静默法则', correct: false },
      { label: '环境同期收音', correct: false },
    ],
    explanation:
      '正确！主导动机把特定旋律与角色深度绑定，一旦观众建立记忆，声音就能先于画面完成叙事预告，比如《星球大战》里的《帝国进行曲》。',
  },
  {
    id: 'fq2',
    clue: '镜头正在展现极其残酷的暗杀或悲剧，导演却故意配上一段优雅缓慢的华尔兹或教堂圣咏。这种“音乐情绪故意与画面反着来”的手法叫什么？',
    options: [
      { label: '米老鼠化音画同步（Mickey-Mousing）', correct: false },
      { label: '音画对位（Counterpoint）', correct: true },
      { label: '贴片流行插曲', correct: false },
    ],
    explanation:
      '漂亮！音画对位利用听觉的“优雅”与视觉的“残酷”制造巨大心理张力，让观众在反差中感到更深的震撼或悲悯，《教父》便是影史教科书。',
  },
  {
    id: 'fq3',
    clue: '在《星际穿越》中，汉斯·季默没有使用传统科幻片常见的电子合成器音效，而是选择了哪一件巨型真实乐器作为全片宇宙声场的核心？',
    options: [
      { label: '伦敦圣殿教堂的巨型管风琴', correct: true },
      { label: '百人军鼓仪仗队', correct: false },
      { label: '木吉他指弹独奏', correct: false },
    ],
    explanation:
      '答对了！管风琴靠巨大气流穿过音管发声，天然带有“呼吸感”与神圣浩瀚的尺度，完美呼应了《星际穿越》既宏大又深情的父爱主题。',
  },
  {
    id: 'fq4',
    clue: '导演莱昂内在拍《黄金三镖客》时，以及王家卫拍《花样年华》时，都在片场使用了一个著名做法来精准控制演员步伐与剪辑节奏。这个做法是？',
    options: [
      { label: '完全不听音乐，全部留到上映前一天随便配', correct: false },
      { label: '提前确定核心配乐，在片场或剪辑台直接踩着音乐呼吸走戏', correct: true },
      { label: '只允许使用白噪音代替所有乐器', correct: false },
    ],
    explanation:
      '满分！莫里康内的《黄金狂喜》在开拍前就已录好，片场直接外放让演员踩着乐段奔跑；《花样年华》的慢镜步伐也与《梦二主题》的三拍子严丝合缝。',
  },
];

/* ==================== 6 COLLECTIBLE 35MM FILM ARCHIVE CARDS ==================== */
export interface FilmArchiveCard {
  id: string;
  reelNo: string;
  film: string;
  trackTitle: string;
  composer: string;
  moodBadge: string;
  cueTip: string;
  color: string;
}

export const FILM_ARCHIVE_CARDS: FilmArchiveCard[] = [
  {
    id: 'arch-1',
    reelNo: 'FRAME 01A',
    film: '星球大战：帝国反击战',
    trackTitle: 'The Imperial March',
    composer: 'John Williams',
    moodBadge: '铜管霸权',
    cueTip: '戴耳机感受低音长号与小军鼓咬合的金属压迫感',
    color: '#E63946',
  },
  {
    id: 'arch-2',
    reelNo: 'FRAME 02A',
    film: '盗梦空间',
    trackTitle: 'Time',
    composer: 'Hans Zimmer',
    moodBadge: '四和弦音墙',
    cueTip: '闭眼听四和弦如何从一颗水滴膨胀成整片海啸再瞬间归零',
    color: '#00A8E8',
  },
  {
    id: 'arch-3',
    reelNo: 'FRAME 03A',
    film: '辛德勒的名单',
    trackTitle: "Theme from Schindler's List",
    composer: 'John Williams × Perlman',
    moodBadge: '独奏悲歌',
    cueTip: '留意帕尔曼弓毛轻轻触弦时的呼吸感，克制比嘶吼更有力',
    color: '#FFB703',
  },
  {
    id: 'arch-4',
    reelNo: 'FRAME 04A',
    film: '天堂电影院',
    trackTitle: 'Love Theme',
    composer: 'Ennio Morricone',
    moodBadge: '银幕情书',
    cueTip: '最适合在深夜独自听完，感受零台词终幕的弦乐叙事',
    color: '#00A8E8',
  },
  {
    id: 'arch-5',
    reelNo: 'FRAME 05A',
    film: '千与千寻',
    trackTitle: "One Summer's Day",
    composer: 'Joe Hisaishi',
    moodBadge: '东方留白',
    cueTip: '数一数前奏钢琴的停顿空白，留白本身就是旋律的一半',
    color: '#FFB703',
  },
  {
    id: 'arch-6',
    reelNo: 'FRAME 06A',
    film: '奥本海默',
    trackTitle: 'Can You Hear the Music',
    composer: 'Ludwig Göransson',
    moodBadge: '21次变速',
    cueTip: '跟着小提琴节拍一路加速，体会原子裂变前的心跳失控',
    color: '#E63946',
  },
];
