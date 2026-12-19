// Accession and era changes are separate. A year may contain several courts and successions.
(() => {
  const { records, portraits, sources, lives } = window.ATLAS_RULERS;
  const reigns=records.map(([court,start,end,title,name,bio,image])=>({court,start,end,title,name,bio,image}));
  const courts=[...new Set(reigns.slice().sort((a,b)=>a.start-b.start).map(r=>r.court))];
  const at=year=>reigns.filter(r=>year>=r.start && year<=r.end);
  const dialog=document.createElement('dialog');
  dialog.className='cj-reader crown-book';
  dialog.setAttribute('aria-labelledby','crown-heading');
  dialog.onkeydown=e=>e.stopPropagation();
  document.body.append(dialog);
  const node=(tag,cls,value)=>{
    const n=document.createElement(tag);
    n.className=cls;
    if(value)n.textContent=value;
    return n;
  };
  const control=(label,action,cls='cj-link')=>{
    const b=node('button',cls,label);
    b.type='button';
    b.onclick=action;
    return b;
  };
  const link=(url,label)=>{
    const a=node('a','cj-cite',label+' ↗');
    a.href=url;
    a.target='_blank';
    a.rel='noopener noreferrer';
    return a;
  };
  const profileAliases={元宏:'北魏孝文帝',武曌:'武则天',玄烨:'康熙帝',弘历:'乾隆帝',胤禛:'雍正帝'};
  const aliases={福临:'顺治',玄烨:'康熙',胤禛:'雍正',弘历:'乾隆',颙琰:'嘉庆',旻宁:'道光',奕詝:'咸丰',载淳:'同治',载湉:'光绪',溥仪:'宣统',朱允炆:'建文',朱棣:'永乐',朱高炽:'洪熙',朱瞻基:'宣德',朱祁镇:'正统 天顺',朱祁钰:'景泰',朱见深:'成化',朱祐樘:'弘治',朱厚照:'正德',朱厚熜:'嘉靖',朱载坖:'隆庆',朱翊钧:'万历',朱常洛:'泰昌',朱由校:'天启',朱由检:'崇祯',朱元璋:'洪武',刘邦:'汉高祖',武曌:'武则天',赵构:'绍兴',李隆基:'开元 天宝',李世民:'贞观'};
  const courtTables={
    '南齐':'南北朝','刘宋':'南北朝','南梁':'南北朝','陈':'南北朝','西梁':'南北朝','北魏':'南北朝',
    '东魏':'南北朝','西魏':'南北朝','北齐':'南北朝','北周':'南北朝','武周':'唐朝','唐':'唐朝',
    '西晋':'晋朝','东晋':'晋朝','东汉':'汉朝','西汉':'汉朝','北宋':'宋朝','南宋':'宋朝',
    '宋':'宋朝','明':'明朝','南明':'明朝','后金·清':'清朝','元':'元朝','蒙古':'元朝',
    '后梁':'五代十国','后唐':'五代十国','后晋':'五代十国','后汉':'五代十国','后周':'五代十国',
    '吴越':'五代十国','南唐':'五代十国','金':'金朝','秦国':'秦國','齐国':'齐国'
  };
  const tableFor=court=>['前蜀','杨吴','马楚','闽','南汉','荆南','后蜀','北汉'].includes(court)?
    'https://zh.wikipedia.org/wiki/五代十国君主列表':courtTables[court]?'https://zh.wikipedia.org/wiki/'+courtTables[court]+'君主列表':
    ['魏国','韩国','楚国','赵国','燕国','东周'].includes(court)?
      'https://zh.wikisource.org/wiki/史記_(維基文庫點校本)/卷016':'https://en.wikipedia.org/wiki/List_of_Chinese_monarchs';

  function open(a){
    a.stopAutoplay();
    const t=(zh,en)=>a.locale==='en'?en:a._zh(zh);
    const date=y=>y<0?t('前'+(-y),(-y)+' BCE'):String(y);
    const range=(x,y)=>date(x)+(x===y?'':' — '+date(y))+t('年','');
    const year=a.year;
    const active=at(year);
    const head=node('div','cj-head');
    const heading=node('h2','',range(year,year)+t(' · 在位君主',' · Rulers'));
    heading.id='crown-heading';
    const close=control('×',()=>dialog.close(),'cj-close');
    close.setAttribute('aria-label',t('关闭','Close'));
    head.append(heading,close);
    const tools=node('div','crown-tools');
    const search=node('input','');
    search.type='search';
    search.placeholder=t('搜姓名、庙号、年号','Search Chinese names or titles');
    search.setAttribute('aria-label',search.placeholder);
    const court=node('select','');
    court.setAttribute('aria-label',t('按政权查阅','Browse a court'));
    court.add(new Option(t('当年各政权','This year'),''));
    for(const value of courts)court.add(new Option(a._zh(value),value));
    tools.append(search,court);
    const body=node('div','cj-page crown-body');
    const note=node('small','crown-note',t(
      '按年列出在位、称制及部分监国者。交接年可见前后两任，改元有时在次年。年代以公元年或通行纪年标示，跨年时可能相差一年。分立时期选录主要政权。画像有传世摹本和后世想象，出处可查不代表相貌可考。',
      'Successions may share a year. Regnal eras can start later. Includes selected rival courts and regencies. Historical pictures may be later interpretations. Biographies are in Chinese.'));
    function showCourt(value){
      search.value='';
      court.value=value;
      render();
    }
    function card(r){
      const section=node('article','crown-card');
      const imageBox=node('div','crown-art');
      if(r.image){
        const file=portraits[r.image];
        const credit=link('https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file),
          t(r.name==='溥仪'?'照片出处':'画像出处','Image source'));
        const img=node('img','');
        img.src='assets/rulers/'+r.image;
        img.loading='lazy';
        img.alt=a._zh(r.title+' '+r.name);
        credit.title='Wikimedia Commons · '+file;
        credit.prepend(img);
        imageBox.append(credit);
        const detail={
          '173.jpg':'约1850年绘本','115.jpg':'明人绘像','104.jpg':'《绣像铁冠图》',
          '174.jpg':'《历代帝王图》局部','175.jpg':'《历代帝王图》局部','6.png':'《唐后行从图》局部',
          '50.png':'《佛郎国献马图》局部'
        }[r.image];
        if(detail)imageBox.append(node('small','',a._zh(detail)));
      }else{
        const stamp=node('span','crown-seal',a._zh(r.title.slice(-2)));
        stamp.setAttribute('aria-hidden','true');
        imageBox.append(stamp,node('small','',t('暂无可靠画像依据','No verified image')));
      }
      const copy=node('div','crown-copy');
      const label=node('h3','',a._zh(r.title));
      if(r.name!=='—'&&r.title!==r.name)label.append(node('span','',a._zh(r.name)));
      const kind=/临朝|称制|监国|听政|训政/.test(r.title)||r.name==='刘婴'?t('纪事','Period'):t('在位','Reign');
      copy.append(control(a._zh(r.court)+' ›',()=>showCourt(r.court),'crown-court'),label,
        node('strong','',kind+' '+range(r.start,r.end)));
      if(['刘邦','李世民','铁木真'].includes(r.name))copy.append(node('small','',t('生年有异说','Birth year disputed')));
      if(lives[r.name])copy.append(node('small','',t('生卒 ','Life ')+range(...lives[r.name])));
      const text=node('p','',a._zh(r.bio));
      text.lang=a.locale==='zh-tw'?'zh-Hant':'zh-Hans';
      copy.append(text);
      const actions=node('div','crown-links');
      const book=sources[r.court];
      actions.append(link('https://zh.wikisource.org/wiki/'+book,'《'+book+'》'),
        link(tableFor(r.court),t('核对年表','Chronology')));
      if(['明','后金·清'].includes(r.court))actions.append(link(
        'https://www.dpm.org.cn/court/'+(r.name==='朱由检'?'lineage/226246.html':'lineages.html'),t('故宫世系','Palace Museum')));
      const profile=window.ATLAS_LORE_DATA.PERSON_PROFILES.find(p=>
        !p.isRelic && (p.zh===r.name||p.zh===r.title||p.zh===profileAliases[r.name]));
      if(profile)actions.append(link('?bio='+profile.key,t('人物百科','Full profile')));
      const yearOnMap=Math.max(a.minYear,r.start);
      actions.append(link('?year='+yearOnMap,t('地图 · ','Map · ')+date(yearOnMap)));
      copy.append(actions);
      section.append(imageBox,copy);
      return section;
    }
    function render(){
      const q=a._toHans(search.value.trim());
      const exact=q&&reigns.filter(r=>r.title===q||r.name===q||aliases[r.name]?.split(' ').includes(q));
      const matches=exact.length?exact:q?reigns.filter(r=>[r.title,r.name,r.court,aliases[r.name],r.bio].some(v=>v?.includes(q))):
        court.value?reigns.filter(r=>r.court===court.value):active;
      const list=matches.slice().sort((x,y)=>x.start-y.start);
      heading.textContent=(q?t('查找君主','Search'):court.value?a._zh(court.value):range(year,year))+
        t(' · '+list.length+' 条纪事',' · '+list.length+' records');
      body.replaceChildren(note);
      if(!list.length)body.append(node('p','',t('未找到记录，可换用姓名或选择政权。','No matches. Try a name or select a court.')));
      body.append(...list.map(card));
      body.scrollTop=0;
    }
    court.onchange=()=>showCourt(court.value);
    search.oninput=()=>{court.value='';render()};
    dialog.replaceChildren(head,tools,body);
    render();
    if(!dialog.open)dialog.showModal();
    close.focus();
  }
  function update(a){
    const button=document.getElementById('crown-open');
    const side=document.getElementById('crown-side');
    const visible=a.year>=-403 && a.year<=1912;
    const labels=visible?at(a.year).map(r=>a._zh(r.title)):[];
    for(const b of [button,side]){
      if(!b)continue;
      b.hidden=!visible;
      if(!visible)continue;
      const en=a.locale==='en';
      const caption=en?'Rulers':a._zh('君主');
      b.textContent=b===side?caption+' · '+labels.join(' / ')+' ›':caption+' ›';
      b.title=labels.join(' / ');
      b.setAttribute('aria-label',caption+' · '+b.title);
      b.onclick=e=>{e.stopPropagation();open(a)};
    }
  }
  dialog.onclose=()=>{
    const url=new URL(location.href);
    if(!url.searchParams.has('rulers'))return;
    url.searchParams.delete('rulers');
    history.replaceState(history.state,'',url);
  };
  window.atlasRulers={open,update};
  window.addEventListener('DOMContentLoaded',()=>{
    const a=window.atlasApp;
    update(a);
    if(new URLSearchParams(location.search).get('rulers')==='1')open(a);
  });
})();
