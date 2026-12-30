// Batch 36 lazy thematic maps: Warring States Four Lords & Campaigns + Pre-Qin Zhou Kings & School of Names.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  window.ATLAS_ZHANGUOBAIJIA={
    sources:{
      zhoubenji:['《史记·周本纪》','Shiji: Annals of Zhou',wiki('史記/卷004')],
      fanjing:['《汉书·食货志》与《晋书·刑法志》','Book of Han & Jin: Li Kui',wiki('漢書/卷024上')],
      cike:['《史记·刺客列传》','Shiji: Biographies of Assassins',wiki('史記/卷086')],
      mengchang:['《史记·孟尝君列传》','Shiji: Lord Mengchang',wiki('史記/卷075')],
      pingyuan:['《史记·平原君虞卿列传》','Shiji: Lord Pingyuan',wiki('史記/卷076')],
      chunshen:['《史记·春申君列传》','Shiji: Lord Chunshen',wiki('史記/卷078')],
      yan:['《史记·燕召公世家》','Shiji: House of Yan',wiki('史記/卷034')],
      tiandan:['《史记·田单列传》','Shiji: Tian Dan',wiki('史記/卷082')],
      qin:['《史记·秦本纪》','Shiji: Annals of Qin',wiki('史記/卷005')],
      guigu:['《史记·苏秦列传》与《鬼谷子》','Shiji & Guiguzi',wiki('史記/卷069')],
      zhuangzi:['《庄子·秋水》与《天下》','Zhuangzi: Autumn Floods',wiki('莊子/秋水')],
      gongsun:['《史记·孟子荀卿列传》与《公孙龙子》','Shiji & Gongsun Longzi',wiki('公孫龍子')]
    },
    places:{
      qishan:['陕西岐山 · 周原西岐','Qishan (Zhouyuan)',107.62,34.44],
      youli:['河南汤阴 · 羑里演易台','Youli (Tangyin)',114.36,35.87],
      haojing:['陕西西安 · 西周镐京','Haojing (Xi’an)',108.78,34.21],
      muye:['河南新乡 · 牧野古战场','Muye (Xinxiang)',113.92,35.30],
      anyi:['山西夏县 · 魏都安邑','Anyi (Xiaxian)',111.22,35.14],
      jinyang:['山西太原 · 晋阳三家分晋','Jinyang (Taiyuan)',112.55,37.87],
      xuecheng:['山东滕州 · 薛城孟尝君封邑','Xue (Tengzhou)',117.16,35.09],
      handan:['河北邯郸 · 赵都邯郸','Handan',114.49,36.61],
      shouchun:['安徽寿县 · 楚都寿春','Shouchun (Shouxian)',116.79,32.58],
      shanghai:['上海 · 春申君黄浦江故地','Shanghai (Huangpu)',121.47,31.23],
      jicheng:['北京 · 燕都蓟城黄金台','Ji (Beijing)',116.40,39.90],
      jimo:['山东平度 · 古即墨火牛阵','Jimo (Pingdu)',120.23,36.68],
      xianyang:['陕西咸阳 · 秦都咸阳','Xianyang',108.71,34.33],
      dengfeng:['河南登封 · 阳城鬼谷','Dengfeng (Guigu)',113.05,34.45],
      daliang:['河南开封 · 魏都大梁','Daliang (Kaifeng)',114.35,34.80],
      haoliang:['安徽凤阳 · 濠梁观鱼','Haoliang (Fengyang)',117.56,32.87]
    },
    sigongzi:[
      ['jinyang','前453—前400年 · 三家分晋与李悝变法','453–400 BCE · Partition of Jin & Li Kui',[
        ['jinyang','yurang','cike','前453年三家灭智伯于晋阳，刺客豫让漆身吞炭高呼“士为知己者死”，成为战国士人死义先声。','After Jin’s partition at Jinyang, Yu Rang scarred his body and swallowed charcoal to avenge his patron.'],
        ['anyi','likui','fanjing','魏文侯任李悝在安邑推行尽地力、平籴法并撰中国首部系统成文法典《法经》，开启战国变法大潮。','In Anyi, Li Kui compiled China’s first systematic legal code (Canon of Laws) and launched Warring States reform.'],
        ['daliang','xinlingjun','cike','百年后魏国虽迁都大梁，仍以信陵君礼贤下士延续魏国最后荣光。','A century later in Daliang, Lord Xinling upheld Wei’s chivalric legacy against Qin.']
      ]],
      ['yanzhao','前284—前279年 · 黄金台破齐与即墨火牛阵','284–279 BCE · Golden Terrace & Fire-Oxen',[
        ['jicheng','yanzhaowang','yan','燕昭王听郭隗“千金市骨”之计于蓟城筑黄金台招贤，拜乐毅率五国联军连下齐七十余城。','King Zhao of Yan built the Golden Terrace to attract talent and sent Yue Yi to overrun seventy Qi cities.'],
        ['jimo','tiandan','tiandan','齐国仅存莒与即墨两城，田单巧施反间、夜纵千头“火牛阵”大破燕军，一举尽复齐国七十城。','Holding out at Jimo, Tian Dan launched a night stampede of a thousand fire-oxen to recover all seventy Qi cities.'],
        ['xuecheng','mengchangjun','mengchang','同期齐国孟尝君在薛城养士三千，凭冯谖“狡兔三窟”与“鸡鸣狗盗”名动天下。','Meanwhile Lord Mengchang hosted three thousand retainers at Xue, famed for his “three burrows” strategy.']
      ]],
      ['handan','前257年 · 邯郸保卫战与毛遂自荐','257 BCE · Siege of Handan & Four Lords',[
        ['handan','pingyuanjun','pingyuan','长平惨败后秦军围困邯郸，平原君赵胜携毛遂赴楚定盟，又求援信陵君共救赵国危亡。','When Qin besieged Handan, Lord Pingyuan brought Mao Sui to forge a Chu alliance and rallied Lord Xinling.'],
        ['shouchun','chunshenjun','chunshen','楚相春申君黄歇力排众议发兵北上救赵，与魏军合力大破秦军于邯郸城下。','Chu Chancellor Lord Chunshen dispatched armies north to help break the Qin siege of Handan.'],
        ['handan','xinlingjun','pingyuan','魏国信陵君窃符救赵，战国四公子（孟尝、平原、信陵、春申）在青衫舆图全员集齐！','Lord Xinling’s arrival completed the alliance—and all Four Lords of the Warring States now unite in the atlas.']
      ]],
      ['huangpu','前248—前238年 · 春申君治水江东与上海“申城”','248–238 BCE · Lord Chunshen & Shanghai',[
        ['shanghai','chunshenjun','chunshen','春申君黄歇改封江东吴地，疏浚河道造福江南，后世称黄浦江为“黄歇浦”，上海简称“申”即源于此。','Enfeoffed in Jiangnan, Lord Chunshen dredged waterways—giving Shanghai its historic nickname “Shen” and the Huangpu River.'],
        ['shouchun','chunshenjun','chunshen','前241年春申君任最后一次五国合纵纵约长攻秦至函谷关；前238年于寿春棘门遭李园伏杀。','He led the final five-state coalition against Qin before falling to an ambush in Shouchun in 238 BCE.'],
        ['xianyang','qinzhaoxiangwang','qin','而在关中咸阳，秦昭襄王长达五十六年的经营已令秦国形成席卷六国之势。','Meanwhile in Xianyang, King Zhaoxiang’s 56-year reign had made Qin unstoppable.']
      ]],
      ['qinzhao','前306—前251年 · 秦昭襄王与远交近攻','306–251 BCE · King Zhaoxiang’s Grand Strategy',[
        ['xianyang','qinzhaoxiangwang','qin','秦昭襄王在位五十六年，任范雎行“远交近攻”、用白起大破韩魏赵，前256年迁九鼎灭西周公。','Reigning fifty-six years, King Zhaoxiang backed Fan Ju’s strategy and Bai Qi’s victories to seal Qin’s dominance.'],
        ['handan','linxiangru','qin','渑池之会与完璧归赵，正是赵臣蔺相如与秦昭襄王在外交场上的经典心理交锋。','The famous Jade Disc diplomacy pitted Zhao’s Lin Xiangru directly against King Zhaoxiang.'],
        ['xianyang','qinshihuang','qin','昭襄王奠定一统基业后仅三十年，其曾孙嬴政便在咸阳完成横扫六国大业。','Just thirty years after King Zhaoxiang’s death, his great-grandson Qin Shi Huang unified China.']
      ]]
    ],
    baijia:[
      ['youli','约前1060年 · 羑里演《周易》与西岐礼贤','c. 1060 BCE · King Wen & the Book of Changes',[
        ['qishan','zhouwenwang','zhoubenji','周文王姬昌治理岐山周原，敬老慈幼、礼贤下士，天下诸侯归心者三分有二。','King Wen governed the Zhou plain at Qishan with benevolence, winning the allegiance of two-thirds of the realm.'],
        ['youli','zhouwenwang','zhoubenji','遭商纣囚禁于羑里（今河南汤阴），司马迁记“文王拘而演《周易》”，奠基中华易学源头。','Imprisoned by Shang at Youli, he expanded the Book of Changes—a cornerstone of Chinese philosophy.'],
        ['haojing','zhouwuwang','zhoubenji','文王营建丰邑，其子周武王姬发定都镐京，继志兴周。','He built Feng while his son King Wu established Haojing to carry out the Zhou mandate.']
      ]],
      ['muye2','约前1046年 · 牧野誓师与西周开国','c. 1046 BCE · King Wu at Muye',[
        ['muye','zhouwuwang','zhoubenji','约前1046年周武王誓师牧野，作《牧誓》数商纣之罪，一举克商建立八百年周朝。','At Muye in c. 1046 BCE, King Wu delivered his famous oath and overthrew Shang to found the Zhou dynasty.'],
        ['haojing','zhouwuwang','zhoubenji','克商后武王推行分封制，封姜子牙于齐、周公于鲁，确立西周宗法秩序。','Returning to Haojing, he enfeoffed Qi, Lu and other states to anchor the Western Zhou order.'],
        ['qishan','zhougong','zhoubenji','周公旦辅政制礼作乐，使“文武周公”成为三千年儒家政治最高典范。','The Duke of Zhou codified ritual and music, cementing the trio “Wen, Wu and Zhou” in Chinese memory.']
      ]],
      ['guigu','战国 · 鬼谷纵横与苏秦张仪','Warring States · Guiguzi & Strategists',[
        ['dengfeng','guiguzi','guigu','相传纵横家宗师鬼谷子隐居阳城鬼谷，授徒苏秦、张仪，以捭阖揣摩之术影响战国大局。','Master Guiguzi reportedly taught Su Qin and Zhang Yi the arts of diplomatic persuasion in secluded Ghost Valley.'],
        ['daliang','zhangyi','guigu','张仪以“连横”游说列国事秦，瓦解六国合纵联盟。','Zhang Yi traveled from court to court breaking alliances with Qin’s Horizontal strategy.'],
        ['handan','suqin','guigu','苏秦倡“合纵”佩六国相印，纵横家使战国成为中国古代外交辩论最活跃的时代。','Su Qin championed Vertical alliances, making Warring States China’s golden age of diplomacy.']
      ]],
      ['haoliang','约前330年 · 濠梁观鱼：惠施与庄子','c. 330 BCE · Hui Shi & Zhuangzi at Haoliang',[
        ['daliang','huishi','zhuangzi','名家代表惠施出任魏惠王相，提“历物十事”探讨无穷与相对，主张“泛爱万物，天地一体”。','Chancellor of Wei and logician Hui Shi explored infinity and relativity while preaching universal care.'],
        ['haoliang','huishi','zhuangzi','惠施与挚友庄子漫步濠梁之上，留下“子非鱼，安知鱼之乐”千古哲学名辩。','Strolling beside the Hao River with Zhuangzi, Hui Shi sparked China’s most famous debate on knowing the joy of fish.'],
        ['daliang','zhuangzi','zhuangzi','惠施卒后庄子过其墓叹“自夫子之死也，吾无以为质矣”，堪称思想史上最深情的知己。','Passing Hui Shi’s grave, Zhuangzi sighed that he had lost the sole partner worthy of his thought.']
      ]],
      ['baima','约前280年 · 公孙龙“白马非马”与名家逻辑','c. 280 BCE · Gongsun Long’s Logic',[
        ['handan','gongsunlong','gongsun','赵国名家公孙龙客居平原君门下，提出“白马非马”“离坚白”命题，精析概念内涵与外延。','Guest of Lord Pingyuan in Handan, Gongsun Long pioneered conceptual logic with “A white horse is not a horse.”'],
        ['handan','pingyuanjun','gongsun','平原君以宽容胸襟庇护公孙龙、邹衍等诸子辩士，使邯郸成为战国后期思想重镇。','Lord Pingyuan’s patronage turned Handan into a vibrant late-Warring States intellectual hub.'],
        ['xianyang','hanfei','gongsun','从李悝《法经》、惠施公孙龙名辩到韩非法家集大成，先秦百家争鸣终以600人里程碑绘就全景！','From Li Kui’s law and the School of Names to Han Fei, Pre-Qin thought reaches a panoramic 600-figure milestone.']
      ]]
    ]
  };
})();
