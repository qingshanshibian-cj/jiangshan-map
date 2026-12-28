// Batch 32 lazy thematic maps: Early & High Tang Poets + Jianzhen & Mid-Late Tang Poetry/Calligraphy.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  window.ATLAS_TANGSHI={
    sources:{
      jiutang:['《旧唐书·文苑传》','Old Book of Tang: Literature',wiki('舊唐書/卷190上')],
      xintang:['《新唐书·文艺传》','New Book of Tang: Arts',wiki('新唐書/卷201')],
      yixing:['《旧唐书·方伎传》','Old Book of Tang: Yixing',wiki('舊唐書/卷191')],
      jianzhen:['《唐大和上东征传》','Account of Jianzhen’s Voyages',wiki('唐大和上東征傳')],
      liugongquan:['《旧唐书·柳公权传》','Old Book of Tang: Liu Gongquan',wiki('舊唐書/卷165')],
      lihe:['《旧唐书·李贺传》','Old Book of Tang: Li He',wiki('舊唐書/卷137')],
      wentingyun:['《旧唐书·温庭筠传》','Old Book of Tang: Wen Tingyun',wiki('舊唐書/卷190下')]
    },
    places:{
      nanchang:['江西南昌 · 洪州滕王阁','Nanchang (Tengwang Pavilion)',115.88,28.68],
      chengdu:['四川成都 · 蜀中旧游','Chengdu',104.07,30.67],
      yangzhou:['江苏扬州 · 广陵大明寺','Yangzhou',119.43,32.40],
      youzhou:['北京 · 幽州古台','Youzhou (Beijing)',116.40,39.90],
      changan:['陕西西安 · 盛唐长安','Chang’an',108.94,34.26],
      luoyang:['河南洛阳 · 东都洛阳','Luoyang',112.64,34.73],
      xiangyang:['湖北襄阳 · 鹿门山与岘山','Xiangyang',112.14,32.04],
      runzhou:['江苏镇江 · 润州芙蓉楼','Runzhou (Zhenjiang)',119.45,32.20],
      longbiao:['湖南洪江 · 黔阳龙标','Longbiao (Hongjiang)',109.83,27.21],
      kuaiji:['浙江绍兴 · 镜湖贺监祠','Kuaiji (Shaoxing)',120.58,30.00],
      suzhou:['江苏苏州 · 黄泗浦启航','Suzhou (Taicang)',121.13,31.46],
      changsha:['湖南长沙 · 潇湘羁旅','Changsha',112.94,28.23]
    },
    chutang:[
      ['tengwang','675年 · 洪州滕王阁与初唐四杰','675 · Tengwang Pavilion & Four Paragons',[
        ['nanchang','wangbo','jiutang','二十六岁的王勃省父途经洪州，即席挥毫写就《滕王阁序》，“落霞与孤鹜齐飞”千古绝唱。','En route to visit his father, twenty-six-year-old Wang Bo improvised the immortal Preface to Tengwang Pavilion in Nanchang.'],
        ['chengdu','luzhaolin','jiutang','卢照邻游宦蜀中，以《长安古意》开创初唐七言歌行壮丽气格，位列四杰。','Lu Zhaolin brought seven-character ballad grandeur to early Tang poetry during his Sichuan years.'],
        ['yangzhou','luobinwang','jiutang','骆宾王在扬州为徐敬业草拟《代李敬业传檄天下文》，连武则天读至“一抔之土未干”亦叹为奇才。','In Yangzhou, Luo Binwang penned a blistering anti-Wu Zetian manifesto that even Wu Zetian admired.']
      ]],
      ['youzhou','696年 · 登幽州台与诗风革新','696 · Chen Zi’ang & Poetic Renewal',[
        ['youzhou','chenziang','jiutang','陈子昂随军北征契丹，登幽州台高歌“前不见古人，后不见来者”，一扫齐梁绮靡诗风。','Atop Youzhou Terrace, Chen Zi’ang’s solitary lament swept away courtly artificiality and heralded High Tang vigor.'],
        ['changan','chenziang','jiutang','早年在长安以《感遇》三十八首倡导汉魏风骨，被韩愈、杜甫尊为唐诗革新的先驱。','In Chang’an, his thirty-eight Ganyu poems revived Han–Wei moral earnestness.'],
        ['changan','hezhizhang','jiutang','贺知章登进士第步入长安，后来提携初入京师的李白，称其为“谪仙人”。','He Zhizhang entered Chang’an service and later hailed young Li Bai as a “banished immortal.”']
      ]],
      ['dayan','724年 · 一行实测子午线与《大衍历》','724 · Astronomer Monk Yixing',[
        ['changan','yixing','yixing','高僧一行奉唐玄宗诏主持修历，与梁令瓒共制水运浑天仪，开创机械擒纵机构先河。','Astronomer monk Yixing built a water-powered armillary sphere with escapement gearing in Chang’an.'],
        ['luoyang','yixing','yixing','一行在洛阳南宫说协助下组织全国十余处天文大地测量，完成人类历史上首次子午线长度实测。','Directing surveying teams centered on Luoyang, Yixing carried out humanity’s first meridian arc measurement.'],
        ['xiangyang','menghaoran','xintang','同时代孟浩然隐居襄阳鹿门山，以清淡自然的山水田园诗开启盛唐气象。','Meanwhile Meng Haoran dwelt on Mount Lumen near Xiangyang, shaping High Tang landscape verse.']
      ]],
      ['xiangyang','730年 · 襄阳山水与盛唐交游','730 · Meng Haoran, He Zhizhang & Wang Changling',[
        ['xiangyang','menghaoran','xintang','孟浩然归隐襄阳，与李白、王维唱和往还，李白写下“吾爱孟夫子，风流天下闻”。','From Xiangyang, Meng Haoran exchanged celebrated poems with Li Bai and Wang Wei.'],
        ['changan','hezhizhang','jiutang','贺知章任秘书监、太子宾客，以金龟换酒款待李白，成为长安酒中八仙之首。','In Chang’an, He Zhizhang traded his golden turtle insignia for wine to toast Li Bai.'],
        ['runzhou','wangchangling','xintang','王昌龄在江宁、润州一带以七绝称雄诗坛，“一片冰心在玉壶”传唱千年。','Along the lower Yangtze, Wang Changling crowned High Tang quatrains with “a heart of ice in a jade pot.”']
      ]],
      ['longbiao','744—748年 · 镜湖归老与龙标绝唱','744–748 · Return to Mirror Lake & Longbiao',[
        ['kuaiji','hezhizhang','jiutang','八十六岁的贺知章辞官归越州镜湖，写下《回乡偶书》“少小离家老大回”。','Returning to Shaoxing at eighty-six, He Zhizhang wrote his beloved Coming Home.'],
        ['runzhou','wangchangling','xintang','王昌龄于润州芙蓉楼送别友人辛渐，留下清澈高洁的《芙蓉楼送辛渐》。','At Hibiscus Tower in Zhenjiang, Wang Changling composed his luminous farewell quatrain.'],
        ['longbiao','wangchangling','xintang','贬任龙标尉后，李白遥寄《闻王昌龄左迁龙标遥有此寄》“我寄愁心与明月”，成就诗坛千古知音。','His exile to remote Longbiao inspired Li Bai’s timeless moonlit poem of friendship.']
      ]]
    ],
    wantang:[
      ['dongdu','753年 · 鉴真六次东渡弘法','753 · Master Jianzhen’s Six Voyages',[
        ['yangzhou','jianzhen','jianzhen','扬州大明寺高僧鉴真应日本僧人荣睿、普照之请，发愿东渡传授律宗与唐代医药建筑。','At Daming Temple in Yangzhou, Master Jianzhen vowed to sail to Japan to transmit monastic ordination and Tang culture.'],
        ['suzhou','jianzhen','jianzhen','历经五次失败与双目失明，天宝十二载（753年）鉴真自苏州黄泗浦第六次扬帆，终抵日本九州。','After five failed attempts and losing his sight, he sailed from Suzhou’s Huangsi Estuary in 753 and finally reached Japan.'],
        ['changan','jianzhen','jianzhen','鉴真带去长安与江南的佛典、书法、医药与雕塑技艺，于奈良筑唐招提寺，永载中日交流史。','He carried Chang’an and Jiangnan arts, medicine and scriptures to Nara’s Toshodai-ji Temple.']
      ]],
      ['wuyan','770年 · 江南烟雨与五言长城','770 · Liu Changqing & Southern Exile',[
        ['runzhou','liuchangqing','xintang','安史之乱后刘长卿辗转江左，精于五言近体诗，自称“五言长城”。','After the An Lushan Rebellion, Liu Changqing earned the title “Great Wall of Five-Character Verse.”'],
        ['changsha','liuchangqing','xintang','贬谪南巴途经长沙凭吊贾谊故宅，写下“三年谪宦此栖迟，万古惟留楚客悲”。','Passing Jia Yi’s old home in Changsha, he wrote one of mid-Tang’s most poignant laments.'],
        ['changsha','dufu','xintang','同年晚年漂泊潇湘的杜甫亦在湘江舟中写下最后诗章，见证大唐盛衰转折。','In the same year, aging Du Fu drifted along the Xiang River, chronicling Tang’s twilight.']
      ]],
      ['shigui','810年 · 昌谷诗鬼李贺的奇崛星火','810 · Li He, the Poetic Ghost',[
        ['luoyang','lihe','lihe','河南昌谷少年李贺背锦囊骑弱马觅句，以《雁门太守行》“黑云压城城欲摧”惊动韩愈。','Young Li He rode a frail donkey around Luoyang stuffing startling lines into a brocade pouch, astounding Han Yu.'],
        ['changan','lihe','lihe','因避父名“晋肃”讳无缘进士科，在长安任奉礼郎郁郁不得志，仅活二十七岁却独辟奇诡诗境。','Barred from the exams by a naming taboo, he died at twenty-seven leaving dazzling, haunting verse.'],
        ['changan','hanyu','lihe','韩愈惜其才华特作《讳辩》力挺李贺，成为中唐文坛破格爱才佳话。','Han Yu wrote a fiery essay defending Li He’s right to sit the exam.']
      ]],
      ['liugu','841年 · 柳公权《玄秘塔碑》与笔谏','841 · Liu Gongquan’s Sinew & Bone',[
        ['changan','liugongquan','liugongquan','柳公权在长安答唐穆宗问书法之道曰“用笔在心，心正则笔正”，成为千古“笔谏”名言。','Asked by the emperor how to wield a brush, Liu Gongquan famously answered: “When the heart is upright, the brush is upright.”'],
        ['changan','liugongquan','liugongquan','会昌元年书《玄秘塔碑》，骨力遒劲、结构森严，与颜真卿并称“颜筋柳骨”。','His 841 Xuanmi Pagoda Stele defined crisp, sinewy “Liu-bone” regular script beside Yan Zhenqing.'],
        ['luoyang','baijuyi','liugongquan','同时代晚年白居易居洛阳履道里，以晓畅平易之诗风与柳公权刚正书风交相辉映。','Meanwhile in Luoyang, aging Bai Juyi’s lucid poems paralleled Liu’s disciplined brushwork.']
      ]],
      ['huajian','858年 · 温庭筠与花间词风开启','858 · Wen Tingyun & Ci Poetry',[
        ['changan','wentingyun','wentingyun','晚唐才子温庭筠八叉手成八韵，以秾丽婉约的《菩萨蛮》奠基中国文人词坛，被尊“花间词祖”。','Late-Tang prodigy Wen Tingyun composed refined ci lyrics that launched the Huajian poetic tradition.'],
        ['xiangyang','wentingyun','wentingyun','旅途经商山、襄阳一线写下《商山早行》“鸡声茅店月，人迹板桥霜”，凝练如画。','Along the road toward Xiangyang he wrote Early Departure at Mount Shang, a pure montage of dawn imagery.'],
        ['yangzhou','dumu','wentingyun','晚唐江南烟雨中，温庭筠与杜牧、李商隐共同点亮了大唐诗歌最后一道绚烂余晖。','Together with Du Mu and Li Shangyin, Wen Tingyun lit the final jewel-like glow of Tang poetry.']
      ]]
    ]
  };
})();
