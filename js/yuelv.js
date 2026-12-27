// 中华乐律与琴韵丝竹图 + 金石甲骨与藏书典籍图 (Batch 28 · 500-figure milestone).
(() => {
  const wiki = p => 'https://zh.wikisource.org/wiki/' + encodeURI(p);
  const wp = p => 'https://zh.wikipedia.org/wiki/' + encodeURI(p);
  window.ATLAS_YUELV = {
    places: {
      changan: ['陕西西安（长安天禄阁）', 'Chang’an (Tianlu Pavilion)', 108.94, 34.34],
      luoyang: ['河南洛阳（东汉京师）', 'Luoyang (Eastern Han)', 112.45, 34.62],
      shaoling: ['河南漯河·召陵', 'Shaoling, Luohe, Henan', 114.08, 33.58],
      shanyang: ['河南焦作·山阳（竹林）', 'Shanyang, Jiaozuo, Henan', 113.24, 35.24],
      wuxing: ['江苏苏州·吴地', 'Suzhou (Wu region)', 120.62, 31.30],
      zhenjiang: ['江苏镇江（梦溪园）', 'Zhenjiang (Dream Pool Garden)', 119.45, 32.20],
      chuzhou: ['安徽滁州（醉翁亭）', 'Chuzhou, Anhui', 118.32, 32.30],
      ningbo: ['浙江宁波（天一阁）', 'Ningbo (Tianyi Pavilion)', 121.54, 29.87],
      hangzhou: ['浙江杭州（诂经精舍）', 'Hangzhou (Gujing Academy)', 120.15, 30.27],
      guangzhou: ['广东广州（学海堂）', 'Guangzhou (Xuehaitang)', 113.26, 23.13],
      beijing: ['北京（国子监·文渊阁·北大）', 'Beijing (Imperial Academy & PKU)', 116.40, 39.92],
      anyang: ['河南安阳（殷墟小屯）', 'Anyang (Yinxu, Henan)', 114.32, 36.12],
      lizhuang: ['四川宜宾·李庄', 'Lizhuang, Yibin, Sichuan', 104.80, 28.80],
      shanghai: ['上海（涵芬楼·国立音乐院）', 'Shanghai (Hanfenlou & Conservatory)', 121.47, 31.23],
      wuxi: ['江苏无锡（惠山二泉）', 'Wuxi (Erquan Spring, Jiangsu)', 120.27, 31.58],
      yanan: ['陕西延安（鲁艺窑洞）', 'Yan’an, Shaanxi', 109.49, 36.60]
    },
    sources: {
      caiyan: ['《后汉书·董祀妻传》', 'Book of Later Han: Cai Yan', wiki('後漢書/卷84')],
      jikang: ['《晋书·嵇康传》', 'Book of Jin: Ji Kang', wiki('晉書/卷049')],
      mengxi: ['《梦溪笔谈·乐律》', 'Dream Pool Essays: Acoustics', wiki('夢溪筆談/卷5')],
      zuiweng: ['《欧阳文忠公集·送杨寘序》', 'Ouyang Xiu on Guqin', wiki('送楊寘序')],
      xiaoyoumei: ['萧友梅与国立音乐院档案', 'Xiao Youmei & Shanghai Conservatory', wp('萧友梅')],
      abing: ['1950年无锡阿炳录音实录', '1950 Wuxi Abing Recordings', wp('阿炳')],
      guoge: ['《义勇军进行曲》与《黄河大合唱》', 'March of the Volunteers & Yellow River Cantata', wp('黄河大合唱')],
      liuxiang: ['《汉书·楚元王传附刘向》', 'Book of Han: Liu Xiang', wiki('漢書/卷036')],
      xushen: ['《后汉书·许慎传》与《说文解字》', 'Xu Shen & Shuowen Jiezi', wiki('說文解字')],
      tianyige: ['《明史》与宁波天一阁志', 'Ningbo Tianyi Pavilion', wp('天一阁')],
      ruanyuan: ['《清史稿·阮元传》', 'Draft History of Qing: Ruan Yuan', wiki('清史稿/卷364')],
      siku: ['《四库全书总目》', 'Siku Quanshu Catalogue', wp('四库全书')],
      wangyirong: ['王懿荣与1899年甲骨发现', 'Wang Yirong & Oracle Bones', wp('王懿荣')],
      luozhenyu: ['罗振玉《殷虚书契》', 'Luo Zhenyu & Yinxu Shuqi', wp('罗振玉')],
      wangguowei: ['王国维《殷卜辞中所见先公先王考》', 'Wang Guowei on Shang Kings', wp('王国维')],
      dongzuobin: ['董作宾与安阳殷墟科学发掘', 'Dong Zuobin & Yinxu Excavation', wp('董作宾')],
      zhangyuanji: ['张元济与商务印书馆涵芬楼', 'Zhang Yuanji & Hanfenlou', wp('张元济')],
      zhengzhenduo: ['郑振铎《劫中得书记》', 'Zheng Zhenduo’s Wartime Book Rescue', wp('郑振铎')]
    },
    yuelv: [
      ['qiyun', '汉魏琴韵 · 蔡文姬胡笳与竹林广陵散 · 207—263', 'Han–Wei music: Cai Yan & Guangling San (207–263)', [
        ['luoyang', 'caiyan', 'caiyan', '蔡邕之女蔡文姬（蔡琰）深通音律，乱离归汉后以琴曲与《悲愤诗》抒写家国离痛，成汉魏乐府与古琴名篇。', 'Daughter of music master Cai Yong, Cai Yan poured wartime exile into immortal Han–Wei verse and qin melodies.'],
        ['shanyang', 'ruanji', 'jikang', '阮籍与嵇康等竹林名士寓居山阳，以古琴长啸寄托乱世心志，《酒狂》等古曲流传至今。', 'At Shanyang, Ruan Ji and Ji Kang expressed inner freedom through guqin music amid Wei–Jin turmoil.'],
        ['luoyang', 'jikang', 'jikang', '263年嵇康临刑洛阳东市，顾视日影索琴弹奏《广陵散》一曲，叹“广陵散于今绝矣”，成千古绝响。', 'Before his execution in Luoyang in 263, Ji Kang played Guangling San one final time for three thousand students.']
      ]],
      ['shenglv', '宋代乐律 · 梦溪声学与醉翁琴趣 · 1046—1095', 'Song acoustics & guqin philosophy (1046–1095)', [
        ['chuzhou', 'ouyangxiu', 'zuiweng', '欧阳修谪居滁州作《送杨寘序》，借古琴宫商羽调论述“乐以治心”，令文人琴学与理学心性相通。', 'In Chuzhou, Ouyang Xiu wrote on how guqin melodies heal melancholy and cultivate the scholar’s mind.'],
        ['zhenjiang', 'shenkuo', 'mengxi', '沈括晚年居润州梦溪园撰《梦溪笔谈·乐律》，以纸人共振实验验证正声与应声，并精考唐宋燕乐二十八调。', 'At Dream Pool Garden, Shen Kuo used paper riders on strings to demonstrate acoustic resonance and analyzed Song court modes.'],
        ['beijing', 'shenkuo', 'mengxi', '沈括早年入馆阁校定乐书并实测钟律，打破历代空谈阴阳附会，将中国乐律学推向实证声学高峰。', 'Earlier court research led Shen Kuo to ground musical tuning in empirical measurement rather than numerology.']
      ]],
      ['xueyuan', '现代乐教 · 萧友梅与国立音乐院 · 1920—1940', 'Modern conservatories: Xiao Youmei (1920–1940)', [
        ['beijing', 'xiaoyoumei', 'xiaoyoumei', '1920年萧友梅获德国莱比锡音乐哲学博士归国，受蔡元培之邀主持北大音乐传习所，建立中国首个现代管弦乐队。', 'Returning with a Leipzig doctorate in 1920, Xiao Youmei led Peking University’s Music Institute and China’s first modern orchestra.'],
        ['shanghai', 'xiaoyoumei', 'xiaoyoumei', '1927年萧友梅与蔡元培在上海创办中国第一所独立高等音乐学府——国立音乐院（今上海音乐学院）。', 'In 1927 Xiao Youmei and Cai Yuanpei founded China’s first independent conservatory in Shanghai.'],
        ['shanghai', 'xiaoyoumei', 'xiaoyoumei', '萧友梅系统编著和声学、普通乐学教材并整理古乐律，培育出贺绿汀、冼星海等一代中国现代音乐栋梁。', 'His textbooks and curriculum trained the generation of modern Chinese composers including Xian Xinghai and He Luting.']
      ]],
      ['erquan', '无锡二泉 · 阿炳与抢救录音 · 1950', 'Erquan Spring: Abing’s 1950 recordings', [
        ['wuxi', 'abing', 'abing', '华彦钧（阿炳）少承无锡崇安寺雷尊殿道教音乐真传，双目失明后流落街头卖艺，以二胡与琵琶诉尽人间苍凉。', 'Trained in Daoist temple music in Wuxi, blind street musician Abing poured a lifetime of hardship into erhu and pipa improvisation.'],
        ['wuxi', 'abing', 'abing', '1950年9月音乐学家杨荫浏、曹安和专程赴无锡，以钢丝录音机为重病的阿炳抢救录下《二泉映月》等六首传世名曲。', 'In September 1950 musicologists Yang Yinliu and Cao Anhe recorded six masterpieces including Moon Reflected on Second Spring on wire tape.'],
        ['beijing', 'abing', 'abing', '三个月后阿炳病逝；《二泉映月》经中央人民广播电台传遍全国并享誉世界，成为中国民间器乐不朽象征。', 'Abing died three months later, yet his recorded melodies became immortal icons of Chinese folk music worldwide.']
      ]],
      ['guoge', '山河强音 · 从上海滩到延安窑洞 · 1935—1939', 'Voices of resistance: Shanghai to Yan’an (1935–1939)', [
        ['shanghai', 'nieer', 'guoge', '1935年春聂耳在上海为田汉歌词谱就《义勇军进行曲》，铿锵号角在救亡烽火中迅速传遍大江南北。', 'In spring 1935 Nie Er composed March of the Volunteers in Shanghai, becoming China’s rallying anthem.'],
        ['yanan', 'xianxinghai', 'guoge', '1939年春冼星海在延安鲁艺窑洞仅用六昼夜谱成《黄河大合唱》，融合传统民歌与西洋交响气魄。', 'In six days in a Yan’an cave dwelling in 1939, Xian Xinghai composed the monumental Yellow River Cantata.'],
        ['shanghai', 'xiaoyoumei', 'xiaoyoumei', '从萧友梅现代乐教奠基，到阿炳民间绝响、聂耳冼星海救亡强音，近代中国完成了古乐薪传与现代音乐的跨越。', 'From Xiao Youmei’s conservatory to Abing’s erhu and wartime anthems, modern Chinese music bridged tradition and nationhood.']
      ]]
    ],
    diancang: [
      ['tianlu', '汉代典籍 · 天禄校书与说文解字 · 前26—121', 'Han bibliography & Shuowen Jiezi (26 BCE–121 CE)', [
        ['changan', 'liuxiang', 'liuxiang', '前26年汉成帝诏刘向在长安天禄阁领校中秘藏书，撰成《别录》开创中国目录学，并编定《战国策》《说苑》。', 'In 26 BCE Liu Xiang collated the imperial library at Chang’an’s Tianlu Pavilion, founding Chinese bibliography with his Bielu.'],
        ['luoyang', 'xushen', 'xushen', '东汉许慎在洛阳广采古文经传与金石铭刻，历时二十余载撰成中国第一部系统字典《说文解字》，立540部首。', 'In Luoyang Xu Shen spent over two decades compiling Shuowen Jiezi, China’s first comprehensive character dictionary with 540 radicals.'],
        ['shaoling', 'xushen', 'xushen', '建光元年（121年）卧病召陵故里的许慎遣子许冲献《说文解字》于汉安帝，至今仍是破译甲骨金文的钥匙。', 'In 121 CE an ailing Xu Shen sent his son from Shaoling to present the completed work—still the key to decoding oracle bones today.']
      ]],
      ['tianyige', '天一与乾嘉 · 藏书楼与十三经注疏 · 1561—1820', 'Tianyi Pavilion & High Qing scholarship (1561–1820)', [
        ['ningbo', 'fanqin', 'tianyige', '明嘉靖末兵部右侍郎范钦在宁波筑天一阁藏书七万余卷，立“代不分书、书不出阁”家规，四百余年书香不绝。', 'Retired Ming minister Fan Qin built Ningbo’s Tianyi Pavilion to house 70,000 juan, preserved for over four centuries by strict family rules.'],
        ['beijing', 'jiyun', 'siku', '乾隆修《四库全书》特派专员测绘宁波天一阁建筑规制，仿建文渊、文津、文澜等南北七阁，纪昀总纂《四库全书总目》。', 'Emperor Qianlong modeled the seven imperial Siku Quanshu libraries on Tianyi Pavilion while Ji Yun directed the general catalogue.'],
        ['hangzhou', 'ruanyuan', 'ruanyuan', '阮元抚浙创办杭州诂经精舍、督粤建广州学海堂，主持校刻《十三经注疏》《皇清经解》并著金石巨著《积古斋钟鼎彝器款识》。', 'Ruan Yuan founded premier academies in Hangzhou and Guangzhou and published landmark editions of the Thirteen Classics and bronze inscriptions.']
      ]],
      ['jiagu', '甲骨惊世 · 龙骨初识与罗王之学 · 1899—1927', 'Discovery of oracle bones: Beijing to Anyang (1899–1927)', [
        ['beijing', 'wangyirong', 'wangyirong', '1899年国子监祭酒王懿荣在北京药铺“龙骨”上首辨殷商契刻文字，亲购千余片，开启震撼世界的甲骨学。', 'In 1899 Beijing scholar Wang Yirong recognized Shang dynasty script on medicinal “dragon bones,” launching oracle-bone studies.'],
        ['anyang', 'luozhenyu', 'luozhenyu', '罗振玉多方访求终探明甲骨出自河南安阳小屯殷墟，辑印《殷虚书契》，又抢救大库档案与敦煌遗书。', 'Luo Zhenyu traced the bones to Xiaotun in Anyang, published foundational rubbings, and rescued imperial archives and Dunhuang manuscripts.'],
        ['beijing', 'wangguowei', 'wangguowei', '王国维与罗振玉切磋并提出“二重证据法”，在清华园以甲骨卜辞证实《史记·殷本纪》商王世系真实可信。', 'Working closely with Luo, Wang Guowei used oracle bones to verify the Shang royal genealogy recorded in Sima Qian’s Shiji.']
      ]],
      ['yinxu', '殷墟发掘 · 董作宾与李庄灯火 · 1928—1945', 'Scientific excavation of Yinxu & Lizhuang (1928–1945)', [
        ['anyang', 'dongzuobin', 'dongzuobin', '1928年董作宾赴河南安阳小屯主持殷墟首次科学考古发掘，随后提出“十项标准”甲骨断代五期说，奠基现代甲骨学。', 'In 1928 Dong Zuobin led the first scientific excavation at Yinxu and established the five-period dating system for oracle bones.'],
        ['lizhuang', 'dongzuobin', 'dongzuobin', '抗战西迁四川宜宾李庄板栗坳，董作宾在油灯下历时数载写成《殷历谱》，重建三千年前殷商历法与年表。', 'In wartime exile at Lizhuang, Sichuan, Dong worked by oil lamp to complete his landmark chronology of the Shang calendar.'],
        ['guangzhou', 'ruanyuan', 'ruanyuan', '从阮元乾嘉金石拓片，到安阳殷墟田野科学发掘，中国古代文字与上古史研究完成了从传统金石学到现代考古学的飞跃。', 'From Ruan Yuan’s bronze rubbings to Anyang field archaeology, Chinese epigraphy evolved into modern scientific archaeology.']
      ]],
      ['hanfen', '孤岛护籍 · 涵芬楼与文献保卫战 · 1902—1958', 'Rescuing rare books: Shanghai Hanfenlou (1902–1958)', [
        ['shanghai', 'zhangyuanji', 'zhangyuanji', '张元济掌舵商务印书馆，在上海创办涵芬楼与东方图书馆，主持影印《四部丛刊》与《百衲本二十四史》，让孤本化身千百。', 'Zhang Yuanji built Shanghai’s Hanfenlou and Oriental Library, photolithographically reprinting rare classics and the Twenty-Four Histories.'],
        ['shanghai', 'zhengzhenduo', 'zhengzhenduo', '1940年上海孤岛时期，郑振铎联合张元济等组建“文献保存同志会”，冒生命危险抢购江南藏书家散出善本古籍四千余部。', 'In occupied Shanghai in 1940, Zheng Zhenduo and Zhang Yuanji risked their lives to rescue over 4,000 rare book titles from being lost abroad.'],
        ['beijing', 'zhengzhenduo', 'zhengzhenduo', '新中国成立后郑振铎出任首任国家文物局局长，将孤岛抢救的善本归藏国家图书馆，续写千年藏书护脉传奇。', 'After 1949 Zheng Zhenduo became China’s first Cultural Heritage Director, securing the rescued treasures for the National Library.']
      ]]
    ]
  };
})();
