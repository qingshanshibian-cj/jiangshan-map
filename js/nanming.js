// Southern Ming interactive map specials:
// 1) 《南明山河流亡图》 (?nanming=...) — layered by rival/successive Southern Ming courts without fabricating a single escape track.
// 2) 《海上明月·郑成功与台湾》 (?taiwan=...) — phased maritime & Taiwan campaign with Ming-Zheng and Dutch VOC cross-checks.
window.ATLAS_NANMING=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const sources={
    m118:['《明史》卷一一八·诸王传三','Ming history 118',wiki+'明史/卷118'],
    m120:['《明史》卷一二〇·诸王传五','Ming history 120',wiki+'明史/卷120'],
    m280:['《明史》卷二八〇·瞿式耜传','Ming history 280',wiki+'明史/卷280'],
    q224:['《清史稿》卷二二四·郑成功传','Qing history 224',wiki+'清史稿/卷224'],
    xt11:['《小腆纪年附考》卷十一','Xiaotian jinian 11',wiki+'小腆紀年/卷11'],
    xt12:['《小腆纪年附考》卷十二','Xiaotian jinian 12',wiki+'小腆紀年/卷12'],
    xt13:['《小腆纪年附考》卷十三','Xiaotian jinian 13',wiki+'小腆紀年/卷13'],
    xt18:['《小腆纪年附考》卷十八','Xiaotian jinian 18',wiki+'小腆紀年/卷18'],
    xt19:['《小腆纪年附考》卷十九','Xiaotian jinian 19',wiki+'小腆紀年/卷19'],
    xt20:['《小腆纪年附考》卷二十','Xiaotian jinian 20',wiki+'小腆紀年/卷20'],
    hs:['阮旻锡《海上见闻录》','Haishang Jianwenlu',wiki+'海上見聞錄'],
    cz:['杨英《从征实录》','Congzheng Shilu',wiki+'從征實錄'],
    dpm:['故宫博物院《郑成功》','Palace Museum: Zheng Chenggong','https://www.dpm.org.cn/lemmas/242403.html'],
    voc:['荷兰东印度公司《热兰遮城日志》释译','Zeelandia Dagregisters (VOC)','https://zh.wikipedia.org/wiki/%E7%86%B1%E8%98%AD%E9%81%AE%E5%9F%8E%E6%97%A5%E8%AA%8C']
  };
  const places={
    nanjing:['南京','Nanjing',118.80,32.05],
    yangzhou:['扬州','Yangzhou',119.43,32.40],
    wuhu:['芜湖·太平','Wuhu & Taiping',118.38,31.33],
    shaoxing:['绍兴（鲁监国）','Shaoxing (Prince of Lu)',120.58,30.00],
    fuzhou:['福州（天兴府）','Fuzhou (Longwu court)',119.30,26.08],
    tingzhou:['汀州（今长汀）','Tingzhou (Changting)',116.36,25.84],
    guangzhou:['广州（绍武）','Guangzhou (Shaowu court)',113.26,23.13],
    zhaoqing:['肇庆','Zhaoqing',112.46,23.05],
    guilin:['桂林','Guilin',110.29,25.27],
    nanning:['南宁','Nanning',108.37,22.82],
    anlong:['安龙（安隆所）','Anlong',105.44,25.10],
    hengyang:['衡阳','Hengyang',112.57,26.89],
    kunming:['昆明（云南府）','Kunming',102.71,25.04],
    ava:['缅甸阿瓦一带','Ava / Sagaing (Burma)',96.00,21.85],
    mengla:['勐腊（磨盘山外）','Mengla (border)',101.56,21.48],
    nanan:['泉州南安','Nan’an, Quanzhou',118.38,24.96],
    xiamen:['厦门（思明州）','Xiamen (Siming)',118.08,24.45],
    jinmen:['金门（料罗湾）','Kinmen (Liaoluo Bay)',118.42,24.42],
    zhoushan:['舟山·浙东海面','Zhoushan waters',122.20,30.01],
    zhenjiang:['镇江·瓜洲','Zhenjiang & Guazhou',119.45,32.20],
    penghu:['澎湖','Penghu Islands',119.57,23.57],
    luermen:['鹿耳门（台南安南）','Lu’ermen (Tainan)',120.13,23.02],
    chikan:['普罗民遮城（赤崁）','Fort Provintia (Chikan)',120.20,22.997],
    zeelandia:['热兰遮城（安平）','Fort Zeelandia (Anping)',120.16,23.001],
    xingan:['新港社等平埔诸社','Sinkan & Pingpu villages',120.28,23.06]
  };
  const nanming=[
    ['hongguang','弘光朝 · 南京与江防（1644—1645）','Hongguang court · Nanjing (1644–1645)',[
      ['nanjing','hongguang','m120','1644年五月，福王朱由崧在南京即位，诏以次年为弘光元年。南都承继明朝六部与留都旧署，却受制于江北四镇分驻与朝堂党争。','In lunar month 5 of 1644 Zhu Yousong ascended the throne in Nanjing; the Hongguang era began in 1645 amid factionalism and four unruly northern garrisons.'],
      ['yangzhou','shikefa','xt11','1645年四月，清军多铎部南下围攻扬州，江北督师史可法殉难。扬州失守后长江北岸门户洞开。','Qing forces under Dodo took Yangzhou in month 4 of 1645, where Shi Kefa died defending the northern approach to the Yangtze.'],
      ['wuhu','hongguang','m120','五月清军渡江，弘光帝出走芜湖、太平一带，寻被执北上，次年遇害。南京弘光政权仅存一年，并未延续为后来的闽粤行朝。','Crossing the Yangtze in month 5, Qing troops captured the fleeing Hongguang emperor near Wuhu and Taiping; the Nanjing court ended separately from later southern regimes.']]],
    ['longwu','隆武与鲁监国 · 闽浙并立（1645—1646）','Longwu & Prince of Lu · parallel courts (1645–1646)',[
      ['fuzhou','longwu','xt11','1645年闰六月，唐王朱聿键在福州即位，改元隆武，升福州为天兴府。政权军政高度倚重郑芝龙集团，图谋出仙霞关北伐。','In intercalary month 6 of 1645 Zhu Yujian acceded as the Longwu emperor in Fuzhou, relying heavily on Zheng Zhilong’s maritime forces.'],
      ['shaoxing','zhanghuangyan','xt11','几乎同时（1645年闰六月），鲁王朱以海在浙东绍兴监国，张煌言、黄宗羲等赴义。闽、浙两政权并立互不相统，不可合并为单一路线。','In the same month Prince of Lu Zhu Yihai assumed regency at Shaoxing in Zhejiang; the Fujian and Zhejiang courts overlapped as rivals rather than one continuous line.'],
      ['tingzhou','longwu','xt12','1646年八月，郑芝龙撤仙霞关守兵后清军入闽，隆武帝西走汀州（今福建长汀），遭追兵俘获遇害。鲁监国亦于是年夏自绍兴退入浙东海岛。','After Zheng Zhilong withdrew passes in 1646, Qing troops entered Fujian; the Longwu emperor fled west to Tingzhou (Changting) and died after capture.']]],
    ['yuegui','绍武与永历初立 · 粤桂并立（1646—1648）','Shaowu & early Yongli · rival courts (1646–1648)',[
      ['zhaoqing','yongli','m120','1646年十月，桂王朱由榔在广东肇庆监国，十一月称帝，以次年为永历元年。瞿式耜等力主留守粤桂。','In late 1646 Zhu Youlang assumed regency and then the imperial title at Zhaoqing, proclaiming the Yongli era for 1647.'],
      ['guangzhou','yongli','xt12','同月（1646年十一月），隆武帝弟朱聿鐭在广州称帝，改元绍武，与肇庆永历朝廷兵戎相见。十二月清军突袭破广州，绍武政权历四十日即亡。','In the same month Longwu’s brother Zhu Yuyue proclaimed the Shaowu court in Guangzhou; the two Ming courts clashed until Qing troops captured Guangzhou forty days later.'],
      ['guilin','qushisi','m280','清军西进广东后，永历帝移驻桂林、全州、武冈间。1647至1648年，瞿式耜留守桂林，与焦琏屡退清军，稳住西南半壁。','While the court shifted across Guangxi and Hunan, Qu Shisi held Guilin in 1647–1648 against repeated Qing assaults.']]],
    ['daxi','桂林殉城与联明抗清（1650—1656）','Guilin’s fall & the southwest alliance (1650–1656)',[
      ['guilin','qushisi','m280','1650年十一月，清定南王孔有德攻破桂林，瞿式耜与张同敞端坐署中不屈被执，次年（顺治七年闰十一月十七日，公历1651年1月）就义。','When Kong Youde took Guilin in late 1650, Qu Shisi and Zhang Tongchang stayed in office, were captured, and were executed in January 1651.'],
      ['nanning','yongli','xt18','桂林、广州相继失守后，永历帝退入广西南宁，寻于1652年应孙可望之请移驻贵州安隆所（改名安龙府）。','After Guilin and Guangzhou fell, the Yongli court withdrew to Nanning before relocating to Anlong in Guizhou in 1652.'],
      ['hengyang','lidingguo','xt18','1652年大西军余部联明抗清，李定国率军北出桂林、衡阳，连毙清定南王孔有德、敬谨亲王尼堪，“两蹶名王”震动天下。','Allied with Yongli in 1652, former Great West general Li Dingguo drove north through Guilin to Hengyang, killing Qing commanders Kong Youde and Nikan.'],
      ['anlong','sunkewang','xt18','1652至1656年永历帝居贵州安龙，受制于秦王孙可望；1656年李定国奉永历帝西迁昆明，次年孙可望降清并献云贵虚实。','From 1652 to 1656 Yongli lived under Sun Kewang’s surveillance at Anlong until Li Dingguo escorted him to Kunming in 1656, after which Sun defected to Qing.']]],
    ['burma','昆明至缅甸 · 永历终局（1658—1662）','Kunming to Burma · final years (1658–1662)',[
      ['kunming','yongli','xt19','1658年底清军三路入滇，永历帝撤离昆明西奔腾越，翌年春入缅甸，居咒水城（阿瓦江畔）。','As three Qing armies entered Yunnan in late 1658, the Yongli court evacuated Kunming and crossed into Burma in early 1659.'],
      ['ava','yongli','xt20','1661年（永历十五年）七月，缅甸发生咒水之难，随行文武多遇害；十二月吴三桂进兵阿瓦，缅王交出永历帝。坐标按今曼德勒阿瓦故城概示。','In 1661 Burmese troops massacred court officials near Ava; when Wu Sangui marched to the Irrawaddy in winter, the Burmese king surrendered Yongli. Approximate site.'],
      ['kunming','yongli','xt20','1662年四月（康熙元年四月十五日），永历帝父子在昆明篦子坡被吴三桂缢杀。至此明朝在大陆的最后一个行朝告终。','In June 1662 (lunar month 4) Wu Sangui executed the Yongli emperor in Kunming, ending the last Ming court on the mainland.'],
      ['mengla','lidingguo','xt20','李定国转战滇缅边境谋救永历未果，1662年六月闻永历凶讯，悲愤病卒于勐腊。图示今云南西双版纳勐腊一带。','Unable to rescue Yongli along the Yunnan–Burma border, Li Dingguo fell ill and died at Mengla in 1662 upon hearing of the emperor’s death.']]]
  ];

  const taiwan=[
    ['1','闽南起兵与金厦立基（1646—1655）','Minnan uprising & Kinmen–Xiamen base (1646–1655)',[
      ['nanan','zhengzhilong','hs','1646年冬，郑芝龙不顾劝阻赴福州降清。次年（亦记当年冬）其子郑成功在泉州南安孔庙焚儒服起兵，父子自此决裂。','In late 1646 Zheng Zhilong submitted to Qing in Fuzhou; his son Zheng Chenggong broke with him and raised forces in Nan’an.'],
      ['xiamen','zhengchenggong','cz','1650年郑成功夺取厦门、金门，改厦门为思明州，设六官与山海五商，借东西洋贸易筹措军饷，形成抗清海上枢纽。','Taking Xiamen and Kinmen in 1650, Zheng renamed Xiamen Siming Prefecture, organizing six civil bureaus and maritime trade to fund his fleet.'],
      ['jinmen','zhengchenggong','hs','金门与厦门互为犄角，料罗湾为水师泊地与出海集结口。此阶段以闽粤沿海攻防为主，尚未跨海入台。','Kinmen and Liaoluo Bay formed the outer naval anchorage; operations in this decade centered on the Fujian–Guangdong coast rather than Taiwan.']]],
    ['2','长江北伐与南京城下（1659）','Yangtze campaign & Nanjing siege (1659)',[
      ['zhoushan','zhanghuangyan','xt19','1659年夏，郑成功与浙东张煌言会师北上，水师经舟山海域入长江口。张煌言随后率偏师深入皖南，传檄二十余州县。','In summer 1659 Zheng Chenggong joined Zhang Huangyan off Zhoushan to enter the Yangtze, while Zhang pushed upriver into southern Anhui.'],
      ['zhenjiang','zhengchenggong','cz','六月水师破瓜洲、克镇江，断清军江防锁链，直指江南腹地。','The fleet broke river booms at Guazhou and captured Zhenjiang in lunar month 6, opening the approach to Nanjing.'],
      ['nanjing','zhengchenggong','cz','七月兵临南京城下，因清援兵集结且明郑前军戒备松懈遭突袭大败，郑成功退回厦门。长江失利直接促使他另寻海外基地。','Repulsed outside Nanjing in month 7 after a surprise counterattack, Zheng withdrew to Xiamen—prompting the turn toward an overseas base.']]],
    ['3','澎湖候风与鹿耳门登岸（1661年4月）','Penghu staging & Lu’ermen landing (April 1661)',[
      ['jinmen','zhengchenggong','cz','1661年三月（公历4月），郑成功自金门料罗湾率战船数百、将士二万五千余人东渡。海上航线受季风与潮汐制约，图中不画直线冒充确证航迹。','In April 1661 Zheng sailed east from Liaoluo Bay with over 25,000 troops; lines are omitted so modern maps do not invent an exact sailing track.'],
      ['penghu','zhengchenggong','cz','大军先抵澎湖休整候风，因风浪滞留粮乏，遂决意乘潮直趋台湾。','The fleet staged at Penghu to await favourable winds before pushing on as rations ran low.'],
      ['luermen','zhengchenggong','voc','1661年四月三十日（农历四月初一），借涨潮水深越过鹿耳门浅滩驶入台江内海，避开荷兰人热兰遮城正面炮火，在禾寮港登岸。明郑《从征实录》与荷方《热兰遮城日志》均记此役。','On 30 April 1661 (lunar 4/1), high tide carried Zheng’s ships through shallow Lu’ermen channel into Taijiang Lagoon, bypassing Fort Zeelandia’s guns—corroborated in both Congzheng Shilu and VOC Zeelandia diaries.']]],
    ['4','赤崁围城与承天设治（1661年5月—1662年1月）','Fort Provintia & Chengtian administration (1661–1662)',[
      ['chikan','zhengchenggong','voc','1661年5月4日，赤崁普罗民遮城荷军守将猫难实叮因水源断绝出降。郑成功遂改赤崁为东都明京，设承天府及天兴、万年二县。','On 4 May 1661 Fort Provintia surrendered after losing water; Zheng established Dongdu, Chengtian Prefecture, and Tianxing and Wannian counties.'],
      ['zeelandia','zhengchenggong','voc','荷兰长官揆一（Coyett）退守大员热兰遮城，依托棱堡与火炮固守九个月。郑军由强攻转为长期围困并屯田自给。','Dutch Governor Frederik Coyett held Fort Zeelandia’s bastions for nine months while Zheng shifted from assault to blockade and military farming.'],
      ['xingan','zhengchenggong','cz','登岸前后，新港、萧垅、麻豆、目加溜湾等平埔诸社及中南部原住民族面临政权更迭、军粮征发与屯垦冲突，大肚社等地曾爆发激烈对抗。','Pingpu communities around Sinkan and central-southern indigenous polities faced shifting overlords, grain levies, and clashes over military land reclamation.']]],
    ['5','缔约撤离与东都余波（1662年2月—6月）','Treaty, withdrawal & aftermath (Feb–June 1662)',[
      ['zeelandia','zhengchenggong','dpm','1662年2月1日（农历十二月十三日），荷方在乌特勒支堡失守后签署十八条缔和协议，交出热兰遮城与公产，揆一率余部乘船撤往巴达维亚。1661登岸与1662撤离须分开读。','On 1 February 1662, after losing the Utrecht redoubt, Coyett signed an 18-article capitulation and sailed for Batavia; landing (1661) and Dutch evacuation (1662) belong to different calendar years.'],
      ['chikan','zhengchenggong','q224','同年（1662年）四月永历帝遇害于昆明，五月郑成功在安平病逝，年三十九，传世诗作《复台》寄托开拓与故国之思。其子郑经与陈永华继而经营台湾至1683年。','In June 1662—shortly after news of Yongli’s death—Zheng Chenggong died at 38; his son Zheng Jing and adviser Chen Yonghua governed Taiwan until 1683.'],
      ['xiamen','zhengzhilong','q224','海峡西岸的另一条时间线：1661年十月清廷因招抚不成，已在北京柴市处死郑芝龙。父子立场、闽台海战与大陆易代在同一时间轴上彼此交织。','Across the strait, Qing had already executed Zheng Zhilong in Beijing in late 1661—linking family rupture, maritime war, and mainland transition on one timeline.']]]
  ];

  return {sources,places,nanming,taiwan};
})();
