// Batch 37 lazy thematic maps: Han Governance & Frontier Loyalty + Eastern Han–Wei–Jin Scholarship & Xuanxue.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  window.ATLAS_HANJIN={
    sources:{
      caoshen:['《史记·曹相国世家》','Shiji: Chancellor Cao Shen',wiki('史記/卷054')],
      lujia:['《史记·郦生陆贾列传》','Shiji: Lu Jia',wiki('史記/卷097')],
      zhouyafu:['《史记·绛侯周勃世家》','Shiji: Zhou Yafu',wiki('史記/卷057')],
      jian:['《史记·汲郑列传》','Shiji: Ji An',wiki('史記/卷120')],
      sang:['《史记·平准书》与《汉书·食货志》','Shiji & Book of Han: Sang Hongyang',wiki('漢書/卷024下')],
      huoguang:['《汉书·霍光金日磾传》','Book of Han: Huo Guang',wiki('漢書/卷068')],
      geng:['《后汉书·耿弇列传（附耿恭）》','Book of Later Han: Geng Yan & Geng Gong',wiki('後漢書/卷19')],
      luzhi:['《后汉书·卢植列传》','Book of Later Han: Lu Zhi',wiki('後漢書/卷64')],
      liuhui:['《晋书·律历志》与《九章算术注》','Book of Jin & Nine Chapters Commentary',wiki('晉書/卷016')],
      wangbi:['《三国志·钟会传》裴注引《王弼传》','Records of the Three Kingdoms: Wang Bi',wiki('三國志/卷28')],
      guopu:['《晋书·郭璞传》','Book of Jin: Guo Pu',wiki('晉書/卷072')]
    },
    places:{
      changan:['陕西西安 · 西汉长安','Chang’an (Xi’an)',108.94,34.26],
      linzi:['山东淄博 · 齐都临淄','Linzi (Zibo)',118.31,36.82],
      panyu:['广东广州 · 南越番禺','Panyu (Guangzhou)',113.26,23.13],
      xuzhou:['江苏徐州 · 彭城下邑前线','Xuzhou (Xiayi front)',117.18,34.26],
      xingyang:['河南荥阳 · 河南官仓','Xingyang (Henan)',113.38,34.79],
      huaiyang:['河南周口 · 淮阳郡治','Huaiyang (Zhoukou)',114.88,33.73],
      shule:['新疆奇台 · 车师后部疏勒城','Shule Garrison (Qitai)',89.59,44.02],
      yumenguan:['甘肃敦煌 · 汉玉门关','Yumen Pass (Dunhuang)',93.86,40.35],
      luoyang:['河南洛阳 · 东汉曹魏洛阳','Luoyang',112.45,34.62],
      zhuozhou:['河北涿州 · 幽州涿郡','Zhuozhou (Hebei)',115.97,39.49],
      guangzong:['河北威县 · 东汉广宗','Guangzong (Hebei)',115.26,36.98],
      zichuan:['山东淄博 · 齐鲁淄乡','Zichuan (Shandong)',117.97,36.64],
      wenxi:['山西闻喜 · 河东闻喜','Wenxi (Shanxi)',111.22,35.36],
      jiankang:['江苏南京 · 东晋建康','Jiankang (Nanjing)',118.80,32.06]
    },
    hanfeng:[
      ['hanchu','前196—前190年 · 两使南越与萧规曹随','196–190 BCE · Nanyue Diplomacy & Daoist Governance',[
        ['panyu','lujia','lujia','陆贾奉汉高祖、汉文帝之命两度南下番禺，以礼义说服赵佗去帝称臣，兵不血刃稳固岭南。','Twice dispatched to Panyu, Lu Jia persuaded Zhao Tuo to submit without war, securing Lingnan for Han.'],
        ['linzi','caoshen','caoshen','曹参相齐九年师从盖公行黄老清静之术，齐地大治，为汉初与民休息树立样板。','Serving nine years in Linzi, Cao Shen governed Qi through Huang-Lao restraint, bringing lasting peace.'],
        ['changan','caoshen','caoshen','前193年曹参代萧何为汉相国，举事无所变更，留下“萧规曹随”的治国典范。','Succeeding Xiao He in Chang’an, Cao Shen preserved his laws intact—coining “Xiao’s rules, Cao’s continuity.”']
      ]],
      ['xiliu','前158—前154年 · 细柳军威与平定七国之乱','158–154 BCE · Xiliu Camp & Seven States Rebellion',[
        ['changan','zhouyafu','zhouyafu','匈奴入边之际，周亚夫屯军长安细柳营，汉文帝亲劳军亦须按辔徐行，叹曰“此真将军矣”。','At Xiliu Camp outside Chang’an, Zhou Yafu enforced iron discipline even for Emperor Wen, hailed as a “true general.”'],
        ['xuzhou','zhouyafu','zhouyafu','前154年吴楚七国叛乱，周亚夫任太尉坚壁不出、遣轻骑截断敌军粮道，仅三月即平定叛乱。','During the 154 BCE Seven States revolt, Zhou Yafu cut off rebel supply lines near Xuzhou to end the war in three months.'],
        ['changan','zhouyafu','zhouyafu','晚年因刚直谏阻废太子与封降王忤逆汉景帝，终遭罗织下狱绝食而逝，令人扼腕。','His unbending candor later alienated Emperor Jing, ending in imprisonment and a tragic hunger strike.']
      ]],
      ['yantie','前135—前81年 · 汲黯直谏与桑弘羊盐铁之辩','135–81 BCE · Ji An’s Candor & Salt-Iron Debate',[
        ['xingyang','jian','jian','汲黯奉使视河南水灾，见百姓流离毅然“矫诏发河南仓”赈饥，返京请罪反得武帝赦免。','Witnessing famine in Henan, Ji An forged an imperial order to open state granaries before turning himself in.'],
        ['changan','sanghongyang','sang','桑弘羊任大司农推行盐铁官营、均输平准，前81年盐铁会议舌战儒生六十余人，成就经济史名著《盐铁论》。','Sang Hongyang engineered state salt-iron monopolies and defended fiscal centralization in the famous 81 BCE Salt and Iron Debates.'],
        ['huaiyang','jian','jian','汲黯以“社稷之臣”自守，晚年出守淮阳卧治十余年政清民安，与桑弘羊构成汉武盛世一体两面。','Exiled to govern Huaiyang, Ji An brought quiet prosperity—forming a vivid counterpoint to Sang Hongyang’s activist state.']
      ]],
      ['qilin','前87—前68年 · 霍光托孤与昭宣中兴','87–68 BCE · Huo Guang & the Zhao–Xuan Revival',[
        ['changan','huoguang','huoguang','前87年霍光受汉武帝画《周公负成王朝诸侯图》托孤，辅佐汉昭帝轻徭薄赋、与民休息。','Entrusted with the boy Emperor Zhao in 87 BCE, Huo Guang eased taxes and revived the exhausted Han realm.'],
        ['changan','huoguang','huoguang','前74年霍光果断废黜荒唐的昌邑王刘贺，迎立流落民间的汉宣帝刘询，奠定“昭宣中兴”。','In 74 BCE he deposed the reckless Liu He and enthroned Emperor Xuan, launching the Zhao–Xuan golden age.'],
        ['changan','suwu','huoguang','汉宣帝甘露三年绘麒麟阁十一功臣像，霍光不书名而独称“大司马大将军博陆侯姓霍氏”，位居第一。','Emperor Xuan placed Huo Guang first among the Eleven Heroes of Qilin Pavilion alongside loyal envoy Su Wu.']
      ]],
      ['yumen','29—76年 · 耿弇平齐与耿恭十三将士归玉门','29–76 CE · Geng Yan & the Thirteen Returning to Yumen',[
        ['linzi','gengyan','geng','建武五年耿弇声东击西、负伤督战大破张步平定齐地，光武帝盛赞“有志者事竟成也”。','In 29 CE Geng Yan fought wounded at Linzi to pacify Qi, earning Emperor Guangwu’s maxim “Where there is a will, there is a way.”'],
        ['shule','genggong','geng','永平十八年耿恭孤守车师后部疏勒城（今新疆奇台），断水之际整衣拜井飞泉涌出，煮铠弩食筋革绝不降敌。','Cut off from water in Shule Garrison (modern Qitai), Geng Gong prayed at a dry well until water gushed forth and held out against siege.'],
        ['yumenguan','genggong','geng','建初元年残部突围血战风雪，抵玉门关时仅存十三人衣屦穿决，史称“十三将士归玉门”。','Fighting through blizzards and ambushes in 76 CE, only thirteen ragged survivors reached Yumen Pass—an immortal emblem of frontier loyalty.']
      ]]
    ],
    weijin:[
      ['zhuojun','175—192年 · 涿郡讲经与洛阳斥董卓','175–192 CE · Lu Zhi: Scholar, Teacher & Statesman',[
        ['zhuozhou','luzhi','luzhi','卢植与郑玄同出马融门下，返涿郡设馆讲经，少年刘备与公孙瓒皆曾执弟子礼受业。','A fellow disciple of Zheng Xuan under Ma Rong, Lu Zhi taught classics in Zhuozhou to young Liu Bei and Gongsun Zan.'],
        ['guangzong','luzhi','luzhi','中平元年卢植率军连破黄巾、围张角于广宗，因拒贿小黄门左丰反遭诬陷槛车征还。','After pinning down Zhang Jue at Guangzong in 184 CE, Lu Zhi was framed and recalled for refusing to bribe a court eunuch.'],
        ['luoyang','luzhi','luzhi','189年董卓大会百官欲废少帝，满座噤声唯卢植独起抗辩，以儒者铁骨保全东汉最后清议。','When Dong Zhuo threatened to depose the emperor in 189 CE, Lu Zhi stood alone in court to defy him.']
      ]],
      ['geyuan','263年 · 刘徽《九章算术注》与割圆术','263 CE · Liu Hui’s Commentary & Circle-Cutting Method',[
        ['zichuan','liuhui','liuhui','三国曹魏数学家刘徽（传统多考为齐鲁淄乡人）自幼研习《九章算术》，立志为古典算学补齐严密证明。','Cao Wei mathematician Liu Hui—traditionally linked to Shandong’s Zixiang—set out to give China’s mathematical canon rigorous proofs.'],
        ['luoyang','liuhui','liuhui','景元四年（263年）成《九章算术注》，创“割圆术”以极限思想算得圆周率3.1416（徽率），启迪祖冲之。','In 263 CE he completed his landmark commentary, inventing the circle-cutting limit method to derive pi = 3.1416.'],
        ['luoyang','liuhui','liuhui','又撰《海岛算经》系统总结重差测高望远之术，将中国古代几何学与测量学推向高峰。','His Sea Island Mathematical Manual perfected double-difference surveying for measuring distant heights and depths.']
      ]],
      ['zhengshi','244—249年 · 王弼正始玄风与“得意忘象”','244–249 CE · Wang Bi & Zhengshi Xuanxue',[
        ['luoyang','wangbi','wangbi','少年王弼诣洛阳拜见何晏，剖析《老子》“以无为本”，何晏叹曰“若斯人可与论天人之际矣”。','In his late teens Wang Bi astounded He Yan in Luoyang with his metaphysical reading of the Laozi.'],
        ['luoyang','wangbi','wangbi','二十余岁即著成《老子注》《周易注》，倡“得象忘言，得意忘象”，彻底革新汉代繁琐象数之学。','Still in his early twenties, he wrote epoch-making commentaries on the Book of Changes and Laozi, launching Wei–Jin Xuanxue.'],
        ['luoyang','wangbi','wangbi','正始十年（249年）秋染疠疾卒于洛阳，年仅二十四岁，却以思想光芒照亮整个魏晋南北朝。','Dying of illness at twenty-four in 249 CE, Wang Bi left an intellectual legacy that reshaped six centuries of Chinese thought.']
      ]],
      ['youxian','307—324年 · 郭璞注经江东与《游仙诗》','307–324 CE · Guo Pu’s Commentaries & Poetic Courage',[
        ['wenxi','guopu','guopu','河东闻喜名士郭璞预见永嘉乱局，护亲友南渡长江，将中原博学训诂之风带入江左。','Foreseeing the collapse of Western Jin, Guo Pu guided his kin south from Wenxi to preserve classical learning in Jiangnan.'],
        ['jiankang','guopu','guopu','寓居建康期间先后完成《尔雅注》《山海经注》《方言注》并赋《江赋》《游仙诗》，文名冠绝东晋初年。','In Jiankang he authored authoritative commentaries on the Erya and Classic of Mountains and Seas alongside dazzling poetry.'],
        ['jiankang','guopu','guopu','324年权臣王敦举兵叛乱，郭璞直言卜凶怒斥叛逆，从容赴难于建康南冈，尽显士人风骨。','When warlord Wang Dun rebelled in 324 CE, Guo Pu openly prophesied his ruin and met execution with calm defiance.']
      ]],
      ['fenggu','跨代合观 · 从西汉风骨到魏晋文心','Across Eras · From Han Integrity to Wei–Jin Mind',[
        ['changan','lujia','lujia','从陆贾《新语》“马上得之不可马上治之”到汲黯直谏，奠定了两汉士大夫以道抗势的精神底色。','From Lu Jia’s counsel against ruling by force to Ji An’s fearless candor, Han statesmen set the standard of moral courage.'],
        ['luoyang','wangbi','wangbi','到东汉卢植抗董卓、曹魏刘徽穷算理与王弼启玄风，中国学术在乱世中完成从经学向理性的跃迁。','Through Lu Zhi, Liu Hui and Wang Bi, Chinese learning pivoted from scholastic commentary toward mathematical proof and philosophical inquiry.'],
        ['jiankang','guopu','guopu','东晋郭璞兼通训诂、山水诗赋与节操，与王羲之、陶渊明共同绘就魏晋风度的璀璨长卷。','In Jiankang, Guo Pu united philology, visionary verse and civic courage—bridging Han scholarship and Eastern Jin brilliance.']
      ]]
    ]
  };
})();
