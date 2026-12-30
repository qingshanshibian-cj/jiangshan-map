// Batch 41 lazy thematic maps (#51 & #52): Full-Period Anti-Japanese War Fronts (1931–1945) & Behind-Enemy/Expeditionary/National Protection Fronts.
(() => {
  const wp=x=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(x);
  window.ATLAS_KANGZHAN={
    sources:{
      caie:['《蔡锷传》与护国战争史料','Cai E & National Protection War',wp('蔡锷')],
      yangjingyu:['东北抗日联军史料与《杨靖宇传》','Yang Jingyu & Northeast Anti-Japanese United Army',wp('杨靖宇')],
      caitingkai:['“一·二八”淞沪抗战史料','Cai Tingkai & Jan 28 Shanghai Defense',wp('一·二八事变')],
      xiejinyuan:['淞沪会战与四行仓库保卫战史料','Xie Jinyuan & Defense of Sihang Warehouse',wp('四行仓库保卫战')],
      gaozhihang:['“八一四”笕桥空战史料','Gao Zhihang & Battle of Jianqiao',wp('八一四空战')],
      lizongren:['徐州会战与台儿庄大捷史料','Li Zongren & Battle of Taierzhuang',wp('台儿庄战役')],
      baichongxi:['桂南会战与昆仑关大捷史料','Bai Chongxi & Battle of Kunlun Pass',wp('昆仑关战役')],
      xueyue:['万家岭大捷与三次长沙会战史料','Xue Yue & Battles of Changsha',wp('长沙会战')],
      pengdehuai:['华北敌后抗战与百团大战史料','Peng Dehuai & Hundred Regiments Offensive',wp('百团大战')],
      yeting:['新四军抗战史料与《囚歌》','Ye Ting & New Fourth Army',wp('叶挺')],
      weilihuang:['忻口会战与滇西反攻战史','Wei Lihuang & West Yunnan Counteroffensive',wp('滇西缅北战役')],
      sunliren:['中国远征军与仁安羌大捷史料','Sun Li-jen & Battle of Yenangyaung',wp('仁安羌战役')],
      zhangzizhong:['枣宜会战与张自忠将军史料','Zhang Zizhong & Battle of Zaoyang–Yichang',wp('张自忠')],
      zuoquan:['太行抗日根据地与左权史料','Zuo Quan in Taihang Mountains',wp('左权')],
      daianlan:['中国远征军200师同古保卫战','Dai Anlan & 200th Division',wp('戴安澜')]
    },
    places:{
      baishan:['吉林靖宇 · 长白山抗联密营','Jingyu (Changbai Mts.)',126.81,42.39],
      shanghai:['上海 · 一·二八与四行仓库','Shanghai (Sihang Warehouse)',121.47,31.24],
      hangzhou:['浙江杭州 · 笕桥机场空战','Hangzhou (Jianqiao)',120.24,30.33],
      xinzhou:['山西忻州 · 忻口会战防线','Xinkou (Xinzhou)',112.73,38.62],
      taierzhuang:['山东枣庄 · 台儿庄大捷','Taierzhuang (Shandong)',117.73,34.56],
      wanjialing:['江西德安 · 万家岭大捷','Wanjialing (Jiangxi)',115.65,29.32],
      wuhan:['湖北武汉 · 武汉保卫战','Wuhan Defense Line',114.30,30.59],
      kunlunguan:['广西南宁 · 昆仑关大捷','Kunlun Pass (Guangxi)',108.66,22.97],
      yicheng:['湖北宜城 · 枣宜会战南瓜店','Yicheng (Hubei)',112.26,31.72],
      changsha:['湖南长沙 · 三次长沙大捷','Changsha (Hunan)',112.94,28.23],
      tengchong:['云南腾冲 · 怒江松山与腾冲光复','Tengchong & Songshan',98.49,25.02],
      mangyou:['云南瑞丽 · 芒友中印公路会师','Wanting / Mong Yu',97.85,24.01],
      zhijiang:['湖南芷江 · 抗战胜利洽降','Zhijiang (Hunan)',109.68,27.44],
      nanjing:['江苏南京 · 1945年9月9日受降','Nanjing (Victory Surrender)',118.80,32.06],
      kunming:['云南昆明 · 护国起义与西南大后方','Kunming (Yunnan)',102.71,25.04],
      luzhou:['四川泸州 · 纳溪护国血战','Luzhou (Sichuan)',105.44,28.87],
      yangquan:['山西阳泉 · 正太线百团大战','Yangquan (Zhengtai Rail)',113.58,37.86],
      zuoquan:['山西左权 · 太行十字岭','Zuoquan (Taihang Mts.)',113.38,37.08],
      jingxian:['安徽泾县 · 云岭新四军军部','Jingxian (Southern Anhui)',118.22,30.69],
      yanan:['陕西延安 · 抗日民族统一战线','Yan’an (Shaanxi)',109.49,36.59]
    },
    kangzhan1:[
      ['jubu','1931—1936年 · 十四年抗战开端与白山淞沪','1931–1936 · Northeast & Early Shanghai Defense',[
        ['baishan','yangjingyu','yangjingyu','1931年九一八事变后，杨靖宇率东北抗联在冰天雪地的长白山坚持游击抗战近九年，1940年孤身血战殉国，腹中唯枯草树皮。','After 1931, Yang Jingyu led the Northeast Anti-Japanese United Army across frozen Changbai Mountains until his lone last stand in 1940.'],
        ['shanghai','caitingkai','caitingkai','1932年1月28日日军突袭上海闸北，蔡廷锴率十九路军奋起还击血战月余，打破日军“四小时占领上海”狂言。','In Jan 1932 Cai Tingkai’s 19th Route Army held Shanghai for over a month, shattering Japan’s boast of a four-hour conquest.'],
        ['kunming','caie','caie','早在1915年底，蔡锷于云南昆明打响护国第一枪、再造共和，开启近代中国军人救亡图存的铁血传承。','Earlier in 1915, Cai E launched the National Protection War from Kunming to save the young Republic.']
      ]],
      ['quanmian','1937年 · 全面抗战：忻口、四行仓库与笕桥空战','1937 · Full-Scale War: Xinkou, Sihang & Air Victory',[
        ['xinzhou','weilihuang','weilihuang','1937年10月忻口会战中，卫立煌率正面守军与八路军配合作战，在晋北山地阻击板垣师团二十余日，重创日军。','At Xinkou in Oct 1937, Wei Lihuang’s troops and the Eighth Route Army fought side by side in northern Shanxi mountains.'],
        ['shanghai','xiejinyuan','xiejinyuan','1937年10月底淞沪会战尾声，谢晋元率“八百壮士”死守苏州河北岸四行仓库四昼夜，击退日军六次猛攻，激励全国。','At the close of the Battle of Shanghai, Xie Jinyuan’s “800 Heroes” held Sihang Warehouse for four days under the eyes of the world.'],
        ['hangzhou','gaozhihang','gaozhihang','1937年8月14日高志航率中国空军第四大队迎击日机于杭州笕桥，首创6:0大捷（八一四空军节由来），打破日军空中神话。','On 14 Aug 1937 Gao Zhihang led China’s 4th Air Group to a 6–0 aerial victory over Hangzhou’s Jianqiao Airfield.']
      ]],
      ['fangyu','1938年 · 战略防御：台儿庄、万家岭与武汉血战','1938 · Strategic Defense: Taierzhuang & Wuhan',[
        ['taierzhuang','lizongren','lizongren','1938年春李宗仁指挥徐州会战，国军在运河重镇台儿庄浴血巷战歼灭日军精锐万余人，取得正面战场首次重大胜利。','In spring 1938 Li Zongren directed the victory at Taierzhuang, inflicting Japan’s first major field defeat in the war.'],
        ['wanjialing','xueyue','xueyue','1938年10月武汉会战期间，薛岳指挥江西德安万家岭战役，围歼日军第106师团主力大部，史称“万家岭大捷”。','During the 1938 Wuhan campaign, Xue Yue encircled and mauled Japan’s 106th Division at Wanjialing in Jiangxi.'],
        ['wuhan','wuhan'==='wuhan'?'baichongxi':'baichongxi','baichongxi','武汉会战历时四个半月毙伤日军数万，白崇禧与统帅部确立“积小胜为大胜，以空间换时间”，抗战由此进入战略相持阶段。','After 4.5 months of fierce fighting around Wuhan, China shifted the war into a protracted strategic stalemate.']
      ]],
      ['xiangchi','1939—1942年 · 战略相持：昆仑关、枣宜与三次长沙','1939–1942 · Stalemate: Kunlun Pass, Zaoyi & Changsha',[
        ['kunlunguan','baichongxi','baichongxi','1939年12月白崇禧坐镇桂南指挥杜聿明第五军等攻坚广西昆仑关，击毙日军旅团长中村正雄，取得攻坚大捷。','In Dec 1939 Bai Chongxi oversaw the storming of Kunlun Pass in Guangxi, defeating Japan’s elite 5th Division brigade.'],
        ['yicheng','zhangzizhong','zhangzizhong','1940年5月枣宜会战中，张自忠亲率精锐渡襄河截击日军，在湖北宜城南瓜店殉国，成为二战牺牲军阶最高的盟军集团军总司令。','In May 1940 Zhang Zizhong crossed the Xiang River to intercept Japanese columns and fell in action at Yicheng.'],
        ['changsha','xueyue','xueyue','1939至1942年间薛岳以“天炉战法”在湘北三次大破日军，第三次长沙大捷更是太平洋战争爆发后盟军首次重大陆战胜利！','From 1939 to 1942 Xue Yue’s “Tianlu” tactics won three Battles of Changsha—the first major Allied land victory after Pearl Harbor.']
      ]],
      ['shengli','1944—1945年 · 滇西缅北反攻与抗战伟大胜利','1944–1945 · Counteroffensive & Final Victory',[
        ['tengchong','weilihuang','weilihuang','1944年5月卫立煌率中国远征军十六万强渡怒江、血战高黎贡山与松山堡垒，克复腾冲、龙陵，打响正面战场战略反攻！','In May 1944 Wei Lihuang’s 160,000-man Expeditionary Force crossed the Salween River, storming Songshan and liberating Tengchong.'],
        ['mangyou','sunliren','sunliren','1945年1月孙立人率驻印军与滇西远征军胜利会师芒友，彻底打通中印史迪威公路，将日军逐出缅北滇西。','In Jan 1945 Sun Li-jen’s India-based forces linked up with Yunnan armies at Mong Yu, reopening the Burma–Ledo Road.'],
        ['nanjing','lizongren','lizongren','1945年8月日本宣布无条件投降，8月21日湖南芷江洽降、9月9日南京正式受降，十四年全民族抗战赢得伟大胜利！','Following Japan’s surrender in Aug 1945, formal capitulation ceremonies at Zhijiang and Nanjing sealed China’s 14-year victory.']
      ]]
    ],
    kangzhan2:[
      ['huguo','1915—1916年 · 蔡锷护国战争与再造共和','1915–1916 · Cai E & the National Protection War',[
        ['kunming','caie','caie','袁世凯称帝之际，蔡锷机智脱出北京潜回云南，1915年12月25日在昆明通电全国宣布独立，打响护国战争第一枪。','Escaping Beijing surveillance, Cai E reached Kunming to launch the National Protection War on 25 Dec 1915.'],
        ['luzhou','caie','caie','1916年春率护国第一军在四川纳溪、泸州以数千人顶住北洋数万精锐，以弱胜强迫使袁世凯取消帝制。','Outnumbered in Sichuan’s Luzhou and Naxi hills, his small force held off Beiyang armies until Yuan Shikai abolished his monarchy.'],
        ['kunming','caie','caie','护国大功告成后喉疾恶化，1916年11月病逝年仅三十四岁，国葬岳麓山，被誉为“再造共和”军神。','Succumbing to illness at thirty-four in Nov 1916, he was honored with a state funeral for saving the Republic.']
      ]],
      ['baituan','1937—1942年 · 华北敌后根据地与百团大战','1937–1942 · Behind-Enemy Front & Hundred Regiments',[
        ['yangquan','pengdehuai','pengdehuai','1940年8月彭德怀在华北敌后指挥八路军105个团发起百团大战，以正太铁路为核心破袭交通线，毙伤日伪军数万，极大鼓舞全国抗战信心。','In Aug 1940 Peng Dehuai launched the Hundred Regiments Offensive across 105 regiments, tearing up North China’s Zhengtai Railway.'],
        ['zuoquan','zuoquan','zuoquan','1942年5月日军大扫荡太行山之际，八路军副参谋长左权在山西辽县十字岭掩护总部突围壮烈牺牲，辽县遂改名“左权县”。','In May 1942 Deputy Chief of Staff Zuo Quan fell covering headquarters during a Japanese sweep in the Taihang Mountains.'],
        ['yanan','maozedong','pengdehuai','延安发表《论持久战》，正面战场与敌后战场相互配合，使日军陷入全民族人民战争的汪洋大海。','From Yan’an, On Protracted War articulated the strategic synergy between frontline and behind-enemy resistance.']
      ]],
      ['xinsijun','1937—1941年 · 叶挺与大江南北新四军铁军','1937–1941 · Ye Ting & the New Fourth Army',[
        ['jingxian','yeting','yeting','1937年底北伐铁军名将叶挺出任新四军军长，在安徽岩寺、泾县云岭整编南方八省红军游击队，挺进大江南北敌后抗日。','Veteran Northern Expedition commander Ye Ting organized the New Fourth Army in southern Anhui to fight behind enemy lines along the Yangtze.'],
        ['wuhan','yeting','yeting','新四军在苏南、皖东、江北开展游击战牵制大批日军，叶挺亦奔走武汉、重庆力争军费与统一战线团结。','While his troops pinned down Japanese forces across East China, Ye Ting worked tirelessly in Wuhan and Chongqing for unity.'],
        ['jingxian','yeting','yeting','1941年皖南事变中遭扣押囚禁五年仍坚贞不屈，写下《囚歌》“为人进出的门紧锁着，为狗爬出的洞敞开着”，1946年获释后因空难殉难。','Imprisoned five years after the 1941 Southern Anhui Incident, he penned his defiant Prisoner’s Song before dying in a 1946 plane crash.']
      ]],
      ['yuanzheng','1942—1945年 · 中国远征军：同古、仁安羌与松山','1942–1945 · Chinese Expeditionary Force in Burma & Yunnan',[
        ['mangyou','daianlan','daianlan','1942年戴安澜率第200师远征缅甸坚守同古十二日，撤退途中重伤殉国于茅邦村，年仅三十八岁。','In 1942 Dai Anlan’s 200th Division held Toungoo in Burma for twelve days before he died of wounds during the jungle retreat.'],
        ['mangyou','sunliren','sunliren','1942年4月孙立人率新38师以少胜多取得仁安羌大捷，解救被围英军七千余人，1945年率驻印军反攻会师芒友。','In Apr 1942 Sun Li-jen’s 38th Division rescued 7,000 encircled British troops at Yenangyaung before leading the 1944–45 Burma counteroffensive.'],
        ['tengchong','weilihuang','weilihuang','1944年卫立煌率滇西远征军翻越高黎贡山、浴血攻克松山与腾冲，彻底打通中印国际抗战生命线。','Wei Lihuang’s troops scaled the Gaoligong Mountains to storm Songshan and Tengchong, reopening China’s lifeline to India.']
      ]],
      ['quanjing','1931—1945年 · 十四年全民族抗战山河全景','1931–1945 · Panoramic Map of the 14-Year Resistance',[
        ['baishan','yangjingyu','yangjingyu','东北白山黑水：从1931年九一八起，东北抗联在零下四十度严寒中打响并坚守了十四年抗战第一枪。','Northeast: From 1931 onward, the United Army fought in -40°C winters across the Changbai Mountains.'],
        ['yangquan','pengdehuai','pengdehuai','华北太行与大江南北：八路军百团大战、新四军敌后游击与忻口、台儿庄形成南北夹击之势。','North & East China: Behind-enemy offensives in Taihang and along the Yangtze interlocked with frontline defenses.'],
        ['zhijiang','xueyue','xueyue','湘鄂滇缅与芷江受降：打开高清卫星地形并一键全专题投射，即可直观纵览十四年抗战万里山河防线！','Hunan, Yunnan & Victory: Project this full map onto satellite terrain to trace China’s fourteen-year defense across mountains and rivers.']
      ]]
    ]
  };
})();
