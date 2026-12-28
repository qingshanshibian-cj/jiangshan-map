// Batch 34 lazy thematic maps: Ming Wumen & Xingling Letters + Modern Chinese Historiography & Historical Geography.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  const wp=x=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(x);
  window.ATLAS_SHIXUE={
    sources:{
      mingshi:['《明史·文苑传》','History of Ming: Literature',wiki('明史/卷287')],
      xuwei:['《明史·徐渭传》','History of Ming: Xu Wei',wiki('明史/卷288')],
      guiyouguang:['《明史·归有光传》','History of Ming: Gui Youguang',wiki('明史/卷287')],
      yuanhongdao:['《明史·袁宏道传》','History of Ming: Yuan Hongdao',wiki('明史/卷288')],
      dongqichang:['《明史·董其昌传》','History of Ming: Dong Qichang',wiki('明史/卷288')],
      chenyuan:['维基百科 · 陈垣','Wikipedia: Chen Yuan',wp('陈垣')],
      chenyinke:['维基百科 · 陈寅恪','Wikipedia: Chen Yinke',wp('陈寅恪')],
      lvsimian:['维基百科 · 吕思勉','Wikipedia: Lü Simian',wp('吕思勉')],
      qianmu:['维基百科 · 钱穆','Wikipedia: Qian Mu',wp('钱穆')],
      gujiegang:['维基百科 · 顾颉刚','Wikipedia: Gu Jiegang',wp('顾颉刚')],
      feixiaotong:['维基百科 · 费孝通','Wikipedia: Fei Xiaotong',wp('费孝通')],
      tanqixiang:['维基百科 · 谭其骧','Wikipedia: Tan Qixiang',wp('谭其骧')]
    },
    places:{
      suzhou:['江苏苏州 · 吴门文苑','Suzhou (Wumen)',120.62,31.30],
      kunshan:['江苏昆山 · 项脊轩故里','Kunshan',120.98,31.39],
      shaoxing:['浙江绍兴 · 青藤书屋','Shaoxing',120.58,30.00],
      gongan:['湖北公安 · 公安派故里','Gong’an, Hubei',112.23,30.06],
      songjiang:['上海松江 · 华亭画禅室','Songjiang (Huating)',121.23,31.03],
      beijing:['北京 · 北大清华辅仁燕京','Beijing',116.40,39.90],
      shanghai:['上海 · 复旦与光华史坛','Shanghai',121.47,31.23],
      kunming:['云南昆明 · 西南联大史学','Kunming',102.71,25.04],
      guangzhou:['广东广州 · 中山大学康乐园','Guangzhou',113.26,23.13],
      hongkong:['香港 · 新亚书院','Hong Kong',114.17,22.32],
      wujiang:['江苏吴江 · 开弦弓江村','Wujiang (Kaixiangong)',120.64,31.14]
    },
    wumen:[
      ['shenwen','1500年 · 吴门画派与明四家崛起','1500 · Rise of the Wumen School',[
        ['suzhou','shenzhou','mingshi','“明四家”之首沈周在苏州隐居不仕，开创温润苍郁的吴门画派，提携文徵明、唐寅。','Shen Zhou declined official life in Suzhou to found the luminous Wumen school and mentor Wen Zhengming and Tang Yin.'],
        ['suzhou','wenzhengming','mingshi','文徵明师承沈周，诗文书画四绝，活至九十岁领衔吴门艺坛半个世纪。','Wen Zhengming mastered poetry, prose, calligraphy and painting, leading Suzhou’s art world until age ninety.'],
        ['suzhou','tangyin','mingshi','同城唐寅在桃花坞纵笔丹青，与沈周、文徵明、仇英共铸明代艺术高峰。','Fellow Suzhou talent Tang Yin painted at Peach Blossom Cove alongside Shen and Wen.']
      ]],
      ['xiangji','1524—1565年 · 昆山项脊轩与唐宋派散文','1524–1565 · Gui Youguang’s Prose',[
        ['kunshan','guiyouguang','guiyouguang','归有光在昆山老屋写下《项脊轩志》，“庭有枇杷树，吾妻死之年所手植也”，以家常细节动人心魄。','In his tiny Kunshan study, Gui Youguang wrote Record of Xiangji Studio, turning a loquat tree into immortal grief.'],
        ['suzhou','guiyouguang','guiyouguang','八次会试落第仍于嘉定安亭江讲学二十年，力抗前后七子复古拟古，奠基桐城派远源。','Despite eight exam failures, he taught for twenty years and redirected Ming prose toward authentic feeling.'],
        ['suzhou','wenzhengming','mingshi','与此同时，晚年文徵明在苏州玉磬山房细笔写就《拙政园图》，定格江南园林清雅。','Meanwhile aging Wen Zhengming painted Humble Administrator’s Garden, defining Jiangnan elegance.']
      ]],
      ['qingteng','1560—1593年 · 绍兴青藤书屋大写意','1560–1593 · Xu Wei’s Ink Revolution',[
        ['shaoxing','xuwei','xuwei','绍兴奇才徐渭在青藤书屋挥洒泼墨《墨葡萄图》，开创中国大写意花鸟画，影响八大山人与齐白石。','In Shaoxing’s Green Vine Study, Xu Wei invented bold splashing-ink flower painting that inspired Bada Shanren and Qi Baishi.'],
        ['shaoxing','xuwei','xuwei','曾入胡宗宪幕府筹划东南抗倭，又撰杂剧《四声猿》与《南词叙录》，才情狂放不羁。','He advised Hu Zongxian against coastal pirates and wrote landmark Ming dramas and theater history.'],
        ['suzhou','guiyouguang','guiyouguang','南北文风激荡之际，江南已悄然孕育出晚明追求个性解放的思想浪潮。','Across Jiangnan, a new wave of personal authenticity was transforming late Ming letters.']
      ]],
      ['xingling','1595—1606年 · 公安派“独抒性灵”','1595–1606 · Yuan Hongdao’s Xingling Spirit',[
        ['suzhou','yuanhongdao','yuanhongdao','湖北公安人袁宏道任吴县令期间游赏虎丘西湖，提出“独抒性灵，不拘格套”，开创公安派小品文。','While magistrate in Suzhou, Yuan Hongdao championed “expressing innate spirit without rigid rules,” launching the Gong’an school.'],
        ['gongan','yuanhongdao','yuanhongdao','归乡湖北公安与兄袁宗道、弟袁中道共倡白话真情，推重《水浒传》《西厢记》与民间山歌。','Returning to Gong’an with his brothers, he praised vernacular novels and folk songs as living literature.'],
        ['shaoxing','xuwei','xuwei','正是袁宏道在绍兴偶然读到徐渭遗稿惊为天人，撰《徐文长传》使青藤画魂名扬天下。','Yuan Hongdao discovered Xu Wei’s forgotten manuscripts in Shaoxing and made his genius famous nationwide.']
      ]],
      ['huachan','1600—1636年 · 华亭画禅室与南北宗论','1600–1636 · Dong Qichang’s Art Theory',[
        ['songjiang','dongqichang','dongqichang','松江华亭董其昌在画禅室提出山水画“南北宗论”，崇尚文人水墨意趣，深远影响清代画坛三百年。','In Songjiang, Dong Qichang formulated the Northern and Southern Schools theory that shaped Qing painting for three centuries.'],
        ['suzhou','wenzhengming','mingshi','从沈周、文徵明到董其昌，明代江南书画完成了由院体向文人笔墨意境的全面跃升。','From Shen Zhou and Wen Zhengming to Dong Qichang, Ming art completed the triumph of literati ink expression.'],
        ['gongan','yuanhongdao','yuanhongdao','明清小品与书画性灵交相辉映，为近代人文精神埋下丰厚伏笔。','Late Ming essays and brushwork together left a lasting legacy of individual voice.']
      ]]
    ],
    shixue:[
      ['erchen','1925—1935年 · 北平“史学二陈”与古史辨','1925–1935 · Beijing’s Historiographical Renaissance',[
        ['beijing','chenyuan','chenyuan','陈垣在北平主持辅仁大学，精研宗教史、校勘学与避讳学，与陈寅恪并称“史学二陈”。','Chen Yuan led Fu Jen University in Beijing, pioneering textual criticism and religious history alongside Chen Yinke.'],
        ['beijing','chenyinke','chenyinke','陈寅恪任清华大学国学研究院导师，通晓二十余种古今文字，为王国维撰碑铭“独立之精神，自由之思想”。','Master of over twenty languages at Tsinghua, Chen Yinke immortalized “independent spirit and free thought.”'],
        ['beijing','gujiegang','gujiegang','顾颉刚在北大发起“古史辨”运动，1934年与谭其骧共同创办《禹贡》学会，奠基中国现代历史地理学。','Gu Jiegang launched the Doubting Antiquity movement and co-founded the Yugong Society with Tan Qixiang in 1934.']
      ]],
      ['shanghai','1923—1945年 · 吕思勉与沪上通史巨擘','1923–1945 · Lü Simian in Shanghai',[
        ['shanghai','lvsimian','lvsimian','常州史家吕思勉在上海光华大学执教并通读二十四史数遍，1923年出版中国首部白话通史《白话本国史》。','Having read the Twenty-Four Histories multiple times, Lü Simian published China’s first vernacular general history in Shanghai.'],
        ['shanghai','lvsimian','lvsimian','孤岛时期闭门著《中国通史》《先秦史》《秦汉史》等断代巨著，位列“史学四大家”。','During wartime Shanghai he wrote monumental dynastic histories, earning his place among the Four Great Historians.'],
        ['wujiang','feixiaotong','feixiaotong','青年社会学家费孝通在江苏吴江开弦弓村完成《江村经济》田野调查，走向世界人类学殿堂。','Nearby in Wujiang’s Kaixiangong village, young Fei Xiaotong conducted the fieldwork for Peasant Life in China.']
      ]],
      ['kunming','1938—1945年 · 昆明抗战烽火与《国史大纲》','1938–1945 · Wartime Kunming & Outline of National History',[
        ['kunming','qianmu','qianmu','抗战烽火中，钱穆在昆明西南联大与宜良岩泉寺写就《国史大纲》，扉页题“当对其本国已往历史略有所知，尤必附随一种对其本国已往历史之温情与敬意”。','In wartime Yunnan, Qian Mu wrote Outline of National History urging “warmth and reverence” toward China’s past.'],
        ['kunming','chenyinke','chenyinke','陈寅恪流亡昆明执教西南联大，写就《隋唐制度渊源略论稿》与《唐代政治史述论稿》两大名著。','In Kunming, Chen Yinke authored his landmark institutional and political studies of Sui–Tang China.'],
        ['kunming','feixiaotong','feixiaotong','费孝通在昆明魁阁主持社会学工作站，孕育出剖析中国基层结构的经典名著《乡土中国》。','In Kunming, Fei Xiaotong led rural fieldwork that yielded his classic analysis From the Soil.']
      ]],
      ['lingnan','1949—1969年 · 康乐园盲目著史与新亚书院','1949–1969 · Guangzhou & Hong Kong',[
        ['guangzhou','chenyinke','chenyinke','晚年双目失明、膑足卧榻的陈寅恪在广州中山大学康乐园口述八十五万字巨著《柳如是别传》。','Blind and bedridden in Guangzhou, Chen Yinke dictated his 850,000-character masterpiece Biography of Liu Rushi.'],
        ['hongkong','qianmu','qianmu','钱穆在香港深水埗筚路蓝缕创办新亚书院，以“手空空，无一物”的精神延续中华人文教育薪火。','In Hong Kong, Qian Mu founded New Asia College from scratch to sustain Chinese humanistic education.'],
        ['beijing','chenyuan','chenyuan','陈垣任北京师范大学校长至九十一岁高龄，桃李满门，见证中国史学代代相传。','Chen Yuan served as President of Beijing Normal University until ninety-one, mentoring generations of historians.']
      ]],
      ['dituji','1955—1987年 · 谭其骧与八卷《中国历史地图集》','1955–1987 · Tan Qixiang’s Historical Atlas of China',[
        ['shanghai','tanqixiang','tanqixiang','1955年起谭其骧在复旦大学领衔全国百余位学者历时三十年编绘八卷本《中国历史地图集》，考定七万余古地名。','Starting in 1955 at Fudan University, Tan Qixiang led over a hundred scholars for thirty years to map 70,000 historical place names.'],
        ['beijing','gujiegang','gujiegang','早年创立《禹贡》学会的顾颉刚与主持标点《二十四史》的学者们，为历史地图考订提供坚实文献底座。','Gu Jiegang’s Yugong Society and the modern punctuated Twenty-Four Histories provided the textual bedrock for historical cartography.'],
        ['beijing','feixiaotong','feixiaotong','费孝通晚年奔走大江南北提出“中华民族多元一体格局”，与《中国历史地图集》共同照亮当代读史视野。','Fei Xiaotong’s “pluralistic unity of the Chinese nation” and Tan Qixiang’s atlas together illuminate modern Chinese historical geography.']
      ]]
    ]
  };
})();
