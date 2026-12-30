// Batch 35 lazy thematic maps: Shang–Zhou Foundations & Confucian Disciples / Craftsmanship.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  window.ATLAS_SHANGZHOU={
    sources:{
      yinbenji:['《史记·殷本纪》','Shiji: Annals of Yin',wiki('史記/卷003')],
      jiagu:['《甲骨文合集》与殷墟妇好墓考古','Oracle-bone inscriptions & Tomb of Fu Hao','https://zh.wikipedia.org/wiki/%E5%A6%87%E5%A5%BD'],
      qitaigong:['《史记·齐太公世家》','Shiji: House of Qi',wiki('史記/卷032')],
      zhougong:['《史记·鲁周公世家》','Shiji: Duke of Zhou',wiki('史記/卷033')],
      qinbenji:['《史记·秦本纪》','Shiji: Annals of Qin',wiki('史記/卷005')],
      zuozhuan:['《左传·僖公二十二年》','Zuo Zhuan: Duke Xi 22',wiki('春秋左氏傳/僖公')],
      dizi:['《史记·仲尼弟子列传》','Shiji: Disciples of Confucius',wiki('史記/卷067')],
      mozi:['《墨子·公输》','Mozi: Gongshu Pan',wiki('墨子/卷十三')],
      yuejue:['《越绝书》与《吴越春秋》','Yue Jueshu & Wu–Yue Annals',wiki('越絕書')],
      lvshi:['《吕氏春秋·本味》','Master Lü’s Spring & Autumn Annals',wiki('呂氏春秋/卷十四')]
    },
    places:{
      mingtiao:['山西运城 · 鸣条古战场','Mingtiao (Yuncheng)',111.01,35.03],
      shangqiu:['河南商丘 · 商汤亳都','Shangqiu (Bo)',115.65,34.41],
      yinxu:['河南安阳 · 殷墟妇好墓','Anyang (Yinxu)',114.32,36.12],
      baoji:['陕西宝鸡 · 渭水磻溪','Baoji (Wei River)',107.14,34.36],
      muye:['河南新乡 · 牧野古战场','Muye (Xinxiang)',113.92,35.30],
      luoyang:['河南洛阳 · 东都成周洛邑','Luoyang (Chengzhou)',112.64,34.73],
      linzi:['山东淄博 · 齐国营丘临淄','Linzi (Yingqiu)',118.30,36.82],
      yongcheng:['陕西凤翔 · 秦都雍城','Yongcheng (Fengxiang)',107.39,34.52],
      hongshui:['河南柘城 · 泓水古战场','Hong River (Zhecheng)',115.31,34.07],
      qufu:['山东曲阜 · 杏坛与孔林','Qufu',116.99,35.60],
      zhuji:['浙江诸暨 · 苎萝浣纱溪','Zhuji (Zhuluo)',120.24,29.71],
      gusu:['江苏苏州 · 姑苏吴宫','Gusu (Suzhou)',120.62,31.30],
      hanyang:['湖北武汉 · 汉阳古琴台','Hanyang (Guqintai)',114.26,30.55],
      yingdu:['湖北荆州 · 楚都郢城','Ying (Jingzhou)',112.19,30.35]
    },
    shangzhou:[
      ['mingtiao','约前1600年 · 伊尹辅汤灭夏建商','c. 1600 BCE · Yi Yin & Founding of Shang',[
        ['mingtiao','yiyin','yinbenji','伊尹辅佐商汤于鸣条之战击破夏桀，终结夏朝统治，开启六百年大商王朝。','Yi Yin assisted King Tang in defeating Xia at Mingtiao, launching six centuries of Shang rule.'],
        ['shangqiu','yiyin','yinbenji','商汤定都亳邑，伊尹以“治大国若烹小鲜”之理整顿朝纲，辅佐太甲悔过复归。','At the Shang capital Bo, Yi Yin stabilized the young dynasty and mentored King Taijia.'],
        ['yinxu','fuhao','jiagu','数百年后盘庚迁殷，商朝在安阳殷墟进入武丁盛世，留下最早成熟汉字甲骨文。','Centuries later Shang reached its Anyang zenith under Wu Ding, leaving China’s earliest mature oracle-bone records.']
      ]],
      ['fuhao','约前1250年 · 殷墟女战神妇好','c. 1250 BCE · Lady Fu Hao of Yinxu',[
        ['yinxu','fuhao','jiagu','武丁王后妇好既主大祭又掌兵权，甲骨卜辞记其亲率一万三千人征伐羌方。','Queen Fu Hao led up to 13,000 troops against the Qiang and presided over royal sacrifices at Yinxu.'],
        ['yinxu','fuhao','jiagu','1976年安阳殷墟发掘唯一未遭盗掘的商王室大墓——妇好墓，出土司母辛鼎与两件大铜钺，印证卜辞实录。','Her intact tomb unearthed in 1976 yielded bronze battle-axes and ritual vessels confirming the oracle-bone texts.'],
        ['baoji','jiangziya','qitaigong','与此同时，西方渭水流域的周族悄然兴起，孕育出取代商朝的新力量。','Meanwhile in the western Wei River valley, the Zhou people were rising to challenge Shang.']
      ]],
      ['muye','约前1046年 · 渭水兴周与牧野之战','c. 1046 BCE · Jiang Ziya & Battle of Muye',[
        ['baoji','jiangziya','qitaigong','年逾古稀的姜子牙于渭水磻溪遇周文王，拜为太师，谋划兴周灭商大略。','Elderly strategist Jiang Ziya met King Wen beside the Wei River and planned the overthrow of Shang.'],
        ['muye','jiangziya','qitaigong','前1046年姜子牙与周武王誓师牧野，一举击溃商纣大军，西周王朝由此建立。','At Muye in c. 1046 BCE, Jiang Ziya led the Zhou vanguard to decisive victory over Shang.'],
        ['linzi','jiangziya','qitaigong','武王封姜子牙于齐国营丘，因俗简礼、通商工便鱼盐，奠定齐国数百年东方大国根基。','Enfeoffed in Qi, Jiang Ziya promoted fishing, salt and commerce to build a lasting eastern power.']
      ]],
      ['luoyi','约前1039年 · 周公东征与营建洛邑','c. 1039 BCE · Duke of Zhou & Chengzhou',[
        ['luoyang','zhougong','zhougong','周公旦平定三监之乱后，在天下之中营建东都成周洛邑，作为镇抚东方的礼乐枢纽。','After quelling the Three Guards rebellion, the Duke of Zhou built eastern capital Chengzhou at Luoyang.'],
        ['qufu','zhougong','zhougong','周公封于鲁国曲阜（长子伯禽就国），制礼作乐、确立宗法礼制，成为后世儒家最高理想。','His lineage ruled Lu at Qufu, preserving the Zhou ritual order revered by Confucius.'],
        ['linzi','zhougong','zhougong','齐鲁两国一尚功利通商、一重礼乐教化，共同构成东周华夏文明的东方双翼。','Pragmatic Qi and ritual-minded Lu formed the twin pillars of eastern Zhou civilization.']
      ]],
      ['wuba','前638—前624年 · 秦穆公霸西戎与泓水之战','638–624 BCE · Duke Mu of Qin & Battle of Hong',[
        ['hongshui','songxianggong','zuozhuan','前638年宋襄公于泓水迎战楚军，坚持“不鼓不成列”的春秋古礼而惨败，标志着贵族礼战时代走向终结。','In 638 BCE Duke Xiang of Song refused to attack Chu mid-crossing out of archaic chivalry—suffering a defeat that ended ritual warfare.'],
        ['yongcheng','qinmugong','qinbenji','秦穆公在雍城任用百里奚、蹇叔、由余，济河焚舟雪崤山之耻，终成“益国十二，开地千里”的西戎霸主。','From Yongcheng, Duke Mu of Qin employed talent from abroad and expanded Qin a thousand li across the western frontier.'],
        ['luoyang','qihuangong','qinbenji','从齐桓、晋文、楚庄到秦穆、宋襄，春秋五霸在周王室东迁后的乱局里重塑了华夏秩序。','Together with Qi, Jin and Chu, Qin and Song completed the canonical Five Hegemons of Spring and Autumn.']
      ]]
    ],
    kongmen:[
      ['xingtan','前500年 · 曲阜杏坛与孔门四配','500 BCE · Qufu & Disciples of Confucius',[
        ['qufu','kongzi','dizi','孔子在曲阜杏坛设教，有教无类，弟子三千、贤人七十二，开启中国私学与儒家传统。','At Apricot Altar in Qufu, Confucius opened private education to students of every background.'],
        ['qufu','yanhui','dizi','颜回以“一箪食，一瓢饮，在陋巷不改其乐”成为孔子最重德行弟子，后世尊为复圣。','Yan Hui’s serene devotion in poverty made him Confucius’s most beloved disciple.'],
        ['qufu','zengzi','dizi','曾参以“吾日三省吾身”传承孝道与《大学》脉络，下启子思、孟子思孟学派。','Zengzi transmitted daily self-reflection and the Great Learning to Zisi and Mencius.']
      ]],
      ['zigong','前484—前479年 · 子贡存鲁与庐墓六年','484–479 BCE · Zigong’s Diplomacy & Loyalty',[
        ['qufu','zigong','dizi','齐国欲伐鲁之际，子贡奔走齐、吴、越、晋四国游说，司马迁赞其“存鲁、乱齐、破吴、强晋而霸越”。','Zigong shuttled across four states to save Lu from Qi invasion, reshaping interstate politics.'],
        ['qufu','zigong','dizi','前479年孔子逝世，诸弟子守丧三年后离去，唯子贡在曲阜孔林筑室独守六年。','After Confucius died in 479 BCE, Zigong alone stayed three extra years beside his master’s grave.'],
        ['linzi','zigong','dizi','子贡亦精于货殖理财，在曹鲁之间“亿则屡中”，被后世尊为中华儒商鼻祖。','Equally gifted in trade and judgment, Zigong became China’s patron model of the Confucian merchant.']
      ]],
      ['huansha','前490—前473年 · 苎萝浣纱与姑苏吴越','490–473 BCE · Xishi & Wu–Yue Legends',[
        ['zhuji','xishi','yuejue','浙江诸暨苎萝村传为西施故里；东汉《越绝书》记越王勾践与范蠡寻得浣纱西施献于吴王夫差。','Zhuluo in Zhuji is remembered as Xishi’s home; Han texts link her beauty to Yue’s strategy against Wu.'],
        ['gusu','xishi','yuejue','姑苏馆娃宫与响屧廊承载了后世对吴越兴亡的诗意想象，西施由此位列中华四大美人之首。','Suzhou’s palaces preserved centuries of poetic memory surrounding Wu’s fall and Xishi’s legend.'],
        ['gusu','fanli','yuejue','灭吴之后范蠡辞官泛舟五湖，后世更添“携西施泛五湖”佳话（正史《左传》未载，宜与演义分读）。','After Wu fell, Fan Li sailed into Lake Tai—later folklore paired him with Xishi, distinct from earlier chronicles.']
      ]],
      ['qintai','春秋 · 汉阳古琴台高山流水','Spring & Autumn · Boya’s High Mountains & Flowing Water',[
        ['hanyang','boya','lvshi','《吕氏春秋》载琴师伯牙鼓琴，志在高山流水，唯楚人钟子期闻弦知意，后世于汉阳筑古琴台纪念。','Master Lü’s Annals record how woodcutter Zhong Ziqi alone understood Boya’s music of mountains and streams.'],
        ['hanyang','boya','lvshi','钟子期病逝后，伯牙破琴绝弦、终身不复鼓琴，铸就中华文化“知音”最高象征。','After Ziqi died, Boya smashed his qin and never played again—giving Chinese culture the word “zhiyin” (soulmate).'],
        ['yingdu','boya','lvshi','从江汉楚风到曲阜礼乐，春秋音乐与诗教共同涵养了中华人文精神。','From Chu’s river melodies to Lu’s ritual hymns, music nourished early Chinese humanism.']
      ]],
      ['gongshu','约前445年 · 鲁班与墨子楚宫沙盘攻防','c. 445 BCE · Lu Ban vs. Mozi in Chu',[
        ['qufu','luban','mozi','鲁国巧匠公输盘（鲁班）创制曲尺、墨斗、锯刨与云梯，被后世尊为中华土木百工祖师。','Master carpenter Gongshu Pan (Lu Ban) of Lu pioneered tools and siege ladders, revered as patron of artisans.'],
        ['yingdu','luban','mozi','鲁班在楚都郢城为楚王造云梯欲攻宋，墨子步行十日十夜赶赴楚宫，二人解带为城、以牒为械九攻九拒。','In Chu’s capital Ying, Mozi marched ten days to defeat Lu Ban’s siege ladders nine times in a tabletop simulation.'],
        ['yingdu','mozi','mozi','鲁班九设攻城机变皆被墨子化解，楚王终罢兵止战，“墨守成规”与“百工巧艺”并耀青史。','Defeated nine times on the tabletop, Chu canceled the invasion—immortalizing both Lu Ban’s craft and Mozi’s defense.']
      ]]
    ]
  };
})();
