// Batch 31 lazy thematic maps: Jin–Southern Dynasties Literature & Art + Feishui & Sui Unification.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  window.ATLAS_LIUCHAOSUI={
    sources:{
      jinshu:['《晋书》','Book of Jin',wiki('晉書/卷054')],
      zhanghua:['《晋书·张华传》','Book of Jin: Zhang Hua',wiki('晉書/卷036')],
      panyue:['《晋书·潘岳传》','Book of Jin: Pan Yue',wiki('晉書/卷055')],
      zuti:['《晋书·祖逖传》','Book of Jin: Zu Ti',wiki('晉書/卷062')],
      liukun:['《晋书·刘琨传》','Book of Jin: Liu Kun',wiki('晉書/卷062')],
      xiean:['《晋书·谢安传》','Book of Jin: Xie An',wiki('晉書/卷079')],
      songshu:['《宋书·武帝本纪》','Book of Song: Emperor Wu',wiki('宋書/卷01')],
      lidai:['《历代名画记》','Record of Famous Painters',wiki('歷代名畫記/卷第七')],
      suishu:['《隋书·韩擒虎传》','Book of Sui: Han Qinhu',wiki('隋書/卷52')],
      tangshu:['《旧唐书·虞世南传》','Old Book of Tang: Yu Shinan',wiki('舊唐書/卷72')]
    },
    places:{
      luoyang:['河南洛阳 · 西晋太康文坛','Luoyang',112.64,34.73],
      huating:['上海松江 · 华亭鹤唳','Huating (Songjiang)',121.23,31.03],
      kuaiji:['浙江绍兴 · 东山与兰亭','Kuaiji (Shaoxing)',120.58,30.00],
      jiankang:['江苏南京 · 六朝建康','Jiankang (Nanjing)',118.80,32.06],
      yongjia:['浙江温州 · 永嘉山水','Yongjia (Wenzhou)',120.65,28.02],
      changan:['陕西西安 · 隋唐长安','Chang’an',108.94,34.26],
      jinyang:['山西太原 · 晋阳孤城','Jinyang (Taiyuan)',112.55,37.87],
      jingkou:['江苏镇江 · 京口北府','Jingkou (Zhenjiang)',119.45,32.20],
      qiaocheng:['安徽亳州 · 祖逖谯城','Qiao (Bozhou)',115.78,33.85],
      feishui:['安徽寿县 · 淝水古战场','Feishui (Shouxian)',116.79,32.58]
    },
    wenxin:[
      ['taikang','290年 · 太康文坛与《博物志》','290 · Taikang Letters & Zhang Hua',[
        ['luoyang','zhanghua','zhanghua','西晋司空张华在洛阳著《博物志》，奖掖陆机、陆云等江南才俊，成为太康文坛盟主。','Statesman Zhang Hua compiled the Bowuzhi in Luoyang and championed southern literary talents.'],
        ['luoyang','luji','jinshu','陆机自吴入洛，撰中国首篇系统创作论《文赋》，提出“诗缘情而绮靡”。','Arriving from Wu, Lu Ji authored the Rhapsody on Literature, pioneering systematic literary theory.'],
        ['luoyang','panyue','panyue','潘岳以《悼亡诗》《西征赋》闻名洛阳，与陆机并称“潘江陆海”。','Pan Yue’s elegies and prose earned him twin renown with Lu Ji as “Pan’s river and Lu’s sea.”']
      ]],
      ['erlu','300年 · 二陆入洛与华亭鹤唳','300 · The Two Lu Brothers',[
        ['huating','luji','jinshu','陆机早年居松江华亭谷苦读十年，后卷入八王之乱临刑叹“华亭鹤唳，岂可复闻乎”。','Lu Ji spent a decade studying in Huating before his tragic sigh for its cranes at execution.'],
        ['luoyang','luyun','jinshu','弟陆云以清省书论与兄陆机切磋文艺，兄弟同罹八王之乱，成为西晋文坛最痛之叹。','Younger brother Lu Yun championed crisp clarity in letters before sharing Lu Ji’s tragic fate.'],
        ['luoyang','zhanghua','zhanghua','张华在八王之乱中死难，洛阳太康文坛随之凋零，文脉逐渐南渡江左。','Zhang Hua’s death in the War of the Eight Princes shattered the Luoyang literary circle.']
      ]],
      ['dongshan','360年 · 东山雅集与江左风流','360 · Eastern Mountain & Jiangnan',[
        ['kuaiji','xiean','xiean','谢安高卧会稽东山二十年，与王羲之、孙绰游赏山水，留下“东山再起”典故。','Xie An lived in cultured retirement at Mount Dong near Shaoxing before answering the call to statecraft.'],
        ['kuaiji','wangxizhi','xiean','王羲之与谢安等雅集会稽兰亭，一卷《兰亭集序》定格东晋士林审美巅峰。','Wang Xizhi joined Xie An in Shaoxing, where the Orchid Pavilion Preface crowned Jin calligraphy.'],
        ['jiankang','gukaizhi','lidai','顾恺之在建康提出“以形写神”，为东晋人物画确立传神理论。','Gu Kaizhi articulated “capturing spirit through form” in Jiankang, transforming figure painting.']
      ]],
      ['dianjing','520年 · 梁代安乐寺画龙点睛','520 · Painting the Dragon’s Eyes',[
        ['jiankang','zhangsengyou','lidai','梁代大画家张僧繇在建康安乐寺壁绘四龙，点睛二龙即破壁飞去，“画龙点睛”传颂千古。','Zhang Sengyou painted four dragons at Anle Temple in Jiankang; dotting two eyes brought them to life.'],
        ['jiankang','shenyue','lidai','同时代建康文坛由沈约等倡导四声八病，推动诗歌迈向格律新纪元。','In the same capital, Shen Yue’s tonal prosody prepared the way for regulated Tang verse.'],
        ['yongjia','xielingyun','lidai','早一步的谢灵运以永嘉山水诗开启模山范水传统，与南朝丹青相互辉映。','Earlier, Xie Lingyun’s Yongjia nature poems had already awakened Chinese landscape aesthetics.']
      ]],
      ['lingyan','630年 · 隋唐之际的书坛清流','630 · From Six Dynasties to Early Tang',[
        ['jiankang','yushinan','tangshu','虞世南早年在江南师承智永习王羲之笔法，尽得六朝书艺正脉。','Yu Shinan learned Wang Xizhi’s brushwork from monk Zhiyong in the south, carrying Six Dynasties elegance northward.'],
        ['changan','yushinan','tangshu','入唐后任弘文馆学士，书《孔子庙堂碑》列初唐四大书家，为唐太宗称“五绝”。','In Tang Chang’an, Yu Shinan became one of the Four Great Calligraphers and a famed royal counselor.'],
        ['changan','lishimin','tangshu','唐太宗重用虞世南等南朝旧臣，使江左文脉与关陇武功汇为盛唐气象。','Emperor Taizong prized Yu Shinan, fusing southern literary refinement with northern vigor.']
      ]]
    ],
    feishui:[
      ['wenji','313年 · 闻鸡起舞与中流击楫','313 · Northern Dreams of Zu Ti & Liu Kun',[
        ['jinyang','liukun','liukun','西晋末刘琨孤守并州晋阳十年，枕戈待旦，以《扶风歌》抒发悲壮爱国情怀。','Liu Kun defended isolated Jinyang for a decade, sleeping on his spear and composing heroic verse.'],
        ['jingkou','zuti','zuti','祖逖自京口率部渡江北伐，中流击楫誓言“不能清中原而复济者，有如大江”。','Crossing the Yangtze from Jingkou, Zu Ti struck his oar midstream and swore to recover the north.'],
        ['qiaocheng','zuti','zuti','祖逖以谯城为据点收复黄河以南大片失地，成为东晋北伐精神象征。','Operating from Qiao, Zu Ti recovered vast territories south of the Yellow River.']
      ]],
      ['feishui','383年 · 淝水之战与北府兵','383 · The Battle of Feishui',[
        ['jiankang','xiean','xiean','前秦苻坚百万大军南下，宰相谢安在建康镇定围棋赌墅，运筹全局稳住人心。','As Former Qin’s vast army marched south, Chancellor Xie An kept Jiankang calm over a game of Go.'],
        ['feishui','xiexuan','xiean','谢玄率八万北府兵迎战淝水，趁秦军后撤一举击溃，留下“风声鹤唳、草木皆兵”千古奇胜。','Xie Xuan led 80,000 Beifu troops to shatter the Qin host at Feishui in one of China’s greatest upsets.'],
        ['jingkou','xiexuan','xiean','谢玄早年在京口招募北方流民组建精锐北府兵，成为东晋立国与刘裕崛起的军事根基。','The elite Beifu army Xie Xuan had forged at Jingkou saved Eastern Jin and reshaped southern politics.']
      ]],
      ['beifa','417年 · 刘裕北伐收复洛阳长安','417 · Liu Yu’s Northern Expeditions',[
        ['jingkou','liuyu','songshu','出身京口北府兵的刘裕起兵讨平桓玄、灭南燕，终结东晋百年门阀乱局。','Rising from Jingkou’s Beifu ranks, Liu Yu crushed usurpers and conquered Southern Yan.'],
        ['luoyang','liuyu','songshu','义熙十二年刘裕率师北伐收复洛阳，遣王镇恶水陆并进直指关中。','In 416–417 Liu Yu recovered Luoyang and drove deep into the Wei River valley.'],
        ['changan','liuyu','songshu','417年攻灭后秦收复长安，实现南朝唯一一次光复两京壮举，420年代晋建刘宋。','Capturing Chang’an in 417, he achieved the southern dynasties’ sole recovery of both ancient capitals before founding Liu Song.']
      ]],
      ['dujiang','589年 · 韩擒虎渡江灭陈一统','589 · Han Qinhu Crosses the Yangtze',[
        ['feishui','hanqinhu','suishu','隋开皇八年，大将韩擒虎自庐州寿春一线率五百精骑夜渡长江采石矶，直扑陈都。','In 589 Sui general Han Qinhu led five hundred crack horsemen across the Yangtze at night.'],
        ['jiankang','hanqinhu','suishu','韩擒虎率先攻入建康朱雀门俘获陈后主，一举结束自西晋永嘉以来近三百年南北分裂。','Breaking through Jiankang’s Vermilion Bird Gate, he captured the Chen emperor and ended three centuries of division.'],
        ['changan','hanqinhu','suishu','凯旋长安封上柱国，后世民间传说其为“阎罗王”，足见威名赫赫。','Honored in Chang’an, his legendary austerity later inspired folklore naming him Judge of the Underworld.']
      ]],
      ['yitong','589—638年 · 江南文脉汇入大唐','589–638 · Cultural Unification',[
        ['jiankang','yushinan','tangshu','陈亡之后，虞世南等江南名士北上入隋，把六朝书画、诗律与礼乐带回中原。','After Chen’s fall, southern luminaries like Yu Shinan carried Six Dynasties culture north.'],
        ['changan','yushinan','tangshu','贞观年间虞世南以德行、忠直、博学、文辞、书翰五绝辅佐太宗，见证南北文明彻底融合。','Serving Emperor Taizong in Chang’an, Yu Shinan embodied the full fusion of northern and southern traditions.'],
        ['changan','lishimin','tangshu','历经三百年分裂、淝水鏖战与大隋一统，华夏终于在长安迎来开放包容的盛唐时代。','After three centuries of division and Sui reunification, Chang’an ushered in the cosmopolitan Tang golden age.']
      ]]
    ]
  };
})();
