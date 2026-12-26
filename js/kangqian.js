// High Qing interactive map specials:
// 1) 《康乾万里经略图》 (?kangqian=...) — five phases of Kangxi–Yongzheng–Qianlong territorial consolidation.
// 2) 《盛清文坛与四库行迹图》 (?qingwen=...) — five cultural & literary landscapes across High Qing.
window.ATLAS_KANGQIAN=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const sources={
    q6:['《清史稿》卷六·圣祖本纪一','Qing history 6',wiki+'清史稿/卷6'],
    q7:['《清史稿》卷七·圣祖本纪二','Qing history 7',wiki+'清史稿/卷7'],
    q9:['《清史稿》卷九·世宗本纪','Qing history 9',wiki+'清史稿/卷9'],
    q12:['《清史稿》卷十二·高宗本纪三','Qing history 12',wiki+'清史稿/卷12'],
    q13:['《清史稿》卷十三·高宗本纪四','Qing history 13',wiki+'清史稿/卷13'],
    q260:['《清史稿》卷二百六十·施琅传','Qing history 260',wiki+'清史稿/卷260'],
    q269:['《清史稿》卷二百六十九·索额图传','Qing history 269',wiki+'清史稿/卷269'],
    q295:['《清史稿》卷二百九十五·年羹尧传','Qing history 295',wiki+'清史稿/卷295'],
    q320:['《清史稿》卷三百二十·纪昀传','Qing history 320',wiki+'清史稿/卷320'],
    q484:['《清史稿》卷四百八十四·文苑一','Qing history 484',wiki+'清史稿/卷484'],
    q485:['《清史稿》卷四百八十五·文苑二','Qing history 485',wiki+'清史稿/卷485'],
    q504:['《清史稿》卷五百四·艺术三','Qing history 504',wiki+'清史稿/卷504'],
    sl:['施琅《恭陈台湾弃留疏》','Shi Lang’s Taiwan memorial',wiki+'恭陳臺灣棄留疏'],
    nl:['《纳兰词》','Nalan’s ci lyrics',wiki+'長相思_(納蘭性德)'],
    lz:['蒲松龄《聊斋自志》','Pu Songling’s preface',wiki+'聊齋自誌']
  };
  const places={
    kunming:['昆明','Kunming',102.71,25.04],
    yuezhou:['岳州·衡阳','Yuezhou & Hengyang',113.13,29.37],
    tongshan:['铜山（今东山）','Tongshan (Dongshan)',117.43,23.70],
    penghu:['澎湖列岛','Penghu Islands',119.57,23.57],
    taiwanfu:['台湾府（今台南）','Taiwan Prefecture (Tainan)',120.20,23.00],
    albazin:['雅克萨（黑龙江北岸）','Albazin (Amur)',124.09,53.38],
    nerchinsk:['尼布楚','Nerchinsk',116.58,51.98],
    aihui:['瑷珲（黑龙江将军）','Aigun',127.50,49.98],
    ulan:['乌兰布通·昭莫多方向','Ulan Butung (Inner Mongolia)',117.36,42.56],
    xining:['西宁（青海）','Xining (Qinghai)',101.78,36.62],
    yili:['伊犁（惠远城）','Ili (Huiyuan)',80.98,43.95],
    chengde:['承德避暑山庄','Chengde Mountain Resort',117.93,40.99],
    urumqi:['乌鲁木齐（迪化）','Urumqi',87.62,43.82],
    beijing:['北京（紫禁城·文渊阁）','Beijing (Wenyuan Hall)',116.40,39.92],
    shanhaiguan:['山海关外（榆关）','Beyond Shanhai Pass',119.85,40.08],
    shenyang:['盛京（沈阳）','Mukden (Shenyang)',123.46,41.80],
    zichuan:['淄川（今淄博）','Zichuan (Zibo)',117.97,36.64],
    baoying:['宝应（江苏）','Baoying',119.32,33.23],
    qufu:['曲阜','Qufu',116.99,35.59],
    nanjing:['南京（秦淮·随园）','Nanjing (Qinhuai & Suiyuan)',118.79,32.04],
    yangzhou:['扬州','Yangzhou',119.43,32.40],
    weixian:['潍县（今潍坊）','Weixian (Weifang)',119.10,36.71],
    xishan:['北京西山','Western Hills, Beijing',116.20,39.99]
  };

  const kangqian=[
    ['sanfan','平定三藩 · 1673—1681','Revolt of the Three Feudatories (1673–1681)',[
      ['kunming','kangxi','q6','1673年底康熙帝决意撤藩，云南平西王吴三桂举兵反清，广东、福建相继响应，战火迅速波及西南与东南半壁。','After Kangxi ordered feudatory dismantling in late 1673, Wu Sangui revolted from Kunming, joined by princes in Fujian and Guangdong.'],
      ['yuezhou','kangxi','q6','1674至1678年，清军与吴军在岳州、衡阳与洞庭湖一线长期拉锯；1678年吴三桂在衡阳称帝不久病逝，战局自此逆转。','Qing and rebel armies fought along Yuezhou and Hengyang until Wu Sangui died shortly after declaring himself emperor in 1678.'],
      ['kunming','kangxi','q6','1681年十月清军攻克昆明，吴世璠自杀，历时八年的三藩之乱平定，清廷对西南行省的直接控制由此确立。','Qing troops entered Kunming in late 1681, ending the eight-year conflict and consolidating direct imperial control over the southwest.']]],
    ['penghu','澎湖海战与台湾设府 · 1683—1684','Penghu battle & Taiwan Prefecture (1683–1684)',[
      ['tongshan','shilang','q260','1683年六月，福建水师提督施琅率战船二百余艘自闽南铜山（今东山）乘西南风东渡，直趋澎湖。','In summer 1683 Admiral Shi Lang sailed east from Tongshan (Dongshan) with over two hundred warships toward Penghu.'],
      ['penghu','shilang','q260','澎湖海战重创明郑水师主力刘国轩部，台湾门户洞开；七月郑克塽率部归降，明郑政权终结。','Defeating Liu Guoxuan’s fleet at Penghu opened Taiwan; Zheng Keshuang surrendered weeks later, ending the Zheng regime.'],
      ['taiwanfu','shilang','sl','朝议一度欲弃台湾迁民，施琅上《恭陈台湾弃留疏》力陈海防要害。1684年清廷设台湾府及三县，隶属福建省。','Against proposals to abandon the island, Shi Lang’s memorial argued its strategic value; in 1684 Qing established Taiwan Prefecture under Fujian.']]],
    ['nerchinsk','雅克萨与《尼布楚条约》 · 1685—1689','Albazin & Treaty of Nerchinsk (1685–1689)',[
      ['albazin','kangxi','q7','1685与1686年清军两度围攻黑龙江北岸的俄人雅克萨城堡，迫使沙俄同意遣使谈判东北边界。','Two Qing sieges of Albazin on the northern Amur bank in 1685–1686 brought Russia to the negotiating table.'],
      ['nerchinsk','songgotu','q269','1689年领侍卫内大臣索额图等率团赴尼布楚，与沙俄全权使节戈洛文签订《尼布楚条约》，划定外兴安岭至额尔古纳河边界。','In 1689 Songgotu negotiated the Treaty of Nerchinsk with Golovin, delimiting the northeastern frontier along the Stanovoy range and Argun River.'],
      ['aihui','kangxi','q7','清廷此前已在黑龙江畔设立黑龙江将军驻防瑷珲（后移齐齐哈尔），配合条约形成长期边防体系。','Alongside the treaty, the Heilongjiang military governorship anchored permanent border garrisons along the Amur.']]],
    ['junggar','西征准噶尔与伊犁设治 · 1690—1759','Dzungar campaigns & Ili governorship (1690–1759)',[
      ['ulan','kangxi','q7','1690至1696年康熙帝三征准噶尔部噶尔丹，先后在乌兰布通与漠北昭莫多击败敌军，稳固喀尔喀蒙古。','Between 1690 and 1696 Kangxi led three northern expeditions against Galdan, securing Khalkha Mongolia after Ulan Butung and Jao Modo.'],
      ['xining','niangengyao','q295','雍正初年（1723—1724），抚远大将军年羹尧与岳钟琪自西宁出师平定青海罗卜藏丹津之乱，清廷随设西宁办事大臣。','In 1723–1724 Nian Gengyao and Yue Zhongqi pacified Qinghai from Xining, leading to permanent Qing administration there.'],
      ['yili','qianlong','q12','1755至1759年乾隆朝平定准噶尔与天山南路大小和卓之乱，1762年设总统伊犁等处将军，统一天山南北。','Qianlong’s western campaigns (1755–1759) brought Dzungaria and the Tarim Basin under the Ili Military Governor established in 1762.']]],
    ['torghut','土尔扈特东归与承德 · 1771','Return of the Torghuts & Chengde (1771)',[
      ['yili','qianlong','q13','1771年渥巴锡率土尔扈特部十余万人自伏尔加河下游历尽艰险东归，抵伊犁边境获清廷接纳赈济。','In 1771 Ubashi Khan led over 100,000 Torghuts back from the Volga to the Ili frontier, where Qing officials organized relief.'],
      ['chengde','qianlong','q13','同年秋乾隆帝在承德避暑山庄普陀宗乘之庙召见渥巴锡，立《土尔扈特全部归顺记》碑纪其事。','That autumn Qianlong received Ubashi at Chengde’s Putuo Zongcheng Temple and erected a multilingual commemorative stele.'],
      ['urumqi','qianlong','q13','东归部众随后分置于天山南北及乌鲁木齐周边牧场，清代西北多民族疆域格局由此定型。','The returning banners were resettled across pastures north and south of the Tianshan, consolidating Qing’s northwestern frontier.']]]
  ];

  const qingwen=[
    ['nalan','京师与山海关外 · 饮水词','Beijing & beyond the pass · Nalan’s lyrics',[
      ['beijing','nalanxingde','nl','康熙年间纳兰性德居北京什刹海畔，虽为相府公子、御前侍卫，却深感官场拘束，与顾贞观、严绳孙等江南词人过从甚密。','Though son of Grand Secretary Mingju and an imperial guardsman in Beijing, Nalan befriended Jiangnan poets and wrote intimate, melancholic lyrics.'],
      ['shanhaiguan','nalanxingde','nl','1682年随康熙帝东巡盛京出山海关，风雪行营中写下《长相思·山一程》，“夜深千帐灯”成为清词名句。','Accompanying Kangxi beyond Shanhai Pass in 1682, he composed his famous Changxiangsi amid snow and a thousand glowing camp lanterns.'],
      ['shenyang','nalanxingde','nl','扈从至盛京谒陵并赴梭龙一带侦察边情，塞外风霜与故园思念构成《饮水词》最动人的对照。','Imperial tours to Mukden and the northeastern frontier sharpened the contrast between steppe frost and longing for home.']]],
    ['liaozhai','淄川柳泉与江淮幕府 · 聊斋','Zichuan & Baoying · Strange Tales',[
      ['zichuan','pusongling','lz','蒲松龄一生屡试不第，久居山东淄川蒲家庄柳泉旁设馆教书，1679年作《聊斋自志》，借花妖狐魅写尽科举与官场世态。','Repeatedly failing provincial exams, Pu Songling taught at Willow Spring in Zichuan and penned his 1679 preface to Strange Tales from a Chinese Studio.'],
      ['baoying','pusongling','q485','1670至1671年曾南下江苏宝应入孙蕙幕府作宾客，短暂游历江淮，为笔记增添了大量南方见闻。','A brief 1670–1671 stint as private secretary in Baoying, Jiangsu, enriched his tales with southern anecdotes.'],
      ['zichuan','pusongling','q485','直到康熙五十年（1711年）七十二岁才补为岁贡生；身后《聊斋志异》手稿在民间抄传数十年，乾隆间始有刻本。','Named a tribute student only at seventy-one, his manuscript circulated in hand copies for decades before its first printed edition under Qianlong.']]],
    ['taohua','曲阜、南京与扬州 · 桃花扇','Qufu, Nanjing & Yangzhou · The Peach Blossom Fan',[
      ['qufu','kongshangren','q484','1684年康熙帝南巡至曲阜祭孔，孔子六十四代孙孔尚任御前讲经受赏，破格授国子监博士入仕。','Lecturing before Kangxi during the 1684 imperial tour to Qufu, Confucius’s descendant Kong Shangren won a direct court appointment.'],
      ['nanjing','kongshangren','q484','随后奉派随员赴淮扬治河并屡访南京秦淮旧院、栖霞山与明孝陵，遍访遗老收集弘光朝史事。','Posted to river works in Jiangsu, he visited Qinhuai and Ming tombs in Nanjing, gathering eyewitness memories of the Hongguang court.'],
      ['beijing','kongshangren','q484','1699年《桃花扇》在北京脱稿搬演，借侯方域、李香君悲欢写南明兴亡，轰动京师；次年孔尚任即以“疑案”罢官归乡。','Completed in Beijing in 1699, The Peach Blossom Fan electrified the capital with its drama of Southern Ming’s fall; Kong was dismissed the next year.']]],
    ['rulin','秦淮、扬州与北京西山 · 小说双峰','Nanjing, Yangzhou & Beijing · Fiction & bamboo',[
      ['nanjing','wujingzi','q485','全椒人吴敬梓散尽家财后移居南京秦淮河畔，冷眼观察八股科举与名士浮沉，于1749年前后写成讽刺长篇《儒林外史》。','Moving to Nanjing’s Qinhuai after exhausting his inheritance, Wu Jingzi completed his incisive satire The Scholars around 1749.'],
      ['weixian','zhengbanqiao','q504','同期郑板桥任山东范县、潍县知县十二载，灾年开仓赈济触怒上司去官，后卖画扬州，留下《竹石》与《潍县署中画竹》。','Meanwhile Zheng Banqiao governed Weixian for twelve years, opening granaries during famine before retiring to paint bamboo in Yangzhou.'],
      ['xishan','caoxueqin','q485','乾隆中期曹雪芹困居北京西山黄叶村一带，“批阅十载，增删五次”撰《石头记》（《红楼梦》），脂砚斋甲戌本即署1754年。','In poverty near Beijing’s Western Hills, Cao Xueqin spent a decade revising Story of the Stone (Dream of the Red Chamber); its Jiaxu manuscript bears 1754.']]],
    ['siku','随园与文渊阁 · 性灵与四库','Suiyuan & Wenyuan Hall · Poetry & Siku Quanshu',[
      ['nanjing','yuanmei','q485','1748年袁枚辞去江宁知县，购南京小仓山废园改筑“随园”，提倡诗歌“性灵说”，广收男女弟子，成为乾隆江南文坛盟主。','Resigning his Nanjing magistracy in 1748, Yuan Mei built Suiyuan Garden and championed poetic spontaneity, mentoring male and female poets alike.'],
      ['urumqi','jiyun','q320','1768年纪昀因卢见曾盐案获罪谪戍乌鲁木齐两载，将塞外见闻与民间异闻化入晚年《阅微草堂笔记》。','Exiled to Urumqi in 1768 over a salt-monopoly leak, Ji Yun later wove frontier observations into his Notes of the Thatched Abode of Close Observations.'],
      ['beijing','jiyun','q320','1773年乾隆诏开四库全书馆，纪昀任总纂官主持编纂《四库全书》与《总目提要》，入藏紫禁城文渊阁等七阁，同时伴随大规模禁毁抽改。','Appointed chief editor in 1773, Ji Yun oversaw the monumental Siku Quanshu housed in Wenyuan Hall—a project that paired vast preservation with strict censorship.']]]
  ];

  return {sources,places,kangqian,qingwen};
})();
