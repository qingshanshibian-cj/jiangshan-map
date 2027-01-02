// Run with node scripts/validate_encyclopedia.cjs. No network or browser required.
const assert = require('node:assert/strict');
global.window = {};
require('../js/lore_data.js');
require('../js/qunying.js');
require('../js/map_data.js');
require('../js/encyclopedia.js');
require('../js/readings.js');
require('../js/phase_two.js');
require('../js/northern_song.js');
require('../js/tang_poets.js');
require('../js/three_kingdoms.js');
require('../js/han_silkroad.js');
require('../js/southern_song.js');
require('../js/ming.js');
require('../js/late_qing.js');
require('../js/women.js');
require('../js/verse.js');
const people = new Map(window.ATLAS_LORE_DATA.PERSON_PROFILES.filter(p=>!p.isRelic).map(p=>[p.key,p]));
const yearCheck = (key,y) => {
  const person=people.get(key);
  assert(person, 'Missing person '+key);
  assert(Number.isInteger(y) && y!==0 && y>=person.span[0] && y<=person.span[1],key+' '+y);
};
const link = url => assert.equal(new URL(url).protocol,'https:');
const ids=new Set();
for(const r of window.ATLAS_READINGS) {
  const id=r.person+'-'+r.year;
  assert(!ids.has(id),'Duplicate reading URL '+id);
  ids.add(id);
  yearCheck(r.person,r.year);
  if(r.anchor)yearCheck(r.person,r.anchor);
  for(const k of ['title','en','lead','body','bodyEn'])assert(r[k]?.trim(),id+' '+k);
  assert(['史','诗','文','政','科','旅'].includes(r.kind));
  link(r.url);
  if(r.extraUrl)link(r.extraUrl);
}
for(const key of people.keys())assert(window.ATLAS_READINGS.some(r=>r.person===key), 'Missing reading '+key);
const bios=window.ATLAS_READINGS.filter(r=>r.bio);
assert(new Set(bios.map(r=>r.person)).size>=90);
for(const r of bios){
  assert(r.bio.trim().length>=35 && r.body.trim().length>=45 && r.siteHint?.trim(),r.person);
  if(r.dates)assert(r.dates.length===2 && r.dates.every(s=>s.trim()),r.person);
}
const assigned=new Set();
const volumes=[window.ATLAS_SONG,window.ATLAS_TANG,window.ATLAS_KINGDOMS,window.ATLAS_HAN,window.ATLAS_NANSONG,window.ATLAS_MING,window.ATLAS_QING,window.ATLAS_WOMEN,window.ATLAS_QUNYING];
const covered=new Set(bios.map(b=>b.person));
const standaloneBios=window.ATLAS_BIOS||[];
const standaloneKeys=new Set();
for(const b of standaloneBios){
  assert(people.has(b.person) && !standaloneKeys.has(b.person),b.person);
  standaloneKeys.add(b.person);
  assert(b.lead && b.question && b.note && b.noteEn && b.bioEn && b.bio.trim().length>=70,b.person);
  assert(!/[\u4e00-\u9fa5]/.test(b.bioEn) && !/[\u4e00-\u9fa5]/.test(b.noteEn),b.person+' en CJK');
  if(b.dates)assert(b.dates.length===2 && b.dates.every(s=>s.trim()),b.person);
  link(b.url);link(b.extraUrl);
  covered.add(b.person);
}
for(const volume of volumes){
  const peopleInVolume=new Set(volume.bios.map(b=>b.person));
  assert.equal(peopleInVolume.size,volume.bios.length);
  for(const b of volume.bios){
    assert(people.has(b.person) && b.question && b.note && b.noteEn && b.bioEn && b.bio.length>=70,b.person);
    assert(!/[\u4e00-\u9fa5]/.test(b.bioEn) && !/[\u4e00-\u9fa5]/.test(b.noteEn),b.person+' en CJK');
    covered.add(b.person);
    assert(volume.paths.some(path=>path.keys.some(k=>k.startsWith(b.person+"-"))),b.person);
    link(b.url);link(b.extraUrl);
  }
  assert.equal(volume.parallels.length,volume.paths.length);
  volume.parallels.forEach((pair,i)=>{
    if(volume===window.ATLAS_QUNYING){
      assert.equal(pair.notes.length,2);
      for(const item of pair.notes){
        assert(volume.paths[i].keys.includes(item.key)&&item.summary&&item.summaryEn);
        link(item.url);
      }
      return;
    }
    assert.equal(pair.quotes.length,2);
    for(const q of pair.quotes){
      assert(volume.paths[i].keys.includes(q.key) && q.caption && q.quote,q.key);
      link(q.url);
    }
  });
  for(const path of volume.paths){
    assert(path.keys.length>=2 && path.title && path.en);
    let year=-Infinity;
    for(const key of path.keys){
      assert(ids.has(key) && !assigned.has(key),key);
      assigned.add(key);
      const sep=key.indexOf('-');
      const person=key.slice(0,sep),y=key.slice(sep+1);
      assert(peopleInVolume.has(person) && Number.isInteger(+y) && +y>=year,key);
      if(volume.eras)assert(volume.eras[y],'Missing reign label '+key);
      year=+y;
    }
  }
}
for(const r of window.ATLAS_READINGS.filter(r=>r.check)){
  assert(assigned.has(r.person+'-'+r.year));
  const profile=people.get(r.person);
  const landmarks=window.ATLAS_LORE_DATA.PLACE_LANDMARK_EVENTS
    .filter(e=>e.zh.includes(profile.zh) && (!profile.journeyKey || e.datedReading));
  const milestones=window.DYNASTY_DATA.flatMap(d=>d.milestones).filter(e=>e.headline.includes(profile.zh));
  const stops=window.ATLAS_LORE_DATA.HISTORICAL_JOURNEYS.find(j=>j.key===profile.journeyKey)?.stops||[];
  const matches=[...landmarks,...milestones,...stops].filter(e=>e.year===(r.anchor??r.year) && (e.site||e.ancientZh||'').includes(r.siteHint));
  assert.equal(matches.length,1,r.title);
}
assert.equal(covered.size,people.size,'Expected 100% biography coverage across all figures');
console.log('Biographies:',covered.size,'Volumes:',volumes.length,'chapters:',assigned.size);
for(const [title,p] of Object.entries(window.ATLAS_POEMS)){
  assert(window.ATLAS_READINGS.some(r=>r.kind==='诗'&&r.title===title),title);
  assert.equal(p.lines.length,p.notes.length,title);
  link(p.source);
}
for(const c of window.ATLAS_CONNECTIONS){
  assert(c.who.length>=2 && new Set(c.who).size===c.who.length);
  c.who.forEach(key=>yearCheck(key,c.year));
  link(c.url);
}
console.log('Validated', people.size,'profiles,',ids.size,'readings,',Object.keys(window.ATLAS_POEMS).length,'poems,',window.ATLAS_CONNECTIONS.length,'connections.');
const third=window.ATLAS_KINGDOMS;
for(const v of [third,window.ATLAS_HAN,window.ATLAS_NANSONG,window.ATLAS_MING,window.ATLAS_QING,window.ATLAS_WOMEN]){
  const stops=new Set(v.paths.flatMap(path=>path.keys));
  for(const key of stops)assert(v.contexts[key]?.length===2,key);
  for(const [key,entry] of Object.entries(v.comparisons)){
    assert(stops.has(key) && entry.title && entry.en && entry.layers.length>=2,key);
    entry.layers.forEach((layer,i)=>{
      assert(layer.body && layer.bodyEn && layer.label,key);
      if(v!==third)assert(layer.labelEn,key);
      link(layer.url);
      if(v===third)assert.equal(decodeURI(layer.url).includes('三國演義'),i===entry.layers.length-1,key);
    });
  }
}

const {works,forReading,forCitation}=window.ATLAS_TEXTS;
const poetry=window.ATLAS_READINGS.filter(r=>r.kind==='诗');
for(const r of poetry)assert(forReading(r).length,r.title);
for(const r of window.ATLAS_READINGS)
  for(const title of forReading(r))assert(works[title],title);
for(const [title,w] of Object.entries(works)){
  link(w.source);
  if(w.notes)assert.equal(w.notes.length,w.lines.length,title);
  assert(w.author && w.lines.length && w.lines.every(line=>line.trim()&&!/…|取自“|公有领域/.test(line)),title);
}
for(const [title,n] of Object.entries({
  '赴戍登程口占示家人二首':112,'琵琶行':616,'长恨歌':840,'正气歌':300,'寄李十二白二十韵':200,
  '水调歌头·明月几时有':95,'永遇乐·京口北固亭怀古':104,'早发白帝城':28,'春望':40
}))assert.equal(works[title].lines.join('').match(/\p{Script=Han}/gu).length,n,title);
assert(works['琵琶行'].preface.includes('六百一十六言'));
assert.equal(forCitation('劝君更尽一杯酒，西出阳关无故人。'),'送元二使安西');
assert.equal(works['蜀道难'].lines.at(-1),'侧身西望长咨嗟！');
console.log('Checked',Object.keys(works).length,'texts and',poetry.length,'poetry readings.');

// Each selector entry must open a chapter, and every chapter must have a world source.
const qing=window.ATLAS_QING;
const years=new Set(qing.paths.flatMap(route=>route.keys.map(k=>k.split('-')[1])));
assert.deepEqual(new Set(Object.keys(qing.world)),years);
for(const [y,entry] of Object.entries(qing.world)){
  assert(entry.length===5 && entry.every(s=>s.trim()),y);
  assert(!/[一-鿿]/.test(entry[1]+entry[3]),y);
  link(entry[4]);
}
for(const pair of qing.parallels)for(const q of pair.quotes){
  const title=forCitation(q.caption);
  if(title)assert(works[title].lines.join('').includes(q.quote),q.caption);
}
const pin=(person,year)=>window.ATLAS_READINGS.find(r=>r.person===person && r.year===year).siteHint;
assert.equal(pin('linzexu',1842),'西安');
assert.equal(pin('lihongzhang',1895),'马关');
assert.equal(pin('zuozongtang',1876),'迪化');
console.log('World chronology:',years.size,'years.');

