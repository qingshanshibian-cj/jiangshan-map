// XLII. Reuse dated locations, but keep the map narrative and references lazy.
// The sixth cell is the event year, independent of the chapter heading.
(() => {
  const sources={},places={};
  const books={
    l37:['辽史·地理志上','Liao history 37','遼史/卷37'],l2:['辽史卷二','Liao history 2','遼史/卷2'],l11:['辽史卷十一','Liao history 11','遼史/卷11'],
    l14:['辽史卷十四','Liao history 14','遼史/卷14'],
    capital:['辽中京道城址的考古学观察','Archaeology of Liao cities','https://www.dpm.org.cn/Uploads/File/2018/06/01/u5b11239fd2b4f.pdf'],
    x:['宋史·夏国传上','Song history 485','宋史/卷485'],j:['金史·太祖纪','Jin history 2','金史/卷2'],
    j6:['金史卷六','Jin history 6','金史/卷6'],j7:['金史卷七','Jin history 7','金史/卷7'],j8:['金史卷八','Jin history 8','金史/卷8'],
    t:['旧唐书·吐蕃传上','Old Tang history 196A','舊唐書/卷196上'],n:['新唐书·吐蕃传上','New Tang history 216A','新唐書/卷216上'],
    q:['全唐诗卷五十八','Complete Tang Poems 58','全唐詩/卷058'],h:['唐会要卷九十七','Tang Huiyao 97','唐會要/卷097'],
    books:['金城公主资料汇编','Sources on Jincheng','https://ctext.org/datawiki.pl?if=gb&remap=gb&res=844402'],
    z:['新唐书·南诏传上','New Tang history 222A','新唐書/卷222上'],stone:['云南省图书馆·南诏德化碑','Yunnan Library · Dehua inscription','https://www.ynscsp.cn/nd.jsp?id=3461'],
    y:['元史卷一二一','Yuan history 121','元史/卷121'],d:['元史卷一六六','Yuan history 166','元史/卷166']
  };
  for(const [k,[zh,en,url]] of Object.entries(books))sources[k]=[zh,en,url.startsWith('https:')?url:'https://zh.wikisource.org/wiki/'+url];
  const profiles=new Map(window.ATLAS_LORE_DATA.PERSON_PROFILES.map(p=>[p.key,p]));
  function at(id,index,ref,z,e,who=id){
    const st=profiles.get(id).stops[index],year=st.year;
    places[st.ancientZh]=[st.ancientZh,st.ancientEn,...st.coord];
    return [st.ancientZh,who,ref,year+'年 · '+z,year+' · '+e,year];
  }
  window.ATLAS_BORDERLANDS={sources,places,
    northlands:[
      ['huangdu','契丹皇都与东征','A capital and an eastern campaign',[
        at('abaoji',0,'l37','在西拉木伦河以北，契丹人营建皇都。两百年后，另一支军队将从东面抵达这里。','The Khitan built their capital north of the Xar Moron. Two centuries later an army approached from the east.'),
        at('abaoji',1,'l2','契丹大字开始创制。点仍落在皇都，表示这项制度由朝廷推动，刻字地点不详。','The court initiated a script. The capital represents sponsorship, not a known workshop.'),
        at('abaoji',2,'l2','阿保机回师途中卒于扶余府。不要将这里与今日同名的扶余市混同。','Abaoji died at Fuyu near Nong’an, distinct from modern Fuyu city.')]],
      ['chanyuan','从燕地到澶州','From Yan to Chanzhou',[
        at('xiaochuo',0,'l11','宋军北伐，辽军在岐沟关一带追击。《辽史》写作歧沟关，《宋史》曹彬传写作岐沟关。','The retreat at Qigou illustrates the southern front under Xiao Chuo.'),
        at('yelulongxu',1,'l14','宋辽使臣在战线两侧传书。澶州与澶渊出现在同一段谈判里。','Envoys crossed the front. Chanzhou and Chanyuan refer to the same area.'),
        at('yelulongxu',2,'capital','中京大定府建在今天的宁城一带。辽中京与后来的金中都相隔数百公里。','The Liao central capital near Ningcheng was far from the later Jin capital at Beijing.')]],
      ['hexia','贺兰山下的国书','Diplomacy at the foot of Helan',[
        at('liyuanhao',0,'x','元昊在兴庆府称帝，定国号大夏。后世为区别古代的夏，常称西夏。','Yuanhao proclaimed Great Xia, conventionally called Western Xia.'),
        at('liyuanhao',1,'x','沿六盘山读好水川之战。史书写到行军、分兵与接战，地点仅概示战区。','The point represents the Haoshuichuan theatre near the Liupan Mountains.'),
        at('liyuanhao',2,'x','宋夏议和。在汴京读国书里的称号，再回到兴庆府看元昊在国内的名号。','Compare diplomatic titles at the Song court with those in use at Xingqing.')]],
      ['ashihe','沿松花江读金初','Early Jin along the Songhua',[
        at('aguda',0,'j','女真军攻宁江州，松花江流域成为金辽战争开始时的战场。','The fighting began in the Songhua basin.'),
        at('aguda',1,'j','收国元年，阿骨打建立金朝。会宁府后来的上京之名，此时还不能照搬。','Aguda founded Jin. The later title of upper capital belongs to a later stage.'),
        at('aguda',2,'j','回到第一幕的契丹皇都。金兵攻克辽上京，辽朝的抵抗仍在继续。','Return to the opening city. Its capture did not end Liao resistance.')]],
      ['huining','金世宗与上京旧地','Shizong and the old capital',[
        at('wanyanyong',0,'j6','辽阳是金的东京。完颜雍在这里被拥立，改元大定。','Shizong rose to power in the eastern capital of Liaoyang.'),
        at('wanyanyong',1,'j7','会宁府恢复上京称号。与辽上京同名，城址却在今哈尔滨市阿城区。','Huining regained the title of upper capital, here in Acheng.'),
        at('wanyanyong',2,'j8','世宗亲至旧都。将这一站与上一站对读，区分诏令所指和皇帝行踪。','Shizong visited the city. Compare an actual visit with an earlier decree.')]]
    ],
    snowroad:[
      ['heyuan','从松州到河源','From Songzhou to the headwaters',[
        at('songtsen',0,'t','松州临近高原东缘。先读这里的战事，再看两年后的遣使。','Fighting on the eastern plateau preceded the embassy by two years.'),
        at('ludongzan',0,'t','禄东赞奉命向唐廷请婚，随身携带礼物。使臣先到，公主次年才出发。','Gar Tongtsen carried gifts to Tang. The bridal party left the next year.'),
        at('songtsen',1,'t','文成公主一行与赞普在河源一带相迎。柏海的具体比定有分歧。','Wencheng met the ruler near the headwaters. The exact lake is disputed.','wencheng')]],
      ['luoxie','使臣与辅政者','An envoy becomes a regent',[
        at('ludongzan',1,'n','唐太宗与禄东赞问答，唐廷授予他官号。','The Tang court awarded its visitor a title.'),
        at('songtsen',1,'n','换到迎亲一方的视角。史书记下松赞干布在河源迎候，迎亲地与都城相距很远。','From the Tibetan side the reception was a journey away from the capital.'),
        at('ludongzan',2,'t','松赞干布去世后，禄东赞辅政。此处以逻些标朝廷，未指定会见或去世地点。','Gar took responsibility for government. Lhasa marks the political centre only.')]],
      ['chiling','从始平送别到赤岭上书','From farewell to a boundary proposal',[
        at('jinchengprincess',0,'q','中宗送别金城公主，李峤作应制诗。打开下方全文，可读诗中宫廷与旅途的两重视角。','Read Li Jiao’s court poem on the farewell, from the decree to the journey.'),
        at('jinchengprincess',1,'books','公主托使求取典籍。地点指接收请求的唐廷，公主此时身在吐蕃。','The princess requested books from Tibet. The point is the receiving court.'),
        at('jinchengprincess',2,'h','公主建议在赤岭立碑。请立碑的奏报和实际立碑需要分别考察。','Her proposal for a boundary monument is distinct from the act of erecting it.')]],
      ['erhai','洱海之滨的南诏','Nanzhao by Lake Erhai',[
        at('piluoge',0,'z','从蒙舍诏所在的巍山向北看，洱海一带原有多个地方政权。','Several polities lay north of Mengshe around Erhai.'),
        at('piluoge',2,'z','皮逻阁移治太和城。唐史中的大和城也常写作太和城。','Piluoge moved the seat to Taihe on the western shore.'),
        at('geluofeng',1,'z','鲜于仲通所部战败。对照下一幕碑文，看看交战双方如何解释决裂。','Tang forces suffered defeat. Compare the inscription in the next chapter.')]],
      ['dali','碑文与地图之间','Between an inscription and a map',[
        at('geluofeng',2,'stone','阁罗凤立碑追述与唐关系。碑刻能告诉我们南诏希望后人怎样记住战争。','The inscription records how Nanzhao wanted the conflict remembered.'),
        at('duanxingzhi',0,'y','近五百年过去，此时洱海一带的政权已是大理国。蒙古军攻入大理。','Almost five centuries later the Mongols entered the capital of the Dali kingdom.'),
        at('duanxingzhi',2,'d','段兴智献图并陈治民立赋之法。地点表示所议地区，献图的朝见地点另当考察。','Duan presented a map and fiscal proposals. The point marks the territory discussed.')]]
    ]
  };
})();
