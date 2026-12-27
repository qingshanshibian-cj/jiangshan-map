// Chinese Medicine, Agriculture/Craft & Painting/Calligraphy interactive map specials:
// 1) 《中华医药与农工格致图》 (?yigong=...) — five epochs of medicine, agronomy, printing & late-Ming science.
// 2) 《历代丹青与书法百工图》 (?danqing=...) — five milestones of Chinese painting, tea culture & literati art.
window.ATLAS_BAIGONG=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const wp=p=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(p);
  const sources={
    sj105:['《史记》卷一百五·扁鹊仓公列传','Shiji 105 (Bian Que)',wiki+'史記/卷105'],
    shl:['张仲景《伤寒杂病论》序','Treatise on Cold Damage',wiki+'傷寒論'],
    qjf:['孙思邈《备急千金要方·大医精诚》','Essential Formulas Worth a Thousand Gold',wiki+'備急千金要方'],
    qmys:['贾思勰《齐民要术》序','Essential Techniques for the Common People',wiki+'齊民要術'],
    mx18:['沈括《梦溪笔谈》卷十八·技艺','Dream Pool Essays 18 (Bi Sheng)',wiki+'夢溪筆談/卷18'],
    ms251:['《明史》卷二百五十一·徐光启传','History of Ming 251 (Xu Guangqi)',wiki+'明史/卷251'],
    tgkw:['宋应星《天工开物》序','Tiangong Kaiwu preface',wiki+'天工開物'],
    ldmh:['张彦远《历代名画记》卷九·吴道玄','Famous Painters of All Dynasties',wiki+'歷代名畫記/卷09'],
    chajing:['陆羽《茶经》与《六羡歌》','The Classic of Tea',wiki+'茶經'],
    qmsh:['张择端《清明上河图》','Along the River During the Qingming Festival',wp('清明上河图')],
    fcsj:['黄公望《富春山居图》','Dwelling in the Fuchun Mountains',wp('富春山居图')],
    nizan:['倪瓒《清閟阁全集》与山水','Ni Zan biography & works',wp('倪瓒')],
    thg:['唐寅《桃花庵歌》与传略','Tang Yin & Peach Blossom Studio',wiki+'桃花庵歌']
  };
  const places={
    renqiu:['河北任丘（古渤海郑人）','Renqiu, Hebei',116.10,38.71],
    linzi:['山东临淄（齐国故都）','Linzi, Shandong',118.30,36.82],
    xianyang:['陕西咸阳','Xianyang, Shaanxi',108.71,34.33],
    nanyang:['河南南阳','Nanyang, Henan',112.53,32.99],
    changsha:['湖南长沙','Changsha, Hunan',112.94,28.23],
    yaozhou:['陕西铜川耀州（药王山）','Yaozhou, Shaanxi',108.98,34.91],
    changan:['长安（今西安）','Chang’an (Xi’an)',108.94,34.26],
    shouguang:['山东寿光（北魏高阳郡）','Shouguang, Shandong',118.79,36.86],
    luoyang:['洛阳','Luoyang, Henan',112.45,34.62],
    kaifeng:['开封（北宋东京汴梁）','Kaifeng (Bianliang)',114.31,34.80],
    hangzhou:['杭州（钱塘·富春江）','Hangzhou & Fuchun River',120.00,30.08],
    shanghai:['上海（徐家汇）','Shanghai (Xujiahui)',121.44,31.19],
    beijing:['北京','Beijing',116.40,39.92],
    fenyi:['江西分宜·奉新','Fenyi & Fengxin, Jiangxi',114.69,27.81],
    tianmen:['湖北天门（唐竟陵）','Tianmen, Hubei',113.17,30.66],
    huzhou:['浙江湖州（苕溪）','Huzhou, Zhejiang',120.09,30.89],
    wuxi:['江苏无锡（太湖畔）','Wuxi, Jiangsu',120.31,31.49],
    nanjing:['南京（应天府）','Nanjing',118.80,32.05],
    suzhou:['江苏苏州（桃花坞）','Suzhou, Jiangsu',120.59,31.30]
  };

  const yigong=[
    ['yisheng','扁鹊、张仲景与药王孙思邈 · 前400—682','Sages of Chinese medicine (400 BCE–682)',[
      ['linzi','bianque','sj105','战国神医扁鹊周游列国行医，在齐国见桓侯望色知病，确立望、闻、问、切四诊合参的中医诊法根基。','Wandering healer Bian Que diagnosed illness by complexion in Qi and established China’s four-method diagnostic framework.'],
      ['nanyang','zhangzhongjing','shl','东汉末年疫疠横行，南阳人张仲景博采众方撰《伤寒杂病论》，系统确立“辨证论治”临床法则，被尊为“医圣”。','Amid late-Han epidemics, Zhang Zhongjing of Nanyang authored Treatise on Cold Damage, founding clinical syndrome differentiation.'],
      ['yaozhou','sunsimiao','qjf','唐代“药王”孙思邈居陕西耀州五台山（今药王山）潜心著述，成《备急千金要方》，开篇《大医精诚》立千古医德准则。','Tang physician Sun Simiao compiled his monumental medical encyclopedia in Yaozhou, opening with the classic oath of medical ethics.']]],
    ['qimin','北魏农学与《齐民要术》 · 533—544','Northern Wei agronomy (533–544)',[
      ['shouguang','jiasixie','qmys','北魏高阳太守贾思勰扎根齐鲁（今山东寿光一带），走访老农、亲试耕作，约533—544年撰成《齐民要术》十卷。','Serving as prefect in Shandong, Jia Sixie interviewed farmers and tested crops to write China’s earliest complete agricultural treatise.'],
      ['luoyang','jiasixie','qmys','全书九十二篇涵盖轮作保墒、果树嫁接、畜牧酿造与食品贮藏，总结了黄河中下游千年旱作农业智慧。','Its 92 chapters codified dryland tillage, crop rotation, grafting, animal husbandry and fermentation across North China.'],
      ['kaifeng','zhangzeduan','qmsh','数百年后北宋中原农商并兴，开封汴河两岸的粮船、市肆与车马在《清明上河图》中得到全景定格。','Centuries later the agricultural and commercial vitality of the Central Plains came alive in the Qingming Scroll of Kaifeng.']]],
    ['huozi','庆历胶泥活字与《梦溪笔谈》 · 1041—1088','Bi Sheng’s movable type (1041–1088)',[
      ['kaifeng','bisheng','mx18','北宋庆历年间（1041—1048），布衣发明家毕昇在雕版印刷之外另辟蹊径，用胶泥刻单字火烧坚硬，以松脂蜡板排版印刷。','Between 1041 and 1048 commoner Bi Sheng fired clay characters and set them on wax-resin iron plates—centuries before Gutenberg.'],
      ['hangzhou','shenkuo','mx18','钱塘人沈括在《梦溪笔谈》卷十八忠实记下毕昇胶泥活字的刻字、排版、拆版与常用字多备之法，使之名垂青史。','Polymath Shen Kuo preserved every technical detail of Bi Sheng’s movable type in Dream Pool Essays.'],
      ['hangzhou','bisheng','mx18','毕昇卒后其胶泥印版由沈括群从珍藏于江南，成为中国古代活字印刷术最早的实物与文献双证。','Preserved by Shen Kuo’s relatives in Jiangnan, Bi Sheng’s clay type became a cornerstone of world printing history.']]],
    ['jihe','徐光启与《几何原本》《农政全书》 · 1607—1633','Xu Guangqi & Ming science (1607–1633)',[
      ['shanghai','xuguangqi','ms251','上海徐家汇人徐光启在乡试种甘薯与新作物，晚年遗著《农政全书》六十卷集中国古代农学与荒政大成。','Born in Shanghai’s Xujiahui, Xu Guangqi tested sweet potatoes and compiled the 60-chapter Complete Treatise on Agriculture.'],
      ['beijing','xuguangqi','ms251','1607年徐光启与利玛窦在北京合译欧几里得《几何原本》前六卷，创立“点、线、面、平行、三角形”等中文数学术语。','In 1607 Xu and Matteo Ricci translated Euclid’s Elements in Beijing, coining standard Chinese geometry terms still used today.'],
      ['beijing','xuguangqi','ms251','崇祯年间徐光启主持修撰《崇祯历书》，融汇中西天文观测与三角函数，开启明末实学新风。','Directing the Chongzhen calendar reform, Xu integrated Western astronomy and trigonometry with Chinese observational traditions.']]],
    ['tiangong','宋应星与《天工开物》 · 1637','Song Yingxing’s Tiangong Kaiwu (1637)',[
      ['fenyi','songyingxing','tgkw','江西奉新人宋应星六试礼部不第，在任江西分宜教谕期间深入田间矿冶作坊调研，1637年刊行《天工开物》十八卷。','After six failed metropolitan exams, Song Yingxing surveyed farms, kilns and mines in Jiangxi to publish Tiangong Kaiwu in 1637.'],
      ['fenyi','songyingxing','tgkw','全书配百余幅精细木刻插图，详录耕织、制盐、烧瓷、冶铁、炼锌与造船工艺，被誉为“中国十七世纪的工艺百科全书”。','With over 120 woodblock illustrations, it documented ceramics, metallurgy, zinc smelting, salt-making and shipbuilding.'],
      ['beijing','songyingxing','tgkw','宋应星在序言中写下“此书于功名进取毫不相关也”，却在晚明乱世里为人类留下了最珍贵的传统科技图谱。','Declaring his book “unrelated to official advancement,” Song left an irreplaceable record of premodern Chinese technology.']]]
  ];

  const danqing=[
    ['wudaozi','盛唐画圣 · 吴带当风 · 713—755','High Tang painting master Wu Daozi (713–755)',[
      ['luoyang','wudaozi','ldmh','唐代阳翟人吴道子早年在洛阳学习书法并专攻绘画，以奔放雄强的“兰叶描”突破六朝细密线条，被尊为“画圣”。','Mastering brush dynamics in Luoyang, Wu Daozi broke free of rigid Six Dynasties lines with his sweeping “orchid-leaf” stroke.'],
      ['changan','wudaozi','ldmh','唐玄宗召吴道子入长安宫廷任内教博士，据传他在大同殿一日画就嘉陵江三百里山水，衣袂飘举世称“吴带当风”。','Summoned by Emperor Xuanzong to Chang’an, Wu famously painted 300 li of Jialing River scenery in a single day.'],
      ['changan','wudaozi','ldmh','其在长安、洛阳寺观留下三百余堵壁画，虽原作湮灭，仍深刻影响了敦煌与宋元人物画风。','Though his 300 temple murals perished, his kinetic style shaped Dunhuang and later Song–Yuan figure painting.']]],
    ['chajing','茶圣陆羽与《茶经》 · 758—780','Tea Sage Lu Yu & Classic of Tea (758–780)',[
      ['tianmen','luyu','chajing','唐代复州竟陵（今湖北天门）人陆羽自幼在龙盖寺习煎茶，后游历巴蜀、荆楚与江南考察各地茶山泉水。','Raised in a Jingling monastery in Hubei, Lu Yu traveled across Sichuan and the Yangtze basin studying tea mountains and springs.'],
      ['huzhou','luyu','chajing','安史之乱后陆羽隐居浙江湖州苕溪，结交颜真卿、皎然，写成世界第一部茶叶专著《茶经》，将饮茶升华为东方美学。','Settling in Huzhou after the An Lushan Rebellion, he wrote The Classic of Tea—the world’s first monograph on tea culture.'],
      ['huzhou','luyu','chajing','其《六羡歌》吟咏“不羡黄金罍，不羡白玉杯……千羡万羡西江水，曾向竟陵城下来”，辞朝廷征召而终老山水。','Declining court office, his Song of Six Envies praised only the river flowing past his hometown of Jingling.']]],
    ['qingming','张择端与《清明上河图》 · 1101—1125','Zhang Zeduan & Qingming Scroll (1101–1125)',[
      ['kaifeng','zhangzeduan','qmsh','山东诸城人张择端北宋徽宗朝供职翰林图画院，以五米长卷《清明上河图》全景绘出东京汴梁汴河两岸的虹桥、漕船与市井百业。','Serving in Emperor Huizong’s Painting Academy, Zhang Zeduan captured Kaifeng’s Rainbow Bridge, grain barges and bustling shops in a 5-meter scroll.'],
      ['kaifeng','zhangzeduan','qmsh','画中八百余位人物、数十艘船只与街市细节精准写实，既是宋代界画巅峰，也是研究北宋城市史的图像百科。','With over 800 figures rendered in architectural precision, the scroll is both an artistic peak and a visual encyclopedia of Song urban life.'],
      ['beijing','zhangzeduan','qmsh','历经九百年流转，《清明上河图》今珍藏于北京故宫博物院，成为中华文明最具辨识度的传世画卷之一。','Preserved today in Beijing’s Palace Museum, it remains one of China’s most iconic visual records of everyday life.']]],
    ['fuchun','元四家 · 富春山居与太湖清韵 · 1347—1374','Yuan masters: Fuchun & Lake Tai (1347–1374)',[
      ['hangzhou','huanggongwang','fcsj','“元四家”之首黄公望晚年隐居富春江畔，自1347年起历时三四年写成水墨长卷《富春山居图》，以披麻皴写尽江南烟岚。','In his late seventies along the Fuchun River, Huang Gongwang spent years painting Dwelling in the Fuchun Mountains in expressive ink wash.'],
      ['wuxi','nizan','nizan','无锡名士倪瓒以干笔折带皴与“一河两岸”简淡构图独树一帜，晚年泛舟太湖五湖，提出绘画“聊写胸中逸气耳”。','Wuxi literatus Ni Zan created sparse, dry-brush Lake Tai landscapes to express what he called “the untrammeled spirit in my breast.”'],
      ['hangzhou','huanggongwang','fcsj','《富春山居图》在明末遭火殉断为《剩山图》与《无用师卷》，分别珍藏于杭州浙江省博物馆与台北故宫，2011年终得合璧展出。','Damaged by fire in 1650 into two halves held in Hangzhou and Taipei, the scroll famously reunited in a landmark 2011 exhibition.']]],
    ['wumen','吴门风流 · 唐寅与桃花庵 · 1498—1524','Suzhou’s Tang Yin & Peach Blossom Studio (1498–1524)',[
      ['nanjing','tangyin','thg','弘治十一年（1498年）苏州才子唐寅（唐伯虎）在南京应天府乡试高中第一名解元，翌年赴京会试却因科场案遭牵连仕途断绝。','Ranking first in the 1498 Nanjing provincial exam, Suzhou prodigy Tang Yin saw his official career shattered by an 1499 examination scandal in Beijing.'],
      ['suzhou','tangyin','thg','南归后唐寅在苏州城北建桃花庵，以卖画赋诗自给，师法周臣并融宋元笔墨，与沈周、文徵明、仇英并称“吴门四家”。','Returning to Suzhou, he built Peach Blossom Studio and supported himself through painting and poetry alongside Shen Zhou and Wen Zhengming.'],
      ['suzhou','tangyin','thg','其《桃花庵歌》自称“别人笑我太疯癫，我笑他人看不穿”，以疏狂笔调写尽江南文人的独立风骨。','His Song of Peach Blossom Studio mocked worldly ambition with playful defiance, becoming a timeless anthem of Suzhou literati spirit.']]]
  ];

  return {sources,places,yigong,danqing};
})();