const women=window.ATLAS_WOMEN;
const womenKeys=women.paths.flatMap(p=>p.keys);
assert.equal(women.bios.length,8);
assert.equal(women.paths.length,7);
assert.equal(womenKeys.length,21);
const womenTexts=new Set();
for(const key of womenKeys){
  const reading=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===key);
  const landmarks=window.ATLAS_LORE_DATA.PLACE_LANDMARK_EVENTS.filter(e=>
    e.persons?.includes(reading.person) && e.year===reading.year && e.site.includes(reading.siteHint));
  assert.equal(landmarks.length,1,key);
  assert(women.contexts[key].every(Boolean),key);
  if(reading.kind==='诗'||reading.kind==='文')assert(forReading(reading).length,key);
  forReading(reading).forEach(t=>womenTexts.add(t));
}
assert.equal(womenTexts.size,13);
for(const q of women.parallels.flatMap(p=>p.quotes)){
  const t=forCitation(q.caption);
  if(t)assert(womenTexts.has(t)&&works[t].lines.join('').includes(q.quote),q.caption);
}
assert.equal(works['悲愤诗·其二'].lines.length,18);
assert(works['金石录后序'].lines.at(-1).endsWith('易安室题。'));
assert(works['中国女报发刊词'].lines.at(-1).endsWith('吾愿与同胞共勉之！'));

// Ruler chronology is independent of the map's era-name spans.
require('../js/ruler_data.js');
const royal=window.ATLAS_RULERS;
const rulerFiles=new Set();
const tenures=new Set();
for(const [court,start,end,title,name,bio,asset] of royal.records){
  const key=[court,start,title,name].join('/');
  assert(!tenures.has(key),key);
  tenures.add(key);
  assert(royal.sources[court]&&title&&name&&bio.length>=18,key);
  assert(Number.isInteger(start)&&Number.isInteger(end)&&start&&end&&start<=end,key);
  const life=royal.lives[name];
  if(life)assert(life[0]<=start&&life[1]>=end,key);
  if(asset){
    assert(royal.portraits[asset] && /^\d+\.(jpg|png|gif)$/.test(asset),key);
    assert(require('node:fs').statSync(__dirname+'/../assets/rulers/'+asset).size>0,key);
    rulerFiles.add(asset);
  }
}
assert.equal(rulerFiles.size,Object.keys(royal.portraits).length);
const atYear=y=>royal.records.filter(([,start,end])=>start<=y&&y<=end);
for(let y=-403;y<=1912;y++)if(y)assert(atYear(y).length,'Rulers missing '+y);
for(const [year,names] of [[-403,['姬午','魏斯']], [383,['苻坚','司马曜']], [1639,['朱由检','皇太极']], [1900,['慈禧','载湉']]]){
  for(const name of names)assert(atYear(year).some(r=>r[4]===name),name);
}
assert.equal(atYear(1620).filter(r=>r[0]==='明').length,3);
assert.equal(atYear(1453).some(r=>r[4]==='朱祁镇'),false);
assert.equal(atYear(1913).length,0);
console.log('Rulers:',tenures.size,'periods,',Object.keys(royal.sources).length,'groups,',rulerFiles.size,'sourced images');

require('../js/lineage.js');
const lineage=window.ATLAS_LINEAGE;
const reignData=royal.records.map(([court,start,end,title,name])=>({court,start,end,title,name}));
const family=court=>lineage.build(reignData,court);
let individuals=0,relatives=0,edges=0;
for(const court of new Set(reignData.map(r=>r.court))){
  const g=family(court);
  if(g.group[0]!==court)continue;
  const visited=new Set();
  function visit(p){
    assert(!visited.has(p),p.id);
    visited.add(p);
    if(p.terms.length)individuals++;
    else {assert(p.children.length,p.id);relatives++;}
    for(const child of p.children){
      assert.equal(child.parent,p);
      edges++;
      visit(child);
    }
  }
  g.roots.forEach(visit);
  assert.equal(visited.size,g.people.size,court);
  for(const r of g.periods)assert(g.people.get(lineage.key(r)).terms.includes(r));
}
const mingTree=family('明').people;
assert.equal(mingTree.get('朱允炆').parent.id,'朱标');
assert.deepEqual(mingTree.get('朱祁镇').terms.map(r=>r.start),[1435,1457]);
assert.equal(lineage.relation(mingTree.get('朱允炆'),mingTree.get('朱棣')),'伯叔');
assert.equal(lineage.relation(mingTree.get('朱厚照'),mingTree.get('朱厚熜')),'堂兄弟');
assert.equal(family('后金·清').people.get('溥仪').parent.id,'载沣');
assert.equal(family('南宋').people.get('赵昚').parent.id,'赵子偁');
assert.equal(family('唐').people.get('武曌').terms.filter(lineage.regent).length,1);
assert.equal(family('曹魏').people.get('曹芳').parent,null);
console.log('Lineage:',individuals,'main nodes,',relatives,'connecting relatives,',edges,'edges');
for(const [,,parent,child] of lineage.links){
  const court=reignData.find(r=>r.name===child).court;
  assert(family(court).people.has(parent),parent+' / '+child);
}

require('../js/power.js');
const power=window.ATLAS_POWER;
const graph=court=>power.build(reignData,window.DYNASTY_DATA,court,-403);
let chaptersCount=0;
for(const court of new Set(reignData.map(r=>r.court))){
  const {start,end,rows,phases,terms,chapters}=graph(court);
  chaptersCount+=chapters.length;
  assert.equal(phases[0].year,start,court);
  assert(terms.every(r=>rows.some(row=>row.r===r)),court);
  for(const [i,[year,label,copy]] of chapters.entries()){
    assert(year>=start&&year<=end&&label&&copy,court);
    assert(i===0?year===start:year>chapters[i-1][0],court);
  }
  for(const row of rows)assert(row.year&&row.year>=start&&row.year<=end&&row.label,court);
  for(let i=power.ordinal(start);i<=power.ordinal(end);i++){
    const y=power.yearAt(i);
    assert(y!==0&&power.ordinal(y)===i);
    const d=window.DYNASTY_DATA.findLast(x=>x.fromYear<=y);
    const ph=d.phases.find(x=>y<x.until)||d.phases.at(-1);
    assert.equal(phases.findLast(x=>x.year<=y).snap,ph.snap,court+' '+y);
  }
}
assert.equal(power.yearAt(power.ordinal(-1)+1),1);
assert(graph('唐').terms.some(r=>r.court==='武周'&&r.name==='武曌'));
assert(graph('唐').rows.some(row=>row.kind==='policy'&&row.year===780));
assert(graph('唐').rows.some(row=>row.kind==='war'&&row.year===755));
assert.equal(graph('明').terms.filter(r=>r.name==='朱祁镇').length,2);
assert(graph('后金·清').rows.some(row=>row.year===1912&&row.label.includes('退位')));
console.log('Power timeline:',chaptersCount,'reading periods across',Object.keys(royal.sources).length,'court timelines');

require('../js/same_time.js');
const moment=window.ATLAS_MOMENT;
const parallels={...window.ATLAS_QING.world,...moment.world};
assert.equal(Object.keys(parallels).length,Object.keys(window.ATLAS_QING.world).length+Object.keys(moment.world).length);
for(const [y,entry] of Object.entries(parallels)){
  assert(+y&&Number.isInteger(+y)&&+y>=-403&&+y<=2027);
  assert.equal(entry.length,5);
  assert(entry.every(Boolean));
  link(entry[4]);
}
const sampleIndex=moment.index([{key:'a'}],new Map([['a',[{year:1},{year:1},{year:2}]]]),
  [{year:1,person:'a'}],[{year:1,who:['a','b']}]);
assert.deepEqual([...sampleIndex.get(1)],['a','b']);
const sampleStats=moment.coverage([{key:'a',fromYear:-3,toYear:2},{key:'b',fromYear:2,toYear:3}],[],sampleIndex);
assert.deepEqual(sampleStats.map(s=>[s.count,s.total,s.peak,s.longest]),[[1,4,1,3],[1,2,2,1]]);
const fullStats=moment.coverage(window.DYNASTY_DATA,[...people.values()],new Map());
const early=[...people.values()].filter(p=>p.dynastyKey==='chunqiu');
assert.equal(early.length,30);
assert(early.every(p=>p.siteMap&&p.stops.every(e=>e.year < -403)));
assert.equal(fullStats.reduce((n,s)=>n+s.size,early.length),people.size);
assert.equal(fullStats.reduce((n,s)=>n+s.total,0),2430);
console.log('Same year:',Object.keys(parallels).length,'world years,',fullStats.length,'coverage periods');
assert.equal(Object.keys(parallels).length,60);
assert.equal(Object.keys(works).length,205);

