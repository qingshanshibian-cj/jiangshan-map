// Batch 38 lazy thematic maps: Wei–Shu Strategists & Dingjunshan + Chibi, Xiaoyao Ford & White-Robe Crossing.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  window.ATLAS_SANGUOJIANG={
    sources:{
      xunyou:['《三国志·魏书·荀攸传》','Records of the Three Kingdoms: Xun You',wiki('三國志/卷10')],
      jiaxu:['《三国志·魏书·贾诩传》','Records of the Three Kingdoms: Jia Xu',wiki('三國志/卷10')],
      zhangliao:['《三国志·魏书·张辽传》','Records of the Three Kingdoms: Zhang Liao',wiki('三國志/卷17')],
      xuhuang:['《三国志·魏书·徐晃传》','Records of the Three Kingdoms: Xu Huang',wiki('三國志/卷17')],
      pangtong:['《三国志·蜀书·庞统传》','Records of the Three Kingdoms: Pang Tong',wiki('三國志/卷37')],
      fazheng:['《三国志·蜀书·法正传》','Records of the Three Kingdoms: Fa Zheng',wiki('三國志/卷37')],
      machao:['《三国志·蜀书·马超传》','Records of the Three Kingdoms: Ma Chao',wiki('三國志/卷36')],
      huangzhong:['《三国志·蜀书·黄忠传》','Records of the Three Kingdoms: Huang Zhong',wiki('三國志/卷36')],
      huanggai:['《三国志·吴书·黄盖传》','Records of the Three Kingdoms: Huang Gai',wiki('三國志/卷55')],
      taishici:['《三国志·吴书·太史慈传》','Records of the Three Kingdoms: Taishi Ci',wiki('三國志/卷49')],
      lvmeng:['《三国志·吴书·吕蒙传》','Records of the Three Kingdoms: Lü Meng',wiki('三國志/卷54')],
      ganning:['《三国志·吴书·甘宁传》','Records of the Three Kingdoms: Gan Ning',wiki('三國志/卷55')]
    },
    places:{
      guandu:['河南中牟 · 官渡古战场','Guandu (Zhongmu)',114.02,34.72],
      xuchang:['河南许昌 · 曹魏许都','Xuchang',113.85,34.03],
      tongguan:['陕西潼关 · 渭南潼关','Tongguan (Shaanxi)',110.25,34.55],
      xiangyang:['湖北襄阳 · 襄阳樊城','Xiangyang & Fancheng',112.14,32.04],
      luocheng:['四川广汉 · 古雒城','Luocheng (Guanghan)',104.28,30.98],
      chengdu:['四川成都 · 蜀汉成都','Chengdu',104.07,30.67],
      dingjun:['陕西勉县 · 汉中定军山','Mt. Dingjun (Hanzhong)',106.67,33.12],
      beihai:['山东潍坊 · 东汉北海','Beihai (Weifang)',119.10,36.71],
      shenting:['江苏镇江 · 曲阿神亭岭','Shenting Ridge (Zhenjiang)',119.45,32.00],
      chibi:['湖北赤壁 · 赤壁古战场','Chibi (Red Cliffs)',113.90,29.87],
      ruxu:['安徽无为 · 濡须口江防','Ruxu Estuary (Anhui)',117.91,31.42],
      hefei:['安徽合肥 · 逍遥津古战场','Hefei (Xiaoyao Ford)',117.28,31.86],
      bailang:['辽宁喀左 · 白狼山战场','Mt. Bailang (Liaoning)',119.74,41.12],
      jiangling:['湖北荆州 · 荆州江陵','Jiangling (Jingzhou)',112.20,30.35],
      jianye:['江苏南京 · 东吴建业','Jianye (Nanjing)',118.80,32.06]
    },
    weishu:[
      ['guandu','200年 · 官渡奇谋与曹魏谋主','200 CE · Guandu & Cao Wei’s Master Strategists',[
        ['guandu','xunyou','xunyou','官渡之战中，军师荀攸献策声东击西斩颜良、饵敌斩文丑，又力劝曹操亲袭乌巢，成“十二奇策”典范。','At Guandu, chief strategist Xun You engineered the defeats of Yan Liang and Wen Chou and backed the decisive raid on Wuchao.'],
        ['xuchang','jiaxu','jiaxu','贾诩力劝张绣归降曹操、官渡前坚定支持曹操迎战袁绍，以极高洞察力屡献奇谋，后来官至曹魏太尉。','Jia Xu persuaded Zhang Xiu to join Cao Cao and urged steadfast resistance at Guandu, rising to Grand Commandant of Wei.'],
        ['xuchang','xunyu','xunyou','叔父荀彧坐镇许昌保障后方，侄儿荀攸随军筹划奇谋，叔侄同心撑起曹魏早期核心智囊团。','While uncle Xun Yu anchored Xuchang’s logistics, nephew Xun You planned battlefield maneuvers beside Cao Cao.']
      ]],
      ['tongguan','211年 · 潼关渭南：马超抗曹与贾诩离间','211 CE · Tongguan: Ma Chao vs. Jia Xu’s Stratagem',[
        ['tongguan','machao','machao','建安十六年马超联合韩遂起兵关中，于潼关渭南以精锐西凉骑兵杀得曹操割须弃袍（史载逼曹险些坠水）。','In 211 CE Ma Chao and Han Sui rallied northwestern cavalry at Tongguan, nearly capturing Cao Cao along the Wei River.'],
        ['tongguan','jiaxu','jiaxu','两军僵持之际，贾诩献“离间计”令曹操用涂改书信挑拨马超与韩遂猜忌，一举瓦解十万关中联军。','Breaking the stalemate, Jia Xu devised a forged-letter ruse that turned Ma Chao against Han Sui and shattered their coalition.'],
        ['chengdu','machao','machao','三年后马超率部归附刘备并兵临成都城下，益州牧刘璋闻马超至大惊开城出降，促成蜀汉立国。','Three years later Ma Chao joined Liu Bei; his mere arrival outside Chengdu terrified Liu Zhang into surrendering Yi Province.']
      ]],
      ['yizhou','211—214年 · 凤雏入蜀与雒城殉国','211–214 CE · Pang Tong’s Sichuan Campaign',[
        ['xiangyang','pangtong','pangtong','襄阳名士庞统与诸葛亮齐名“卧龙凤雏”，初任耒阳县令半日决百日公务，得刘备重用为军师中郎将。','Paired with Zhuge Liang as “Fledgling Phoenix,” Xiangyang scholar Pang Tong became Liu Bei’s top field strategist.'],
        ['luocheng','pangtong','pangtong','入蜀之际庞统献上中下三策助刘备夺取涪城；建安十九年（214年）进围广汉雒城时中流矢壮烈殉国，年仅三十六。','Guiding Liu Bei’s Yi Province campaign, Pang Tong was struck by a stray arrow while besieging Luocheng in 214 CE at age thirty-five.'],
        ['chengdu','liubei','pangtong','刘备克成都后追赐庞统关内侯、谥靖侯，每言及凤雏辄为流涕。','After entering Chengdu, Liu Bei wept whenever Pang Tong was mentioned, honoring him posthumously as Marquis Jing.']
      ]],
      ['dingjun','219年 · 定军山：法正奇谋与黄忠斩夏侯渊','219 CE · Mt. Dingjun: Fa Zheng & Huang Zhong',[
        ['dingjun','fazheng','fazheng','汉中之战中法正献策居高临下抢占定军山，敏锐抓住夏侯渊分兵补鹿角之机举旗示警，一举定鼎汉中。','At Mt. Dingjun, chief advisor Fa Zheng seized the heights and signaled the decisive charge the instant Xiahou Yuan’s line thinned.'],
        ['dingjun','huangzhong','huangzhong','老将黄忠奉法正之信号角齐鸣、推锋必进，于定军山阵斩曹魏征西将军夏侯渊，威震三军。','Veteran general Huang Zhong thundered downhill to slay Wei commander Xiahou Yuan, securing Hanzhong for Liu Bei.'],
        ['chengdu','zhugeliang','fazheng','次年法正病逝，后来夷陵惨败时诸葛亮痛叹：“法孝直若在，则能制主上，令不东行！”','After Fa Zheng died in 220 CE, Zhuge Liang lamented that had he lived, he could have prevented Liu Bei’s disaster at Yiling.']
      ]],
      ['fancheng','219年 · 徐晃长驱解樊城与五子良将','219 CE · Xu Huang’s Relief of Fancheng',[
        ['xiangyang','xuhuang','xuhuang','关羽水淹七军威震华夏之际，徐晃率新募曹军以声东击西破四冢、长驱直入连破十重鹿角，解樊城之围。','After Guan Yu flooded seven Wei armies, Xu Huang broke ten lines of barricades in a daring assault to relieve Fancheng.'],
        ['xuchang','xuhuang','xuhuang','凯旋后曹军诸营皆离阵观望，唯徐晃军阵严整不动，曹操叹曰：“徐将军可谓有周亚夫之风矣！”','Inspecting the victorious army, Cao Cao praised Xu Huang’s immaculate discipline as rivaling the Han legend Zhou Yafu.'],
        ['jiangling','lvmeng','lvmeng','几乎同时，东吴吕蒙白衣渡江袭取江陵，襄樊战局彻底改写了三国鼎立的疆域版图。','At the very same moment, Lü Meng’s surprise capture of Jiangling sealed the tripartite map of the Three Kingdoms.']
      ]]
    ],
    jiangdong:[
      ['shenting','193—206年 · 太史慈北海救孔融与神亭酣战','193–206 CE · Taishi Ci: Beihai & Shenting Ridge',[
        ['beihai','taishici','taishici','黄巾围北海时，太史慈为报孔融赡母之恩单骑突围射杀敌骑、往请刘备解围，义声震动青州。','To repay Kong Rong’s kindness to his mother, Taishi Ci rode solo through besiegers at Beihai to fetch Liu Bei’s relief force.'],
        ['shenting','taishici','taishici','南下江东后于曲阿神亭岭单挑孙策，兜鍪相夺棋逢对手；归降后履约招抚刘繇余部，以大信闻名。','After dueling Sun Ce to a draw at Shenting Ridge, he entered Wu service and won lasting renown for keeping his word.'],
        ['jianye','taishici','taishici','建安十一年病逝年仅四十一，临终叹曰：“丈夫生世，当带七尺之剑，以升天子之阶！”','Dying at forty-one in 206 CE, he sighed that a true hero should carry a seven-foot sword to the imperial steps.']
      ]],
      ['chibi','208年 · 黄盖赤壁献火攻与诈降破曹','208 CE · Huang Gai & the Fire Attack at Red Cliffs',[
        ['chibi','huanggai','huanggai','赤壁对峙之际，三世老臣黄盖审度曹军连船之弊，向周瑜献火攻计并亲写诈降书麻痹曹操。','Noting Cao Cao’s chained warships at Red Cliffs, veteran general Huang Gai proposed the fire attack and feigned surrender.'],
        ['chibi','huanggai','huanggai','严冬东南风起，黄盖亲率十艘满载干荻枯柴、灌注膏油的蒙冲斗舰疾驶曹营，举火齐发烧尽北船。','Riding a sudden southeast wind, he led ten oil-soaked fire-ships straight into Cao Cao’s fleet, turning the Yangtze into flame.'],
        ['chibi','zhouyu','huanggai','《三国志》未载演义中的“苦肉计”，却盛赞黄盖“当官决断，事无留滞”，乃赤壁大捷头号奇功。','The official Records omit the novel’s flogging ruse yet honor Huang Gai’s daring fire-ships as the linchpin of Red Cliffs.']
      ]],
      ['ruxu','213年 · 甘宁百骑劫曹营与濡须口','213 CE · Gan Ning’s Hundred-Man Night Raid',[
        ['ruxu','ganning','ganning','建安十八年曹操率大军号称四十万逼濡须口，甘宁受孙权赐酒米，挑选百余死士半夜衔枚潜入曹营斩首数十。','When Cao Cao threatened Ruxu Estuary in 213 CE, Gan Ning led a hundred handpicked raiders into the Wei camp at midnight.'],
        ['ruxu','ganning','ganning','全军不折一人满载鼓吹而归，孙权大喜赞曰：“孟德有张辽，孤有甘兴霸，足相敌也！”','Returning without losing a single man, he moved Sun Quan to declare: “Cao Cao has Zhang Liao, and I have Gan Ning!”'],
        ['hefei','zhangliao','zhangliao','两年后，被孙权点名对标的曹魏名将张辽便在合肥逍遥津打出震动江东的巅峰一战。','Just two years later, the very rival Sun Quan named—Zhang Liao—delivered his immortal triumph at Hefei.']
      ]],
      ['xiaoyao','207—215年 · 张辽白狼山斩蹋顿与合肥逍遥津','207–215 CE · Zhang Liao: Mt. Bailang & Xiaoyao Ford',[
        ['bailang','zhangliao','zhangliao','建安十二年曹操北征乌桓，张辽于白狼山力劝果断出击并身先士卒大破乌桓、斩单于蹋顿。','At Mt. Bailang in 207 CE, Zhang Liao urged an immediate uphill assault, smashing the Wuhuan and slaying chieftain Tadun.'],
        ['hefei','zhangliao','zhangliao','建安二十年（215年）孙权率十万大军围合肥，张辽募八百死士平明突阵冲杀至孙权麾下，撤军时又追击逍遥津险擒孙权。','Outnumbered at Hefei in 215 CE, Zhang Liao led 800 volunteers straight into Sun Quan’s 100,000-man camp and ambushed him at Xiaoyao Ford.'],
        ['hefei','zhangliao','zhangliao','此战后江东小儿夜啼，父母一提“张辽来矣”便不敢哭，“张辽止啼”成中国军事史传奇。','His name alone silenced crying children across Jiangnan—immortalized as “Zhang Liao stops the weeping.”']
      ]],
      ['baiyi','219年 · 吕蒙刮目相待与白衣渡江','219 CE · Lü Meng: Scholarship & White-Robe Crossing',[
        ['jianye','lvmeng','lvmeng','昔日不爱读书的武将吕蒙听从孙权劝学发愤苦读，鲁肃拜访惊叹“非复吴下阿蒙”，吕蒙答“士别三日，即更刮目相待”。','Once an unlettered fighter, Lü Meng studied relentlessly at Sun Quan’s urging—coining “look with new eyes after three days apart.”'],
        ['jiangling','lvmeng','lvmeng','建安二十四年（219年）接替鲁肃后伪称病笃麻痹关羽，令精兵穿白衣摇橹伪装商船潜渡长江，一夜袭取荆州江陵。','Feigning illness to lower Guan Yu’s guard in 219 CE, he disguised crack troops as white-robed merchants to capture Jiangling overnight.'],
        ['jiangling','lvmeng','lvmeng','吕蒙入城严明军纪、秋毫无犯并优抚关羽将士家眷，荆州不战瓦解；功成未及封赏即病逝，年仅四十二。','His strict discipline and kindness to local families won Jiangling without bloodshed before illness claimed him at forty-two.']
      ]]
    ]
  };
})();
