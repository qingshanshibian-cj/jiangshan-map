// XLIV. Place references and book dates do not imply personal journeys.
(() => {
  const sources={...window.ATLAS_QUNYING.medicalSources,
    islands:['汪大渊《岛夷志略》','Wang Dayuan · Maritime regions','https://zh.wikisource.org/wiki/島夷誌略'],
    gong:['巩珍《西洋番国志》','Gong Zhen · Western Ocean','https://zh.wikisource.org/wiki/西洋番國誌'],
    mh:['马欢《瀛涯胜览》','Ma Huan · Ocean shores','https://zh.wikisource.org/wiki/瀛涯勝覽']
  };
  const places={},profiles=new Map(window.ATLAS_LORE_DATA.PERSON_PROFILES.map(p=>[p.key,p]));
  function at(id,i,ref,zh,en){
    const {year:y,ancientZh:z,ancientEn:e,coord,descZh,descEn,period}=profiles.get(id).stops[i];
    places[z]=[z,e,...coord];
    const [date,dateEn]=period||[y<0?'前'+(-y)+'年':y+'年',y<0?(-y)+' BCE':String(y)];
    return [z,id,ref,date+' · '+(zh||descZh),dateEn+' · '+(en||descEn),y,period];
  }
  const medline=[
    ['cases','从诊籍到分类','Cases and categories',[
      at('chunyuyi',2,'han0','缇萦为父上书。此年采用《汉书·刑法志》纪年；点击解读，对看《史记》的异文。','The Hanshu dates the petition to this year. Compare the Shiji in the reading.'),
      at('huangfumi',2,'huang0','皇甫谧把数部医书中的相关记载放在一起，后人便可按题查阅。新安标居地。','Huangfu Mi organized earlier writings by subject. Xin’an marks his home.'),
      at('chaoyuanfang',0,'chao21','《诸病源候论》把相近的症候排在一门之内。按目录查找，读者可以比较同类条目的差异。','The treatise groups related patterns for comparison. The capital represents the court.')]],
    ['bronze','一部图经，三种载体','Three teaching media',[
      at('wangweiyi',0,'song0','先读图经。各地来京的医者，可以对照同一套名称和图样。','A shared set of names and diagrams offered a common reference.'),
      at('wangweiyi',1,'wang0','再看铜人。转到侧面，图上不易同时展示的空间关系就能接续起来。两具铜人分置两处。','Two bronze figures offered a three-dimensional reference at different sites.'),
      at('wangweiyi',2,'song0','最后看石刻。大相国寺内的石壁把书页上的图文变成能供多人观看的展面。','At Xiangguo Temple, stone panels turned pages into a public display.')]],
    ['mentor','读过、听过，还是亲授？','Three kinds of transmission',[
      at('wangtaotang',2,'wt2','王焘自序把馆阁阅书与两地外任联系起来。752年为序年，大宁是他记下的任地。','The preface names Daning as a posting. Its date need not be the year of arrival.'),
      at('qianyi',2,'qian21','从钱乙在汴京的经历读到门人整理的《小儿药证直诀》。1119年是整理成书的时间。','Qian’s court career predates the compilation of his pupil’s book in 1119.'),
      at('zhuzhenheng',2,'dan1','朱震亨到武林后向罗知悌求学。传记还提及前代学说，阅读前贤和亲受指点要分开记。','Zhu sought instruction from Luo. Reading earlier authors is another kind of transmission.')]],
    ['outbreak','自序里的疫区','Outbreaks in a preface',[
      at('wuyouxing',0,'wei0'),at('wuyouxing',1,'wei0'),at('wuyouxing',2,'wu1')]],
    ['records','从个人手稿到会议记录','From notes to proceedings',[
      at('wutang',2,'wutang3','从淮安到北京，吴瑭写作的背后还有同乡汪廷珍支持刊书的故事。图示作者活动区域。','Wang Tingzhen supported publication. Beijing marks Wu’s working environment.'),
      at('wangqingren',2,'wy0','在《医林改错》里，留心作者写下何时亲见、何时听人讲述。不同材料被画进了同一张图。','Wang distinguished testimony from observation in the text behind his diagrams.'),
      at('wuliande',2,'wul1','从哈尔滨调查现场到奉天国际会议，伍连德等人面对的新问题是怎样让各地记录可以比较。','After field investigations in Harbin, the conference in Mukden brought regional observations together.')]]
  ];
  const herbways=[
    ['scroll','从长安到敦煌，药名如何留下？','The written trail',[
      at('sujing',0,'su0'),at('sujing',2,'land0','敦煌医药文献出现胡椒、乳香等名称。这里只能确认文字流传，写本年代各异。','Dunhuang texts mention pepper and frankincense. Individual manuscripts have different dates.'),
      at('tangshenwei',1,'tan2','在成都，唐慎微把旧本草和经史中的相关引文汇在一起，给后来读者留下追索书名的线索。','Tang gathered medical and historical quotations in Chengdu.')]],
    ['pepper','胡椒从园圃到船舱','Pepper, gardens and cargo',[
      at('wangdayuan',1,'islands','汪大渊的书既写出产，也列贸易货物。泉州标修志背景，货单中见到胡椒，还须查它是本地产出还是外来转售。','Quanzhou marks the gazetteer project. Pepper on a trade list could be locally grown or resold.'),
      at('gongzhen',2,'gong','巩珍在金台为书作序。书中写到海外山乡种椒、采摘、晒干和收购。作序地点和种植地点相隔万里。','Gong wrote his preface near Beijing but described overseas growing, drying and trade.'),
      at('mahuan',3,'mh','绍兴标马欢故里。对读他对海外椒园的记述，留心果色变化、采收时机和出售方式。','Shaoxing marks Ma’s home. Compare his description of ripening, harvesting and selling pepper abroad.')]],
    ['court','江南的茶，元廷的书','Tea at the Yuan court',[
      at('husihui',0,'tea2'),at('husihui',1,'tea2'),at('husihui',2,'hu0')]],
    ['regions','一味胡椒，多处地名','Pepper across regions',[
      at('lishizhen',2,'silk20','蕲州标《本草纲目》初稿。胡椒条先录前人所说的“西戎”，再列编者所知的南方地名。','Qizhou marks the draft. The pepper entry juxtaposes older western references with southern places.'),
      ['滇南所记地域','lishizhen','silk20','1578年 · 以书稿年索引。滇南是条目中提到的地域，图点不能落实到某座椒园。','1578 · Indexed to the draft. Southern Yunnan is a textual region, not a located plantation.',1578,['书中地域 · 滇南','Textual region · southern Yunnan']],
      ['海南所记地域','lishizhen','silk20','1578年 · 以书稿年索引。海南同见于胡椒条。并列地名不足以判定胡椒从哪一处传到哪一处。','1578 · The same entry names Hainan. This list cannot establish a direction of transmission.',1578,['书中地域 · 海南','Textual region · Hainan']]]],
    ['leaf','茶名、俗名与植物图','Comparing names and images',[
      at('zhaoxuemin',0,'ztea0'),at('zhaoxuemin',1,'ztea0'),
      at('wuqijun',2,'wuqi0','在固始乡居期间，吴其濬留意身边草木。比较两地同名植物，还要查图中的枝、叶和花果。','At home in Gushi, Wu studied plants. Compare leaves, branches and fruit as well as local names.')]]
  ];
  Object.assign(places,{滇南所记地域:['滇南所记地域','Southern Yunnan',101.5,22.6],海南所记地域:['海南所记地域','Hainan',109.7,19.2]});
  // Evidence questions follow the selected map frame. Each answer cites a source.
  const prompts={
    cases:['缇萦上书的年份取自哪部书？','Which source supplies the mapped year?','《汉书·刑法志》','Hanshu','《史记》仓公传','Shiji',0,'两书记年有差异。图取汉文帝十三年，前167年。','The two differ. This map uses Wen’s thirteenth year, 167 BCE.','han0'],
    bronze:['图经和铜人，哪一个先出现？','Which came first?','两具铜人','Bronze figures','刊行的图经','Printed manual',1,'图经刊于1026年，两具铜人于次年铸成。','The 1026 manual preceded the figures by one year.','song0'],
    mentor:['哪项可以画成亲授关系？','Which was a personal teacher?','罗知悌与朱震亨','Luo and Zhu','李杲与朱震亨','Li and Zhu',0,'传记记载了武林从师的经过，读前代医书则属于学说传播。','The biography describes study under Luo in Wulin.','dan1'],
    outbreak:['从自序能读出什么？','What does the preface establish?','逐县传播方向','County transmission routes','作者提到的疫区','Regions mentioned',1,'山东、浙江等地并列出现，文中没有交代先后传播链。','Naming regions does not document a chain of transmission.','wei0'],
    records:['哪一部书记录作者对旧脏腑图的质疑？','Which work questions old diagrams?','《医林改错》','Yilin Gaicuo','《温病条辨》','Wenbing Tiaobian',0,'王清任在卷上交代了自己观察和询问的经过。','Wang describes his inquiries in volume one.','wy0'],
    scroll:['敦煌写本出现乳香，直接证明什么？','What do Dunhuang references prove?','当地种植乳香树','Local cultivation','当地保存了相关文字','Preserved references',1,'要证明种植，还需要其他独立证据。','Cultivation would require independent evidence.','land0'],
    pepper:['《诸蕃志》说乳香常聚三佛齐，原因是什么？','Why did frankincense gather in Srivijaya?','船舶运来交易','Sea trade','只在当地出产','Exclusive local origin',0,'书中记大食商船载香到三佛齐交易。港口的集散功能会使异地货物大量聚集。','The text describes frankincense arriving by ship from the Arab world for exchange.','hai1'],
    court:['哪一地与末茶相连？','Where does the book place powdered tea?','庆元路','Qingyuan','湖州','Huzhou',1,'书中分别记湖州末茶、庆元路茶芽。','Huzhou supplied powdered tea, Qingyuan tea buds.','tea2'],
    regions:['胡椒条出现海南，能确认哪一点？','What does the Hainan reference establish?','李时珍曾赴海南','Li visited Hainan','书中记有这个地名','The place is named',1,'条文所记地域和编者行程需要分别考证。','An author’s itinerary needs separate evidence.','silk20'],
    leaf:['1765年可从哪一处直接读出？','What dates the preface to 1765?','序末乾隆乙酉署年','Dated signature','每条材料的采集日期','Every collection date',0,'这是赵学敏写序的时间，各条资料另有来历。','The preface is dated. The entries have different histories.','book0']
  };
  function exercise(frame,tr){
    const [q,en,a,ae,b,be,right,why,whyEn,ref]=prompts[frame];
    const box=document.createElement('section'),head=document.createElement('strong'),reply=document.createElement('p');
    box.className='med-check';head.textContent=tr('辨读 · ','Source check · ')+tr(q,en);
    reply.setAttribute('aria-live','polite');box.append(head);
    for(const [i,label] of [tr(a,ae),tr(b,be)].entries()){
      const btn=document.createElement('button');
      btn.type='button';btn.className='cj-link';btn.textContent=label;btn.setAttribute('aria-pressed','false');
      btn.onclick=()=>{
        for(const other of box.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other===btn));
        const [title,titleEn,url]=sources[ref],link=document.createElement('a');
        link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=tr(title,titleEn)+' ↗';
        reply.replaceChildren((i===right?tr('答对了。','Correct. '):tr('再看出处。','Check the source. '))+tr(why,whyEn)+' ',link);
      };
      box.append(btn);
    }
    box.append(reply);return box;
  }
  const ports=[
    {coord:[75.78,11.26],name:['古里','Calicut'],ref:'gong',
     note:['巩珍记古里山乡栽种胡椒，成熟后采摘、晒干，再由商户收买。图标取今印度科泽科德一带。','Gong describes pepper gardens, drying and purchases by merchants near present-day Kozhikode.']},
    {coord:[104.75,-2.99],name:['三佛齐','Srivijaya'],ref:'hai1',
     note:['《诸蕃志》记乳香由大食商船运来交易。以苏门答腊岛东南部概示，港址未作精确比定。','The Zhu Fan Zhi records frankincense arriving by sea. Southeastern Sumatra is a regional approximation.']},
    {coord:[118.67,24.88],name:['后渚港','Houzhu'],ref:'sea20',
     note:['1974年泉州后渚港出土宋代海船，舱内发现香料药物。出土物能确认船货，单凭它还原不了每件货物的全程。','A Song ship unearthed at Houzhu in 1974 held aromatics and medicinal goods. The cargo alone cannot establish a full itinerary.']}
  ];
  window.ATLAS_MEDICINE={ports,medline,herbways,places,sources,exercise,prompts};
})();
