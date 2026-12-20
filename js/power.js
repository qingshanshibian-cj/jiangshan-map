// Reading periods are editorial waypoints, never numerical estimates of state power.
// Court intervals come from ruler_data, contemporary events and map phases from map_data.
(() => {
  const chapters={
    秦国:[[-403,'西陲秦国','地图从战国初年展开，秦与魏争夺河西。'],[-356,'商鞅变法','秦孝公用商鞅，调整户籍、耕战和军功奖赏。'],[-260,'长平之战','秦赵决战之后，秦继续向东方推进。'],[-230,'兼并六国','从灭韩到灭齐，诸侯国的疆界相继消失。']],
    秦:[[-221,'郡县一统','秦王政称皇帝，推行郡县制，统一文字与度量衡。'],[-210,'沙丘易主','始皇死后，胡亥继位，次年陈胜、吴广起兵。'],[-207,'秦廷瓦解','巨鹿之战后，刘邦进逼关中，子婴出降。']],
    西汉:[[-202,'汉初休养','楚汉战争结束后，朝廷需要恢复生产，也要处理诸侯王与中央的关系。'],[-180,'文景之治','文景两朝减轻赋役。景帝时七国之乱，暴露出诸侯与朝廷的冲突。'],[-141,'武帝拓边','对匈奴的长期战争与河西经营，伴随财政制度的调整。'],[-74,'昭宣之际','霍光主持废立，宣帝即位。其后西域都护设置，汉在西域的经营有了常设机构。'],[-33,'外戚与政局','元帝去世，成帝即位。王氏外戚势力渐长，最终王莽代汉。']],
    东汉:[[25,'光武重建','刘秀在河北称帝，建都洛阳，逐步平定各地割据势力。'],[57,'明章之治','明、章两朝经营西域，治理黄河，洛阳成为政治中心。'],[166,'党锢之祸','朝廷禁锢士人，宦官与士人之间的冲突加深。'],[184,'州郡拥兵','黄巾起事后，各地募兵镇压，地方军事势力增长。'],[196,'迎帝都许','曹操迎献帝至许。汉朝名号仍在，号令天下的权力已经转移。']],
    北魏:[[386,'代北兴起','拓跋珪重建政权，后来定都平城。'],[439,'统一北方','北魏灭北凉，结束北方长期割据。'],[485,'均田与迁都','均田令颁行，孝文帝随后迁都洛阳，进一步改变朝廷制度。'],[523,'六镇动荡','北方军镇起事，朝政逐渐为军事强人左右，最终分裂为东魏与西魏。']],
    隋:[[581,'隋代北周','杨坚建隋，继承北周在北方的统治。'],[589,'南北统一','隋军攻入建康，陈亡，南北重归统一。'],[605,'运河与东都','营建东都、开凿运河，连接南北的工程也带来沉重徭役。'],[612,'兵役与民变','远征高句丽消耗人力物力，各地起兵，隋廷失去对地方的控制。']],
    唐:[[618,'建唐','李渊在长安称帝。唐军逐步击败割据势力，确立统治。'],[627,'贞观之治','李世民于上年即位。贞观朝重视纳谏、整顿吏治，并向北拓展。'],[690,'武周更替','武曌改国号为周。705 年神龙政变后，唐中宗复位。'],[713,'开元盛世','玄宗掌握朝政后整顿官僚与财政。边地节度使逐渐掌握重兵。'],[755,'安史之乱','范阳起兵，洛阳、长安相继失守。战乱平定后，朝廷仍须应对藩镇割据。'],[780,'税制与藩镇','两税法改变赋税征收方式。宪宗一度削平强藩，淮西之役是重要转折。'],[875,'唐末离乱','王仙芝、黄巢起兵，各地军镇再度扩张。907 年朱温代唐。']],
    北宋:[[960,'收兵权','赵匡胤建宋后加强中央对军队的控制，陆续平定南方割据政权。'],[1004,'宋辽议和','澶渊议和之后，宋辽边境维持了较长时期的相对稳定。'],[1043,'庆历新政','范仲淹等从整顿吏治入手，改革在阻力中很快中止。'],[1069,'熙宁变法','神宗任用王安石，青苗、免役等新法相继推出，朝廷对新法的取舍几经反复。'],[1120,'联金与靖康','宋金相约攻辽。辽亡后金军南下，汴京失守，徽、钦二帝被俘。']],
    南宋:[[1127,'渡江立国','赵构在应天府即位，朝廷辗转南下，逐渐以临安为中心。'],[1141,'绍兴和议','宋金对峙的边界逐渐稳定，南宋得以休整。'],[1162,'孝宗朝','宋孝宗即位，尝试北伐，受挫后再度议和。'],[1234,'宋蒙交兵','金亡以后，宋与蒙古直接对峙，四川、荆襄成为重要战场。'],[1273,'襄阳失守','襄樊防线失守后，元军沿长江东下。临安陷落，宋廷残部退往海上。']],
    元:[[1271,'定国号','忽必烈定国号为大元。此时南宋仍在，直到崖山之战才告终。'],[1279,'南北归一','元廷通过行省等机构治理各地，漕运把江南粮食运往大都。'],[1323,'皇位之争','南坡之变后皇位几度易手，两都之战又把争端引向战场。'],[1351,'红巾军起','黄河治理与征发加剧矛盾，起事蔓延。1368 年元廷退出大都。']],
    明:[[1368,'洪武建制','朱元璋在应天称帝。北伐攻取大都，随后废中书省和丞相，六部直接对皇帝负责。'],[1399,'靖难与迁都','燕王朱棣起兵，夺位后经营北方。1421 年明廷正式迁都北京。'],[1424,'仁宣之治','仁宗、宣宗调整永乐时期的政策，减轻部分徭役，收缩海外用兵。'],[1449,'土木之变','英宗被俘，景帝即位，北京守住。八年后，英宗通过夺门之变复位。'],[1567,'隆万新政','隆庆年间开海、议和。万历初年张居正整顿吏治、清丈田亩，推广一条鞭法。'],[1619,'辽东危局','萨尔浒之败后辽东防线承压，内地又爆发大规模民变。1644 年北京失守，南方仍有明廷。']],
    '后金·清':[[1616,'后金兴起','努尔哈赤建后金。皇太极在盛京改国号为清。'],[1644,'入关与定鼎','清军入关，顺治帝迁都北京。统一战争仍持续多年。'],[1661,'康雍乾时期','三藩之乱平定，清廷加强对边疆的治理，雍正年间军机处逐渐形成。'],[1796,'嘉道之际','乾隆禅位，白莲教起义爆发。长期军事开支加重财政压力。'],[1840,'内忧外患','鸦片战争改变中外关系。太平天国战争中，地方督抚掌握更多军政资源。'],[1894,'甲午与变法','甲午战败后改革呼声高涨。戊戌变法受挫，清末新政又改动学制和官制。'],[1911,'帝制终结','武昌起义后多省宣布独立，1912 年清帝退位。']]
  };
  // Index events by their original map period so adjacent dynasties may share a year.
  const policy=new Set([-381,-356,-307,-246,-221,-167,-134,-118,-60,-8,69,123,485,494,605,608,610,627,702,733,780,961,997,1023,1043,1057,1069,1288,1307,1313,1380,1413,1421,1567,1581,1727,1729,1757,1865,1887,1898,1905]);
  const battles=new Set([-375,-353,-341,-316,-306,-300,-296,-286,-284,-279,-278,-260,-257,-256,-249,-241,-236,-230,-228,-225,-223,-222,-215,-209,-207,-204,-202,-200,-154,-133,-127,-121,-119,-111,-110,-109,-108,-100,-61,-36,17,23,36,43,89,91,107,177,184,198,200,208,211,214,215,219,222,225,228,234,238,244,255,263,264,272,279,280,291,299,301,303,304,311,316,322,328,329,347,350,352,354,356,369,370,376,383,395,404,408,410,413,417,427,431,436,439,450,469,507,523,529,537,546,548,553,554,573,577,589,612,615,617,621,630,635,640,648,657,663,668,670,727,744,747,751,755,756,757,763,764,786,790,817,848,868,875,881,895,923,925,945,947,954,955,958,959,963,965,971,975,979,986,1002,1041,1072,1104,1121,1125,1130,1134,1140,1161,1163,1207,1215,1227,1234,1235,1253,1259,1273,1276,1279,1281,1287,1328,1351,1354,1356,1358,1363,1367,1368,1369,1371,1382,1388,1399,1402,1449,1479,1513,1519,1550,1561,1592,1600,1619,1621,1626,1627,1643,1644,1645,1661,1673,1681,1683,1685,1696,1720,1724,1755,1759,1787,1792,1796,1813,1826,1840,1851,1860,1864,1876,1885,1894,1900,1911]);
  const ordinal=y=>y>0?y-1:y;
  const yearAt=n=>n>=0?n+1:n;
  function build(reigns,dynasties,court,minYear){
    const terms=reigns.filter(r=>r.court===court).sort((a,b)=>a.start-b.start);
    const start=Math.max(minYear,terms[0].start),end=Math.max(...terms.map(r=>r.end));
    // Include the interlude on the Tang axis without concealing the change of state.
    if(court==='唐')terms.push(...reigns.filter(r=>r.court==='武周'));
    terms.sort((a,b)=>a.start-b.start);
    const events=[];
    const phases=[];
    for(const d of dynasties){
      if(d.fromYear>end||d.toYear<start)continue;
      if(d.fromYear<1912)for(const m of d.milestones){
        if(m.year<start||m.year>end)continue;
        if(({280:'sanguo',420:'dongjin',960:'wudai',1279:'nansong',1368:'yuan'})[m.year]===d.key)continue;
        const kind=policy.has(m.year)?'policy':battles.has(m.year)?'war':'event';
        events.push({year:m.year,label:m.headline,kind,site:m.site});
      }
      let from=d.fromYear;
      for(const ph of d.phases){
        if(from<=end&&ph.until>start)phases.push({year:Math.max(start,from),snap:ph.snap});
        from=ph.until;
      }
    }
    if(court==='后金·清')events.push({year:1912,label:'清帝退位，清朝结束',kind:'event',site:'北京'});
    const rows=[...events,...terms.map(r=>({year:Math.max(start,r.start),label:r.title+(r.name==='—'||r.name===r.title?'':' · '+r.name),kind:'term',r}))].sort((a,b)=>a.year-b.year);
    return {start,end,terms,rows,phases,chapters:chapters[court]||[]};
  }
  function miniature(snap,label,project=([lon,lat])=>[(lon-60)*7,350-(lat-10)*7.7]){
    const canvas=document.createElement('canvas');
    canvas.width=600;
    canvas.height=360;
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',label);
    const ctx=canvas.getContext('2d');
    // Paired maps use the fixed default frame. The same-year map can zoom to its pins.
    for(const role of ['neighbor','main','rival','protectorate']){
      for(const p of snap.polities.filter(x=>x.role===role)){
        const {type,coordinates}=p.shape;
        const polygons=type==='Polygon'?[coordinates]:coordinates;
        ctx.fillStyle=role==='neighbor'?'#e1e8e9':p.tint||'#487590';
        ctx.strokeStyle='#fff';
        ctx.lineWidth=1.25;
        for(const polygon of polygons){
          ctx.beginPath();
          for(const ring of polygon){
            ring.forEach((point,i)=>{
              const [x,y]=project(point);
              if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
            });
            ctx.closePath();
          }
          ctx.fill('evenodd');
          ctx.stroke();
        }
      }
    }
    return canvas;
  }

  function mount({a,court,year,reigns,host,node,control,link,t,date,range,tree,book}){
    const zh=s=>a._zh(s);
    const {terms,start,end,rows,phases,chapters:guide}=build(reigns,a.dynasties,court,a.minYear);
    const first=ordinal(start),last=ordinal(end);
    const pct=y=>(ordinal(y)-first)*100/(last-first||1);
    const focus=node('div','power-focus');
    const stages=node('div','power-stages');
    const rail=node('div','power-rail');
    const lanes=node('div','power-lanes');
    const cursor=node('i','power-cursor');
    const slider=node('input','power-slider');
    slider.type='range';
    slider.min=first;
    slider.max=last;
    slider.setAttribute('aria-label',t('选择年份','Select year'));
    const ruler=node('div','power-years');
    const marks=new Set([start,yearAt(Math.round((first+last)/2)),end]);
    for(const y of marks)ruler.append(control(date(y),()=>choose(y),'power-mark'));
    const kinds={all:t('全部','All'),term:t('在位','Reigns'),policy:t('政制','Policy'),war:t('战事','War'),event:t('纪事','Events')};
    const bands=node('div','power-bands term');
    lanes.append(bands);
    for(const [i,r] of terms.entries()){
      const x=Math.max(start,r.start);
      const bar=control('',()=>choose(x),'power-bar');
      bar.title=zh(r.title)+' '+range(r.start,r.end);
      bar.setAttribute('aria-label',bar.title);
      bar.style.left=pct(x)+'%';
      bar.style.width=(pct(r.end)-pct(x))+'%';
      if(window.ATLAS_LINEAGE.regent(r)){
        bar.classList.add('power-regent');
        bar.style.background='#805781';
      }else bar.style.background=['#346481','#63919e','#487e89'][i%3];
      bands.append(bar);
    }
    for(const kind of ['policy','war','event']){
      const lane=node('div','power-track '+kind);
      for(const row of rows.filter(row=>row.kind===kind)){
        const dot=control('',()=>choose(row.year),'power-dot');
        dot.title=date(row.year)+' · '+zh(row.label);
        dot.setAttribute('aria-label',dot.title);
        dot.style.left=pct(row.year)+'%';
        lane.append(dot);
      }
      if(lane.childElementCount)lanes.append(lane);
    }
    lanes.append(cursor);
    const legend=node('div','power-legend');
    for(const kind of ['term','policy','war','event']){
      if(lanes.querySelector('.'+kind))legend.append(node('small',kind,kinds[kind]));
    }
    if(bands.querySelector('.power-regent'))legend.append(node('small','regency',t('临朝等','Regencies')));
    rail.append(legend,lanes,slider,ruler);
    const grid=node('div','power-grid');
    const left=node('div','power-left');
    const story=node('div','power-story');
    const maps=node('div','power-maps');
    const source=node('div','crown-links');
    source.append(link('https://zh.wikisource.org/wiki/'+book,'《'+book+'》'),
      link('https://www.chiculture.org.hk/tc/timeline-territories',t('历代与疆土','Dynasty reference')));
    const right=node('div','power-right');
    const filters=node('div','power-filters');
    const list=node('div','power-list');
    const items=rows.map(row=>{
      const b=control('',()=>{
        choose(row.year);
        host.scrollTop=0;
      },'power-row '+row.kind);
      b.append(node('strong','',date(row.year)),node('span','',zh(row.label)),
        node('small','',row.r?range(row.r.start,row.r.end):zh(row.site||'')));
      list.append(b);
      return {row,b};
    });
    let selected,compare,phaseIndex,pinned=false;
    const tabs=[];
    for(const [kind,label] of Object.entries(kinds)){
      if(kind!=='all'&&!rows.some(row=>row.kind===kind))continue;
      const tab=control(label,()=>apply(kind),'power-tab '+kind);
      tabs.push({tab,kind});
      filters.append(tab);
    }
    function highlight(){
      let closest,dist=Infinity;
      for(const {row,b} of items){
        const hit=row.r?row.r.start<=selected&&row.r.end>=selected:row.year===selected;
        b.setAttribute('aria-current',String(hit));
        const d=row.year===selected&&!row.r?-1:hit?0:Math.abs(ordinal(row.year)-ordinal(selected));
        if(!b.hidden&&d<dist){closest=b;dist=d;}
      }
      if(closest)list.scrollTop=closest.offsetTop-list.clientHeight*.24;
    }
    function apply(kind){
      for(const x of tabs)x.tab.setAttribute('aria-pressed',String(x.kind===kind));
      for(const {row,b} of items)b.hidden=kind!=='all'&&row.kind!==kind;
      for(const lane of lanes.children){
        lane.classList.toggle('is-dim',kind!=='all'&&!lane.classList.contains(kind)&&lane!==cursor);
      }
      highlight();
    }
    const stageButtons=guide.map(([y,label])=>{
      const b=control(zh(label),()=>choose(y),'power-stage');
      b.title=date(y);
      stages.append(b);
      return b;
    });
    function centerStage(){
      const current=stages.querySelector('[aria-pressed=true]');
      if(current)stages.scrollLeft=current.offsetLeft-(stages.clientWidth-current.offsetWidth)/2;
    }
    function draw(){
      if(!maps.isConnected)return;
      maps.replaceChildren();
      const entry=phases[phaseIndex];
      if(!a.snapshots[entry.snap]?.polities){
        maps.append(node('small','',t('疆域图尚未载入，可打开地图查阅。','Maps unavailable.')));
        return;
      }
      const pick=node('select','');
      pick.setAttribute('aria-label',t('对照疆域年份','Compare map year'));
      phases.forEach((ph,i)=>pick.add(new Option(date(ph.year),String(i))));
      pick.value=String(compare);
      pick.onchange=()=>{compare=Number(pick.value);pinned=true;draw()};
      const toolbar=node('div','power-map-head',t('同期疆域','Period maps'));
      if(phases.length>1)toolbar.append(node('small','',t('对照','Compare')),pick);
      maps.append(toolbar);
      const pair=node('div','power-pair');
      for(const y of phases.length>1?[phases[compare].year,selected]:[selected]){
        const d=a.dynasties[a._findDynastyIndex(y)];
        const snap=a.snapshots[a._resolveSnapKey(d,y)];
        if(!snap?.polities)continue;
        const b=control('',()=>go(y),'power-map');
        b.append(miniature(snap,zh(snap.caption)),node('span','',date(y)+' · '+zh(d.title)+' ↗'));
        b.title=zh(snap.caption);
        pair.append(b);
      }
      const names=node('div','power-key');
      names.append(node('small','power-key-title',date(selected)+t(' 年图例',' key')));
      for(const pol of a.snapshots[entry.snap].polities.filter(p=>p.role!=='neighbor').slice(0,5)){
        const name=node('small','',zh(pol.title));
        name.style.setProperty('--point',pol.tint);
        names.append(name);
      }
      maps.append(pair,names,node('small','',zh(a.snapshots[entry.snap].caption)),
        node('small','',t('同一视野的分期示意，含同期其他政权。点击小图回到地图。','Period maps share a frame and include contemporary states. Click to explore.')));
    }
    function go(y){
      host.closest('dialog').close();
      document.querySelector('.moment-book[open]')?.close();
      a.jumpToYear(y);
    }
    function choose(y){
      selected=Math.min(end,Math.max(start,y));
      host.dataset.powerYear=selected;
      slider.value=ordinal(selected);
      slider.setAttribute('aria-valuetext',date(selected));
      cursor.style.left=pct(selected)+'%';
      focus.replaceChildren(node('strong','',date(selected)+t(' 年','')));
      const active=terms.filter(r=>r.start<=selected&&r.end>=selected);
      for(const r of active){
        const b=control(zh(r.title)+(r.name==='—'||r.title===r.name?'':' '+zh(r.name))+' ›',()=>tree(r),'power-ruler');
        if(r.image){
          const img=node('img','');
          img.alt='';
          img.src='assets/rulers/'+r.image;
          b.prepend(img);
        }
        b.title=range(r.start,r.end)+t(' · 生平与世系',' · Biography and lineage');
        focus.append(b);
      }
      if(!active.length)focus.append(node('small','',t('本年无在位记录','No recorded reign')));
      const actions=node('div','power-actions');
      actions.append(control(t('看地图','Map'),()=>go(selected),'power-go'),
        control(t('山河共此时','Same year'),()=>{host.closest('dialog').close();window.atlasPeople.moment(a,selected)},'power-ruler'),
        link('?'+new URLSearchParams({power:court,year:selected}),t('分享链接','Permalink')));
      focus.append(actions);
      const idx=guide.findLastIndex(c=>c[0]<=selected);
      stageButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
      centerStage();
      story.replaceChildren();
      if(idx>=0){
        const [y,label,reading]=guide[idx];
        story.append(node('h3','',zh(label)+' · '+date(y)+t('年起',' onward')),node('p','',zh(reading)));
      }else if(active.length){
        const r=active.at(-1);
        story.append(node('h3','',zh(r.title)+' · '+range(r.start,r.end)),node('p','',zh(r.bio)));
      }
      for(const row of rows.filter(x=>!x.r&&x.year===selected)){
        story.append(node('p','power-now',date(selected)+' · '+zh(row.label)));
      }
      const next=phases.findLastIndex(ph=>ph.year<=selected);
      if(!pinned)compare=next>0?next-1:phases.length-1;
      phaseIndex=next;
      draw();
      highlight();
    }
    slider.oninput=()=>choose(yearAt(+slider.value));
    left.append(story,maps,source);
    right.append(filters,node('small','power-caption',t('同期大事含其他政权，交接年可见多位君主。','Events include other courts. Reigns can overlap.')),list);
    grid.append(left,right);
    host.replaceChildren(focus,stages,rail,grid);
    choose(year);
    apply('all');
    const refresh=()=>{if(focus.isConnected){draw();highlight();centerStage()}};
    requestAnimationFrame(refresh);
    a._ensureFullSnapshots().then(refresh,refresh);
  }
  window.ATLAS_POWER={build,ordinal,yearAt,mount,miniature};
})();
