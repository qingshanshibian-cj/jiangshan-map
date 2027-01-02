/* Each portrait sheet is a 4 x 4 grid. Keys are explicit so catalog sorting cannot swap faces. */
(() => {
  const art = 'libai dufu sushi liqingzhao xuanzang zhangqian zhenghe xuxiake qinshihuang zhugeliang caocao wuzetian quyuan simaqian wangyangming yuefei'.split(' ');
  const sheets = [
    art.join(' '),
    'mengzi shangyang sunbin baiqi limu wangjian mengtian xiangyu liubang hanxin zhangliang hanwendi hanwudi weiqing huoqubing wangmang',
    'liuxiu banchao liubei sunquan guanyu zhouyu luxun simayi wangxizhi xiean taoyuanming liuyu xiaowendi yangjian yangguang lishimin',
    'lijing tangxuanzong wangwei gaoshi guoziyi yanzhenqing hanyu baijuyi liuzongyuan liuyuxi zhaokuangyin fanzhongyan ouyangxiu wanganshi simaguang luyou',
    'xinqiji wentianxiang genghiskhan kublaikhan zhuyuanzhang zhudi yuqian qijiguang zhangjuzheng zhengchenggong kangxi linzexu zengguofan zuozongtang sunzhongshan jiangjieshi',
    'maozedong dengxiaoping chensheng lvbu yuanshao zhangfei zhaoyun jiangwei dengai huanwen fujian xiexuan anlushan huangchao licunxu chairong',
    'liyu_nt hanshizhong xuda nurhaci huangtaiji lizicheng yongzheng qianlong hongxiuquan lihongzhang xiaohe suwu lisi weizheng direnjie kouzhun',
    'baozheng yuanchonghuan yanghu duyu zuti liukun zuchongzhi lidaoyuan shenkuo yeluchucai marcopolo'
  ];
  const portraits = new Map();
  sheets.forEach((sheet,n)=>sheet.split(' ').forEach((key,i)=>{
    portraits.set(key,{i,src:n?'assets/people/'+n+'.webp':'assets/portraits.webp'});
  }));
  // Store the historical images intact. Both views use the same square in original pixels.
  for(const [key,crop,file] of [
    ['banzhao',[170, 54, 362, 636, 1578],'Ban_Zhao.jpg'],
    ['caiyan',[210, 270, 215, 587, 980],'蔡文姬.png'],
    ['shangguanwaner',[234, 335, 188, 1452, 2074],'Famous_Women,_1799_(F).jpg'],
    ['xuetao',[130, 241, 120, 394, 694],'千秋絕豔圖_薛濤.jpg'],
    ['zhushuzhen',[210, 180, 224, 591, 985],'朱淑真.png'],
    ['liurushi',[257, 800, 449, 2000, 2000],'Portraits_of_Liu_Rushi.jpg'],
    ['qiujin',[60, 5, 390, 550, 785],'Qiu_jin.jpg'],
    ['zhangzhidong',[174,0,358,600,860],'Zhang_Zhidong.jpg'],
    ['dengshichang',[133,47,149,307,447],'邓世昌便装照_Deng_Shichang.jpg']
  ])portraits.set(key,{i:0,crop,src:'assets/people/'+key+'.'+file.split('.').pop(),credit:'https://commons.wikimedia.org/wiki/File:'+file});
  // Share the sourced portrait across the chronicle, map pin and exported card.
  for(const [key,file,crop] of [
    ['qinshihuang','173.jpg',[74, 16, 82, 250, 375]],
    ['liubang','115.jpg',[25, 22, 195, 250, 286]],
    ['hanwendi','116.jpg',[101, 8, 168, 330, 545]],
    ['hanwudi','118.png',[92, 0, 145, 330, 444]],
    ['liuxiu','125.jpg',[117, 18, 142, 330, 426]],
    ['liubei','130.jpg',[81, 29, 108, 250, 361]],
    ['sunquan','175.jpg',[78, 25, 110, 250, 339]],
    ['yangjian','0.jpg',[80, 25, 110, 250, 369]],
    ['yangguang','1.jpg',[79, 44, 98, 250, 392]],
    ['lishimin','3.jpg',[70, 0, 115, 250, 479]],
    ['wuzetian','94.jpg',[32, 22, 180, 250, 309]],
    ['tangxuanzong','9.jpg',[31, 9, 182, 250, 278]],
    ['licunxu','142.jpg',[59, 36, 118, 250, 528]],
    ['chairong','147.jpg',[22, 0, 210, 250, 274]],
    ['liyu_nt','161.gif',[30, 2, 185, 250, 263]],
    ['zhaokuangyin','21.jpg',[112, 7, 99, 330, 370]],
    ['genghiskhan','134.jpg',[19, 41, 208, 250, 318]],
    ['kublaikhan','39.jpg',[22, 62, 205, 250, 312]],
    ['zhuyuanzhang','51.jpg',[124, 130, 82, 330, 537]],
    ['zhudi','52.jpg',[111, 78, 102, 330, 479]],
    ['nurhaci','109.jpg',[114, 87, 102, 330, 580]],
    ['huangtaiji','110.jpg',[112, 63, 106, 330, 594]],
    ['kangxi','66.jpg',[112, 40, 106, 330, 522]],
    ['yongzheng','67.jpg',[112, 33, 106, 330, 552]],
    ['qianlong','68.jpg',[117, 74, 96, 330, 443]]
  ]){
    const source=window.ATLAS_RULERS.portraits[file];
    portraits.set(key,{i:0,crop,src:'assets/rulers/'+file,
      credit:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(source)});
  }
  for(const [key,{file,source,crop,sheet,asset,attribution,ext='jpg'}] of Object.entries(window.ATLAS_QUNYING.portraits)){
    const filename=asset||(sheet?'qunying'+(sheet===true?'':sheet)+'.png':key+'.'+ext);
    const src=file?'assets/rulers/'+file:'assets/people/'+filename;
    const credit=sheet?null:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(source||window.ATLAS_RULERS.portraits[file]);
    portraits.set(key,{i:0,src,crop,credit,sheet,attribution});
  }
  const people = window.ATLAS_LORE_DATA.PERSON_PROFILES.filter(p => !p.isRelic);
  const featured = art.map(key => people.find(p => p.key === key));
  const ordered = [...featured, ...people.filter(p => !art.includes(p.key))];
  const dialog = document.getElementById('people');
  const trigger = document.getElementById('people-open');
  const mapsTrigger = document.getElementById('maps-open');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const button = (label, cls, click) => {
    const b = el('button', cls, label);
    b.type = 'button';
    b.onclick = click;
    return b;
  };
  const t = (a, zh, en) => a.locale === 'en' ? en : a._zh(zh);
  const name = (a,p) => t(a,p.zh,p.en);
  const desc = (a,p) => t(a,p.courtesyZh,p.courtesyEn);
  const eraName = (a,p) => p.realm?t(a,...p.realm):p.key==='mozi'?t(a,'春秋战国之际','Early Warring States'):p.dynastyKey==='chunqiu'?(p.span?.[1]<-1046?t(a,'商','Shang dynasty'):p.span?.[1]<-770?t(a,'西周','Western Zhou'):t(a,'春秋','Spring and Autumn era')):a.dynastyName(a.dynasties.find(d => d.key === p.dynastyKey));
  const note = a => t(a,'人物卡使用历史照片、传世画像或示意插画。连线按史事地点顺序示意，部分事件仅与人物相关，不能据此认定本人到访或会面。','Portraits include historical photos and illustrative artwork. Connections show event locations, not verified journeys or meetings.');
  function face(a,p) {
    const {i,src,crop} = portraits.get(p.key) || {i:-1};
    const n = el('span','cj-face');
    n.setAttribute('aria-hidden','true');
    if (i < 0) n.textContent = a._zh(p.zh.slice(0,1));
    else {
      n.style.backgroundImage = 'url('+src+')';
      if(crop){
        const [x,y,w,iw,ih]=crop;
        if(p.key==='shantao'||p.key==='ruanji'||p.key==='xiangxiu'||p.key==='liuling')n.style.filter='contrast(1.35) brightness(.93)';
        if(p.key==='shangguanwaner')n.style.filter='contrast(2.3) brightness(.73)';
        n.style.backgroundSize=iw/w*100+'% auto';
        // A single-row sheet has no vertical travel.
        n.style.backgroundPosition=(iw===w?0:x/(iw-w)*100)+'% '+(ih===w?0:y/(ih-w)*100)+'%';
        return n;
      }
      n.style.backgroundPosition = (i%4*100/3)+'% '+(Math.floor(i/4)*100/3)+'%';
    }
    return n;
  }
  function visit(a,ps) {
    if (a.mobileChronicleOpen) a.toggleMobileChronicle(false);
    if (a.openPersonChronicle(ps)) dialog.close();
  }
  const readings = window.ATLAS_READINGS;
  const forPerson = p => readings.filter(r=>r.person===p.key).sort((x,y)=>x.year-y.year);
  const kindName = (a,k) => t(a,...({'诗':['诗词曲赏析','Poetry and song'],'文':['作品导读','Works'],'政':['政策解读','Policy'],'科':['科学发现','Science'],'旅':['旅行见闻','Travel'],'史':['史事专题','History'],'交':['人物交往','Connections']})[k]);
  const yearName = (a,y) => t(a,(y<0?'前':'')+Math.abs(y)+'年',y<0?-y+' BCE':String(y));
  const recordDate=(a,item)=>item.period?t(a,...item.period):yearName(a,item.year);
  function readingDate(a,r){
    const context=window.ATLAS_WOMEN.contexts[readingKey(r)];
    return recordDate(a,r)+(context?' · '+t(a,...context):'');
  }
  const yearQuery = (a,y) => y<0?(a.locale==='en'?-y+' BCE':'前'+-y):String(y);
  // Preserve old stop numbers. Red Cliff was written during the Huangzhou stay.
  const stopYear = r => r.anchor??r.year;
  const matchesStop = (r,e) => e?.year===stopYear(r) && (!r.siteHint || e.siteZh.includes(r.siteHint));
  const bios = new Map(readings.filter(r=>r.bio).map(r=>[r.person,r]));
  for(const bio of (window.ATLAS_BIOS||[]))bios.set(bio.person,bio);
  function lifeSpan(a,p,adhoc=false){
    if(p.isSpecialMap)return '';
    const dates=bios.get(p.key)?.dates;
    return dates?t(a,...dates):a._formatPersonSpan(p.span,adhoc);
  }
  const reader = el('dialog','cj-reader');
  document.body.append(reader);
  reader.onclose=()=>{
    const url=new URL(location.href);
    if(url.searchParams.has('reading')) {
      url.searchParams.delete('reading');
      history.replaceState(history.state,'',url);
    }
  };
  reader.onkeydown = e=>e.stopPropagation();
  reader.setAttribute('aria-labelledby','cj-read-title');
  const byKey=new Map(people.map(p=>[p.key,p]));
  const ties=p=>window.ATLAS_CONNECTIONS.filter(link=>link.who.includes(p.key));
  const indexCache=new WeakMap();
  function catalog(a) {
    const version=[a.locale,a._fullSnapshotsLoaded,!!a.enLocale].join('/');
    if(indexCache.get(a)?.version===version) return indexCache.get(a).entries;
    const entries=new Map(people.map(p=>[p.key,a._buildPersonTracksAndEvents([p])?.events||[]]));
    indexCache.set(a,{version,entries});
    return entries;
  }
  const site=(a,e)=>t(a,e.siteZh,e.siteEn||e.siteZh);
  const book=el('dialog','cj-reader cj-book');
  book.setAttribute('aria-labelledby','book-title');
  book.onkeydown=e=>e.stopPropagation();
  document.body.append(book);
  const volumes=[
    {id:'song',number:'01',title:'北宋五人志',en:'Northern Song',erasList:['beisong'],...window.ATLAS_SONG},
    {id:'tang',number:'02',title:'大唐诗人山河志',en:'Poets of the Tang',erasList:['tang'],...window.ATLAS_TANG},
    {id:'sanguo',number:'03',title:'三国人物风云志',en:'Three Kingdoms',erasList:['sanguo'],...window.ATLAS_KINGDOMS},
    {id:'han',number:'04',title:'大汉雄风与丝路万里',en:'Han & the Silk Road',erasList:['xihan','donghan'],...window.ATLAS_HAN},
    {id:'nansong',number:'05',title:'南宋词人与山河防线',en:'Southern Song',erasList:['nansong'],...window.ATLAS_NANSONG},
    {id:'ming',number:'06',title:'大明风云人物志',en:'Lives of the Ming',erasList:['ming'],...window.ATLAS_MING},
    {id:'qing',number:'07',title:'晚清变局与近代中国',en:'China in the Late Qing',erasList:['qing'],...window.ATLAS_QING},
    {id:'women',number:'08',title:'千古才女与她们的山河',en:'Women of Letters and Their Landscapes',erasList:[],...window.ATLAS_WOMEN},
    {id:'qunying',number:'09',title:'百代群英',en:'Lives across the ages',erasList:['xijin','dongjin','nanbei'],...window.ATLAS_QUNYING}
  ];
  const paths=new Map(),owner=new Map();
  for(const v of volumes){
    for(const bio of v.bios)bios.set(bio.person,bio);
    for(const path of v.paths){
      owner.set(path,v);
      for(const key of path.keys)paths.set(key,path);
    }
  }
  const volume=el('dialog','cj-reader cj-book cj-volume');
  volume.setAttribute('aria-labelledby','cj-volume-title');
  volume.onkeydown=e=>e.stopPropagation();
  document.body.append(volume);
  const readingKey=r=>r.person+'-'+r.year;
  const chapters=new Map(readings.map(r=>[readingKey(r),r]));
  const routeFor=r=>paths.get(readingKey(r));
  const comparison=r=>owner.get(routeFor(r))?.comparisons?.[readingKey(r)];
  const {works,forReading,forCitation}=window.ATLAS_TEXTS;
  const verseDialog=el('dialog','cj-reader cj-verse-dialog');
  verseDialog.onkeydown=e=>e.stopPropagation();
  verseDialog.setAttribute('aria-labelledby','cj-verse-title');
  document.body.append(verseDialog);
  verseDialog.onclose=()=>{
    const url=new URL(location.href);
    if(url.searchParams.has('poem')){
      url.searchParams.delete('poem');
      history.replaceState(history.state,'',url);
    }
  };
  function original(a,title,showTitle=true){
    const work=works[title];
    const block=el('section','cj-original');
    block.lang=a.locale==='zh-tw'?'zh-Hant':'zh-Hans';
    block.append(el('small','',t(a,'原文','Original')+'  ·  '+a._zh(work.author)));
    if(showTitle)block.append(el('h4','',a._zh(title)));
    if(work.preface)block.append(el('p','cj-preface',a._zh(work.preface)));
    const body=el('div','cj-lines');
    work.lines.forEach((line,i)=>{
      const row=el('div',/^其[一二]$/.test(line)?'cj-part':'',a._zh(line));
      if(work.breaks?.includes(i))row.classList.add('cj-stanza');
      body.append(row);
    });
    block.append(body);
    if(work.note)block.append(el('small','cj-variant',a._zh(work.note)));
    const link=cite(a,work.source,'核对底本 · '+new URL(work.source).hostname);
    block.append(link);
    return block;
  }
  function textGenre(key,w){
    if(/西厢记|牡丹亭|一枝花|夜行船|大德歌|天净沙|醉太平/.test(key))return 'qu';
    if(/序$|记$|赋$|铭$|说$|表$|传$/.test(key)||w.lines.some(l=>l.length>45))return 'prose';
    if(/·/.test(key)&&/长相思|木兰花|点绛唇|望江南|传言玉女|临江仙|六州歌头|念奴娇|定风波|水调歌头|武陵春|破阵子|永遇乐|满江红|如梦令|声声慢|青玉案|扬州慢|钗头凤|虞美人|谒金门|减字木兰花|菩萨蛮|清平乐|蝶恋花|浣溪沙|鹧鸪天|卜算子|水龙吟|贺新郎|江城子|西江月|沁园春|渔家傲|苏幕遮|一剪梅|醉花阴|声声慢|我侬词/.test(key)||/我侬词/.test(key))return 'ci';
    return 'shi';
  }
  function showText(a,title){
    const tr=(zh,en)=>t(a,zh,en);
    const top=el('div','cj-head');
    const label=el('h2','',tr('诗文原典','Original texts'));
    label.id='cj-verse-title';
    const totalCount=Object.keys(works).length;
    const vCount=el('span','cj-count',tr(totalCount+' 篇',totalCount+' texts'));
    const close=button('×','cj-close',()=>verseDialog.close());
    close.setAttribute('aria-label',tr('关闭','Close'));
    top.append(label,vCount,close);
    const page=el('div','cj-article');
    const list=el('div','cj-text-list');
    const search=el('input','');
    search.type='search';
    search.placeholder=tr('搜篇名、作者或原句','Title, author or Chinese phrase');
    search.setAttribute('aria-label',search.placeholder);
    const tools=el('div','cj-tools');
    tools.append(search);
    const genreBar=el('div','cj-verse-genres');
    let curGenre='';
    const genres=[
      ['','全部','All'],
      ['shi','古诗','Poetry'],
      ['ci','宋词','Ci Lyrics'],
      ['qu','元曲戏文','Opera & Qu'],
      ['prose','古文辞赋','Prose & Fu']
    ];
    for(const [gk,gz,ge] of genres){
      const b=button(tr(gz,ge),'cj-link',()=>{
        curGenre=gk;
        for(const child of genreBar.children)child.setAttribute('aria-pressed',String(child===b));
        search.oninput();
      });
      b.setAttribute('aria-pressed',String(!gk));
      genreBar.append(b);
    }
    const browse=()=>{
      page.replaceChildren(list);
      verseDialog.replaceChildren(top,tools,genreBar,page);
      verseDialog.scrollTop=0;
    };
    const open=key=>{
      const back=button(tr('‹ 全部作品','‹ All works'),'cj-link',browse);
      const direct=el('a','cj-cite',tr('原文直达 ↗','Permalink ↗'));
      direct.href='?poem='+encodeURIComponent(key)+(a.locale==='en'||a.locale==='zh-tw'?'&lang='+a.locale:'');
      direct.target='_blank';direct.rel='noopener';
      const bar=el('div','cj-book-actions');
      bar.append(back,direct);
      page.replaceChildren(bar,original(a,key));
      for(const r of readings.filter(r=>forReading(r).includes(key))){
        const link=el('a','cj-cite',readingDate(a,r)+' · '+t(a,r.title,r.en)+' ↗');
        link.href='?reading='+readingKey(r)+(a.locale==='en'||a.locale==='zh-tw'?'&lang='+a.locale:'');
        link.target='_blank';link.rel='noopener';
        page.append(link);
      }
      verseDialog.replaceChildren(top,page);
      verseDialog.scrollTop=0;
    };
    search.oninput=()=>{
      const q=a._toHans(search.value.trim());
      list.replaceChildren();
      let shown=0;
      for(const [key,w] of Object.entries(works)){
        if(curGenre&&textGenre(key,w)!==curGenre)continue;
        if(q&&![key,w.author,w.preface,...w.lines].some(x=>x?.includes(q)))continue;
        shown++;
        list.append(button(a._zh(w.author+' · '+key)+' ›','cj-feature',()=>open(key)));
      }
      vCount.textContent=tr(shown+' / '+totalCount+' 篇',shown+' / '+totalCount);
      if(!list.children.length)list.append(el('p','',tr('没有找到这句，试试更短的词。','Try a shorter phrase.')));
    };
    search.oninput();
    if(title)open(title);else browse();
    a.stopAutoplay();
    verseDialog.showModal();
  }
  function textButton(a,title){
    return button(t(a,'读全文 · '+title,'Full text · '+title)+' ›','cj-link cj-text-link',e=>{
      e.stopPropagation();
      showText(a,title);
    });
  }
  function evidence(a,entry,v){
    const tr=(zh,en)=>t(a,zh,en);
    const block=el('section','cj-evidence');
    const head=v?.comparisonHeading||['史传与演义','History & fiction'];
    block.append(el('strong','',tr(head[0]+' · '+entry.title,head[1]+' · '+entry.en)));
    entry.layers.forEach((layer,i)=>{
      const row=el('div','');
      let link;
      if(layer.labelEn){
        link=cite(a,layer.url,layer.label);
        if(a.locale==='en')link.textContent=layer.labelEn+' ↗';
      } else {
        const novel=i===entry.layers.length-1;
        const label=novel?'《三国演义》'+layer.label:i?layer.label:'《三国志·'+layer.label+'》';
        link=cite(a,layer.url,label);
        if(a.locale==='en')link.textContent=(novel?'Romance of the Three Kingdoms':i?'Pei’s commentary':'Records of the Three Kingdoms')+' ↗';
      }
      row.append(link,el('p','',tr(layer.body,layer.bodyEn)));
      block.append(row);
    });
    return block;
  }
  function parallels(a,path){
    const tr=(zh,en)=>t(a,zh,en);
    const v=owner.get(path);
    const group=v.parallels[v.paths.indexOf(path)];
    const block=el('details','cj-parallel');
    if(group.notes){
      block.append(el('summary','',tr('首尾对读 · '+group.title,'Compare · '+group.en)));
      const pair=el('div','cj-pair');
      for(const item of group.notes){
        const card=el('section','');
        card.append(el('strong','',tr(item.caption,item.captionEn)),el('p','',tr(item.summary,item.summaryEn)),cite(a,item.url));
        pair.append(card);
      }
      block.append(pair);
      return block;
    }
    block.append(el('summary','',tr('原文对读 · '+group.title,'Read together · '+group.en)));
    const pair=el('div','cj-pair');
    for(const q of group.quotes){
      const card=el('section','');
      card.append(el('strong','',a._zh(q.caption)),el('p','',a._zh(q.quote)),cite(a,q.url));
      const title=forCitation(q.caption);
      if(title)card.append(textButton(a,title));
      pair.append(card);
    }
    block.append(pair,el('p','',tr(group.body,group.bodyEn)),
      el('small','',tr('节选采用现代标点，点资料可核对原文。','Chinese excerpts with modern punctuation. Follow the links for the original texts.')));
    return block;
  }
  function showVolume(a,path,worldYear){
    const v=owner.get(path);
    a.stopAutoplay();
    const tr=(zh,en)=>t(a,zh,en);
    const top=el('div','cj-head');
    const title=el('h2','',tr(v.title,v.en));
    title.id='cj-volume-title';
    const close=button('×','cj-close',()=>volume.close());
    close.setAttribute('aria-label',tr('关闭','Close'));
    top.append(title,close);
    const page=el('div','cj-page');
    const cast=el('div','cj-cast cj-cast-'+v.id+(v.bios.length===8?' cj-eight':v.bios.length===6?' cj-six':''));
    for(const {person} of v.bios){
      const p=byKey.get(person);
      const portrait=button('','cj-portrait',()=>biography(a,p));
      portrait.append(face(a,p),el('strong','',name(a,p)));
      cast.append(portrait);
    }
    const tabs=el('div','cj-routes');
    const panel=el('section','cj-itinerary');
    const partGroups=el('div','cj-part-groups');
    const parts=el('div','cj-parts');
    const partTitle=el('strong','cj-part-title');
    const topicLinks=el('div','chron-links');
    const partShort=[
      ['魏晋竹林','Wei–Jin & Grove'],['两晋南北','Jin & North–South'],['乱世风骨','Age of Division'],
      ['两汉丝路','Han & Silk Road'],['春秋战国','Rival States'],['大秦楚汉','Qin & Chu–Han'],
      ['盛唐气象','High Tang'],['中晚唐诗心','Later Tang'],['五代词话','Five Dynasties'],
      ['北宋文治','Northern Song'],['靖康南渡','Jingkang Crisis'],['崖山落日','Fall of Song'],['大元四海','Yuan Empire'],
      ['大明开国','Ming Founding'],['永乐远航','Yongle & Voyages'],['万历海防','Ming Renewal'],
      ['辽东甲申','1644 Transition'],['南明孤帆','Southern Ming'],['康乾盛世','High Qing'],
      ['近代启蒙','Late Qing & New Culture'],['民国抗战','Republic & Wartime'],['红妆丝路','Women & Silk Road'],
      ['两弹一星','PRC Science'],['医药百工','Medicine & Arts'],['儒道释思想','Three Teachings'],
      ['现代文艺','Modern Letters & Art'],['戏曲名著','Opera, Novels & Gardens'],['乐律典籍','Music & Libraries'],
      ['先秦霸业','Pre-Qin Hegemons'],['两汉建安','Han & Jian’an'],['两晋大隋','Jin to Sui'],['大唐诗星','Tang Poets'],['两宋八大家','Song Masters'],['吴门史学','Wumen & History'],['商周孔门','Shang–Zhou & Lu'],['战国百家','Warring States (600)'],['汉晋补遗','Han–Wei–Jin'],['三国将相','Three Kingdoms'],['唐明清文苑','Tang–Ming–Qing'],['边塞名将','Generals (50 Maps)'],['抗战将星','WWII Fronts'],['万里边疆','Frontiers'],['星辰大海','Stars and seas'],['医道千秋','Medicine'],['百工巧艺','Crafts']
    ];
    const partBands=[
      ['先秦汉晋 · 1–6','Early–Jin · 1–6',0,5],
      ['唐宋元 · 7–13','Tang–Yuan · 7–13',6,12],
      ['明清风云 · 14–19','Ming–Qing · 14–19',13,18],
      ['近现代与增补 · 20–'+v.parts.length,'Modern & More · 20–'+v.parts.length,19,99],
      ['全部'+v.parts.length+'批','All '+v.parts.length,0,99]
    ];
    let activeBand=-1;
    function syncPartBand(bandIdx){
      activeBand=bandIdx;
      const [,,lo,hi]=partBands[bandIdx]||[0,0,0,99];
      [...partGroups.children].forEach((b,g)=>b.setAttribute('aria-pressed',String(g===bandIdx)));
      [...parts.children].forEach((b,j)=>{b.hidden=j<lo||j>hi;});
    }
    const grove=el('details','cj-poem cj-grove');
    const kangzhanGroup=el('details','cj-poem cj-grove');
    const mingjiangGroup=el('details','cj-poem cj-grove');
    const wenrenGroup=el('details','cj-poem cj-grove');
    const sanguo38Group=el('details','cj-poem cj-grove');
    const hanjinGroup=el('details','cj-poem cj-grove');
    const zhanguo600Group=el('details','cj-poem cj-grove');
    const shangzhouGroup=el('details','cj-poem cj-grove');
    const shixueGroup=el('details','cj-poem cj-grove');
    const songciGroup=el('details','cj-poem cj-grove');
    const tangshiGroup=el('details','cj-poem cj-grove');
    const liuchaosuiGroup=el('details','cj-poem cj-grove');
    const lianghanGroup=el('details','cj-poem cj-grove');
    const xianqinGroup=el('details','cj-poem cj-grove');
    const yuelvGroup=el('details','cj-poem cj-grove');
    const xiquGroup=el('details','cj-poem cj-grove');
    const wenyiGroup=el('details','cj-poem cj-grove');
    const sijiaGroup=el('details','cj-poem cj-grove');
    const baigongGroup=el('details','cj-poem cj-grove');
    const liangdanGroup=el('details','cj-poem cj-grove');
    const silkWomenGroup=el('details','cj-poem cj-grove');
    const minguoGroup=el('details','cj-poem cj-grove');
    const jindaiGroup=el('details','cj-poem cj-grove');
    const kangqianGroup=el('details','cj-poem cj-grove');
    const nanmingGroup=el('details','cj-poem cj-grove');
    const jiashenGroup=el('details','cj-poem cj-grove');
    const wanliGroup=el('details','cj-poem cj-grove');
    const oceanGroup=el('details','cj-poem cj-grove');
    const riseGroup=el('details','cj-poem cj-grove');
    const yuanGroup=el('details','cj-poem cj-grove');
    const yashanGroup=el('details','cj-poem cj-grove');
    const jingkangGroup=el('details','cj-poem cj-grove');
    const songEraGroup=el('details','cj-poem cj-grove');
    const fiveGroup=el('details','cj-poem cj-grove');
    const lateTangGroup=el('details','cj-poem cj-grove');
    const tangGroup=el('details','cj-poem cj-grove');
    const qinGroup=el('details','cj-poem cj-grove');
    const statesGroup=el('details','cj-poem cj-grove');
    const hanGroup=el('details','cj-poem cj-grove');
    if(v.parts) {
      if(v.parts.length>12){
        partBands.forEach(([zh,en],g)=>{
          partGroups.append(button(tr(zh,en),'cj-link',()=>syncPartBand(g)));
        });
      }
      v.parts.forEach(({route,portrait},n)=>{
        const count=(v.parts[n+1]?.portrait??v.bios.length)-portrait;
        const label=tr('第'+(n+1)+'批 · '+count+' 人','Part '+(n+1)+' · '+count);
        const btn=button('','cj-link cj-part-btn',()=>choose(v.paths[route]));
        const sub=partShort[n];
        if(sub&&v.parts.length>12){
          btn.append(el('b','',label),el('small','',tr(...sub)));
        }else btn.textContent=label;
        parts.append(btn);
      });
    }
    function choose(current){
      const i=v.paths.indexOf(current);
      if(v.parts){
        const n=v.parts.findLastIndex(part=>part.route<=i);
        if(v.parts.length>12 && activeBand!==4){
          const autoBand=partBands.findIndex(([,,lo,hi],g)=>g<4&&n>=lo&&n<=hi);
          if(autoBand>=0)syncPartBand(autoBand);
        }
        const start=v.parts[n],end=v.parts[n+1];
        partTitle.textContent=start.title?tr(...start.title):tr('魏晋南北朝','The divided realm');
        grove.hidden=!!(start.han||start.states||start.qinHan||start.tang||start.lateTang||start.five||start.songEra||start.jingkang||start.yashan||start.yuanRoads||start.mingRise||start.yongle||start.wanli||start.jiashen||start.nanming||start.kangqian||start.jindai||start.minguo||start.silkWomen||start.liangdan||start.baigong||start.sijia||start.wenyi||start.xiqu||start.yuelv||start.xianqin||start.lianghan||start.liuchaosui||start.tangshi||start.songci||start.shixue||start.shangzhou||start.zhanguobaijia||start.hanjin||start.sanguojiang||start.wenren||start.mingjiang||start.kangzhan||start.borderlands||start.skies||start.medicine||start.crafts);
        kangzhanGroup.hidden=!start.kangzhan;
        mingjiangGroup.hidden=!start.mingjiang;
        wenrenGroup.hidden=!start.wenren;
        sanguo38Group.hidden=!start.sanguojiang;
        hanjinGroup.hidden=!start.hanjin;
        zhanguo600Group.hidden=!start.zhanguobaijia;
        shangzhouGroup.hidden=!start.shangzhou;
        shixueGroup.hidden=!start.shixue;
        songciGroup.hidden=!start.songci;
        tangshiGroup.hidden=!start.tangshi;
        liuchaosuiGroup.hidden=!start.liuchaosui;
        lianghanGroup.hidden=!start.lianghan;
        xianqinGroup.hidden=!start.xianqin;
        yuelvGroup.hidden=!start.yuelv;
        xiquGroup.hidden=!start.xiqu;
        wenyiGroup.hidden=!start.wenyi;
        sijiaGroup.hidden=!start.sijia;
        baigongGroup.hidden=!start.baigong;
        liangdanGroup.hidden=!start.liangdan;
        silkWomenGroup.hidden=!start.silkWomen;
        minguoGroup.hidden=!start.minguo;
        jindaiGroup.hidden=!start.jindai;
        kangqianGroup.hidden=!start.kangqian;
        nanmingGroup.hidden=!start.nanming;
        jiashenGroup.hidden=!start.jiashen;
        topicLinks.hidden=!(start.jiashen||start.nanming||start.kangqian||start.jindai||start.minguo||start.silkWomen||start.liangdan||start.baigong||start.sijia||start.wenyi||start.xiqu||start.yuelv||start.xianqin||start.lianghan||start.liuchaosui||start.tangshi||start.songci||start.shixue||start.shangzhou||start.zhanguobaijia||start.hanjin||start.sanguojiang||start.wenren||start.mingjiang||start.kangzhan||start.borderlands||start.skies||start.medicine||start.crafts);
        wanliGroup.hidden=!start.wanli;
        oceanGroup.hidden=!start.yongle;
        riseGroup.hidden=!start.mingRise;
        yuanGroup.hidden=!start.yuanRoads;
        yashanGroup.hidden=!start.yashan;
        jingkangGroup.hidden=!start.jingkang;
        songEraGroup.hidden=!start.songEra;
        fiveGroup.hidden=!start.five;
        lateTangGroup.hidden=!start.lateTang;
        tangGroup.hidden=!start.tang;
        qinGroup.hidden=!start.qinHan;
        statesGroup.hidden=!start.states;
        hanGroup.hidden=!start.han;
        [...parts.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
        [...cast.children].forEach((b,j)=>b.hidden=j<start.portrait||j>=(end?.portrait??Infinity));
        [...tabs.children].forEach((b,j)=>b.hidden=j<start.route||j>=(end?.route??Infinity));
      }
      for(const [index,b] of [...tabs.children].entries()) b.setAttribute('aria-pressed',String(i===index));
      const share=el('a','cj-cite',tr('本线直达 ↗','Route link ↗'));
      share.href='?volume='+v.id+'&route='+(i+1)+(a.locale==='en'||a.locale==='zh-tw'?'&lang='+a.locale:'');
      share.target='_blank';share.rel='noopener';
      panel.replaceChildren(el('p','',tr(current.body,current.bodyEn)),parallels(a,current));
      if(v.comparisons){
        const head=v.comparisonHeading||['史传与演义','History & fiction'];
        const vNote=v.volumeNote||['地图标出相关史事，书信、政令及异说的地点见各篇说明。','Pins locate events. See each chapter for location caveats.'];
        const topics=el('div','cj-topics');
        topics.append(el('small','',tr(...head)));
        for(const key of current.keys){
          const r=chapters.get(key),entry=comparison(r);
          if(entry)topics.append(button(tr(entry.title,entry.en),'cj-link',()=>read(a,byKey.get(r.person),r)));
        }
        panel.append(topics,el('small','cj-volume-note',tr(...vNote)));
      }
      const currentBatch=v.parts?.findLast(part=>part.route<=i);
      if(currentBatch?.crafts){
        topicLinks.replaceChildren(chronicleLink(a,'buildcraft'),chronicleLink(a,'silkware'));
        panel.append(textButton(a,i-currentBatch.route===3?'蚕妇':'陶者'));
      }
      if(currentBatch?.medicine){
        topicLinks.replaceChildren(chronicleLink(a,'medline'),chronicleLink(a,'herbways'));
        panel.append(el('small','cj-volume-note',tr('医史阅读 · 录入第700位人物。图点兼标文献所述地域、任地和刊书背景。古代病名和医说仅供历史阅读。','Medical history · 700 lives. Markers include places mentioned in texts and publishing contexts. Historical accounts are for study only.')));
        if(i===currentBatch.route+2)panel.append(textButton(a,'寻隐者不遇'));
      }
      if(currentBatch?.skies){
        topicLinks.replaceChildren(chronicleLink(a,'skywatch'),chronicleLink(a,'surveyworks'));
        if(i===currentBatch.route+3)panel.append(voyageLink(a,7),textButton(a,'旅夜书怀'),textButton(a,'六月二十日夜渡海'));
      }
      if(currentBatch?.borderlands){
        topicLinks.replaceChildren(chronicleLink(a,'northlands'),chronicleLink(a,'snowroad'));
        panel.append(el('small','cj-volume-note',tr('按同时期的时间轴分段检索，政权见人物署名。地图标注史事关联地，含使者目的地与文书所指区域。','Search uses contemporary timeline bands. Labels give affiliations. Points can mark an envoy’s destination or a region discussed in a document.')));
      }
      if(currentBatch?.kangzhan){
        topicLinks.replaceChildren(chronicleLink(a,'kangzhan1'),chronicleLink(a,'kangzhan2'));
        const kz41=[['zhangzizhong-1940','zuoquan-1942','daianlan-1942'],['zhangzizhong-1940','jiangjieshi-1937','meiyiqi-1938'],['zuoquan-1942','daianlan-1942','maozedong-1935']];
        for(const id of kz41[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.mingjiang){
        topicLinks.replaceChildren(chronicleLink(a,'tangsongjiang'),chronicleLink(a,'qingjiang'));
        const mj40=[['lijing-630','guoziyi-757','yuefei-1140'],['qijiguang-1561','yuanchonghuan-1626','niangengyao-1724'],['fengzicai-1885','dengshichang-1894','liangqichao-1898']];
        for(const id of mj40[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.wenren){
        topicLinks.replaceChildren(chronicleLink(a,'mingwen'),chronicleLink(a,'qingwen'));
        const wr39=[['wangbo-675','wentingyun-858','xuwei-1566'],['fengmenglong-1620','yuanhongdao-1595','qianqianyi-1645'],['zhengbanqiao-1746','yuanmei-1748','luozhenyu-1915']];
        for(const id of wr39[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.sanguojiang){
        topicLinks.replaceChildren(chronicleLink(a,'weishu'),chronicleLink(a,'jiangdong'));
        const sg38=[['xunyu-200','guojia-207','caocao-208'],['zhugeliang-227','guanyu-219','zhaoyun-208'],['zhouyu-208','lusu-208','luxun-222']];
        for(const id of sg38[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.hanjin){
        topicLinks.replaceChildren(chronicleLink(a,'hanfeng'),chronicleLink(a,'weijin'));
        const hj37=[['xiaohe--202','zhoubo--180','suwu--100'],['zhangqian--138','banchao-73','mayuan-42'],['zhengxuan-158','zuchongzhi-462','jikang-262']];
        for(const id of hj37[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.zhanguobaijia){
        topicLinks.replaceChildren(chronicleLink(a,'sigongzi'),chronicleLink(a,'baijia'));
        const zg36=[['shangyang--356','wuqi--382'],['xinlingjun--257','yueyi--284','baiqi--260'],['zhuangzi--330','suqin--333','hanfei--233']];
        for(const id of zg36[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.shangzhou){
        topicLinks.replaceChildren(chronicleLink(a,'shangzhou'),chronicleLink(a,'kongmen'));
        const sz35=[['qihuangong--651','kongzi--518'],['jinwengong--632','fanli--473'],['mozi--445','kongzi--518']];
        for(const id of sz35[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.shixue){
        topicLinks.replaceChildren(chronicleLink(a,'wumen'),chronicleLink(a,'shixue'));
        const sx34=[['tangyin-1505','lizhi-1590'],['wangguowei-1925','hushi-1917'],['meiyiqi-1938','zhukezhen-1938']];
        for(const id of sx34[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.songci){
        topicLinks.replaceChildren(chronicleLink(a,'badajia'),chronicleLink(a,'songhua'));
        const sc33=[['ouyangxiu-1046','sushi-1082','wanganshi-1069'],['huangtingjian-1095','zhangzeduan-1111'],['zhuxi-1179','xinqiji-1205']];
        for(const id of sc33[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.tangshi){
        topicLinks.replaceChildren(chronicleLink(a,'chutang'),chronicleLink(a,'wantang'));
        const ts32=[['libai-742','wangwei-740'],['dufu-757','yanzhenqing-758'],['hanyu-819','baijuyi-816','lishangyin-851']];
        for(const id of ts32[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.liuchaosui){
        topicLinks.replaceChildren(chronicleLink(a,'wenxin'),chronicleLink(a,'feishui'));
        const lc31=[['wangxizhi-353','gukaizhi-390'],['wangdao-318','xielingyun-423'],['shenyue-488','lishimin-626']];
        for(const id of lc31[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.lianghan){
        topicLinks.replaceChildren(chronicleLink(a,'hanfu'),chronicleLink(a,'jianan'));
        const lh30=[['simaqian--104','bangu-92'],['dongzhongshu--134','xushen-100'],['zhangzhongjing-200','caocao-207','caopi-217']];
        for(const id of lh30[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.xianqin){
        topicLinks.replaceChildren(chronicleLink(a,'chunqiu'),chronicleLink(a,'zhanguo'));
        const xq29=[['guanzhong--656','kongzi--518'],['wuzixu--506','sunwuqi--510'],['shangyang--356','lianpo--279'],['qinshihuang--221']];
        for(const id of xq29[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.yuelv){
        topicLinks.replaceChildren(chronicleLink(a,'yuelv'),chronicleLink(a,'diancang'));
        const ylRelated=[['caiyan-207','jikang-263'],['jiyun-1781','shenkuo-1088'],['wangguowei-1925'],['caiyuanpei-1917','nieer-1935','xianxinghai-1939']];
        for(const id of ylRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.xiqu){
        topicLinks.replaceChildren(chronicleLink(a,'xiqu'),chronicleLink(a,'mingzhu'));
        const xqRelated=[['guanhanqing-1290','mazhiyuan-1295'],['kongshangren-1699','meilanfang-1941'],['caoxueqin-1754','wujingzi-1749','pusongling-1679'],['tangyin-1505']];
        for(const id of xqRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.wenyi){
        topicLinks.replaceChildren(chronicleLink(a,'wentan'),chronicleLink(a,'yishu'));
        const wyRelated=[['zhoushuren-1918','hushi-1917'],['linhuiyin-1934','wenyiduo-1926'],['changshuhong-1943','zhuda-1690'],['meiyiqi-1938','wenyiduo-1946']];
        for(const id of wyRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.sijia){
        topicLinks.replaceChildren(chronicleLink(a,'rujia'),chronicleLink(a,'daoshi'));
        const sjRelated=[['mengzi--320','zhuangzi--310'],['huiyuan-402','xuanzang-645'],['wangyangming-1508'],['huangzongxi-1663','guyanwu-1670','wangfuzhi-1675']];
        for(const id of sjRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.baigong){
        topicLinks.replaceChildren(chronicleLink(a,'yigong'),chronicleLink(a,'danqing'));
        const bgRelated=[['lishizhen-1578'],['shenkuo-1088','guoshoujing-1280'],['gukaizhi-385','yanzhenqing-758'],['zhaomengfu-1310','zhuda-1690']];
        for(const id of bgRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.liangdan){
        topicLinks.replaceChildren(chronicleLink(a,'liangdan'),chronicleLink(a,'zhongqi'));
        const ldRelated=[['lisiguang-1934','zhukezhen-1940'],['wujianxiong-1956'],['maoyisheng-1937','houdebang-1943'],['hualuogeng-1940']];
        for(const id of ldRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.silkWomen){
        topicLinks.replaceChildren(chronicleLink(a,'hongzhuang'),chronicleLink(a,'silu'));
        const swRelated=[['banzhao-92','caiyan-207'],['liqingzhao-1127','linhuiyin-1934'],['hanshizhong-1130','liurushi-1645'],['zhangqian--138','banchao-91','zhenghe-1431']];
        for(const id of swRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.minguo){
        topicLinks.replaceChildren(chronicleLink(a,'lianda'),chronicleLink(a,'kexue'));
        const mgRelated=[['zhantianyou-1909'],['caiyuanpei-1917','wangguowei-1925'],['caiyuanpei-1917','hushi-1917','zhoushuren-1918'],['sunzhongshan-1911']];
        for(const id of mgRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.jindai){
        topicLinks.replaceChildren(chronicleLink(a,'jindai'),chronicleLink(a,'qimeng'));
        const jdRelated=[['linzexu-1839','linzexu-1842'],['lihongzhang-1895','dengshichang-1894'],['qiujin-1907','sunzhongshan-1911'],['sunzhongshan-1911']];
        for(const id of jdRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.kangqian){
        topicLinks.replaceChildren(chronicleLink(a,'kangqian'),chronicleLink(a,'qingwen'));
        const kqRelated=[['kangxi-1689','zhengchenggong-1662'],['guyanwu-1670'],['liurushi-1645'],['qianlong-1771']];
        for(const id of kqRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.nanming){
        topicLinks.replaceChildren(chronicleLink(a,'nanming'),chronicleLink(a,'taiwan'));
        const nmRelated=[['zhengchenggong-1659','zhengchenggong-1661','zhengchenggong-1662'],['hongguang-1644','shikefa-1645'],['liurushi-1645'],['zhengchenggong-1662']];
        for(const id of nmRelated[i-currentBatch.route]||[]){
          const entry=chapters.get(id),who=byKey.get(entry?.person);
          if(entry&&who)panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.jiashen){
        topicLinks.replaceChildren(chronicleLink(a,'liaodong'),chronicleLink(a,'jiashen'));
        const parallelsByRoute=[['nurhaci-1616'],['mingshenzong-1582'],['huangtaiji-1636','yuanchonghuan-1630'],['lizicheng-1644'],['liurushi-1645'],['zhengchenggong-1661']];
        for(const id of parallelsByRoute[i-currentBatch.route]){
          const entry=chapters.get(id),who=byKey.get(entry.person);
          panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(currentBatch?.wanli){
        panel.append(defenceLink(a));
        const related=[['wangyangming-1508','wangyangming-1519'],['zhangjuzheng-1573'],['qijiguang-1561','qijiguang-1562','qijiguang-1563'],['zhangjuzheng-1581','zhangjuzheng-1582'],['xuxiake-1613','xuxiake-1618']];
        for(const id of related[i-currentBatch.route]){
          const entry=chapters.get(id),who=byKey.get(entry.person);
          panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(v.parts?.findLast(part=>part.route<=i)?.yongle){
        panel.append(voyageLink(a),el('small','cj-volume-note',tr('延伸阅读 · 北征、远航与守京','Read on · Northern expeditions, voyages and defence')));
        for(const id of ['zhudi-1424','zhenghe-1431','yuqian-1449']){
          const entry=chapters.get(id),who=byKey.get(entry.person);
          panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(v.parts?.findLast(part=>part.route<=i)?.mingRise){
        panel.append(el('small','cj-volume-note',tr('应天府在今南京。旧历岁末有时已跨公历新年。祖籍、战区与诗文关联地单独说明，作年未详的作品不列入同年检索。','Yingtian here is Nanjing. Lunar and calendar years can overlap. Undated works are excluded from year searches.')));
        for(const id of ['zhuyuanzhang-1352','xuda-1369']){
          const entry=chapters.get(id),who=byKey.get(entry.person);
          panel.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,who,entry)));
        }
      }
      if(v.parts?.findLast(part=>part.route<=i)?.yuanRoads){
        panel.append(el('small','cj-volume-note',tr('1271年定国号大元，此前追溯蒙古时期。战场和海岸标大致区域。曲中地点随文说明，作年未详的篇目不计入同年检索。','The Yuan name dates to 1271. Earlier entries cover Mongol history. Battlefields and coasts are approximate. Undated works are excluded from year searches.')));
      }
      if(v.parts?.findLast(part=>part.route<=i)?.yashan){
        panel.append(el('small','cj-volume-note',tr('1276年临安降元，1279年崖山战败。图中战场、受援地与诗中景物均随文说明，海上连线只示先后。','Lin’an surrendered in 1276. The court afloat fell in 1279. Lines at sea show sequence, not exact sailing routes.')));
        if(current.keys.includes('songmodi-1279')){
          for(const [id,zh,en] of [['wentianxiang-1279','过零丁洋','Crossing Lingdingyang'],['wentianxiang-1283','正气歌','Song of Righteousness']]){
            panel.append(button(tr('文天祥 · 《'+zh+'》全文 ›','Wen Tianxiang · '+en+' ›'),'cj-link',()=>read(a,byKey.get('wentianxiang'),chapters.get(id))));
          }
        }
      }
      if(v.parts?.findLast(part=>part.route<=i)?.jingkang){
        panel.append(el('small','cj-volume-note',tr('宋南京应天府在今河南商丘，建康在今江苏南京。地图区分亲历、战场与追忆之地，跨年事件兼注宋历。','Yingtian is modern Shangqiu, Jiankang is Nanjing. Battle sites and remembered places are marked separately.')));
      }
      if(v.parts?.findLast(part=>part.route<=i)?.songEra){
        panel.append(el('small','cj-volume-note',tr('地名随篇标注。诏令发出地、诗中旧游和人物足迹分开记述。晏殊两阕以仕履合读，作年、作地未详。','Decrees, remembered places and journeys are distinguished. Yan Shu’s lyrics are paired with his postings and remain undated.')));
      }
      if(v.parts?.findLast(part=>part.route<=i)?.five){
        panel.append(el('small','cj-volume-note',tr('五代与十国多有并存。词作按相关人物或编选背景合读，未定年的作品不据底图年份断代。','The courts overlapped. Undated lyrics are paired with a court or anthology, not dated by the map.')));
      }
      if(v.parts?.findLast(part=>part.route<=i)?.lateTang){
        panel.append(el('small','cj-volume-note',tr('未定年的诗篇随任职经历或诗中地点合读，底图年份仅供定位。','Undated poems are paired with postings or settings. Map years are guides only.')));
      }
      if(v.parts?.findLast(part=>part.route<=i)?.tang){
        panel.append(el('small','cj-volume-note',tr('诗篇随相关经历合读，未定年的作品不列入同年检索。天宝十四载十二月已跨入公元756年。','Poems are paired with related postings. Undated works are excluded from year searches. The last month of Tianbao 14 extended into 756.')));
      }
      if(v.parts?.findLast(part=>part.route<=i)?.qinHan){
        panel.append(el('small','cj-volume-note',tr('秦与汉初以十月为岁首。公元纪年沿用通行年表，岁首数月与公历年份未必重合。','Qin and early Han years began in month ten. Conventional BCE labels may differ from individual calendar dates.')));
      }
      panel.append(button(tr('沿地图逐站读 ›','Follow on map ›'),'cj-tour',()=>mapChapter(a,chapters.get(current.keys[0]))));
      for(const key of current.keys){
        const r=chapters.get(key),p=byKey.get(r.person);
        const e=catalog(a).get(p.key).find(e=>matchesStop(r,e));
        const row=button('','cj-chapter',()=>read(a,p,r));
        const caption=el('span','');
        const context=r.context||v.contexts?.[key];
        const qualifier=context?tr(...context):'';
        caption.append(el('small','',[name(a,p),e?site(a,e):'',qualifier].filter(Boolean).join(' · ')),el('strong','',tr(r.title,r.en)));
        row.append(el('b','',recordDate(a,r)),caption,el('span','','›'));
        panel.append(row);
      }
      if(v.eras)panel.append(el('small','cj-volume-note',tr('年龄按公元纪年相减估算，生年有争议时省略。年号对应整年，标有“约年”或任期的章节只作时间定位。','Ages use calendar-year differences. Approximate years and postings are guides, not exact dates.')));
      panel.append(share);
    }
    for(const item of v.paths)tabs.append(button(tr(item.title,item.en),'cj-link',()=>choose(item)));
    choose(path);
    page.append(el('small','',tr('人物深读  /  '+v.number+'     ·     点头像读小传，选主题读年谱','Volume '+v.number+' · Choose a portrait or a theme')),cast,tabs,panel);
    if(v.parts){
      if(v.parts.length>12){
        const allMapsBtn=button(tr('专题舆图总览馆 · 全部 '+specialMapsCatalog.length+' 幅交互专题 ›','Interactive Special Maps Hub · All '+specialMapsCatalog.length+' ›'),'cj-feature cj-era-maps',()=>{volume.close();showMapsHub(a);});
        cast.before(allMapsBtn,partGroups);
      }
      cast.before(parts,partTitle,topicLinks);
      for(const [box,label,keys] of [
        [grove,tr('竹林七贤 · 合读七人小传','Seven sages · all biographies'),['jikang','ruanji','shantao','wangrong','xiangxiu','liuling','ruanxian']],
        [kangzhanGroup,tr('前后合读 · 抗战英烈、西南联大与民国先贤','Related lives · WWII heroes, Lianda & Republic leaders'),['sunzhongshan','jiangjieshi','maozedong','zhangzizhong','zuoquan','daianlan','meiyiqi','wenyiduo','zhukezhen','maoyisheng','nieer','xianxinghai','laoshe']],
        [mingjiangGroup,tr('前后合读 · 边塞诗星、岳飞戚继光与近代志士','Related lives · Frontier poets, Yue Fei, Qi Jiguang & reformers'),['lijing','guoziyi','wangchangling','gaoshi','censhen','yuefei','xinqiji','xuda','changyuchun','qijiguang','sunchengzong','yuanchonghuan','niangengyao','fengzicai','dengshichang','liangqichao','tansitong']],
        [wenrenGroup,tr('前后合读 · 初唐四杰、晚明才子与清代文坛','Related lives · Early Tang Four, Ming & Qing literati'),['wangbo','luzhaolin','luobinwang','wentingyun','xuetao','xuwei','yuanhongdao','fengmenglong','guiyouguang','qianqianyi','nalanxingde','yuanmei','zhengbanqiao','gongzizhen','luozhenyu','wangguowei']],
        [sanguo38Group,tr('前后合读 · 三国君臣、五虎与赤壁群英','Related lives · Three Kingdoms lords, generals & advisors'),['caocao','liubei','sunquan','zhugeliang','zhouyu','lusu','luxun','guanyu','zhangfei','zhaoyun','xunyu','guojia','simayi','jiangwei','dengai']],
        [hanjinGroup,tr('前后合读 · 两汉将相、丝路使节与魏晋风度','Related lives · Han statesmen, Silk Road & Wei–Jin'),['xiaohe','zhangliang','zhoubo','jiayi','weiqing','huoqubing','suwu','zhangqian','banchao','mayuan','zhengxuan','caocao','liubei','zuchongzhi','jikang','wangxizhi']],
        [zhanguo600Group,tr('前后合读 · 战国将相、百家诸子与大秦一统','Related lives · Warring States generals, thinkers & Qin'),['shangyang','wuqi','sunbin','zhuangzi','mengzi','xunzi','hanfei','suqin','zhangyi','yueyi','baiqi','xinlingjun','lianpo','linxiangru','qinshihuang']],
        [shangzhouGroup,tr('前后合读 · 春秋五霸、孔墨诸子与吴越','Related lives · Spring & Autumn hegemons, Confucius & Mozi'),['qihuangong','guanzhong','jinwengong','chuzhuangwang','kongzi','laozi','mozi','sunwuqi','fanli','goujian','fuchai']],
        [shixueGroup,tr('前后合读 · 晚明艺苑与民国学界同道','Related lives · Ming arts & modern academia'),['tangyin','zhuda','lizhi','tangxianzu','wangguowei','liangqichao','caiyuanpei','hushi','meiyiqi','zhukezhen','qianzhongshu','liangsicheng']],
        [songciGroup,tr('前后合读 · 两宋八大家、书画与理学家','Related lives · Song prose, calligraphy & philosophy'),['hanyu','liuzongyuan','ouyangxiu','sushi','suzhe','wanganshi','huangtingjian','simaguang','fanzhongyan','zhuxi','lujiuyuan','xinqiji']],
        [tangshiGroup,tr('前后合读 · 李白、杜甫、王维与唐代诸贤','Related lives · Li Bai, Du Fu, Wang Wei & Tang masters'),['libai','dufu','wangwei','baijuyi','hanyu','liuzongyuan','liuyuxi','dumu','lishangyin','yanzhenqing','xuanzang','luyu']],
        [liuchaosuiGroup,tr('前后合读 · 两晋南朝风流与隋唐初兴','Related lives · Jin–Southern Dynasties & early Tang'),['simayan','simarui','wangdao','wangxizhi','gukaizhi','taoyuanming','xielingyun','fanye','shenyue','baozhao','lishimin']],
        [lianghanGroup,tr('前后合读 · 两汉史学、科技与建安曹氏','Related lives · Han historians, scientists & Cao family'),['simaqian','dongzhongshu','bangu','banzhao','xushen','liuxiang','zhangheng','zhangzhongjing','caiyan','caocao','caopi','caozhi']],
        [xianqinGroup,tr('前后合读 · 先秦诸子、列国将相与秦一统','Related lives · Pre-Qin thinkers, states & Qin'),['kongzi','laozi','guanzhong','yanying','sunwuqi','wuzixu','mozi','shangyang','lianpo','linxiangru','qinshihuang']],
        [yuelvGroup,tr('前后合读 · 乐律金石与藏书同道','Related lives · music, epigraphy & libraries'),['caiyan','jikang','ruanji','ouyangxiu','shenkuo','jiyun','wangguowei','caiyuanpei','nieer','xianxinghai']],
        [xiquGroup,tr('前后合读 · 元曲、红楼与梨园同道','Related lives · Yuan drama, novels & opera'),['guanhanqing','mazhiyuan','kongshangren','pusongling','wujingzi','caoxueqin','meilanfang','tangyin']],
        [wenyiGroup,tr('前后合读 · 新文学与艺术同道','Related lives · modern letters & arts'),['zhoushuren','hushi','wangguowei','wenyiduo','linhuiyin','liangsicheng','changshuhong','zhuda']],
        [sijiaGroup,tr('前后合读 · 历代诸子与思想大家','Related lives · philosophers & thinkers'),['mozi','mengzi','zhuangzi','gehong','huiyuan','xuanzang','wangyangming','huangzongxi','guyanwu','wangfuzhi']],
        [baigongGroup,tr('前后合读 · 历代科技与丹青宗师','Related lives · science & art masters'),['zhangheng','zuchongzhi','lidaoyuan','shenkuo','guoshoujing','lishizhen','wangxizhi','gukaizhi','yanzhenqing','zhaomengfu','zhuda']],
        [liangdanGroup,tr('前后合读 · 现代科学先驱与共和国奠基','Related lives · modern science & PRC founders'),['maozedong','dengxiaoping','lisiguang','zhukezhen','houdebang','maoyisheng','hualuogeng','wujianxiong']],
        [silkWomenGroup,tr('前后合读 · 历代女性与丝路先驱','Related lives · women & Silk Road pioneers'),['banzhao','caiyan','wuzetian','liqingzhao','liurushi','qiujin','linhuiyin','zhangqian','banchao','xuanzang','zhenghe']],
        [minguoGroup,tr('前后合读 · 近代实业与大学先声','Related lives · modern science & universities'),['zhantianyou','caiyuanpei','wangguowei','hushi','zhoushuren','sunzhongshan','jiangjieshi']],
        [jindaiGroup,tr('前后合读 · 晚清至民国','Related lives · late Qing to Republic'),['linzexu','zengguofan','zuozongtang','lihongzhang','zhangzhidong','qiujin','sunzhongshan']],
        [kangqianGroup,tr('前后合读 · 康雍乾三朝','Related lives · High Qing'),['kangxi','yongzheng','qianlong','zhengchenggong','guyanwu','huangzongxi']],
        [nanmingGroup,tr('前后合读 · 海疆与故国','Related lives · Southern Ming & early Qing'),['zhengchenggong','liurushi','hongguang','shikefa','chenzilong','xiawanchun']],
        [jiashenGroup,tr('前后合读 · 辽东与江南','Related lives · Liaodong and Jiangnan'),['nurhaci','huangtaiji','yuanchonghuan','lizicheng','liurushi','zhengchenggong']],
        [wanliGroup,tr('同时代合读 · 心学、海疆与山河','Related lives · Ming'),['wangyangming','qijiguang','zhangjuzheng','xuxiake']],
        [oceanGroup,tr('明初合读 · 两京与江海','Further lives · Ming'),['zhudi','zhenghe','yuqian','zhuyuanzhang','xuda','songlian']],
        [riseGroup,tr('元明合读 · 开国与余波','Further lives · Yuan and Ming'),['zhuyuanzhang','xuda','zhudi','zhenghe','yuqian','zhaomengfu']],
        [yuanGroup,tr('宋元合读 · 帝国与江海','Further lives · empire and sea'),['genghiskhan','kublaikhan','yeluchucai','marcopolo','wangjianhezhou','wentianxiang','luxiufu','zhangshijie','wangyuanliang','songgongdi','jiasidao','lvwenhuan']],
        [yashanGroup,tr('宋元合读 · 江防与行朝','Further lives · Song and Yuan'),['songgaozong','songxiaozong','yuefei','hanshizhong','yuyunwen','luyou','xinqiji','genghiskhan','kublaikhan','wentianxiang']],
        [jingkangGroup,tr('两宋合读 · 江山与故人','Further lives · the two Song courts'),['songshenzong','sushi','suzhe','huangtingjian','liqingzhao','yuefei','hanshizhong','luyou','xinqiji','zhushuzhen','wentianxiang']],
        [songEraGroup,tr('君臣与师友 · 北宋合读','Further lives · Northern Song'),['chairong','zhaokuangyin','liyu_nt','kouzhun','fanzhongyan','ouyangxiu','baozheng','wanganshi','simaguang','sushi','shenkuo','liqingzhao']],
        [fiveGroup,tr('跨朝合读 · 从唐末到宋初','Further lives · Tang to Song'),['huangchao','weizhuang','licunxu','chairong','liyu_nt','zhaokuangyin']],
        [lateTangGroup,tr('唐人合读 · 从安史之乱到唐末','Further lives · rebellion to the fall of Tang'),['tangxuanzong','anlushan','geshuhan','guoziyi','yanzhenqing','dufu','hanyu','liuzongyuan','liuyuxi','baijuyi','xuetao','huangchao']],
        [tangGroup,tr('唐人合读 · 从贞观到天宝','Related lives · the Tang court and beyond'),['lishimin','weizheng','wuzetian','direnjie','tangxuanzong','wangwei','libai','dufu','gaoshi','guoziyi','yanzhenqing','anlushan']],
        [qinGroup,tr('秦楚汉合读 · 从咸阳宫到未央宫','From Xianyang to Weiyang Palace'),['qinshihuang','lisi','mengtian','chensheng','xiangyu','liubang','zhangliang','hanxin','xiaohe','chenping','zhoubo','hanwendi']],
        [statesGroup,tr('列国合读 · 诸子与将相','Further lives · philosophers and statesmen'),['mozi','zhuangzi','mengzi','shangyang','sunbin','quyuan','baiqi','lianpo','linxiangru']],
        [hanGroup,tr('两汉合读 · 从张骞到班勇','Han biographies · Zhang Qian to Ban Yong'),['zhangqian','suwu','changhui','zhengji','bangu','banzhao','banchao','banyong']]
      ]){
        box.append(el('summary','',label));
        const group=el('div','cj-cast');
        for(const key of keys){
          const p=byKey.get(key);
          const b=button('','cj-portrait',()=>biography(a,p));
          b.append(face(a,p),el('strong','',name(a,p)));
          group.append(b);
        }
        box.append(group);
        tabs.before(box);
      }
    }
    if(v.id==='qunying'){
      const artCount=Object.values(v.portraits).filter(p=>p.sheet).length;
      const historicalCount=v.bios.length-artCount;
      page.append(el('small','cj-volume-note',tr(
      '全卷 '+historicalCount+' 幅历史绘像、石像、摹本或拓本，另有 '+artCount+' 幅 AI 示意插画，无可靠容貌依据。各篇小传标明图源。地图可标事件地，约年见各篇说明。',
      historicalCount+' historical depictions and '+artCount+' AI illustrations without verified likenesses. See biographies for credits. Map pins may denote events.')));
    }
    if(v.id==='women'||v.id==='qunying'){
      const index=el('details','cj-poem');
      const titles=new Set(v.paths.flatMap(path=>path.keys.flatMap(k=>forReading(chapters.get(k)))));
      index.append(el('summary','',tr('按作品读 · 全文 '+titles.size+' 篇','Full texts · '+titles.size)));
      for(const title of titles)index.append(textButton(a,title));
      tabs.before(index);
    }
    if(v.world)tabs.before(worldIndex(a,v,worldYear));
    volume.replaceChildren(top,page);
    if(!volume.open)volume.showModal();
    volume.scrollTop=0;
  }
  volume.onclose=()=>{
    const url=new URL(location.href);
    if(volumes.some(v=>v.id===url.searchParams.get('volume'))){
      url.searchParams.delete('volume');url.searchParams.delete('route');url.searchParams.delete('world');
      history.replaceState(history.state,'',url);
    }
  };
  function continueRoute(a,r,article) {
    const path=routeFor(r);
    if(!path)return;
    const tr=(zh,en)=>t(a,zh,en);
    const i=path.keys.indexOf(readingKey(r));
    const v=owner.get(path);
    if(v.parallels[v.paths.indexOf(path)].quotes?.some(q=>q.key===readingKey(r))){
      article.append(parallels(a,path));
    }
    const panel=el('nav','cj-continue');
    panel.append(button(tr(v.title+' · '+path.title,v.en+' · '+path.en)+'  '+(i+1)+' / '+path.keys.length,'cj-link',()=>{
      reader.close();
      if(book.open)book.close();
      showVolume(a,path);
    }));
    for(const step of [-1,1]){
      const chapter=chapters.get(path.keys[i+step]);
      if(!chapter)continue;
      const p=byKey.get(chapter.person);
      panel.append(button((step<0?'‹ ':'› ')+recordDate(a,chapter)+' · '+name(a,p)+' · '+tr(chapter.title,chapter.en),'cj-feature',()=>read(a,p,chapter)));
    }
    article.append(panel);
  }
  const mapsDialog=el('dialog','cj-reader cj-book cj-maps-hub');
  mapsDialog.onkeydown=e=>e.stopPropagation();
  mapsDialog.setAttribute('aria-labelledby','cj-maps-title');
  document.body.append(mapsDialog);
  mapsDialog.onclose=()=>{
    const url=new URL(location.href);
    if(url.searchParams.has('maps')){
      url.searchParams.delete('maps');
      history.replaceState(history.state,'',url);
    }
  };
  function dismiss(){
    for(const modal of [reader,book,volume,dialog,momentDialog,mapsDialog]) if(modal.open) modal.close();
  }
  function locate(a,p,idx){
    dismiss();
    if(a.mobileChronicleOpen) a.toggleMobileChronicle(false);
    a.openPersonChronicle([p],idx);
  }
  // Keep the volume itinerary distinct from the selected poet's own life events.
  const guide=el('nav','cj-guide');
  document.getElementById('genealogy-sub').after(guide);
  function mapChapter(a,r) {
    const p=byKey.get(r.person);
    const idx=catalog(a).get(p.key).findIndex(e=>matchesStop(r,e));
    if(idx<0)return;
    a.stopAutoplay();
    locate(a,p,idx);
    if(p.siteMap){guide.replaceChildren();return;}
    if(a.year!==r.year)a.jumpToYear(r.year);
    const path=routeFor(r);
    guide.replaceChildren();
    if(!path)return;
    const tr=(zh,en)=>t(a,zh,en);
    const i=path.keys.indexOf(readingKey(r));
    const back=button('‹','cj-prev',()=>mapChapter(a,chapters.get(path.keys[i-1])));
    back.disabled=i===0;
    back.setAttribute('aria-label',tr('主题上一站','Previous chapter'));
    const next=button(i+1===path.keys.length?'☰':'›','cj-next',()=>{
      if(i+1===path.keys.length)showVolume(a,path);
      else mapChapter(a,chapters.get(path.keys[i+1]));
    });
    next.setAttribute('aria-label',i+1===path.keys.length?tr('返回卷目','Contents'):tr('主题下一站','Next chapter'));
    const main=button('','cj-current',()=>read(a,p,r));
    main.append(el('small','',tr('卷中 · '+path.title,path.en)+' · '+(i+1)+' / '+path.keys.length),
      el('strong','',recordDate(a,r)+' · '+tr(r.title,r.en)));
    guide.setAttribute('aria-label',tr('主题阅读路线','Reading itinerary'));
    guide.append(back,main,next);
  }
  function cite(a,url,label){
    const link=el('a','cj-cite',t(a,'资料','Source')+' · '+new URL(url).hostname.replace(/^www\./,'')+' ↗');
    if(label && a.locale!=='en')link.textContent=a._zh(label)+' ↗';
    link.href=url;link.target='_blank';link.rel='noopener noreferrer';
    return link;
  }
  function biography(a,p) {
    a.stopAutoplay();
    const tr=(zh,en)=>t(a,zh,en);
    const events=catalog(a).get(p.key);
    const header=el('div','cj-head');
    const title=el('h2','',name(a,p));
    title.id='book-title';
    const close=button('×','cj-close',()=>book.close());
    close.setAttribute('aria-label',tr('关闭','Close'));
    header.append(face(a,p),title,el('span','cj-count',lifeSpan(a,p)),close);
    const page=el('div','cj-page');
    const items=forPerson(p);
    const connections=ties(p);
    const summary=el('div','cj-summary');
    const permalink=el('a','cj-cite',tr('人物专页 ↗','Profile link ↗'));
    permalink.href='?bio='+p.key+(a.locale==='en'?'&lang=en':a.locale==='zh-tw'?'&lang=zh-tw':'');
    permalink.target='_blank';
    permalink.rel='noopener';
    summary.append(permalink);
    summary.append(el('strong','',eraName(a,p)+' · '+desc(a,p)),
      el('small','',events.length+tr(' 条纪事',' events')+'   /   '+items.length+tr(' 篇解读',' readings')+'   /   '+connections.length+tr(' 组交往',' connections')));
    const action=el('div','cj-book-actions');
    action.append(button(p.siteMap?tr('地点图','Sites'):p.recordOnly?tr('传诵地','Reception'):tr('全程地图','Map'),'cj-link',()=>locate(a,p,-1)),
      button(tr('保存人物卡','Save PNG'),'cj-link',()=>save(a,p)),
      button(tr('同图对照','Compare'),'cj-link',()=>{dismiss();gallery(a,'',p)}));
    page.append(summary,action);
    chronicleFor(a,page,p.key);
    if(defenders.includes(p.key))page.append(defenceLink(a));
    if(fleetKeys.includes(p.key))page.append(voyageLink(a,p.key==='gongzhen'?7:1));
    const credit=portraits.get(p.key)?.credit;
    const attribution=portraits.get(p.key)?.attribution;
    if(attribution){
      page.append(cite(a,credit,'成都永陵石像 · 照片来源'),el('small','cj-disclaimer',attribution+tr(' · 局部裁切',' · detail')),
        cite(a,'https://creativecommons.org/licenses/by-sa/4.0/','署名-相同方式共享 4.0'));
    }else if(credit)page.append(cite(a,credit,window.ATLAS_QUNYING.portraits[p.key]?(window.ATLAS_QUNYING.portraits[p.key].asset?'砖画拓本 · 图像出处':'后世绘像 · 图像出处'):'图像出处 · 维基共享资源'));
    else if(portraits.get(p.key)?.sheet)page.append(el('small','cj-disclaimer',tr('AI 示意插画 · 无可核实的肖像依据','AI illustration · no verified likeness')));
    else page.append(el('small','cj-disclaimer',tr('示意插画 · 无可核实的肖像依据','Illustration · no verified likeness')));
    const entry=bios.get(p.key);
    if(entry){
      const intro=el('section','cj-bio');
      intro.append(el('h3','',tr('人物小传','Life in brief')),
        el('p','',tr(entry.bio,entry.bioEn||entry.bodyEn)),cite(a,entry.url,entry.lead));
      if(entry.question){
        const details=el('details','cj-poem');
        details.append(el('summary','',tr('史料辨读 · '+entry.question,'A note on the evidence')),
          el('p','',tr(entry.note,entry.noteEn)),cite(a,entry.extraUrl));
        intro.append(details);
        const linked=new Set();
        for(const path of items.map(routeFor).filter(Boolean)){
          const v=owner.get(path);
          if(linked.has(v))continue;
          linked.add(v);
          if(v&&!volume.open)intro.append(button(tr(v.title+' · 主题联读 ›',v.en+' · Explore ›'),'cj-feature',()=>{
            book.close();showVolume(a,path);
          }));
        }
      } else if(entry.extraUrl&&entry.extraUrl!==entry.url)intro.append(cite(a,entry.extraUrl));
      page.append(intro);
    }
    if(items.length) {
      page.append(el('h3','',tr('按年精读','Read by year')));
      for(const r of items) page.append(button(readingDate(a,r)+'  ·  '+kindName(a,r.kind)+'  /  '+tr(r.title,r.en)+' ›','cj-feature',()=>read(a,p,r)));
    }
    if(connections.length) {
      page.append(el('h3','',tr('有据可查的交往','Documented connections')));
      for(const c of connections){
        const section=el('section','cj-connection');
        const peers=c.who.filter(k=>k!==p.key).map(k=>byKey.get(k));
        section.append(el('strong','',yearName(a,c.year)+'  ·  '+tr(c.title+' / '+c.kind,peers.map(x=>name(a,x)).join(' · '))),
          el('p','',tr(c.body,c.en)),cite(a,c.url));
        const work=forCitation(c.body);
        if(work)section.append(textButton(a,work));
        const peersBar=el('div','cj-book-actions');
        for(const other of peers) {
          const b=button('','cj-link',()=>biography(a,other));
          b.append(face(a,other),document.createTextNode(name(a,other)));
          peersBar.append(b);
        }
        peersBar.append(button(tr('同图看行迹','Map together'),'cj-link',()=>{
          dismiss();
          if(a.mobileChronicleOpen) a.toggleMobileChronicle(false);
          const state=a._buildPersonTracksAndEvents(c.who.map(k=>byKey.get(k)));
          const idx=state.events.findIndex(e=>e.year===c.year && e.participants?.length>=2);
          a.openPersonChronicle(c.who,idx>=0?idx:state.events.findIndex(e=>e.year===c.year));
          if(a.year!==c.year)a.jumpToYear(c.year);
        }));
        section.append(peersBar);
        page.append(section);
      }
    }
    page.append(el('h3','',tr('生平纪事 · 点地看图','Life events · Open map')),
      el('small','',tr('地点含相关事件地。未定确年的纪事按时期标示，地图年份仅供定位。','Atlas entries include associated events, not necessarily visits.')));
    events.forEach((e,i)=>{
      const b=button('','cj-stop',()=>locate(a,p,i));
      b.append(el('strong','',recordDate(a,e)+'  ·  '+site(a,e)+'  ›'),el('span','',tr(e.textZh,e.textEn||e.textZh)));
      page.append(b);
      const work=forCitation(e.quoteZh||e.textZh||'');
      if(work)page.append(textButton(a,work));
    });
    book.replaceChildren(header,page);
    book.onclose=()=>{
      const url=new URL(location.href);
      if(url.searchParams.has('bio')) {
        url.searchParams.delete('bio');
        history.replaceState(history.state,'',url);
      }
    };
    if(!book.open) book.showModal();
    book.scrollTop=0;
  }
  function extendArticle(a,r,article) {
    const poem=works[r.title];
    const tr=(z,e)=>t(a,z,e);
    if(poem?.notes){
      const details=el('details','cj-poem');
      details.append(el('summary','',tr('逐句赏析','Line notes in Chinese')));
      poem.lines.forEach((line,i)=>{
        details.append(el('strong','',a._zh(line)),el('p','',a._zh(poem.notes[i])));
      });
      details.append(cite(a,poem.source));
      article.append(details);
    }
    if(r.debate) article.append(el('strong','',tr('执行中的分歧','Implementation')),el('p','',tr(r.debate,'Officials rewarded for loan volume could push credit on households that did not need it.')));
    if(r.person==='zuchongzhi'){
      const lab=el('div','cj-lab');
      const range=el('input','');
      range.type='range';range.min=1;range.max=100;range.value=10;
      range.setAttribute('aria-label',tr('直径（米）','Diameter in metres'));
      const out=el('output','');
      range.oninput=()=>{
        const d=Number(range.value);
        out.textContent=tr('直径 ','Diameter ')+d+' m · '+tr('周长上下界相差 ','Interval width ')+(d*0.1).toFixed(1)+' μm';
      };
      range.oninput();
      lab.append(el('strong','',tr('另一个成果 · 圆周率','Another result · Pi')),
        el('p','',tr('3.1415926 < π < 3.1415927。用周长 C = πD 试一试，直径扩大十倍，两个界值之差怎样变化？','3.1415926 < π < 3.1415927. Vary diameter D and compare the bounds on C = πD.')),range,out);
      article.append(lab);
    }
    if(r.extraUrl && r.extraUrl!==r.url && !comparison(r))article.append(cite(a,r.extraUrl,r.extraLabel));
  }
  function parseYear(q){
    const m=q.match(/^(前|公元前|-)?([1-9]\d{0,3})(年|bce|ce)?$/i);
    return m ? Number(m[2])*(m[1]||m[3]==='bce'?-1:1) : null;
  }
  function worldAtYear(a,y,excludeKey=null,eraFilter=''){
    const dIdx=y>=a.minYear&&typeof a._findDynastyIndex==='function'?a._findDynastyIndex(y):-1;
    const dyn=dIdx>=0?a.dynasties[dIdx]:null;
    const eraLabel=dyn&&typeof a.formatEraLabel==='function'?a.formatEraLabel(y,dyn):'';
    const milestones=(a.dynasties||[])
      .filter(d=>!eraFilter||d.key===eraFilter)
      .flatMap(d=>(d.milestones||[]).filter(m=>m.year===y).map(m=>({d,m})));
    const index=catalog(a);
    const datedPeers=[];
    for(const other of ordered){
      if(other.key===excludeKey||eraFilter&&other.dynastyKey!==eraFilter)continue;
      const rs=forPerson(other).filter(item=>!item.period&&item.year===y);
      const pins=(index.get(other.key)||[]).map((e,i)=>({e,i})).filter(({e})=>!e.period&&e.year===y);
      if(rs.length||pins.length)datedPeers.push({p:other,readings:rs,pins});
    }
    return {dyn,eraLabel,milestones,datedPeers};
  }
  function msText(a,d,m){
    const s=m.site?(a.locale==='en'&&a._enMilestoneSite?a._enMilestoneSite(d,m):a._zh(m.site)):'';
    const h=a.locale==='en'&&a._enMilestoneHeadline?a._enMilestoneHeadline(d,m):a._zh(m.headline);
    return '['+a.dynastyName(d)+'] '+(s?s+'：':'')+h;
  }
  const globalYears={...window.ATLAS_QING.world,...window.ATLAS_MOMENT.world};
  function worldCard(a,y){
    const [zh,en,detail,detailEn,url]=globalYears[y];
    const card=el('section','cj-abroad');
    card.append(el('small','',t(a,'同年世界','World events')+'  /  '+yearName(a,y)),
      el('strong','',t(a,zh,en)),el('p','',t(a,detail,detailEn)),cite(a,url));
    return card;
  }
  // Shared-year reader. Its date can be explored independently of the main map.
  const momentDialog=el('dialog','cj-reader moment-book');
  momentDialog.setAttribute('aria-labelledby','moment-heading');
  momentDialog.onkeydown=e=>e.stopPropagation();
  document.body.append(momentDialog);
  momentDialog.onclose=()=>{
    const url=new URL(location.href);
    if(!url.searchParams.has('moment'))return;
    url.searchParams.delete('moment');
    history.replaceState(history.state,'',url);
  };
  function contemporary(p,events,y){
    return !p.recordOnly && (bios.get(p.key)?.dates
      ? events.some(e=>!e.period&&e.year<=y)&&events.some(e=>!e.period&&e.year>=y)
      : p.span[0]<=y&&y<=p.span[1]);
  }
  function moment(a,initial,report=false){
    a.stopAutoplay();
    const tr=(z,e)=>t(a,z,e);
    const years=window.ATLAS_MOMENT.index(people,catalog(a),readings,window.ATLAS_CONNECTIONS);
    const dates=[...years.keys()].filter(y=>y>=a.minYear&&y<=a.maxYear).sort((x,y)=>x-y);
    const header=el('div','cj-head');
    const title=el('h2','',tr('山河共此时','Across the same year'));
    title.id='moment-heading';
    const exit=button('×','cj-close',()=>momentDialog.close());
    exit.setAttribute('aria-label',tr('关闭','Close'));
    const stats=button(tr('人物覆盖','Coverage'),'moment-stats',coverage);
    header.append(title,stats,exit);
    const nav=el('form','moment-nav');
    const abroad=el('select','moment-abroad');
    abroad.setAttribute('aria-label',tr('同年世界索引','World parallels'));
    const choices=Object.keys(globalYears).map(Number).sort((x,y)=>x-y);
    abroad.add(new Option(tr('世界对照 · '+choices.length+' 年','World · '+choices.length+' years'),''));
    for(const d of choices)abroad.add(new Option(yearName(a,d)+' · '+tr(...globalYears[d].slice(0,2)),String(d)));
    abroad.onchange=()=>{if(abroad.value)show(+abroad.value);abroad.value=''};
    const field=el('input','');
    field.setAttribute('aria-label',tr('输入年份，公元前可输入负数','Year, negative for BCE'));
    field.autocomplete='off';
    const prev=button('‹','moment-step',()=>show(dates.findLast(y=>y<year)));
    const next=button('›','moment-step',()=>show(dates.find(y=>y>year)));
    for(const [b,z,e] of [[prev,'上一个有人物纪事的年份','Previous recorded year'],[next,'下一个有人物纪事的年份','Next recorded year']]){
      b.title=tr(z,e);b.setAttribute('aria-label',b.title);
    }
    field.oninput=()=>field.setCustomValidity('');
    field.onfocus=()=>field.select();
    const submit=button(tr('查阅','Go'),'moment-submit',null);
    submit.type='submit';
    nav.onsubmit=e=>{
      e.preventDefault();
      const y=parseYear(field.value.trim().toLowerCase().replace(/\s+/g,''));
      if(!y||y<a.minYear||y>a.maxYear){
        field.setCustomValidity(tr('请输入前403年至'+a.maxYear+'年之间的年份，不含0年','Enter -403 to '+a.maxYear+', excluding 0'));
        field.reportValidity();return;
      }
      show(y);
    };
    const samples=el('div','moment-samples');
    for(const [y,z,e] of [[-279,'渑池','Mianchi'],[-206,'鸿门','Hongmen'],[-180,'北军','Northern Army'],[208,'赤壁','Red Cliffs'],[755,'安史','An Lushan'],[1069,'变法','Reform'],[1644,'明清','Ming–Qing'],[1898,'戊戌','Reform']]){
      const b=button((y<0?yearName(a,y):y)+' '+tr(z,e),'',()=>show(y));
      b.dataset.year=y;samples.append(b);
    }
    nav.append(prev,field,next,submit,abroad,samples);
    const page=el('div','cj-page moment-page');
    let year=initial;
    momentDialog.replaceChildren(header,nav,page);
    if(!momentDialog.open)momentDialog.showModal();
    function direct(y,params={}){
      const q=new URLSearchParams({year:y,...params});
      if(['zh-tw','en'].includes(a.locale))q.set('lang',a.locale);
      return '?'+q;
    }
    function mapYear(){
      const y=year;
      dismiss();
      if(a.mobileChronicleOpen)a.toggleMobileChronicle(false);
      a.jumpToYear(y);
    }
    function personButton(p,action){
      const b=button('','moment-person',action||(()=>biography(a,p)));
      b.append(face(a,p),el('strong','',name(a,p)));
      return b;
    }
    function heading(box,z,e){
      box.append(el('h3','',tr(z,e)));
    }
    function coverage(){
      stats.textContent=tr('返回同年','Back');
      stats.onclick=()=>show(year);
      page.replaceChildren();
      const summary=window.ATLAS_MOMENT.coverage(a.dynasties,people,years);
      const count=summary.reduce((sum,x)=>sum+x.count,0);
      const total=summary.reduce((sum,x)=>sum+x.total,0);
      heading(page,people.length+' 位百科人物 · '+count+' / '+total+' 年有纪事',people.length+' profiles · '+count+' / '+total+' years with records');
      page.append(el('p','moment-explain',tr('人物数按百科所属时期统计。覆盖年份按地图分期，至少有一条人物地点、专题或交往记录才计入。生卒推算、单独的君主表和大事记不计入。点击各行可读人物记录最丰富的一年。','Profiles use their catalog period. Years count dated sites, readings or relationships, excluding inferred lifespans, standalone ruler records and milestones. Select a period to read its busiest year.')));
      const early=people.filter(p=>p.dynastyKey==='chunqiu');
      page.append(button(tr('商周至春秋 · '+early.length+' 人 · 地点图另列，不计入逐年统计 ›','Shang–Zhou & Spring–Autumn · '+early.length+' profiles ›'),'cj-feature',()=>{dismiss();gallery(a,'chunqiu')}));
      const exportBar=el('div','moment-info');
      const download=button(tr('下载逐年明细 CSV','Download yearly CSV'),'cj-link',()=>{
        const lines=[['公元年（负数为公元前）','地图分期','有纪事人数','人物','有同年世界条目']];
        for(let y=a.minYear;y<=a.maxYear;y++){
          if(!y)continue;
          const dyn=a.dynasties[a._findDynastyIndex(y)];
          const names=[...years.get(y)||[]].map(key=>byKey.get(key).zh);
          lines.push([y,dyn.title,names.length,names.join('、'),globalYears[y]?'是':'否']);
        }
        const csv=lines.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n');
        const anchor=el('a','');
        anchor.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
        anchor.download='山河共此时-逐年人物覆盖.csv';
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(anchor.href),30000);
      });
      const share=el('a','cj-cite',tr('覆盖页链接 ↗','Coverage link ↗'));
      share.href=direct(year,{moment:'coverage'});share.target='_blank';share.rel='noopener';
      exportBar.append(download,share);page.append(exportBar);
      for(const {d,size,total,count,peak,max,longest,missing} of summary){
        const row=button('','moment-meter',()=>show(peak??d.fromYear));
        const label=el('b','',a.dynastyName(d)+' · '+size+tr('人',' people'));
        const bar=el('span','moment-bar');
        const fill=el('i','');
        fill.style.width=count/total*100+'%';bar.append(fill);
        const text=el('span','',count+'/'+total+tr(' 年',' yrs'));
        row.append(label,bar,text);
        const notes=el('small','');
        if(peak)notes.append(yearName(a,peak)+' · '+max+tr(' 人有记录',' recorded'));
        if(longest)notes.append(tr('　从'+yearName(a,missing)+'起连续'+longest+'年待补',' · '+longest+' years missing from '+yearName(a,missing)));
        row.append(notes);page.append(row);
      }
      page.scrollTop=0;
    }
    function show(y){
      if(!y)return;
      year=y;
      stats.textContent=tr('人物覆盖','Coverage');stats.onclick=coverage;
      field.setCustomValidity('');field.value=yearQuery(a,y);
      prev.disabled=!dates.some(d=>d<y);next.disabled=!dates.some(d=>d>y);
      for(const b of samples.children)b.setAttribute('aria-pressed',String(+b.dataset.year===y));
      const {dyn,eraLabel,milestones,datedPeers}=worldAtYear(a,y);
      const ties=window.ATLAS_CONNECTIONS.filter(c=>c.year===y);
      for(const key of years.get(y)||[]){
        if(!datedPeers.some(x=>x.p.key===key)&&byKey.has(key))datedPeers.push({p:byKey.get(key),pins:[],readings:[]});
      }
      const info=el('div','moment-info');
      info.append(el('b','',yearName(a,y)+' · '+a.dynastyName(dyn)),el('span','',eraLabel),
        button(tr('看主地图','Main map'),'cj-link',mapYear));
      const share=el('a','cj-cite',tr('分享此年 ↗','Permalink ↗'));
      share.href=direct(y,{moment:1});share.target='_blank';share.rel='noopener';info.append(share);
      const main=el('div','moment-main');
      const left=el('section','moment-left'),right=el('section','moment-right');
      main.append(left,right);page.replaceChildren(info,main);
      const frame=el('div','moment-map');
      left.append(frame);
      const coords=datedPeers.flatMap(({p,pins})=>pins.filter(({e})=>e.coord).map(({e,i})=>({p,e,i})));
      const refresh=()=>{
        if(!frame.isConnected)return;
        const snap=a.snapshots[a._resolveSnapKey(dyn,y)];
        if(!snap?.polities){frame.textContent=tr('暂未载入疆域示意图','Period map unavailable');return}
        const markers=coords.filter((x,i)=>coords.findIndex(other=>other.p===x.p)===i);
        const map=snap.polities.length?snap:{...snap,polities:(snap.regions||[]).map(r=>({...r,role:'main'}))};
        renderMomentMap(a,frame,map,markers);
      };
      refresh();
      if(!a._fullSnapshotsLoaded)a._ensureFullSnapshots().then(refresh,refresh);
      left.append(el('small','moment-caption',tr('分期疆域示意。每人标出首条相关史事地点，其余见下方纪事。地点不一定是本人行踪。','One event site per person. See all entries below. Sites do not prove personal visits.')));
      heading(left,'当年人物纪事 · '+datedPeers.length,'Dated records · '+datedPeers.length);
      for(const {p,pins,readings:rs} of datedPeers){
        const entry=el('article','moment-entry');
        const first=personButton(p);
        first.append(el('small','',tr('生平 ›','Bio ›')));
        entry.append(first);
        for(const {e,i} of pins){
          const b=button('','moment-stop',()=>locate(a,p,i));
          b.append(el('b','',site(a,e)+' › '),el('span','',tr(e.textZh,e.textEn||e.textZh)));
          entry.append(b);
        }
        for(const r of rs)entry.append(button(tr(r.title,r.en)+' ›','cj-feature',()=>read(a,p,r)));
        if(y===755&&p.key==='dufu')entry.append(cite(a,'https://lishiwenhua.snnu.edu.cn/info/1479/6804.htm','《自京赴奉先县咏怀五百字》全文'));
        left.append(entry);
      }
      for(const c of ties){
        const block=el('div','moment-connection');
        block.append(el('b','',tr(c.title,c.who.map(k=>name(a,byKey.get(k))).join(' · '))),
          el('p','',tr(c.body,c.en)),cite(a,c.url));left.append(block);
      }
      if(!datedPeers.length){
        left.append(el('p','',tr('本年还没有人物纪事，可跳到邻近的有记录年份。','No dated profile entries. Explore nearby years.')));
        for(const d of [dates.findLast(d=>d<y),dates.find(d=>d>y)].filter(Boolean)){
          left.append(button(yearName(a,d)+' · '+years.get(d).size+tr('人 ›',' people ›'),'cj-link',()=>show(d)));
        }
      }
      const rulers=window.ATLAS_RULERS.records.filter(([,start,end])=>y>=start&&y<=end);
      if(rulers.length){
        heading(right,'在位与主政','Rulers and regents');
        for(const [court,start,end,title,n,,image] of rulers){
          const b=button('','moment-court',()=>window.atlasRulers.open(a,null,court,y));
          if(image){
            const img=el('img','');img.src='assets/rulers/'+image;img.alt='';b.append(img);
          }
          const label=n==='—'||n===title||n.endsWith('氏')?title:title+' '+n;
          b.append(el('span','',a._zh(court+' · '+label)),el('small','',tr('兴衰图谱 ›','Timeline ›')));
          right.append(b);
        }
        if(rulers.length>1)right.append(el('small','',tr('交接年、摄政和并立政权可同时出现。','Includes successions, regencies and parallel states.')));
      }
      if(y===755){
        const essay=el('section','moment-essay');
        essay.append(el('strong','',tr('范阳、平原与奉先','From Fanyang to Fengxian')),
          el('p','',tr('天宝十四载十一月，安禄山假称奉密旨讨杨国忠，自范阳起兵。平原太守颜真卿组织抵抗。同一年的杜甫从长安回奉先探亲，到家才知道幼子已饿死。三人的纪事，分别从军营、郡城和家门写下了这一年。','An Lushan claimed secret orders against Yang Guozhong and rose at Fanyang. Yan Zhenqing organized resistance in Pingyuan. That year, Du Fu reached his family in Fengxian to learn that his young son had died of hunger.')),
          cite(a,'https://zh.wikisource.org/wiki/資治通鑑_(維基文庫點校本)/卷217','《资治通鉴》卷二一七'));
        right.append(essay);
      }
      const more=window.ATLAS_LORE_DATA.PLACE_LANDMARK_EVENTS.filter(e=>e.year===y&&!milestones.some(({m})=>m.coord&&a.projector.greatCircleKm(m.coord,e.coord)<10)&&!coords.some(x=>a.projector.greatCircleKm(x.e.coord,e.coord)<10));
      if(more.length||milestones.length)heading(right,'同年天下','Events this year');
      for(const {d,m} of milestones)right.append(button(msText(a,d,m)+' ›','moment-ms',mapYear));
      for(const e of more)right.append(button(tr(e.zh,e.en||e.zh)+' ›','moment-ms',mapYear));
      if(globalYears[y])right.append(worldCard(a,y));
      const others=ordered.filter(p=>!years.get(y)?.has(p.key)&&contemporary(p,catalog(a).get(p.key)||[],y));
      if(others.length){
        heading(right,'同时代人物 · '+others.length,'Contemporaries · '+others.length);
        right.append(el('small','',tr('据生卒年或已知活动区间推算，当年行踪待考。','Estimated from lifespans or recorded activity. Location unknown.')));
        const row=el('div','moment-others');
        for(const p of others){
          const b=personButton(p);
          b.title=lifeSpan(a,p);row.append(b);
        }
        right.append(row);
      }
      right.append(button(tr('在人物馆检索此年 ›','Search this year ›'),'cj-feature',()=>{dismiss();gallery(a,'',null,yearQuery(a,y))}));
      page.scrollTop=0;
    }
    if(report)coverage();else show(year);
    exit.focus();
  }
  // Place labels beside their true coordinates. Nearby events keep distinct leader lines.
  function renderMomentMap(a,frame,snap,points){
    const xs=points.map(x=>x.e.coord[0]),ys=points.map(x=>x.e.coord[1]);
    const mid=values=>(Math.min(...values)+Math.max(...values))/2;
    const span=values=>Math.max(...values)-Math.min(...values);
    const zoom=Math.min(18,420/span(xs),205/span(ys));
    const project=points.length?([x,y])=>[300+(x-mid(xs))*zoom,180+(mid(ys)-y)*zoom*1.14]:undefined;
    const canvas=window.ATLAS_POWER.miniature(snap,a._zh(snap.caption||''),project);
    frame.replaceChildren(canvas);
    const ctx=canvas.getContext('2d');
    const scale=600/Math.max(frame.clientWidth,200);
    const occupied=[];
    for(const {p,e} of points){
      const [x,y]=project(e.coord);
      let best,score=Infinity;
      const b=button('','moment-pin',()=>biography(a,p));
      b.append(face(a,p),el('span','',a._zh(p.zh)));
      b.title=name(a,p)+' · '+site(a,e);
      b.setAttribute('aria-label',b.title);
      frame.append(b);
      const w=b.offsetWidth*scale,h=b.offsetHeight*scale;
      for(let cy=h/2+5;cy<=360-h/2;cy+=5)for(let cx=w/2+5;cx<=600-w/2;cx+=5){
        const overlap=occupied.some(r=>Math.abs(r.x-cx)<(w+r.w)/2+4&&Math.abs(r.y-cy)<(h+r.h)/2+4);
        const distance=Math.hypot(cx-x,cy-y+h/2);
        const penalty=Math.abs(cx-x)<w/2+3&&Math.abs(cy-y)<h/2+7?500:0;
        const value=distance+penalty+(overlap?1000:0);
        if(value<score){best={x:cx,y:cy,w,h};score=value}
      }
      if(!best)best={x,y,w,h};
      occupied.push(best);
      b.style.left=best.x/6+'%';b.style.top=best.y/3.6+'%';
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(best.x,best.y);
      ctx.strokeStyle='#173755';ctx.lineWidth=2*scale;ctx.stroke();
      ctx.strokeStyle='#fff';ctx.lineWidth=scale;ctx.stroke();
      ctx.beginPath();ctx.arc(x,y,3*scale,0,Math.PI*2);ctx.fillStyle='#913f24';ctx.fill();ctx.stroke();
    }
  }
  function worldIndex(a,v,worldYear){
    const box=el('details','cj-abroad-index');
    const years=Object.keys(v.world);
    box.append(el('summary','',t(a,'同年世界 · '+years.length+' 个年份','World events · '+years.length+' years')));
    const select=el('select','');
    select.setAttribute('aria-label',t(a,'对照年份','Comparison year'));
    for(const y of years)select.add(new Option(y+' · '+t(a,...v.world[y].slice(0,2)),y));
    const pane=el('div','');
    const refresh=()=>{
      const y=Number(select.value);
      pane.replaceChildren(worldCard(a,y),el('small','',t(a,'同年中国 · 点开人物专题','In China · Open a chapter')));
      const direct=el('a','cj-cite',t(a,'本年直达 ↗','Year link ↗'));
      direct.href='?volume='+v.id+'&world='+y+(a.locale==='en'||a.locale==='zh-tw'?'&lang='+a.locale:'');
      direct.target='_blank';direct.rel='noopener';
      pane.firstChild.append(direct);
      for(const r of readings.filter(r=>r.year===y&&owner.get(routeFor(r))===v)){
        pane.append(button(name(a,byKey.get(r.person))+' · '+t(a,r.title,r.en)+' ›','cj-feature',()=>read(a,byKey.get(r.person),r)));
      }
    };
    if(Object.hasOwn(v.world,worldYear)){
      select.value=worldYear;
      box.open=true;
    }else if(v.world[a.year])select.value=a.year;
    select.onchange=refresh;
    box.append(select,pane,el('small','',t(a,'按公历年份并列，事件之间未必有直接联系。','Events share a calendar year, without implying causation.')));
    refresh();
    return box;
  }
  function sameYearInReader(a,p,r,article){
    const tr=(zh,en)=>t(a,zh,en);
    const world=worldAtYear(a,r.year,p.key);
    const extraMs=world.milestones.filter(({m})=>!m.headline.startsWith(p.zh)||m.headline.includes('；'));
    if(!world.datedPeers.length&&!extraMs.length)return;
    const box=el('section','cj-sameyear');
    const head=el('div','cj-sameyear-head');
    head.append(
      el('strong','',tr('同年天下 · ','Same year · ')+recordDate(a,r)+(world.eraLabel?' · '+world.eraLabel:'')),
      button(tr('当年全览 ›','Explore year ›'),'cj-link',()=>{dismiss();gallery(a,'',null,yearQuery(a,r.year));})
    );
    box.append(head);
    for(const {d,m} of extraMs){
      box.append(button(msText(a,d,m)+' →','cj-world-ms',()=>{dismiss();if(a.year!==r.year)a.jumpToYear(r.year);}));
    }
    for(const {p:peer,readings:rs,pins} of world.datedPeers.slice(0,6)){
      // A reading belongs to its own stop, even if this person has earlier stops that year.
      const pin=rs.length?pins.find(({e})=>matchesStop(rs[0],e)):pins[0];
      const place=pin?site(a,pin.e):'';
      const context=rs[0]&&(rs[0].context||owner.get(routeFor(rs[0]))?.contexts?.[readingKey(rs[0])]);
      const prefix=[eraName(a,peer),name(a,peer),place,context?tr(...context):''].filter(Boolean).join(' · ');
      if(rs.length){
        const pr=rs[0];
        box.append(button(prefix+'  ·  '+kindName(a,pr.kind)+' / '+tr(pr.title,pr.en)+' ›','cj-feature',()=>read(a,peer,pr)));
      } else if(pins.length){
        const txt=tr(pins[0].e.textZh,pins[0].e.textEn||pins[0].e.textZh);
        const clip=txt.length>42?txt.slice(0,41)+'…':txt;
        box.append(button(prefix+'  ·  '+clip+' ›','cj-pin',()=>locate(a,peer,pins[0].i)));
      }
    }
    article.append(box);
  }
  function read(a,p,selected) {
    const tr=(zh,en)=>t(a,zh,en);
    a.stopAutoplay();
    const entries=forPerson(p);
    const r=selected||entries[0];
    const heading=el('div','cj-head');
    const title=el('h2','',name(a,p));
    title.id='cj-read-title';
    const close=button('×','cj-close',()=>reader.close());
    close.setAttribute('aria-label',t(a,'关闭','Close'));
    heading.append(face(a,p),title,el('span','cj-count',lifeSpan(a,p)),close);
    const tabs=el('div','cj-years');
    for (const item of entries) {
      const b=button(recordDate(a,item),'cj-link',()=>read(a,p,item));
      b.setAttribute('aria-pressed',String(item===r));
      tabs.append(b);
    }
    const article=el('article','cj-article');
    const byline=el('div','cj-byline',kindName(a,r.kind)+'  ·  '+recordDate(a,r));
    const v=owner.get(routeFor(r));
    if(v?.eras){
      const age=(r.year>0&&p.span[0]<0)?r.year-p.span[0]-1:r.year-p.span[0];
      if(!bios.get(p.key)?.dates && age>0)byline.textContent+=tr(' · 约'+age+'岁',' · c. '+age);
    }
    const context=r.context||v?.contexts?.[readingKey(r)];
    if(context)byline.textContent+=' · '+tr(...context);
    if(v?.eras && a.locale!=='en' && v.eras[r.year]){
      byline.append(el('small','cj-era-note',a._zh('年号对照 · '+v.eras[r.year])));
    }
    const label=t(a,(r.kind==='诗'||r.kind==='文'&&!r.essayTitle)?'《'+r.title+'》':r.title,r.en);
    article.append(byline,el('h3','',label));
    const titles=forReading(r);
    const commentary=el('p','cj-commentary',t(a,r.body,r.bodyEn));
    if(titles.length){
      const long=titles.some(title=>works[title].lines.join('').length>220);
      if(long)article.append(button(tr('跳至解读 ↓','Skip to notes ↓'),'cj-link',()=>commentary.scrollIntoView({block:'center'})));
      for(const title of titles)article.append(original(a,title,a.locale==='en'||title!==r.title||titles.length>1));
      const intro=el('div','cj-reading-heading',tr('作品解读','Reading notes'));
      if(long)intro.append(button(tr('回到原文 ↑','Back to text ↑'),'cj-link',()=>reader.scrollTop=0));
      article.append(intro);
    } else if(r.bio || r.reference) {
      if(a.locale!=='en')article.append(el('small','cj-sourceline',t(a,'参阅 · ','')+a._zh(r.lead)));
    } else if(a.locale!=='en'||r.kind==='诗') article.append(el('blockquote','',a._zh(r.lead)));
    article.append(commentary);
    // These songs appear both with their authors and in the opposing camp’s story.
    const songPairs=[
      ['xiangyu--202','pengyue--202'],
      ['liubang--195','yingbu--195']
    ];
    const pair=songPairs.find(row=>row.includes(readingKey(r)));
    if(pair){
      const links=el('div','cj-book-actions cj-song-links');
      const fromAuthor=pair[0]===readingKey(r);
      const other=songPairs.find(row=>row!==pair);
      for(const key of [pair[fromAuthor?1:0],other[0]]){
        const chapter=chapters.get(key),peer=byKey.get(chapter.person);
        const label=key===other[0]?tr('对读 · '+peer.zh+'《'+chapter.title+'》','Read with '+peer.en):fromAuthor?tr('从'+peer.zh+'的经历读','Read with '+peer.en):tr('作歌者 · '+peer.zh,'Author · '+peer.en);
        const link=button('','cj-link',()=>read(a,peer,chapter));
        link.append(face(a,peer),document.createTextNode(label+' ›'));
        links.append(link);
      }
      article.append(links);
    }
    chronicleFor(a,article,p.key,r.year);
    if(defenders.includes(p.key))article.append(defenceLink(a,r.year));
    if(fleetKeys.includes(p.key))article.append(voyageLink(a,r.year>=1430?7:r.year===1409?3:p.key==='mahuan'?4:1));
    if(comparison(r))article.append(evidence(a,comparison(r),v));
    extendArticle(a,r,article);
    if(r.check && (r.checkEn||a.locale!=='en')){
      const check=el('details','cj-poem');
      check.append(el('summary','',tr('史料辨读','Evidence')),el('p','',tr(r.check,r.checkEn)));
      article.append(check);
    }
    const source=el('a','',t(a,'参考资料','Reference')+' · '+new URL(r.url).hostname.replace(/^www\./,'')+' ↗');
    source.href=r.url; source.target='_blank'; source.rel='noopener noreferrer';
    if(!comparison(r)&&!titles.some(title=>works[title].source===r.url))article.append(source);
    const events=a._buildPersonTracksAndEvents([p]).events;
    const idx=events.findIndex(e=>matchesStop(r,e));
    if(idx>=0) {
      const locate=button(t(a,'查看'+recordDate(a,r)+'地图','View map · '+recordDate(a,r))+(r.siteHint?' · '+site(a,events[idx]):'')+' →','cj-locate',()=>{
        mapChapter(a,r);
      });
      const actions=el('div','cj-read-actions');
      actions.append(button(t(a,'保存解读卡','Save PNG'),'cj-link',()=>save(a,p,r)),locate);
      article.append(actions);
    }
    if(!r.period&&globalYears[r.year])article.append(worldCard(a,r.year));
    if(!r.period)sameYearInReader(a,p,r,article);
    else if(r.period[0]==='高祖十二年')article.append(el('small','cj-volume-note',tr('本纪记高祖十二年十月，时以十月为岁首。地图沿用汉十二年的前195年年标。','The annals place this in month ten, the start of Han year twelve. The map uses its conventional label of 195 BCE.')));
    else if(p.siteMap)article.append(el('small','cj-volume-note',tr('本条未定确年。地点图按史传或作品标示，不推定实际路线。','Undated. Sites follow the source and do not establish an itinerary.')));
    else article.append(el('small','cj-volume-note',tr('地图年份仅用于选择这一时期的底图，史料未定确年。','The map year selects a period map only. The event is not securely dated.')));
    continueRoute(a,r,article);
    reader.replaceChildren(heading,tabs,article);
    if(!reader.open) reader.showModal();
    else tabs.querySelector('[aria-pressed=true]').focus();
    reader.scrollTop=0;
  }
  const qy=window.ATLAS_QUNYING;
  const qyPartKeys=flag=>{
    const idx=qy.parts.findIndex(pt=>pt[flag]);
    if(idx<0)return[];
    return qy.bios.slice(qy.parts[idx].portrait,qy.parts[idx+1]?.portrait??qy.bios.length).map(b=>b.person);
  };
  const femaleSet=new Set(['xiaochuo','jinchengprincess',...window.ATLAS_WOMEN.bios.map(b=>b.person),'wuzetian','fenghou','liuxijun','jieyou','fengliao','wangzhaojun','xiedaoyun','wencheng','huangdaopo','guandaosheng','wangzhenyi','wujianxiong','xifuren','lianghongyu','qinliangyu','linhuiyin','linqiaozhi','zhangailing','zhuowenjun','fuhao','xishi']);
  const frontierSet=new Set([...qyPartKeys('borderlands'),...window.ATLAS_HAN.bios.map(b=>b.person),...qyPartKeys('han').slice(0,9),'jianzhen','faxian','xuanzang','wencheng','wangzhaojun','ganying','chencheng','changshuhong','yeluchucai','marcopolo','yiheimishi','batu','zhenghe','wangjinghong','mahuan','feixin','qijiguang','yudayou','huzongxian','tanlun','xuxiake','zhengchenggong','shilang','linzexu','zuozongtang','fengzicai','kumarajiva']);
  const sciSet=new Set([...qyPartKeys('skies').slice(0,9),...qyPartKeys('liangdan'),...qyPartKeys('baigong').slice(0,7),'libing','huatuo','yixing','caixiang','tanqixiang','luban','zhangheng','cailun','zuchongzhi','lidaoyuan','shenkuo','guoshoujing','lishizhen','huangdaopo','wangzhenyi','wujianxiong','zhantianyou','zhangjian','houdebang','maoyisheng','lisiguang','zhukezhen','liangsicheng','linhuiyin','hualuogeng','jicheng']);
  const artSet=new Set([...qyPartKeys('baigong').slice(7),...qyPartKeys('wenyi').slice(7),...qyPartKeys('xiqu').filter(k=>!['shinaian','luoguanzhong','wuchengen','fengmenglong'].includes(k)),'xiaoyoumei','abing','caiyong','zhangsengyou','yushinan','luji','liugongquan','hezhizhang','caixiang','mifu','ligonglin','shenzhou','wenzhengming','xuwei','dongqichang','boya','wangxizhi','wangxianzhi','gukaizhi','zongbing','yanzhenqing','zhaomengfu','guandaosheng','zhuda','zhengbanqiao','jikang','ruanji','ruanxian','caiyan','guanhanqing','mazhiyuan','baipu','kongshangren']);
  const thoughtSet=new Set([...qyPartKeys('sijia'),...qyPartKeys('yuelv').filter(k=>!['xiaoyoumei','abing'].includes(k)),'zuoqiuming','fusheng','konganguo','yanguang','marong','yangxiong','caiyong','zhanghua','luji','luyun','ludeming','kongyingda','yixing','jianzhen','shaoyong','lvzuqian','chenliang','yeshi','chenyuan','chenyinke','lvsimian','qianmu','gujiegang','feixiaotong','tanqixiang','zhougong','yanhui','zengzi','zigong','zhouwenwang','likui','guiguzi','huishi','gongsunlong','lujia','sanghongyang','luzhi','liuhui','wangbi','guopu','mozi','mengzi','zhuangzi','lvbuwei','dongzhongshu','simaqian','bangu','banzhao','zhengxuan','chenshou','gehong','kumarajiva','huiyuan','fanye','liuxie','xiaotong','shenyue','xuanzang','hanyu','liuzongyuan','simaguang','songlian','wangyangming','huangzongxi','guyanwu','wangfuzhi','jiyun','weiyuan','yanfu','kangyouwei','liangqichao','caiyuanpei','wangguowei','chenduxiu','hushi','lidazhao','meiyiqi','zhangboling','wenyiduo','qianzhongshu']);
  const litSet=new Set([...window.ATLAS_TANG.bios.map(b=>b.person),...window.ATLAS_NANSONG.bios.map(b=>b.person),...window.ATLAS_WOMEN.bios.map(b=>b.person),...qyPartKeys('wenyi').slice(0,7),'jiayi','dongfangshuo','zhuowenjun','yangxiong','caiyong','kongrong','zhanghua','panyue','luji','luyun','liukun','yushinan','wangbo','luzhaolin','luobinwang','chenziang','hezhizhang','menghaoran','wangchangling','liuchangqing','lihe','wentingyun','linbu','meiyaochen','suxun','zenggong','qinguan','chenliang','wenzhengming','xuwei','guiyouguang','yuanhongdao','shinaian','luoguanzhong','wuchengen','fengmenglong','wangshifu','tangxianzu','hongsheng','liyu_qing','quyuan','simaqian','caocao','caopi','caozhi','jikang','ruanji','taoyuanming','ouyangxiu','sushi','simaguang','wanganshi','fanzhongyan','guanhanqing','mazhiyuan','baipu','nalanxingde','pusongling','kongshangren','wujingzi','caoxueqin','yuanmei','zhoushuren','hushi']);
  function domainsFor(p){
    const ds=new Set();
    if(femaleSet.has(p.key))ds.add('women');
    if(frontierSet.has(p.key))ds.add('frontier');
    if(sciSet.has(p.key))ds.add('sci');
    if(artSet.has(p.key))ds.add('art');
    if(thoughtSet.has(p.key))ds.add('thought');
    const rs=forPerson(p);
    if(litSet.has(p.key)||rs.some(r=>r.kind==='诗'))ds.add('lit');
    if(rs.some(r=>r.kind==='科'))ds.add('sci');
    if(rs.some(r=>r.kind==='旅'))ds.add('frontier');
    if(!ds.size||(/帝|王|侯|将|相|帅|督|抚|臣|公|太后|可汗|总统|主席|元帅|都护|刺史|太守/.test(p.courtesyZh)&&rs.some(r=>r.kind==='政'||r.kind==='史')))ds.add('state');
    if(!ds.size)ds.add('state');
    return ds;
  }

  function gallery(a, era='', first=null, initial='', around=null, initialDomain='') {
    a.stopAutoplay();
    const tr = (z,e) => t(a,z,e);
    const head = el('div','cj-head');
    const title = el('h2','',tr('历史人物百科','People Atlas'));
    title.id = 'people-title';
    const count = el('span','cj-count');
    count.setAttribute('aria-live','polite');
    const close = button('×','cj-close',()=>dialog.close());
    close.setAttribute('aria-label',tr('关闭','Close'));
    head.append(title,count,close);
    const tools = el('div','cj-tools');
    const input = el('input','');
    input.type = 'search';
    input.value = initial;
    input.placeholder = tr('姓名、地点、作品、年份','Name, place, work or year');
    input.setAttribute('aria-label',input.placeholder);
    const select = el('select','');
    select.setAttribute('aria-label',tr('朝代','Period'));
    select.add(new Option(tr('全部朝代','All periods'),''));
    select.add(new Option(tr('商周至春秋','Shang, Zhou & Spring–Autumn'),'chunqiu'));
    a.dynasties.forEach(d=>select.add(new Option(a.dynastyName(d),d.key)));
    select.value = era;
    tools.append(input,select);
    const same=button(tr('山河共此时 ›','Same year ›'),'cj-feature',()=>{
      const y=parseYear(input.value.trim().toLowerCase().replace(/\s+/g,''));
      dismiss();moment(a,y&&y>=a.minYear&&y<=a.maxYear?y:a.year);
    });
    const domainBar=el('div','cj-domains');
    domainBar.setAttribute('role','group');
    domainBar.setAttribute('aria-label',tr('人物领域筛选','Filter by field'));
    let domain=initialDomain||'';
    const domainDefs=[
      ['','全部领域','All fields'],
      ['state','帝王将相','Rulers & Statesmen'],
      ['lit','诗词文豪','Poets & Writers'],
      ['thought','思想学人','Thinkers & Scholars'],
      ['sci','格致百工','Science & Crafts'],
      ['art','艺林戏曲','Arts, Opera & Music'],
      ['frontier','丝路海疆','Silk Road & Seas'],
      ['women','巾帼群芳','Notable Women']
    ];
    for(const [dk,dz,de] of domainDefs){
      const b=button(tr(dz,de),'cj-link',()=>{
        domain=dk;
        for(const f of domainBar.children)f.setAttribute('aria-pressed',String(f===b));
        render();
      });
      b.setAttribute('aria-pressed',String(dk===domain));
      domainBar.append(b);
    }
    const filters=el('div','cj-years');
    let category='';
    for(const k of ['','史','诗','文','政','科','旅','交']){
      const b=button(k?kindName(a,k):tr('全部','All'),'cj-link',()=>{
        category=k;
        for(const f of filters.children) f.setAttribute('aria-pressed',String(f===b));
        render();
      });
      b.setAttribute('aria-pressed',String(!k));
      filters.append(b);
    }
    let living=false;
    const grid = el('div','cj-grid');
    const status = el('div','cj-status');
    const worldBox = el('section','cj-world');
    const results=el('div','cj-results');
    function render() {
      const q = a._toHans(input.value.trim()).toLowerCase().replace(/\s/g,'');
      const match=s=>s && s.toLowerCase().replace(/\s/g,'').includes(q);
      const y=parseYear(q);
      const index=catalog(a);
      const matches = ordered.filter(p => (!select.value || p.dynastyKey===select.value) && (!domain || domainsFor(p).has(domain))).map(p=>{
        const named=[p.key,p.zh,p.en,p.courtesyZh,p.courtesyEn,...(p.aliases||[])].some(match);
        const events=index.get(p.key);
        const pins=events.map((e,i)=>({e,i,km:around&&e.coord?a.projector.greatCircleKm(around,e.coord):Infinity}))
          .filter(({e,km})=>(!around||km<=30)&&(y!==null?!e.period&&e.year===y:named||[e.siteZh,e.siteEn,e.modernZh,e.modernEn].some(match)));
        if(around)pins.sort((x,z)=>x.km-z.km);
        const items=forPerson(p).filter(r=>(!category||r.kind===category) &&
          (y!==null?!r.period&&r.year===y:named || [r.title,r.en,comparison(r)?.title,comparison(r)?.en,r.lead,r.bio,r.body,r.bodyEn,r.check,...forReading(r).flatMap(title=>[title,...works[title].lines]),bios.get(p.key)?.bio,bios.get(p.key)?.bioEn,bios.get(p.key)?.question,bios.get(p.key)?.note,bios.get(p.key)?.noteEn].some(match) || pins.some(({e})=>matchesStop(r,e))));
        const exact=items.find(r=>r.title===q||r.en.toLowerCase().replace(/\s/g,'')===q);
        if(exact)items.unshift(...items.splice(items.indexOf(exact),1));
        const connections=ties(p).filter(c=>y!==null?c.year===y:named||match(c.title)||c.who.some(k=>match(name(a,byKey.get(k)))));
        const alive=y!==null&&contemporary(p,events,y);
        const rank=exact?2:([p.zh,p.key,p.en].some(s=>s?.toLowerCase().replace(/\s/g,'')===q)?1:0);
        return {p,items,named,pins,connections,alive,rank};
      }).filter(({items,named,pins,connections,alive})=>{
        if(around&&!pins.length)return false;
        if(category==='交')return connections.length;
        return items.length || (!category && (pins.length || (y!==null?connections.length||living&&alive:named)));
      });
      if(around)matches.sort((x,z)=>x.pins[0].km-z.pins[0].km);
      else if(y!==null)matches.sort((x,z)=>Number(!!(z.items.length||z.pins.length||z.connections.length))-Number(!!(x.items.length||x.pins.length||x.connections.length)));
      else if(q && y===null) matches.sort((x,z)=>z.rank-x.rank);
      count.textContent = matches.length+' / '+people.length;
      status.replaceChildren();
      if (first) {
        status.append(el('strong','',name(a,first)+tr(' × 请选择第二位人物',' × Choose another person')),
          button(tr('取消对照','Cancel'),'cj-link',()=>{first=null;render()}));
      } else {
        if(around) status.append(el('span','',tr('选点周围 30 km · 史事位置为近似值','Within 30 km · Approximate sites')),button(tr('不限地点','Anywhere'),'cj-link',()=>{around=null;render()}));
        else if(y!==null&&!category)status.append(el('span','',living?tr('含生卒年推算 · 仅知在世，不推断当年所在地','Includes lifespan estimates · Location not inferred'):tr('仅列当年有确证纪事或解读者','Verified dated records only')),
          button(living?tr('仅看确证纪事','Verified records only'):tr('展开同代在世人物','Include contemporaries'),'cj-link',()=>{living=!living;render()}));
        else status.append(button(yearName(a,a.year)+tr(' · 同年天下',' · Same year in the realm'),'cj-link',()=>gallery(a,'',null,yearQuery(a,a.year))),
          button(tr('随机探索','Surprise me'),'cj-link',()=>biography(a,(matches.length?matches[Math.floor(Math.random()*matches.length)].p:people[0]))));

      }
      if(!first&&!around&&!q&&!select.value&&!category&&!domain){
        status.append(button(tr('诗文原典','Original texts')+' ›','cj-link cj-library',()=>showText(a)));
        for(const v of volumes)status.prepend(button(tr(v.title,v.en)+' ›','cj-link cj-open-'+v.id,()=>showVolume(a,v.paths[v.parts?.at(-1).route??0])));
        status.prepend(button(tr('专题舆图馆 · '+specialMapsCatalog.length+' 幅 ›','Special Maps · '+specialMapsCatalog.length+' ›'),'cj-link cj-open-maps',()=>showMapsHub(a)));
      }
      worldBox.replaceChildren();
      if(y!==null&&!first&&!around){
        const world=worldAtYear(a,y,null,select.value);
        const head=el('div','cj-sameyear-head');
        head.append(el('strong','',tr('同年天下 · ','The Realm in ')+yearName(a,y)+(world.eraLabel?' · '+world.eraLabel:'')));
        const acts=el('div','cj-world-actions');
        const mappable=world.datedPeers.filter(x=>x.pins.length);
        if(mappable.length>=2){
          const sameEraGroups=new Map();
          for(const item of mappable){
            const k=item.p.dynastyKey||'';
            if(!sameEraGroups.has(k))sameEraGroups.set(k,[]);
            sameEraGroups.get(k).push(item.p);
          }
          const bestGroup=[...sameEraGroups.values()].sort((u,w)=>w.length-u.length)[0]||[];
          const cohort=(bestGroup.length>=2?bestGroup:mappable.map(x=>x.p)).slice(0,4);
          acts.append(button(tr('同图看当年行迹（'+cohort.length+'人）›','Map dated figures ('+cohort.length+') ›'),'cj-link',()=>{
            dismiss();
            if(a.mobileChronicleOpen)a.toggleMobileChronicle(false);
            a.openPersonChronicle(cohort,-1);
            if(!cohort.some(p=>p.siteMap)&&y>=a.minYear&&a.year!==y)a.jumpToYear(y);
          }));
        }
        if(y>=a.minYear&&y<=a.maxYear)acts.append(button(tr('看当年舆图 →','View map →'),'cj-link',()=>{
          dismiss();
          if(a.year!==y)a.jumpToYear(y);
        }));
        head.append(acts);
        worldBox.append(head);
        if(globalYears[y]&&(!select.value||select.value===world.dyn?.key))worldBox.append(worldCard(a,y));
        for(const {d,m} of world.milestones){
          worldBox.append(button(msText(a,d,m)+' →','cj-world-ms',()=>{dismiss();if(a.year!==y)a.jumpToYear(y);}));
        }
        if(!world.milestones.length&&!world.datedPeers.length){
          worldBox.append(el('small','cj-world-empty',tr('本站编年库在当年暂无重大事件或定点人物纪事，可点击右上展开按生卒年推算的在世人物。','No dated events or readings recorded for this exact year; toggle contemporaries to see figures alive by lifespan.')));
        }
      }
      grid.replaceChildren();
      if (!matches.length) grid.append(el('p','',tr('未找到人物，请换个关键词或朝代。','Try another period or name.')));
      for (const {p,items,pins,connections} of matches) {
        const card = el('article','cj-person');
        const go = button('','cj-go',()=>{
          if(first)return visit(a,[first,p]);
          if(category==='交')return biography(a,p);
          if(items.length && (category||q) && (!pins.length || items[0].title===q || (category&& !around)))return read(a,p,items[0]);
          if((around||q)&&pins.length)return locate(a,p,pins[0].i);
          if(y!==null)return biography(a,p);
          visit(a,[p]);
        });
        go.disabled = p===first;
        const info = el('span','cj-info');
        info.append(el('strong','',name(a,p)),el('small','',eraName(a,p)+' '+lifeSpan(a,p)),el('span','',desc(a,p)));
        go.append(face(a,p),info);
        const compare = button(first ? (p===first?tr('已选','Selected'):tr('同图查看','View both')):tr('同图对照','Compare'),'cj-link',()=>{
          if (first) return visit(a,[first,p]);
          first=p; input.value=''; select.value=''; around=null; domainBar.firstChild.click(); filters.firstChild.click(); input.focus();
        });
        compare.disabled = p===first;
        card.append(go,button(tr('读百科','Profile'),'cj-link',()=>biography(a,p)),button(tr('保存人物卡','Save PNG'),'cj-link',()=>save(a,p)),compare);
        if(!first && (category==='交'||(y!==null && !pins.length && connections.length))) {
          const c=connections[0];
          card.append(button(yearName(a,c.year)+' · '+tr(c.title,c.who.map(k=>byKey.get(k).en).join(' · '))+' ›','cj-feature',()=>biography(a,p)));
        } else if(!first && (around||q) && pins.length) {
          for(const {e,i,km} of pins) card.append(button(recordDate(a,e)+' · '+site(a,e)+(around?' · ≈'+km.toFixed(1)+' km':'')+' ›','cj-pin',()=>locate(a,p,i)));
        } else if(!first && !items.length && y!==null) {
          card.append(el('span','cj-only',tr('生卒年推算 · 当年暂无纪事','Lifespan only · No event recorded')));
        }
        if(items.length && !first) {
          const r=items[0];
          card.append(button(readingDate(a,r)+' · '+tr(r.title,r.en)+(items.length>1?'  +'+(items.length-1):'')+' ›','cj-feature',()=>read(a,p,r)));
        }
        grid.append(card);
      }
      results.scrollTop=0;
      grid.scrollTop = 0;
    }
    input.oninput=()=>{living=false;render()};
    select.onchange=render;
    results.append(same,domainBar,filters,status,worldBox,grid,el('small','cj-note',note(a)));
    dialog.replaceChildren(head,tools,results);
    render();
    dialog.showModal();
    if (window.innerWidth>700 && !initial) input.focus();
  }

  // Earlier or undated sites cannot reliably use a dated political snapshot.
  // Thematic map bundles are lazy-loaded on demand with SHA-256 hashes from #atlas-app-script.
  const lazyScripts=new Map();
  function ensureScript(relPath,datasetKey,globalName){
    if(window[globalName])return Promise.resolve(window[globalName]);
    if(lazyScripts.has(relPath))return lazyScripts.get(relPath);
    const p=new Promise((resolve,reject)=>{
      const tag=document.getElementById('atlas-app-script');
      const v=tag?.dataset?.[datasetKey];
      const s=document.createElement('script');
      s.src=v?relPath+'?v='+v:relPath;
      s.onload=()=>resolve(window[globalName]);
      s.onerror=()=>reject(new Error('Failed to load '+relPath));
      document.body.append(s);
    });
    p.catch(()=>lazyScripts.delete(relPath));
    lazyScripts.set(relPath,p);
    return p;
  }
  const chronicleMeta={
    buildcraft:{script:['js/crafts.js','vCrafts','ATLAS_CRAFTS'],
      people:['lijiebuild','kuaixiang','leitingchang','zhuqiqian','tongjun','yangtingbao','liangsicheng','linhuiyin'],
      title:['营造千年·中国古建筑与匠师足迹','A millennium of Chinese architecture'],seal:['营造','ARCH'],peer:'silkware',
      tabs:{book:['法式','Manual'],palace:['宫城','Palace'],garden:['园样','Plans'],survey:['测绘','Survey'],campus:['新旧','Campus']},
      intro:['从汴京到北平，拿着一部宋书去看建筑。图上分列修书、工程、访书与实地调查的时间。','From Kaifeng to Beiping, compare a Song manual with buildings and field surveys.']},
    silkware:{script:['js/crafts.js','vCrafts','ATLAS_CRAFTS'],
      people:['zhaorushi','langtingji','tangying','caoyin','shenshou','liuguojun','zhangjian'],
      title:['丝瓷天下·织造、陶瓷与东西贸易','Silk, ceramics and trade'],seal:['丝瓷','SILK'],peer:'buildcraft',
      tabs:{loom:['织造','Silk'],cargo:['海贸','Ships'],red:['郎窑','Glaze'],kiln:['御窑','Kilns'],schools:['绣校','School']},
      intro:['一件器物可以留下厂名、釉名或港名。在织造一幕横看太平洋，在海贸一幕辨认新安沉船的始发港和目的地。','Trace textiles and ceramics through offices and workshops. Open Ships to compare the ports and wreck site.']},
    medline:{script:['js/medicine.js','vMedicine','ATLAS_MEDICINE'],
      people:['chunyuyi','huangfumi','chaoyuanfang','wangtaotang','wangweiyi','qianyi','zhuzhenheng','wuyouxing','wutang','wangqingren','wuliande'],
      title:['杏林千秋·中国医学传承图谱','Passing on medical knowledge'],seal:['杏林','CARE'],peer:'herbways',
      tabs:{cases:['诊籍','Cases'],bronze:['铜人','Bronze'],mentor:['师承','Mentors'],outbreak:['疫区','Outbreak'],records:['记录','Records']},
      intro:['从仓公的诊籍到奉天的会议记录，医者如何让后人读懂自己的观察？每幕附一道史料辨读题。古代医说仅供医史阅读。','How did observations reach later readers? Compare case notes, bronze figures and conference records. Historical study only.']},
    herbways:{script:['js/medicine.js','vMedicine','ATLAS_MEDICINE'],
      people:['sujing','tangshenwei','husihui','zhaoxuemin','wuqijun','wangdayuan','gongzhen','mahuan','lishizhen'],
      title:['本草山河·药物地理与丝路交流','Materia medica and Silk Road exchange'],seal:['本草','HERB'],peer:'medline',
      tabs:{scroll:['敦煌','Texts'],pepper:['海路','Ports'],court:['贡茶','Tea'],regions:['产地','Origins'],leaf:['名实','Names']},
      intro:['敦煌写本里的胡椒，海船上的香料，元廷书里的江南茶。看清产地、集散地与记述地点，避免把它们连成一条虚构的商路。','Compare Dunhuang texts, sea cargo and court tea records. Places of origin, exchange and writing are distinct.']},
    skywatch:{script:['js/skies.js','vSkies','ATLAS_SKIES'],
      people:['susong','wangxun','guoshoujing','lizhizao','xuguangqi','verbiest','meiwending'],
      title:['仰观天象·中国古代天文与历法','Reading the sky · Astronomy and calendars'],seal:['观天','SKY'],peer:'surveyworks',
      tabs:{clock:['水运','Clock'],shadow:['测影','Shadow'],translation:['译历','Texts'],bronze:['铜仪','Bronze'],meeting:['论算','Math']},
      intro:['一寸表影，怎样变成历书里的节气？从开封的水运仪象台出发，看观测、推算与制器怎样相互校验。','From the water clock of Kaifeng to bronze instruments in Beijing, follow the making of a calendar.']},
    surveyworks:{script:['js/skies.js','vSkies','ATLAS_SKIES'],
      people:['guoshoujing','zhoudaguan','jialu','songli','luohongxian','panjixun','lizhizao','jinfu'],
      title:['经纬山河·中国古代测绘与水利工程','Measuring land · Maps and waterways'],seal:['经纬','LAND'],peer:'skywatch',
      tabs:{springs:['水源','Springs'],breach:['决口','Breach'],summit:['分水','Summit'],grid:['画方','Grid'],middle:['中河','Canal']},
      intro:['一船粮食怎样越过运河的最高处？从泉源、堤口到分水枢纽，在图上辨认水往哪里走。','How does grain cross a canal summit? Trace the water from springs to embankments and junctions.']},
    northlands:{script:['js/borderlands.js','vBorderlands','ATLAS_BORDERLANDS'],
      people:['abaoji','xiaochuo','yelulongxu','liyuanhao','aguda','wanyanyong'],
      title:['长城南北·千年草原与中原','Steppe and plain across the Great Wall'],seal:['塞北','NORTH'],peer:'snowroad',
      tabs:{huangdu:['契丹皇都','Khitan'],chanyuan:['澶渊','Chanyuan'],hexia:['西夏','Xia'],ashihe:['金初','Early Jin'],huining:['会宁','Huining']},
      intro:['918—1184 · 从契丹皇都到女真故地，两座上京在哪里？沿着盟约、文书与旧城寻找答案。','918–1184 · Follow treaties, scripts and city sites to distinguish the two upper capitals.']},
    snowroad:{script:['js/borderlands.js','vBorderlands','ATLAS_BORDERLANDS'],
      people:['songtsen','ludongzan','wencheng','jinchengprincess','piluoge','geluofeng','duanxingzhi'],
      title:['雪域天路·唐蕃交往与西南山河','Tibet, Tang and the southwest'],seal:['雪域','WEST'],peer:'northlands',
      tabs:{heyuan:['河源','Headwaters'],luoxie:['逻些','Lhasa'],chiling:['赤岭','Chiling'],erhai:['洱海','Erhai'],dali:['大理','Dali']},
      intro:['638—1256 · 从河源迎亲到大理献图。读一首送别诗，再听一方石碑讲述南诏的选择。','638–1256 · From a highland reception to a map of Dali, read a farewell poem and a Nanzhao inscription.']},
    liaodong:{script:['js/jiashen.js','vJiashen','ATLAS_TRANSITION'],years:[1619,1621,1626,1629,1631,1641,1642],people:['yanghao','nurhaci','maowenlong','sunchengzong','yuanchonghuan','huangtaiji','zudashou','dorgon','hongchengchou','wusangui'],title:['辽东攻防演变图','The Liaodong front'],seal:['辽东','NE'],peer:'jiashen',intro:['1619—1642 · 选年份看战场，点头像旁的编号切换地点。','Select a year, then choose a site.']},
    jiashen:{script:['js/jiashen.js','vJiashen','ATLAS_TRANSITION'],people:['lizicheng','shunzhi','chongzhen','dorgon','wusangui','hongguang','hongchengchou','zhangxianzhong','shikefa'],title:['甲申纪事 · 十二个月','1644 · Twelve lunar months'],seal:['甲申','1644'],peer:'liaodong',calendar:true,intro:['1644 · 按传统历法分月，岁末跨入公历1645年。','Lunar months. The last extends into Gregorian 1645.']},
    nanming:{script:['js/nanming.js','vNanming','ATLAS_NANMING'],people:['hongguang','shikefa','longwu','zhanghuangyan','yongli','qushisi','lidingguo','sunkewang'],title:['南明山河流亡图','Southern Ming courts & frontiers'],seal:['南明','SM'],peer:'taiwan',tabs:{hongguang:['弘光','Hongguang'],longwu:['隆武·鲁','Longwu/Lu'],yuegui:['绍武·永历','Shaowu/YL'],daxi:['桂林·联明','Guilin/SW'],burma:['昆明·缅甸','Burma']},intro:['1644—1662 · 按政权与阶段切换视角。闽浙、粤桂曾多朝并立，勿将不同朝廷驻地连成单人逃亡线。','Switch by court and phase. Rival regimes overlapped; sites are not one continuous escape track.']},
    taiwan:{script:['js/nanming.js','vNanming','ATLAS_NANMING'],people:['zhengzhilong','zhengchenggong','zhanghuangyan'],title:['海上明月 · 郑成功与台湾','Zheng Chenggong & Taiwan'],seal:['东都','TW'],peer:'nanming',tabs:{'1':['1646–55','1646–55'],'2':['1659北伐','1659'],'3':['1661.4登岸','Apr 1661'],'4':['1661–62围城','1661–62'],'5':['1662缔约','1662']},intro:['1646—1662 · 兼采明郑与荷方档案，区分1661登岸与1662缔约撤离，不以直线冒充确证航线。','Cross-checks Ming-Zheng and VOC records; separates 1661 landing from 1662 treaty without drawing speculative sea tracks.']},
    kangqian:{script:['js/kangqian.js','vKangqian','ATLAS_KANGQIAN'],people:['kangxi','shilang','songgotu','niangengyao','qianlong'],title:['康乾万里经略图','High Qing frontier campaigns'],seal:['康乾','KQ'],peer:'qingwen',tabs:{sanfan:['平三藩','Sanfan'],penghu:['澎湖·台湾','Taiwan'],nerchinsk:['尼布楚','Nerchinsk'],junggar:['准噶尔·伊犁','Ili'],torghut:['土尔扈特','Torghuts']},intro:['1673—1771 · 按五大战区与外交阶段展开康雍乾三朝边疆定型历程，古地按今地概示。','Five phases of High Qing frontier consolidation across southwest, Taiwan, Amur, Ili and Chengde.']},
    qingwen:{script:['js/kangqian.js','vKangqian','ATLAS_KANGQIAN'],people:['nalanxingde','pusongling','kongshangren','wujingzi','zhengbanqiao','caoxueqin','yuanmei','jiyun'],title:['盛清文坛与四库行迹图','High Qing letters & Siku Quanshu'],seal:['文苑','LIT'],peer:'kangqian',tabs:{nalan:['饮水词','Nalan'],liaozhai:['聊斋','Liaozhai'],taohua:['桃花扇','Peach Fan'],rulin:['儒林·红楼','Fiction'],siku:['随园·四库','Siku']},intro:['1670—1798 · 串联关外行营、淄川柳泉、秦淮随园、北京西山与文渊阁，读盛世下的多元文心。','Five literary landscapes connecting Shanhai Pass, Zichuan, Nanjing, Beijing’s Western Hills and Wenyuan Hall.']},
    jindai:{script:['js/jindai.js','vJindai','ATLAS_JINDAI'],people:['gongzizhen','weiyuan','fengzicai','kangyouwei','tansitong','zhantianyou','sunzhongshan','caiyuanpei','yanfu'],title:['晚清变局与铁路实业图','Late Qing crisis & modernization'],seal:['变局','MOD'],peer:'qimeng',tabs:{yapian:['1839警钟','1839–43'],zhennanguan:['镇南关','1885'],wuxu:['戊戌维新','1895–98'],jingzhang:['京张铁路','1905–09'],xinhai:['辛亥改制','1911–12']},intro:['1839—1912 · 从《海国图志》、镇南关、戊戌维新到京张铁路与辛亥教育改制，读近代中国的艰难转型。','Five turning points from world geography and border defence to reform, railways and the Republic.']},
    qimeng:{script:['js/jindai.js','vJindai','ATLAS_JINDAI'],people:['liangqichao','yanfu','wangguowei','zhoushuren','caiyuanpei','chenduxiu','hushi'],title:['近代启蒙与新文化行迹图','Modern enlightenment & New Culture'],seal:['启蒙','NEW'],peer:'jindai',tabs:{tianyan:['天演·时务','1896–98'],liuri:['留日自题','1900–08'],xinqingnian:['新青年','1915–17'],beida:['北大·清华','1917–27'],shanghai:['上海文坛','1927–36']},intro:['1896—1936 · 串联天津、上海、北京红楼与清华园，看白话文、现代大学与新文学如何改变一代中国。','Five intellectual hubs tracing evolution theory, New Youth, Peking University, Tsinghua and modern Shanghai letters.']},
    lianda:{script:['js/minguo.js','vMinguo','ATLAS_MINGUO'],people:['meiyiqi','zhukezhen','wenyiduo','hualuogeng','liangsicheng','linhuiyin','houdebang','zhangzizhong','zuoquan'],title:['西南联大南迁与战时学脉图','Southwest Associated Univ. & wartime trek'],seal:['联大','SWU'],peer:'kexue',tabs:{beiping:['平津南迁','1937'],changsha:['长沙徒步','1937–38'],kunming:['昆明八年','1938–45'],lizhuang:['宜宾李庄','1940–45'],fuyuan:['烽火复员','1940–46']},intro:['1937—1946 · 沿着北平、天津、长沙、昆明与四川李庄，读抗战烽火中的“文军长征”与山河防线。','Five phases tracing the wartime evacuation of China’s universities to Changsha, Kunming and Lizhuang alongside frontline defence.']},
    kexue:{script:['js/minguo.js','vMinguo','ATLAS_MINGUO'],people:['zhangjian','daianlan','houdebang','hualuogeng','lisiguang','maoyisheng','liangsicheng','linhuiyin','zhukezhen'],title:['民国科学与实业兴邦图','Republican science, bridges & industry'],seal:['格致','SCI'],peer:'lianda',tabs:{nantong:['南通博物','1895–05'],tanggu:['塘沽制碱','1926–43'],qiantang:['钱塘·庐山','1934–37'],foguang:['佛光唐构','1931–44'],meitan:['浙大湄潭','1937–46']},intro:['1895—1946 · 串联南通、塘沽、杭州钱塘江、五台山佛光寺与贵州湄潭，看一代科学家与工程师的实业救国足迹。','Five landmarks of modern Chinese industry, chemical engineering, bridge-building, geology and architectural preservation.']},
    hongzhuang:{script:['js/silkwomen.js','vSilkwomen','ATLAS_SILKWOMEN'],people:['wangzhaojun','xiedaoyun','wencheng','xifuren','lianghongyu','huangdaopo','guandaosheng','qinliangyu','wangzhenyi','linhuiyin','wujianxiong'],title:['历代才女与巾帼行迹图','Women of letters, science & defence'],seal:['红妆','HER'],peer:'silu',tabs:{hantang:['汉唐和亲','33 BCE–680'],lingnan:['岭南·江淮','540–1130'],songyuan:['棉纺·丹青','1295–1310'],mingqing:['白杆·观星','1621–1797'],kexue:['古建·物理','1934–1997']},intro:['前33—1997 · 跨越两千年，从王昭君、谢道韫、文成公主、冼夫人到黄道婆、王贞仪、吴健雄，在地图上读中华女性的才学与担当。','Two millennia of Chinese women in diplomacy, poetry, textile innovation, astronomy, defence and modern physics.']},
    silu:{script:['js/silkwomen.js','vSilkwomen','ATLAS_SILKWOMEN'],people:['zhangqian','banchao','ganying','xuanzang','wencheng','yeluchucai','marcopolo','zhenghe','chencheng','changshuhong'],title:['丝路边疆与万里行纪图','Silk Road envoys & Dunhuang'],seal:['丝路','SR'],peer:'hongzhuang',tabs:{han:['两汉凿空','138 BCE–97'],tang:['唐蕃西行','629–680'],songyuan:['草原通途','1219–1295'],ming:['永乐双绝','1405–1420'],dunhuang:['守护敦煌','1936–1994']},intro:['前138—1994 · 串联长安、龟兹、喀什、拉萨、哈密与敦煌莫高窟，看张骞、甘英、玄奘、陈诚与常书鸿的万里行纪。','Five milestones across Chang’an, Kucha, Kashgar, Lhasa, Hami and Dunhuang from Zhang Qian and Gan Ying to Chen Cheng and Chang Shuhong.']},
    liangdan:{script:['js/liangdan.js','vLiangdan','ATLAS_LIANGDAN'],people:['qianxuesen','qiansanqiang','guoyonghuai','dengjiaxian','wangganchang','chengkaijia','yumin','zhaojiuzhang','huangxuhua'],title:['两弹一星大漠群星图','Two Bombs, One Satellite'],seal:['两弹','ATOM'],peer:'zhongqi',tabs:{guiguo:['赤子归国','1948–56'],ereryi:['青海221','1958–63'],luobupo:['1964罗布泊','1964'],qingdan:['氢弹丰碑','1965–67'],dongfanghong:['东方红一号','1958–70']},intro:['1948—1970 · 沿着北京、上海、青海金银滩221基地、新疆罗布泊马兰与甘肃酒泉，读“两弹一星”功勋科学家的自力更生之路。','Five phases tracing China’s atomic bomb, hydrogen bomb, missile, and Dong Fang Hong 1 satellite breakthroughs.']},
    zhongqi:{script:['js/liangdan.js','vLiangdan','ATLAS_LIANGDAN'],people:['huangxuhua','yuanlongping','gufangzhou','linqiaozhi','chenjingrun'],title:['现代农医与大国重器图','Modern science, medicine & engineering'],seal:['重器','TECH'],peer:'liangdan',tabs:{heqianting:['深海核潜艇','1958–88'],shuidao:['杂交水稻','1964–73'],tangwan:['脊灰糖丸','1957–2000'],xiehe:['万婴之母','1921–83'],gedebahe:['陈氏定理','1953–73']},intro:['1921—2000 · 串联葫芦岛、安江与三亚、昆明玉案山、北京协和与中关村，看核潜艇、杂交水稻、糖丸疫苗与哥德巴赫猜想的中国篇章。','Five modern landmarks across nuclear submarines, hybrid rice, polio vaccines, obstetrics and number theory.']},
    yigong:{script:['js/baigong.js','vBaigong','ATLAS_BAIGONG'],people:['bianque','zhangzhongjing','sunsimiao','jiasixie','zhangzeduan','bisheng','shenkuo','xuguangqi','songyingxing'],title:['中华医药与农工格致图','Medicine, agronomy & crafts'],seal:['百工','TECH'],peer:'danqing',tabs:{yisheng:['医圣·药王','400 BCE–682'],qimin:['齐民要术','533–544'],huozi:['庆历活字','1041–1088'],jihe:['几何·农政','1607–1633'],tiangong:['天工开物','1637']},intro:['前400—1637 · 沿着临淄、南阳、耀州、寿光、汴梁与分宜，读扁鹊、张仲景、孙思邈、贾思勰、毕昇、徐光启与宋应星的实学坐标。','Five milestones of ancient Chinese medicine, agronomy, ceramic movable type and late-Ming science.']},
    danqing:{script:['js/baigong.js','vBaigong','ATLAS_BAIGONG'],people:['wudaozi','luyu','zhangzeduan','huanggongwang','nizan','tangyin'],title:['历代丹青与书法百工图','Masters of painting & tea culture'],seal:['丹青','ART'],peer:'yigong',tabs:{wudaozi:['吴带当风','713–755'],chajing:['茶圣陆羽','758–780'],qingming:['清明上河','1101–1125'],fuchun:['富春·太湖','1347–1374'],wumen:['吴门唐寅','1498–1524']},intro:['713—1524 · 串联洛阳、长安、湖州苕溪、开封汴梁、富春江与苏州桃花坞，看吴道子、陆羽、张择端、黄公望、倪瓒与唐寅的艺林风骨。','Five artistic landscapes from Tang murals and tea aesthetics to the Qingming Scroll, Fuchun Mountains and Suzhou literati painting.']},
    rujia:{script:['js/sijia.js','vSijia','ATLAS_SIJIA'],people:['kongzi','xunzi','dongzhongshu','zhoudunyi','zhangzai','zhuxi','lujiuyuan','wangyangming','lizhi','daizhen'],title:['儒家道统与书院讲学图','Confucian lineage & academies'],seal:['书院','RU'],peer:'daoshi',tabs:{qufu:['曲阜杏坛','518–479 BCE'],jixia:['稷下·太学','265–134 BCE'],bailudong:['白鹿洞','1060–1179'],ehu:['鹅湖之会','1175'],xinxue:['心学·启蒙','1508–1777']},intro:['前518—1777 · 从曲阜杏坛、临淄稷下、庐山白鹿洞与鹅湖书院，到阳明龙场与明清启蒙，在地图上读两千五百年儒学脉络。','Five epochs of Confucian education and philosophy from Qufu and Jixia to White Deer Grotto, Goose Lake and Ming–Qing thought.']},
    daoshi:{script:['js/sijia.js','vSijia','ATLAS_SIJIA'],people:['laozi','zhuangzi','gehong','huiyuan','kumarajiva','zhiyi','huineng','wangchong','lizhi'],title:['道家名山与禅宗祖庭图','Daoist peaks & Buddhist patriarchs'],seal:['道释','ZEN'],peer:'rujia',tabs:{hangu:['函谷·漆园','518–300 BCE'],xiyu:['罗浮·长安','320–413'],tiantai:['天台祖庭','575–597'],caoxi:['曹溪六祖','661–713'],lunheng:['疾虚妄','27–1602']},intro:['前518—1602 · 沿着函谷关、罗浮山、天台山国清寺、黄梅与韶关曹溪南华寺，读道家哲思、佛学中国化与独立批判精神。','Five spiritual and critical landmarks across Hangu Pass, Mount Luofu, Mount Tiantai, Nanhua Temple and independent rationalism.']},
    wentan:{script:['js/wenyi.js','vWenyi','ATLAS_WENYI'],people:['zhuziqing','laoshe','shencongwen','maodun','bajin','qianzhongshu','zhangailing'],title:['近现代文坛与书城行迹图','Modern Chinese literary geography'],seal:['文坛','LIT'],peer:'yishu',tabs:{beiping:['北平胡同','1927–57'],shanghai:['上海书城','1931–47'],xiangxi:['湘西·成都','1896–34'],kunming:['昆明·重庆','1938–45'],xianggang:['香港·晚年','1941–98']},intro:['1896—1998 · 串联北平胡同、上海书城、湘西凤凰、重庆北碚与香港浅水湾，读老舍、沈从文、巴金、茅盾、朱自清、钱锺书与张爱玲的文学地图。','Five literary hubs tracing Lao She, Shen Congwen, Ba Jin, Mao Dun, Zhu Ziqing, Qian Zhongshu and Eileen Chang.']},
    yishu:{script:['js/wenyi.js','vWenyi','ATLAS_WENYI'],people:['qibaishi','xubeihong','zhangdaqian','meilanfang','nieer','xianxinghai'],title:['近现代丹青、梨园与音乐巨匠图','Modern painting, Peking Opera & music'],seal:['艺坛','ART'],peer:'wentan',tabs:{baishi:['白石变法','1864–57'],beihong:['徐悲鸿马','1927–53'],daqian:['大千敦煌','1941–83'],meipai:['梅派京剧','1913–61'],huanghe:['国歌·黄河','1935–39']},intro:['1864—1983 · 沿着湘潭、北京、敦煌莫高窟、上海、香港与延安窑洞，看齐白石、徐悲鸿、张大千、梅兰芳、聂耳与冼星海的艺术丰碑。','Five artistic peaks across Qi Baishi, Xu Beihong, Zhang Daqian, Mei Lanfang, Nie Er and Xian Xinghai.']},
    xiqu:{script:['js/xiqu.js','vXiqu','ATLAS_XIQU'],people:['guanhanqing','wangshifu','weiliangfu','tangxianzu','hongsheng','kongshangren','chengchanggeng','meilanfang'],title:['中华戏曲与名剧戏台图','Chinese opera & classic stages'],seal:['戏台','OPERA'],peer:'mingzhu',tabs:{dadu:['元大都西厢','1279–1330'],kunshan:['昆山水磨调','1522–66'],linchuan:['临川牡丹亭','1583–1616'],changan:['南洪北孔','1688–99'],jingju:['徽班京剧','1790–1880']},intro:['1279—1880 · 沿着元大都、昆山太仓、临川玉茗堂、南京秦淮与北京三庆班，读《西厢记》《牡丹亭》《长生殿》与京剧诞生的戏台地图。','Five epochs of Chinese theater from Yuan Zaju and Kunqu to The Peony Pavilion, Palace of Eternal Life and Peking Opera.']},
    mingzhu:{script:['js/xiqu.js','vXiqu','ATLAS_XIQU'],people:['shinaian','luoguanzhong','wuchengen','fengmenglong','jicheng','liyu_qing'],title:['古典名著与江南园林图','Classical novels & Jiangnan gardens'],seal:['名著','BOOK'],peer:'xiqu',tabs:{shuihu:['水浒·三国','1350–1400'],xiyou:['淮安西游','1550–82'],sanyan:['姑苏三言','1620–46'],yuanye:['吴江园冶','1631–42'],jieziyuan:['芥子园闲情','1662–80']},intro:['1350—1680 · 串联兴化、太原、淮安、苏州、吴江与南京芥子园，看《水浒》《三国》《西游》、“三言”与《园冶》《闲情偶寄》的江南风雅。','Five literary and architectural landscapes linking Water Margin, Three Kingdoms, Journey to the West, Sanyan, Yuanye and Mustard Seed Garden.']},
    yuelv:{script:['js/yuelv.js','vYuelv','ATLAS_YUELV'],people:['caiyan','ruanji','jikang','ouyangxiu','shenkuo','xiaoyoumei','abing','nieer','xianxinghai'],title:['中华乐律与琴韵丝竹图','Chinese music, guqin & modern conservatories'],seal:['乐律','MUS'],peer:'diancang',tabs:{qiyun:['汉魏古琴','178–263'],shenglv:['宋代乐律','1046–95'],xueyuan:['国立音专','1920–40'],erquan:['无锡二泉','1950'],guoge:['山河强音','1935–39']},intro:['178—1950 · 沿着吴地焦尾、山阳洛阳、镇江梦溪园、上海国立音乐院、无锡惠山二泉与延安窑洞，读两千年中华乐律与丝竹薪火。','Five chapters of Chinese music from Han–Wei guqin and Song acoustics to the Shanghai Conservatory, Abing’s Erquan Spring and wartime anthems.']},
    diancang:{script:['js/yuelv.js','vYuelv','ATLAS_YUELV'],people:['liuxiang','xushen','fanqin','jiyun','ruanyuan','wangyirong','luozhenyu','wangguowei','dongzuobin','zhangyuanji','zhengzhenduo'],title:['金石甲骨与藏书典籍图','Epigraphy, oracle bones & classical libraries'],seal:['典籍','LIB'],peer:'yuelv',tabs:{tianlu:['天禄·说文','26 BCE–121'],tianyige:['天一·乾嘉','1561–1820'],jiagu:['甲骨惊世','1899–1927'],yinxu:['安阳殷墟','1928–45'],hanfen:['孤岛护籍','1902–58']},intro:['前26—1958 · 串联长安天禄阁、洛阳召陵、宁波天一阁、杭州学海堂、安阳殷墟与上海涵芬楼，读中华目录、金石甲骨与古籍护脉史。','Five landmarks of Chinese bibliography, Tianyi Pavilion, oracle-bone archaeology at Yinxu and wartime rare-book rescue in Shanghai.']},
    chunqiu:{script:['js/xianqin.js','vXianqin','ATLAS_XIANQIN'],people:['qihuangong','guanzhong','jinwengong','chuzhuangwang','zhengzichan','zuoqiuming','kongzi','goujian','fuchai','fanli'],title:['春秋五霸与吴越风云图','Spring & Autumn hegemons & Wu–Yue'],seal:['春秋','CQ'],peer:'zhanguo',tabs:{qihuan:['齐桓葵丘','685–643 BCE'],jinwen:['晋文城濮','636–628 BCE'],chuzhuang:['楚庄问鼎','613–591 BCE'],zichan:['子产·左传','543–451 BCE'],wuyue:['吴越争霸','494–473 BCE']},intro:['前685—前451 · 沿着临淄、葵丘、城濮、郢都、新郑、曲阜与姑苏会稽，读齐桓、晋文、楚庄、子产、左丘明与吴越风云。','Five epochs of the Spring and Autumn era from Qi, Jin and Chu hegemony to Zichan’s bronze code and Wu–Yue.']},
    zhanguo:{script:['js/xianqin.js','vXianqin','ATLAS_XIANQIN'],people:['zhaowulingwang','lianpo','libing','xinlingjun','jingke','qinshihuang'],title:['战国水利、变法与燕赵悲歌图','Warring States reforms, Dujiangyan & Jing Ke'],seal:['战国','WS'],peer:'chunqiu',tabs:{hufu:['胡服骑射','307–295 BCE'],dujiangyan:['李冰都江堰','256–251 BCE'],qiefu:['窃符救赵','257–247 BCE'],yishui:['易水悲歌','227 BCE'],yitong:['山河归秦','256–221 BCE']},intro:['前307—前221 · 串联邯郸、九原、四川都江堰、大梁、易水与咸阳，看胡服骑射、天府之源、窃符救赵与易水刺秦。','Five Warring States milestones from Zhao’s cavalry and Dujiangyan irrigation to Lord Xinling and Jing Ke.']},
    hanfu:{script:['js/lianghan.js','vLianghan','ATLAS_LIANGHAN'],people:['fusheng','jiayi','zhuowenjun','dongfangshuo','konganguo','yangxiong','yanguang','bangu','marong','zhengxuan','caiyong','xunyu'],title:['两汉辞赋与经学传承图','Han fu poetry & classical learning'],seal:['两汉','HAN'],peer:'jianan',tabs:{fushang:['伏生·贾谊','178–176 BCE'],linqiong:['临邛·鲁壁','140–130 BCE'],taixuan:['太玄·富春','11 BCE–29'],jiangzhang:['扶风绛帐','135–158'],xiping:['熹平石经','175']},intro:['前178—175 · 串联济南、长安、长沙、临邛、曲阜、富春江、扶风与洛阳太学，读两汉辞赋与今古文经学薪火。','Five chapters tracing Han fu poetry, dialect studies and classical scholarship across Chang’an, Qufu, Fufeng and Luoyang.']},
    jianan:{script:['js/lianghan.js','vLianghan','ATLAS_LIANGHAN'],people:['kongrong','zhengxuan','caiyong','caocao','xunyu','huatuo','zhangzhongjing','caopi','caozhi','caiyan','zhugeliang'],title:['东汉医圣与建安风骨图','Late Han medicine & Jian’an spirit'],seal:['建安','JA'],peer:'hanfu',tabs:{beihai:['北海清流','190'],xudu:['许都聚贤','196'],mafeisan:['麻沸·伤寒','200'],yexia:['邺下风流','208'],hujia:['蔡琰归汉','208']},intro:['190—208 · 沿着北海、洛阳、许昌、亳州谯县、彭城与邺城，读华佗、张仲景与孔融、三曹的汉末风骨。','Five snapshots of late Han medicine and Jian’an literature across Beihai, Xuchang, Qiao and Ye.']},
    wenxin:{script:['js/liuchaosui.js','vLiuchaosui','ATLAS_LIUCHAOSUI'],people:['zhanghua','luji','luyun','panyue','xiean','wangxizhi','gukaizhi','zhangsengyou','shenyue','xielingyun','ludeming','kongyingda','yushinan','lishimin'],title:['两晋南朝文论与丹青图','Jin–Southern Dynasties letters & art'],seal:['六朝','ART'],peer:'feishui',tabs:{taikang:['太康文坛','290'],erlu:['二陆华亭','300'],dongshan:['东山兰亭','360'],dianjing:['画龙点睛','520'],lingyan:['五绝入唐','630']},intro:['290—630 · 串联洛阳、华亭、会稽东山、建康安乐寺与长安，读《博物志》《文赋》《画龙点睛》与虞世南的六朝文脉。','Five chapters tracing Western Jin theory, Dongshan gatherings, Liang painting and Yu Shinan’s transition to Tang.']},
    feishui:{script:['js/liuchaosui.js','vLiuchaosui','ATLAS_LIUCHAOSUI'],people:['liukun','zuti','xiean','xiexuan','liuyu','hanqinhu','qinqiong','yuchigong','liji','yushinan','lishimin'],title:['闻鸡起舞、淝水与隋灭陈图','Feishui, Northern Expeditions & Sui unification'],seal:['淝水','WAR'],peer:'wenxin',tabs:{wenji:['闻鸡·击楫','313'],feishui:['淝水大捷','383'],beifa:['刘裕北伐','417'],dujiang:['平陈一统','589'],yitong:['汇入盛唐','589–638']},intro:['313—638 · 沿着晋阳、京口、谯城、淝水、建康与长安，读祖逖、刘琨、谢安谢玄、刘裕与韩擒虎的三百年分合之路。','Five turning points from Zu Ti’s oath and the Battle of Feishui to Liu Yu’s northern recovery and Sui reunification.']},
    chutang:{script:['js/tangshi.js','vTangshi','ATLAS_TANGSHI'],people:['wangbo','luzhaolin','luobinwang','chenziang','hezhizhang','menghaoran','wangchangling','yixing'],title:['初唐四杰与盛唐诗星图','Early & High Tang poets and Yixing'],seal:['盛唐','TANG'],peer:'wantang',tabs:{tengwang:['滕王阁序','675'],youzhou:['登幽州台','696'],dayan:['一行测影','724'],xiangyang:['襄阳鹿门','730'],longbiao:['镜湖·龙标','744–748']},intro:['675—748 · 串联南昌滕王阁、幽州台、洛阳测影台、襄阳鹿门山与润州芙蓉楼，读初盛唐诗风革新与天文实测。','Five milestones across Wang Bo, Chen Zi’ang, astronomer Yixing, Meng Haoran, He Zhizhang and Wang Changling.']},
    wantang:{script:['js/tangshi.js','vTangshi','ATLAS_TANGSHI'],people:['jianzhen','liuchangqing','dufu','lihe','hanyu','liugongquan','baijuyi','wentingyun','dumu'],title:['鉴真东渡与中晚唐诗书图','Jianzhen & Mid–Late Tang poetry and calligraphy'],seal:['晚唐','LATE'],peer:'chutang',tabs:{dongdu:['鉴真东渡','753'],wuyan:['五言长城','770'],shigui:['昌谷诗鬼','810'],liugu:['颜筋柳骨','841'],huajian:['花间词祖','858']},intro:['753—858 · 沿着扬州大明寺、苏州黄泗浦、长沙、洛阳与长安，读鉴真六次东渡、柳公权笔谏、李贺诗鬼与温庭筠花间词风。','Five chapters tracing Jianzhen’s voyages, Liu Changqing, Li He, Liu Gongquan and Wen Tingyun.']},
    badajia:{script:['js/songci.js','vSongci','ATLAS_SONGCI'],people:['hanyu','liuzongyuan','ouyangxiu','meiyaochen','suxun','sushi','suzhe','zenggong','wanganshi','lvzuqian','chenliang','yeshi'],title:['唐宋八大家与浙东学脉图','Eight Great Prose Masters & Zhedong thought'],seal:['八家','PROSE'],peer:'songhua',tabs:{hanliu:['韩柳双峰','805–819'],oumei:['嘉祐龙虎榜','1057'],sansu:['眉山三苏','1056–66'],nanfeng:['曾巩·王安石','1070–83'],zhedong:['浙东事功','1175–94']},intro:['805—1194 · 串联长安、永州、汴京、眉山、南丰、济南与金华永康温州，看唐宋八大家8/8全员聚首与南宋浙东实学。','Five epochs uniting all Eight Great Prose Masters from Han Yu and Su Xun to Zeng Gong and Zhedong thinkers.']},
    songhua:{script:['js/songci.js','vSongci','ATLAS_SONGCI'],people:['linbu','sushi','meiyaochen','diqing','caixiang','mifu','ligonglin','huangtingjian','qinguan','shaoyong','simaguang','lvzuqian'],title:['宋四家书画、西湖与苏门词星图','Song Four calligraphers, West Lake & Qin Guan'],seal:['宋韵','SONG'],peer:'badajia',tabs:{xihu:['孤山梅鹤','1005–28'],luoyangqiao:['狄青·洛阳桥','1053–59'],sishijia:['宋四家白描','1085–1106'],sumen:['秦观婉约','1085–1100'],luoyang:['安乐窝','1060–77']},intro:['1005—1107 · 沿着西湖孤山、昆仑关、泉州洛阳桥、镇江海岳庵、郴州与洛阳安乐窝，读林逋、蔡襄、米芾、李公麟、秦观与邵雍。','Five cultural landmarks across West Lake, Quanzhou’s Luoyang Bridge, Mi Fu’s Zhenjiang, Qin Guan and Shao Yong.']},
    wumen:{script:['js/shixue.js','vShixue','ATLAS_SHIXUE'],people:['shenzhou','wenzhengming','tangyin','guiyouguang','xuwei','yuanhongdao','dongqichang'],title:['明代吴门画派与性灵小品图','Ming Wumen arts & Xingling essays'],seal:['吴门','MING'],peer:'shixue',tabs:{shenwen:['吴门四家','1500'],xiangji:['项脊轩志','1524–65'],qingteng:['青藤泼墨','1560–93'],xingling:['公安性灵','1595–1606'],huachan:['南北宗论','1600–36']},intro:['1500—1636 · 串联苏州、昆山项脊轩、绍兴青藤书屋、湖北公安与松江华亭，读沈周、文徵明、徐渭、归有光、袁宏道与董其昌。','Five chapters tracing Ming Suzhou’s Wumen school, Xu Wei’s splashing ink, Gui Youguang, Yuan Hongdao and Dong Qichang.']},
    shixue:{script:['js/shixue.js','vShixue','ATLAS_SHIXUE'],people:['chenyuan','chenyinke','gujiegang','lvsimian','feixiaotong','qianmu','tanqixiang'],title:['近现代史学四大家与历史地图集图','Modern Chinese historiography & Historical Atlas'],seal:['史学','HIST'],peer:'wumen',tabs:{erchen:['北平二陈','1925–35'],shanghai:['吕思勉·江村','1923–45'],kunming:['国史大纲','1938–45'],lingnan:['康乐·新亚','1949–69'],dituji:['历史地图集','1955–87']},intro:['1923—1987 · 沿着北京、上海复旦、吴江江村、昆明西南联大、广州康乐园与香港新亚书院，致敬现代史学四大家、费孝通与谭其骧《中国历史地图集》。','Five modern intellectual hubs honoring Chen Yuan, Chen Yinke, Lü Simian, Qian Mu, Gu Jiegang, Fei Xiaotong and Tan Qixiang.']},
    shangzhou:{script:['js/shangzhou.js','vShangzhou','ATLAS_SHANGZHOU'],people:['yiyin','fuhao','jiangziya','zhougong','songxianggong','qinmugong','qihuangong'],title:['商周牧野与洛邑礼乐图','Shang–Zhou foundations & Five Hegemons'],seal:['商周','ZHOU'],peer:'kongmen',tabs:{mingtiao:['鸣条建商','c. 1600 BCE'],fuhao:['殷墟妇好','c. 1250 BCE'],muye:['牧野兴周','c. 1046 BCE'],luoyi:['营建洛邑','c. 1039 BCE'],wuba:['秦穆·泓水','638–624 BCE']},intro:['约前1600—前624 · 从鸣条建商、安阳殷墟妇好、牧野兴周、营建洛邑到秦穆公霸西戎与泓水之战，追溯三代礼乐源头。','Five foundational epochs from Yi Yin and Lady Fu Hao to Jiang Ziya, the Duke of Zhou and completing the Five Hegemons.']},
    kongmen:{script:['js/shangzhou.js','vShangzhou','ATLAS_SHANGZHOU'],people:['kongzi','yanhui','zengzi','zigong','xishi','fanli','boya','luban','mozi'],title:['孔门贤哲、百工与吴越知音图','Confucian disciples, Lu Ban & Boya'],seal:['孔门','SAGE'],peer:'shangzhou',tabs:{xingtan:['曲阜杏坛','500 BCE'],zigong:['子贡存鲁','484–479 BCE'],huansha:['苎萝浣纱','490–473 BCE'],qintai:['高山流水','Spring–Autumn'],gongshu:['墨守·鲁班','c. 445 BCE']},intro:['前500—前445 · 串联曲阜杏坛、齐鲁四国、诸暨苎萝、汉阳古琴台与楚都郢城，读颜回、曾子、子贡、西施、伯牙与鲁班墨子对决。','Five cultural landmarks across Qufu, Zhuji, Hanyang’s Guqintai and Ying, pairing Confucian disciples with Lu Ban and Boya.']},
    sigongzi:{script:['js/zhanguobaijia.js','vZhanguobaijia','ATLAS_ZHANGUOBAIJIA'],people:['yurang','likui','xinlingjun','yanzhaowang','tiandan','mengchangjun','pingyuanjun','chunshenjun','qinzhaoxiangwang','linxiangru','qinshihuang'],title:['战国四公子、变法与复齐风云图','Four Lords of Warring States, Li Kui & Tian Dan'],seal:['四公','LORD'],peer:'baijia',tabs:{jinyang:['分晋·法经','453–400 BCE'],yanzhao:['黄金台·火牛','284–279 BCE'],handan:['邯郸救赵','257 BCE'],huangpu:['春申黄浦','248–238 BCE'],qinzhao:['远交近攻','306–251 BCE']},intro:['前453—前238 · 串联晋阳、安邑、蓟城、即墨、邯郸、薛城、上海黄浦与咸阳，看战国四公子全员聚首与火牛复齐、秦昭王五十六年大局。','Five Warring States chapters uniting all Four Lords alongside Li Kui, Tian Dan’s fire-oxen and King Zhaoxiang of Qin.']},
    baijia:{script:['js/zhanguobaijia.js','vZhanguobaijia','ATLAS_ZHANGUOBAIJIA'],people:['zhouwenwang','zhouwuwang','zhougong','guiguzi','zhangyi','suqin','huishi','zhuangzi','gongsunlong','pingyuanjun','hanfei'],title:['文武兴周与纵横名家辩论图','Zhou founders, Guiguzi & School of Names'],seal:['百家','LOGIC'],peer:'sigongzi',tabs:{youli:['羑里演易','c. 1060 BCE'],muye2:['牧野克商','c. 1046 BCE'],guigu:['鬼谷纵横','4th c. BCE'],haoliang:['濠梁观鱼','c. 330 BCE'],baima:['白马非马','c. 280 BCE']},intro:['约前1060—前260 · 沿着岐山、羑里、镐京、牧野、阳城鬼谷、濠梁与邯郸，读周文王、周武王、鬼谷子、惠施与公孙龙（600人里程碑）。','Five intellectual milestones from King Wen’s Book of Changes and King Wu at Muye to Guiguzi, Hui Shi and Gongsun Long.']},
    hanfeng:{script:['js/hanjin.js','vHanjin','ATLAS_HANJIN'],people:['caoshen','lujia','zhouyafu','jian','sanghongyang','huoguang','suwu','gengyan','genggong'],title:['两汉治道与西域孤忠图','Han governance, Salt-Iron & Frontier Loyalty'],seal:['汉风','HAN'],peer:'weijin',tabs:{hanchu:['南越·萧曹','196–190 BCE'],xiliu:['细柳·七国','158–154 BCE'],yantie:['汲黯·盐铁','135–81 BCE'],qilin:['麒麟中兴','87–68 BCE'],yumen:['疏勒·玉门','29–76 CE']},intro:['前196—76 · 从番禺南越、长安细柳营、河南官仓到天山北麓疏勒城与玉门关，读曹参、陆贾、周亚夫、汲黯、桑弘羊、霍光与耿弇耿恭。','Five Han chapters spanning Panyu, Xiliu Camp, Chang’an’s Salt-Iron Debates, Qilin Pavilion and Geng Gong’s thirteen survivors at Yumen Pass.']},
    weijin:{script:['js/hanjin.js','vHanjin','ATLAS_HANJIN'],people:['luzhi','liuhui','wangbi','guopu','lujia'],title:['东汉经学、曹魏算学与魏晋玄风图','Han classics, Liu Hui’s math & Wei–Jin Xuanxue'],seal:['玄风','JIN'],peer:'hanfeng',tabs:{zhuojun:['涿郡·广宗','175–192 CE'],geyuan:['九章割圆','263 CE'],zhengshi:['正始玄风','244–249 CE'],youxian:['山海·游仙','307–324 CE'],fenggu:['汉晋风骨','Across Eras']},intro:['175—324 · 串联涿郡、广宗、淄川、洛阳与东晋建康，看大儒卢植抗董卓、刘徽割圆术求徽率、王弼二十四岁开玄学与郭璞注《山海经》。','Five intellectual landmarks tracing Lu Zhi, mathematician Liu Hui, Xuanxue prodigy Wang Bi and Eastern Jin commentator-poet Guo Pu.']},
    weishu:{script:['js/sanguojiang.js','vSanguojiang','ATLAS_SANGUOJIANG'],people:['xunyou','jiaxu','xunyu','machao','pangtong','fazheng','huangzhong','xuhuang','lvmeng','liubei','zhugeliang'],title:['曹魏谋主与蜀汉定军山图','Wei strategists, Sichuan & Mt. Dingjun'],seal:['魏蜀','SHU'],peer:'jiangdong',tabs:{guandu:['官渡奇谋','200 CE'],tongguan:['潼关离间','211 CE'],yizhou:['凤雏入蜀','211–214 CE'],dingjun:['定军斩渊','219 CE'],fancheng:['徐晃解樊','219 CE']},intro:['200—219 · 串联官渡、许昌、潼关、广汉雒城、汉中定军山与襄阳樊城，读荀攸、贾诩、庞统、法正、马超、黄忠与徐晃。','Five pivotal Wei–Shu campaigns from Guandu and Tongguan to Pang Tong’s Sichuan march, Mt. Dingjun and Fancheng.']},
    jiangdong:{script:['js/sanguojiang.js','vSanguojiang','ATLAS_SANGUOJIANG'],people:['taishici','huanggai','zhouyu','ganning','zhangliao','lvmeng'],title:['赤壁火攻、合肥逍遥津与白衣渡江图','Red Cliffs, Xiaoyao Ford & White-Robe Crossing'],seal:['江东','WU'],peer:'weishu',tabs:{shenting:['神亭酣战','193–206 CE'],chibi:['赤壁火船','208 CE'],ruxu:['百骑劫营','213 CE'],xiaoyao:['逍遥止啼','207–215 CE'],baiyi:['白衣渡江','219 CE']},intro:['193—219 · 沿着北海、神亭岭、赤壁、濡须口、合肥逍遥津与荆州江陵，看太史慈、黄盖、甘宁、张辽与吕蒙的经典战局。','Five dramatic Yangtze–Huai campaigns uniting Taishi Ci, Huang Gai’s fire-ships, Gan Ning’s raid, Zhang Liao at Xiaoyao Ford and Lü Meng.']},
    mingwen:{script:['js/wenren.js','vWenren','ATLAS_WENREN'],people:['yangjiong','yuxuanji','yangshen','wangshizhen','lingmengchu','zhangdai'],title:['初唐四杰、滇南状元与晚明小品图','Early Tang Four, Yang Shen & Late-Ming Essays'],seal:['文苑','MING'],peer:'qingwen',tabs:{sijie:['四杰·玄机','675–868 CE'],shengan:['滇南升庵','1524–1559'],yanzhou:['太仓弇州','1555–1590'],erpai:['吴兴二拍','1627–1644'],taoan:['西湖看雪','1632–1665']},intro:['675—1665 · 从长安咸宜观、云南保山、太仓弇山园到吴兴书坊与西湖湖心亭，读杨炯、鱼玄机、杨慎、王世贞、凌濛初与张岱。','Five literary landmarks uniting Yang Jiong, Yu Xuanji, Yang Shen, Wang Shizhen, Ling Mengchu and Zhang Dai.']},
    qingwen:{script:['js/wenren.js','vWenren','ATLAS_WENREN'],people:['wuweiye','wangyuyang','zhuyizun','jinnong','yaonai','liue'],title:['清代诗坛神韵、浙西桐城与扬州八怪图','Qing Poetics, Yangzhou Eight, Tongcheng & Lao Can'],seal:['清韵','QING'],peer:'mingwen',tabs:{meicun:['梅村圆圆','1651–1671'],yuyang:['南朱北王','1662–1709'],dongxin:['扬州冬心','1748–1763'],tongcheng:['泰山桐城','1774–1815'],laocan:['明湖老残','1903–1909']},intro:['1651—1909 · 串联太仓梅村、扬州红桥、嘉兴曝书亭、泰山日观峰、南京钟山书院与济南大明湖，读吴伟业、王士祯、朱彝尊、金农、姚鼐与刘鹗。','Five Qing cultural hubs tracing Wu Weiye, Wang Shizhen, Zhu Yizun, Jin Nong, Yao Nai and Liu E.']},
    tangsongjiang:{script:['js/mingjiang.js','vMingjiang','ATLAS_MINGJIANG'],people:['xuerengui','liguangbi','yangye','muying','tanghe','qijiguang','xiongtingbi','luxiangsheng','yuanchonghuan','censhen'],title:['天山三箭、雁门杨业与大明海疆西南图','Tianshan, Yanmen Pass & Ming Frontier Defenses'],seal:['边塞','FORT'],peer:'qingjiang',tabs:{tianshan:['天山·太原','662–759 CE'],yanmen:['雁门杨业','980–986'],mingbian:['镇滇·海防','1381–1387'],liaodong2:['辽阳·巨鹿','1619–1639'],biansai:['千年防线','Across Eras']},intro:['662—1639 · 从天山、太原、雁门关、昆明、浙东五十九城到辽阳与巨鹿，读薛仁贵、李光弼、杨业、沐英、汤和、熊廷弼与卢象升。','Five frontier chapters tracing Xue Rengui, Li Guangbi, Yang Ye, Mu Ying, Tang He, Xiong Tingbi and Lu Xiangsheng.']},
    qingjiang:{script:['js/mingjiang.js','vMingjiang','ATLAS_MINGJIANG'],people:['yuezhongqi','zhaohui','agui','liuyongfu','fengzicai','huangzunxian'],title:['紫光阁平疆、黑旗抗法与诗界革命图','Ziguangge Campaigns, Black Flags & Poetic Revolution'],seal:['元勋','HERO'],peer:'tangsongjiang',tabs:{qinghai:['岳公定青藏','1720–1749'],heishui:['兆惠黑水营','1758–1759'],ziguang:['阿桂伊犁','1760–1776'],heiqi:['黑旗守台南','1883–1895'],shijie:['诗界革命','1877–1905']},intro:['1720—1905 · 串联拉萨、西宁、莎车黑水营、伊犁、金川、钦州、台南与梅州人境庐，读岳钟琪、兆惠、阿桂、刘永福与黄遵宪（第50幅里程碑）。','Five late-imperial chapters spanning Tibet, Xinjiang, Sichuan, Taiwan and Guangdong—crowning our 50-map milestone.']},
    kangzhan1:{script:['js/kangzhan.js','vKangzhan','ATLAS_KANGZHAN'],people:['yangjingyu','caitingkai','caie','weilihuang','xiejinyuan','gaozhihang','lizongren','xueyue','baichongxi','zhangzizhong','sunliren'],title:['十四年抗战全时期正面战线图（1931—1945）','Full-Period Anti-Japanese War Fronts (1931–1945)'],seal:['抗战','WWII'],peer:'kangzhan2',tabs:{jubu:['白山·淞沪','1931–1936'],quanmian:['忻口·四行','1937'],fangyu:['台儿庄·武汉','1938'],xiangchi:['昆仑·长沙','1939–1942'],shengli:['滇西·受降','1944–1945']},intro:['1931—1945 · 从长白山密营、一·二八淞沪、忻口、四行仓库、笕桥空战、台儿庄、万家岭、昆仑关、三次长沙到怒江松山反攻与南京受降，全景呈现十四年抗战主战线。','Five chronological stages spanning China’s entire 14-year resistance—from Manchuria and Shanghai to Taierzhuang, Changsha, West Yunnan and the 1945 victory.']},
    kangzhan2:{script:['js/kangzhan.js','vKangzhan','ATLAS_KANGZHAN'],people:['caie','pengdehuai','zuoquan','maozedong','yeting','daianlan','sunliren','weilihuang','yangjingyu','xueyue'],title:['敌后抗日根据地、远征军与护国烽火图','Behind-Enemy Fronts, Expeditionary Force & National Protection'],seal:['铁血','ARMY'],peer:'kangzhan1',tabs:{huguo:['护国战争','1915–1916'],baituan:['百团·太行','1937–1942'],xinsijun:['铁军新四军','1937–1941'],yuanzheng:['滇缅远征军','1942–1945'],quanjing:['山河全景','1931–1945']},intro:['1915—1945 · 串联云南护国、华北百团大战、太行十字岭、皖南新四军、缅甸同古仁安羌与滇西松山，纵览敌后战场、中国远征军与全民族抗战全景。','Five heroic fronts tracing Cai E’s National Protection War, Peng Dehuai’s Hundred Regiments, Ye Ting’s New Fourth Army and the Burma–Yunnan Expeditionary Force.']}
  };
  function chronicleLink(a,key,at=0,stop=0,focusPerson=null,focusYear=null){
    return button(t(a,...chronicleMeta[key].title)+' ›','cj-tour cj-chronicle-open',()=>chronicle(a,key,at,stop,focusPerson,focusYear));
  }
  function chronicleFor(a,container,person,year){
    for(const key of Object.keys(chronicleMeta)){
      if(!chronicleMeta[key].people.includes(person))continue;
      container.append(chronicleLink(a,key,-1,-1,person,year));
    }
  }
  function sourceExercise({prompts,sources},frame,tr){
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
  function tradeInset(a,{ports,sources,portTitle,portNote},tr){
    const box=el('details','med-inset');
    box.append(el('summary','',portTitle?tr(...portTitle):tr('打开海路对照图 · 椒园、转运港与宋代船货','Open sea map · Gardens, markets and cargo')),
      el('small','',portNote?tr(...portNote):tr('选一处查看史料。三处所据时代和货物不同，不连作同一航程。','Select a site. These sources concern different periods and goods, not a single voyage.')));
    const chart=el('div','cj-early-chart'),canvas=el('canvas',''),nav=el('div','chron-list'),note=el('div','');
    note.setAttribute('aria-live','polite');
    canvas.width=780;canvas.height=318;
    const ctx=canvas.getContext('2d');
    ctx.translate(-60,-540);
    box.append(chart,nav,note);
    function showPort(i){
      const pos=drawSites(ctx,ports,i,true,false,tr);
      const [z,e,url]=sources[ports[i].ref];
      note.replaceChildren(el('p','',tr(...ports[i].note)),cite(a,url,tr(z,e)));
      if(!chart.childElementCount){
        chart.append(canvas);
        pos.forEach(([x,y],j)=>{
          const title=(j+1)+' · '+tr(...ports[j].name);
          const pin=button(String(j+1),'cj-early-pin',()=>showPort(j));
          pin.setAttribute('aria-label',title);
          pin.style.left=(x-60)/7.8+'%';pin.style.top=(y-540)/3.18+'%';
          chart.append(pin);nav.append(button(title,'cj-link',()=>showPort(j)));
        });
      }
      [...nav.children].forEach((b,j)=>{
        b.setAttribute('aria-pressed',String(i===j));
        chart.children[j+1].setAttribute('aria-pressed',String(i===j));
      });
    }
    box.ontoggle=async()=>{
      if(!box.open||chart.childElementCount)return;
      try{
        await ensureScript('js/coast.js','vCoast','ATLAS_COAST');
        showPort(0);
      }catch{
        note.textContent=tr('海岸线加载失败，收起后重试。','Cannot load coastlines. Close and reopen to retry.');
      }
    };
    return box;
  }
  async function chronicle(a,key,index=0,selected=0,focusPerson=null,focusYear=null){
    a.stopAutoplay();
    const meta=chronicleMeta[key];
    const srcData=await ensureScript(...meta.script);
    const tr=(z,e)=>t(a,z,e),calendar=!!meta.calendar,frames=srcData[key];
    if(focusPerson){
      const hits=frames.flatMap(([date,,,rows],i)=>rows.map(([,who],j)=>({date,i,j,who}))).filter(x=>x.who===focusPerson);
      const hit=hits.find(x=>(frames[x.i][3][x.j][5]??x.date)===focusYear)||hits[0];
      if(hit){index=hit.i;selected=hit.j;}
    }
    if(index<0||index>=frames.length)index=0;
    if(selected<0)selected=0;
    const title=tr(...meta.title);
    const modal=el('dialog','cj-reader cj-book cj-chronicle');
    modal.setAttribute('aria-label',title);
    const head=el('div','cj-head'),close=button('×','cj-close',()=>modal.close());
    close.setAttribute('aria-label',tr('关闭','Close'));
    head.append(el('h2','',title),close);
    const page=el('div','cj-page'),tabs=el('div','chron-tabs'),caption=el('strong','chron-caption');
    tabs.classList.toggle('months',calendar);
    tabs.classList.toggle('phases',!!meta.tabs);
    const stage=el('div','chron-stage'),map=el('div','chron-map'),canvas=el('canvas',''),side=el('div','chron-side');
    const detail=el('section','chron-detail'),list=el('div','chron-list'),foot=el('div','chron-foot');
    detail.setAttribute('aria-live','polite');
    const prior=button(tr('‹ 上一处','‹ Previous'),'cj-link',()=>move(-1));
    const next=button(tr('下一处 ›','Next ›'),'cj-link',()=>move(1));
    const share=el('a','cj-cite',tr('本点链接 ↗','Permalink ↗'));
    const months='正 二 三 四 五 六 七 八 九 十 十一 十二'.split(' ');
    const period=d=>calendar?tr(months[d-1]+'月','M'+d):meta.tabs?.[String(d)]?tr(...meta.tabs[String(d)]):String(d);
    canvas.width=960;canvas.height=540;
    const ctx=canvas.getContext('2d');
    function draw(rows){
      const sites=rows.map(([k])=>srcData.places[k]);
      const xs=sites.map(s=>s[2]),ys=sites.map(s=>s[3]);
      const x0=(Math.min(...xs)+Math.max(...xs))/2,y0=(Math.min(...ys)+Math.max(...ys))/2;
      const factor=Math.cos(y0*Math.PI/180);
      const scale=Math.min(srcData.pacific?38:410,680/Math.max(.1,(Math.max(...xs)-Math.min(...xs))*factor),322/Math.max(.1,Math.max(...ys)-Math.min(...ys)));
      const xy=(x,y)=>[480+(x-x0)*scale*factor,270+(y0-y)*scale];
      ctx.fillStyle='#dfedf5';ctx.fillRect(0,0,960,540);
      ctx.fillStyle='#fff9ee';ctx.strokeStyle='#94aeb7';ctx.lineWidth=1.7;
      for(const p of window.PROVINCE_OUTLINES){
        for(const polygon of p.rings){
          ctx.beginPath();
          for(const ring of polygon){
            ring.forEach(([x,y],j)=>j?ctx.lineTo(...xy(x,y)):ctx.moveTo(...xy(x,y)));
            ctx.closePath();
          }
          ctx.fill('evenodd');ctx.stroke();
        }
      }
      ctx.fillStyle='#446580';ctx.font='bold 32px serif';
      ctx.fillText(tr('北 ↑','N ↑'),22,44);
      // A leader ends at the geographic anchor. Separate close city sites at phone scale.
      const points=[];
      return sites.map(([,,x,y],idx)=>{
        const [px,py]=xy(x,y);
        let dx=0,dy=0;
        const crowded=sites.some(([,,u,v],other)=>other!==idx&&Math.hypot(x-u,(y-v)/factor)*factor*scale<85);
        const start=crowded?108:0;
        for(let r=start;r<=360;r+=36){
          for(let j=0;j<16;j++){
            const angle=j*Math.PI/8+(crowded?(idx%2?0:Math.PI):0);
            dx=Math.cos(angle)*r;dy=Math.sin(angle)*r;
            if(px+dx<68||px+dx>892||py+dy<68||py+dy>472)continue;
            if(points.some(([x1,y1])=>Math.hypot(px+dx-x1,py+dy-y1)<132))continue;
            points.push([px+dx,py+dy]);
            ctx.strokeStyle='#305470';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+dx,py+dy);ctx.stroke();
            ctx.beginPath();ctx.arc(px,py,6,0,Math.PI*2);ctx.fill();
            return points.at(-1);
          }
        }
        return [px,py];
      });
    }
    function move(delta){
      let j=selected+delta,i=index;
      if(j<0){i--;j=frames[i]?.[3].length-1;}
      else if(j>=frames[i][3].length){i++;j=0;}
      if(i>=0&&i<frames.length)show(i,j);
    }
    function show(i,j=0){
      const [date,zh,en,rows]=frames[i];
      index=i;
      caption.textContent=period(date)+' · '+tr(zh,en);
      [...tabs.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
      map.replaceChildren(canvas);list.replaceChildren();
      const coords=draw(rows),pins=[];
      function pick(k){
        selected=k;
        const [siteId,who,ref,z,e]=rows[k],p=byKey.get(who),src=srcData.sources[ref];
        pins.forEach((pin,m)=>{
          pin.replaceChildren(m===k?face(a,p):String(m+1));
          pin.setAttribute('aria-pressed',m===k);
          list.children[m].setAttribute('aria-pressed',m===k);
        });
        const person=button(name(a,p)+' · '+tr('读小传','Life')+' ›','cj-link',()=>biography(a,p));
        detail.replaceChildren(el('strong','',(k+1)+' · '+tr(...srcData.places[siteId])),el('p','',tr(z,e)),person,cite(a,src[2],tr(...src)));
        if(srcData.prompts){
          const entry=forPerson(p).find(r=>r.year===rows[k][5]&&r.siteHint===siteId);
          if(entry)detail.append(button(tr('延伸阅读 · ','Read · ')+tr(entry.title,entry.en)+' ›','cj-link',()=>read(a,p,entry)));
        }
        if(who==='jinchengprincess'&&rows[k][5]===710){
          detail.append(button(tr('李峤 · 读全诗与赏析 ›','Full poem and commentary ›'),'cj-link',()=>read(a,p,chapters.get('jinchengprincess-710'))));
        }
        prior.disabled=i===0&&k===0;next.disabled=i===frames.length-1&&k===rows.length-1;
        share.href='?'+key+'='+date+'&stop='+(k+1)+(['en','zh-tw'].includes(a.locale)?'&lang='+a.locale:'');
      }
      rows.forEach(([siteId,who],k)=>{
        const label=(k+1)+' · '+tr(...srcData.places[siteId]);
        const pin=button('','chron-pin',()=>pick(k));
        pin.setAttribute('aria-label',label+' · '+name(a,byKey.get(who)));
        pin.style.left=coords[k][0]/9.6+'%';pin.style.top=coords[k][1]/5.4+'%';
        pins.push(pin);map.append(pin);
        list.append(button(label,'cj-link',()=>pick(k)));
      });
      if(srcData.prompts){
        page.querySelector('.med-check')?.remove();
        stage.after(sourceExercise(srcData,date,tr));
        page.querySelector('.med-inset')?.remove();
        if(date==='loom'&&srcData.pacific)stage.after(tradeInset(a,srcData.pacific,tr));
        if((date==='pepper'||date==='cargo')&&srcData.ports)stage.after(tradeInset(a,srcData,tr));
      }
      pick(rows[j]?j:0);
    }
    function parseFrameYear(meta,date,zh){
      if(meta.calendar)return Number(date)===12?1645:1644;
      if(meta.years)return Number(date);
      const mZh=String(zh||'').match(/(前)?(\d{2,4})/);
      if(mZh)return Number(mZh[2])*(mZh[1]?-1:1);
      const tabEn=meta.tabs?.[String(date)]?.[1]||'';
      const mEn=tabEn.match(/(\d{2,4})/);
      if(mEn)return Number(mEn[1])*(/BCE/i.test(tabEn)?-1:1);
      return 1000;
    }
    function projectToMainMap(phaseOnly){
      const chosenFrames=phaseOnly?[frames[index]]:frames;
      const stops=[];
      let focusIdx=0;
      chosenFrames.forEach(([d,zhF,enF,rows],fi)=>{
        const frameYear=parseFrameYear(meta,d,zhF);
        const realPhaseIdx=phaseOnly?index:fi;
        const pTagZh=period(d);
        const pTagEn=meta.calendar?'M'+d:meta.tabs?.[String(d)]?.[1]||String(d);
        rows.forEach(([siteId,who,ref,z,e,pointYear,pointPeriod],rj)=>{
          const rawYear=Number.isInteger(pointYear)?pointYear:frameYear;
          const mapYear=Math.max(a.minYear,Math.min(a.maxYear,rawYear));
          if(realPhaseIdx===index&&rj===selected)focusIdx=stops.length;
          const [placeZh,placeEn,lon,lat]=srcData.places[siteId];
          const whoObj=byKey.get(who);
          const src=srcData.sources[ref];
          const realYearLabel=rawYear<a.minYear?['前'+Math.abs(rawYear)+'年',Math.abs(rawYear)+' BCE']:null;
          stops.push({
            year:mapYear,
            period:pointPeriod||realYearLabel,
            ancientZh:placeZh,
            ancientEn:placeEn,
            coord:[lon,lat],
            titleZh:'【'+pTagZh+'】'+(whoObj?whoObj.zh:''),
            titleEn:'['+pTagEn+'] '+(whoObj?whoObj.en:''),
            descZh:z,
            descEn:e,
            specialWho:who,
            specialSource:src
          });
        });
      });
      if(!stops.length)return;
      const ys=stops.map(s=>s.year);
      const curFrame=frames[index];
      const catInfo=specialMapsCatalog.find(item=>item.id===key);
      const specialRouteColor=catInfo?.cat==='war'?'#c82820':catInfo?.cat==='sea'?'#0e6f7a':catInfo?.cat==='sci'?'#1f5fa8':'#b35414';
      const profile={
        key:'special_'+key+(phaseOnly?'_p'+index:''),
        isSpecialMap:true,
        specialRouteColor,
        curatedStops:true,
        zh:meta.title[0],
        en:meta.title[1],
        courtesyZh:phaseOnly?period(curFrame[0])+' · '+curFrame[1]:'全专题 '+frames.length+' 幕 · 共 '+stops.length+' 处现场',
        courtesyEn:phaseOnly?curFrame[2]:'All '+frames.length+' phases · '+stops.length+' sites',
        descZh:meta.intro[0],
        descEn:meta.intro[1],
        span:[Math.min(...ys),Math.max(...ys)],
        stops,
        specialMeta:{kind:'chronicle',key,phaseIdx:index,stopIdx:selected,phaseOnly,totalPhases:frames.length,reopen:()=>chronicle(a,key,index,selected),toggle:()=>projectToMainMap(!phaseOnly)}
      };
      modal.close();
      dismiss();
      if(a.mobileChronicleOpen)a.toggleMobileChronicle(false);
      a.openPersonChronicle([profile],focusIdx);
      a.selectPersonEvent(focusIdx,true);
    }
    const projectBar=el('div','chron-project-bar');
    projectBar.append(
      button(tr('投射本幕到主地图 →','Project phase to main map →'),'cj-link cj-project-primary',()=>projectToMainMap(true)),
      button(tr('全专题投射主地图（'+frames.reduce((n,f)=>n+f[3].length,0)+' 处）→','Project all ('+frames.reduce((n,f)=>n+f[3].length,0)+' sites) →'),'cj-link cj-project-all',()=>projectToMainMap(false))
    );
    frames.forEach(([d],i)=>tabs.append(button(period(d),'cj-link',()=>show(i))));
    head.prepend(el('span','chron-seal',tr(...meta.seal)));
    foot.append(prior,share,next);side.append(detail,foot);
    const left=el('div','chron-left');left.append(map,list);stage.append(left,side);
    const intro=tr(...meta.intro);
    const allHubBtn=button(tr('‹ 专题舆图总览馆（全部 '+specialMapsCatalog.length+' 幅）','‹ Special Maps Hub (All '+specialMapsCatalog.length+')'),'cj-link',()=>{modal.close();showMapsHub(a);});
    page.append(el('small','cj-volume-note',intro),tabs,caption,projectBar,stage,
      el('small','cj-volume-note',tr('编号为阅读顺序，引线指向地点，头像指关联人物。古地按今地概示，底图为现代中国省界，不表示当时疆域。','Numbers show reading order, portraits related people. Approximate sites on modern provincial outlines.')),
      chronicleLink(a,meta.peer),allHubBtn);
    if(key==='buildcraft'||key==='silkware')page.append(textButton(a,'陶者'),textButton(a,'蚕妇'));
    if(key==='herbways')page.append(textButton(a,'寻隐者不遇'),voyageLink(a,7));
    if(srcData.lab){
      page.insertBefore(srcData.lab(key,tr),projectBar);
      page.append(textButton(a,key==='skywatch'?'旅夜书怀':'六月二十日夜渡海'));
    }
    modal.append(head,page);modal.onclose=()=>modal.remove();
    modal.onkeydown=e=>{
      e.stopPropagation();
      if(e.target.matches('input'))return;
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}
    };
    show(index,selected);document.body.append(modal);modal.showModal();
  }

  const defenders=['qijiguang','huzongxian','yudayou','tanlun'];
  const defenceYears=[1556,1561,1562,1563];
  function defenceLink(a,year=1561){
    const index=defenceYears.findLastIndex(y=>y<=year);
    return button(t(a,'戚继光与东南海防 · 打开地图 ›','Qi Jiguang · coastal defence ›'),'cj-tour cj-sea-open',()=>voyageMap(a,Math.max(index,0)+1,true));
  }
  const fleetKeys=['zhenghe','wangjinghong','mahuan','feixin','gongzhen'];
  function voyageLink(a,n=1){
    return button(t(a,'郑和七下西洋 · 打开航海图 ›','Zheng He · seven voyages ›'),'cj-tour cj-sea-open',()=>voyageMap(a,n));
  }
  async function voyageMap(a,number,defence=false){
    a.stopAutoplay();
    if(!defence)await ensureScript('js/coast.js','vCoast','ATLAS_COAST');
    await ensureScript('js/voyages.js','vVoyages','ATLAS_VOYAGES');
    const tr=(zh,en)=>t(a,zh,en);
    const {trips,sites,sources}=defence?window.ATLAS_COAST_DEFENCE:window.ATLAS_VOYAGES;
    const modal=el('dialog','cj-reader cj-book cj-sea');
    const head=el('div','cj-head'),page=el('div','cj-page');
    const close=button('×','cj-close',()=>modal.close());
    close.setAttribute('aria-label',tr('关闭','Close'));
    const title=defence?tr('戚继光与东南海防','Qi and coastal defence'):tr('郑和七下西洋','Seven voyages');
    modal.setAttribute('aria-label',title);
    modal.onkeydown=e=>e.stopPropagation();
    head.append(face(a,byKey.get(defence?'qijiguang':'zhenghe')),el('h2','',title),close);
    const tabs=el('div','cj-sea-tabs'),caption=el('strong','cj-sea-title'),chart=el('div','cj-sea-chart');
    const canvas=el('canvas',''),detail=el('section','cj-sea-detail'),list=el('div','cj-early-list');
    detail.setAttribute('aria-live','polite');
    if(defence)tabs.style.gridTemplateColumns='repeat(4,minmax(0,1fr))';
    canvas.width=960;canvas.height=520;
    const ctx=canvas.getContext('2d');
    // Regional views keep the campaign sites readable on a phone.
    const views=[[121.1,30.25,190],[121.35,28.84,260],[119.5,26.05,215],[119.22,25.32,410]];
    const areaLabels=[
      [[119.6,29.75,'浙江','Zhejiang'],[122.7,29.55,'东海','East China Sea']],
      [[120.35,29.37,'浙江','Zhejiang'],[122.35,28.35,'东海','East China Sea']],
      [[118.45,26.3,'福建','Fujian'],[120.72,25.75,'台湾海峡','Taiwan Strait']],
      [[118.55,25.62,'福建','Fujian'],[119.81,25.02,'台湾海峡','Taiwan Strait']]
    ];
    function draw(n){
      const [cx,cy,scale]=views[n-1]||[];
      const xy=defence?(x,y)=>[480+(x-cx)*scale,260+(cy-y)*scale/Math.cos(cy*Math.PI/180)]:(x,y)=>[(x-31)*10,(39-y)*10];
      ctx.fillStyle='#dfedf5';ctx.fillRect(0,0,960,canvas.height);
      ctx.fillStyle='#fffaf0';ctx.strokeStyle='#87aaad';ctx.lineWidth=1.4;
      for(const polygon of defence?window.PROVINCE_OUTLINES.flatMap(p=>p.rings):window.ATLAS_COAST){
        ctx.beginPath();
        for(const ring of polygon){
          ring.forEach(([x,y],j)=>j?ctx.lineTo(...xy(x,y)):ctx.moveTo(...xy(x,y)));
          ctx.closePath();
        }
        ctx.fill('evenodd');ctx.stroke();
      }
      ctx.textAlign='center';ctx.font=defence?'34px serif':'26px serif';ctx.fillStyle='#406884';
      for(const [lon,lat,z,e] of defence?areaLabels[n-1]:[[81,-3,'印度洋','Indian Ocean'],[116,6,'南海','South China Sea'],[79,22,'印度','India'],[103,30,'中国','China'],[38,8,'东非','E. Africa']]){
        ctx.fillText(tr(z,e),...xy(lon,lat));
      }
      return xy;
    }
    const link=el('a','cj-cite',defence?tr('本组链接 ↗','Share ↗'):tr('本航链接 ↗','Link to voyage ↗'));
    const labels=defence?[tr('军务','Command'),tr('相关战事','Conflict'),tr('异传合读','Parallel account')]:[tr('船队行程','Fleet'),tr('文献关联','Mention'),tr('分遣人员','Delegates')];
    function select(n){
      const [years,zh,en,rows]=trips[n-1];
      caption.textContent=years+' · '+tr(zh,en);
      link.href=(defence?'?defence='+defenceYears[n-1]:'?voyage='+n)+(a.locale==='en'||a.locale==='zh-tw'?'&lang='+a.locale:'');
      [...tabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',i+1===n));
      const xy=draw(n);
      chart.replaceChildren(canvas);
      list.replaceChildren();
      const pins=[];
      function choose(j){
        const [key,type,ref,z,e]=rows[j],s=sites[key],source=sources[ref];
        pins.forEach((pin,k)=>{
          pin.setAttribute('aria-pressed',k===j);
          list.children[k].setAttribute('aria-pressed',k===j);
        });
        const next=button(j+1===rows.length?tr('回到首处','First'):tr('下一处 ›','Next ›'),'cj-link',()=>choose((j+1)%rows.length));
        detail.replaceChildren(el('strong','',(j+1)+' · '+tr(...s)+'　'+labels[type]),el('p','',tr(z,e)),cite(a,source[2],tr(...source)),next);
        if(defence){
          const id=[key==='cen'?'yudayou-1558':'huzongxian-1556','qijiguang-1561','qijiguang-1562',type===2?'tanlun-1563':'qijiguang-1563'][n-1];
          const entry=chapters.get(id),who=byKey.get(entry.person);
          detail.append(button(name(a,who)+' · '+tr(entry.title,entry.en)+' ›','cj-link cj-defence-read',()=>read(a,who,entry)));
        }
      }
      rows.forEach(([key,type],j)=>{
        const [z,e,x,y]=sites[key];
        const variant=key==='ping'?(type===2?tr(' · 谭传',' · Tan'):tr(' · 戚传',' · Qi')):'';
        const label=(j+1)+' · '+tr(z,e)+variant;
        const pin=button(String(j+1),'cj-sea-pin',()=>choose(j));
        pin.dataset.kind=type;
        pin.setAttribute('aria-label',label+' · '+labels[type]);
        const [px,py]=xy(x,y);
        // Leave the geographic anchor in place when nearby labels need separating.
        const offsets={nan:[-17,0],liu:[3,-9],min:[3,7],mog:[12,-5],bar:[-12,5],
          cal:[-11,-7],ko:[11,7],sri:[7,7],sum:[-14,-5],mel:[1,-11],old:[0,3],java:[8,1]};
        const local={tang:[-9,8],tong:[-2,-9],zha:[6,-7],niu:[10,0],ping:j===1?[16,-4]:[-9,14]};
        const [dx,dy]=defence?(local[key]||[0,0]):(n===7||['mog','bar','ko','cal','liu','min'].includes(key))&&offsets[key]||[0,0];
        const anchor=el('span','cj-sea-anchor');
        anchor.style.left=px/9.6+'%';anchor.style.top=py/canvas.height*100+'%';
        anchor.style.setProperty('--distance',Math.hypot(dx,dy)+'px');
        anchor.style.setProperty('--angle',Math.atan2(dy,dx)+'rad');
        chart.append(anchor);
        pin.style.left='calc('+anchor.style.left+' + '+dx+'px)';
        pin.style.top='calc('+anchor.style.top+' + '+dy+'px)';
        pins.push(pin);chart.append(pin);
        list.append(button(label,'cj-link',()=>choose(j)));
      });
      choose(0);
    }
    let curTripNum=number;
    function projectSeaToMainMap(){
      const stops=[];
      trips.forEach(([dates,zhT,enT,rows],ti)=>{
        const mY=String(dates).match(/(\d{4})/);
        const yr=mY?Number(mY[1]):(defence?1561:1405);
        rows.forEach(([siteKey,type,srcIdx,noteZh,noteEn])=>{
          const [sZh,sEn,lon,lat]=sites[siteKey];
          if(!defence&&(lon<100||lat<18))return;
          const src=sources[srcIdx];
          stops.push({
            year:yr,
            ancientZh:sZh,
            ancientEn:sEn,
            coord:[lon,lat],
            titleZh:'【'+(defence?dates:'第'+(ti+1)+'航')+'】'+zhT,
            titleEn:'['+(defence?dates:'Voyage #'+(ti+1))+'] '+enT,
            descZh:noteZh,
            descEn:noteEn,
            specialWho:defence?'qijiguang':'zhenghe',
            specialSource:src
          });
        });
      });
      if(!stops.length)return;
      const ys=stops.map(s=>s.year);
      const profile={
        key:'special_'+(defence?'defence':'voyage'),
        isSpecialMap:true,
        specialRouteColor:'#0e6f7a',
        curatedStops:true,
        zh:defence?'戚继光与东南海防图':'郑和七下西洋（大明启航港）',
        en:defence?'Qi Jiguang & Coastal Defence':'Zheng He’s Voyages (Ming Ports)',
        courtesyZh:defence?'全专题 4 阶段 · 共 '+stops.length+' 处防线现场':'主地图展示大明启航与沿海港埠（印度洋/东非航段请回海图弹窗）',
        courtesyEn:defence?'All 4 campaign phases · '+stops.length+' coastal sites':'Ming domestic departure ports (return to sea chart for Indian Ocean & East Africa)',
        descZh:defence?'1556—1563 · 串联浙闽海疆台州、横屿、平海卫与明代东南抗倭防线。':'1405—1433 · 在大明疆域底图上查看龙江龙湾、刘家港与长乐五虎门启航节点。',
        descEn:defence?'1556–1563 · Zhejiang and Fujian coastal defence sites on the Ming map.':'1405–1433 · Ming departure ports on the historical map.',
        span:[Math.min(...ys),Math.max(...ys)],
        stops,
        specialMeta:{kind:'voyage',defence,reopen:()=>voyageMap(a,curTripNum,defence)}
      };
      modal.close();
      dismiss();
      if(a.mobileChronicleOpen)a.toggleMobileChronicle(false);
      a.openPersonChronicle([profile],0);
      a.selectPersonEvent(0,true);
    }
    const seaProjectBar=el('div','chron-project-bar');
    seaProjectBar.append(button(defence?tr('全专题投射到主地图 →','Project coastal map to main map →'):tr('大明启航港投射到主地图 →','Project Ming ports to main map →'),'cj-link cj-project-primary',projectSeaToMainMap));
    trips.forEach(([dates],i)=>{
      const tab=button(defence?(i?dates:'1556–58'):tr('第'+(i+1)+'航','#'+(i+1)),'cj-link',()=>{curTripNum=i+1;select(i+1);});
      tab.title=dates;tabs.append(tab);
    });
    const allSeaHub=button(tr('‹ 专题舆图总览馆（全部 '+specialMapsCatalog.length+' 幅）','‹ Special Maps Hub (All '+specialMapsCatalog.length+')'),'cj-link',()=>{modal.close();showMapsHub(a);});
    page.append(tabs,caption,seaProjectBar,chart,detail,list,el('small','cj-volume-note',defence?tr('青色标军务，赭色标相关战事，紫色标同地另一篇列传。编号为阅读顺序。底图采用现代省界，古地名按所在区域概示。','Teal marks command, ochre related events, purple a parallel account. Numbers show reading order. Modern boundaries and approximate sites.'):tr('青色为船队行程，赭色为文献关联，紫色为分遣人员。点号按选读顺序排列。古港、国名按今地概示，日期沿用农历。海岸线取自 Natural Earth。','Teal marks fleet calls, ochre documentary links, purple delegates. Numbers indicate reading order. Approximate sites, lunar dates and modern Natural Earth coastlines.')),link,allSeaHub);
    select(number);
    modal.append(head,page);modal.onclose=()=>modal.remove();
    document.body.append(modal);modal.showModal();
  }


  function earlyMap(a,profiles,initialIdx){
    a.stopAutoplay();
    const tr=(zh,en)=>t(a,zh,en);
    const entries=profiles.flatMap(p=>catalog(a).get(p.key).map(e=>({p,e}))).filter(({e})=>e.coord);
    const events=entries.map(({e})=>e);
    if(!entries.length)return false;
    const modal=el('dialog','cj-reader cj-book cj-early');
    modal.setAttribute('aria-label',tr('人物地点图','Sites'));
    modal.onkeydown=e=>e.stopPropagation();
    const head=el('div','cj-head');
    const exit=button('×','cj-close',()=>modal.close());
    exit.setAttribute('aria-label',tr('关闭','Close'));
    const page=el('div','cj-page');
    const world=profiles.some(p=>p.worldSites);
    if(world&&!window.ATLAS_COAST){
      ensureScript('js/coast.js','vCoast','ATLAS_COAST').then(()=>earlyMap(a,profiles,initialIdx)).catch(console.error);
      return true;
    }
    const literary=profiles.some(p=>p.siteMap&&p.dynastyKey==='yuan'&&!p.worldSites);
    const chart=el('div','cj-early-chart');
    const canvas=el('canvas','');
    canvas.width=780;canvas.height=318;
    const ctx=canvas.getContext('2d');
    ctx.translate(-60,-540);
    const detail=el('div','cj-early-detail');
    const list=el('div','cj-early-list');
    page.append(chart,el('small','',world?tr('海陆示意 · 点号按事件先后，非实测路线。海岸线据 Natural Earth，今貌仅供定位。','Numbered events, not exact routes. Modern coastline from Natural Earth.'):literary?tr('生平与作品关联地 · 不推定游踪或作年。','Literary and biographical sites, no itinerary implied.'):tr('地点示意 · 上北下南，现代省界仅供定位。主图疆域始于前403年。','North up. Modern outlines for orientation. Political maps start in 403 BCE.')),detail,list);
    function choose(i){
      const {p,e}=entries[i];
      head.replaceChildren(face(a,p),el('h2','',name(a,p)+' · '+site(a,e)),exit);
      chart.replaceChildren(canvas);
      const points=drawSites(ctx,events,i,world,!(literary||world),tr);
      const ordered=points.map((_,j)=>j).filter(j=>j!==i).concat(i);
      for(const j of ordered){
        const [x,y]=points[j];
        const pin=button('','cj-early-pin',()=>choose(j));
        pin.style.left=(x-60)/7.8+'%';pin.style.top=(y-540)/3.18+'%';
        pin.setAttribute('aria-label',name(a,entries[j].p)+' · '+site(a,events[j]));
        if(j===i)pin.append(face(a,p));
        else pin.textContent=j+1;
        chart.append(pin);
      }
      detail.replaceChildren(el('strong','',recordDate(a,e)+' · '+site(a,e)),el('p','',tr(e.textZh,e.textEn)));
      const r=forPerson(p).find(item=>matchesStop(item,e));
      const path=r&&routeFor(r);
      if(path){
        const next=chapters.get(path.keys[path.keys.indexOf(readingKey(r))+1]);
        if(next)detail.append(button(tr('下一站 · ','Next · ')+name(a,byKey.get(next.person))+' ›','cj-link',()=>{modal.close();mapChapter(a,next)}));
        else detail.append(button(tr('返回卷目','Contents'),'cj-link',()=>{modal.close();showVolume(a,path)}));
      }
      detail.append(button(tr('人物小传','Profile'),'cj-link',()=>{modal.close();biography(a,p)}));
      if(r)detail.append(button(tr(r.title,r.en)+' ›','cj-link',()=>{modal.close();read(a,p,r)}));
      [...list.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    }
    entries.forEach(({p,e},i)=>list.append(button((i+1)+' · '+(profiles.length>1?name(a,p)+' · ':'')+site(a,e)+' · '+recordDate(a,e),'cj-link',()=>choose(i))));
    choose(initialIdx>=0&&initialIdx<events.length?initialIdx:0);
    modal.append(head,page);
    modal.onclose=()=>modal.remove();
    document.body.append(modal);
    modal.showModal();
    return true;
  }
  function drawSites(ctx,events,focus,world=false,connect=true,tr){
    const blue="#0a5ca8";
    ctx.fillStyle='#e3f2fe'; ctx.fillRect(60,540,780,318);
    for(let x=60;x<840;x+=39) {
      ctx.fillStyle='#cfe5f6';ctx.fillRect(x,540,1,318);
    }
    for(let y=540;y<858;y+=39) ctx.fillRect(60,y,780,1);
    // North-up Mercator sketch. Keep both axes at the same scale.
    const pacific=world&&events.some(e=>e.coord[0]<-90)&&events.some(e=>e.coord[0]>110);
    const xs=events.map(e=>e.coord[0]+(pacific&&e.coord[0]<0?360:0));
    const ys=events.map(e=>-Math.asinh(Math.tan(e.coord[1]*Math.PI/180))*180/Math.PI);
    const dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys);
    const scale=Math.min(680/Math.max(dx,3),240/Math.max(dy,2));
    const points=xs.map((x,j)=>[450+(x-Math.min(...xs)-dx/2)*scale,699+(ys[j]-Math.min(...ys)-dy/2)*scale]);
    const cx=Math.min(...xs)+dx/2, cy=Math.min(...ys)+dy/2;
    ctx.save();
    ctx.beginPath();ctx.rect(60,540,780,318);ctx.clip();
    ctx.fillStyle='#fbfdff';ctx.strokeStyle='#adcbde';ctx.lineWidth=1.4;
    for(const province of world?[{rings:window.ATLAS_COAST}]:window.PROVINCE_OUTLINES) {
      for(const polygon of province.rings) {
        ctx.beginPath();
        for(const ring of polygon) {
          ring.forEach(([lon,lat],k)=>{
            const x=450+(lon+(pacific&&ring[0][0]<0?360:0)-cx)*scale;
            const y=699+(-Math.asinh(Math.tan(lat*Math.PI/180))*180/Math.PI-cy)*scale;
            if(k===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
          });
          ctx.closePath();
        }
        ctx.fill('evenodd');ctx.stroke();
      }
    }
    if(world){
      const labels=pacific?[[188,3,'太平洋','Pacific Ocean']]:cy < -30
        ? [[34,42.5,'黑海','Black Sea'],[51,41.7,'里海','Caspian'],[72,49,'中亚草原','Central Asian steppe']]
        : [[87,-4,'印度洋','Indian Ocean'],[116,6,'南海','South China Sea']];
      ctx.font='24px sans-serif';
      ctx.textAlign='center';
      ctx.fillStyle='#527591';
      for(const [lon,lat,zh,en] of labels){
        const x=450+(lon-cx)*scale;
        const y=699+(-Math.asinh(Math.tan(lat*Math.PI/180))*180/Math.PI-cy)*scale;
        if(x>105&&x<795&&y>565&&y<850)ctx.fillText(tr(zh,en),x,y);
      }
    }
    ctx.restore();
    ctx.strokeStyle=blue; ctx.lineWidth=4; ctx.beginPath();
    if(connect)points.forEach((pt,i)=>{
      if(!i||events[i].skipInbound||events[i].eventOnly||events[i-1].eventOnly)ctx.moveTo(...pt);
      else ctx.lineTo(...pt);
    });
    ctx.stroke();
    points.forEach((pt,j)=>{
      ctx.beginPath(); ctx.arc(...pt,8,0,2*Math.PI);
      ctx.fillStyle=blue; ctx.fill();
      ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke();
    });
    if(focus>=0){
      ctx.beginPath();ctx.arc(...points[focus],12,0,2*Math.PI);
      ctx.fillStyle='#c74a2e';ctx.fill();ctx.stroke();
    }
    return points;
  }
  async function save(a,p,reading=null) {
    if(p.worldSites&&!window.ATLAS_COAST)await ensureScript('js/coast.js','vCoast','ATLAS_COAST');
    const events = a._buildPersonTracksAndEvents([p]).events.filter(e=>e.coord?.every(Number.isFinite));
    const c = document.createElement('canvas');
    const titles=reading?forReading(reading):[];
    const ctx=c.getContext('2d');
    const rows=[];
    const wrap=(str,size,color,gap=0)=>{
      ctx.font=size+'px Arial, "PingFang SC", sans-serif';
      let line='';
      for(const token of str.match(/[a-zA-Z0-9’'-]+ ?|./gu)||[]){
        if(line&&ctx.measureText(line+token).width>764){
          rows.push({line,size,color,gap});gap=0;line='';
        }
        line+=token;
      }
      if(line)rows.push({line,size,color,gap});
    };
    for(const title of titles){
      const w=works[title];
      wrap(a._zh(w.author+' · '+title),28,'#815611',18);
      if(w.preface)wrap(a._zh(w.preface),24,'#496581',8);
      w.lines.forEach((line,i)=>wrap(a._zh(line),30,'#143959',w.breaks?.includes(i)?20:0));
      if(w.note)wrap(a._zh(w.note),23,'#496581',8);
    }
    if(reading){
      if(!titles.length && a.locale!=='en')wrap(a._zh(reading.lead),30,'#0a5ca8');
      wrap(t(a,reading.body,reading.bodyEn),28,'#243d55',16);
    }
    c.width=900;
    c.height=reading?Math.max(1510,Math.ceil(1260+rows.reduce((h,r)=>h+r.size*1.48+r.gap,0))):1100;
    const blue='#0a5ca8', navy='#07365f';
    const text = (s,x,y,size,color=navy,width=776) => {
      ctx.fillStyle=color;
      ctx.font=(size>=36?'bold ':'')+size+'px Arial, "PingFang SC", sans-serif';
      ctx.fillText(s,x,y,width);
    };
    ctx.fillStyle='#f6fbff'; ctx.fillRect(0,0,900,1100);
    ctx.fillStyle=navy; ctx.fillRect(0,0,900,104);
    text(t(a,'青衫舆图   /   人物行迹','QINGSHAN ATLAS   /   PEOPLE'),60,65,34,'white',560);
    text('CJ-ONLINE.UK',645,65,25,'#a1d4ff');
    ctx.save();
    ctx.beginPath(); ctx.arc(185,287,130,0,2*Math.PI); ctx.clip();
    const {i,src,crop}=portraits.get(p.key)||{i:-1};
    const image=new Image();
    if(i>=0) image.src=src;
    if(i>=0 && await image.decode().then(()=>true,()=>false)) {
      const w=image.naturalWidth/4;
      const [sx,sy,size]=crop||[i%4*w,Math.floor(i/4)*w,w];
      ctx.drawImage(image,sx,sy,size,size,55,157,260,260);
    } else {
      ctx.fillStyle=blue; ctx.fillRect(55,157,260,260);
      ctx.textAlign='center'; text(a._zh(p.zh[0]),185,335,140,'white');
    }
    ctx.restore();
    text(name(a,p),360,265,80,navy,490);
    text(eraName(a,p)+' '+lifeSpan(a,p),360,330,33,blue,480);
    text(desc(a,p),60,490,36);
    const focus=reading?events.findIndex(e=>matchesStop(reading,e)):events.length-1;
    drawSites(ctx,events,focus,p.worldSites,!p.worldSites&&!(p.siteMap&&p.dynastyKey==='yuan'),(zh,en)=>t(a,zh,en));
    const sites=[...new Set(events.map(e=>t(a,e.siteZh,e.siteEn||e.siteZh)).filter(Boolean))];
    const stops=sites.length>5?[...sites.slice(0,2),'…',...sites.slice(-2)]:sites;
    if(reading && focus>=0) {
      const event=events[focus];
      text(recordDate(a,reading)+t(a,' · 关联地点  ',' · Related site  ')+t(a,event.siteZh,event.siteEn||event.siteZh),60,918,32,'#a23d26');
    } else text(stops.join('  ·  '),60,918,32);
    const credit=portraits.get(p.key)?.credit;
    text(t(a,'史事地点示意 · 现代省界仅供定位','Event sketch · Modern boundaries for orientation'),60,958,23,'#496581');
    const attribution=portraits.get(p.key)?.attribution;
    text(credit?(attribution?attribution+' · crop · ':'Wikimedia Commons · ')+decodeURIComponent(credit.split('File:')[1]):
      (portraits.get(p.key)?.sheet?'AI ':'')+t(a,'示意插画 · 无可核实的肖像依据','Illustration · no verified likeness'),60,991,21,'#496581',780);
    const path=reading?'reading='+p.key+'-'+reading.year:'person='+p.key;
    if(reading) {
      ctx.fillStyle='#fff'; ctx.fillRect(0,1010,c.width,c.height-1010);
      text(recordDate(a,reading)+' · '+kindName(a,reading.kind)+' · '+t(a,reading.title,reading.en),60,1076,40);
      let curY=1122;
      for(const row of rows){
        curY+=row.gap;
        text(row.line,60,curY,row.size,row.color);
        curY+=row.size*1.48;
      }
      text(t(a,'参考资料','Reference')+' · '+new URL(titles.length?works[titles[0]].source:reading.url).hostname,60,c.height-86,24,'#496581');
    }
    text('map.cj-online.uk/?'+path,60,c.height-46,30,blue);
    const link=el('a','');
    link.download=p.key+(reading?'-'+reading.year:'')+'-cj.png';link.href=c.toDataURL();link.click();
  }

  dialog.onclose = () => {
    const url = new URL(location.href);
    if (url.searchParams.get('people') === '1') {
      url.searchParams.delete('people');
      url.searchParams.delete('find');
      url.searchParams.delete('domain');
      history.replaceState(history.state,'',url);
    }
  };
  dialog.onkeydown = e=>e.stopPropagation();
  dialog.onclick = e=>{
    if(e.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
  };
  const specialMapsCatalog=[
    {id:'silu',cat:'sea'},
    {id:'voyage',cat:'sea',title:['郑和七下西洋航海图','Zheng He’s Seven Voyages'],seal:['远航','SEA'],intro:['1405—1433 · 七次远航自刘家港、长乐五虎门扬帆，经满剌加、古里直抵忽鲁谟斯与东非海岸。','Seven imperial voyages (1405–1433) from Taicang and Changle across the Indian Ocean to Hormuz and East Africa.'],cast:['zhenghe','wangjinghong','mahuan','feixin'],open:a=>voyageMap(a,1,false)},
    {id:'defence',cat:'sea',title:['戚继光与东南海防图','Qi Jiguang & Coastal Defence'],seal:['海防','DEF'],intro:['1556—1563 · 串联台州、横屿、平海卫与浙闽海疆，看戚家军与俞大猷、胡宗宪平倭防线。','Four campaign phases tracing Qi Jiguang, Hu Zongxian, Yu Dayou and Tan Lun along the Zhejiang–Fujian coast.'],cast:['qijiguang','huzongxian','yudayou','tanlun'],open:a=>voyageMap(a,1,true)},
    {id:'taiwan',cat:'sea'},
    {id:'chunqiu',cat:'war'},
    {id:'shangzhou',cat:'war'},
    {id:'zhanguo',cat:'war'},
    {id:'sigongzi',cat:'war'},
    {id:'hanfeng',cat:'war'},
    {id:'weishu',cat:'war'},
    {id:'jiangdong',cat:'war'},
    {id:'feishui',cat:'war'},
    {id:'tangsongjiang',cat:'war'},
    {id:'liaodong',cat:'war'},
    {id:'jiashen',cat:'war'},
    {id:'nanming',cat:'war'},
    {id:'kangqian',cat:'war'},
    {id:'qingjiang',cat:'war'},
    {id:'jindai',cat:'war'},
    {id:'buildcraft',cat:'science'}, {id:'silkware',cat:'science'},
    {id:'medline',cat:'science'}, {id:'herbways',cat:'science'},
    {id:'skywatch',cat:'science'}, {id:'surveyworks',cat:'science'},
    {id:'northlands',cat:'war'},
    {id:'snowroad',cat:'sea'},
    {id:'kangzhan1',cat:'war'},
    {id:'kangzhan2',cat:'war'},
    {id:'lianda',cat:'war'},
    {id:'rujia',cat:'thought'},
    {id:'kongmen',cat:'thought'},
    {id:'baijia',cat:'thought'},
    {id:'hanfu',cat:'thought'},
    {id:'weijin',cat:'thought'},
    {id:'daoshi',cat:'thought'},
    {id:'qimeng',cat:'thought'},
    {id:'diancang',cat:'thought'},
    {id:'hongzhuang',cat:'arts'},
    {id:'jianan',cat:'arts'},
    {id:'wenxin',cat:'arts'},
    {id:'mingwen',cat:'arts'},
    {id:'qingwen',cat:'arts'},
    {id:'chutang',cat:'arts'},
    {id:'wantang',cat:'arts'},
    {id:'badajia',cat:'thought'},
    {id:'songhua',cat:'arts'},
    {id:'wumen',cat:'arts'},
    {id:'shixue',cat:'thought'},
    {id:'danqing',cat:'arts'},
    {id:'xiqu',cat:'arts'},
    {id:'mingzhu',cat:'arts'},
    {id:'qingwen',cat:'arts'},
    {id:'yuelv',cat:'arts'},
    {id:'wentan',cat:'arts'},
    {id:'yishu',cat:'arts'},
    {id:'yigong',cat:'science'},
    {id:'kexue',cat:'science'},
    {id:'liangdan',cat:'science'},
    {id:'zhongqi',cat:'science'}
  ];
  function showMapsHub(a,initialCat=''){
    a.stopAutoplay();
    dismiss();
    const tr=(zh,en)=>t(a,zh,en);
    const head=el('div','cj-head');
    const title=el('h2','',tr('专题舆图总览馆','Interactive Special Maps'));
    title.id='cj-maps-title';
    const count=el('span','cj-count',tr('共 '+specialMapsCatalog.length+' 幅','All '+specialMapsCatalog.length));
    const close=button('×','cj-close',()=>mapsDialog.close());
    close.setAttribute('aria-label',tr('关闭','Close'));
    head.append(title,count,close);
    const page=el('div','cj-page');
    const catCount=ck=>ck?specialMapsCatalog.filter(m=>m.cat===ck).length:specialMapsCatalog.length;
    const cats=[
      ['','全部专题 · '+catCount(''),'All Specials · '+catCount('')],
      ['war','山河战局 · '+catCount('war'),'Campaigns & Courts · '+catCount('war')],
      ['sea','丝路海疆 · '+catCount('sea'),'Seas & Silk Road · '+catCount('sea')],
      ['thought','思想典籍 · '+catCount('thought'),'Thought & Classics · '+catCount('thought')],
      ['arts','文学艺术 · '+catCount('arts'),'Literature & Arts · '+catCount('arts')],
      ['science','格致重器 · '+catCount('science'),'Science & Crafts · '+catCount('science')]
    ];
    let curCat=cats.some(c=>c[0]===initialCat)?initialCat:'';
    const catBar=el('div','cj-maps-cats');
    const grid=el('div','cj-maps-grid');
    function renderHub(){
      const url=new URL(location.href);
      url.searchParams.set('maps',curCat||'1');
      history.replaceState(history.state,'',url);
      [...catBar.children].forEach((b,idx)=>b.setAttribute('aria-pressed',String(cats[idx][0]===curCat)));
      grid.replaceChildren();
      const items=specialMapsCatalog.filter(m=>!curCat||m.cat===curCat);
      count.textContent=tr(items.length+' / '+specialMapsCatalog.length+' 幅',items.length+' / '+specialMapsCatalog.length);
      for(const item of items){
        const meta=chronicleMeta[item.id];
        const cardTitle=tr(...(item.title||meta.title));
        const sealText=tr(...(item.seal||meta.seal));
        const introText=tr(...(item.intro||meta.intro));
        const castKeys=item.cast||meta.people.slice(0,4);
        const card=button('','cj-map-card',()=>{
          mapsDialog.close();
          if(item.open)item.open(a);
          else chronicle(a,item.id,0,0);
        });
        const top=el('div','cj-map-card-top');
        top.append(el('span','cj-map-seal',sealText),el('strong','',cardTitle));
        const foot=el('div','cj-map-card-foot');
        const faces=el('span','cj-map-faces');
        for(const fk of castKeys){
          const fp=byKey.get(fk);
          if(fp)faces.append(face(a,fp));
        }
        foot.append(faces,el('span','cj-map-go',tr('打开地图 ›','Open map ›')));
        card.append(top,el('p','',introText),foot);
        grid.append(card);
      }
    }
    for(const [ck,cz,ce] of cats){
      catBar.append(button(tr(cz,ce),'cj-link',()=>{curCat=ck;renderHub();}));
    }
    page.append(el('small','cj-volume-note',tr('汇集全站 '+specialMapsCatalog.length+' 幅跨时代交互专题地图：点击任一卡片即可进入分幕舆图、点读历史现场与关联人物小传。','Browse all '+specialMapsCatalog.length+' interactive thematic maps across military campaigns, maritime routes, philosophy, literature, arts and science.')),catBar,grid);
    mapsDialog.replaceChildren(head,page);
    renderHub();
    mapsDialog.showModal();
  }

  window.atlasPeople = {
    lifeSpan,moment,earlyMap,
    battleLinks(a,host,year,entry){
      const tr=(zh,en)=>t(a,zh,en);
      const panel=el('div','ep-battle');
      panel.addEventListener('click',e=>e.stopPropagation());
      if(entry){
        const cast=el('div','ep-cast');
        cast.setAttribute('role','group');
        cast.setAttribute('aria-label',tr('战事相关人物','Related biographies'));
        for(const id of entry.people){
          const person=byKey.get(id);
          if(!person)continue;
          const b=button(name(a,person),'ep-life',()=>{a.stopAutoplay();biography(a,person);});
          b.prepend(face(a,person));
          b.title=tr('读小传','Biography')+' · '+name(a,person);
          cast.append(b);
        }
        panel.append(cast);
      }
      const actions=el('div','ep-actions');
      if(entry?.topic){
        const {topic,phase,stop}=entry,meta=chronicleMeta[topic];
        const open=button(tr('战局专题 ›','Campaign ›'),'ep-campaign',async()=>{
          a.stopAutoplay();
          open.disabled=true;
          try{
            const data=await ensureScript(...meta.script);
            if(!open.isConnected)return;
            const index=data[topic].findIndex(frame=>String(frame[0])===phase);
            if(!data[topic][index]?.[3][stop-1])throw new Error('Unknown campaign stop');
            await chronicle(a,topic,index,stop-1);
          }catch(error){
            console.error(error);
            open.textContent=tr('重新加载','Retry');
          }finally{open.disabled=false;}
        });
        open.title=tr(...meta.title);
        actions.append(open);
      }
      actions.append(button(tr('同年天下 ›','Same year ›'),'ep-year-link',()=>moment(a,year)));
      panel.append(actions);
      host.append(panel);
    },
    addPortrait(a,host,key){
      if(portraits.has(key))host.prepend(face(a,byKey.get(key)));
    },
    pinPortraits(a,parent,keys){
      const ids=[...new Set(keys)].filter(key=>portraits.has(key));
      if(!ids.length)return;
      const radius=ids.length===1?18:13;
      const step=radius*1.65;
      const group=a._svgNode('g',{
        class:'jn-portraits','aria-hidden':'true','pointer-events':'none',
        'data-half-width':radius+2+(ids.length-1)*step/2,'data-half-height':radius+2
      },parent);
      ids.forEach((key,index)=>{
        const {src,i,crop}=portraits.get(key);
        // Sheet cells and historical image crops share the same square viewport.
        const [x,y,side,w,h]=crop||[i%4,Math.floor(i/4),1,4,4];
        const scale=radius*2/side;
        const slot=a._svgNode('g',{transform:'translate('+((index-(ids.length-1)/2)*step)+' 0)'},group);
        const id='jn-portrait-clip-'+index;
        const mask=a._svgNode('clipPath',{id},slot);
        a._svgNode('circle',{r:radius},mask);
        a._svgNode('circle',{r:radius+1,fill:'#fffaf0',stroke:'currentColor','stroke-width':1.5},slot);
        a._svgNode('image',{href:src,x:-radius-x*scale,y:-radius-y*scale,
          width:w*scale,height:h*scale,preserveAspectRatio:'none','clip-path':'url(#'+id+')',
          'data-portrait':key},slot);
      });
    },
    clearGuide(){guide.replaceChildren()},
    nav(a) {
      const label=el('span','cj-people-count');
      label.append(el('b','',t(a,'人物百科','People')),el('small','',t(a,'已收录 '+people.length+' 位 · 持续更新',people.length+' lives · Updating')));
      trigger.replaceChildren(...[0,3,9].map(i=>face(a,featured[i])),label);
      trigger.onclick=()=>gallery(a);
      if(mapsTrigger){
        const mLabel=el('span','cj-people-count');
        mLabel.append(el('b','',t(a,'专题舆图','Special Maps')),el('small','',t(a,specialMapsCatalog.length+' 幅交互专题',specialMapsCatalog.length+' thematic maps')));
        mapsTrigger.replaceChildren(mLabel);
        mapsTrigger.onclick=()=>showMapsHub(a);
      }
    },
    near(a,lore,point) {
      const idx=catalog(a);
      const nearby=[];
      for(const p of ordered){
        const ev=(idx.get(p.key)||[]).find(e=>e.coord&&a.projector.greatCircleKm(point,e.coord)<=30);
        if(ev)nearby.push({p,ev});
      }
      if(!nearby.length)return;
      const box=el('section','cj-near-box');
      const head=el('div','cj-near-head');
      head.append(el('strong','',t(a,'同城古今名士 · 30 km 内 '+nearby.length+' 位','Figures here · '+nearby.length+' within 30 km')),
        button(t(a,'全部 '+nearby.length+' ›','All '+nearby.length+' ›'),'cj-link',()=>gallery(a,'',null,'',point)));
      const strip=el('div','cj-near-row');
      for(const {p,ev} of nearby.slice(0,8)){
        const b=button('','cj-near-person',()=>biography(a,p));
        b.title=name(a,p)+' · '+eraName(a,p)+' · '+recordDate(a,ev);
        b.append(face(a,p),el('span','',name(a,p)));
        strip.append(b);
      }
      box.append(head,strip);
      lore.prepend(box);
      lore.classList.remove('is-hidden');
    },
    updateYear(a) {
      window.atlasRulers?.update(a);
      const entry=document.getElementById('moment-open');
      if(entry){
        entry.textContent=t(a,'共此时 ›','Year ›');
        entry.title=t(a,'山河共此时 · ','Same year · ')+yearName(a,a.year);
        entry.setAttribute('aria-label',entry.title);
        entry.onclick=e=>{e.stopPropagation();moment(a,a.year)};
      }
      const b=document.getElementById('cj-this-year');
      if(b)b.textContent=yearName(a,a.year)+t(a,' · 山河共此时 ›',' · Same year ›');
    },
    era(a,d) {
      const panel=document.getElementById('era-people');
      const list=ordered.filter(p=>p.dynastyKey===d.key);
      const h=el('div','cj-era-title');
      h.append(el('strong','',t(a,'本朝人物','People of this era')),button(t(a,'全部 ','All ')+list.length+' ›','cj-link',()=>gallery(a,d.key)));
      const row=el('div','cj-row');
      list.slice(0,4).forEach(p=>{
        const b=button('','',()=>visit(a,[p]));
        b.append(face(a,p),el('span','',name(a,p)));
        row.append(b);
      });
      const when=button('','cj-feature',()=>moment(a,a.year));
      when.id='cj-this-year';
      const vol=volumes.find(v=>v.erasList?.includes(d.key));
      if(vol){
        const routeIdx=(vol.id==='han'&&d.key==='donghan')?3:0;
        const vb=button(t(a,'专题卷 '+vol.number+' · '+vol.title+' ›','Vol. '+vol.number+' · '+vol.en+' ›'),'cj-feature cj-era-vol',()=>showVolume(a,vol.paths[routeIdx]||vol.paths[0]));
        panel.replaceChildren(h,row,vb,when);
        if(vol.id==='han'){
          const heroes=volumes.find(book=>book.id==='qunying');
          const han=heroes.parts.find(part=>part.han);
          panel.insertBefore(button(t(a,...han.title)+' ›','cj-feature',()=>showVolume(a,heroes.paths[han.route])),when);
        }
      } else {
        panel.replaceChildren(h,row,when);
      }
      if(['zhanguo','qin','xihan','donghan','tang','wudai','beisong','nansong','yuan','ming','qing','roc','prc'].includes(d.key)){
        const heroes=volumes.find(book=>book.id==='qunying');
        const parts=heroes.parts.filter(item=>d.key==='zhanguo'?(item.states||item.sijia||item.xianqin):d.key==='xihan'?item.qinHan:d.key==='donghan'?item.yuelv:d.key==='tang'?(item.tang||item.lateTang||item.silkWomen):d.key==='wudai'?item.five:d.key==='beisong'?(item.songEra||item.jingkang||item.baigong):d.key==='nansong'?(item.jingkang||item.yashan||item.sijia):d.key==='yuan'?(item.yuanRoads||item.xiqu):d.key==='ming'?(item.mingRise||item.yongle||item.wanli||item.jiashen||item.xiqu):d.key==='qing'?(item.nanming||item.kangqian||item.jindai):d.key==='roc'?(item.minguo||item.wenyi||item.yuelv):d.key==='prc'?item.liangdan:item.qinHan);
        for(const part of parts)panel.insertBefore(button(t(a,...part.title)+' ›','cj-feature',()=>showVolume(a,heroes.paths[part.route])),when);
      }
      panel.insertBefore(button(t(a,'专题舆图总览馆 · '+specialMapsCatalog.length+' 幅 ›','Special Maps Hub · '+specialMapsCatalog.length+' ›'),'cj-feature cj-era-maps',()=>showMapsHub(a)),when);
      const rulers=el('button','cj-feature');
      rulers.type='button';
      rulers.id='crown-side';
      panel.prepend(rulers);
      this.updateYear(a);
    },
    addText(a,node,zh){
      const work=forCitation(zh);
      if(work&&node)node.append(textButton(a,work));
    },
    timeline(a,profOrList,ev,li) {
      if(!Array.isArray(profOrList)&&profOrList?.isSpecialMap){
        const val=li.querySelector('.t-val');
        const metaRow=el('div','cj-special-stop-meta');
        if(ev.specialWho&&byKey.has(ev.specialWho)){
          const who=byKey.get(ev.specialWho);
          const whoBtn=button('','cj-link cj-special-who',e=>{
            e.stopPropagation();
            biography(a,who);
          });
          whoBtn.append(face(a,who),document.createTextNode(name(a,who)+' · '+t(a,'读小传','Life')+' ›'));
          metaRow.append(whoBtn);
        }
        if(ev.specialSource&&ev.specialSource[2]){
          const srcLink=cite(a,ev.specialSource[2],t(a,ev.specialSource[0],ev.specialSource[1]));
          srcLink.addEventListener('click',e=>e.stopPropagation());
          metaRow.append(srcLink);
        }
        if(metaRow.children.length)val.append(metaRow);
        return;
      }
      this.addText(a,li.querySelector('.t-val'),ev.quoteZh||ev.textZh||'');
      const isMulti=Array.isArray(profOrList);
      const targets=isMulti
        ? (ev.isSharedEncounter&&Array.isArray(ev.participants)
            ? ev.participants.map(pt=>byKey.get(pt.personKey)).filter(Boolean)
            : [byKey.get(ev.personKey)].filter(Boolean))
        : [profOrList].filter(Boolean);
      const seen=new Set();
      for(const p of targets){
        if(seen.has(p.key))continue;
        seen.add(p.key);
        for(const r of forPerson(p).filter(r=>matchesStop(r,ev))){
          const v=owner.get(routeFor(r));
          const ctx=r.context||v?.contexts?.[readingKey(r)];
          const ctxTag=ctx?' ['+t(a,...ctx)+']':'';
          const whoTag=isMulti?name(a,p)+' · ':'';
          const caption=whoTag+recordDate(a,r)+' · '+kindName(a,r.kind)+ctxTag+' › '+t(a,r.title,r.en);
          li.querySelector('.t-val').append(button(caption,'cj-feature',e=>{
            e.stopPropagation();
            read(a,p,r);
          }));
        }
      }
    },
    badge(a,p,lore) {
      if(p.isSpecialMap){
        const bar=el('div','cj-badge cj-special-badge');
        const sm=p.specialMeta||{};
        if(sm.reopen)bar.append(button(t(a,'‹ 返回专题弹窗','‹ Back to modal'),'cj-link',()=>sm.reopen()));
        if(sm.toggle)bar.append(button(sm.phaseOnly?t(a,'展开全专题（'+sm.totalPhases+' 幕）','Show all '+sm.totalPhases+' phases'):t(a,'仅看本幕','Current phase only'),'cj-link',()=>sm.toggle()));
        const routesOn=a.showSpecialRoutes!==false;
        const routeBtn=button(routesOn?t(a,'隐藏路线箭头','Hide route arrows'):t(a,'显示路线箭头','Show route arrows'),'cj-link'+(routesOn?' is-active':''),()=>{
          a.toggleSpecialRoutes();
          const on=a.showSpecialRoutes!==false;
          routeBtn.textContent=on?t(a,'隐藏路线箭头','Hide route arrows'):t(a,'显示路线箭头','Show route arrows');
          routeBtn.classList.toggle('is-active',on);
        });
        bar.append(routeBtn);
        bar.append(button(t(a,'专题总览馆 · '+specialMapsCatalog.length+' 幅','All '+specialMapsCatalog.length+' maps'),'cj-link',()=>showMapsHub(a)));
        lore.prepend(bar);
        if(p.stops?.some(e=>e.period))lore.append(el('small','cj-disclaimer',t(a,
          '注：公元前403年以前的春秋站点借用战国初年（前403年）底图展示。','Note: Spring & Autumn sites before 403 BCE use the earliest 403 BCE map background.')));
        lore.classList.remove('is-hidden');
        return;
      }
      const bar=el('div','cj-badge');
      bar.append(button(t(a,'保存人物卡','Save PNG'),'cj-link',()=>save(a,p)),
        button(t(a,'同图对照','Compare'),'cj-link',()=>gallery(a,'',p)));
      const items=forPerson(p);
      if(items.length) {
        const openCurrent=()=>{
          const current=a.activePerson.events[a.activePersonEventIdx];
          const exact=current&&items.find(r=>matchesStop(r,current));
          const nearest=items.reduce((best,cur)=>Math.abs(cur.year-a.year)<Math.abs(best.year-a.year)?cur:best,items[0]);
          read(a,p,exact||nearest);
        };
        lore.prepend(button(t(a,'按年精读','Readings')+' · '+items.length+' ›','cj-feature',openCurrent));
      }
      bar.append(button(t(a,'百科','Profile'),'cj-link',()=>biography(a,p)));
      lore.prepend(bar);
      const credit=portraits.get(p.key)?.credit;
      if(credit){
        const sourceLink=cite(a,credit,'图像出处');
        if(portraits.get(p.key).attribution)sourceLink.textContent=portraits.get(p.key).attribution+' ↗';
        bar.append(sourceLink);
      }
      else if(portraits.get(p.key)?.sheet)bar.append(el('small','',t(a,'AI 示意 · 无肖像依据','AI illustration')));
      if(p.stops?.some(e=>e.period))lore.append(el('small','cj-disclaimer',t(a,
        '标为时期或籍贯的节点没有确年，地图年份仅用于选取底图。','Period and origin pins use a map year only to choose the background.')));
      lore.append(el('small','cj-disclaimer',note(a)));
      lore.classList.remove('is-hidden');
    }
  };
  window.addEventListener('DOMContentLoaded',async()=>{
    const a=window.atlasApp;
    if(a.locale==='en'&&typeof a._ensureEnglishLocale==='function')await a._ensureEnglishLocale();
    window.atlasPeople.nav(a);
    const params=new URLSearchParams(location.search);
    const selected=readings.find(r=>r.person+'-'+r.year===params.get('reading'));
    const entry=byKey.get(params.get('bio'));
    const v=volumes.find(v=>v.id===params.get('volume'));
    const work=params.get('poem');
    const defence=defenceYears.indexOf(Number(params.get('defence')));
    const topicKeys=k=>{
      const m=chronicleMeta[k];
      if(m.calendar)return Array.from({length:12},(_,i)=>String(i+1));
      if(m.years)return m.years.map(String);
      return Object.keys(m.tabs||{});
    };
    const topic=Object.keys(chronicleMeta).find(key=>params.has(key)&&topicKeys(key).includes(params.get(key)));
    if(params.has('maps'))showMapsHub(a,params.get('maps')==='1'?'':params.get('maps'));
    else if(topic)chronicle(a,topic,topicKeys(topic).indexOf(params.get(topic)),Number(params.get('stop'))-1);
    else if(defence>=0)voyageMap(a,defence+1,true);
    else if(/^[1-7]$/.test(params.get('voyage')))voyageMap(a,Number(params.get('voyage')));
    else if(['1','coverage'].includes(params.get('moment')))moment(a,a.year,params.get('moment')==='coverage');
    else if(work&&Object.hasOwn(works,work))showText(a,work);
    else if(v)showVolume(a,v.paths[Number(params.get('route'))-1]||v.paths[0],params.get('world'));
    else if(selected) read(a,byKey.get(selected.person),selected);
    else if(entry) biography(a,entry);
    else if (params.get('people') === '1') gallery(a,'',null,params.get('find')||'',null,params.get('domain')||'');
  });
})();
