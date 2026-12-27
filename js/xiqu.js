// Chinese Opera, Classical Novels & Garden Aesthetics interactive map specials:
// 1) 《中华戏曲与名剧戏台图》 (?xiqu=...) — five milestones from Yuan Zaju & Kunqu to Mudanting, Changshengdian & Peking Opera.
// 2) 《古典名著与江南园林图》 (?mingzhu=...) — five landmarks of Water Margin, Three Kingdoms, Journey to the West, Sanyan, Yuanye & Jieziyuan.
window.ATLAS_XIQU=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const wp=p=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(p);
  const sources={
    xxj:['王实甫《北西厢记·长亭送别》','Romance of the Western Chamber',wiki+'北西廂記/15'],
    wlf:['魏良辅《南词引正》与昆曲','Wei Liangfu & Kunqu',wp('魏良辅')],
    mdt:['汤显祖《牡丹亭·惊梦》','The Peony Pavilion',wiki+'牡丹亭/驚夢'],
    csd:['洪昇《长生殿》','The Palace of Eternal Life',wiki+'長生殿'],
    ths:['孔尚任《桃花扇》','The Peach Blossom Fan',wiki+'桃花扇'],
    ccg:['程长庚与三庆班京剧','Cheng Changgeng & Peking Opera',wp('程长庚')],
    shz:['施耐庵《水浒传》','Water Margin',wp('水浒传')],
    sgyy:['罗贯中《三国演义》','Romance of the Three Kingdoms',wp('三国演义')],
    xyj:['吴承恩《西游记》','Journey to the West',wp('西游记')],
    sy:['冯梦龙“三言”话本','Feng Menglong’s Sanyan',wp('三言')],
    yy:['计成《园冶》造园典籍','Ji Cheng’s Craft of Gardens',wiki+'園冶'],
    xq:['李渔《闲情偶寄》与芥子园','Li Yu’s Casual Expressions',wiki+'閒情偶寄']
  };
  const places={
    beijing:['北京（大都·前门戏楼）','Beijing (Dadu & Qianmen)',116.40,39.90],
    yongji:['山西永济（普救寺）','Yongji, Shanxi (Pujiu Temple)',110.45,34.86],
    kunshan:['江苏昆山·太仓','Kunshan & Taicang, Jiangsu',120.98,31.38],
    suzhou:['江苏苏州（姑苏戏台与园林）','Suzhou, Jiangsu',120.59,31.30],
    linchuan:['江西抚州·临川（玉茗堂）','Linchuan, Jiangxi',116.36,27.95],
    suichang:['浙江遂昌','Suichang, Zhejiang',119.28,28.59],
    nanjing:['南京（秦淮·芥子园）','Nanjing (Qinhuai & Mustard Seed Garden)',118.80,32.05],
    hangzhou:['杭州（钱塘·西湖）','Hangzhou, Zhejiang',120.16,30.27],
    qianshan:['安徽潜山（徽班故里）','Qianshan, Anhui',116.58,30.63],
    xinghua:['江苏兴化（白驹场）','Xinghua, Jiangsu',119.85,32.91],
    taiyuan:['山西太原','Taiyuan, Shanxi',112.55,37.87],
    huaian:['江苏淮安（射阳簃）','Huai’an, Jiangsu',119.11,33.55],
    shouning:['福建寿宁','Shouning, Fujian',119.51,27.46],
    wujiang:['江苏吴江·仪征','Wujiang & Yizheng, Jiangsu',120.64,31.14],
    lanxi:['浙江兰溪','Lanxi, Zhejiang',119.46,29.21]
  };

  const xiqu=[
    ['dadu','元大都杂剧与西厢长亭 · 1279—1330','Yuan Zaju & Western Chamber (1279–1330)',[
      ['beijing','guanhanqing','xxj','元代大都勾栏瓦舍林立，关汉卿在此创作《窦娥冤》《救风尘》等六十余剧，奠定元杂剧雄浑现实主义传统。','In Yuan Dadu’s bustling theaters, Guan Hanqing wrote over sixty dramas including The Injustice to Dou E.'],
      ['beijing','wangshifu','xxj','大都剧作家王实甫以五本二十一折《西厢记》打破常规，“碧云天，黄花地”与“愿普天下有情的都成了眷属”传唱七百年。','Wang Shifu expanded Romance of the Western Chamber to twenty-one acts, turning farewell lyrics into timeless poetry.'],
      ['yongji','wangshifu','xxj','《西厢记》故事原型取自唐代蒲州（今山西永济）普救寺，张生与崔莺莺的月下联吟令这座古刹名扬天下。','Set at Pujiu Temple in Yongji, Shanxi, the play immortalized Zhang Sheng and Cui Yingying’s love story.']]],
    ['kunshan','昆山“水磨调”与百戏之祖 · 1522—1566','Wei Liangfu & Kunqu Opera (1522–1566)',[
      ['kunshan','weiliangfu','wlf','明嘉靖年间，音乐家魏良辅居江苏太仓、昆山十年不下楼，博采南北诸腔创细腻婉转的“水磨调”，革新昆山腔。','Working in Taicang and Kunshan for a decade, Wei Liangfu refined Kunqu into the silky “water-mill melody.”'],
      ['suzhou','weiliangfu','wlf','昆曲很快风靡苏州与江南水乡，集诗、乐、舞、表于一体，成为明清三百年雅部正宗与“百戏之祖”。','Adopted across Suzhou and Jiangnan, Kunqu fused poetry, flute music and dance into China’s premier classical theater.'],
      ['nanjing','tangxianzu','mdt','当魏良辅的水磨调遇上汤显祖等传奇巨匠的文辞，中国古典戏曲迎来了案头与场上兼美的黄金时代。','Paired with master playwrights like Tang Xianzu, Kunqu entered its golden age of literature and stagecraft.']]],
    ['linchuan','临川四梦与牡丹亭惊梦 · 1583—1616','Tang Xianzu & The Peony Pavilion (1583–1616)',[
      ['linchuan','tangxianzu','mdt','江西临川人汤显祖归乡筑玉茗堂，写就《紫钗记》《牡丹亭》《南柯记》《邯郸记》“临川四梦”，与莎士比亚同年辞世。','At Yuming Hall in Linchuan, Tang Xianzu composed his Four Dreams—dying in 1616, the very year of Shakespeare.'],
      ['suichang','tangxianzu','mdt','任浙江遂昌知县期间，汤显祖勤政爱民、劝农兴学并创“纵囚观灯”佳话，为戏曲创作积淀深厚人间情味。','Serving as magistrate of Suichang in Zhejiang, Tang’s humane governance deepened his empathy for ordinary lives.'],
      ['linchuan','tangxianzu','mdt','1598年成稿的《牡丹亭》以“原来姹紫嫣红开遍”礼赞至情超越生死，成为中国戏曲史上最璀璨的爱情史诗。','Completed in 1598, The Peony Pavilion celebrated passion stronger than death in unforgettable Kunqu arias.']]],
    ['changan','南洪北孔 · 长生殿与桃花扇 · 1688—1699','Hong Sheng & Kong Shangren (1688–1699)',[
      ['hangzhou','hongsheng','csd','浙江钱塘人洪昇历十年三易其稿，1688年写成传奇《长生殿》，借唐明皇与杨贵妃之恋抒发盛衰家国之痛。','Spending ten years revising his script, Hangzhou playwright Hong Sheng completed The Palace of Eternal Life in 1688.'],
      ['beijing','hongsheng','csd','《长生殿》在北京内聚班演出轰动京师，却因国丧期间观演遭弹劾革籍，反令“家家收拾起，户户不提防”传遍天下。','Its sensation in Beijing led to a court scandal during imperial mourning, only making its arias more famous nationwide.'],
      ['nanjing','kongshangren','ths','1699年孔尚任以南京秦淮为舞台写就《桃花扇》，“借离合之情，写兴亡之感”，与《长生殿》并称“南洪北孔”。','In 1699 Kong Shangren’s Peach Blossom Fan set along Nanjing’s Qinhuai River completed the twin peaks of Qing drama.']]],
    ['jingju','徽班进京与京剧鼻祖 · 1790—1880','Cheng Changgeng & Peking Opera (1790–1880)',[
      ['qianshan','chengchanggeng','ccg','安徽潜山人程长庚自幼习徽调，随徽班北上京师，成长为“老生三杰”之首与徽班领袖。','Born in Qianshan, Anhui, Cheng Changgeng brought regional Huiju traditions north to the Qing capital.'],
      ['beijing','chengchanggeng','ccg','1845年后程长庚执掌北京三庆班，融徽调、汉调与昆曲精华于一炉，正式奠基京剧老生唱腔与舞台体制。','Leading Beijing’s Sanqing Troupe after 1845, he fused Hui, Han and Kunqu styles to forge Peking Opera.'],
      ['beijing','meilanfang','ccg','自程长庚奠基老生、至梅兰芳开创“梅派”旦角走向世界，京剧在北京戏楼里完成了国粹的百年飞跃。','From Cheng Changgeng’s founding troupe to Mei Lanfang’s global tours, Peking Opera matured into a national art.']]]
  ];

  const mingzhu=[
    ['shuihu','水浒聚义与三国演义 · 1350—1400','Water Margin & Three Kingdoms (1350–1400)',[
      ['xinghua','shinaian','shz','元末明初隐士施耐庵隐居江苏兴化白驹场，博采宋元水浒话本写成《水浒传》，塑造林冲、武松、鲁智深等不朽群像。','Living quietly in Xinghua, Jiangsu, Shi Nai’an synthesized Song–Yuan outlaw tales into Water Margin.'],
      ['taiyuan','luoguanzhong','sgyy','太原人（一说钱塘）罗贯中以《三国志》史实结合民间评话写成《三国演义》，开中国长篇章回历史演义先河。','Blending Chen Shou’s history with popular storytelling, Luo Guanzhong created Romance of the Three Kingdoms.'],
      ['hangzhou','luoguanzhong','sgyy','元末明初江南书坊与评话艺人竞相传刻讲演，令桃园结义、草船借箭与梁山泊聚义深入中华民间记忆。','Jiangnan publishers and storytellers spread both epics across China, shaping centuries of popular culture.']]],
    ['xiyou','淮安射阳与《西游记》 · 1550—1582','Wu Cheng’en & Journey to the West (1550–1582)',[
      ['huaian','wuchengen','xyj','江苏淮安山阳人吴承恩虽科场屡挫，却在故居射阳簃写就百回神魔巨著《西游记》，令孙悟空大闹天宫家喻户晓。','Repeatedly frustrated in imperial exams, Huai’an scholar Wu Cheng’en crafted the 100-chapter Journey to the West.'],
      ['nanjing','wuchengen','xyj','早年吴承恩屡赴南京应天乡试并漫游江南书市，汲取了丰富的道佛典故与市井幽默，化入师徒西行八十一难。','Travels to Nanjing’s exams and bookstalls enriched his wit, blending Buddhist pilgrimage with lively satire.'],
      ['hangzhou','wuchengen','xyj','他曾任浙江长兴县丞，洞察晚明官场百态，笔下天庭与妖界处处映照人间冷暖。','His brief stint as a Zhejiang county official sharpened the novel’s playful critique of bureaucratic folly.']]],
    ['sanyan','姑苏“三言”与通俗文学 · 1620—1646','Feng Menglong’s Sanyan stories (1620–1646)',[
      ['suzhou','fengmenglong','sy','苏州才子冯梦龙在姑苏编纂《喻世明言》《警世通言》《醒世恒言》（合称“三言”），收录一百二十篇宋元明话本精品。','In Suzhou, Feng Menglong compiled 120 vernacular stories into his Sanyan trilogy, celebrating ordinary urban lives.'],
      ['shouning','fengmenglong','sy','崇祯七年六十一岁的冯梦龙出任福建寿宁知县，革除弊政、编修《寿宁待志》，展现了文人的务实担当。','Appointed magistrate of Shouning, Fujian at age 60, Feng proved an upright, reform-minded local official.'],
      ['suzhou','fengmenglong','sy','“三言”中的杜十娘、卖油郎与白娘子故事影响深远，让市民阶层的情感与尊严正式登上中国文学大雅之堂。','Stories like Du Shiniang and the White Snake gave merchants, artisans and women enduring literary dignity.']]],
    ['yuanye','吴江计成与《园冶》造园 · 1631—1642','Ji Cheng & The Craft of Gardens (1631–1642)',[
      ['wujiang','jicheng','yy','明末江苏吴江人计成早年以画名世，后专攻造园，在仪征、扬州、常州等地营建影园等名园，1631年写成《园冶》。','Painter-turned-architect Ji Cheng of Wujiang authored Yuanye in 1631—the world’s earliest systematic garden manual.'],
      ['suzhou','jicheng','yy','《园冶》提出“虽由人作，宛自天开”与“巧于因借，精在体宜”原则，成为苏州古典园林与东亚造园的最高美学纲领。','His maxim “though made by human hands, appearing as if opened by heaven” defined Suzhou garden aesthetics.'],
      ['nanjing','jicheng','yy','从借景、叠山理水到漏窗铺地，计成把中国山水画的意境真正搬进了可游可居的三维江南庭院。','Translating landscape painting into borrowed scenery, rockeries and lattice windows, Ji Cheng turned gardens into living art.']]],
    ['jieziyuan','南京芥子园与《闲情偶寄》 · 1662—1680','Li Yu & Mustard Seed Garden (1662–1680)',[
      ['lanxi','liyu_qing','xq','清初浙江兰溪人李渔号笠翁，才情横溢，兼具剧作家、小说家、出版商与生活美学家多重身份。','Lanxi-born polymath Li Yu excelled simultaneously as playwright, novelist, publisher and lifestyle theorist.'],
      ['nanjing','liyu_qing','xq','寓居南京营建精巧别致的“芥子园”，并支持刻印《芥子园画传》，1671年刊行《闲情偶寄》畅谈戏曲结构、园林居室与饮食养生。','At his compact Mustard Seed Garden in Nanjing, he published Casual Expressions on theater, design and daily aesthetics.'],
      ['hangzhou','liyu_qing','xq','他自组家庭戏班巡演南北，又编童蒙声律读本《笠翁对韵》，晚年迁居杭州西湖层园终老，写尽江南闲雅风味。','Touring with his family troupe and writing Liweng’s Rhymes, he spent his final years beside Hangzhou’s West Lake.']]]
  ];

  return {sources,places,xiqu,mingzhu};
})();
