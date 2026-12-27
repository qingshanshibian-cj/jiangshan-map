// Confucianism, Daoism & Chinese Buddhism interactive map specials:
// 1) 《儒家道统与书院讲学图》 (?rujia=...) — five epochs from Qufu & Jixia to White Deer Grotto, Goose Lake & Ming-Qing thought.
// 2) 《道家名山与禅宗祖庭图》 (?daoshi=...) — five spiritual & critical landmarks from Hangu Pass to Tiantai, Caoxi & Lunheng.
window.ATLAS_SIJIA=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const wp=p=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(p);
  const sources={
    sj47:['《史记》卷四十七·孔子世家','Shiji 47 (Confucius)',wiki+'史記/卷047'],
    sj63:['《史记》卷六十三·老子韩非列传','Shiji 63 (Laozi)',wiki+'史記/卷063'],
    sj74:['《史记》卷七十四·孟子荀卿列传','Shiji 74 (Xunzi)',wiki+'史記/卷074'],
    hs56:['《汉书》卷五十六·董仲舒传','Book of Han 56 (Dong Zhongshu)',wiki+'漢書/卷056'],
    hhs49:['《后汉书》卷四十九·王充传','Book of Later Han 49 (Wang Chong)',wiki+'後漢書/卷49'],
    xgsz:['道宣《续高僧传》·智顗传','Continued Biographies of Eminent Monks',wp('智顗')],
    tj:['《六祖坛经》','Platform Sutra of the Sixth Patriarch',wiki+'六祖壇經'],
    ss427:['《宋史》卷四百二十七·道学一','History of Song 427 (Zhou & Zhang)',wiki+'宋史/卷427'],
    ss429:['《宋史》卷四百二十九·朱熹传','History of Song 429 (Zhu Xi)',wiki+'宋史/卷429'],
    ss434:['《宋史》卷四百三十四·陆九渊传','History of Song 434 (Lu Jiuyuan)',wiki+'宋史/卷434'],
    ms195:['《明史》卷一百九十五·王守仁传','History of Ming 195 (Wang Yangming)',wiki+'明史/卷195'],
    lz:['李贽《焚书》与传略','Li Zhi’s A Book to Burn',wp('李贽')],
    qsg481:['《清史稿》卷四百八十一·戴震传','Qing History 481 (Dai Zhen)',wiki+'清史稿/卷481'],
    bpz:['葛洪《抱朴子》与罗浮山','Ge Hong & Mount Luofu',wiki+'抱朴子']
  };
  const places={
    qufu:['山东曲阜（杏坛·孔庙）','Qufu, Shandong',116.99,35.60],
    luoyang:['洛阳（东周王城）','Luoyang, Henan',112.45,34.62],
    linzi:['山东临淄（稷下学宫）','Linzi (Jixia Academy)',118.30,36.82],
    lanling:['山东兰陵','Lanling, Shandong',118.07,34.86],
    changan:['长安（汉太学·草堂寺）','Chang’an (Xi’an)',108.94,34.26],
    meixian:['陕西眉县（横渠书院）','Meixian, Shaanxi',107.75,34.27],
    lushan:['江西庐山（白鹿洞·东林寺）','Mount Lu (White Deer Grotto)',116.03,29.52],
    ehu:['江西铅山·鹅湖书院','Goose Lake Academy, Jiangxi',117.83,28.25],
    wuyi:['福建武夷山（考亭·精舍）','Mount Wuyi, Fujian',117.95,27.64],
    guiyang:['贵州龙场（阳明悟道处）','Longchang, Guizhou',106.59,26.84],
    macheng:['湖北麻城（芝佛院）','Macheng, Hubei',115.01,31.17],
    beijing:['北京','Beijing',116.40,39.92],
    luyi:['河南鹿邑（古楚苦县）','Luyi, Henan',115.49,33.86],
    hangu:['河南灵宝·函谷关','Hangu Pass, Henan',110.92,34.64],
    shangqiu:['河南商丘（古宋漆园）','Shangqiu, Henan',115.65,34.41],
    luofu:['广东博罗·罗浮山','Mount Luofu, Guangdong',114.05,23.27],
    nanjing:['南京（建康瓦官寺）','Nanjing',118.80,32.05],
    tiantai:['浙江天台山·国清寺','Mount Tiantai, Zhejiang',121.04,29.18],
    huangmei:['湖北黄梅·东山寺','Huangmei, Hubei',115.94,30.08],
    guangzhou:['广州·光孝寺','Guangzhou (Guangxiao Temple)',113.25,23.13],
    shaoguan:['广东韶关·曹溪南华寺','Nanhua Temple, Shaoguan',113.64,24.66],
    shangyu:['浙江上虞（东汉会稽）','Shangyu, Zhejiang',120.87,30.03],
    quanzhou:['福建泉州','Quanzhou, Fujian',118.67,24.87]
  };

  const rujia=[
    ['qufu','洙泗杏坛与问礼东周 · 前518—前479','Confucius at Qufu & Luoyang (518–479 BCE)',[
      ['qufu','kongzi','sj47','孔子在鲁国曲阜开创私学，打破“学在官府”垄断，以“有教无类”收徒三千、贤人七十二，杏坛弦歌垂范两千五百年。','In Qufu, Confucius broke aristocratic monopolies on education with his principle of teaching without class distinction.'],
      ['luoyang','kongzi','sj47','孔子曾自鲁适东周洛阳向守藏室史老子问礼，儒道两家思想源头在此留下深远对话。','Traveling to the Zhou capital Luoyang to consult archivist Laozi on ritual, Confucius bridged China’s two foundational schools.'],
      ['qufu','kongzi','sj47','周游卫、陈、蔡、楚诸国十四年后，晚年孔子归鲁删《诗》《书》、订《礼》《乐》、赞《周易》、修《春秋》。','Returning to Qufu after fourteen years on the road, he edited the Six Classics that shaped East Asian civilization.']]],
    ['jixia','稷下学宫与天人三策 · 前265—前134','Jixia Academy & Han Confucianism (265–134 BCE)',[
      ['linzi','xunzi','sj74','战国末年荀子三为齐国临淄稷下学宫祭酒，提出“明于天人之分”“制天命而用之”，融合诸子百家长处。','Three times head of Qi’s Jixia Academy in Linzi, Xunzi argued that humanity must harness nature rather than passively fear Heaven.'],
      ['lanling','xunzi','sj74','晚年荀子任楚兰陵令，在山东兰陵著书授徒，门下走出韩非、李斯，著《劝学》传诵千古。','Serving in Lanling, Xunzi authored Exhortation to Learning and mentored both Legalist Han Fei and Qin chancellor Li Si.'],
      ['changan','dongzhongshu','hs56','汉武帝元光元年（前134年），董仲舒在长安对《天人三策》，倡“罢黜百家，表章六经”与设立太学，奠定汉代经学格局。','In 134 BCE Dong Zhongshu urged Emperor Wu in Chang’an to establish the Imperial Academy and elevate the Confucian classics.']]],
    ['bailudong','北宋理学与白鹿洞书院 · 1060—1179','Song Neo-Confucianism & White Deer Grotto (1060–1179)',[
      ['lushan','zhoudunyi','ss427','北宋理学开山周敦颐晚年结庐庐山莲花峰下，著《太极图说》《爱莲说》，授业程颢、程颐。','Pioneering Neo-Confucianism near Mount Lu, Zhou Dunyi authored On Loving the Lotus and mentored the Cheng brothers.'],
      ['meixian','zhangzai','ss427','陕西眉县横渠镇的张载创立关学，写下“为天地立心，为生民立命，为往圣继绝学，为万世开太平”的横渠四句。','In Meixian, Shaanxi, Zhang Zai founded the Guanzhong school and penned the famous Four Sentences of Confucian purpose.'],
      ['lushan','zhuxi','ss429','淳熙六年（1179年）朱熹任南康军知军，重修庐山白鹿洞书院并手订《白鹿洞书院揭示》，成为后世数百年书院学规典范。','In 1179 Zhu Xi restored White Deer Grotto Academy at Mount Lu and drafted the charter emulated by academies across East Asia.']]],
    ['ehu','1175鹅湖之会 · 朱陆理学与心学之辩','The 1175 Goose Lake Debate (1175)',[
      ['ehu','zhuxi','ss429','1175年吕祖谦邀朱熹与陆九渊兄弟聚会江西铅山鹅湖寺，朱熹主张“格物致知、道问学”，循序渐进穷理。','At Goose Lake Temple in 1175, Zhu Xi defended gradual empirical inquiry and textual study (“following the path of inquiry”).'],
      ['ehu','lujiuyuan','ss434','陆九渊则倡“发明本心、尊德性”，赋诗“易简工夫终久大，支离事业竟浮沉”，与朱熹激辩数日开创心学一脉。','Lu Jiuyuan countered with direct moral intuition (“honoring the virtuous nature”), launching the Mind School tradition.'],
      ['wuyi','zhuxi','ss429','此后朱熹在福建武夷山建武夷精舍与考亭书院，终成《四书章句集注》，影响东亚科举与文化七百年。','At Mount Wuyi and Kaoting in Fujian, Zhu Xi completed his Four Books commentaries that shaped East Asian education for seven centuries.']]],
    ['xinxue','阳明心学与明清启蒙批判 · 1508—1777','Mind School & Ming–Qing critique (1508–1777)',[
      ['guiyang','wangyangming','ms195','1508年王阳明贬谪贵州龙场驿，在石洞中“龙场悟道”，提出“心即理”“知行合一”与“致良知”。','Exiled to Longchang in Guizhou in 1508, Wang Yangming experienced his breakthrough on the unity of knowledge and action.'],
      ['macheng','lizhi','lz','晚明思想家李贽隐居湖北麻城芝佛院，作《焚书》《藏书》提出“童心说”，反对以孔子之是非为是非，主张男女平等。','In Macheng, Hubei, iconoclast Li Zhi wrote A Book to Burn, championing authentic “childlike mind” against rigid orthodoxy.'],
      ['beijing','daizhen','qsg481','乾隆年间戴震入京纂修《四库全书》，撰《孟子字义疏证》痛批程朱末流“以理杀人”，成为清代哲学最高峰。','Working on the Siku Quanshu in Beijing, Dai Zhen authored his philological critique condemning the abuse of “principle” to oppress human feeling.']]]
  ];

  const daoshi=[
    ['hangu','函谷紫气与逍遥漆园 · 前518—前300','Laozi at Hangu Pass & Zhuangzi (518–300 BCE)',[
      ['luyi','laozi','sj63','《史记》载老子姓李名耳，为春秋楚国苦县（今河南鹿邑）人，久任周室守藏室史，洞悉历史兴衰。','Born in Ku County (Luyi, Henan), Laozi served as Zhou royal archivist, observing the rise and fall of states.'],
      ['hangu','laozi','sj63','见周室衰微，老子西出河南灵宝函谷关，应关令尹喜之请著《道德经》五千言，立“道法自然”与“无为而治”哲思。','Heading west through Hangu Pass, Laozi left the 5,000-character Daodejing at the request of gatekeeper Yin Xi.'],
      ['shangqiu','zhuangzi','sj63','战国宋人庄子曾为蒙漆园吏，在今河南商丘一带写就《逍遥游》《齐物论》，将道家精神升华为自由审美境界。','In ancient Song (Shangqiu, Henan), Zhuangzi transformed Daoism into poetic freedom through Free and Easy Wandering.']]],
    ['xiyu','罗浮丹道与西域译经 · 320—413','Mount Luofu & Chang’an translation (320–413)',[
      ['luofu','gehong','bpz','东晋道教学者葛洪隐居广东博罗罗浮山炼丹采药，著《抱朴子》与《肘后备急方》，奠基道教金丹与古代医药学。','Retreating to Mount Luofu in Guangdong, Ge Hong authored Baopuzi and emergency medical formulas that later inspired artemisinin research.'],
      ['lushan','huiyuan','bpz','东晋高僧慧远于江西庐山建东林寺，三十余年影不出山，结白莲社译经弘法，开中国净土宗先河。','At Donglin Temple on Mount Lu, Master Huiyuan fostered Chinese Pure Land Buddhism without leaving the mountain for thirty years.'],
      ['changan','kumarajiva','xgsz','401年西域高僧鸠摩罗什入长安草堂寺，主持国家译场译出《金刚经》《妙法莲华经》等三百余卷，文辞清雅绝伦。','Arriving in Chang’an in 401, Kumārajīva led the translation of the Diamond and Lotus Sutras into luminous classical Chinese.']]],
    ['tiantai','隋代天台宗与国清寺 · 575—597','Master Zhiyi & Tiantai Buddhism (575–597)',[
      ['nanjing','zhiyi','xgsz','陈代智顗在建康瓦官寺讲授《法华经》八年，名动江南，融会南北禅观与义理。','Lecturing on the Lotus Sutra at Waguan Temple in Nanjing for eight years, Zhiyi united northern meditation with southern scholarship.'],
      ['tiantai','zhiyi','xgsz','575年智顗入浙江天台山结庐修禅，创立“五时八教”判教体系与止观双修法门，形成中国首个本土佛教宗派——天台宗。','Retiring to Mount Tiantai in 575, Zhiyi founded Tiantai Buddhism—China’s first indigenous Buddhist school.'],
      ['tiantai','zhiyi','xgsz','隋晋王杨广尊其为“智者大师”，其逝后依遗愿在天台山建成国清寺，后东传日本成为天台宗祖庭。','Honored as Master Zhizhe by Prince Yang Guang, his Guoqing Temple became the ancestral seat of both Chinese and Japanese Tiantai.']]],
    ['caoxi','六祖慧能与曹溪禅风 · 661—713','Sixth Patriarch Huineng & Chan (661–713)',[
      ['huangmei','huineng','tj','岭南新州樵夫慧能北上湖北黄梅东山寺舂米八月，吟“菩提本无树，明镜亦非台”得五祖弘忍深夜传付衣钵。','A woodcutter from Lingnan, Huineng pounded rice at Huangmei before his verse on emptiness won the Fifth Patriarch’s robe and bowl.'],
      ['guangzhou','huineng','tj','南归潜隐十余年后，慧能在广州光孝寺以“不是风动，不是幡动，仁者心动”惊动四座，正式落发开山弘法。','Emerging at Guangzhou’s Guangxiao Temple with his famous “wind, banner, and mind” insight, he began open teaching.'],
      ['shaoguan','huineng','tj','此后慧能驻锡广东韶关曹溪宝林寺（今南华寺）三十七载，倡“直指人心，见性成佛”，弟子辑成《六祖坛经》。','Teaching for 37 years at Nanhua Temple in Shaoguan, Huineng reshaped Chinese Buddhism through the Platform Sutra.']]],
    ['lunheng','疾虚妄与思想独立 · 27—1602','Critical rationalism: Wang Chong & Li Zhi (27–1602)',[
      ['shangyu','wangchong','hhs49','东汉会稽上虞人王充早年家贫游洛阳市肆阅书，归乡闭门三十载著《论衡》八十五篇，以“疾虚妄”痛斥谶纬迷信。','Too poor to buy books, Eastern Han scholar Wang Chong read in Luoyang bookstalls before writing Lunheng in Shangyu to debunk superstition.'],
      ['quanzhou','lizhi','lz','明代福建泉州人李贽辞姚安知府后落发游方，在麻城与南北各地著书讲学，猛烈抨击假道学与科举桎梏。','Resigning his magistracy, Quanzhou-born Li Zhi shaved his head and challenged Ming Neo-Confucian hypocrisy in fearless essays.'],
      ['beijing','lizhi','lz','万历三十年（1602年）七十六岁的李贽被捕下北京镇抚司狱，以剃刀自刎明志，其思想深远启发晚明公安派与近代启蒙。','Arrested in Beijing in 1602 at seventy-five, Li Zhi took his own life in prison, leaving a legacy of fearless intellectual independence.']]]
  ];

  return {sources,places,rujia,daoshi};
})();