// New reading routes must use the same dated stops as the portrait map.
const nine=window.ATLAS_QUNYING;
assert.equal(nine.paths.length,175);
assert.equal(nine.bios.length,580);
const locs=nine.bios.flatMap(({person})=>{
  const p=people.get(person);
  const portrait=nine.portraits[person];
  const [x,y,len,width,height]=portrait.crop;
  assert(x>=0&&y>=0&&len>0&&x+len<=width&&y+len<=height,person);
  if(portrait.file)assert(royal.portraits[portrait.file],person);
  else {
    const img=portrait.asset||(portrait.sheet?'qunying'+(portrait.sheet===true?'':portrait.sheet)+'.png':person+'.'+(portrait.ext||'jpg'));
    assert(portrait.sheet||portrait.source,person);
    assert(require('node:fs').statSync(__dirname+'/../assets/people/'+img).size>0,img);
  }
  assert(p.stops.length>=3,person);
  for(const [i,st] of p.stops.entries()){
    yearCheck(person,st.year);
    assert(!i||p.stops[i-1].year<=st.year,person);
    assert(st.coord.every(Number.isFinite)&&st.ancientEn&&st.descEn&&st.titleEn,person);
  }
  for(const r of nine.readings.filter(r=>r.person===person)){
    assert(nine.contexts[person+'-'+r.year].every(Boolean));
    assert.equal(p.stops.filter(e=>e.year===r.year&&e.ancientZh===r.siteHint).length,1,person);
  }
  return p.stops;
});
assert(people.get('faxian').stops.find(st=>st.year===412).skipInbound);
assert(people.get('simayan').stops.find(st=>st.year===280).eventOnly);
assert(people.get('caopi').stops.find(st=>st.year===220).coord[1]<34);
for(const [title,n] of [['秦风·无衣',60],['悲愁歌',48],['咏史诗',80],['四愁诗',196],['拟行路难·其四',50],['晚登三山还望京邑',70],['怨诗',40],['咏怀·夜中不能寐',40],['七步诗',30],['登池上楼',110],['寄王琳',20]]){
  assert.equal(works[title].lines.join('').match(/\p{Script=Han}/gu).length,n,title);
}
console.log('Volume IX:',locs.length,'map stops,',nine.readings.length,'chapters');
for(const [n,start] of nine.parts.entries()){
  const end=nine.parts[n+1];
  const inRoutes=nine.paths.slice(start.route,end?.route).flatMap(path=>path.keys.map(k=>k.split('-')[0]));
  assert.deepEqual([...new Set(inRoutes)].sort(),nine.bios.slice(start.portrait,end?.portrait).map(b=>b.person).sort());
}
const stopAt=(key,year)=>people.get(key).stops.find(e=>e.year===year);
assert(stopAt('xunyu',200).eventOnly);
assert(stopAt('wangrong',280).eventOnly);
assert.deepEqual(stopAt('gaohuan',537).coord,stopAt('yuwentai',537).coord);
assert.equal(new Set(['taokan','wenjiao','chijian'].map(k=>stopAt(k,328).ancientZh)).size,3);
assert.equal(nine.bios.filter(b=>nine.portraits[b.person].sheet).length,155);
// A map background is not evidence of an event in that year.
const laterBatches=nine.bios.slice(nine.parts[2].portrait).map(b=>people.get(b.person));
const datedIndex=moment.index(laterBatches,new Map(laterBatches.map(p=>[p.key,p.stops])),nine.readings,[]);
for(const p of laterBatches){
  for(const e of p.stops){
    if(e.period)assert(e.eventOnly&&e.period.length===2&&e.period.every(Boolean),p.key);
    assert.equal(!!datedIndex.get(e.year)?.has(p.key),p.stops.some(s=>s.year===e.year&&!s.period),p.key+' '+e.year);
  }
}
assert.equal(works['思旧赋'].lines.length,12);
assert(works['思旧赋'].preface.endsWith('故作赋云：'));
assert(works['酒德颂'].lines.at(-1).endsWith('螟蛉。'));
const sages=['jikang','ruanji','shantao','wangrong','xiangxiu','liuling','ruanxian'];
assert(sages.every(key=>nine.bios.some(b=>b.person===key)));
const hanPart=nine.parts.find(part=>part.han);
assert.equal(hanPart.route,14);
const hanLives=nine.bios.slice(hanPart.portrait,nine.parts[4].portrait).map(b=>b.person);
assert.equal(hanLives.length,12);
const hanChapters=nine.readings.filter(r=>hanLives.includes(r.person));
assert.equal(hanChapters.length,13);
assert.deepEqual(nine.paths[14].keys,['liuxijun--106','fengliao--53','jieyou--51']);
assert.deepEqual(nine.paths[17].keys.slice(-2),['zhangheng-132','zhangheng-136']);
assert.deepEqual(works['四愁诗'].breaks,[4,8,12]);
assert(works['四愁诗'].preface.endsWith('其辞曰：'));
assert(!datedIndex.get(-106)?.has('liuxijun'));
for(const key of ['jieyou','changhui','zhaochongguo'])assert(datedIndex.get(-72)?.has(key));
const statesPart=nine.parts.find(p=>p.states);
assert.equal(statesPart.route,18);
const statesKeys=nine.bios.slice(statesPart.portrait,nine.parts[5].portrait).map(b=>b.person);
assert.equal(statesKeys.length,12);
assert(statesKeys.every(k=>nine.portraits[k].source));
assert.deepEqual(nine.paths[21].keys,['yueyi--284','linxiangru--279','lianpo--279']);
assert.deepEqual(works['秦风·无衣'].breaks,[2,4]);
assert.deepEqual(works['秦风·无衣'].lines.map(s=>s.slice(-3)),['同袍。','同仇！','同泽。','偕作！','同裳。','偕行！']);
for(const key of ['linxiangru','lianpo'])assert(datedIndex.get(-279).has(key));
assert(stopAt('lianpo',-279).eventOnly);
assert(stopAt('sunwuqi',-506).eventOnly);
assert(people.get('zhuangzi').siteMap&&people.get('suqin').siteMap);
const qinHan=nine.parts.find(p=>p.qinHan);
assert.deepEqual([qinHan.route,qinHan.portrait],[22,66]);
const qinKeys=nine.bios.slice(qinHan.portrait,nine.parts[6].portrait).map(b=>b.person);
assert.equal(qinKeys.length,12);
assert.equal(nine.readings.filter(r=>qinKeys.includes(r.person)).length,14);
assert.deepEqual(nine.paths[25].keys,['pengyue--202','yingbu--202','yingbu--195','zhoubo--180']);
for(const [title,person,lines,count] of [['垓下歌','项羽',4,28],['大风歌','刘邦',3,23]]){
  assert(works[title].author.startsWith(person));
  assert.equal(works[title].lines.length,lines);
  assert.equal(works[title].lines.join('').match(/\p{Script=Han}/gu).length,count);
  const readers=window.ATLAS_READINGS.filter(r=>forReading(r).includes(title));
  assert.equal(readers.length,2);
  assert(readers.some(r=>people.get(r.person).zh===person));
}
assert.equal(nine.readings.find(r=>r.person==='yingbu'&&r.year===-195).siteHint,'沛县');
assert(people.get('yingbu').stops.find(e=>e.ancientZh==='沛县').eventOnly);
assert.deepEqual(people.get('zhanghan').stops.filter(e=>e.year===-207).map(e=>e.ancientZh),['巨鹿','洹水南岸']);
assert.deepEqual(stopAt('wuguang',-209).coord,window.DYNASTY_DATA.find(d=>d.key==='qin').milestones.find(m=>m.year===-209).coord);
assert(!datedIndex.get(-238)?.has('lvbuwei'));
assert(datedIndex.get(-237).has('lvbuwei'));

const tangPart=nine.parts.find(p=>p.tang);
assert.deepEqual([tangPart.route,tangPart.portrait],[26,78]);
const tangLives=nine.bios.slice(tangPart.portrait,nine.parts[7].portrait).map(b=>b.person);
assert.equal(tangLives.length,12);
assert.equal(nine.readings.filter(r=>tangLives.includes(r.person)).length,15);
for(const [title,n] of [['望月怀远',40],['逢入京使',28],['白雪歌送武判官归京',126],['哥舒歌',20]]){
  assert.equal(works[title].lines.join('').match(/\p{Script=Han}/gu).length,n,title);
  assert(nine.readings.some(r=>r.kind==='诗'&&r.title===title&&r.period),title);
}
assert(works['哥舒歌'].author.startsWith('西鄙人'));
for(const year of [749,754]){
  assert(!stopAt('censhen',year).eventOnly);
  assert(datedIndex.get(year).has('censhen'));
  assert(nine.readings.find(r=>r.person==='censhen'&&r.year===year).period);
}

const laterTang=nine.parts.find(p=>p.lateTang);
assert.deepEqual([laterTang.route,laterTang.portrait],[30,90]);
const laterKeys=nine.bios.slice(laterTang.portrait,nine.parts[8].portrait).map(b=>b.person);
assert.equal(laterKeys.length,12);
const lateReadings=nine.readings.filter(r=>laterKeys.includes(r.person));
assert.equal(lateReadings.length,16);
for(const title of ['滁州西涧','闻乐天授江州司马','泊秦淮','夜雨寄北','锦瑟','台城']){
  assert.equal(works[title].lines.join('').match(/\p{Script=Han}/gu).length,title==='锦瑟'?56:28,title);
  const poem=lateReadings.find(r=>r.title===title);
  assert.equal(works[title].author,people.get(poem.person).zh);
  assert.equal(!!poem.period,title!=='闻乐天授江州司马');
}
assert.equal(nine.paths[33].keys.at(-1),'weizhuang-907');

const fivePart=nine.parts.find(p=>p.five);
assert.deepEqual([fivePart.route,fivePart.portrait],[34,102]);
const fiveLives=nine.bios.slice(fivePart.portrait,nine.parts[9].portrait).map(b=>b.person);
assert.equal(fiveLives.length,12);
const fiveChapters=nine.readings.filter(r=>fiveLives.includes(r.person));
assert.equal(fiveChapters.length,18);
for(const [title,count,author] of [
  ['菩萨蛮·人人尽说江南好',44,'韦庄'],['摊破浣溪沙·手卷真珠上玉钩',48,'李璟'],
  ['摊破浣溪沙·菡萏香销翠叶残',48,'李璟'],['谒金门·风乍起',45,'冯延巳'],['鹊踏枝·谁道闲情抛弃久',60,'冯延巳']
]){
  const r=fiveChapters.find(r=>r.title===title);
  assert(r.period&&r.kind==='诗',title);
  assert.deepEqual(works[title].breaks,[2]);
  assert.equal(works[title].author,author);
  assert.equal(works[title].lines.join('').match(/\p{Script=Han}/gu).length,count,title);
}

