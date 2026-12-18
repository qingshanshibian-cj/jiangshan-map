// Volume 07. Each world event is keyed by Gregorian year, independent of the Chinese map pins.
(() => {
  const wiki=title=>'https://zh.wikisource.org/wiki/'+title;
  const history=n=>wiki('清史稿/卷'+n);
  const lin='linzexu',hong='hongxiuquan',zeng='zengguofan',zuo='zuozongtang',li='lihongzhang',deng='dengshichang',zhang='zhangzhidong';
  const ili='https://www.xjyl.gov.cn/xjylz/c116238/202212/ce392d0740d44a2cb146966017abca60.shtml';
  const war='https://dsb.nanjing.gov.cn/gzdt/202004/P020200430463977316134.pdf#page=12';
  const academy='https://www.weihai.gov.cn/art/2021/1/22/art_58901_3535808.html';
  const iron='https://www.hanyang.gov.cn/mlhy/lsyg/202101/t20210120_1603668.html';
  const school='https://sdxs.bnu.edu.cn/xsyj/yjcg/242695.html';
  const steamer=wiki('左宗棠奏試造輪船先陳大概情形摺');
  const petition=wiki('奏請立停科舉推廣學校摺');
  const edict=wiki('停罷科舉詔');
  const code=wiki('奏遵旨重定學堂章程妥籌辦法摺');
  const treaty=wiki('馬關條約'),protocol=wiki('辛丑條約'),chefoo=wiki('煙臺條約');
  const v=window.ATLAS_QING={
    comparisonHeading:['史料对读','Comparing records'],
    volumeNote:['地图区分任所、事发地与条约签署地。清代纪年与公历跨年时，以各篇说明为准。','Pins distinguish posts, event sites and treaty venues. Chapters explain calendar differences.'],
    bios:[],paths:[],parallels:[],contexts:{},eras:{},comparisons:{},world:{
      1839:["法国 · 银版摄影","France · Daguerreotypes","达盖尔的摄影方法在巴黎公开。人们开始在镀银铜板上留下精细的影像。","Daguerre’s photographic process was made public in Paris. A silvered copper plate held the image.","https://www.metmuseum.org/fr/essays/daguerre-1787-1851-and-the-invention-of-photography"],
      1841:["美国 · 总统继任","United States · Succession","哈里森就职一个月后病逝，副总统约翰·泰勒继任总统。","Vice President John Tyler succeeded William Henry Harrison after Harrison died a month into his term.","https://guides.loc.gov/john-tyler"],
      1842:["北美 · 美英划界","North America · Boundary treaty","美英签订《韦伯斯特—阿什伯顿条约》，解决缅因与新不伦瑞克之间的边界争端。","The Webster–Ashburton Treaty settled the dispute over the Maine–New Brunswick border.","https://history.state.gov/milestones/1830-1860/webster-treaty"],
      1851:["英国 · 伦敦万国博览会","Britain · Great Exhibition","伦敦海德公园的水晶宫迎来各地展品，玻璃与铁搭起的展馆本身也是人们驻足观看的对象。","The Great Exhibition opened in Hyde Park. Its iron and glass Crystal Palace was an attraction in its own right.","https://www.vam.ac.uk/articles/the-great-exhibition-of-1851"],
      1853:["日本 · 浦贺来航","Japan · Perry arrives","佩里率美国舰队进入江户湾，递交美国总统的信件。次年双方才签订《神奈川条约》。","Perry’s squadron entered Edo Bay with a US presidential letter. The Convention of Kanagawa followed the next year.","https://history.state.gov/milestones/1830-1860/opening-to-japan"],
      1861:["美国 · 萨姆特堡","United States · Fort Sumter","南卡罗来纳州查尔斯顿港的萨姆特堡遭炮击，美国内战爆发。","The bombardment of Fort Sumter in Charleston Harbor marked the opening of the American Civil War.","https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=sc001"],
      1864:["瑞士 · 日内瓦公约","Switzerland · Geneva Convention","第一部《日内瓦公约》通过，规定救护战地伤兵，并保护参与救护的人员。","The first Geneva Convention provided for wounded soldiers and protected medical personnel.","https://www.icrc.org/en/who-we-are/history"],
      1865:["美国 · 宪法第十三修正案","United States · Thirteenth Amendment","修正案获批准，在全国废除奴隶制及强迫劳役，保留经定罪后作为刑罚的例外。","The amendment abolishing slavery and involuntary servitude, except as punishment for a crime, was ratified.","https://www.archives.gov/milestone-documents/13th-amendment"],
      1866:["大西洋 · 海底电缆","Atlantic · Telegraph cable","一条能持续工作的跨大西洋电报电缆连接欧美，消息可以先于邮船抵达。","A durable transatlantic telegraph link let messages cross the ocean far ahead of mail ships.","https://guides.loc.gov/this-month-in-business-history/august/first-transatlantic-telegraph-cable"],
      1867:["北美 · 加拿大联邦","North America · Canadian Confederation","安大略、魁北克、新斯科舍和新不伦瑞克四省组成加拿大联邦。","Ontario, Quebec, Nova Scotia and New Brunswick joined in Confederation.","https://www.canada.ca/en/intergovernmental-affairs/services/provinces-territories.html"],
      1872:["日本 · 新桥至横滨","Japan · Shimbashi to Yokohama","新桥与横滨之间的铁路正式通车，东京与港口之间多了一种出行选择。","The railway between Shimbashi and Yokohama formally opened, connecting Tokyo with the port.","https://www.archives.go.jp/learning/archive_collection_3/collection_5/"],
      1876:["美国 · 电话专利","United States · Telephone patent","亚历山大·格雷厄姆·贝尔获得美国电话专利。专利获准和电话普及之间还隔着很长一段时间。","Alexander Graham Bell obtained a US telephone patent, long before telephones became commonplace.","https://www.loc.gov/everyday-mysteries/categories/technology/item/who-is-credited-with-inventing-the-telephone"],
      1880:["澳大利亚 · 墨尔本国际博览会","Australia · Melbourne exhibition","墨尔本国际博览会开幕，展期延续到次年。存世的官方记录也以两个年份标注。","The Melbourne International Exhibition opened. Its official record spans 1880 and 1881.","https://collections.museumsvictoria.com.au/items/254592"],
      1887:["法国 · 埃菲尔铁塔动工","France · Eiffel Tower foundations","巴黎开始修筑埃菲尔铁塔的基础，铁塔将在两年后的世界博览会上迎接参观者。","Foundation work began in Paris. The tower would welcome visitors at the 1889 exposition.","https://www.toureiffel.paris/en/the-monument/history"],
      1890:["苏格兰 · 福斯桥通车","Scotland · Forth Bridge","跨越福斯湾的钢结构铁路桥开通。桥梁把铁路两端接起来，也让人看见钢铁工业的用途。","The steel railway bridge across the Firth of Forth opened, linking the shores by rail.","https://whc.unesco.org/en/list/1485/"],
      1894:["法国 · 巴黎奥林匹克大会","France · Olympic Congress","巴黎举行奥林匹克大会，国际奥委会成立。首届现代奥运会随后于1896年在雅典举行。","The Paris congress established the International Olympic Committee. Athens hosted the first modern Games in 1896.","https://www.olympedia.org/meetings/120"],
      1895:["德国 · X 射线","Germany · X-rays","伦琴发现 X 射线。六年后，他因这项发现获得首届诺贝尔物理学奖。","Wilhelm Röntgen discovered X-rays. Six years later the discovery earned him the first Nobel Prize in Physics.","https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2002.pdf#page=7"],
      1901:["欧洲 · 首届诺贝尔奖","Europe · First Nobel Prizes","首届诺贝尔奖颁发。物理学奖授予伦琴，回看1895年能找到那项发现的起点。","The first Nobel Prizes were awarded. The physics prize went to Röntgen for his discovery in 1895.","https://www.nobelprize.org/uploads/2018/07/Slide_manuscript_All_Prizes_NobelPrizeLessons_2017.pdf#page=2"],
      1904:["美国 · 圣路易斯世博会","United States · St Louis fair","圣路易斯举行世界博览会，又名路易斯安那购地纪念博览会。报纸留下了许多展馆和观众的记录。","St Louis hosted the Louisiana Purchase Exposition. Contemporary newspapers documented the displays and crowds.","https://guides.loc.gov/chronicling-america-worlds-fair-st-louis"],
      1905:["北欧 · 挪威独立","Northern Europe · Norway","挪威与瑞典解除联合，挪威迎来新国王哈康七世。","The union of Norway and Sweden dissolved. Haakon VII became king of independent Norway.","https://www.regjeringen.no/en/the-government/previous-governments/historiske-artikler/offices/the-establishing-of-the-norwegian-state/norways-monarch-since-1814/id449228/"],
    }
  };

  function bio(person,volume,bio,bioEn,question,note,noteEn,extraUrl){
    v.bios.push({person,lead:'《清史稿》卷'+volume,url:history(volume),bio,bioEn,question,note,noteEn,extraUrl});
  }
  bio(lin,369,'林则徐，字少穆，福建侯官人。历任江苏巡抚、湖广总督，奉命赴广东查禁鸦片。被革职后，西行途中曾奉命参与黄河堵口工程，随后抵达伊犁。再度起用后任陕甘、云贵总督。沿他的行程读下去，海防、河工与边疆在一生中相遇。',
    'Lin Zexu of Houguan oversaw opium suppression in Guangdong. On his way to exile in Ili he worked on a Yellow River breach. He later returned to provincial government in the northwest and southwest.',
    '交书与赠诗在同一个地方吗？','1841年在镇江交给魏源的是地理材料，次年从西安启程时写给家人的是两首诗。','Lin gave Wei Yuan geographical material at Zhenjiang in 1841 and wrote to his family at Xi’an in 1842.',ili);
  bio(hong,475,'洪秀全，广东花县人。早年应试，后与冯云山等传播拜上帝信仰。金田起义后，太平军从广西进入湖南、湖北，顺长江东下，以南京为都，称天京。天京事变使领导层遭到重创。1864年，洪秀全在围城中去世。',
    'Hong Xiuquan of Huaxian helped spread the God Worshipping movement. His forces moved from Guangxi to the Yangtze and made Nanjing their capital. He died there during the siege in 1864.',
    '为什么史书里的称呼差别很大？','《清史稿》沿用了清方文书中的敌对称谓。再读太平天国自己颁布的制度文本，可以看到当事人如何描述自己的政治主张。','The Qing account uses hostile official terms. Taiping regulations offer a different view of the movement’s aims.',wiki('天朝田畝制度'));
  bio(zeng,405,'曾国藩，湖南湘乡人。由翰林入仕，咸丰年间回湖南办理团练，组织湘军。争夺安庆和天京的战事使他长期往来长江流域。出任两江总督后，他延揽徐寿、华蘅芳等人试制机器，后来又支持上海的江南制造总局。',
    'Zeng Guofan organized the Xiang Army in Hunan and directed operations along the Yangtze. At Anqing he supported technical work by Xu Shou and Hua Hengfang and later backed the Jiangnan Arsenal in Shanghai.',
    '徐寿何时从安庆转到上海？','总局创办于1865年。徐寿到上海任职在1867年，参与翻译馆工作又在其后。','The arsenal was founded in 1865. Xu moved to Shanghai in 1867 and later worked in the translation bureau.','https://rd.wuxi.gov.cn/doc/2009/12/14/1693012.shtml');
  bio(zuo,412,'左宗棠，字季高，湖南湘阴人。由湖南巡抚幕府走上仕途。任闽浙总督时奏请在福建试造轮船，调往西北后，由沈葆桢接续船政。陕甘、新疆的军务与转运占去他晚年相当长的时间。1880年进驻哈密，参与筹办伊犁边务。',
    'Zuo Zongtang proposed shipbuilding in Fujian before moving to the northwest. Shen Baozhen continued the project. Zuo later oversaw campaigns and transport in Xinjiang and moved to Hami in 1880.',
    '迪化和哈密两个点各指什么？','迪化标示所部战事，哈密则有左宗棠进驻的记载。图上的连线不能复原个人日程。','Dihua marks an event involving his forces. The biography places Zuo himself at Hami.',steamer);
  bio(li,411,'李鸿章，安徽合肥人。曾入曾国藩幕府，组建淮军，后任直隶总督兼北洋大臣。在上海，他参与创设制造局、奏办轮船招商局。在烟台、马关与北京，他又先后以清政府代表身份参与条约交涉。几处港口见证了他不同的职责。',
    'Li Hongzhang organized the Huai Army and became governor-general of Zhili. He sponsored industrial and shipping enterprises in Shanghai and represented the Qing in negotiations at Chefoo, Shimonoseki and Beijing.',
    '马关条约中哪两位李姓代表签字？','中方全权代表为李鸿章、李经方。条约列名可以核对谈判代表，条款本身又能核对谈判结果。','Li Hongzhang and Li Jingfang signed for the Qing. The preamble identifies the envoys and the articles state the terms.',treaty);
  bio(deng,460,'邓世昌，字正卿，广东番禺人。少年入福州船政学堂，学习测量与驾驶。毕业后服役于多艘军舰，曾赴欧洲接舰，任致远舰管带。1894年9月17日，北洋舰队与日本舰队在黄海交战，致远沉没，邓世昌殉国。',
    'Deng Shichang studied surveying and navigation at Fuzhou. He travelled to Europe to take delivery of ships and commanded Zhiyuan. He died when the cruiser sank in the Yellow Sea on 17 September 1894.',
    '接舰和参战隔了几年？','致远等舰1887年抵达厦门。七年后发生黄海海战，两段经历之间还有日常航行和训练。','The ships arrived at Xiamen in 1887, seven years before the battle.','https://www.weihai.gov.cn/art/2019/12/25/art_58903_3536665.html');
  bio(zhang,437,'张之洞，字孝达，号香涛，直隶南皮人。早年任学政，后历任两广、湖广总督。督鄂期间，他在汉阳筹建铁厂，兴办实业与学堂。清末又与张百熙、荣庆等重订学堂章程，参与会奏停科举。沿着他的履历，能从工厂的选址读到学校的课程。',
    'Zhang Zhidong of Nanpi served in education and provincial government. He sponsored industry in Hanyang, helped revise national school regulations and joined the petition to end the imperial examinations.',
    '癸卯学制为何标在1904年？','章程颁布于公历1904年1月，当时仍在农历癸卯年内。','The January 1904 promulgation still fell in the Chinese year of Guimao.',school);

  const chapterIndex=new Map(window.ATLAS_READINGS.map(r=>[r.person+'-'+r.year,r]));
  function chapter(person,year,siteHint,context,data){
    const key=person+'-'+year;
    if(data){
      const [kind,title,en,body,bodyEn,lead,url]=data;
      const r={person,year,kind,title,en,body,bodyEn,lead,url,reference:true};
      window.ATLAS_READINGS.push(r);
      chapterIndex.set(key,r);
    }
    chapterIndex.get(key).siteHint=siteHint;
    v.contexts[key]=context;
    return key;
  }
  v.eras={
    1839:'道光十九年',1841:'道光二十一年',1842:'道光二十二年',1851:'金田起事时为道光三十年末',
    1853:'咸丰三年',1861:'咸丰十一年',1864:'同治三年',1865:'同治四年',1866:'同治五年',1867:'同治六年',1872:'同治十一年',
    1876:'光绪二年',1880:'光绪六年',1887:'光绪十三年',1890:'光绪十六年',1894:'光绪二十年',1895:'光绪二十一年',
    1901:'光绪二十七年',1904:'颁章时为光绪二十九年十二月',1905:'光绪三十一年'
  };
  function route(title,en,body,bodyEn,keys){
    v.paths.push({title,en,body,bodyEn,keys});
  }
  route('虎门到伊犁','Humen to Ili','三站读林则徐。先看海滩上的销烟，再看镇江交出的地理材料，最后读西安临别的两首诗。','Follow Lin from the coast to a meeting at Zhenjiang and a family farewell in Xi’an.',[
    chapter(lin,1839,'虎门',['销烟现场','Destruction site']),
    chapter(lin,1841,'京口',['交书地','Handover'],['史','在京口交给魏源的书','What changed hands at Jingkou?',
      '西行途中，林则徐在京口与魏源相会，把在广东主持编译的《四洲志》等材料交给他。魏源后来编成《海国图志》。把镇江标在广州与伊犁之间，能看见人往西走，书稿却从这里走上了另一条路。',
      'At Jingkou, Lin passed geographical material compiled in Guangdong to Wei Yuan. Wei drew on it for his Illustrated Treatise on the Maritime Kingdoms as Lin continued west.','伊犁州史料',ili]),
    chapter(lin,1842,'西安',['西安启程，伊犁为目的地','Departure for Ili'],['诗','赴戍登程口占示家人二首','Two poems for my family',
      '道光二十二年，林则徐从西安重新启程。第一首以一笑开门，劝家人放宽心。第二首先认自己力微神疲，才说愿为国家承担生死。读到末尾，他又转向妻子，说起断送老头皮的玩笑。两首连读，能听出临行人的语气几次变换。',
      'Resuming his journey from Xi’an, Lin begins with a reassuring smile, admits exhaustion and voices his sense of duty. The final joke to his wife brings public conviction back into the family room.','西安赴戍与作诗背景','https://m.ahjjjc.gov.cn/p/133292.html'])
  ]);
  route('长江两岸','Along the Yangtze','沿途切换洪秀全与曾国藩的视角。太平军顺江东下，湘军也沿着这条水路逐段推进。','Trace the same river through the accounts of the Taiping and the Xiang Army.',[
    chapter(hong,1851,'金田',['起事区域','Uprising'],['史','金田与天京相隔多远','From Jintian to Tianjing',
      '广西桂平金田一带，拜上帝会各地会众陆续聚集。金田起义通常系于1851年1月。地图的大事记同时提到江宁，沿江往东看还要再过两年，太平军才把那里作为都城。',
      'Worshippers gathered at Jintian in Guangxi. The uprising is conventionally dated to January 1851. The new capital at Nanjing lay two years ahead.','南京地方史资料',war]),
    chapter(hong,1853,'天京',['定都','Capital']),
    chapter(zeng,1861,'安庆',['军械所所在地','Workshop']),
    chapter(hong,1864,'天京',['围城与陷落','Siege'],['史','天王之死与天京陷落','Two moments in the siege',
      '围城后期，城中粮食日益匮乏。洪秀全去世后，幼天王即位。到七月，曾国荃所部攻入天京。把去世和破城分成两件事，就能看出政权交替的短暂间隙。此后还有太平军余部在其他地区活动。',
      'Hong died before the city fell. His son succeeded him, and Zeng Guoquan’s forces entered in July. Taiping forces continued to operate elsewhere.','《清史稿》卷四七五',history(475)])
  ]);
  route('船厂与学堂','Shipyards and schools','沿上海、福州两地，看一艘轮船需要怎样的制造、驾驶和经营人才。','Follow the people who built, navigated and financed steamships.',[
    chapter(zeng,1865,'上海',['机构所在地','Institution'],['科','从安庆的工场到上海的译馆','From workshops to translation',
      '曾国藩、李鸿章等推动江南制造总局在上海创办。安庆一站见过的徐寿，1867年到上海任职，随后参与翻译馆工作。造一台机器要弄清零件怎样配合，把这门技术教给别人，还得让读者看懂图纸上的名词。',
      'Zeng and Li helped establish the Jiangnan Arsenal. Xu Shou moved from Anqing to Shanghai in 1867 and worked on translations, giving readers words for what they saw in technical drawings.','无锡地方资料 · 徐寿','https://rd.wuxi.gov.cn/doc/2009/12/14/1693012.shtml']),
    chapter(zuo,1866,'福州',['船政筹办','Shipyard proposal']),
    chapter(deng,1867,'马尾',['入学','Enrolment'],['旅','从课堂到甲板','From school to deck',
      '左宗棠奏办船政的次年，邓世昌进入福州船政学堂学习驾驶。《清史稿》本传把测量与驾驶并列。把地图放大到闽江下游，就能看到船厂和学堂为何在同一条河边出现，造船和驾船都需要练习的场所。',
      'Deng entered the naval school a year after Zuo’s proposal. Surveying and navigation took him from the classroom to the river beside the yard.','威海市政府 · 邓世昌',academy]),
    chapter(li,1872,'上海',['奏办年','Proposal year'])
  ]);

  route('海口与边城','Ports and frontiers','光绪二年，李鸿章在烟台签约，左宗棠所部在西北推进。两个同年地点，分别牵出通商口岸和伊犁交涉。','Compare two events in 1876, then follow the northwest route to Hami.',[
    chapter(li,1876,'烟台',['条约签署地','Treaty site'],['政','在烟台找四座新口岸','Four ports in one treaty',
      '《烟台条约》在山东芝罘签订。翻到通商部分，列出的却是湖北宜昌、安徽芜湖、浙江温州和广东北海。沿地图找一遍，前两处在长江沿岸，后两处在海边。北海当时隶属广东，今天属于广西。',
      'The Chefoo Convention named Yichang and Wuhu on the Yangtze and Wenzhou and Beihai on the coast. Beihai belonged to Guangdong then and is now in Guangxi.','《烟台条约》',chefoo]),
    chapter(zuo,1876,'迪化',['所部战事','Forces under his command'],['史','谁到了迪化','Who entered Dihua?',
      '《清史稿》先记左宗棠到肃州，接着换了主语，写刘锦棠会同金顺所部攻取乌鲁木齐。地图用迪化标这场战事。把主帅与前线将领的行程分开，便能看出为什么左宗棠后来从肃州出发的记载并不矛盾。',
      'The biography places Zuo at Suzhou in Gansu and describes Liu Jintang and Jinshun’s forces taking Ürümqi. The pin marks their operation, not Zuo’s personal arrival.','《清史稿·左宗棠传》',history(412)]),
    chapter(zuo,1880,'哈密',['本人进驻','Personal posting'],['史','舆榇出关是哪一年','The journey to Hami',
      '本传把携棺自肃州动身记在光绪六年四月，五月抵哈密。此时曾纪泽正与俄方交涉。次年签订的《伊犁条约》写明交还和划界条件，随后才办理交接。进驻哈密、条约签字和伊犁交收各有日期。',
      'Zuo brought a coffin on his journey to Hami in 1880 while Zeng Jize negotiated with Russia. The treaty signed in 1881 prescribed a subsequent transfer and boundary arrangements.','《清史稿·左宗棠传》',history(412)])
  ]);
  route('甲午前后','War and diplomacy','从厦门接舰到黄海海战，再从日本马关读到北京。海战地点、签字地点和受条约影响的地区分开标示。','From Xiamen to the Yellow Sea, Shimonoseki and Beijing. Distinguish battle sites from treaty venues.',[
    chapter(deng,1887,'厦门',['舰队抵达','Fleet arrival'],['旅','致远回国后停在哪里','Where did Zhiyuan berth?',
      '邓世昌赴欧洲接舰，负责致远舰。四艘新舰返航时经过香港，十二月抵厦门。李鸿章随后提到舰只在厦门验收、过冬。航海记录中的抵港和此后北上归队，是两段不同的行程。',
      'Deng brought Zhiyuan from Europe. The four cruisers passed Hong Kong and reached Xiamen in December. Inspection and wintering there preceded their voyage north.','威海市政府 · 致远等舰来华过程','https://www.weihai.gov.cn/art/2019/12/25/art_58903_3536665.html']),
    chapter(deng,1894,'黄海',['大东沟外海域示意','Approximate battle area'],['史','黄海上的致远舰','Zhiyuan in the Yellow Sea',
      '9月17日，北洋舰队与日本舰队在鸭绿江口外黄海海域交战。邓世昌指挥的致远舰在战斗中沉没，他也在这一天殉国。图上标出大东沟外海域，无法据此还原舰只沉没前的每一次转向。传记中的临终言语，也要与航行记录分开读。',
      'Zhiyuan sank in the battle off the Yalu estuary on 17 September. Deng died that day. This regional marker cannot reconstruct the ship’s final course. Reported last words are a different kind of evidence.','《清史稿·邓世昌传》',history(460)]),
    chapter(li,1895,'马关',['日本下关，签署地','Signing venue'],['政','条约签在哪里，影响到了哪里','Where the treaty was signed',
      '4月17日，李鸿章、李经方在日本马关签约。第二款涉及辽东半岛南部、台湾及其附属岛屿、澎湖列岛，第四款规定赔偿军费库平银二亿两。辽东部分随后另约交还。地图大事记把视线引向台湾，人物行迹则落在签字地。',
      'Li Hongzhang and Li Jingfang signed at Shimonoseki on 17 April. Article II dealt with southern Liaodong, Taiwan and the Pescadores, and Article IV with an indemnity. Liaodong was later returned under a separate agreement.','《马关条约》第二、四款',treaty]),
    chapter(li,1901,'北京',['议定书签署地','Signing venue'],['政','怎样读懂赔款数字','Reading the indemnity',
      '9月7日，奕劻、李鸿章在北京代表清政府签署《辛丑条约》。第六款列出赔款本金海关银四亿五千万两，又写明年息四厘、分三十九年偿清。比较两份条约时，先分清库平银与海关银的计量标准，再分清本金和连本带息的总支出。',
      'The Boxer Protocol was signed in Beijing on 7 September. Article VI specified 450 million Haikwan taels at four percent over 39 years. Check the silver standard and separate principal from interest before comparing treaties.','《辛丑条约》第六款',protocol])
  ]);
  route('铁厂与新学','Ironworks and schools','跟张之洞在汉阳看一座工厂如何投产，再到北京看学校和考试制度的改变。','Follow Zhang Zhidong from Hanyang’s furnaces to Beijing’s education decrees.',[
    chapter(zhang,1890,'汉阳',['筹建地','Construction'],['科','龟山脚下选厂址','A site at Guishan',
      '张之洞在汉阳龟山一带筹建铁厂。《清史稿》把大冶的铁矿、萍乡的煤和铁路所需钢铁写进同一段。读地图时，把矿山、煤源和工厂分别找出来，就会发现原料运到炉前还有一段长路。传记概述了多年经营，不能据此断定各处同时投产。',
      'Zhang’s biography links the Hanyang works with Daye ore, Pingxiang coal and railways. The locations reveal transport needs. The account compresses several years of development.','汉阳区政府 · 历史沿革',iron]),
    chapter(zhang,1894,'汉阳',['出铁地','First iron'],['科','四年后，第一炉铁水','Four years to first iron',
      '汉阳地方史把第一炉铁水记在1894年。从1890年筹建到高炉出铁，相隔四年。出铁说明冶炼走到一个可见的节点，要知道钢轨是否合用、工厂能否稳定经营，还得查后续的产品检验与收支记录。',
      'Local records date the first molten iron to 1894, four years after construction began. Rail quality and commercial viability would require other records.','汉阳区政府 · 历史沿革',iron]),
    chapter(zhang,1904,'北京',['章程颁行地','Promulgation'],['政','癸卯学制里的读书路','A route through school',
      '张百熙、荣庆、张之洞等重订学堂章程，1904年1月颁行。翻到大学堂章程，高等学堂毕业者可以进入大学堂，大学堂之上又设通儒院。顺着这些入学条件读，一张由学校衔接起来的求学路线渐渐清晰。',
      'The regulations issued in January 1904 describe admission from higher schools to university and then to a postgraduate institute. The stages form a new educational path.','《奏定大学堂章程》',code]),
    chapter(zhang,1905,'北京',['诏令颁发地','Imperial edict'],['政','停科举，从哪一科开始','When were the exams to stop?',
      '袁世凯、张之洞等会奏，请求停止科举以推广学校。9月2日，清廷下诏，明确从丙午科起停止乡试、会试，各省岁科考试也停。1905年是颁诏年，丙午对应1906年。一个日期告诉我们何时决定，另一个说明哪一科不再举行。',
      'Yuan Shikai, Zhang Zhidong and others petitioned to end the examinations. The edict of 2 September 1905 cancelled provincial and metropolitan examinations beginning with the 1906 cycle.','《停罢科举诏》',edict])
  ]);

  function pair(title,en,quotes,body,bodyEn){
    v.parallels.push({title,en,quotes:quotes.map(([key,caption,quote,url])=>({key,caption,quote,url})),body,bodyEn});
  }
  pair('从钦差到戍客','Commissioner and exile',[
    ['linzexu-1839','《清史稿·林则徐传》','亲莅虎门验收。',history(369)],
    ['linzexu-1842','林则徐 · 《赴戍登程口占示家人二首》','力微任重久神疲，再竭衰庸定不支。','https://stampprint.chinapost.com.cn/ypc/report/1909/4514-1.html']],
    '列传用一个动词交代钦差的职责。诗中开口却是一个疲惫的人。点开两首全诗，看看临别的语气如何变化。',
    'The biography records official duty. The poems reveal fatigue and the voice Lin used at home.');
  pair('田亩与江防','Land and river',[
    ['hongxiuquan-1853','《天朝田亩制度》','凡分田，照人口，不论男妇。',wiki('天朝田畝制度')],
    ['zengguofan-1861','《清史稿·曾国藩传》','安庆一军为克金陵张本，不可动也。',history(405)]],
    '制度文本提出如何分田，列传回述为何要守住安庆方向的兵力。前者不能证明各地一律照办，后者所引也不必系于破城当日。',
    'The first is a proposal, not a survey of implementation. The second recalls a strategic choice before the capture.');
  pair('造船与用船','Building and operating ships',[
    ['zuozongtang-1866','左宗棠 · 试造轮船奏折','窃维东南大利，在水而不在陆。',steamer],
    ['lihongzhang-1872','《清史稿》卷一五〇所录奏议','拟请先行试办招商，为官商浃洽地步。',history(150)]],
    '同样是轮船，左宗棠从东南水域谈起，李鸿章还要回答资金从哪里来、商人如何参与。',
    'Zuo starts from geography. Li turns to the relationship between government and merchants.');
  pair('四座口岸与一座边城','Ports and a frontier post',[
    ['lihongzhang-1876','《烟台条约》','在于湖北宜昌、安徽芜湖、浙江温州、广东北海四处添开通商口岸。',chefoo],
    ['zuozongtang-1880','《清史稿·左宗棠传》','六年四月，宗棠舆榇发肃州，五月，抵哈密。',history(412)]],
    '条约里的地名规定通商范围，列传里的地名记录个人行程。两种图钉要分开看。','One list names ports affected by a treaty. The other traces a personal journey.');
  pair('两种银两','Two silver standards',[
    ['lihongzhang-1895','《马关条约》第四款','中国约将库平银贰万万两交与日本，作为赔偿军费。',treaty],
    ['lihongzhang-1901','《辛丑条约》第六款','付诸国偿款海关银四百五十兆两。',protocol]],
    '两处都写“两”，前面标示的平制却不同。辛丑条约此处的“兆”按百万读，后文另有利息和期限。','Both use taels, but the standards differ. The second principal is 450 million Haikwan taels, with interest specified separately.');
  pair('会奏与上谕','Petition and decree',[
    ['zhangzhidong-1905','《奏请立停科举推广学校折》','科举之阻碍学堂，妨害人才，臣世凯、臣之洞等亦迭经陈奏。',petition],
    ['zhangzhidong-1905','《停罢科举诏》','著即自丙午科为始，所有乡会试一律停止。',edict]],
    '从“臣”到“著即”，说话的人变了。前者陈述理由，后者给出执行范围和起点。','The petition argues for change. The edict states what will change and when.');

  function evidence(key,title,en,...layers){
    v.comparisons[key]={title,en,layers:layers.map(([label,labelEn,url,body,bodyEn])=>({label,labelEn,url,body,bodyEn}))};
  }
  evidence('linzexu-1842','诗写在伊犁吗？','Was it written in Ili?',
    ['西安启程','Departure', 'https://m.ahjjjc.gov.cn/p/133292.html','两首诗系于离开西安时。','The farewell poems date to departure from Xi’an.'],
    ['伊犁州 · 戍程','Ili chronology','https://www.xjyl.gov.cn/xjylz/c112431/202212/751ebaa462b746ca8d1755f1d00529c7.shtml','8月离开西安，12月才抵达惠远城。','Lin departed in August and reached Huiyuan in December.']);
  evidence('hongxiuquan-1853','同一座城，谁在命名？','Who named the city?',
    ['南京地方史','Nanjing history',war,'天京是太平天国的都城名称。','Tianjing was the Taiping capital name.'],
    ['《清史稿》卷四七五','Qing history 475',history(475),'清方叙述多用江宁。检索同一地点时可把两个名称分别查一次。','Qing records often use Jiangning. Search under both names.']);
  evidence('zengguofan-1865','先有总局，还是先有译馆？','When did translation begin?',
    ['江南制造总局创设','Founding','https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11735145.html','1865年在上海组建制造总局。','The arsenal was established in Shanghai in 1865.'],
    ['徐寿与翻译馆','Xu Shou','https://rd.wuxi.gov.cn/doc/2009/12/14/1693012.shtml','徐寿于1868年起参与主持译馆工作。','Xu worked at the translation bureau from 1868.']);
  evidence('zuozongtang-1880','哈密与伊犁','Hami and Ili',
    ['左宗棠本传','Zuo’s biography',history(412),'列传记录他于光绪六年抵哈密。','The biography dates his arrival at Hami to 1880.'],
    ['《伊犁条约》','Treaty of Saint Petersburg',wiki('伊犁條約'),'1881年条约第一条写交还，第七条另定界址。','Article I addresses the return of Ili, while Article VII sets out the border.']);
  evidence('dengshichang-1894','从学堂到致远','From school to Zhiyuan',
    ['威海市 · 邓世昌','Weihai biography',academy,'地方人物资料把入学系于1867年，接舰系于1887年。','The local chronology dates enrolment to 1867 and the handover to 1887.'],
    ['《清史稿》卷四六〇','Qing history 460',history(460),'列传记下所学的测量、驾驶和后来的管带职务。','The biography lists surveying, navigation and his command.']);
  evidence('zhangzhidong-1904','癸卯为何跨年？','Which calendar?',
    ['北师大校史研究','Beijing Normal University',school,'章程于1904年1月13日颁布，当时农历尚未过年。','The regulations appeared on 13 January 1904, before Lunar New Year.'],
    ['《奏定大学堂章程》','University regulations',code,'查看大学堂与通儒院的入学条件，可以辨认两个层次。','Entry requirements distinguish the university from advanced study.']);
  window.ATLAS_CONNECTIONS.push({who:[zeng,li],year:1865,kind:'合作',title:'上海江南制造总局',
    body:'李鸿章购置上海旗记铁厂，曾国藩派容闳所购机器也并入新局。此处标机构所在地。',en:'Li bought a works in Shanghai. Machinery procured through Yung Wing for Zeng was incorporated into the new arsenal.',url:'https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11735145.html'});
})();
