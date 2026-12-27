// Republican-era interactive map specials:
// 1) 《西南联大南迁与战时学脉图》 (?lianda=...) — five phases of wartime scholarship & defence (1937–1946).
// 2) 《民国科学与实业兴邦图》 (?kexue=...) — five landmarks of modern Chinese industry, bridges, geology & architecture.
window.ATLAS_MINGUO=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const wp=p=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(p);
  const sources={
    lianda:['国立西南联合大学史料','Southwest Associated Univ. record',wp('国立西南联合大学')],
    meiyiqi:['梅贻琦传略','Mei Yiqi biography',wp('梅贻琦')],
    wen:['闻一多《死水》与生平','Wen Yiduo & Dead Water',wiki+'死水_(聞一多)'],
    hua:['华罗庚《堆垒素数论》','Hua Luogeng’s number theory',wp('堆垒素数论')],
    zheda:['浙江大学西迁史料','Zhejiang Univ. westward trek',wp('浙江大学西迁')],
    lizhuang:['李庄抗战文化中心','Lizhuang wartime cultural hub',wp('李庄镇_(宜宾市)')],
    zhang:['南通博物苑与张謇','Nantong Museum & Zhang Jian',wp('南通博物苑')],
    hou:['侯氏制碱法史料','The Hou Process record',wp('侯氏制碱法')],
    mao:['钱塘江大桥工程纪略','Qiantang River Bridge record',wp('钱塘江大桥')],
    li:['李四光地质力学研究','Li Siguang’s geomechanics',wp('李四光')],
    foguang:['五台山佛光寺考察','Foguang Temple survey',wp('佛光寺')],
    lin:['林徽因《你是人间的四月天》','Lin Huiyin’s April poem',wiki+'你是人間的四月天'],
    zz:['枣宜会战与张自忠传','Battle of Zaoyang–Yichang',wp('枣宜会战')],
    zq:['十字岭战斗与左权传','Battle of Shiziling',wp('十字岭战斗')],
    dai:['同古保卫战与戴安澜传','Battle of Toungoo',wp('同古保卫战')]
  };
  const places={
    beiping:['北平（清华园·北大红楼）','Beiping (Tsinghua & PKU)',116.36,39.96],
    tianjin:['天津（南开·塘沽）','Tianjin (Nankai & Tanggu)',117.35,39.06],
    changsha:['长沙（临时大学）','Changsha (Temporary Univ.)',112.94,28.23],
    kunming:['昆明（西南联大）','Kunming (Southwest Associated Univ.)',102.70,25.06],
    mengzi:['云南蒙自（联大文法分校）','Mengzi, Yunnan (SWU Arts & Law)',103.37,23.37],
    lizhuang:['四川宜宾·李庄','Lizhuang, Yibin (Sichuan)',104.80,28.81],
    meitan:['贵州遵义·湄潭','Zunyi & Meitan (Guizhou)',107.47,27.77],
    nantong:['江苏南通','Nantong, Jiangsu',120.89,31.98],
    wutongqiao:['四川乐山·五通桥','Wutongqiao, Sichuan',103.82,29.40],
    hangzhou:['杭州（钱塘江大桥）','Hangzhou (Qiantang Bridge)',120.13,30.19],
    lushan:['江西庐山','Mount Lu, Jiangxi',115.99,29.56],
    foguang:['山西五台山·佛光寺','Foguang Temple, Wutai',113.39,38.87],
    yicheng:['湖北宜城·南瓜店','Yicheng, Hubei',112.26,31.72],
    zuoquan:['山西左权·十字岭','Zuoquan, Shanxi',113.38,37.08],
    wanding:['云南畹町（远征军出征口岸）','Wanding, Yunnan (Burma Road)',98.07,24.08]
  };

  const lianda=[
    ['beiping','卢沟桥烽火与三校南迁 · 1937','Outbreak of war & evacuation (1937)',[
      ['beiping','meiyiqi','meiyiqi','1937年七七事变爆发，北平、天津相继沦陷。清华校长梅贻琦与北大、南开同仁毅然南下，筹组国立长沙临时大学以存续中国高等教育血脉。','When full-scale war erupted in July 1937, Mei Yiqi joined Peking and Nankai leaders to evacuate south and preserve China’s universities.'],
      ['tianjin','meiyiqi','lianda','天津南开大学遭日军炮火与轰炸摧毁，清华、北大、南开三校师生冲破封锁，经海陆分途南迁湖南长沙。','After Japanese shelling destroyed Nankai University in Tianjin, faculty and students from all three universities made their way south to Changsha.'],
      ['hangzhou','zhukezhen','zheda','同年11月，浙江大学校长竺可桢亦率师生携图书仪器撤离杭州，开启跨越六省的“文军长征”。','In November 1937 Zhejiang University president Zhu Kezhen likewise led faculty and equipment west from Hangzhou.']]],
    ['changsha','长沙临大与湘黔滇徒步 · 1937—1938','Changsha & the 1,600-km walk (1937–1938)',[
      ['changsha','meiyiqi','lianda','1937年11月国立长沙临时大学在岳麓山下开课；南京失守后长沙屡遭空袭，三校遂决定继续西迁云南昆明。','Opening in Changsha in November 1937, the temporary university soon faced air raids and resolved to move deeper inland to Kunming.'],
      ['changsha','wenyiduo','wen','1938年2月，闻一多等十余位教授随二百余名学生组成“湘黔滇旅行团”，从长沙出发，历时六十八天步行三千余里抵昆明。','In February 1938 Wen Yiduo joined over 200 students on a 68-day, 1,600-km foot march across Hunan, Guizhou and Yunnan.'],
      ['meitan','zhukezhen','zheda','浙江大学则辗转江西泰和、广西宜山，于1940年定址贵州遵义、湄潭，在西南群山中与昆明联大遥相呼应。','Zhejiang University trekked through Jiangxi and Guangxi before settling in Zunyi and Meitan in 1940.']]],
    ['kunming','刚毅坚卓 · 昆明八年薪火 · 1938—1945','Eight years in Kunming (1938–1945)',[
      ['kunming','meiyiqi','lianda','1938年5月国立西南联合大学在昆明开课。梅贻琦以常委主席身份主持校务八年，以“刚毅坚卓”为校训，在铁皮土坯校舍中培养出一代科学大师。','Opening in Kunming in May 1938, Mei Yiqi guided the merged university for eight years in humble mud-walled halls.'],
      ['mengzi','wenyiduo','wen','1938年春联大文法学院暂设云南蒙自，闻一多在此闭门研读《诗经》《楚辞》，随后返昆明执教，战后发表《最后一次讲演》并遇刺殉难。','In spring 1938 the College of Arts and Law opened in Mengzi, where Wen Yiduo studied classical poetry before returning to Kunming.'],
      ['kunming','hualuogeng','hua','华罗庚放弃海外优渥条件回国赴滇，在昆明北郊农舍牛棚楼上的煤油灯下完成世界数论名著《堆垒素数论》。','Returning from abroad to wartime Kunming, Hua Luogeng completed his classic Additive Theory of Prime Numbers by oil lamp above a cowshed.']]],
    ['lizhuang','四川李庄与战时古建抢救 · 1940—1945','Lizhuang wartime cultural hub (1940–1945)',[
      ['lizhuang','liangsicheng','lizhuang','1940年长江边的小镇四川宜宾李庄电邀“同大迁川，李庄欢迎，一切需要，地方供给”，接纳了同济大学、中研院史语所与中国营造学社。','The small Yangtze river town of Lizhuang warmly hosted Tongji University, Academia Sinica institutes, and the Architectural Research Society.'],
      ['lizhuang','linhuiyin','lin','在李庄清贫的农舍与病榻之间，梁思成与林徽因克服物资匮乏与肺病折磨，坚持整理测绘图纸并完成《中国建筑史》。','Despite poverty and severe illness in Lizhuang, Liang Sicheng and Lin Huiyin completed China’s first modern history of architecture.'],
      ['wutongqiao','houdebang','hou','距李庄不远的乐山五通桥，侯德榜率迁川永利化工团队反复试验，1943年创立享誉世界的“侯氏制碱法”。','Nearby in Wutongqiao, Hou Debang perfected the combined alkali-ammonia Hou Process in 1943.']]],
    ['fuyuan','血肉防线与胜利复员 · 1940—1946','Frontline sacrifice & postwar return (1940–1946)',[
      ['yicheng','zhangzizhong','zz','大后方弦歌不绝的背后，是正面与敌后战场的浴血支撑：1940年5月张自忠亲率精锐渡襄河，殉国于湖北宜城南瓜店。','Behind wartime campuses stood immense sacrifice: in May 1940 General Zhang Zizhong crossed the Xiang River and died fighting at Yicheng.'],
      ['zuoquan','zuoquan','zq','1942年5月八路军副参谋长左权在太行山十字岭断后突围牺牲；同月远征军第200师师长戴安澜在缅北归途伤重殉国。','In May 1942 Deputy Chief of Staff Zuo Quan fell in the Taihang Mountains, the same month 200th Division commander Dai Anlan died returning from Burma.'],
      ['beiping','meiyiqi','meiyiqi','1946年5月西南联大在昆明立碑告别，北大、清华、南开三校复员北平、天津，把八年战时学脉播撒向现代中国。','In May 1946 Southwest Associated University dedicated its Kunming monument before its three constituent universities returned north.']]]
  ];

  const kexue=[
    ['nantong','南通实业与博物苑 · 1895—1905','Nantong industry & museum (1895–1905)',[
      ['nantong','zhangjian','zhang','1895年状元张謇弃官回乡筹办大生纱厂，以“父教育、母实业”理念将南通建设为二十世纪初的近代模范城。','Leaving officialdom in 1895, Zhang Jian built Dasheng Cotton Mill and reshaped Nantong as a modern industrial-educational city.'],
      ['nantong','zhangjian','zhang','1905年张謇创办南通博物苑，成为中国人自主建设的第一座公共博物馆，配套建设师范、农校与气象观测站。','In 1905 Zhang founded Nantong Museum—China’s first public museum established by Chinese initiative.'],
      ['wanding','daianlan','dai','从清末实业自强到抗战滇缅动脉，近代中国的工业与交通建设一步步与民族存亡紧密相连。','From late-Qing mills to wartime roads through Wanding, modern Chinese industry and infrastructure became lifelines of survival.']]],
    ['tanggu','塘沽纯碱与五通桥化工 · 1926—1943','Modern chemical engineering (1926–1943)',[
      ['tianjin','houdebang','hou','1926年侯德榜在天津塘沽永利碱厂成功产出“红三角”纯碱，打破欧美化工托拉斯垄断并获费城世博会金奖。','In 1926 Hou Debang’s Yongli plant in Tanggu produced award-winning Red Triangle soda ash, breaking Western monopolies.'],
      ['wutongqiao','houdebang','hou','抗战厂区沦陷后，侯德榜率工程团队西迁四川乐山五通桥，1943年首创联合制碱工艺（侯氏制碱法），食盐利用率超96%。','Evacuated to wartime Sichuan, Hou invented his combined alkali-ammonia process in 1943, lifting salt utilization above 96%.'],
      ['beiping','hualuogeng','hua','与此同时，华罗庚等一代数学与基础科学家也在清华与联大为现代工程夯实理论根基。','Meanwhile mathematicians such as Hua Luogeng laid theoretical foundations at Tsinghua and Southwest Associated University.']]],
    ['qiantang','钱塘江大桥与庐山冰川 · 1934—1937','Qiantang Bridge & Mount Lu geology (1934–1937)',[
      ['lushan','lisiguang','li','1934年地质学家李四光在江西庐山系统确认中国东部第四纪冰川遗迹，并逐步创立地质力学理论体系。','In 1934 geologist Li Siguang documented Quaternary glacial traces on Mount Lu while pioneering geomechanics.'],
      ['hangzhou','maoyisheng','mao','1937年9月茅以升克服钱塘涌潮与深层流沙，主持建成中国第一座现代化双层铁路公路大桥——钱塘江大桥。','In September 1937 Mao Yisheng completed the Qiantang River Bridge, China’s first modern double-deck rail-road bridge.'],
      ['hangzhou','maoyisheng','mao','仅通车八十九天后，为阻日军南下，茅以升在1937年12月23日含泪引爆大桥；抗战胜利后亲自主持修复通车。','Blown up on 23 December 1937 to halt advancing Japanese troops, the bridge was rebuilt under Mao’s supervision after victory.']]],
    ['foguang','五台山佛光寺与营造学社 · 1931—1944','Foguang Temple & architectural history (1931–1944)',[
      ['beiping','liangsicheng','foguang','1931年起梁思成与林徽因加入中国营造学社，以现代测绘与摄影技术系统抢救记录中国古代木构建筑。','From 1931 Liang Sicheng and Lin Huiyin systematically surveyed historic timber structures across China with modern architectural drawings.'],
      ['foguang','liangsicheng','foguang','1937年7月初，二人在山西五台山佛光寺大殿梁架下发现唐大中十一年（857年）题记，实证中国境内现存唐代木构大殿。','In July 1937 they identified the 857 CE Tang-dynasty Main Hall at Foguang Temple, overturning claims that no Tang timber halls survived in China.'],
      ['lizhuang','linhuiyin','lin','战火中营造学社南迁四川宜宾李庄，梁思成与林徽因在病榻与油灯间写就《中国建筑史》与英文《图像中国建筑史》。','Relocating to Lizhuang in wartime Sichuan, Liang and Lin authored China’s foundational architectural histories.']]],
    ['meitan','浙大西迁与“东方剑桥” · 1937—1946','Zhejiang Univ. & wartime science (1937–1946)',[
      ['hangzhou','zhukezhen','zheda','1937年11月竺可桢率浙江大学西迁，历经浙江建德、江西泰和、广西宜山，行程五千里保全图书仪器与教学体系。','Starting from Hangzhou in November 1937, Zhu Kezhen guided Zhejiang University 2,600 km inland across six provinces.'],
      ['meitan','zhukezhen','zheda','1940至1946年浙大在贵州遵义、湄潭坚持科研与“求是”学风，1944年英国科学史家李约瑟考察后赞誉为“东方剑桥”。','In Zunyi and Meitan (1940–1946), Zhejiang University maintained world-class research praised by Joseph Needham as the “Cambridge of the East”.'],
      ['kunming','hualuogeng','hua','湄潭浙大、昆明西南联大与李庄营造学社遥相呼应，在抗战最艰苦的岁月里守住了中国现代科学的火种。','Together, Meitan, Kunming and Lizhuang kept the torch of modern Chinese science burning through the darkest years of war.']]]
  ];

  return {sources,places,lianda,kexue};
})();