const songPart=nine.parts.find(p=>p.songEra);
assert.deepEqual([songPart.route,songPart.portrait],[38,114]);
const songLives=nine.bios.slice(songPart.portrait,nine.parts[10].portrait).map(b=>b.person);
assert.equal(songLives.length,12);
const songChapters=nine.readings.filter(r=>songLives.includes(r.person));
assert.equal(songChapters.length,17);
assert.deepEqual(songChapters.filter(r=>r.kind==='诗').flatMap(forReading),[
  '浣溪沙·一曲新词酒一杯','清平乐·红笺小字','怀渑池寄子瞻兄','和子由渑池怀旧','登快阁','寄黄几复'
]);
for(const [title,count,author] of [
  ['浣溪沙·一曲新词酒一杯',42,'晏殊'],['清平乐·红笺小字',46,'晏殊'],
  ['怀渑池寄子瞻兄',56,'苏辙'],['和子由渑池怀旧',56,'苏轼'],['登快阁',56,'黄庭坚'],['寄黄几复',56,'黄庭坚']
]){
  assert.equal(works[title].author,author);
  assert.equal(works[title].lines.join('').match(/\p{Script=Han}/gu).length,count,title);
  if(author==='晏殊')assert(songChapters.find(r=>r.title===title).period);
}
assert.equal(songChapters.find(r=>r.person==='suzhe'&&r.year===1061).siteHint,'郑州');

const jingkangPart=nine.parts.find(p=>p.jingkang);
assert.deepEqual([jingkangPart.route,jingkangPart.portrait],[42,126]);
const jingkangLives=nine.bios.slice(jingkangPart.portrait,nine.parts[11].portrait).map(b=>b.person);
assert.equal(jingkangLives.length,12);
const jingkangReadings=nine.readings.filter(r=>jingkangLives.includes(r.person));
assert.equal(jingkangReadings.length,19);
const jingkangTexts=jingkangReadings.filter(r=>r.kind==='诗').flatMap(forReading);
assert.equal(jingkangTexts.length,6);
for(const [title,author,count,breaks,end] of [
  ['登岳阳楼二首','陈与义',112,[4],'诗到巴陵还未工。'],
  ['临江仙·夜登小阁忆洛中旧游','陈与义',60,[2],'渔唱起三更。'],
  ['六州歌头·长淮望断','张孝祥',143,[6],'有泪如倾。'],
  ['念奴娇·过洞庭','张孝祥',100,[4],'不知今夕何夕。'],
  ['州桥','范成大',28,[],'几时真有六军来？'],
  ['初入淮河四绝句','杨万里',112,[2,4,6],'一年一度到江南。']
]){
  assert(jingkangTexts.includes(title));
  const work=works[title];
  assert.equal(work.author,author);
  assert.deepEqual(work.breaks||[],breaks);
  assert.equal(work.lines.join('').match(/\p{Script=Han}/gu).length,count,title);
  assert(work.lines.at(-1).endsWith(end),title);
}
assert.equal(people.get('songqinzong').span[1],1156);
assert(stopAt('songxiaozong',1163).eventOnly);
assert.equal(jingkangReadings.find(r=>r.title==='州桥').siteHint,'开封');

const yashanPart=nine.parts.find(p=>p.yashan);
assert.deepEqual([yashanPart.route,yashanPart.portrait],[46,138]);
const yashanLives=nine.bios.slice(yashanPart.portrait,nine.parts[12].portrait).map(b=>b.person);
assert.equal(yashanLives.length,12);
const seaReadings=nine.readings.filter(r=>yashanLives.includes(r.person));
assert.equal(seaReadings.length,21);
const seaTexts=seaReadings.filter(r=>r.kind==='诗').flatMap(forReading);
assert.equal(seaTexts.length,5);
for(const [title,author,count,breaks,end] of [
  ['湖州歌九十八首·其六','汪元量',28,[],'目断东南四百州。'],
  ['望江南·幽州九日','汪元量',54,[3],'和泪捻琵琶。'],
  ['传言玉女·钱塘元夕','汪元量',74,[4],'画楼哀角。'],
  ['庆全庵桃花','谢枋得',28,[],'怕有渔郎来问津。'],
  ['武夷山中','谢枋得',28,[],'几生修得到梅花？']
]){
  assert(seaTexts.includes(title));
  const work=works[title];
  assert.equal(work.author,author);
  assert.deepEqual(work.breaks||[],breaks);
  assert.equal(work.lines.join('').match(/\p{Script=Han}/gu).length,count,title);
  assert(work.lines.at(-1).endsWith(end),title);
}
assert.equal(people.get('songduanzong').stops.at(-1).ancientZh,'硇洲');
assert.equal(people.get('songmodi').stops.at(-1).ancientZh,'崖山');
assert(stopAt('menggong',1239).eventOnly);
assert(people.get('wangyuanliang').stops.find(s=>s.year===1277).period);

// XIII. Literary map dates must remain outside the same-year index.
const yuanPart=nine.parts.find(p=>p.yuanRoads);
assert.deepEqual([yuanPart.route,yuanPart.portrait],[50,150]);
const yuanLives=nine.bios.slice(yuanPart.portrait,nine.parts[13]?.portrait).map(b=>b.person);
assert.equal(yuanLives.length,15);
const yuanChapters=nine.readings.filter(r=>yuanLives.includes(r.person));
assert.equal(yuanChapters.length,23);
assert.equal(yuanChapters.filter(r=>r.kind==='诗').length,6);
for(const [title,count,sections,last] of [
  ['趵突泉',56,1,'冰雪满怀清兴孤。'],
  ['双调·大德歌·春夏秋冬',163,4,'凭阑人！'],
  ['南吕·一枝花·杭州景',203,3,'下不得笔。'],
  ['越调·天净沙·秋思',28,1,'断肠人在天涯。'],
  ['双调·夜行船·秋思',288,7,'道东篱醉了也。'],
  ['越调·天净沙·春夏秋冬',112,4,'淡烟衰草孤村。']
]){
  const r=yuanChapters.find(r=>r.title===title);
  assert(r.period&&r.kind==='诗',title);
  const work=works[title],full=work.lines.join('');
  assert.equal(work.author,people.get(r.person).zh);
  assert.equal(full.replace(/〖.*?〗/g,'').match(/\p{Script=Han}/gu).length,count,title);
  assert.equal(1+(work.breaks?.length||0),sections,title);
  assert(full.endsWith(last),title);
}
assert.deepEqual(works['双调·夜行船·秋思'].lines.join('').match(/〖.*?〗/g),
  ['〖夜行船〗','〖乔木查〗','〖庆宣和〗','〖落梅风〗','〖风入松〗','〖拨不断〗','〖离亭宴煞〗']);
for(const key of ['guanhanqing','mazhiyuan']){
  assert(people.get(key).siteMap&&people.get(key).stops.every(s=>s.period&&s.eventOnly));
}
require('../js/coast.js');
assert(window.ATLAS_COAST.length>0);
for(const key of ['yiheimishi','batu']){
  const profile=people.get(key);
  assert(profile.worldSites&&profile.siteMap);
}
assert.equal(stopAt('zhuqing',1283).ancientZh,'直沽');

// XIV. Yingtian in Ming times is Nanjing, not the Song southern capital.
const rise=nine.parts.find(p=>p.mingRise);
assert.deepEqual([rise.route,rise.portrait],[55,165]);
const riseLives=nine.bios.slice(rise.portrait,nine.parts[14]?.portrait).map(b=>b.person);
assert.equal(riseLives.length,14);
const riseChapters=nine.readings.filter(r=>riseLives.includes(r.person));
assert.equal(riseChapters.length,25);
for(const key of riseLives){
  for(const s of people.get(key).stops.filter(s=>s.ancientZh.includes('应天府'))){
    assert(Math.abs(s.coord[0]-118.79)<0.1&&Math.abs(s.coord[1]-32.04)<0.1);
  }
}
assert(stopAt('hanliner',1366).eventOnly);
assert(people.get('hanshantong').stops.every(s=>s.eventOnly));
for(const [title,n,end] of [
  ['五月十九日大雨',28,'一池草色万蛙鸣。'],['古戍',40,'时见两三花。'],
  ['西湖竹枝歌',252,'臂上守宫无日销。'],['寻胡隐君',20,'不觉到君家。'],
  ['登金陵雨花台望大江',171,'不用长江限南北。'],['送东阳马生序',587,'岂知予者哉！']
]){
  const r=riseChapters.find(r=>r.title===title);
  assert(r && forReading(r).includes(title),title);
  if(r.kind==='诗')assert(r.period,title);
  const work=works[title],text=work.lines.join('');
  assert.equal(work.author,people.get(r.person).zh);
  assert.equal(text.match(/\p{Script=Han}/gu).length,n,title);
  assert(text.endsWith(end),title);
}
assert.equal(works['西湖竹枝歌'].breaks.length,8);
const folkSong=works['醉太平·堂堂大元'];
assert.deepEqual(forReading(riseChapters.find(r=>r.person==='liufutong'&&r.year===1351)),['醉太平·堂堂大元']);
assert.equal(folkSong.author,'元代无名氏');
assert.equal(folkSong.lines.join(''),'堂堂大元，奸佞专权，开河变钞祸根源。惹红巾万千。官法滥，刑法重，黎民发怨。人吃人，钞买钞，何曾见？贼做官，官做贼，混愚贤。哀哉可怜。');

