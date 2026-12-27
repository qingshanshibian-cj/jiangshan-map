// PRC Science & “Two Bombs, One Satellite” interactive map specials:
// 1) 《两弹一星大漠群星图》 (?liangdan=...) — five milestones across Beijing, Qinghai 221, Lop Nur, Shanghai & Jiuquan.
// 2) 《现代农医与大国重器图》 (?zhongqi=...) — five modern breakthroughs in submarines, hybrid rice, vaccines, obstetrics & math.
window.ATLAS_LIANGDAN=(()=>{
  const wp=p=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(p);
  const sources={
    ld:['两弹一星工程史料','Two Bombs, One Satellite',wp('两弹一星')],
    p596:['596工程与首颗原子弹','Project 596 atomic test',wp('596工程')],
    ym:['于敏构型与氢弹突破','Yu Min configuration',wp('于敏构型')],
    dfh:['东方红一号人造卫星','Dong Fang Hong 1 satellite',wp('东方红一号')],
    ml:['新疆马兰基地史料','Malan nuclear test base',wp('马兰基地')],
    s09:['中国第一代核潜艇','Type 09I nuclear submarine',wp('09I型核潜艇')],
    rice:['杂交水稻与袁隆平','Hybrid rice & Yuan Longping',wp('杂交水稻')],
    polio:['脊灰糖丸与顾方舟','Oral polio vaccine sugar pills',wp('脊髓灰质炎疫苗')],
    pumc:['北京协和医院与林巧稚','PUMC & Lin Qiaozhi',wp('北京协和医院')],
    chen:['陈氏定理与哥德巴赫猜想','Chen’s theorem (1+2)',wp('陈氏定理')],
    p863:['863计划倡议史料','Project 863 high-tech plan',wp('863计划')]
  };
  const places={
    beijing:['北京（中关村·原子能所）','Beijing (Zhongguancun)',116.33,39.98],
    shanghai:['上海（嘉定·港口）','Shanghai',121.47,31.23],
    haiyan:['青海海晏（221金银滩基地）','Haiyan Base 221, Qinghai',100.90,36.96],
    malan:['新疆马兰基地','Malan Base, Xinjiang',87.22,42.16],
    luobupo:['新疆罗布泊核试验场','Lop Nur, Xinjiang',89.95,40.80],
    jiuquan:['甘肃酒泉卫星发射中心','Jiuquan Launch Center, Gansu',100.29,40.96],
    huludao:['辽宁葫芦岛造船基地','Huludao, Liaoning',120.84,40.71],
    wuhan:['湖北武汉（七一九所）','Wuhan, Hubei',114.31,30.58],
    anjiang:['湖南怀化·安江农校','Anjiang, Huaihua (Hunan)',110.15,27.32],
    sanya:['海南三亚（南繁基地）','Sanya, Hainan',109.51,18.25],
    changsha:['湖南长沙','Changsha, Hunan',112.94,28.23],
    kunming:['云南昆明（玉案山疫苗基地）','Kunming, Yunnan',102.71,25.05],
    xiamen:['福建厦门（厦门大学·鼓浪屿）','Xiamen, Fujian',118.09,24.48]
  };

  const liangdan=[
    ['guiguo','冲破阻挠与奠基北京 · 1948—1956','Homecoming & founding institutes (1948–1956)',[
      ['shanghai','qianxuesen','ld','1955年10月，钱学森冲破五年软禁乘船归国，经港穗沪抵京，起草《建立我国国防航空工业的意见书》，奠基中国导弹与航天事业。','Returning in October 1955 after five years of detention, Qian Xuesen drafted the blueprint for China’s missile and aerospace programs.'],
      ['beijing','qiansanqiang','p596','1948年归国的钱三强筹建中科院近代物理所（后原子能所），1958年建成首座实验性重水反应堆并荐举邓稼先、于敏担纲核研。','Qian Sanqiang built China’s first experimental nuclear reactor in Beijing and recruited Deng Jiaxian and Yu Min to lead weapons theory.'],
      ['beijing','guoyonghuai','ld','1956年力学大师郭永怀放弃康奈尔终身教职归国，与钱学森共建力学所，后成为唯一横跨核弹、导弹与卫星三领域的功勋科学家。','Leaving Cornell in 1956, Guo Yonghuai co-led the Institute of Mechanics and later spanned nuclear, missile, and satellite engineering.']]],
    ['ereryi','青海221基地与隐姓埋名 · 1958—1963','Qinghai Base 221 in secrecy (1958–1963)',[
      ['beijing','dengjiaxian','p596','1958年三十四岁的邓稼先领命执掌核武器理论部，率二十八名刚毕业的大学生用手摇计算尺与算盘攻克原子弹内爆状态方程。','In 1958 Deng Jiaxian led 28 young graduates in deriving atomic implosion physics by slide rule and abacus.'],
      ['haiyan','wangganchang','p863','1961年核物理泰斗王淦昌以一句“我愿以身许国”，化名“王京”扎根海拔三千多米的青海金银滩221基地，顶风雪主持爆轰试验。','Pledging himself to the nation in 1961, Wang Ganchang worked under the alias “Wang Jing” at 3,200-meter Qinghai Base 221.'],
      ['haiyan','guoyonghuai','ld','郭永怀常年奔波北京与青海221基地解决核弹结构力学难题，1968年乘机返京空难瞬间仍以身体护住绝密热核数据公文包。','Commuting between Beijing and Qinghai Base 221, Guo later shielded classified thermonuclear data with his body in a 1968 plane crash.']]],
    ['luobupo','1964罗布泊惊雷 · 第一颗原子弹','Lop Nur thunder: first atomic bomb (1964)',[
      ['malan','chengkaijia','ml','1962年起程开甲扎根新疆马兰基地二十余年，从零建立核试验诊断、铁塔方案与抗核加固体系，被誉为“中国核司令”。','From 1962 Cheng Kaijia built China’s nuclear testing science and diagnostics system at Malan Base in Xinjiang.'],
      ['luobupo','dengjiaxian','p596','1964年10月16日15时，新疆罗布泊升起新中国第一朵蘑菇云，打破超级大国核垄断，获取关键测试数据达97%以上。','At 15:00 on 16 October 1964 China’s first atomic bomb detonated at Lop Nur, ending nuclear monopoly with over 97% diagnostic success.'],
      ['beijing','qiansanqiang','p596','罗布泊捷报传回北京，钱三强与全国千余家协作单位的科研人员见证了自力更生铸就的和平核盾。','News of the Lop Nur success reached Beijing, crowning the collective effort of over a thousand collaborating institutes.']]],
    ['qingdan','上海百日会战与氢弹丰碑 · 1965—1967','Shanghai breakthrough & hydrogen bomb (1965–1967)',[
      ['shanghai','yumin','ym','1965年秋，本土理论物理学家于敏在上海嘉定展开“百日会战”，从成堆穿孔纸带中洞察热核自持燃烧机理，独创“于敏构型”。','In autumn 1965 Yu Min cracked thermonuclear self-ignition during Shanghai’s Hundred-Day Campaign, creating the Yu Min configuration.'],
      ['luobupo','chengkaijia','ym','1967年6月17日，我国第一颗氢弹在新疆罗布泊成功空爆；从原子弹到氢弹仅用两年零八个月，创下世界最快纪录。','On 17 June 1967 China tested its first hydrogen bomb at Lop Nur—just 32 months after its first atomic bomb.'],
      ['haiyan','dengjiaxian','ym','青海221基地与罗布泊的无数日夜里，邓稼先、于敏、郭永怀等科学家把个人姓名深藏大漠，换来国家数十载战略安宁。','Across Qinghai and Lop Nur, Deng, Yu, and Guo traded personal fame for decades of national security.']]],
    ['dongfanghong','东方红一号与深海核盾 · 1958—1970','Dong Fang Hong 1 & nuclear submarine (1958–1970)',[
      ['beijing','zhaojiuzhang','dfh','1958年赵九章敏锐倡议研制中国人造卫星并担任“581组”副组长，1965年主持确立东方红一号总体方案。','In 1958 Zhao Jiuzhang initiated China’s satellite program and in 1965 guided the core blueprint for Dong Fang Hong 1.'],
      ['jiuquan','qianxuesen','dfh','1970年4月24日，在钱学森统筹系统工程下，长征一号火箭自甘肃酒泉成功发射东方红一号卫星，乐曲响彻太空。','On 24 April 1970 a Long March 1 rocket launched Dong Fang Hong 1 from Jiuquan under Qian Xuesen’s systems leadership.'],
      ['huludao','huangxuhua','s09','同年12月26日，黄旭华主持研制的我国首艘核潜艇“长征一号”在辽宁葫芦岛成功下水，海天核盾由此齐备。','On 26 December 1970 China’s first nuclear submarine, designed under Huang Xuhua, launched at Huludao.']]]
  ];

  const zhongqi=[
    ['heqianting','深海铸剑 · 核潜艇三十年 · 1958—1988','Nuclear submarines: 30 years in secrecy (1958–1988)',[
      ['beijing','huangxuhua','s09','1958年黄旭华受命调入北京参与09核潜艇工程，此后隐姓埋名三十年，用算盘和磅秤确保艇体配重毫厘不差。','Recruited to Beijing in 1958, Huang Xuhua spent thirty years in secrecy balancing hull weights with abacuses and scales.'],
      ['huludao','huangxuhua','s09','1970年12月中国第一艘攻击核潜艇在辽宁葫芦岛下水，1974年正式服役，中国成为世界第五个拥有核潜艇的国家。','Launched at Huludao in December 1970 and commissioned in 1974, it made China the fifth nation with nuclear submarines.'],
      ['wuhan','huangxuhua','s09','长期扎根武汉七一九所的黄旭华，于1988年以六十二岁高龄亲自随艇完成水下三百米极限深潜试验。','Based in Wuhan, sixty-two-year-old Huang personally joined the 1988 300-meter deep-dive test.']]],
    ['shuidao','杂交水稻 · 从安江到三亚 · 1964—1973','Hybrid rice: from Hunan to Sanya (1964–1973)',[
      ['anjiang','yuanlongping','rice','1964年袁隆平在湖南怀化安江农校烈日下排查一万四千余穗稻株，发现六株天然雄性不育株，打破“水稻无杂交优势”定论。','Inspecting 14,000 rice panicles in rural Anjiang in 1964, Yuan Longping found six male-sterile plants that overturned textbook dogma.'],
      ['sanya','yuanlongping','rice','1970年其团队在海南三亚南繁基地发现关键的野生稻不育株“野败”，并慷慨分享全国协作攻关。','In 1970 his team discovered the pivotal “wild abortive” rice line in Sanya and shared it openly with researchers nationwide.'],
      ['changsha','yuanlongping','rice','1973年三系法杂交水稻育成，从湖南长沙走向全国与世界数十国，让数亿人远离饥荒。','Completed in 1973, three-line hybrid rice spread from Changsha across China and dozens of countries worldwide.']]],
    ['tangwan','一颗糖丸 · 守护亿万童年 · 1957—2000','One sugar pill against polio (1957–2000)',[
      ['beijing','gufangzhou','polio','1957年面对全国多地暴发的小儿麻痹症疫情，病毒学家顾方舟临危受命启动脊髓灰质炎活疫苗攻关。','In 1957 virologist Gu Fangzhou took on the urgent mission of developing a live polio vaccine for China.'],
      ['kunming','gufangzhou','polio','1959年起顾方舟在云南昆明玉案山自建疫苗基地，以身试药并给满月幼子服下首批疫苗，独创常温可存的“糖丸”剂型。','Building a mountain vaccine base in Kunming, Gu tested the vaccine on himself and his infant son before inventing sweet sugar pills.'],
      ['shanghai','gufangzhou','polio','自上海、北京等大城市试点推广至全国农村，亿万儿童免于终身残疾；2000年中国获世卫组织认证实现无脊灰。','Scaled from Shanghai and Beijing to rural China, the sugar pills led to WHO polio-free certification in 2000.']]],
    ['xiehe','万婴之母 · 协和仁心 · 1921—1983','Mother of Ten Thousand Babies (1921–1983)',[
      ['xiamen','linqiaozhi','pumc','1921年厦门鼓浪屿女孩林巧稚在考场镇定救护晕倒考生，以仁心医德获北京协和医学院破格录取。','Born on Gulangyu Island in Xiamen, Lin Qiaozhi won admission to PUMC after calmly aiding a fainting examinee in 1921.'],
      ['beijing','linqiaozhi','pumc','林巧稚成为北京协和医院首位中国籍妇产科主任与首届中科院唯一女学部委员，从医五十余年亲手接生五万余名婴儿。','PUMC’s first Chinese OB-GYN chair and sole female founding CAS academician, she delivered over 50,000 babies.'],
      ['beijing','linqiaozhi','pumc','她牵头在全国推行妇科常见病普查并开拓胎儿宫内呼吸与新生儿溶血研究，奠基中国现代妇产科学。','She led nationwide women’s health screenings and pioneered modern Chinese maternal and fetal medicine.']]],
    ['gedebahe','六平方米与哥德巴赫猜想 · 1953—1973','Six square meters & Chen’s theorem (1953–1973)',[
      ['xiamen','chenjingrun','chen','1953年毕业于厦门大学的陈景润在图书馆资料室潜心研读华罗庚《堆垒素数论》，写出重要改进论文引起华老赏识。','Working as a library clerk at Xiamen University, Chen Jingrun improved results in Hua Luogeng’s classic number-theory monograph.'],
      ['beijing','chenjingrun','chen','1957年获华罗庚破格调入北京中科院数学所，在六平方米简陋小屋借煤油灯演算素数筛法十余载。','Recruited to Beijing by Hua Luogeng in 1957, Chen spent over a decade calculating prime sieves in a six-square-meter room.'],
      ['beijing','chenjingrun','chen','1973年陈景润发表哥德巴赫猜想“1+2”（陈氏定理）完整证明，成为两百余年来攻克该猜想最接近终点的里程碑。','His 1973 proof of Chen’s theorem (1+2) remains the closest major milestone toward solving the Goldbach conjecture.']]]
  ];

  return {sources,places,liangdan,zhongqi};
})();
