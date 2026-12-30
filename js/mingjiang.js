// Batch 40 lazy thematic maps (#49 & #50 milestone): Tang–Ming Frontier Generals + Qing Ziguangge, Black Flags & Poetic Revolution.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  window.ATLAS_MINGJIANG={
    sources:{
      xuerengui:['《旧唐书·薛仁贵传》','Old Book of Tang: Xue Rengui',wiki('舊唐書/卷83')],
      liguangbi:['《旧唐书·李光弼传》','Old Book of Tang: Li Guangbi',wiki('舊唐書/卷110')],
      yangye:['《宋史·杨业传》','History of Song: Yang Ye',wiki('宋史/卷272')],
      tanghe:['《明史·汤和传》','History of Ming: Tang He',wiki('明史/卷126')],
      muying:['《明史·沐英传》','History of Ming: Mu Ying',wiki('明史/卷126')],
      xiongtingbi:['《明史·熊廷弼传》','History of Ming: Xiong Tingbi',wiki('明史/卷259')],
      luxiangsheng:['《明史·卢象升传》','History of Ming: Lu Xiangsheng',wiki('明史/卷261')],
      yuezhongqi:['《清史稿·岳钟琪传》','Draft History of Qing: Yue Zhongqi',wiki('清史稿/卷296')],
      zhaohui:['《清史稿·兆惠传》','Draft History of Qing: Zhaohui',wiki('清史稿/卷313')],
      agui:['《清史稿·阿桂传》','Draft History of Qing: Agui',wiki('清史稿/卷318')],
      liuyongfu:['《清史稿·刘永福传》','Draft History of Qing: Liu Yongfu',wiki('清史稿/卷463')],
      huangzunxian:['《清史稿·文苑传·黄遵宪》','Draft History of Qing: Huang Zunxian',wiki('清史稿/卷464')]
    },
    places:{
      tianshan:['新疆乌鲁木齐 · 天山北麓','Tianshan Frontier',88.12,43.80],
      taiyuan:['山西太原 · 唐代太原地道战','Taiyuan (Shanxi)',112.55,37.87],
      mengzhou:['河南孟州 · 河阳古战场','Heyang (Mengzhou)',112.79,34.91],
      yanmen:['山西代县 · 雁门关','Yanmen Pass',112.87,39.19],
      shuozhou:['山西朔州 · 陈家谷古战场','Chenjiagu (Shuozhou)',112.43,39.33],
      ningbo:['浙江宁波 · 明初浙东海防卫所','Ningbo Coastal Forts',121.55,29.87],
      kunming:['云南昆明 · 沐氏镇滇府治','Kunming (Yunnan)',102.71,25.04],
      liaoyang:['辽宁辽阳 · 明末辽东重镇','Liaoyang (Liaoning)',123.17,41.27],
      julu:['河北巨鹿 · 贾庄天雄军','Julu (Hebei)',115.04,37.22],
      xining:['青海西宁 · 平定青海大营','Xining (Qinghai)',101.78,36.62],
      lhasa:['西藏拉萨 · 入藏安边','Lhasa (Tibet)',91.11,29.65],
      yarkand:['新疆莎车 · 黑水营古战场','Yarkand (Heishui Camp)',77.25,38.41],
      ili:['新疆伊宁 · 伊犁将军府与屯田','Ili (Yining)',81.32,43.92],
      jinchuan:['四川金川 · 大小金川山寨','Jinchuan (Sichuan)',102.06,31.48],
      beijing:['北京 · 紫光阁功臣像','Beijing (Ziguangge)',116.40,39.90],
      qinzhou:['广西钦州 · 黑旗军故里','Qinzhou (Guangxi)',108.62,21.98],
      tainan:['台湾台南 · 1895年誓守台南','Tainan (Taiwan)',120.21,22.99],
      meizhou:['广东梅州 · 人境庐','Meizhou (Guangdong)',116.12,24.29],
      changsha:['湖南长沙 · 时务学堂与保卫局','Changsha (Hunan)',112.94,28.23]
    },
    tangsongjiang:[
      ['tianshan','662—759年 · 天山三箭与李郭中兴大唐','662–759 CE · Xue Rengui & Li Guangbi',[
        ['tianshan','xuerengui','xuerengui','龙朔二年薛仁贵于天山连发三箭射杀铁勒三员骁将，敌军下马请降，军中歌曰“将军三箭定天山，壮士长歌入汉关”。','At Tianshan in 662 CE, Xue Rengui felled three enemy champions with three arrows, winning surrender without a battle.'],
        ['taiyuan','liguangbi','liguangbi','安史之乱之际李光弼率不足万人巧挖地道破史思明十万围城，与郭子仪并称中兴双柱“李郭”。','Outnumbered ten to one at Taiyuan, Li Guangbi used underground tunnels to break Shi Siming’s siege during the An Lushan Rebellion.'],
        ['mengzhou','liguangbi','liguangbi','乾元二年李光弼扼守河阳三城大破史思明精锐，保住大唐东都与关中咽喉。','Holding the three forts of Heyang in 759 CE, he shattered rebel elites to safeguard Tang’s heartland.']
      ]],
      ['yanmen','980—986年 · 杨无敌雁门大捷与陈家谷殉国','980–986 · Yang Ye at Yanmen Pass & Chenjiagu',[
        ['yanmen','yangye','yangye','太平兴国五年杨业以数千骑绕出雁门关北口夹击十万辽军，大获全胜，辽军望杨字旗即退称“杨无敌”。','Leading a few thousand horsemen out of Yanmen Pass in 980, Yang Ye routed a vast Liao army and earned the name “Invincible Yang.”'],
        ['shuozhou','yangye','yangye','雍熙三年北伐失利，杨业遭监军王侁逼迫孤军出战，转战至朔州陈家谷口不见援兵，力竭被俘绝食三日殉国。','Forced into a hopeless advance in 986, he fought to the last at Chenjiagu and starved himself to death after capture.'],
        ['yanmen','yangye','yangye','杨业父子血战塞北的忠烈故事化为千古传颂的“杨家将”，永镇雁门关记忆。','His family’s frontier sacrifice inspired the enduring Yang Family Generals legend along Yanmen Pass.']
      ]],
      ['mingbian','1381—1387年 · 沐英镇云南与汤和筑五十九海防城','1381–1387 · Mu Ying in Yunnan & Tang He’s Coastal Forts',[
        ['kunming','muying','muying','洪武十四年沐英随傅友德平定云南梁王，留镇西南兴屯田、通水利、办学校，沐氏世守云南二百余年。','After pacifying Yunnan in 1381, Mu Ying stayed to build farms and schools—his descendants guarded the southwest for over two centuries.'],
        ['ningbo','tanghe','tanghe','明初开国老将汤和最早主动交出兵权善终，洪武二十年奉命巡视浙闽沿海筑五十九座卫所防倭城，奠定大明海防基石。','Voluntarily retiring early from power, veteran Tang He built fifty-nine coastal anti-pirate forts across Zhejiang and Fujian in 1387.'],
        ['ningbo','qijiguang','tanghe','一百七十余年后，戚继光正是依托汤和筑起的浙东海防城砦大破倭寇。','Nearly two centuries later, Qi Jiguang fought his anti-piracy campaigns from the very coastal forts Tang He built.']
      ]],
      ['liaodong2','1619—1639年 · 熊廷弼经略辽东与卢象升巨鹿血战','1619–1639 · Xiong Tingbi & Lu Xiangsheng',[
        ['liaoyang','xiongtingbi','xiongtingbi','萨尔浒惨败后熊廷弼临危受命经略辽东，修城守备、整饬军纪，使努尔哈赤一年余不敢轻犯辽阳。','Taking command after Sarhu’s disaster, Xiong Tingbi fortified Liaoyang so effectively that Nurhaci paused his advance for over a year.'],
        ['julu','luxiangsheng','luxiangsheng','崇祯进士卢象升组建精锐“天雄军”，1639年于河北巨鹿贾庄以五千残兵血战清军数万，矢尽刀折身中四箭三刃殉国。','Scholar-general Lu Xiangsheng led 5,000 exhausted Tianxiong troops against tens of thousands at Julu in 1639, fighting to his last breath.'],
        ['liaoyang','yuanchonghuan','xiongtingbi','从熊廷弼、孙承宗、袁崇焕到卢象升，构成了晚明最悲壮的文臣督师长城。','Xiong Tingbi, Sun Chengzong, Yuan Chonghuan and Lu Xiangsheng formed late Ming’s tragic line of scholar-commanders.']
      ]],
      ['biansai','盛唐至晚明 · 边塞诗星与千年山河防线','High Tang to Late Ming · Frontier Poets & Defenses',[
        ['tianshan','censhen','xuerengui','从薛仁贵三箭定天山，到岑参、高适、王昌龄笔下的轮台飞雪与玉门孤城，盛唐武功与边塞诗交相辉映。','From Xue Rengui’s arrows to Cen Shen and Wang Changling’s snowbound frontier verse, Tang arms and poetry shone together.'],
        ['yanmen','yangye','yangye','北宋杨业守雁门、南宋岳飞与辛弃疾望中原，把家国气节刻进了北方关隘与词章。','Song warriors like Yang Ye and Yue Fei etched frontier loyalty into both passes and immortal lyrics.'],
        ['kunming','muying','muying','配合卫星地形查看天山、雁门关、云贵高原与浙东海岸，千古防线形胜一目了然。','Paired with satellite terrain, the passes of Tianshan, Yanmen, Yunnan and Zhejiang reveal the logic of China’s defenses.']
      ]]
    ],
    qingjiang:[
      ['qinghai','1720—1749年 · 岳钟琪入藏平青海与川西','1720–1749 · Yue Zhongqi in Tibet & Qinghai',[
        ['lhasa','yuezhongqi','yuezhongqi','岳飞二十一世孙岳钟琪随军入藏驱逐准噶尔，稳定西藏局势，展现杰出高原用兵之才。','Descendant of Yue Fei, Yue Zhongqi marched into Lhasa in 1720 to expel Zunghar forces and stabilize Tibet.'],
        ['xining','yuezhongqi','yuezhongqi','雍正二年率五千精骑长驱奔袭青海，十五日平定罗卜藏丹津之乱，位至三省总督、宁远大将军。','In 1724 his 5,000-man lightning raid across Qinghai ended the revolt in fifteen days, making him Qing’s foremost Han commander.'],
        ['jinchuan','yuezhongqi','yuezhongqi','乾隆十三年六十三岁复出轻骑入大金川受降，一世威名震西南。','Recalled at sixty-two in 1748, he rode lightly into Jinchuan to accept surrender by sheer reputation.']
      ]],
      ['heishui','1758—1759年 · 兆惠黑水营与天山南北一统','1758–1759 · Zhaohui at Heishui Camp',[
        ['yarkand','zhaohui','zhaohui','乾隆二十三年兆惠率三千清军深入叶尔羌（今新疆莎车），遭数万敌骑重围于黑水营，筑垒死守三个月待援破围。','Trapped with 3,000 troops by tens of thousands at Yarkand’s Heishui Camp in 1758, Zhaohui held out for three months until relief arrived.'],
        ['ili','zhaohui','zhaohui','平定准噶尔与大小和卓之乱后，清朝设伊犁将军统辖天山南北，奠定现代新疆疆域版图。','His victories paved the way for the Ili Generalship, uniting northern and southern Xinjiang.'],
        ['beijing','zhaohui','zhaohui','乾隆帝亲赴郊劳并绘紫光阁功臣像，兆惠居前列，御笔亲题赞词。','Emperor Qianlong welcomed him outside Beijing and placed his portrait at the head of Ziguangge Hall.']
      ]],
      ['ziguang','1760—1776年 · 阿桂伊犁屯田与平定金川','1760–1776 · Agui: Ili Farms & Jinchuan',[
        ['ili','agui','agui','乾隆二十五年阿桂率军赴伊犁大规模兴办军垦屯田，彻底解决了西北边防粮饷补给难题。','In 1760 Agui launched large-scale military farming in Ili, securing sustainable logistics for China’s northwest frontier.'],
        ['jinchuan','agui','agui','乾隆三十八至四十一年亲督大军历尽险阻攻克大小金川坚碉，成乾隆朝第一常胜名将。','Through grueling mountain sieges in 1773–1776, he subdued the stone fortresses of Jinchuan.'],
        ['beijing','agui','agui','回京入值军机处二十余年、位居首席军机大臣，成为乾隆朝出将入相的“紫阁元勋”。','Serving over twenty years as Grand Councilor in Beijing, he stood supreme as “First Hero of Ziguangge.”']
      ]],
      ['heiqi','1883—1895年 · 刘永福黑旗军抗法与誓守台南','1883–1895 · Liu Yongfu’s Black Flag Army',[
        ['qinzhou','liuyongfu','liuyongfu','广西钦州人刘永福统率黑旗军在中法战争中屡破法军，1883年纸桥大捷阵斩法军主帅李威利，名震中外。','Leading the Black Flag Army from Guangxi, Liu Yongfu crushed French troops at Paper Bridge in 1883, slaying commander Rivière.'],
        ['tainan','liuyongfu','liuyongfu','1895年《马关条约》割台之际，年近六旬的刘永福驻守台南誓师抗日，粮尽援绝仍孤军血战数月。','Refusing to surrender Taiwan after the 1895 Treaty of Shimonoseki, nearly sixty-year-old Liu held Tainan for months against Japanese forces.'],
        ['qinzhou','fengzicai','liuyongfu','与同乡老将冯子材镇南关大捷遥相呼应，书写近代反侵略最壮烈的岭南双雄篇章。','Alongside fellow Guangxi veteran Feng Zicai at Zhennan Pass, he embodied late-Qing resistance.']
      ]],
      ['shijie','1877—1905年 · 黄遵宪“我手写我口”与诗界革命','1877–1905 · Huang Zunxian & the Poetic Revolution',[
        ['meizhou','huangzunxian','huangzunxian','广东梅州客家人黄遵宪少年即倡“我手写我口，古岂能拘牵”，立志打破格律旧壳写新时代风云。','Hakka poet Huang Zunxian declared “My hand writes what my mouth speaks,” pioneering modern Chinese poetics.'],
        ['changsha','huangzunxian','huangzunxian','历任驻日参赞、驻旧金山与新加坡总领事，撰《日本国志》启迪维新，1897年署湖南按察使办时务学堂与保卫局。','After diplomatic posts in Tokyo, San Francisco and Singapore, he authored Treatises on Japan and spearheaded reform in Changsha.'],
        ['meizhou','huangzunxian','huangzunxian','戊戌政变后归隐梅州人境庐，留下《人境庐诗草》，以此为青衫舆图第 50 幅交互专题圆满收官！','Retiring to Meizhou after 1898, his visionary poems crown Qingshan Atlas’s 50th interactive special map!']
      ]]
    ]
  };
})();