require('../js/voyages.js');
const sea=window.ATLAS_VOYAGES;
assert.deepEqual(sea.trips.map(t=>t[3].length),[5,4,5,2,6,3,12]);
for(const [period,zh,en,stops] of sea.trips){
  assert(/^14\d\d–14\d\d$/.test(period)&&zh&&en);
  for(const [key,kind,ref,cn,english] of stops){
    const [label,labelEn,x,y]=sea.sites[key];
    assert(label&&labelEn&&x>31&&x<127&&y>-13&&y<39);
    assert([0,1,2].includes(kind)&&cn&&english&&sea.sources[ref][2].startsWith('https://'));
  }
}
assert(sea.trips[4][3].every(row=>row[1]===1));
assert.deepEqual(sea.trips[6][3].at(-1).slice(0,3),['mecca',2,5]);
for(const [title,count] of Object.entries({'发淮安':2,'赐夏原吉':2,'星槎胜览·占城国附诗':11,'瀛涯胜览纪行诗':24,'咏石灰':2})){
  assert.equal(window.ATLAS_VERSE[title].lines.length,count);
}
assert.deepEqual(nine.paths.slice(60,65).map(p=>p.keys.length),[4,6,6,5,3]);

const defence=window.ATLAS_COAST_DEFENCE;
assert.deepEqual(defence.trips.map(t=>t[3].length),[4,3,3,3]);
for(const [,zh,en,rows] of defence.trips){
  assert(zh&&en);
  for(const [key,kind,ref,z,e] of rows){
    const [label,labelEn,x,y]=defence.sites[key];
    assert(label&&labelEn&&x>118&&x<123&&y>25&&y<31);
    assert(z&&e&&[0,1,2].includes(kind));
    link(defence.sources[ref][2]);
  }
}
assert.deepEqual(defence.trips[2][3].map(r=>r[0]),['heng','niu','xing']);
assert.deepEqual(defence.trips[3][3].slice(1).map(r=>r.slice(0,3)),[['ping',0,1],['ping',2,2]]);
assert.deepEqual(nine.paths.slice(65,70).map(p=>p.keys.length),[4,5,5,5,4]);
assert.equal(stopAt('mingshenzong',1592).eventOnly,true);
assert.equal(stopAt('lishizhen',1590).eventOnly,true);
for(const [id,title] of [['qijiguang-1563','望阙台'],['wangyangming-1508','泛海']]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(window.ATLAS_TEXTS.forReading(r).includes(title));
  assert.equal(works[title].lines.join('').match(/\p{Script=Han}/gu).length,28);
}

require('../js/jiashen.js');
const transition=window.ATLAS_TRANSITION;
assert.deepEqual(nine.paths.slice(70,76).map(p=>p.keys.length),[5,4,5,5,6,3]);
assert.deepEqual(transition.liaodong.map(f=>f[0]),[1619,1621,1626,1629,1631,1641,1642]);
assert.deepEqual(transition.jiashen.map(f=>f[0]),Array.from({length:12},(_,i)=>i+1));
for(const frames of [transition.liaodong,transition.jiashen]){
  for(const [date,zh,en,rows] of frames){
    assert(zh&&en&&rows.length>=2&&rows.length<=5);
    for(const [place,id,ref,z,e] of rows){
      yearCheck(id,frames===transition.jiashen?1644:date);
      const [label,english,x,y]=transition.places[place];
      assert(label&&english&&x>=100&&x<=126&&y>=28&&y<=44);
      assert(z&&e);
      link(transition.sources[ref][2]);
    }
  }
}
assert.deepEqual(transition.liaodong.at(-1)[3].map(row=>row[0]),['song','jin','ning']);
assert.equal(transition.jiashen[3][3][1][1],'wusangui');
assert.equal(transition.jiashen[7][3][0][1],'shunzhi');
for(const [id,title,size,last] of [['chenzilong-1645','点绛唇·春日风雨有感',41,'泪洒胭脂雨。'],['xiawanchun-1647','别云间',40,'灵旗空际看。']]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(window.ATLAS_TEXTS.forReading(r).includes(title));
  const text=works[title].lines.join('');
  assert.equal(text.match(/\p{Script=Han}/gu).length,size);
  assert(text.endsWith(last));
}
assert(stopAt('chenzilong',1645).period);

require('../js/nanming.js');
const nanming=window.ATLAS_NANMING;
const nmPart=nine.parts.find(p=>p.nanming);
assert.deepEqual([nmPart.route,nmPart.portrait],[76,229]);
assert.deepEqual(nine.paths.slice(76,80).map(p=>p.keys.length),[5,7,6,3]);
assert.deepEqual(nanming.nanming.map(f=>f[0]),['hongguang','longwu','yuegui','daxi','burma']);
assert.deepEqual(nanming.taiwan.map(f=>f[0]),['1','2','3','4','5']);
for(const frames of [nanming.nanming,nanming.taiwan]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length>=3&&rows.length<=4);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=nanming.places[place];
      assert(label&&english&&x>=94&&x<=124&&y>=20&&y<=34);
      assert(z&&e);
      link(nanming.sources[ref][2]);
    }
  }
}
for(const [id,title,size,last] of [
  ['zhengchenggong-1662','复台',28,'茹苦间关不忍离。'],
  ['zhanghuangyan-1664','入武林',56,'怒涛岂必属鸱夷！'],
  ['guyanwu-1651','精卫',54,'鹊来燕去自成窠。']
]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(r&&window.ATLAS_TEXTS.forReading(r).includes(title),id);
  const text=works[title].lines.join('');
  assert.equal(text.match(/\p{Script=Han}/gu).length,size,title);
  assert(text.endsWith(last),title);
}
assert(stopAt('guyanwu',1651).period);
assert(!datedIndex.get(1651)?.has('guyanwu'));

require('../js/kangqian.js');
const kq=window.ATLAS_KANGQIAN;
const kqPart=nine.parts.find(p=>p.kangqian);
assert.deepEqual([kqPart.route,kqPart.portrait],[80,242]);
assert.deepEqual(nine.paths.slice(80,84).map(p=>p.keys.length),[6,5,4,5]);
assert.deepEqual(kq.kangqian.map(f=>f[0]),['sanfan','penghu','nerchinsk','junggar','torghut']);
assert.deepEqual(kq.qingwen.map(f=>f[0]),['nalan','liaozhai','taohua','rulin','siku']);
for(const frames of [kq.kangqian,kq.qingwen]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=kq.places[place];
      assert(label&&english&&x>=79&&x<=129&&y>=22&&y<=55);
      assert(z&&e);
      link(kq.sources[ref][2]);
    }
  }
}
for(const [id,title,size,last] of [
  ['nalanxingde-1682','长相思·山一程',36,'故园无此声。'],
  ['nalanxingde-1678','木兰花令·拟古决绝词柬友',56,'比翼连枝当日愿。'],
  ['zhengbanqiao-1746','潍县署中画竹呈年伯包大中丞括',28,'一枝一叶总关情。'],
  ['zhengbanqiao-1756','竹石',28,'任尔东西南北风。']
]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(r&&window.ATLAS_TEXTS.forReading(r).includes(title),id);
  const text=works[title].lines.join('');
  assert.equal(text.match(/\p{Script=Han}/gu).length,size,title);
  assert(text.endsWith(last),title);
}
assert(stopAt('nalanxingde',1678).period);
assert(!datedIndex.get(1678)?.has('nalanxingde'));
assert(stopAt('zhengbanqiao',1756).period);
assert(!datedIndex.get(1756)?.has('zhengbanqiao'));

require('../js/jindai.js');
const jd=window.ATLAS_JINDAI;
const jdPart=nine.parts.find(p=>p.jindai);
assert.deepEqual([jdPart.route,jdPart.portrait],[84,255]);
assert.equal(people.size,712);
assert.deepEqual(nine.paths.slice(84,88).map(p=>p.keys.length),[4,4,3,4]);
assert.deepEqual(jd.jindai.map(f=>f[0]),['yapian','zhennanguan','wuxu','jingzhang','xinhai']);
assert.deepEqual(jd.qimeng.map(f=>f[0]),['tianyan','liuri','xinqingnian','beida','shanghai']);
for(const frames of [jd.jindai,jd.qimeng]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=jd.places[place];
      assert(label&&english&&x>=105&&x<=123&&y>=20&&y<=42);
      assert(z&&e);
      link(jd.sources[ref][2]);
    }
  }
}
for(const [id,title,size,last] of [
  ['gongzizhen-1839','己亥杂诗·其五',28,'化作春泥更护花。'],
  ['gongzizhen-1840','己亥杂诗·其一二五',28,'不拘一格降人材。'],
  ['tansitong-1898','狱中题壁',28,'去留肝胆两昆仑。'],
  ['zhoushuren-1903','自题小像',28,'我以我血荐轩辕。']
]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(r&&window.ATLAS_TEXTS.forReading(r).includes(title),id);
  const text=works[title].lines.join('');
  assert.equal(text.match(/\p{Script=Han}/gu).length,size,title);
  assert(text.endsWith(last),title);
}
assert(stopAt('gongzizhen',1840).period);
assert(!datedIndex.get(1840)?.has('gongzizhen'));
assert(stopAt('zhoushuren',1903).period);
assert(!datedIndex.get(1903)?.has('zhoushuren'));

