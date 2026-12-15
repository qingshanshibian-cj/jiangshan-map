// Run with node scripts/validate_encyclopedia.cjs. No network or browser required.
const assert = require('node:assert/strict');
global.window = {};
require('../js/lore_data.js');
require('../js/encyclopedia.js');
require('../js/readings.js');
require('../js/phase_two.js');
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
console.log('Biographies:',bios.length);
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
