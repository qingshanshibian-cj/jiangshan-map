// Batch 39 lazy thematic maps: Tang–Ming Literati & Vernacular Tales + Qing Poetics, Tongcheng & Yangzhou Eight.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  window.ATLAS_WENREN={
    sources:{
      yangjiong:['《旧唐书·文苑传》','Old Book of Tang: Yang Jiong',wiki('舊唐書/卷190上')],
      yuxuanji:['《唐才子传·鱼玄机》','Biographies of Tang Talents: Yu Xuanji',wiki('唐才子傳/卷08')],
      yangshen:['《明史·杨慎传》','History of Ming: Yang Shen',wiki('明史/卷192')],
      wangshizhen:['《明史·文苑传·王世贞》','History of Ming: Wang Shizhen',wiki('明史/卷287')],
      lingmengchu:['《拍案惊奇》与明末吴兴志','Slapping the Table in Amazement & Ming Records',wiki('初刻拍案驚奇')],
      zhangdai:['《陶庵梦忆》与《清史稿·文苑传》','Dream Reminiscences of Tao’an',wiki('陶庵夢憶')],
      wuweiye:['《清史稿·文苑传·吴伟业》','Draft History of Qing: Wu Weiye',wiki('清史稿/卷484')],
      wangyuyang:['《清史稿·王士禛传》','Draft History of Qing: Wang Shizhen',wiki('清史稿/卷266')],
      zhuyizun:['《清史稿·文苑传·朱彝尊》','Draft History of Qing: Zhu Yizun',wiki('清史稿/卷484')],
      jinnong:['《清史稿·艺术传·金农》','Draft History of Qing: Jin Nong',wiki('清史稿/卷504')],
      yaonai:['《清史稿·文苑传·姚鼐》','Draft History of Qing: Yao Nai',wiki('清史稿/卷485')],
      liue:['《老残游记》与《铁云藏龟》','The Travels of Lao Can & Tieyun’s Oracle Bones',wiki('老殘遊記')]
    },
    places:{
      changan:['陕西西安 · 大唐长安','Chang’an (Xi’an)',108.94,34.26],
      quzhou:['浙江衢州 · 盈川县治','Yingchuan (Quzhou)',118.87,28.97],
      beijing:['北京 · 明清京师','Beijing',116.40,39.90],
      baoshan:['云南保山 · 明代永昌卫','Baoshan (Yongchang)',99.16,25.11],
      chengdu:['四川成都 · 新都升庵故里','Chengdu (Xindu)',104.07,30.67],
      taicang:['江苏太仓 · 弇州与梅村','Taicang (Jiangsu)',121.13,31.46],
      huzhou:['浙江湖州 · 吴兴乌程','Huzhou (Wuxing)',120.09,30.89],
      xuzhou:['江苏徐州 · 明末徐州判官','Xuzhou',117.18,34.26],
      hangzhou:['浙江杭州 · 西湖湖心亭','Hangzhou (West Lake)',120.15,30.25],
      shaoxing:['浙江绍兴 · 山阴快园','Shaoxing',120.58,30.00],
      nanjing:['江苏南京 · 钟山书院与秦淮','Nanjing',118.80,32.06],
      yangzhou:['江苏扬州 · 红桥与扬州八怪','Yangzhou',119.41,32.39],
      jiaxing:['浙江嘉兴 · 曝书亭','Jiaxing',120.75,30.75],
      tongcheng:['安徽桐城 · 桐城派故里','Tongcheng (Anhui)',116.95,31.05],
      taian:['山东泰安 · 泰山日观峰','Mt. Tai (Tai’an)',117.10,36.26],
      jinan:['山东济南 · 大明湖明湖居','Jinan (Daming Lake)',117.02,36.67],
      urumqi:['新疆乌鲁木齐 · 晚清迪化','Ürümqi (Dihua)',87.62,43.82]
    },
    mingwen:[
      ['sijie','675—868年 · 初唐四杰全员与长安咸宜观','675–868 CE · Early Tang Four & Yu Xuanji',[
        ['changan','yangjiong','yangjiong','杨炯十一岁举神童，与王勃、卢照邻、骆宾王齐名“初唐四杰”，《从军行》“宁为百夫长，胜作一书生”开启盛唐边塞豪情。','Child prodigy Yang Jiong completes the Four Paragons of Early Tang, sparking Tang frontier poetry with his bold Marching Song.'],
        ['quzhou','yangjiong','yangjiong','晚年出任盈川令（今浙江衢州），为政严谨、以诗文名重江南，世称“杨盈川”。','Later magistrate of Yingchuan in Zhejiang, remembered as “Yang of Yingchuan.”'],
        ['changan','yuxuanji','yuxuanji','晚唐女诗人鱼玄机栖居长安咸宜观，以“易求无价宝，难得有心郎”道尽唐代才女孤傲心声。','Late Tang poetess Yu Xuanji wrote fiercely independent lyrics from Chang’an’s Xianyi Abbey.']
      ]],
      ['shengan','1524—1559年 · 杨慎大礼议谪戍与滇南三十五年','1524–1559 · Yang Shen’s Exile & Immortal Lyric',[
        ['beijing','yangshen','yangshen','正德状元杨慎在嘉靖“大礼议”中率百官撼左顺门哭谏，两度受廷杖险死，谪戍云南永昌卫。','Top exam laureate Yang Shen led court protests during the Great Rites Controversy, surviving brutal flogging before exile to Yunnan.'],
        ['baoshan','yangshen','yangshen','谪戍云南保山三十五年著作四百余种，所作《廿一史弹词》开篇《临江仙·滚滚长江东逝水》成《三国演义》千古卷首词！','During thirty-five years in Baoshan he authored over 400 works—including “The Yangtze rolls ever eastward,” immortalized as the opening lyric of Romance of the Three Kingdoms.'],
        ['chengdu','yangshen','yangshen','杨慎一生心系新都故里，与妻黄峨隔千里唱和诗词，终老滇南成为明代三才子之首。','Exchanging poems across mountains with his wife Huang E, he remained the foremost of the Three Ming Talents.']
      ]],
      ['yanzhou','1555—1590年 · 王世贞太仓弇州与后七子盟主','1555–1590 · Wang Shizhen & the Later Seven Masters',[
        ['beijing','wangshizhen','wangshizhen','嘉靖进士王世贞在京师力救忠臣杨继盛、冒死收殓其尸，与李攀龙共领明代文学“后七子”。','In Beijing Wang Shizhen risked his life to aid martyr Yang Jisheng while leading the Later Seven Masters of Ming literature.'],
        ['taicang','wangshizhen','wangshizhen','筑弇山园于江苏太仓，主盟明代文坛长达二十年，撰《艺苑卮言》《弇州山人四部稿》宏阔博雅。','From his Yanshan Garden in Taicang he led China’s literary world for twenty years and wrote foundational criticism.'],
        ['nanjing','wangshizhen','wangshizhen','晚年官至南京刑部尚书，晚岁诗风归于平淡自然，影响江南文苑深远。','Ending his career as Minister of Justice in Nanjing, his late verse turned toward lucid simplicity.']
      ]],
      ['erpai','1627—1644年 · 凌濛初“二拍”与晚明市民小说','1627–1644 · Ling Mengchu & Vernacular Fiction',[
        ['huzhou','lingmengchu','lingmengchu','吴兴才子凌濛初接续冯梦龙“三言”，编撰《初刻拍案惊奇》《二刻拍案惊奇》，自此“三言二拍”全员齐聚青衫舆图！','Following Feng Menglong, Huzhou writer Ling Mengchu compiled the twin Amazement collections—completing “Three Words and Two Slaps” in the atlas.'],
        ['hangzhou','lingmengchu','lingmengchu','《二拍》以鲜活笔触刻画晚明商贾航海、市井百态与奇案公案，成明代白话短篇小说双峰之一。','His vivid stories captured late-Ming merchants, maritime trade and urban life with unmatched energy.'],
        ['xuzhou','lingmengchu','lingmengchu','崇祯末出任徐州判官、署理房村防务，1644年守城抗敌积劳呕血而卒，书生亦具铁骨。','Serving as magistrate in Xuzhou during 1644’s crisis, he died defending his post until the end.']
      ]],
      ['taoan','1632—1665年 · 张岱《湖心亭看雪》与《陶庵梦忆》','1632–1665 · Zhang Dai’s Snow on West Lake',[
        ['hangzhou','zhangdai','zhangdai','崇祯五年冬大雪三日，张岱独往杭州西湖湖心亭看雪，写下“天与云与山与水，上下一白”的千古小品绝唱。','After three days of snow in 1632, Zhang Dai rowed alone to West Lake’s Mid-Lake Pavilion, penning late Ming’s finest essay.'],
        ['shaoxing','zhangdai','zhangdai','明亡后避居绍兴山中，披发入山、寒灯孤影，以《陶庵梦忆》《西湖梦寻》追忆晚明繁华与人间烟火。','After the Ming fell, he lived in austere mountain exile near Shaoxing, preserving late-Ming memory in Dream Reminiscences of Tao’an.'],
        ['shaoxing','zhangdai','zhangdai','晚年自撰墓志铭“少为纨绔子弟，极爱繁华……劳碌半生，皆成梦幻”，成为中国散文史最动人的深情回望。','His poignant self-written epitaph closed China’s golden age of classical personal essays.']
      ]]
    ],
    qingwen:[
      ['meicun','1651—1671年 · 吴伟业《圆圆曲》与梅村诗史','1651–1671 · Wu Weiye & Song of Yuanyuan',[
        ['taicang','wuweiye','wuweiye','太仓梅村诗人吴伟业以七言歌行《圆圆曲》“冲冠一怒为红颜”写尽明清易代沧桑，与钱谦益、龚鼎孳并称“江左三大家”。','In Taicang, Wu Weiye chronicled the Ming–Qing upheaval in his dazzling ballad Song of Yuanyuan.'],
        ['beijing','wuweiye','wuweiye','顺治十年迫于清廷征召北上出任国子监祭酒，内心深负愧疚，终生以悲凉诗笔寄托遗民心史。','Reluctantly summoned to Beijing as Imperial Academy Chancellor, he poured lifelong remorse into haunting verse.'],
        ['taicang','wuweiye','wuweiye','临终遗命墓碑不书清官衔，唯题“诗人吴梅村之墓”，留清初文坛最痛彻的叹息。','On his deathbed he asked his tombstone to bear no Qing rank—only “Tomb of the Poet Wu Meicun.”']
      ]],
      ['yuyang','1662—1709年 · 王士祯神韵说与朱彝尊浙西词派','1662–1709 · Wang Shizhen & Zhu Yizun',[
        ['yangzhou','wangyuyang','wangyuyang','山东新城人王士祯任扬州推官时修禊红桥、赋《秋柳》诗名动大江南北，创立清代“神韵说”主盟诗坛数十年。','As a young judge in Yangzhou, Wang Shizhen’s Autumn Willows and “spiritual resonance” poetics captured the Qing literary imagination.'],
        ['jiaxing','zhuyizun','zhuyizun','嘉兴秀水学者朱彝尊以布衣举康熙博学鸿词科，于曝书亭编《词综》创立“浙西词派”，又著《日下旧闻》考北京掌故。','From his Book-Airing Pavilion in Jiaxing, Zhu Yizun founded the Western Zhejiang ci school and authored classic Beijing local history.'],
        ['beijing','wangyuyang','wangyuyang','王士祯与朱彝尊在京师并称“南朱北王”，共同奠定康熙盛世诗、词、考据三足鼎立的文坛气象。','Together in Beijing, “Southern Zhu and Northern Wang” defined the poetic and scholarly golden age of Kangxi’s reign.']
      ]],
      ['dongxin','1748—1763年 · 金农漆书与扬州八怪','1748–1763 · Jin Nong & the Eight Eccentrics of Yangzhou',[
        ['hangzhou','jinnong','jinnong','杭州仁和才子金农博学嗜古、五十岁始学画即成一代宗师，自创方拙厚重的“漆书”与梅竹写意。','Hangzhou scholar-collector Jin Nong took up painting past fifty, inventing bold “lacquer calligraphy” and iconic ink plum blossoms.'],
        ['yangzhou','jinnong','jinnong','晚年寄居扬州卖画鬻字，位列“扬州八怪”之首，与郑板桥、高翔等开启清代职业文人画新风。','Living by his brush in bustling Yangzhou, he led the Eight Eccentrics alongside Zheng Banqiao.'],
        ['yangzhou','jinnong','jinnong','高足罗聘为师绘成传世名作《冬心先生像》，白须持卷、清癯孤傲，尽显乾隆江南名士风神。','His gifted pupil Luo Ping painted the famous Portrait of Mr. Dongxin, capturing his serene, independent spirit.']
      ]],
      ['tongcheng','1774—1815年 · 姚鼐《登泰山记》与桐城派','1774–1815 · Yao Nai & the Tongcheng Prose School',[
        ['taian','yaonai','yaonai','乾隆三十九年冬姚鼐顶风冒雪登泰山观日出，写下“苍山负雪，明烛天南”的千古游记名篇《登泰山记》。','Climbing snowbound Mt. Tai in winter 1774, Yao Nai wrote his luminous classic A Record of Ascending Mount Tai.'],
        ['tongcheng','yaonai','yaonai','安徽桐城人姚鼐承方苞、刘大櫆薪火，倡“义理、考据、辞章”三者合一，编《古文辞类纂》集桐城派大成。','Uniting philosophy, philology and literary grace, Tongcheng native Yao Nai codified China’s most influential Qing prose school.'],
        ['nanjing','yaonai','yaonai','辞官后主讲南京钟山书院等江南名院四十余年，门生遍天下，使桐城古文泽被晚清。','Directing Nanjing’s Zhongshan Academy for over forty years, he shaped generations of Qing writers.']
      ]],
      ['laocan','1903—1909年 · 刘鹗《老残游记》与《铁云藏龟》','1903–1909 · Liu E: Lao Can & First Oracle-Bone Book',[
        ['jinan','liue','liue','晚清奇才刘鹗把济南“家家泉水，户户垂杨”与明湖居白妞说书写进《老残游记》，堪称晚清四大谴责小说艺术巅峰。','Liu E immortalized Jinan’s springs, willows and folk storytelling in The Travels of Lao Can, the artistic peak of late-Qing fiction.'],
        ['beijing','liue','liue','1903年刘鹗自王懿荣后人处收购五千余片殷墟甲骨，石印出版中国历史上第一部甲骨文著录《铁云藏龟》！','In 1903 he acquired over 5,000 Yin Ruins oracle bones and published Tieyun’s Tortoise Shells—the very first book of oracle-bone inscriptions!'],
        ['urumqi','liue','liue','庚子年曾私购太仓粮救济北京饥民，反遭政敌诬陷流放新疆迪化（今乌鲁木齐），1909年客死边塞。','Framed by political rivals after buying emergency grain for starving Beijingers in 1900, he died in exile in Ürümqi in 1909.']
      ]]
    ]
  };
})();
