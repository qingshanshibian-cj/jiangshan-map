// Modern Chinese Literature & Arts interactive map specials:
// 1) 《近现代文坛与书城行迹图》 (?wentan=...) — five literary hubs across Beijing, Shanghai, Xiangxi, Kunming/Chongqing & Hong Kong.
// 2) 《近现代丹青、梨园与音乐巨匠图》 (?yishu=...) — five artistic peaks in painting, Peking opera & wartime music.
window.ATLAS_WENYI=(()=>{
  const wp=p=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(p);
  const sources={
    ls:['老舍与《茶馆》《骆驼祥子》','Lao She biography',wp('老舍')],
    scw:['沈从文与《边城》','Shen Congwen & Border Town',wp('沈从文')],
    bj:['巴金与《家》《随想录》','Ba Jin biography',wp('巴金')],
    md:['茅盾与《子夜》','Mao Dun & Midnight',wp('茅盾')],
    zzq:['朱自清与《荷塘月色》','Zhu Ziqing biography',wp('朱自清')],
    qzs:['钱锺书与《围城》','Qian Zhongshu & Fortress Besieged',wp('钱锺书')],
    zal:['张爱玲与《倾城之恋》','Eileen Chang biography',wp('张爱玲')],
    qbs:['齐白石与衰年变法','Qi Baishi biography',wp('齐白石')],
    xbh:['徐悲鸿与奔马画作','Xu Beihong biography',wp('徐悲鸿')],
    zdq:['张大千与敦煌临摹','Zhang Daqian biography',wp('张大千')],
    mlf:['梅兰芳与梅派京剧','Mei Lanfang biography',wp('梅兰芳')],
    ne:['聂耳与《义勇军进行曲》','Nie Er & March of the Volunteers',wp('义勇军进行曲')],
    xxh:['冼星海与《黄河大合唱》','Xian Xinghai & Yellow River Cantata',wp('黄河大合唱')]
  };
  const places={
    beijing:['北京（胡同·清华园）','Beijing (Hutongs & Tsinghua)',116.36,39.95],
    shanghai:['上海','Shanghai',121.47,31.23],
    fenghuang:['湖南湘西·凤凰','Fenghuang, Hunan',109.60,27.95],
    chengdu:['四川成都','Chengdu, Sichuan',104.07,30.67],
    wuzhen:['浙江桐乡·乌镇','Wuzhen, Zhejiang',120.49,30.75],
    chongqing:['重庆（北碚·磐溪）','Chongqing',106.55,29.56],
    kunming:['云南昆明','Kunming, Yunnan',102.71,25.05],
    hongkong:['香港','Hong Kong',114.17,22.32],
    xiangtan:['湖南湘潭','Xiangtan, Hunan',112.94,27.83],
    nanjing:['南京','Nanjing',118.80,32.05],
    neijiang:['四川内江','Neijiang, Sichuan',105.06,29.59],
    dunhuang:['敦煌莫高窟','Mogao Caves, Dunhuang',94.81,40.04],
    taipei:['台北（摩耶精舍）','Taipei',121.56,25.09],
    yanan:['陕西延安','Yan’an, Shaanxi',109.49,36.59]
  };

  const wentan=[
    ['beiping','北平胡同与清华荷塘 · 1927—1957','Beiping hutongs & Tsinghua lotus pond (1927–1957)',[
      ['beijing','zhuziqing','zzq','1927年夏朱自清在清华园荷塘畔写下《荷塘月色》，以细腻清隽的白话散文成为现代汉语审美典范。','In summer 1927 Zhu Ziqing penned Moonlight Over the Lotus Pond at Tsinghua, setting a benchmark for modern Chinese prose.'],
      ['beijing','laoshe','ls','北京旗人出身的老舍以地道京味写就《骆驼祥子》《四世同堂》与三幕话剧《茶馆》，定格近代北平市民悲欢。','Beijing-born Lao She captured the soul of old Beijing’s alleys and teahouses in Rickshaw Boy and Teahouse.'],
      ['beijing','shencongwen','scw','湘西青年沈从文二十岁北漂京城公寓写作，1934年在北平完成抒情中篇《边城》，把湘西山水写进中国文学史。','Moving to Beijing at twenty, Shen Congwen completed his lyrical masterpiece Border Town there in 1934.']]],
    ['shanghai','上海书城与《子夜》《围城》 · 1931—1947','Shanghai’s modern publishing & novels (1931–1947)',[
      ['shanghai','maodun','md','1933年茅盾在上海出版长篇巨著《子夜》，以金融公债与民族工业交锋全景呈现1930年代大都市风云。','Mao Dun’s 1933 novel Midnight offered a sweeping panorama of 1930s Shanghai finance, industry and social upheaval.'],
      ['shanghai','bajin','bj','巴金在上海创作《家》《春》《秋》并长期主持文化生活出版社，扶持了大批现代作家与译作出版。','Writing Family in Shanghai and directing Cultural Life Press, Ba Jin nurtured an entire generation of modern writers.'],
      ['shanghai','qianzhongshu','qzs','1947年钱锺书在上海出版讽刺小说《围城》，同城张爱玲亦以《金锁记》《倾城之恋》写尽孤岛都市苍凉。','In 1947 Qian Zhongshu published Fortress Besieged in Shanghai, where Eileen Chang’s urban tales had just captivated readers.']]],
    ['xiangxi','湘西边城、成都故园与乌镇 · 1896—1934','Homelands: Xiangxi, Chengdu & Wuzhen (1896–1934)',[
      ['fenghuang','shencongwen','scw','湖南凤凰古城的吊脚楼与沱江渡船，化作沈从文《边城》中翠翠、老船夫与茶峒渡口的永恒诗意。','The riverside stilted houses and ferries of Fenghuang in western Hunan inspired Shen Congwen’s timeless Border Town.'],
      ['chengdu','bajin','bj','四川成都李公馆高墙深院里的封建家族记忆，成为巴金激流三部曲《家》《春》《秋》最深沉的创作源泉。','Memories of his traditional Chengdu compound fueled Ba Jin’s passionate anti-feudal trilogy Family, Spring and Autumn.'],
      ['wuzhen','maodun','md','浙江桐乡乌镇的江南市河与当铺商号，孕育了茅盾笔下《林家铺子》与《春蚕》中鲜活的乡镇众生相。','The canal town of Wuzhen in Zhejiang shaped Mao Dun’s vivid portraits of rural crisis in The Shop of the Lin Family.']]],
    ['kunming','抗战大后方 · 昆明与重庆 · 1938—1945','Wartime rear: Kunming & Chongqing (1938–1945)',[
      ['chongqing','laoshe','ls','抗战爆发后老舍告别家小奔赴武汉与重庆北碚，主持中华全国文艺界抗敌协会七年并动笔创作《四世同堂》。','Leading the wartime writers’ association in Chongqing for seven years, Lao She began his epic Four Generations Under One Roof.'],
      ['kunming','zhuziqing','zzq','朱自清随清华南迁任教昆明西南联大八年，晚年贫病交加仍宁死不领美国救济粮，彰显中国知识分子风骨。','Teaching at Southwest Associated University in Kunming, Zhu Ziqing upheld scholarly integrity through wartime poverty.'],
      ['kunming','shencongwen','scw','沈从文在昆明西南联大执教写作，培养汪曾祺等作家，战后转向历史博物馆完成《中国古代服饰研究》。','Teaching in Kunming alongside young writers like Wang Zengqi, Shen later turned to pioneering Chinese costume history.']]],
    ['xianggang','香港浅水湾与晚年沉思 · 1941—1998','Hong Kong & late-life masterworks (1941–1998)',[
      ['hongkong','zhangailing','zal','1939年张爱玲入香港大学读书，1941年底亲历香港战火，由此写就名篇《倾城之恋》与《沉香屑·第一炉香》。','Studying at the University of Hong Kong through the 1941 battle inspired Eileen Chang’s Love in a Fallen City.'],
      ['beijing','qianzhongshu','qzs','晚年钱锺书在北京潜心读书著述，历时数十年写就融汇中西典籍的百万言巨著《管锥编》。','In Beijing, Qian Zhongshu distilled decades of multilingual erudition into his monumental Limited Views (Guanzhuibian).'],
      ['shanghai','bajin','bj','晚年巴金在上海历时八年写完五卷本《随想录》，以真诚忏悔与讲真话的勇气赢得“中国文学良心”美誉。','Over eight years in Shanghai, aged Ba Jin wrote Random Thoughts, earning acclaim as the conscience of modern Chinese letters.']]]
  ];

  const yishu=[
    ['baishi','湘潭木匠与衰年变法 · 1864—1957','Qi Baishi’s late-life transformation (1864–1957)',[
      ['xiangtan','qibaishi','qbs','湖南湘潭农家雕花木匠齐白石二十七岁始拜师学画，四十岁起“五出五归”远游南北，饱览名山大川。','Starting as a carpenter in Xiangtan, Qi Baishi traveled across China five times after forty to study landscapes firsthand.'],
      ['beijing','qibaishi','qbs','五十七岁定居北京后听从陈师曾建议“衰年变法”，独创红花墨叶大写意花鸟与灵动水墨虾蟹，成为一代宗师。','Settling in Beijing at 57, he transformed his style into bold red-blossom, ink-leaf brushwork and iconic ink shrimp.'],
      ['beijing','xubeihong','xbh','1929年徐悲鸿三顾茅庐聘请齐白石执教北平艺专，两位巨匠相知相重，共同开启现代中国画坛新气象。','In 1929 Xu Beihong recruited Qi Baishi to teach in Beiping, forging one of modern Chinese art’s great friendships.']]],
    ['beihong','奔马精神与中央美院 · 1927—1953','Xu Beihong’s galloping horses (1927–1953)',[
      ['nanjing','xubeihong','xbh','留法八年归国后，徐悲鸿在南京任中央大学艺术系教授，将西洋素描解剖融入传统水墨，作《田横五百士》。','Returning from Paris to teach in Nanjing, Xu fused Western anatomical realism with ink wash in Five Hundred Heroes of Tian Heng.'],
      ['chongqing','xubeihong','xbh','抗战中徐悲鸿在重庆磐溪及南洋举办画展筹款赈灾，创作《愚公移山》与无数昂首奔马鼓舞民族士气。','In wartime Chongqing and Southeast Asia, Xu raised relief funds with exhibitions of The Foolish Old Man and galloping horses.'],
      ['beijing','xubeihong','xbh','1949年后出任中央美术学院首任院长，为新中国培养了吴作人、李苦禅、蒋兆和等大批美术栋梁。','As founding president of the Central Academy of Fine Arts in Beijing, he trained generations of modern Chinese painters.']]],
    ['daqian','敦煌面壁与泼墨泼彩 · 1941—1983','Zhang Daqian: Dunhuang to splashed color (1941–1983)',[
      ['neijiang','zhangdaqian','zdq','四川内江人张大千早年临摹石涛、八大山人与宋元名迹乱真，与齐白石并称“南张北齐”。','Born in Neijiang, Sichuan, Zhang Daqian mastered classical idioms so completely he was paired with Qi Baishi as “Zhang of the South, Qi of the North.”'],
      ['dunhuang','zhangdaqian','zdq','1941至1943年张大千自筹巨资西赴敦煌莫高窟面壁临摹壁画近三百幅，令盛唐重彩人物画风重新震撼画坛。','From 1941 to 1943 he spent nearly three years copying 276 Dunhuang murals, revitalizing High Tang mineral-color painting.'],
      ['taipei','zhangdaqian','zdq','晚年虽目力渐衰却于海外及台北摩耶精舍开创“泼墨泼彩”新境，完成巨幅传世绝笔《庐山图》。','Despite failing eyesight in later life, he pioneered bold splashed-ink-and-color landscapes, culminating in his Panorama of Mount Lu in Taipei.']]],
    ['meipai','梅派梨园与蓄须明志 · 1913—1961','Mei Lanfang & Peking Opera on the world stage (1913–1961)',[
      ['beijing','meilanfang','mlf','北京梨园世家出身的梅兰芳熔青衣、花旦、刀马旦于一炉，创立典雅中正的“梅派”艺术，居“四大名旦”之首。','Born into a Beijing opera family, Mei Lanfang synthesized dan roles into the graceful Mei School, premier of the Four Great Dan.'],
      ['shanghai','meilanfang','mlf','在上海首演《霸王别姬》《贵妃醉酒》风靡全国，并率团赴日、美、苏演出，深刻影响了布莱希特与世界戏剧界。','Triumphing in Shanghai with Farewell My Concubine, he toured Japan, the US and USSR, inspiring Bertolt Brecht and world theater.'],
      ['hongkong','meilanfang','mlf','抗战期间避居香港与上海，断然蓄须明志、宁可变卖家产也绝不为日伪登台，直至1945年抗战胜利方剃须复出。','Growing a mustache in wartime Hong Kong and Shanghai to refuse Japanese stage demands, he returned to the stage only after victory in 1945.']]],
    ['huanghe','义勇军进行曲与黄河咆哮 · 1935—1939','Anthems of resistance: Nie Er & Xian Xinghai (1935–1939)',[
      ['kunming','nieer','ne','云南昆明长大的青年音乐天才聂耳自幼酷爱民间丝竹，1930年赴上海在明月歌舞社与电通影片公司崭露头角。','Raised in Kunming with a love for folk strings, prodigy Nie Er moved to Shanghai in 1930 to compose for film and theater.'],
      ['shanghai','nieer','ne','1935年春聂耳在上海为电影《风云儿女》谱成《义勇军进行曲》（田汉作词），同年夏不幸溺逝日本，年仅二十三岁。','In spring 1935 Nie Er composed March of the Volunteers in Shanghai months before drowning in Japan at age twenty-three.'],
      ['yanan','xianxinghai','xxh','1939年春冼星海在陕西延安窑洞中用六天六夜写成八乐章《黄河大合唱》（光未然词），奏响全民族抗战最强音。','In six days inside a Yan’an cave dwelling in 1939, Paris-trained Xian Xinghai composed the monumental Yellow River Cantata.']]]
  ];

  return {sources,places,wentan,yishu};
})();
