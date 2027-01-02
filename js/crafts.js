// XLV · frame dates come from the person records. The inset is separately dated.
(() => {
  const sources=window.ATLAS_QUNYING.craftSources,places={};
  const people=new Map(window.ATLAS_LORE_DATA.PERSON_PROFILES.map(p=>[p.key,p]));
  function at(who,i,ref,zh,en){
    const {year,period,ancientZh:z,ancientEn:e,coord,descZh,descEn}=people.get(who).stops[i];
    places[z]=[z,e,...coord];
    const [a,b]=period||[year+'年',String(year)];
    return [z,who,ref,a+' · '+(zh||descZh),b+' · '+(en||descEn),year,period];
  }
  const buildcraft=[
    ['book','一部书，三次落笔','The life of a manual',[
      at('lijiebuild',1,'lj0'),
      at('lijiebuild',2,'lj0','刊印让不同工地有一套可查的规则。图示颁书城市。','Printing made a common reference available to builders.'),
      at('zhuqiqian',0,'zhu1','八百多年以后，朱启钤在南京访得抄本。后来的陶湘重刊本于1925年完成。','Zhu found a copy in Nanjing. Tao Xiang completed a new edition in 1925.')]],
    ['palace','从太湖木作到北京宫城','Carpenters and palaces',[
      at('kuaixiang',0,'ku0'),at('kuaixiang',1,'ku1'),at('kuaixiang',2,'ku1','宫城建成。此前已有筹备与施工，蒯祥的参与年代只覆盖部分工程。','The project involved preparatory work before Kuai joined.')]],
    ['garden','图纸里的皇家园林','Imperial plans',[
      at('leitingchang',0,'le1','圆明园重修计划曾反复修改。图档能留下未实现的方案。','The rebuilding plans were revised. Archives preserve unrealized proposals.'),
      at('leitingchang',1,'le1'),at('leitingchang',2,'le1')]],
    ['survey','学社与佛光寺调查','Fieldwork at Foguang Temple',[
      at('zhuqiqian',2,'zhu0'),
      at('liangsicheng',1,'bj0','梁思成、林徽因、莫宗江、纪玉堂赴五台山调查。读图时先找大殿与院落的关系。','Liang, Lin, Mo Zongjiang and Ji Yutang surveyed the temple. Locate the hall within its court.'),
      at('linhuiyin',1,'bj0','与上一点为同一次调查。两枚头像指向同一地点，比较实测、题记与现场影像能怎样互证。','The same expedition and site. Compare measurements, inscriptions and photographs.')]],
    ['campus','扩建与园林调查','Extending and surveying',[
      at('yangtingbao',2,'yang1','接续墨菲设计的旧馆，观察两期建筑之间的通道。','Look at the link between Murphy’s library and Yang’s extension.'),
      at('tongjun',1,'tong0'),at('tongjun',2,'tt0','苏州是江南调查区域之一。童寯把照片和测绘结合，书稿写成后又过二十六年才出版。','Suzhou was one survey region. The book appeared 26 years after the manuscript.')]]
  ];
  const silkware=[
    ['loom','从苏州到江宁','Two weaving offices',[
      at('caoyin',0,'ca0'),at('caoyin',1,'ca0','兼任意味着此时还有苏州的职务。地图按任职关系标记。','The two posts overlapped. Markers denote offices.'),
      at('caoyin',2,'ca0','江宁成为专任地。织造官员履历可以说明管理范围，单件织物的产地仍需查档。','A posting alone cannot locate the manufacture of a specific textile.')]],
    ['cargo','从市舶记录读到远洋船货','Ports, wrecks and distant markets',[
      at('zhaorushi',1,'boat1','在泉州看港口管理。另据南海一号出水器物研究，船货中有德化、磁灶窑产品。两项材料分别对应任职和考古。','Zhao worked in Quanzhou. Separate wreck evidence links Nanhai I ceramics to Dehua and Cizao.'),
      at('zhaorushi',2,'zhao2','《诸蕃志》汇集海外物产消息。下方新安沉船对照图另取约1323年的考古案例，两者相隔近百年。','Compare the 1225 account with the separate Sinan wreck of about 1323 in the inset.'),
      at('caoyin',0,'si3','苏州点标曹寅任职。另看大帆船贸易，墨西哥财产清单可见中国丝织品。清单无法把衣物追溯到这座织造署。','Suzhou marks Cao’s office. Mexican inventories record Chinese silks but do not trace them to this office.')]],
    ['red','梅瓶上的三层信息','Reading a vase',[
      at('langtingji',0,'la1'),at('langtingji',1,'la2','看故宫藏郎窑红梅瓶，器名分别提示督陶者、釉色与造型。','The Palace Museum vase name records supervision, glaze and shape.'),at('langtingji',2,'la2')]],
    ['kiln','御窑在碑上留下什么？','A record at the kilns',[
      at('tangying',0,'ty0'),at('tangying',1,'ty0'),at('tangying',2,'tang0')]],
    ['schools','从绣校到布厂','Learning and production',[
      at('shenshou',1,'shen0','沈寿主持女工传习所。她后来口述绣艺，张謇笔录。','Shen led the school and later dictated her craft knowledge to Zhang Jian.'),
      at('liuguojun',0,'liu0'),at('liuguojun',2,'liu0','大成公司创办。再过两年公司更名，读老照片要分清招牌和后添图注。','Dacheng was renamed two years after its founding. Distinguish original signs from later captions.')]]
  ];
  const prompts={
    book:['1103年对应哪一步？','What happened in 1103?','奉命重修','Order to revise','刊印颁行','Publication',1,'1097年奉命，1100年修毕，1103年付梓。','Ordered in 1097, completed in 1100, printed in 1103.','lj0'],
    palace:['蒯祥到北京的记载能证明什么？','What does the record establish?','参与营建','Participation','独自设计全城','Sole authorship',0,'工程分期开展，参加者众多。','Teams worked across phases.','ku1'],
    garden:['重修方案可以直接当成竣工图吗？','Is a plan an as-built record?','可以','Yes','还需查工程记录','Check construction records',1,'图样可能经历多次修改。','Designs were revised.','le1'],
    survey:['两枚头像为什么都指向佛光寺？','Why two portraits here?','同次调查','One expedition','两次重建','Two reconstructions',0,'1937年四人共同调查。','Four researchers worked together in 1937.','bj0'],
    campus:['《江南园林志》首次出版于哪一年？','When was the book published?','1937','1937','1963','1963',1,'1937是成稿年。','The manuscript dates to 1937.','tt0'],
    loom:['曹寅何时专任江宁织造？','When was Jiangning his sole post?','1693','1693','1692','1692',0,'1692年兼任，次年专任。','His two appointments overlapped in 1692.','ca0'],
    cargo:['新安沉船的推定始发港在哪里？','Likely port of departure?','博多','Hakata','庆元','Qingyuan',1,'铜权铭文等线索指向庆元，即今宁波。','An inscribed weight points to Qingyuan, now Ningbo.','ship0'],
    red:['郎窑红的“郎”指谁？','Who gives Langyao its name?','督陶官','Supervisor','拉坯人','Potter',0,'郎廷极督理陶务。','Lang administered ceramic production.','la2'],
    kiln:['哪件材料能直接说明1735年御窑立碑？','Which record dates to 1735?','陶成纪事碑','Kiln inscription','诸蕃志','Zhu Fan Zhi',0,'碑立于雍正十三年。','The inscription dates to Yongzheng 13.','ty0'],
    schools:['谁口述了《雪宧绣谱》？','Who dictated the embroidery manual?','张謇','Zhang Jian','沈寿','Shen Shou',1,'沈寿口述，张謇笔录。','Shen dictated and Zhang transcribed.','shen0']
  };
  const portTitle=['打开海路对照图 · 新安沉船与两座港口','Open the Sinan wreck map'];
  const portNote=['约1323年 · 标记按证据性质排列，沉没海域取概位。','Around 1323 · Approximate areas, grouped by evidence.'];
  const ports=[
    {coord:[121.55,29.87],name:['庆元','Qingyuan'],ref:'ship0',note:['推定始发港。铜权上有庆元铭文，与其他器物合看，指向今宁波。','A weight bearing the name Qingyuan supports departure from Ningbo.']},
    {coord:[126.12,35.02],name:['新安海域','Sinan'],ref:'ship0',note:['沉没海域。船舱保存的货物提供了海上贸易的实物证据。','Wreck area. Cargo provides physical evidence of trade.']},
    {coord:[130.4,33.6],name:['博多','Hakata'],ref:'ship0',note:['推定目的地。船在途中沉没，未到达博多。','Likely destination. The vessel sank before arrival.']}
  ];
  const pacific={
    sources,
    portTitle:['打开丝绸贸易图 · 马尼拉与阿卡普尔科','Silk trade · Manila and Acapulco'],
    portNote:['跨太平洋贸易的两个港口。图示贸易网络，未将某件官织品系于特定船次。','Ports of the galleon trade. No specific shipment from an imperial workshop is implied.'],
    ports:[
      {coord:[120.97,14.59],name:['马尼拉','Manila'],ref:'sc0',note:['福建月港等地的商船把货物带到马尼拉。横渡太平洋的大帆船在此衔接亚洲的区域贸易。','Manila connected trade from Yuegang in Fujian with transpacific shipping.']},
      {coord:[-99.9,16.85],name:['阿卡普尔科','Acapulco'],ref:'si3',note:['在墨西哥，除了从港口记录追查丝货，还可以查家庭财产清单。清单中出现中国丝料制成的衣物，留下了消费端的证据。','Mexican inventories list clothing made with Chinese silk, evidence of its use beyond the port.']}
    ]
  };
  window.ATLAS_CRAFTS={pacific,sources,places,ports,portTitle,portNote,buildcraft,silkware,prompts};
})();