require('../js/minguo.js');
const mg=window.ATLAS_MINGUO;
const mgPart=nine.parts.find(p=>p.minguo);
assert.deepEqual([mgPart.route,mgPart.portrait],[88,268]);
assert.deepEqual(nine.paths.slice(88,92).map(p=>p.keys.length),[3,4,4,3]);
assert.deepEqual(mg.lianda.map(f=>f[0]),['beiping','changsha','kunming','lizhuang','fuyuan']);
assert.deepEqual(mg.kexue.map(f=>f[0]),['nantong','tanggu','qiantang','foguang','meitan']);
for(const frames of [mg.lianda,mg.kexue]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=mg.places[place];
      assert(label&&english&&x>=97&&x<=122&&y>=23&&y<=41);
      assert(z&&e);
      link(mg.sources[ref][2]);
    }
  }
}
for(const [id,title,size,last] of [
  ['wenyiduo-1926','死水',180,'看他造出个什么世界。'],
  ['linhuiyin-1934','你是人间的四月天',157,'你是人间的四月天！']
]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(r&&window.ATLAS_TEXTS.forReading(r).includes(title),id);
  const text=works[title].lines.join('');
  assert.equal(text.match(/\p{Script=Han}/gu).length,size,title);
  assert(text.endsWith(last),title);
}
assert(stopAt('daianlan',1942).period);
assert(!datedIndex.get(1942)?.has('daianlan'));

require('../js/silkwomen.js');
const sw=window.ATLAS_SILKWOMEN;
const swPart=nine.parts.find(p=>p.silkWomen);
assert.deepEqual([swPart.route,swPart.portrait],[92,281]);
assert.deepEqual(nine.paths.slice(92,96).map(p=>p.keys.length),[3,4,3,3]);
assert.deepEqual(sw.hongzhuang.map(f=>f[0]),['hantang','lingnan','songyuan','mingqing','kexue']);
assert.deepEqual(sw.silu.map(f=>f[0]),['han','tang','songyuan','ming','dunhuang']);
for(const frames of [sw.hongzhuang,sw.silu]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=sw.places[place];
      assert(label&&english&&x>=75&&x<=124&&y>=18&&y<=43);
      assert(z&&e);
      link(sw.sources[ref][2]);
    }
  }
}
for(const [id,title,size,last] of [
  ['xiedaoyun-375','泰山吟',50,'可以尽天年。'],
  ['guandaosheng-1310','我侬词',71,'死同一个椁。'],
  ['wangzhenyi-1797','登焦山',40,'东望海云平。']
]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(r&&window.ATLAS_TEXTS.forReading(r).includes(title),id);
  const text=works[title].lines.join('');
  assert.equal(text.match(/\p{Script=Han}/gu).length,size,title);
  assert(text.endsWith(last),title);
}
assert(stopAt('ganying',97).period);
assert(!datedIndex.get(97)?.has('ganying'));
assert(stopAt('chencheng',1414).period);
assert(!datedIndex.get(1414)?.has('chencheng'));

require('../js/liangdan.js');
const ld=window.ATLAS_LIANGDAN;
const ldPart=nine.parts.find(p=>p.liangdan);
assert.deepEqual([ldPart.route,ldPart.portrait],[96,294]);
assert.deepEqual(nine.paths.slice(96,100).map(p=>p.keys.length),[3,3,3,4]);
assert.deepEqual(ld.liangdan.map(f=>f[0]),['guiguo','ereryi','luobupo','qingdan','dongfanghong']);
assert.deepEqual(ld.zhongqi.map(f=>f[0]),['heqianting','shuidao','tangwan','xiehe','gedebahe']);
for(const frames of [ld.liangdan,ld.zhongqi]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=ld.places[place];
      assert(label&&english&&x>=86&&x<=123&&y>=18&&y<=43);
      assert(z&&e);
      link(ld.sources[ref][2]);
    }
  }
}

require('../js/baigong.js');
const bg=window.ATLAS_BAIGONG;
const bgPart=nine.parts.find(p=>p.baigong);
assert.deepEqual([bgPart.route,bgPart.portrait],[100,307]);
assert.deepEqual(nine.paths.slice(100,104).map(p=>p.keys.length),[3,4,3,3]);
assert.deepEqual(bg.yigong.map(f=>f[0]),['yisheng','qimin','huozi','jihe','tiangong']);
assert.deepEqual(bg.danqing.map(f=>f[0]),['wudaozi','chajing','qingming','fuchun','wumen']);
for(const frames of [bg.yigong,bg.danqing]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=bg.places[place];
      assert(label&&english&&x>=108&&x<=122&&y>=27&&y<=41);
      assert(z&&e);
      link(bg.sources[ref][2]);
    }
  }
}
for(const [id,title,size,last] of [
  ['luyu-780','六羡歌',34,'曾向竟陵城下来。'],
  ['tangyin-1505','桃花庵歌',140,'无花无酒锄作田。']
]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(r&&window.ATLAS_TEXTS.forReading(r).includes(title),id);
  const text=works[title].lines.join('');
  assert.equal(text.match(/\p{Script=Han}/gu).length,size,title);
  assert(text.endsWith(last),title);
}

require('../js/sijia.js');
const sj=window.ATLAS_SIJIA;
const sjPart=nine.parts.find(p=>p.sijia);
assert.deepEqual([sjPart.route,sjPart.portrait],[104,320]);
assert.deepEqual(nine.paths.slice(104,108).map(p=>p.keys.length),[3,3,4,3]);
assert.deepEqual(sj.rujia.map(f=>f[0]),['qufu','jixia','bailudong','ehu','xinxue']);
assert.deepEqual(sj.daoshi.map(f=>f[0]),['hangu','xiyu','tiantai','caoxi','lunheng']);
for(const frames of [sj.rujia,sj.daoshi]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=sj.places[place];
      assert(label&&english&&x>=106&&x<=122&&y>=23&&y<=41);
      assert(z&&e);
      link(sj.sources[ref][2]);
    }
  }
}
for(const [id,title,size,last] of [
  ['huineng-661','菩提偈',20,'何处惹尘埃。'],
  ['zhoudunyi-1063','爱莲说',119,'宜乎众矣。'],
  ['zhuxi-1190','观书有感·其一',28,'为有源头活水来。']
]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(r&&window.ATLAS_TEXTS.forReading(r).includes(title),id);
  const text=works[title].lines.join('');
  assert.equal(text.match(/\p{Script=Han}/gu).length,size,title);
  assert(text.endsWith(last),title);
}

require('../js/wenyi.js');
const wy=window.ATLAS_WENYI;
const wyPart=nine.parts.find(p=>p.wenyi);
assert.deepEqual([wyPart.route,wyPart.portrait],[108,333]);
assert.deepEqual(nine.paths.slice(108,112).map(p=>p.keys.length),[3,4,3,3]);
assert.deepEqual(wy.wentan.map(f=>f[0]),['beiping','shanghai','xiangxi','kunming','xianggang']);
assert.deepEqual(wy.yishu.map(f=>f[0]),['baishi','beihong','daqian','meipai','huanghe']);
for(const frames of [wy.wentan,wy.yishu]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=wy.places[place];
      assert(label&&english&&x>=94&&x<=122&&y>=22&&y<=41);
      assert(z&&e);
      link(wy.sources[ref][2]);
    }
  }
}

require('../js/xiqu.js');
const xq=window.ATLAS_XIQU;
const xqPart=nine.parts.find(p=>p.xiqu);
assert.deepEqual([xqPart.route,xqPart.portrait],[112,346]);
assert.deepEqual(nine.paths.slice(112,116).map(p=>p.keys.length),[3,2,4,2]);
assert.deepEqual(xq.xiqu.map(f=>f[0]),['dadu','kunshan','linchuan','changan','jingju']);
assert.deepEqual(xq.mingzhu.map(f=>f[0]),['shuihu','xiyou','sanyan','yuanye','jieziyuan']);
for(const frames of [xq.xiqu,xq.mingzhu]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=xq.places[place];
      assert(label&&english&&x>=110&&x<=122&&y>=27&&y<=41);
      assert(z&&e);
      link(xq.sources[ref][2]);
    }
  }
}
for(const [id,title,size,last] of [
  ['wangshifu-1295','西厢记·长亭送别·端正好',25,'总是离人泪。'],
  ['tangxianzu-1598','牡丹亭·惊梦·皂罗袍',58,'锦屏人忒看得这韶光贱！']
]){
  const r=window.ATLAS_READINGS.find(r=>r.person+'-'+r.year===id);
  assert(r&&window.ATLAS_TEXTS.forReading(r).includes(title),id);
  const text=works[title].lines.join('');
  assert.equal(text.match(/\p{Script=Han}/gu).length,size,title);
  assert(text.endsWith(last),title);
}

require('../js/yuelv.js');
const yl=window.ATLAS_YUELV;
const ylPart=nine.parts.find(p=>p.yuelv);
assert.deepEqual([ylPart.route,ylPart.portrait],[116,357]);
assert.deepEqual(nine.paths.slice(116,120).map(p=>p.keys.length),[2,2,3,4]);
assert.equal(people.size,712);
assert.deepEqual(yl.yuelv.map(f=>f[0]),['qiyun','shenglv','xueyuan','erquan','guoge']);
assert.deepEqual(yl.diancang.map(f=>f[0]),['tianlu','tianyige','jiagu','yinxu','hanfen']);
for(const frames of [yl.yuelv,yl.diancang]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=yl.places[place];
      assert(label&&english&&x>=104&&x<=122&&y>=22&&y<=41);
      assert(z&&e);
      link(yl.sources[ref][2]);
    }
  }
}

