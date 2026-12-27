// Cross-dynasty Women & Silk Road interactive map specials:
// 1) 《历代才女与巾帼行迹图》 (?hongzhuang=...) — five epochs of Chinese women in diplomacy, craft, literature, defence & science.
// 2) 《丝路边疆与万里行纪图》 (?silu=...) — five milestones along overland Silk Road, Tang-Tibet road & Dunhuang guardianship.
window.ATLAS_SILKWOMEN=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const wp=p=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(p);
  const sources={
    hs94:['《汉书》卷九十四下·匈奴传','Book of Han 94B',wiki+'漢書/卷094下'],
    js96:['《晋书》卷九十六·列女传','Book of Jin 96',wiki+'晉書/卷096'],
    jts196:['《旧唐书》卷一百九十六上·吐蕃传','Old Book of Tang 196A',wiki+'舊唐書/卷196上'],
    ss80:['《隋书》卷八十·列女传','Book of Sui 80',wiki+'隋書/卷80'],
    song364:['《宋史》卷三百六十四·韩世忠传','History of Song 364',wiki+'宋史/卷364'],
    nc:['陶宗仪《南村辍耕录》卷二十四','Nancun Chuogenglu 24',wiki+'南村輟耕錄/卷24'],
    ys172:['《元史》卷一百七十二·赵孟頫传','History of Yuan 172',wiki+'元史/卷172'],
    ms270:['《明史》卷二百七十·秦良玉传','History of Ming 270',wiki+'明史/卷270'],
    wzy:['王贞仪《德风亭集》与传略','Wang Zhenyi works',wiki+'作者:王貞儀'],
    wjx:['吴健雄与“吴氏实验”','Chien-Shiung Wu & Wu Experiment',wp('吴氏实验')],
    lhy:['林徽因与营造学社考察','Lin Huiyin & Foguang Temple',wp('佛光寺')],
    hhs88:['《后汉书》卷八十八·西域传','Book of Later Han 88',wiki+'後漢書/卷88'],
    ms332:['《明史》卷三百三十二·西域传','History of Ming 332',wiki+'明史/卷332'],
    xybg:['陈诚《西域番国志》','Chen Cheng’s Western Regions',wiki+'西域番國志'],
    dh:['常书鸿与敦煌研究院','Chang Shuhong & Dunhuang Academy',wp('敦煌研究院')],
    xz:['玄奘《大唐西域记》','Xuanzang’s Records of the Western Regions',wiki+'大唐西域記']
  };
  const places={
    changan:['长安（今西安）','Chang’an (Xi’an)',108.94,34.26],
    kuaiji:['会稽（今绍兴）','Kuaiji (Shaoxing)',120.58,30.00],
    lhasa:['拉萨（大昭寺·小昭寺）','Lhasa, Tibet',91.13,29.65],
    riyueshan:['青海日月山·柏海','Riyue Mountain, Qinghai',101.10,36.56],
    danzhou:['海南儋州（古儋耳）','Danzhou, Hainan',109.58,19.52],
    gaozhou:['广东高州（古高凉）','Gaozhou, Guangdong',110.85,21.92],
    zhenjiang:['镇江（京口·黄天荡）','Zhenjiang (Huangtiandang)',119.45,32.20],
    yazhou:['海南崖州（今三亚）','Yazhou (Sanya), Hainan',109.17,18.36],
    songjiang:['松江乌泥泾（今上海）','Wunijing, Shanghai',121.43,31.14],
    wuxing:['吴兴（今湖州）','Wuxing (Huzhou)',120.09,30.89],
    shenyang:['沈阳浑河（辽东前线）','Hun River, Shenyang',123.43,41.75],
    beijing:['北京（京师·大都）','Beijing (Dadu)',116.40,39.92],
    nanjing:['南京（江宁）','Nanjing',118.80,32.05],
    taicang:['江苏太仓·浏河','Taicang, Jiangsu',121.13,31.46],
    foguang:['山西五台山·佛光寺','Foguang Temple, Shanxi',113.39,38.87],
    kucha:['新疆库车（古龟兹）','Kucha, Xinjiang',82.96,41.72],
    kashgar:['新疆喀什（古疏勒）','Kashgar, Xinjiang',75.99,39.47],
    hami:['新疆哈密（丝路门户）','Hami, Xinjiang',93.51,42.83],
    dunhuang:['敦煌莫高窟','Mogao Caves, Dunhuang',94.81,40.04],
    hangzhou:['杭州','Hangzhou',120.16,30.27]
  };

  const hongzhuang=[
    ['hantang','汉唐和亲与咏絮才女 · 前33—680','Han–Tang diplomacy & verse (33 BCE–680)',[
      ['changan','wangzhaojun','hs94','汉元帝竟宁元年（前33年），王昭君自请出塞远嫁匈奴呼韩邪单于，换来汉匈边疆数十年“牛马布野”的和平岁月。','In 33 BCE Wang Zhaojun volunteered in Chang’an to wed Chanyu Huhanye, inaugurating decades of Han–Xiongnu frontier peace.'],
      ['kuaiji','xiedaoyun','js96','东晋才女谢道韫以“未若柳絮因风起”享誉千年，著高旷《泰山吟》，并在399年会稽兵变中抽刀护孙，尽显林下风气。','Eastern Jin poet Xie Daoyun authored Song of Mount Tai and calmly defended her grandson sword in hand during the 399 Kuaiji rebellion.'],
      ['lhasa','wencheng','jts196','唐贞观十五年（641年），文成公主经青海入藏拉萨嫁松赞干布，携典籍工艺推动汉藏文化交融近四十年。','Journeying to Lhasa in 641 to wed Songtsen Gampo, Princess Wencheng fostered nearly four decades of Tang–Tibetan cultural exchange.']]],
    ['lingnan','岭南圣母与黄天荡鼓声 · 540—1130','Lingnan peace & Yangtze drums (540–1130)',[
      ['danzhou','xifuren','ss80','南北朝时期，高凉俚人首领冼夫人请置崖州、安抚海南儋耳千余洞部落，推动海南与中原紧密相连。','Lady Xian brought Hainan’s Li communities peacefully under imperial administration, strengthening ties across the Qiongzhou Strait.'],
      ['gaozhou','xifuren','ss80','589年隋灭陈后，冼夫人审时度势率岭南诸州和平归附，年过七旬仍披甲巡抚各州，被尊为“岭南圣母”。','In 589 Lady Xian guided Lingnan peacefully into the Sui dynasty and patrolled the provinces in armor past seventy.'],
      ['zhenjiang','lianghongyu','song364','1130年建炎四年黄天荡之战，南宋女杰梁红玉亲登中军战舰击鼓助阵，助韩世忠八千水师阻金兀术大军四十八日。','In 1130 Liang Hongyu beat the war drums aboard Han Shizhong’s command ship near Zhenjiang, trapping Jurchen troops for 48 days.']]],
    ['songyuan','棉纺革新与松雪丹青 · 1295—1310','Cotton revolution & Yuan ink bamboo (1295–1310)',[
      ['yazhou','huangdaopo','nc','松江农妇黄道婆早年流落海南崖州三十余年，虚心向黎族织女学习植棉、捍弹与错纱配色绝艺。','Living in Yazhou on Hainan Island for decades, Huang Daopo mastered Li cotton-weaving and spinning techniques.'],
      ['songjiang','huangdaopo','nc','元贞年间（约1295年）黄道婆北归松江乌泥泾，改良轧花搅车与三锭脚踏纺车，使松江棉布“衣被天下”。','Returning to Shanghai around 1295, she invented improved gins and three-spindle wheels that clothed millions in cotton.'],
      ['wuxing','guandaosheng','ys172','元代女书画家管道昇出自吴兴，与夫赵孟頫齐名，其墨竹入藏秘府，白话小令《我侬词》传诵七百年。','Huzhou painter Guan Daosheng won imperial acclaim for her ink bamboo alongside Zhao Mengfu and composed the beloved Song of You and Me.']]],
    ['mingqing','白杆勤王与江宁观星 · 1621—1797','White-Staff general & Qing astronomer (1621–1797)',[
      ['shenyang','qinliangyu','ms270','1621年石柱女将秦良玉遣川中白杆兵万里驰援辽东浑河，血战后金精锐，开启其载入《明史》单独立传的传奇军旅。','In 1621 Qin Liangyu dispatched her Sichuan White-Staff troops to the Hun River front in Liaodong.'],
      ['beijing','qinliangyu','ms270','1630年崇祯三年，五十六岁的秦良玉变卖家产充饷，率军北上连复四城解京师之围，获崇祯帝亲赋四诗旌表。','In 1630 Qin Liangyu marched north to relieve Beijing, winning four imperial poems and an individual biography in the Ming History.'],
      ['nanjing','wangzhenyi','wzy','清代江宁女学者王贞仪以圆桌、水晶灯与铜镜模拟日地月运行撰写《月食解》，年仅二十九岁便留下天算诗文传奇。','In Nanjing, Qing astronomer Wang Zhenyi used a round table, lamp and mirror to prove how Earth’s shadow causes lunar eclipses.']]],
    ['kexue','古建测绘与现代科学之光 · 1934—1997','Modern architecture & nuclear physics (1934–1997)',[
      ['foguang','linhuiyin','lhy','1937年7月林徽因与梁思成在山西五台山佛光寺率先辨认出唐大中十一年梁架题记，实证中国唐代木构大殿。','In July 1937 Lin Huiyin and Liang Sicheng identified the 857 CE Tang inscription at Foguang Temple in Shanxi.'],
      ['nanjing','wujianxiong','wjx','1934年吴健雄毕业于南京国立中央大学物理系，1956年底以极低温钴-60“吴氏实验”首次证实弱相互作用宇称不守恒。','Graduating from National Central University in Nanjing in 1934, Chien-Shiung Wu proved parity violation in her landmark 1956 experiment.'],
      ['taicang','wujianxiong','wjx','荣获首位沃尔夫物理学奖的“东方居里夫人”吴健雄于1997年逝世后，依遗愿归葬故乡江苏太仓浏河明德学校。','First Wolf Prize laureate in physics, Wu was buried at Mingde School in her hometown of Taicang in 1997.']]]
  ];

  const silu=[
    ['han','两汉凿空与甘英望西海 · 前138—97','Han Silk Road & the Persian Gulf (138 BCE–97 CE)',[
      ['changan','zhangqian','hhs88','西汉建元三年（前138年），张骞自长安持节西出河西走廊，十三载凿空西域，正式打通中原通往中亚的丝绸之路。','Departing Chang’an in 138 BCE, Zhang Qian opened official overland routes linking Han China with Central Asia.'],
      ['kucha','banchao','hhs88','东汉班超经营西域三十一年，设西域都护府于龟兹，护卫丝路畅通并筹划向更西方的罗马世界派遣使节。','Based at Kucha as Protector General, Ban Chao secured the Tarim Basin for three decades.'],
      ['kashgar','ganying','hhs88','永元九年（97年）班超副使甘英自疏勒（喀什）西越葱岭、穿安息抵条支临波斯湾，带回东汉最早的西亚与大秦实录。','In 97 CE Ban Chao’s envoy Gan Ying crossed the Pamirs from Kashgar to the Persian Gulf, recording Han China’s earliest report on Western Asia.']]],
    ['tang','唐蕃古道与西行求法 · 629—680','Tang–Tibet road & Xuanzang’s trek (629–680)',[
      ['changan','xuanzang','xz','贞观三年（629年），玄奘自长安西行玉门关，历时十七年赴天竺求法，归国撰《大唐西域记》成为中亚与南亚史地瑰宝。','Leaving Chang’an in 629, Xuanzang traveled seventeen years to India and wrote the priceless Records of the Western Regions.'],
      ['riyueshan','wencheng','jts196','贞观十五年（641年），文成公主和亲使团经青海日月山、柏海与松赞干布迎亲队伍会合，开启唐蕃古道千年交融。','In 641 Princess Wencheng’s bridal mission met Songtsen Gampo’s escort on the Qinghai plateau along the Tang–Tibet road.'],
      ['lhasa','wencheng','jts196','文成公主在拉萨居留近四十年，带去汉地历算、医书、谷种与工匠技艺，使雪域高原与丝路文明脉络相连。','Living nearly forty years in Lhasa, Wencheng brought calendars, crafts and agricultural knowledge to Tibet.']]],
    ['songyuan','草原行纪与欧亚通途 · 1219—1295','Eurasian overland journeys (1219–1295)',[
      ['beijing','yeluchucai','ys172','1219年耶律楚材随成吉思汗西征，归撰《西游录》记中亚山川风俗，后在大都推行文治保全中原典籍。','Accompanying Genghis Khan westward in 1219, Yelü Chucai recorded Central Asian geography in Record of a Journey to the West.'],
      ['hami','yeluchucai','ys172','河西与天山北麓的哈密、别失八里成为十三世纪连接蒙古草原、中原与中亚绿洲的咽喉驿道。','Hami and the Tianshan corridor served as vital relay hubs linking China, the steppe and Central Asian oases.'],
      ['dunhuang','marcopolo','xz','十三世纪后期威尼斯旅人马可·波罗经敦煌、河西走廊抵达元大都，《马可·波罗游记》将丝路盛景传遍欧洲。','Passing Dunhuang and the Hexi Corridor in the late 13th century, Marco Polo’s travels introduced China’s Silk Road cities to Europe.']]],
    ['ming','永乐陆海双绝 · 陈诚五使西域 · 1405—1420','Yongle’s land & sea envoys (1405–1420)',[
      ['nanjing','zhenghe','ms332','明永乐三年（1405年），郑和自南京龙江船厂启航七下西洋，开辟印度洋海上丝路鼎盛时代。','From 1405 Zheng He’s treasure fleets departed Nanjing to sail the maritime Silk Road across the Indian Ocean.'],
      ['hami','chencheng','xybg','几乎同时，明使陈诚五次出使西域（1413—1420），经嘉峪关、哈密、吐鲁番抵撒马尔罕与帖木儿都城赫拉特，撰《西域番国志》。','Parallel to Zheng He, Ming envoy Chen Cheng passed Hami five times (1413–1420) to reach Samarkand and Herat, authoring Western Regions records.'],
      ['beijing','chencheng','ms332','陈诚将中亚十七国山川城郭与商贸实录呈报永乐朝廷，促成明朝与帖木儿帝国持续数十年的朝贡与陆路通商。','Chen’s eyewitness reports to Beijing fostered decades of overland diplomacy and trade between Ming China and the Timurids.']]],
    ['dunhuang','大漠守望与莫高窟新生 · 1936—1994','Guarding Dunhuang for half a century (1936–1994)',[
      ['hangzhou','changshuhong','dh','杭州画家常书鸿留法期间在塞纳河旧书摊偶见《敦煌图录》，震撼于壁画流散，决意放弃巴黎画坛归国守护敦煌。','Born in Hangzhou, Paris-trained painter Chang Shuhong resolved to return home after encountering Paul Pelliot’s Dunhuang plates in 1935.'],
      ['beijing','changshuhong','dh','1936年常书鸿归国任教北平艺专，抗战颠沛中始终奔走呼吁在莫高窟设立专门保护与研究机构。','Returning to teach in Beiping in 1936, he campaigned tirelessly through wartime upheavals for a permanent Dunhuang conservation institute.'],
      ['dunhuang','changshuhong','dh','1943年常书鸿穿越戈壁抵达敦煌莫高窟，任国立敦煌艺术研究所首任所长，清沙筑墙临摹壁画近五十年，终老归葬三危山畔。','Arriving at the Mogao Caves in 1943, Chang spent nearly fifty years protecting and copying its murals and rests facing the grottoes.']]]
  ];

  return {sources,places,hongzhuang,silu};
})();
