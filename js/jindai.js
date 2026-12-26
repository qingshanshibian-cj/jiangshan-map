// Late Qing & Early Republican interactive map specials:
// 1) 《晚清变局与铁路实业图》 (?jindai=...) — five turning points from 1839 to 1912.
// 2) 《近代启蒙与新文化行迹图》 (?qimeng=...) — five intellectual hubs from Tianyanlun to Shanghai.
window.ATLAS_JINDAI=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const sources={
    q459:['《清史稿》卷四百五十九·冯子材传','Qing history 459',wiki+'清史稿/卷459'],
    q464:['《清史稿》卷四百六十四·谭嗣同传','Qing history 464',wiki+'清史稿/卷464'],
    q486:['《清史稿》卷四百八十六·文苑三','Qing history 486',wiki+'清史稿/卷486'],
    q505:['《清史稿》卷五百五·艺术四','Qing history 505',wiki+'清史稿/卷505'],
    hgtz:['魏源《海国图志》叙','Wei Yuan’s Haiguo Tuzhi',wiki+'海國圖誌'],
    gong:['龚自珍《己亥杂诗》','Gong Zizhen’s 1839 poems',wiki+'己亥雜詩'],
    liang:['梁启超《少年中国说》','Liang Qichao’s Young China',wiki+'少年中國說'],
    yan:['严复《天演论》译例言','Yan Fu’s Evolution and Ethics',wiki+'天演論'],
    zhan:['《京张铁路工程纪略》','Jingzhang Railway record','https://zh.wikipedia.org/wiki/%E4%BA%AC%E5%BC%A0%E9%93%81%E8%B7%AF'],
    cai:['蔡元培《就任北京大学校长之演说》','Cai Yuanpei’s 1917 Peking Univ. address',wiki+'就任北京大學校長之演說'],
    chen:['陈独秀《敬告青年》','Chen Duxiu’s Call to Youth',wiki+'敬告青年'],
    hu:['胡适《文学改良刍议》','Hu Shih’s Literary Reform',wiki+'文學改良芻議'],
    lu:['鲁迅《呐喊》自序','Lu Xun’s Preface to Call to Arms',wiki+'吶喊/自序'],
    wang:['王国维《人间词话》','Wang Guowei’s Renjian Cihua',wiki+'人間詞話']
  };
  const places={
    beijing:['北京（京师·菜市口）','Beijing',116.40,39.92],
    zhenjiang:['镇江（京口）','Zhenjiang',119.45,32.20],
    yangzhou:['扬州','Yangzhou',119.43,32.40],
    zhennanguan:['镇南关（今友谊关）','Zhennan Pass (Guangxi)',106.71,21.97],
    guangzhou:['广州（万木草堂）','Guangzhou',113.26,23.13],
    tianjin:['天津','Tianjin',117.20,39.08],
    badaling:['八达岭·青龙桥','Badaling & Qinglongqiao',116.01,40.35],
    zhangjiakou:['张家口','Zhangjiakou',114.88,40.82],
    wuchang:['武昌','Wuchang (Wuhan)',114.31,30.54],
    nanjing:['南京','Nanjing',118.80,32.05],
    shanghai:['上海','Shanghai',121.47,31.23],
    beida:['北京（北京大学·红楼）','Peking University, Beijing',116.41,39.93],
    qinghua:['北京（清华园·颐和园）','Tsinghua & Summer Palace',116.32,40.00],
    hangzhou:['杭州·绍兴','Hangzhou & Shaoxing',120.16,30.27]
  };

  const jindai=[
    ['yapian','嘉道警钟与《海国图志》 · 1839—1843','Crisis & opening eyes (1839–1843)',[
      ['beijing','gongzizhen','gong','1839年四月龚自珍愤然辞官出北京，沿途写下三百一十五首《己亥杂诗》，发出“九州生气恃风雷”的变局预警。','Resigning office in Beijing in 1839, Gong Zizhen composed 315 poems warning of stagnation on the eve of the Opium War.'],
      ['zhenjiang','gongzizhen','gong','南归过镇江见道士祷赛，写下“我劝天公重抖擞，不拘一格降人材”，同年林则徐在广东虎门销烟。','Passing Zhenjiang he penned his famous plea for bold talent—the very year Lin Zexu destroyed opium at Humen.'],
      ['yangzhou','weiyuan','hgtz','鸦片战争后，魏源受林则徐托付在扬州据《四洲志》扩编《海国图志》，1843年初刊五十卷，首倡“师夷长技以制夷”。','Working in Yangzhou from Lin Zexu’s translations, Wei Yuan published Illustrated Treatise on the Maritime Kingdoms in 1843.']]],
    ['zhennanguan','镇南关大捷 · 1885','Battle of Zhennan Pass (1885)',[
      ['zhennanguan','fengzicai','q459','1885年三月（中法战争期间），近七旬老将冯子材在广西镇南关筑长墙迎敌，亲执长矛率子跃出战壕大破法军，收复谅山。','In March 1885 nearly seventy-year-old Feng Zicai led troops over the trench wall at Zhennan Pass, routing French forces and retaking Lang Son.'],
      ['guangzhou','fengzicai','q459','冯子材为广东钦州人，战后督办钦廉防务，却亲见清廷在胜局之下仍签《中法新约》，暴露了晚清军事与外交的深层失衡。','Despite victory on the Guangxi frontier, the Qing court still signed the Treaty of Tientsin—highlighting structural weakness.'],
      ['beijing','kangyouwei','q464','中法战后救亡思潮初起，康有为于1888年首次上书清帝请求变法未达，十年后终迎来戊戌风云。','The post-1885 shock spurred early reform petitions in Beijing, foreshadowing the 1898 Hundred Days’ Reform.']]],
    ['wuxu','戊戌变法与六君子 · 1895—1898','Hundred Days’ Reform (1895–1898)',[
      ['guangzhou','kangyouwei','liang','1891年起康有为在广州长兴里万木草堂讲学，梁启超等拜门受业，酝酿变法维新思想。','From 1891 Kang Youwei taught Liang Qichao and future reformers at Wanmu Caotang in Guangzhou.'],
      ['beijing','kangyouwei','q464','1895年《马关条约》消息传至北京，康有为、梁启超发起“公车上书”；1898年光绪帝颁布《明定国是诏》，推行百日维新。','After the 1895 Treaty of Shimonoseki, Kang and Liang organized exam-candidates’ petitions; in 1898 Emperor Guangxu launched the Hundred Days’ Reform.'],
      ['beijing','tansitong','q464','1898年九月戊戌政变爆发，谭嗣同拒不走避，在刑部狱中题壁后与林旭、杨锐等六人就义于北京菜市口。','When the September 1898 coup struck, Tan Sitong refused to flee and was executed with five fellow martyrs at Caishikou in Beijing.']]],
    ['jingzhang','京张铁路通车 · 1905—1909','Jingzhang Railway (1905–1909)',[
      ['beijing','zhantianyou','zhan','1905年清廷决意自行修筑北京至张家口的京张铁路，任命留美归来的詹天佑为总工程师，打破外国工程界“中国工程师绝不能修”的断言。','In 1905 Qing appointed US-educated engineer Zhan Tianyou to build the Beijing–Zhangjiakou line without foreign contractors.'],
      ['badaling','zhantianyou','zhan','面对居庸关至八达岭的陡坡险谷，詹天佑创造性设计青龙桥“人字形”折返线并采用竖井法打通八达岭隧道。','Across steep Badaling passes, Zhan engineered the famous Qinglongqiao switchback and vertical-shaft tunnelling.'],
      ['zhangjiakou','zhantianyou','zhan','1909年京张铁路提前两年全线通车至张家口，成为中国首条完全自主设计建造的干线铁路。','Completed two years ahead of schedule in 1909, it became China’s first trunk railway wholly designed and built by Chinese engineers.']]],
    ['xinhai','辛亥鼎革与教育改制 · 1911—1912','1911 Revolution & Republic (1911–1912)',[
      ['wuchang','sunzhongshan','cai','1911年10月10日武昌起义爆发，各省相继独立，延续两千余年的帝制由此走向终结。','The Wuchang Uprising of 10 October 1911 triggered provincial declarations of independence, ending two millennia of imperial rule.'],
      ['nanjing','caiyuanpei','cai','1912年1月中华民国临时政府在南京成立，蔡元培出任首任教育总长，废除读经尊孔旧章，确立近代公民教育框架。','In January 1912 Cai Yuanpei became the Republic’s first Minister of Education in Nanjing, replacing classical-canon mandates with modern civic education.'],
      ['beijing','yanfu','yan','同年严复出任改名后的北京大学首任校长，维新译家与新式大学在此完成一代人的接力。','That same year translator Yan Fu became the first president of newly renamed Peking University.']]]
  ];

  const qimeng=[
    ['tianyan','《天演论》与《时务报》 · 1896—1898','Evolution & reform press (1896–1898)',[
      ['shanghai','liangqichao','liang','1896年梁启超在上海主笔《时务报》，以流畅浅白的“新民体”政论风靡全国，唤醒整代青年。','Editing Shiwubao in Shanghai in 1896, Liang Qichao’s accessible prose awakened a new generation of readers.'],
      ['tianjin','yanfu','yan','1898年严复在天津正式刊行《天演论》，引入“物竞天择，适者生存”演化观并提出译事三难“信、达、雅”。','Publishing Tianyanlun in Tianjin in 1898, Yan Fu introduced evolutionary thought and the translation triad of faithfulness, expressiveness and elegance.'],
      ['shanghai','wangguowei','wang','同年青年王国维在上海《时务报》馆任书记，初接触西方哲学与美学，开启融通中西的学术道路。','Working as a clerk at Shiwubao in Shanghai that same year, young Wang Guowei first encountered Western philosophy.']]],
    ['liuri','留日风潮与故园自题 · 1900—1906','Overseas students & awakening (1900–1906)',[
      ['hangzhou','zhoushuren','lu','绍兴人鲁迅早年离乡求学，1902年东渡日本，次年写下《自题小像》“我以我血荐轩辕”，后在仙台弃医从文。','Leaving Shaoxing for Japan in 1902, Lu Xun wrote his 1903 portrait quatrain before abandoning medicine for literature in Sendai.'],
      ['shanghai','caiyuanpei','cai','1902年蔡元培在上海发起中国教育会与爱国学社，支持青年留日与新学刊物。','In 1902 Cai Yuanpei founded the Chinese Educational Association and Patriotic School in Shanghai.'],
      ['beijing','wangguowei','wang','1908年前后王国维在北京撰成《人间词话》，提出“境界说”与治学三境界，重塑近代诗学批评。','Around 1908 in Beijing Wang Guowei wrote Renjian Cihua, reshaping modern Chinese literary criticism.']]],
    ['xinqingnian','《新青年》发刊 · 1915—1917','New Youth & vernacular movement (1915–1917)',[
      ['shanghai','chenduxiu','chen','1915年9月陈独秀在上海创办《青年杂志》（翌年改名《新青年》），发表《敬告青年》，高举民主与科学两面旗帜。','Launching Youth Magazine (later New Youth) in Shanghai in 1915, Chen Duxiu championed democracy and science.'],
      ['shanghai','hushi','hu','1917年1月《新青年》刊出留美学生胡适的《文学改良刍议》，提出“八事”主张，正式拉开白话文运动序幕。','In January 1917 New Youth published Hu Shih’s manifesto for vernacular Chinese, igniting the literary revolution.'],
      ['beida','chenduxiu','chen','同年陈独秀应蔡元培之邀北上出任北京大学文科学长，《新青年》编辑部随迁北京。','Invited by Cai Yuanpei to serve as Dean of Letters at Peking University, Chen moved New Youth’s editorial hub to Beijing.']]],
    ['beida','北大红楼与清华国学院 · 1917—1927','Peking Univ. & Tsinghua (1917–1927)',[
      ['beida','caiyuanpei','cai','1917年蔡元培就任北京大学校长，倡导“循思想自由原则，取兼容并包主义”，汇聚陈独秀、胡适、李大钊、鲁迅等各派名师。','As Peking University president from 1917, Cai Yuanpei’s principle of intellectual freedom gathered diverse reformers in one campus.'],
      ['beida','zhoushuren','lu','1918年5月鲁迅在《新青年》发表中国现代第一篇白话小说《狂人日记》，此后于北大讲授《中国小说史略》。','In May 1918 Lu Xun published A Madman’s Diary in New Youth—China’s first modern vernacular short story.'],
      ['qinghua','wangguowei','wang','1925年王国维、梁启超等受聘清华国学研究院四大导师，倡导甲骨文与古籍互证的“二重证据法”；1927年王国维自沉颐和园昆明湖。','At Tsinghua’s National Studies Institute from 1925, Wang Guowei and Liang Qichao pioneered combining oracle bones with transmitted texts before Wang’s death in 1927.']]],
    ['shanghai','上海现代文坛与十年呐喊 · 1927—1936','Shanghai’s modern letters (1927–1936)',[
      ['shanghai','zhoushuren','lu','1927年秋鲁迅定居上海虹口，最后九年写下大量杂文、译介外国木刻与文学，1936年病逝于上海。','Settling in Shanghai’s Hongkou district in 1927, Lu Xun spent his final nine years writing essays and promoting modern woodcut art until his death in 1936.'],
      ['shanghai','caiyuanpei','cai','晚年蔡元培在上海主持中央研究院并与宋庆龄、鲁迅等发起中国民权保障同盟，1940年病逝香港。','Leading Academia Sinica in Shanghai, Cai Yuanpei joined Song Qingling and Lu Xun in defending civil rights.'],
      ['beida','hushi','hu','1930年代胡适在北平主持北大文学院并创办《独立评论》，1946年出任北京大学校长，见证白话新文化跨越半世纪。','Editing Independent Review in 1930s Beiping and serving as Peking University president in 1946, Hu Shih carried the vernacular movement across mid-century China.']]]
  ];

  return {sources,places,jindai,qimeng};
})();
