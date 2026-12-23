// Evidence for each fleet, not an inferred track for an individual sailor.
window.ATLAS_VOYAGES=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const sources=[
    ['长乐《天妃灵应之记》','Changle inscription','https://data.fjdsfzw.org.cn/upload/Annals/2011/%E7%A6%8F%E5%B7%9E%E5%B8%82%E5%BF%97%28%E7%AC%AC8%E5%86%8C%29/epub/ops/657.htm'],
    ['《明史》卷三〇四','History of Ming, 304',wiki+'明史/卷304'],
    ['费信《星槎胜览》','Fei Xin',wiki+'星槎勝覽/卷1'],
    ['《明史》卷三二六','History of Ming, 326',wiki+'明史/卷326'],
    ['祝允明《前闻记》','Zhu Yunming',wiki+'前聞記'],
    ['马欢《瀛涯胜览》','Ma Huan',wiki+'瀛涯勝覽']
  ];
  const sites={
    nan:['龙江龙湾','Longwan',118.74,32.09],liu:['刘家港','Liujiagang',121.26,31.61],min:['长乐','Changle',119.54,25.97],
    cham:['占城','Champa',109.24,13.78],java:['爪哇','Java',112.74,-7.22],old:['旧港','Palembang',104.75,-2.99],
    mel:['满剌加','Melaka',102.25,2.2],sum:['苏门答剌','Samudera',97.18,5.14],siam:['暹罗','Siam',100.55,14.35],
    sri:['锡兰山','Sri Lanka',79.98,6.48],ko:['柯枝','Kochi',76.26,9.96],cal:['古里','Kozhikode',75.78,11.26],
    hor:['忽鲁谟斯','Hormuz',56.46,27.06],aden:['阿丹','Aden',45.04,12.8],dho:['祖法儿','Dhofar',54.1,17.02],
    mog:['木骨都束','Mogadishu',45.33,2.04],bar:['卜剌哇','Barawa',44.03,1.11],mecca:['天方','Mecca',39.83,21.42]
  };
  // key, evidence class (0 fleet, 1 named region, 2 detachment), source, notes
  const trips=[
    ['1405–1407','从江口到古里','From the Yangtze to Calicut',[
      ['liu',0,1,'《郑和传》记从苏州刘家河入海，转往福建。','The ships left the Yangtze estuary for Fujian.'],
      ['min',0,1,'从五虎门出洋。标闽江口长乐一带。','The fleet sailed out through Wuhumen.'],
      ['cham',0,1,'本传记出洋后首达占城。取今越南归仁附近示意。','The first overseas call in the biography.'],
      ['cal',0,0,'长乐碑首航条点名古里，今印度西南岸科泽科德。','The inscription names Calicut on India’s southwest coast.'],
      ['old',0,1,'船队与陈祖义部交战。旧港在今苏门答腊岛巨港一带。','The encounter with Chen Zuyi took place in the Palembang region.']]],
    ['1407–1409','同一条碑文里的四国','Four places in one entry',[
      ['java',0,0,'碑文列出爪哇，取岛东部示意。各点按碑文列名，先后航序未定。','The inscription lists Java. The order is textual, not a sailing sequence.'],
      ['cal',0,0,'古里再次出现在碑中。它与柯枝分属不同港口。','Calicut appears again, distinct from Kochi.'],
      ['ko',0,0,'柯枝在古里以南，今印度科钦一带。','Kochi lies south of Calicut.'],
      ['siam',0,0,'碑记暹罗，标王国中心区域，未定靠岸处。','Regional marker for Siam. No exact landing is inferred.']]],
    ['1409–1411','费信记下的三个月份','Three months in Fei Xin’s account',[
      ['liu',0,2,'永乐七年九月自刘家港开船，费信列郑和、王景弘为正使。','The named envoys left in lunar month nine.'],
      ['min',0,2,'十月泊长乐太平港，十二月才从五虎门出洋。','Anchored in month ten, sailed offshore in month twelve.'],
      ['cham',0,2,'费信记乘顺风十昼夜抵占城。此为当次航行的记述。','Fei describes ten days and nights under favourable winds.'],
      ['mel',0,2,'《满剌加国》条记颁诏赐印。与占城条合读。','Fei also records the presentation of a seal at Melaka.'],
      ['sri',0,0,'长乐碑称途经锡兰山，与当地政权发生武装冲突。碑文表达明朝使团立场。','The inscription describes a conflict from the Ming envoys’ perspective.']]],
    ['1413–1415','波斯湾口与苏门答剌','Hormuz and Samudera',[
      ['hor',0,0,'碑载此航至忽鲁谟斯。标海峡北侧霍尔木兹岛，连接波斯湾和阿拉伯海。','Hormuz Island lies at the entrance to the Persian Gulf.'],
      ['sum',0,0,'碑中另记苏门答剌的王位争夺。这里是岛北部的古国，范围小于今天的苏门答腊岛。','The polity of Samudera occupied part of northern Sumatra.']]],
    ['1417–1419','从贡物名单读东非','East Africa in the tribute list',[
      ['mog',1,0,'碑列木骨都束所贡之物，约当今摩加迪沙。《明史》另载通使，不能由此认定郑和本人在本航登陆。','The list names Mogadishu. It does not establish a personal landing by Zheng He.'],
      ['bar',1,0,'卜剌哇又写作不剌哇，约在今索马里布拉瓦。碑文将它与木骨都束分列。','Barawa appears separately from Mogadishu.'],
      ['aden',1,0,'阿丹即今也门亚丁。进献地和动物原产地可能不同。','Aden was a port of exchange. Animals could come from elsewhere.'],
      ['hor',1,0,'碑列狮子、豹与马等，显示跨海使节往来。','Horses and other animals figure in the inscription.'],
      ['java',1,0,'爪哇亦在这一条的贡物名单中。','Java is also named in this entry.'],
      ['cal',1,0,'古里与爪哇同列，碑文没有交代两地的航行次序。','The entry supplies no sailing order.']]],
    ['1421–1422','送各国使者回程','Returning the envoys',[
      ['hor',1,0,'碑记送久居京师的忽鲁谟斯等国使者还国，未列全程停泊港。','The inscription describes escorting envoys home without a full port list.'],
      ['dho',1,3,'《明史》祖法儿条记永乐十九年遣使及明廷回赐，标今阿曼佐法尔沿海。','The Ming history records an exchange with Dhofar that year.'],
      ['aden',1,3,'祖法儿条并列阿丹来使。这里标使节联系。','Aden is named alongside Dhofar in the diplomatic record.']]],
    ['1431–1433','按日程重读最后一航','A dated voyage out and back',[
      ['nan',0,4,'宣德五年闰十二月初六从龙湾开船，已入公历1431年。','Departure in the intercalary twelfth month fell in 1431.'],
      ['liu',0,4,'闰十二月二十一日到刘家港。回程宣德八年六月又进太仓。','Arrival on day 21. The return list records Taicang again.'],
      ['min',0,0,'宣德六年在长乐等候朔风。碑文写于出洋之前，后续航程需另查。','The inscription was made while waiting for northerly winds.'],
      ['cham',0,4,'六年十二月二十四日到占城。八年五月二十六日回航再至。','Outbound in month twelve, back in month five of year eight.'],
      ['java',0,4,'七年二月初六到爪哇，地名斯鲁马益，即今泗水一带。','The record names Surabaya on Java.'],
      ['old',0,4,'七年六月二十七日到旧港，七月初一开船。','Arrival late in month six, departure early in month seven.'],
      ['mel',0,4,'七年七月初八到满剌加。八年四月二十日回程再至。','Recorded on both outward and homeward passages.'],
      ['sum',0,4,'七年八月十八日抵苏门答剌，十月初十开船。','An extended stay on northern Sumatra.'],
      ['sri',0,4,'七年十一月初六抵锡兰山，记录作别罗里。','The record names a stop on Sri Lanka.'],
      ['cal',0,4,'七年十一月十八日到古里。八年三月十一日再到，二十日大队回洋。','The fleet called twice and departed eastward in month three of year eight.'],
      ['hor',0,4,'七年十二月二十六日抵忽鲁谟斯，八年二月十八日开船回洋。','The return began on day 18 of month two, year eight.'],
      ['mecca',2,5,'另一路从古里出发。马欢记通事等七人搭当地船往天方，未列七人姓名。此点标目的地，不推定郑和或马欢本人到访。','Seven delegates transferred to a local vessel at Calicut. The account does not name them.']]]
  ];
  return {trips,sites,sources};
})();
