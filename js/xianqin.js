// 春秋五霸与吴越风云图 + 战国水利、变法与燕赵悲歌图 (Batch 29 · 512 figures).
(() => {
  const wiki = p => 'https://zh.wikisource.org/wiki/' + encodeURI(p);
  const wp = p => 'https://zh.wikipedia.org/wiki/' + encodeURI(p);
  window.ATLAS_XIANQIN = {
    places: {
      linzi: ['山东淄博·临淄（齐都）', 'Linzi, Zibo (Qi capital)', 118.35, 36.83],
      kuiqiu: ['河南民权·葵丘', 'Kuiqiu, Minquan, Henan', 115.15, 34.65],
      chengpu: ['山东鄄城·城濮', 'Chengpu, Juancheng, Shandong', 115.51, 35.56],
      ying: ['湖北荆州·郢都（楚都）', 'Ying, Jingzhou (Chu capital)', 112.18, 30.43],
      xinzheng: ['河南新郑（郑都）', 'Xinzheng (Zheng capital)', 113.74, 34.40],
      qufu: ['山东曲阜（鲁都）', 'Qufu (Lu capital)', 116.99, 35.60],
      gusu: ['江苏苏州（吴都姑苏）', 'Suzhou (Wu capital Gusu)', 120.62, 31.30],
      kuaiji: ['浙江绍兴（会稽·越都）', 'Shaoxing (Kuaiji, Yue capital)', 120.58, 30.00],
      taihu: ['江苏无锡·太湖（五湖）', 'Lake Tai (Five Lakes)', 120.22, 31.50],
      handan: ['河北邯郸（赵都）', 'Handan (Zhao capital)', 114.48, 36.60],
      jiuyuan: ['内蒙古包头·九原（云中）', 'Jiuyuan, Baotou (Northern frontier)', 109.84, 40.66],
      dujiangyan: ['四川成都·都江堰', 'Dujiangyan, Chengdu, Sichuan', 103.61, 31.00],
      daliang: ['河南开封·大梁（魏都）', 'Daliang, Kaifeng (Wei capital)', 114.35, 34.80],
      yishui: ['河北易县·易水', 'Yi River, Yixian, Hebei', 115.50, 39.35],
      xianyang: ['陕西咸阳（秦都）', 'Xianyang (Qin capital)', 108.87, 34.42]
    },
    sources: {
      qihuan: ['《史记·齐太公世家》', 'Shiji: House of Qi', wiki('史記/卷032')],
      jinwen: ['《左传·僖公二十八年》', 'Zuo Zhuan: Battle of Chengpu', wiki('春秋左氏傳/僖公')],
      chuzhuang: ['《史记·楚世家》', 'Shiji: House of Chu', wiki('史記/卷040')],
      zichan: ['《左传·襄公三十一年》', 'Zuo Zhuan: Zheng Zichan', wiki('春秋左氏傳/襄公')],
      zuozhuan: ['《左传》与《史记·十二诸侯年表》', 'Zuo Zhuan & Shiji', wiki('史記/卷014')],
      wuyue: ['《史记·越王勾践世家》', 'Shiji: House of Goujian', wiki('史記/卷041')],
      wuling: ['《史记·赵世家》', 'Shiji: House of Zhao', wiki('史記/卷043')],
      libing: ['《华阳国志·蜀志》与《史记·河渠书》', 'Chronicles of Huayang & Shiji', wiki('史記/卷029')],
      xinling: ['《史记·魏公子列传》', 'Shiji: Lord Xinling', wiki('史記/卷077')],
      jingke: ['《史记·刺客列传》', 'Shiji: Biographies of Assassins', wiki('史記/卷086')]
    },
    chunqiu: [
      ['qihuan', '尊王攘夷 · 齐桓公葵丘会盟 · 前685—前643', 'Duke Huan of Qi & Kuiqiu Covenant (685–643 BCE)', [
        ['linzi', 'qihuangong', 'qihuan', '前685年齐桓公不计一箭之仇拜管仲为相，通鱼盐、整军政，使临淄成为春秋首屈一指的大都会。', 'In 685 BCE Duke Huan forgave Guan Zhong and appointed him chancellor, turning Linzi into the foremost metropolis of Spring and Autumn China.'],
        ['kuiqiu', 'qihuangong', 'qihuan', '前651年葵丘之盟，周襄王遣使赐胙，齐桓公九合诸侯、一匡天下，成就春秋首霸。', 'At the 651 BCE Kuiqiu Covenant, Zhou royal envoys affirmed Duke Huan as the first hegemon of the Spring and Autumn era.'],
        ['linzi', 'guanzhong', 'qihuan', '管仲辅齐四十余年，以“仓廪实而知礼节”立国，开启春秋礼法与经济改革先声。', 'Guan Zhong’s four decades of fiscal and diplomatic statecraft established Qi’s enduring hegemony.']
      ]],
      ['jinwen', '退避三舍 · 晋文公城濮定霸 · 前636—前628', 'Duke Wen of Jin & Battle of Chengpu (636–628 BCE)', [
        ['chengpu', 'jinwengong', 'jinwen', '前632年晋楚城濮之战，重耳兑现流亡楚国时“退避三舍”之诺，后退九十里诱敌深入大破楚军。', 'At Chengpu in 632 BCE, Duke Wen honored his exile vow to retreat ninety li before decisively routing Chu forces.'],
        ['kuiqiu', 'jinwengong', 'jinwen', '城濮大捷后晋文公于践土会盟诸侯、朝觐周襄王，奠定晋国百余年中原霸业根基。', 'Victory at Chengpu secured Jin’s leadership of the northern states for over a century.'],
        ['ying', 'chuzhuangwang', 'chuzhuang', '城濮挫败后楚国蓄势数十年，终在楚庄王时期重整荆楚，再度北上问鼎中原。', 'Decades later, King Zhuang rebuilt Chu strength to challenge Jin once more in the Central Plains.']
      ]],
      ['chuzhuang', '一鸣惊人 · 楚庄王问鼎中原 · 前613—前591', 'King Zhuang of Chu & Battle of Bi (613–591 BCE)', [
        ['ying', 'chuzhuangwang', 'chuzhuang', '楚庄王即位三年不鸣不飞以察臣工，旋即任孙叔敖兴水利、肃权臣，史称“一鸣惊人”。', 'After three quiet years observing his court in Ying, King Zhuang appointed Sunshu Ao and revitalized Chu.'],
        ['xinzheng', 'chuzhuangwang', 'chuzhuang', '前606年楚庄王观兵周疆问九鼎之轻重，前597年于邲之战大败晋军，成就楚国霸业巅峰。', 'Inspecting the Zhou frontier in 606 BCE and defeating Jin at Bi in 597 BCE, King Zhuang reached the peak of Chu power.'],
        ['xinzheng', 'zhengzichan', 'zichan', '夹在晋楚两大国之间的郑国，后来在郑子产治理下铸刑书、不毁乡校，以礼法与外交赢得列国敬重。', 'Caught between Jin and Chu, Zheng later flourished under statesman Zichan’s legal codes and open civic debate.']
      ]],
      ['zichan', '铸刑书与左传 · 礼法与编年史笔 · 前543—前451', 'Zheng Zichan’s bronze code & Zuo Zhuan (543–451 BCE)', [
        ['xinzheng', 'zhengzichan', 'zichan', '前536年子产在郑国将刑书铸于青铜鼎上公之于众，打破“刑不可知”旧制，又坚持不毁乡校广纳民议。', 'In 536 BCE Zichan cast Zheng’s laws onto bronze vessels and defended local schools as venues for public critique.'],
        ['qufu', 'zuoqiuming', 'zuozhuan', '鲁国史官左丘明据《春秋》大义详记列国兴衰与人物辞令，传世《左传》奠定中国编年体史学高峰。', 'Lu historian Zuo Qiuming’s tradition enriched the Spring and Autumn Annals with vivid diplomacy and narrative depth.'],
        ['qufu', 'kongzi', 'zuozhuan', '孔子盛赞子产“古之遗爱”，又叹左丘明耻于巧言令色，春秋士人风骨在史笔中长存。', 'Confucius praised Zichan’s humane governance and Zuo Qiuming’s moral candor.']
      ]],
      ['wuyue', '卧薪尝胆 · 夫差、勾践与范蠡 · 前494—前473', 'Wu vs. Yue: Fuchai, Goujian & Fan Li (494–473 BCE)', [
        ['kuaiji', 'goujian', 'wuyue', '前494年越王勾践兵败栖于会稽山，忍辱入吴为奴，归国后十年生聚、十年教训，终复越国。', 'Defeated at Kuaiji in 494 BCE, King Goujian endured humiliation in Wu before rebuilding Yue over two decades.'],
        ['gusu', 'fuchai', 'wuyue', '吴王夫差破越后北上黄池争霸，拒谏赐死伍子胥，前473年姑苏城破自刎而亡。', 'After defeating Yue and vying for northern hegemony, King Fuchai rejected Wu Zixu’s warnings and fell at Gusu in 473 BCE.'],
        ['taihu', 'fanli', 'wuyue', '功成之日范蠡看透“狡兔死、走狗烹”，辞去上将军印泛舟五湖，赴陶经商成后世尊崇的陶朱公。', 'At the height of victory, Fan Li resigned, sailed into Lake Tai, and became China’s legendary patron of commerce.']
      ]]
    ],
    zhanguo: [
      ['hufu', '胡服骑射 · 赵武灵王拓土塞北 · 前307—前295', 'King Wuling of Zhao’s cavalry reforms (307–295 BCE)', [
        ['handan', 'zhaowulingwang', 'wuling', '前307年赵武灵王力排宗室守旧之议，在邯郸推行“胡服骑射”，将车战步兵革新为轻捷骑兵。', 'In 307 BCE King Wuling overcame conservative opposition in Handan to adopt steppe attire and mounted archery.'],
        ['jiuyuan', 'zhaowulingwang', 'wuling', '赵军依托骑兵劲旅破中山、辟云中与九原，筑赵长城抵阴山，令赵国跃居东方抗秦头号劲旅。', 'His new cavalry conquered Zhongshan and extended Zhao’s frontier to Jiuyuan along the Yin Mountains.'],
        ['handan', 'lianpo', 'wuling', '胡服骑射铸就的赵国锐师，此后数十年由廉颇、李牧统率，成为抵御强秦东出的北境铁壁。', 'The cavalry forged by King Wuling later empowered generals Lian Po and Li Mu against Qin.']
      ]],
      ['dujiangyan', '天府之源 · 李冰筑都江堰 · 前256—前251', 'Li Bing & Dujiangyan Irrigation (256–251 BCE)', [
        ['dujiangyan', 'libing', 'libing', '秦蜀郡守李冰父子率蜀民凿离堆、筑鱼嘴与飞沙堰，不设拦河大坝而实现“分四六、平潦旱”自动分水。', 'Governor Li Bing engineered Dujiangyan without a blocking dam, splitting the Min River for flood control and irrigation.'],
        ['dujiangyan', 'libing', 'libing', '都江堰“深淘滩、低作堰”六字诀沿用两千二百余年，使成都平原从此“水旱从人，不知饥馑”，号称天府之国。', 'Still functioning after 2,200 years, Dujiangyan transformed the Chengdu Plain into China’s Land of Abundance.'],
        ['xianyang', 'libing', 'libing', '巴蜀沃野的丰沛粮秣源源输往关中，成为秦国一统六国背后最稳固的战略大后方。', 'Grain from the irrigated Sichuan basin gave Qin the logistical backbone for unification.']
      ]],
      ['qiefu', '窃符救赵 · 信陵君与合纵余晖 · 前257—前247', 'Lord Xinling saves Handan (257–247 BCE)', [
        ['daliang', 'xinlingjun', 'xinling', '魏公子无忌（信陵君）在大梁礼贤下士，门客三千，虚左自迎夷门监者侯嬴。', 'In Daliang, Lord Xinling hosted three thousand retainers and famously rode in person to honor elderly gatekeeper Hou Ying.'],
        ['handan', 'xinlingjun', 'xinling', '前257年秦军围邯郸危在旦夕，信陵君采侯嬴计窃虎符、夺晋鄙军北救邯郸，大破秦师解赵之围。', 'In 257 BCE he stole the Wei military tally to relieve besieged Handan, routing the Qin army.'],
        ['daliang', 'xinlingjun', 'xinling', '前247年信陵君率魏、赵、韩、楚、燕五国联军于河外再破秦将蒙骜，成战国最后一次合纵大捷。', 'In 247 BCE he led five allied states to defeat Qin outside the Yellow River—the last great coalition victory.']
      ]],
      ['yishui', '易水悲歌 · 荆轲刺秦王 · 前227', 'Jing Ke’s farewell at the Yi River (227 BCE)', [
        ['yishui', 'jingke', 'jingke', '前227年燕太子丹在易水畔为荆轲饯行，高渐离击筑，荆轲和而歌：“风萧萧兮易水寒，壮士一去兮不复还！”', 'At the Yi River in 227 BCE, Jing Ke sang his immortal farewell before setting out for Qin.'],
        ['xianyang', 'jingke', 'jingke', '荆轲携樊於期首级与督亢地图入咸阳宫，“图穷而匕首见”，刺秦未中倚柱而笑，惨烈殉命。', 'In Xianyang Palace, the dagger appeared at the end of the rolled map; the attempt failed and Jing Ke fell.'],
        ['xianyang', 'qinshihuang', 'jingke', '刺秦事发后秦王政大怒增兵破燕拔蓟城，六年之间横扫六合建立大秦帝国。', 'Qin immediately escalated its invasion of Yan, completing China’s unification six years later.']
      ]],
      ['yitong', '山河归秦 · 从列国争雄到大一统 · 前256—前221', 'From rival states to Qin unification (256–221 BCE)', [
        ['dujiangyan', 'libing', 'libing', '西南都江堰的农田水利、关中郑国渠与咸阳郡县法制，共同构筑了秦灭六国的物质与制度基础。', 'Dujiangyan’s irrigation, Guanzhong canals and Qin’s legalist administration powered unification.'],
        ['daliang', 'xinlingjun', 'xinling', '信陵君去世后东方诸侯再无领袖，前225年王贲引河灌大梁灭魏，战国合纵彻底落幕。', 'After Lord Xinling’s death no coalition held; Wei fell when Qin flooded Daliang in 225 BCE.'],
        ['xianyang', 'qinshihuang', 'jingke', '前221年秦王政扫平齐国，结束了春秋战国五百余年分裂，开启中华大一统新纪元。', 'In 221 BCE Qin annexed Qi, ending five centuries of division and inaugurating imperial China.']
      ]]
    ]
  };
})();
