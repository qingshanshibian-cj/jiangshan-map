// The cross-cultural parallels below share a calendar year, not necessarily a cause.
(() => {
  const world={
    "-221":["迦太基 · 汉尼拔受命","Carthage · Hannibal takes command","哈斯德鲁巴遇刺后，汉尼拔在伊比利亚半岛接掌迦太基军队。","After Hasdrubal’s death, Hannibal took command of Carthage’s forces in Iberia.","https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Hannibal_%28general%29"],
    "208":["罗马 · 皇帝远征不列颠","Rome · Campaign in Britain","罗马皇帝塞维鲁率军前往不列颠，战争延伸到帝国北部边境。","Emperor Septimius Severus set out for Britain with a large army.","https://www.english-heritage.org.uk/visit/places/hadrians-wall/hadrians-wall-history-and-stories/septimius-severus/"],
    "626":["东罗马 · 君士坦丁堡之围","Byzantium · Siege of Constantinople","阿瓦尔人与萨珊波斯军队夹击君士坦丁堡，守军保住了这座都城。","Constantinople survived a siege involving Avar and Sasanian forces.","https://en.wikipedia.org/wiki/Siege_of_Constantinople_%28626%29"],
    "755":["西亚 · 阿拔斯王朝的权力之争","West Asia · Power in the Abbasid court","哈里发曼苏尔下令杀死曾助阿拔斯王朝兴起的阿布·穆斯林。","Caliph al-Mansur had Abu Muslim, a leader of the Abbasid revolution, killed.","https://www.iranicaonline.org/articles/abu-moslem-abd-al-rahman-b/"],
    "1069":["英格兰 · 诺曼征服之后","England · After the Norman Conquest","威廉一世率军北上镇压反抗。英格兰北部的破坏持续到次年。","William I moved north to crush resistance. The devastation continued into 1070.","https://www.durhamworldheritagesite.com/learn/history/normans/william-conquest/harrying-of-the-north"],
    "1127":["日本 · 平安时代","Japan · The Heian period","当时在位的是崇德天皇，其在位期为1123年至1141年。","Emperor Sutoku was on the throne in Japan. His reign spanned 1123–1141.","https://www.kunaicho.go.jp/e-about/genealogy/pdf/keizu-e.pdf#page=2"],
    "1279":["埃及 · 马穆鲁克王朝","Egypt · The Mamluk Sultanate","盖拉温成为埃及苏丹，统治延续到1290年。","Qalawun became sultan of Egypt and reigned until 1290.","https://www.slam.org/collection/constituents/35919/"],
    "1405":["中亚 · 帖木儿去世","Central Asia · Timur dies","帖木儿在东征途中病逝于讹答剌，今属哈萨克斯坦。","Timur died at Otrar, in present-day Kazakhstan, during his eastward campaign.","https://en.wikisource.org/wiki/Encyclop%C3%A6dia_Britannica%2C_Ninth_Edition/Timur"],
    "1644":["英格兰 · 马斯顿荒原之战","England · Marston Moor","英国内战中，议会军与苏格兰盟军在约克附近击败王党军。","Parliamentarian and Scottish forces defeated the Royalists near York.","https://historicengland.org.uk/listing/the-list/list-entry/1000020?section=overview"],
    "1898":["美洲与亚洲 · 美西战争","Americas and Asia · Spanish-American War","美国与西班牙交战，战事波及古巴和菲律宾。","The United States and Spain fought in Cuba and the Philippines.","https://guides.loc.gov/spanish-american-war/introduction"],
    "1911":["南极洲 · 抵达南极点","Antarctica · Reaching the South Pole","12月14日，阿蒙森率领的挪威探险队抵达南极点。","Roald Amundsen’s Norwegian expedition reached the South Pole on 14 December.","https://nsf-gov-resources.nsf.gov/files/AntarcticSouthPoleStations-Poster-508.pdf#page=1"],
    "1912":["北大西洋 · 泰坦尼克号沉没","North Atlantic · Titanic sinks","4月，泰坦尼克号在首航中撞上冰山后沉没。","Titanic struck an iceberg and sank on its maiden voyage in April.","https://www.si.edu/spotlight/titanic"]
  };
  // Count people once in each year, even when several independent records coincide.
  function index(people,tracks,readings,ties){
    const years=new Map();
    function add(year,key){
      if(!year||!Number.isInteger(year))return;
      if(!years.has(year))years.set(year,new Set());
      years.get(year).add(key);
    }
    for(const p of people)for(const e of tracks.get(p.key)||[])if(!e.period)add(e.year,p.key);
    for(const r of readings)if(!r.period)add(r.year,r.person);
    for(const c of ties)for(const key of c.who)add(c.year,key);
    return years;
  }
  function coverage(dynasties,people,years){
    return dynasties.map((d,i)=>{
      const stop=dynasties[i+1]?.fromYear??d.toYear+1;
      let count=0,total=0,gap=0,longest=0,missing=null,peak=null,max=0;
      for(let y=d.fromYear;y<stop;y++){
        if(!y)continue;
        total++;
        const size=years.get(y)?.size||0;
        if(size){
          count++;
          gap=0;
          if(size>max){peak=y;max=size}
        }else{
          gap++;
          if(gap>longest){longest=gap;missing=y-gap+1;if(y>0&&missing<=0)missing--}
        }
      }
      return {d,size:people.filter(p=>p.dynastyKey===d.key).length,total,count,longest,missing,peak,max};
    });
  }
  window.ATLAS_MOMENT={world,index,coverage};
})();