require('../js/xianqin.js');
const xq29=window.ATLAS_XIANQIN;
const xq29Part=nine.parts.find(p=>p.xianqin);
assert.deepEqual([xq29Part.route,xq29Part.portrait],[120,368]);
assert.deepEqual(nine.paths.slice(120,123).map(p=>p.keys.length),[5,3,4]);
assert.deepEqual(xq29.chunqiu.map(f=>f[0]),['qihuan','jinwen','chuzhuang','zichan','wuyue']);
assert.deepEqual(xq29.zhanguo.map(f=>f[0]),['hufu','dujiangyan','qiefu','yishui','yitong']);
for(const frames of [xq29.chunqiu,xq29.zhanguo]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=xq29.places[place];
      assert(label&&english&&x>=103&&x<=122&&y>=29&&y<=42);
      assert(z&&e);
      link(xq29.sources[ref][2]);
    }
  }
}

require('../js/lianghan.js');
const lh30=window.ATLAS_LIANGHAN;
const lh30Part=nine.parts.find(p=>p.lianghan);
assert.deepEqual([lh30Part.route,lh30Part.portrait],[123,380]);
assert.deepEqual(nine.paths.slice(123,126).map(p=>p.keys.length),[4,4,4]);
assert.deepEqual(lh30.hanfu.map(f=>f[0]),['fushang','linqiong','taixuan','jiangzhang','xiping']);
assert.deepEqual(lh30.jianan.map(f=>f[0]),['beihai','xudu','mafeisan','yexia','hujia']);
for(const frames of [lh30.hanfu,lh30.jianan]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=lh30.places[place];
      assert(label&&english&&x>=103&&x<=122&&y>=28&&y<=38);
      assert(z&&e);
      link(lh30.sources[ref][2]);
    }
  }
}

require('../js/liuchaosui.js');
const lc31=window.ATLAS_LIUCHAOSUI;
const lc31Part=nine.parts.find(p=>p.liuchaosui);
assert.deepEqual([lc31Part.route,lc31Part.portrait],[126,392]);
assert.deepEqual(nine.paths.slice(126,129).map(p=>p.keys.length),[4,4,4]);
assert.deepEqual(lc31.wenxin.map(f=>f[0]),['taikang','erlu','dongshan','dianjing','lingyan']);
assert.deepEqual(lc31.feishui.map(f=>f[0]),['wenji','feishui','beifa','dujiang','yitong']);
for(const frames of [lc31.wenxin,lc31.feishui]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=lc31.places[place];
      assert(label&&english&&x>=108&&x<=122&&y>=28&&y<=38);
      assert(z&&e);
      link(lc31.sources[ref][2]);
    }
  }
}

require('../js/tangshi.js');
const ts32=window.ATLAS_TANGSHI;
const ts32Part=nine.parts.find(p=>p.tangshi);
assert.deepEqual([ts32Part.route,ts32Part.portrait],[129,404]);
assert.deepEqual(nine.paths.slice(129,132).map(p=>p.keys.length),[4,4,5]);
assert.deepEqual(ts32.chutang.map(f=>f[0]),['tengwang','youzhou','dayan','xiangyang','longbiao']);
assert.deepEqual(ts32.wantang.map(f=>f[0]),['dongdu','wuyan','shigui','liugu','huajian']);
for(const frames of [ts32.chutang,ts32.wantang]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=ts32.places[place];
      assert(label&&english&&x>=104&&x<=122&&y>=27&&y<=40);
      assert(z&&e);
      link(ts32.sources[ref][2]);
    }
  }
}

require('../js/songci.js');
const sc33=window.ATLAS_SONGCI;
const sc33Part=nine.parts.find(p=>p.songci);
assert.deepEqual([sc33Part.route,sc33Part.portrait],[132,417]);
assert.deepEqual(nine.paths.slice(132,135).map(p=>p.keys.length),[4,4,5]);
assert.deepEqual(sc33.badajia.map(f=>f[0]),['hanliu','oumei','sansu','nanfeng','zhedong']);
assert.deepEqual(sc33.songhua.map(f=>f[0]),['xihu','luoyangqiao','sishijia','sumen','luoyang']);
for(const frames of [sc33.badajia,sc33.songhua]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=sc33.places[place];
      assert(label&&english&&x>=103&&x<=122&&y>=22&&y<=38);
      assert(z&&e);
      link(sc33.sources[ref][2]);
    }
  }
}

require('../js/shixue.js');
const sx34=window.ATLAS_SHIXUE;
const sx34Part=nine.parts.find(p=>p.shixue);
assert.deepEqual([sx34Part.route,sx34Part.portrait],[135,430]);
assert.deepEqual(nine.paths.slice(135,138).map(p=>p.keys.length),[4,4,5]);
assert.deepEqual(sx34.wumen.map(f=>f[0]),['shenwen','xiangji','qingteng','xingling','huachan']);
assert.deepEqual(sx34.shixue.map(f=>f[0]),['erchen','shanghai','kunming','lingnan','dituji']);
for(const frames of [sx34.wumen,sx34.shixue]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=sx34.places[place];
      assert(label&&english&&x>=102&&x<=122&&y>=22&&y<=41);
      assert(z&&e);
      link(sx34.sources[ref][2]);
    }
  }
}

require('../js/shangzhou.js');
const sz35=window.ATLAS_SHANGZHOU;
const sz35Part=nine.parts.find(p=>p.shangzhou);
assert.deepEqual([sz35Part.route,sz35Part.portrait],[138,443]);
assert.deepEqual(nine.paths.slice(138,141).map(p=>p.keys.length),[4,4,4]);
assert.deepEqual(sz35.shangzhou.map(f=>f[0]),['mingtiao','fuhao','muye','luoyi','wuba']);
assert.deepEqual(sz35.kongmen.map(f=>f[0]),['xingtan','zigong','huansha','qintai','gongshu']);
for(const frames of [sz35.shangzhou,sz35.kongmen]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=sz35.places[place];
      assert(label&&english&&x>=107&&x<=121&&y>=29&&y<=37);
      assert(z&&e);
      link(sz35.sources[ref][2]);
    }
  }
}

require('../js/zhanguobaijia.js');
const zg36=window.ATLAS_ZHANGUOBAIJIA;
const zg36Part=nine.parts.find(p=>p.zhanguobaijia);
assert.deepEqual([zg36Part.route,zg36Part.portrait],[141,455]);
assert.deepEqual(nine.paths.slice(141,144).map(p=>p.keys.length),[4,6,3]);
assert.deepEqual(zg36.sigongzi.map(f=>f[0]),['jinyang','yanzhao','handan','huangpu','qinzhao']);
assert.deepEqual(zg36.baijia.map(f=>f[0]),['youli','muye2','guigu','haoliang','baima']);
for(const frames of [zg36.sigongzi,zg36.baijia]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=zg36.places[place];
      assert(label&&english&&x>=107&&x<=122&&y>=31&&y<=41);
      assert(z&&e);
      link(zg36.sources[ref][2]);
    }
  }
}

require('../js/hanjin.js');
const hj37=window.ATLAS_HANJIN;
const hj37Part=nine.parts.find(p=>p.hanjin);
assert.deepEqual([hj37Part.route,hj37Part.portrait],[144,468]);
assert.deepEqual(nine.paths.slice(144,147).map(p=>p.keys.length),[4,4,4]);
assert.deepEqual(hj37.hanfeng.map(f=>f[0]),['hanchu','xiliu','yantie','qilin','yumen']);
assert.deepEqual(hj37.weijin.map(f=>f[0]),['zhuojun','geyuan','zhengshi','youxian','fenggu']);
for(const frames of [hj37.hanfeng,hj37.weijin]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=hj37.places[place];
      assert(label&&english&&x>=89&&x<=120&&y>=23&&y<=45);
      assert(z&&e);
      link(hj37.sources[ref][2]);
    }
  }
}

require('../js/sanguojiang.js');
const sg38=window.ATLAS_SANGUOJIANG;
const sg38Part=nine.parts.find(p=>p.sanguojiang);
assert.deepEqual([sg38Part.route,sg38Part.portrait],[147,480]);
assert.deepEqual(nine.paths.slice(147,150).map(p=>p.keys.length),[4,4,4]);
assert.deepEqual(sg38.weishu.map(f=>f[0]),['guandu','tongguan','yizhou','dingjun','fancheng']);
assert.deepEqual(sg38.jiangdong.map(f=>f[0]),['shenting','chibi','ruxu','xiaoyao','baiyi']);
for(const frames of [sg38.weishu,sg38.jiangdong]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=sg38.places[place];
      assert(label&&english&&x>=103&&x<=121&&y>=29&&y<=42);
      assert(z&&e);
      link(sg38.sources[ref][2]);
    }
  }
}

require('../js/wenren.js');
const wr39=window.ATLAS_WENREN;
const wr39Part=nine.parts.find(p=>p.wenren);
assert.deepEqual([wr39Part.route,wr39Part.portrait],[150,492]);
assert.deepEqual(nine.paths.slice(150,153).map(p=>p.keys.length),[4,4,4]);
assert.deepEqual(wr39.mingwen.map(f=>f[0]),['sijie','shengan','yanzhou','erpai','taoan']);
assert.deepEqual(wr39.qingwen.map(f=>f[0]),['meicun','yuyang','dongxin','tongcheng','laocan']);
for(const frames of [wr39.mingwen,wr39.qingwen]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=wr39.places[place];
      assert(label&&english&&x>=87&&x<=122&&y>=24&&y<=45);
      assert(z&&e);
      link(wr39.sources[ref][2]);
    }
  }
}

require('../js/mingjiang.js');
const mj40=window.ATLAS_MINGJIANG;
const mj40Part=nine.parts.find(p=>p.mingjiang);
assert.deepEqual([mj40Part.route,mj40Part.portrait],[153,504]);
assert.deepEqual(nine.paths.slice(153,156).map(p=>p.keys.length),[4,4,4]);
assert.deepEqual(mj40.tangsongjiang.map(f=>f[0]),['tianshan','yanmen','mingbian','liaodong2','biansai']);
assert.deepEqual(mj40.qingjiang.map(f=>f[0]),['qinghai','heishui','ziguang','heiqi','shijie']);
for(const frames of [mj40.tangsongjiang,mj40.qingjiang]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=mj40.places[place];
      assert(label&&english&&x>=77&&x<=124&&y>=21&&y<=45);
      assert(z&&e);
      link(mj40.sources[ref][2]);
    }
  }
}

require('../js/kangzhan.js');
const kz41=window.ATLAS_KANGZHAN;
const kz41Part=nine.parts.find(p=>p.kangzhan);
assert.deepEqual([kz41Part.route,kz41Part.portrait],[156,516]);
assert.deepEqual(nine.paths.slice(156,159).map(p=>p.keys.length),[4,4,4]);
assert.deepEqual(kz41.kangzhan1.map(f=>f[0]),['jubu','quanmian','fangyu','xiangchi','shengli']);
assert.deepEqual(kz41.kangzhan2.map(f=>f[0]),['huguo','baituan','xinsijun','yuanzheng','quanjing']);
for(const frames of [kz41.kangzhan1,kz41.kangzhan2]){
  for(const [id,zh,en,rows] of frames){
    assert(id&&zh&&en&&rows.length===3);
    for(const [place,who,ref,z,e] of rows){
      assert(people.has(who),who);
      const [label,english,x,y]=kz41.places[place];
      assert(label&&english&&x>=96&&x<=128&&y>=21&&y<=45);
      assert(z&&e);
      link(kz41.sources[ref][2]);
    }
  }
}

// Each array follows siteCoords order. Null means the site has no battle.
const battleTopics=[zg36,sg38,mj40,transition,nanming,kq,kz41];
const battleEntries=window.DYNASTY_DATA.flatMap(d=>d.milestones.filter(m=>m.battleLinks));
let battleSites=0,battleJumps=0;
for(const m of battleEntries){
  assert.equal(m.battleLinks.length,m.siteCoords?.length||1,m.site);
  assert.equal(m.isWar,undefined,m.site);
  for(const entry of m.battleLinks){
    if(!entry)continue;
    battleSites++;
    assert(entry.people.length && new Set(entry.people).size===entry.people.length,m.site);
    for(const id of entry.people)yearCheck(id,m.year);
    if(!entry.topic)continue;
    const frames=battleTopics.find(data=>Object.hasOwn(data,entry.topic))?.[entry.topic];
    const row=frames?.find(f=>String(f[0])===entry.phase)?.[3][entry.stop-1];
    assert(row && entry.people.includes(row[1]),m.site+' campaign target');
    battleJumps++;
  }
}
assert.equal(battleEntries.find(m=>m.year===200).battleLinks[1],null);
assert.deepEqual(battleEntries.find(m=>m.year===1938).battleLinks.map(e=>e.stop),[1,3]);
console.log('Battle links:',battleEntries.length,'events,',battleSites,'sites,',battleJumps,'campaign stops');

// XLII. Both direct links and main-map projections use the individual stop years.
require('../js/borderlands.js');
const frontier42=window.ATLAS_BORDERLANDS;
const b42=nine.parts.find(p=>p.borderlands);
assert.deepEqual([b42.route,b42.portrait],[159,528]);
assert.deepEqual(nine.paths.slice(159,163).map(p=>p.keys.length),[3,3,3,3]);
const featured42=new Set();
for(const [topic,keys] of Object.entries({northlands:['huangdu','chanyuan','hexia','ashihe','huining'],snowroad:['heyuan','luoxie','chiling','erhai','dali']})){
  const frames=frontier42[topic];
  assert.deepEqual(frames.map(f=>f[0]),keys);
  for(const [,zh,en,rows] of frames){
    assert(zh&&en&&rows.length===3);
    for(const [site,id,ref,z,e,y] of rows){
      yearCheck(id,y);
      const [place,eng,x,yLat]=frontier42.places[site];
      assert(place&&eng&&x>=90&&x<=128&&yLat>=23&&yLat<=47);
      assert(z.startsWith(String(y))&&e.startsWith(String(y)));
      link(frontier42.sources[ref][2]);
      if(id!=='wencheng')assert(people.get(id).stops.some(s=>s.year===y&&s.ancientZh===place),site);
      featured42.add(id);
    }
  }
}
assert(nine.bios.slice(528,540).every(b=>featured42.has(b.person)&&people.get(b.person).realm));
const poem42=works['奉和送金城公主适西蕃应制'];
assert.equal(poem42.author,'李峤');
assert.equal(poem42.lines.join('').match(/\p{Script=Han}/gu).length,40);
assert(poem42.lines.at(-1).endsWith('空对小榆春。'));

// XLIII · inspect all projected points, including approximate dates
require('../js/skies.js');
const skies43=window.ATLAS_SKIES;
assert.deepEqual(nine.paths.slice(163,167).map(p=>p.keys.length),[3,3,3,3]);
for(const key of ['skywatch','surveyworks']){
  assert.equal(skies43[key].length,5);
  for(const [,zh,en,rows] of skies43[key]){
    assert(zh&&en);assert.equal(rows.length,3);
    for(const [site,id,ref,z,e,y,period] of rows){
      yearCheck(id,y);link(skies43.sources[ref][2]);
      const [,,lon,lat]=skies43.places[site];
      assert(lon>=73&&lon<=136&&lat>=18&&lat<=54);
      assert(z.includes(String(y))&&e.includes(String(y)));
      if(site!=='登封观星台')assert(people.get(id).stops.some(s=>s.ancientZh===site&&s.year===y));
      if(id==='luohongxian')assert.equal(period[0],'约1541年');
    }
  }
}
assert.equal(works['旅夜书怀'].lines.join('').match(/\p{Script=Han}/gu).length,40);

// XLIV · biographies, non-itinerary text references, and source questions.
require('../js/medicine.js');
const med44=window.ATLAS_MEDICINE;
assert.deepEqual(nine.paths.slice(167,171).map(p=>p.keys.length),[4,4,4,4]);
const featured44=new Set();
for(const key of ['medline','herbways']){
  assert.equal(med44[key].length,5);
  for(const [frame,zh,en,rows] of med44[key]){
    assert(zh&&en);assert.equal(rows.length,3);
    const prompt=med44.prompts[frame];
    assert([0,1].includes(prompt[6])&&prompt.slice(0,6).every(Boolean)&&prompt[7]&&prompt[8]);
    link(med44.sources[prompt[9]][2]);
    for(const [site,id,ref,z,e,y,period] of rows){
      yearCheck(id,y);link(med44.sources[ref][2]);featured44.add(id);
      const [,,lon,lat]=med44.places[site];
      assert(lon>=73&&lon<=136&&lat>=18&&lat<=54);
      assert(z&&e);
      if(id==='lishizhen'&&site.endsWith('所记地域'))assert(period);
      else assert(people.get(id).stops.some(s=>s.ancientZh===site&&s.year===y),site);
    }
  }
}
for(const b of nine.bios.slice(552,568)){
  assert(featured44.has(b.person),b.person);
  assert.equal(nine.portraits[b.person].sheet,44);
  assert(people.get(b.person).stops.every(s=>s.eventOnly));
}
assert.equal(works['寻隐者不遇'].lines.join(''),'松下问童子，言师采药去。只在此山中，云深不知处。');
assert.equal(stopAt('chunyuyi',-167).ancientZh,'汉廷长安');
assert.equal(stopAt('wangtaotang',752).coord[1],36.69);
console.log('XLIV: 16 lives, 30 points and 10 source questions verified.');
assert.equal(med44.ports.length,3);
for(const port of med44.ports){
  link(med44.sources[port.ref][2]);
  assert(port.coord.every(Number.isFinite)&&port.name.every(Boolean)&&port.note.every(Boolean));
}

// XLV · every map reference must match its profile and its source.
require('../js/crafts.js');
const crafts45=window.ATLAS_CRAFTS,featured45=new Set();
assert.deepEqual(nine.paths.slice(171,175).map(p=>p.keys.length),[3,3,3,3]);
for(const key of ['buildcraft','silkware']){
  assert.equal(crafts45[key].length,5);
  for(const [frame,zh,en,rows] of crafts45[key]){
    assert(zh&&en);assert.equal(rows.length,3);
    const q=crafts45.prompts[frame];
    assert([0,1].includes(q[6])&&q.slice(0,6).every(Boolean)&&q[7]&&q[8]);
    link(crafts45.sources[q[9]][2]);
    for(const [site,id,ref,z,e,y,period] of rows){
      yearCheck(id,y);link(crafts45.sources[ref][2]);featured45.add(id);
      const stop=people.get(id).stops.find(s=>s.ancientZh===site&&s.year===y);
      assert(z&&e&&stop,site);
      assert.deepEqual(stop.coord,crafts45.places[site].slice(2));assert.deepEqual(stop.period,period);
    }
  }
}
for(const b of nine.bios.slice(568,580)){
  assert(featured45.has(b.person),b.person);
  assert.equal(nine.portraits[b.person].sheet,45);
}
assert.equal(crafts45.ports.length,3);
assert.equal(crafts45.pacific.ports.length,2);
for(const p of [...crafts45.ports,...crafts45.pacific.ports]){link(crafts45.sources[p.ref][2]);assert(p.coord.every(Number.isFinite));}
assert.equal(works['陶者'].lines.join(''),'陶尽门前土，屋上无片瓦。十指不沾泥，鳞鳞居大厦。');
assert.equal(works['蚕妇'].lines.join(''),'昨日入城市，归来泪满巾。遍身罗绮者，不是养蚕人。');
console.log('XLV: 12 lives, 30 points, 10 questions and two full poems verified.');
