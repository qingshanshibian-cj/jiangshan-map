// 百代群英 I. Book and chapter references accompany each life.
// A place may be the seat of a decision or a literary association, not a recorded visit.
(() => {
  const v=window.ATLAS_QUNYING={bios:[],paths:[],parallels:[],readings:[],portraits:{},contexts:{}};
  const wiki=x=>x.startsWith('https:')?x:'https://zh.wikisource.org/wiki/'+x;
  const places={
    龟兹:['Kucha',82.96,41.72],邺城:['Ye',114.62,36.29],繁阳:['Fanyang (Linying)',113.85,33.92],广陵:['Guangling',119.43,32.4],
    洛阳:['Luoyang',112.64,34.73],鄄城:['Juancheng',115.51,35.56],陈县:['Chen',114.88,33.73],
    寿春:['Shouchun',116.79,32.58],山阳:['Shanyang',113.28,35.23],建业:['Jianye',118.8,32.06],
    建康:['Jiankang',118.8,32.06],长安:['Chang’an',108.94,34.26],京口:['Jingkou',119.45,32.2],
    灞上:['Bashang',109.06,34.28],敦煌:['Dunhuang',94.66,40.14],姑臧:['Guzang',102.64,37.93],
    永嘉:['Yongjia',120.65,28.02],始宁:['Shining',120.86,29.78],广州:['Guangzhou',113.26,23.13],
    宣城:['Xuancheng',118.76,30.95],襄阳:['Xiangyang',112.14,32.04],句曲山:['Mount Juqu',119.31,31.78],
    始兴郡:['Shixing Commandery',113.6,24.81],江陵:['Jiangling',112.19,30.35],
    青州海岸:['Coast of Qingzhou',120.65,36.2],平阳:['Pingyang',111.51,36.08]
  };
  let route;
  function path(title,en,body,bodyEn){
    route={title,en,body,bodyEn,keys:[]};
    v.paths.push(route);
  }
  function person(key,zh,en,dynastyKey,span,courtesyZh,courtesyEn,aliases,source,lead,extra,
    bio,bioEn,question,note,noteEn,portrait,events,chapter,dates){
    const url=wiki(source),extraUrl=wiki(extra);
    const stops=events.map(([year,place,titleZh,titleEn,descZh,descEn,siteOnly=false])=>{
      const [ancientEn,lon,lat]=places[place];
      const period=Array.isArray(siteOnly)?siteOnly:null;
      const eventOnly=!!siteOnly||(key==='jikang'&&year===255)||(key==='simayan'&&year===280)||(key==='fanye'&&year===420);
      const skipInbound=key==='faxian'&&year===412;
      return {year,period,eventOnly,skipInbound,ancientZh:place,ancientEn,coord:[lon,lat],titleZh,titleEn,descZh,descEn};
    });
    const worldSites=key==='batu'||key==='yiheimishi';
    const literarySites=v.parts?.at(-1)?.yuanRoads && stops.every(s=>s.period);
    window.ATLAS_LORE_DATA.PERSON_PROFILES.push({key,zh,en,dynastyKey,span,courtesyZh,courtesyEn,aliases,tokens:[zh],stops,curatedStops:!!(v.parts?.at(-1)?.qinHan||v.parts?.at(-1)?.tang||v.parts?.at(-1)?.lateTang||v.parts?.at(-1)?.five||v.parts?.at(-1)?.songEra||v.parts?.at(-1)?.jingkang||v.parts?.at(-1)?.yashan||v.parts?.at(-1)?.yuanRoads||v.parts?.at(-1)?.mingRise||v.parts?.at(-1)?.yongle||v.parts?.at(-1)?.wanli||v.parts?.at(-1)?.jiashen||v.parts?.at(-1)?.nanming||v.parts?.at(-1)?.kangqian||v.parts?.at(-1)?.jindai||v.parts?.at(-1)?.minguo||v.parts?.at(-1)?.silkWomen||v.parts?.at(-1)?.liangdan||v.parts?.at(-1)?.baigong||v.parts?.at(-1)?.sijia||v.parts?.at(-1)?.wenyi||v.parts?.at(-1)?.xiqu||v.parts?.at(-1)?.yuelv||v.parts?.at(-1)?.xianqin||v.parts?.at(-1)?.lianghan||v.parts?.at(-1)?.liuchaosui||v.parts?.at(-1)?.tangshi||v.parts?.at(-1)?.songci||v.parts?.at(-1)?.shixue||v.parts?.at(-1)?.shangzhou||v.parts?.at(-1)?.zhanguobaijia||v.parts?.at(-1)?.hanjin||v.parts?.at(-1)?.sanguojiang||v.parts?.at(-1)?.wenren||v.parts?.at(-1)?.mingjiang),
      worldSites,
      siteMap:worldSites||literarySites||stops.some(s=>s.year < -403) || (v.parts?.at(-1)?.states===true && stops.every(s=>s.period))});
    v.bios.push({person:key,lead,url,extraUrl,bio,bioEn,question,note,noteEn,dates});
    v.portraits[key]=portrait;
    addChapter(key,chapter);
  }
  function addChapter(key,chapter){
    const {lead,url,extraUrl}=v.bios.find(b=>b.person===key);
    const {stops}=window.ATLAS_LORE_DATA.PERSON_PROFILES.find(p=>p.key===key);
    const [year,kind,title,english,context,contextEn,body,bodyEn,workSource,chapterSite,readingPeriod]=chapter;
    const {ancientZh:siteHint,period}=stops.find(s=>s.year===year&&(!chapterSite||s.ancientZh===chapterSite));
    v.readings.push({person:key,year,period:readingPeriod||period,kind,essayTitle:kind==='文'&&(v.parts?.at(-1)?.states||key==='lvbuwei'),title,en:english,body,bodyEn,lead,siteHint,reference:true,url:workSource?wiki(workSource):url,extraUrl:workSource?url:extraUrl});
    const id=key+'-'+year;
    v.contexts[id]=[context,contextEn];
    route.keys.push(id);
  }
  // Local files reuse the original Commons image with a square viewport in source pixels.
  const court=(file,...crop)=>({file,crop});
  const print=(source,...crop)=>({source,crop});
  const drawing=(col,row)=>({sheet:true,crop:[512*col,512*row,512,1536,1024]});

  path('邺下与竹林','Ye and the Bamboo Grove','曹丕讨论文章能否留名，曹植的处境被后人写进一首诗，嵇康则用一封信拒绝出仕。沿着三种文体，看看士人与权力的距离。','An essay, a poem preserved as an anecdote, and a letter of refusal offer three views of literary life under Wei.');
  person('caopi','曹丕','Cao Pi','sanguo',[187,226],'子桓 · 魏文帝','Emperor Wen of Wei',['子桓','魏文帝'],'三國志/卷02','《三国志·魏书·文帝纪》','典論/論文',
    '曹丕字子桓，沛国谯人。早年随父曹操征战，在邺城与文士交游。成为魏太子后，他从父亲手中接过魏国的军政权力，继而受汉禅，定都洛阳。数次对吴用兵未能渡江取胜。他在《典论》中留下了一篇品评同时代作家的文章。',
    'Cao Pi knew the writers at Ye before succeeding Cao Cao. He ended the Han dynasty, made Luoyang his capital and led campaigns against Wu. His essay on literature assesses his contemporaries.',
    '文学主张能系于称帝之年吗？','《论文》没有可靠的单年写作记录。以邺城立储为阅读背景，不能把它当作即位诏令。','The essay is not securely dated. The year marks his appointment as heir at Ye.',court('174.jpg',80,41,96,250,343),
    [[217,'邺城','立为魏太子','Named heir','曹操确定魏国继承人。','Cao Cao designated his successor.'],
     [220,'繁阳','受禅建魏','Founding Wei','在繁阳设坛受禅，标今河南临颍县繁城镇一带。','The transfer ceremony took place in the Fanyang area.'],
     [225,'广陵','临江观兵','Troops on the Yangtze','南征至广陵故城，未能渡江。','He reviewed troops without crossing the river.'],
     [226,'洛阳','文帝去世','Death at Luoyang','太子曹叡继位。','His son Cao Rui succeeded him.']],
    [217,'文','典论·论文','An Essay on Literature','立储年 · 作品未确年','Heirship, essay undated','在邺城，曹丕既是文人圈中的一员，又是魏国的继承人。他先指出文人容易轻视同行，随后把奏议、书论、铭诔、诗赋分开评判。善于辞赋的人未必善于议政，这就给了风格不同的作者各自的位置。末段再把文章放到个人寿命之外，追问什么能在作者死后留下来。','Cao Pi challenges the habit of dismissing fellow writers. By distinguishing memorials, letters, inscriptions and poetry, he makes room for different strengths before asking what survives a writer’s lifetime.','典論/論文']);
  person('caozhi','曹植','Cao Zhi','sanguo',[192,232],'子建 · 陈思王','Poet and Prince of Chen',['子建','陈思王'],'三國志/卷19','《三国志·魏书·陈思王植传》','世說新語/文學',
    '曹植字子建，曹操之子。少年以辞赋见赏，曾被父亲考虑为继承人。曹丕即魏王位后，曹植与其他列侯前往封国，往后屡次改封。他把漂泊、离别和报国无门写入诗赋。晚年徙封陈王，去世后谥思，后世称陈思王。',
    'A son of Cao Cao, Cao Zhi was once considered for the succession. Repeated changes of fief marked his later life. Separation and frustrated ambition run through his poetry.',
    '七步成诗是实录吗？','六句本见《世说新语·文学》。陈寿本传未载这场限步作诗，故事的年代和地点均不能落实。','The six-line text survives in a later anecdote. The official biography does not establish this scene.',print('Portrait_Cao_Zhi.jpg',23,88,166,250,418),
    [[220,'邺城','兄长嗣位','A new ruler','标曹氏政治中心，曹植随后离朝就国。','Ye marks the family court before the princes left for their fiefs.'],
     [222,'鄄城','进爵为王','Prince of Juancheng','由鄄城侯进为鄄城王。','His title was raised from marquis to prince.'],
     [223,'洛阳','入朝与别离','At court','入朝后与白马王曹彪分别，写下赠诗。','A separation from his brother Cao Biao inspired a poem.'],
     [232,'陈县','徙封陈王','Prince of Chen','以陈县标示最后的封国。','Chen marks his last fief.']],
    [220,'诗','七步诗','Poem in Seven Steps','兄长嗣位 · 后世轶事','Succession, later anecdote','故事把兄弟关系放进厨房。豆萁燃烧，豆子在釜中发声，直到最后才点出同根。六句本多写了制羹、滤汁的过程，读者得先跟着看一遍烹煮，才听到质问。这里以曹丕嗣位为背景，邺城并非可考的作诗现场。','The six-line version lingers over cooking before the beans speak. Only at the end does a shared root become an appeal to kinship. Ye marks the political context, not an attested performance.','七步詩']);
  person('jikang','嵇康','Ji Kang','sanguo',[223,262],'叔夜 · 竹林名士','Writer, thinker and musician',['叔夜','嵇中散'],'晉書/卷049','《晋书·嵇康传》','與山巨源絕交書',
    '嵇康字叔夜，谯国铚人，曾任中散大夫。他寓居山阳，与阮籍、向秀等交游，能琴，喜锻铁，著有《声无哀乐论》。山涛拟荐他做官，他写信陈述不能入仕的理由。后来受吕安案牵连，在洛阳被杀，临刑弹琴的故事流传甚广。',
    'A musician and essayist based in Shanyang, Ji Kang declined a proposed appointment in a letter to Shan Tao. Implicated in the case of Lü An, he was executed in Luoyang.',
    '哪些年份有争议？','生卒年与绝交书写年均有异说。山阳标居地，寿春标《世语》所述事件的起点，不据此推断他参战。','Dates vary. Shouchun marks the revolt in a reported conversation, not Ji Kang’s presence.',print('任熊_人物山水册_8.jpg',856,375,265,1582,1251),
    [[255,'寿春','毌丘俭起兵','A rebellion','旧说嵇康曾问山涛是否响应，此处仅标事发地。','A later account links a conversation to this revolt. The pin marks the revolt.'],
     [261,'山阳','致书山涛','Letter to Shan Tao','约年，以居地标拒绝荐举的书信。','Approximate year. His residence anchors the letter.'],
     [262,'洛阳','东市临刑','Execution','据《晋书》临刑索琴，卒年另有异说。','The Jin history records a final performance. The year is disputed.']],
    [261,'文','与山巨源绝交书','Letter to Shan Tao','约年 · 山阳居地','Approximate year, place of residence','山巨源即山涛。信里谈到晚起、抱琴、出游，紧接着写官署规定的时刻与礼节。日常小事一件件排开，读者便能看清一份官职会怎样改变身体和时间。把标题里的绝交放回荐举这件事，才能读出他要求朋友理解自己选择的用意。','Sleeping late, playing music and going out are set against office hours and formal etiquette. The letter asks what a friend owes someone whose way of life an appointment would overturn.','與山巨源絕交書'],['约223—262（有异说）','c. 223–262, disputed']);

  path('洛阳与江左','Luoyang and the Lower Yangtze','从西晋统一到东晋立足，朝廷的中心从洛阳移到建康。司马睿和王导在同一座城里，分别需要谁的支持？','Follow the change of capital and the alliances that allowed a court to survive on the lower Yangtze.');
  person('simayan','司马炎','Sima Yan','xijin',[236,290],'安世 · 晋武帝','Emperor Wu of Jin',['晋武帝','安世'],'晉書/卷003','《晋书·武帝纪》','晉書/卷034',
    '司马炎字安世，河内温人。承继父亲司马昭的晋王之位后，受魏禅建立晋朝。他分封宗室，颁布律令，又在羊祜等人经营荆州的基础上筹划灭吴。太康元年，晋军攻入建业，西晋完成统一。晚年的储位与辅政安排影响了身后的政局。',
    'Sima Yan succeeded his father as Prince of Jin, displaced Wei and founded Jin. He enfeoffed relatives, issued laws and oversaw the conquest of Wu. His succession arrangements outlasted him.',
    '建业一站是谁到了？','灭吴时武帝在朝廷决策。到建业接受孙皓投降的是伐吴将领，地图标示战果。','The emperor directed the campaign. His generals received the surrender at Jianye.',court('165.jpg',81,36,97,250,328),
    [[265,'洛阳','晋代曹魏','Founding Jin','按泰始元年标年，受禅在岁末。','The date follows the first Taishi year.'],
     [268,'洛阳','颁行晋律','Promulgating the Jin code','律令施行，魏晋之际的修律工作告一段落。','A long process of legal revision produced a new code.'],
     [279,'洛阳','部署伐吴','Planning the conquest','朝廷下令分道进军。','Several armies received orders to advance.'],
     [280,'建业','吴主出降','The fall of Wu','此处标吴都受降事件。','The pin marks the surrender in the capital of Wu.']],
    [279,'政','何时渡江','When to cross the Yangtze','太康统一前夕','Before reunification','朝廷争论伐吴时机，难处在于各路军队能否互相配合。益州水军顺流东下，荆州军队攻取沿江据点，下游各军又牵制吴都。把诏令所在的洛阳与次年受降的建业分开看，才能理解统一还取决于沿江多年的造船和备战。','Fleets from the upper Yangtze had to coordinate with the forces in Jingzhou and the lower river. The order came from Luoyang in 279. The surrender came at Jianye the next year.']);
  person('simarui','司马睿','Sima Rui','dongjin',[276,323],'景文 · 晋元帝','Emperor Yuan of Eastern Jin',['晋元帝','琅邪王'],'晉書/卷006','《晋书·元帝纪》','晉書/卷065',
    '司马睿字景文，袭封琅邪王。西晋内乱期间，他在王导等人协助下出镇建业，延揽江东士人。长安失守后，他先称晋王，得知愍帝死讯后即皇帝位，史称东晋元帝。晚年试图牵制王敦，引发朝廷与上游强藩的正面冲突。',
    'Sima Rui established his base at Jianye with Wang Dao’s help. He assumed the title of King of Jin before proclaiming himself emperor. His last years saw an armed challenge from Wang Dun.',
    '东晋从哪一年算起？','317年称晋王，318年即皇帝位。地图分期与皇帝称号采用不同起点。','His kingship began in 317 and his imperial reign in 318.',court('170.jpg',65,60,206,330,365),
    [[307,'建业','移镇江东','A base in the south','听取王导建议，在江东延揽人才。','Wang Dao urged him to recruit local leaders.'],
     [317,'建康','称晋王','King of Jin','长安陷落后，江东朝廷承续晋统。','The southern court claimed continuity after the loss of Chang’an.'],
     [318,'建康','即皇帝位','Imperial accession','得知晋愍帝遇害后称帝。','News of Emperor Min’s death preceded the accession.'],
     [322,'建康','王敦入京','Wang Dun takes the capital','元帝削弱强藩的计划受挫。','The court failed to curb a powerful regional commander.']],
    [318,'史','同一座城，两次即位','Two accessions in one city','大兴元年','First year of Daxing','建业与建康是今南京在不同时期的名称。307年来此的司马睿还是宗室藩王，317年他以晋王身份承接西晋的政务，318年才改称皇帝。地图上的三个年份落在同一个地方，变化发生在朝廷所能代表的政治范围。','Jianye and Jiankang refer to the same city. A regional prince in 307, Sima Rui claimed kingship in 317 and imperial rank in 318. The place stayed put while his authority changed.']);
  person('wangdao','王导','Wang Dao','dongjin',[276,339],'茂弘 · 东晋宰辅','Statesman of Eastern Jin',['王茂弘'],'晉書/卷065','《晋书·王导传》','晉書/卷006',
    '王导字茂弘，琅邪临沂人。司马睿初到江东时，王导帮助他与当地大族建立联系，又设法安置南来的士人。他的从兄王敦握有重兵，起兵后王导仍留在朝廷。历经元、明、成三帝，王导在几次危机中维系着建康的政治秩序。',
    'Wang Dao helped Sima Rui recruit southern families and accommodate northern arrivals. When his cousin Wang Dun rebelled, he stayed at court, serving three Eastern Jin emperors in all.',
    '王导和王敦是否同进同退？','二人同属琅邪王氏，掌握的资源与作出的选择却不同。322年的建康最能看出分野。','The cousins shared a lineage but followed different courses in the crisis of 322.',print('NAJDA-290-0047_古聖賢像伝略5_(王導).jpg',476,795,475,1553,2143),
    [[307,'建业','接纳江东士人','Recruiting local leaders','协助司马睿争取顾荣、贺循等人。','He sought support from Gu Rong and He Xun.'],
     [318,'建康','辅立元帝','Serving the new emperor','晋室南渡后居中辅政。','He helped sustain the southern court.'],
     [322,'建康','宗族与朝廷','Family and court','王敦起兵，王导率族人至宫门待罪。','He led relatives to the palace gate as Wang Dun rebelled.'],
     [339,'建康','王导去世','Death of Wang Dao','成帝时去世。','He died under Emperor Cheng.']],
    [322,'史','宫门前的琅邪王氏','The Wang family at the palace gate','永昌元年','First year of Yongchang','上游王敦举兵，身在建康的王导却带着族人到宫门前请罪。一家人分别掌握地方军队与中央政务，平日是相互支持的条件，危急时也会成为彼此的牵累。把王导的传记与元帝本纪对照，可以看到皇帝仍然需要借重这位大臣。','One cousin commanded troops upriver. Another stood with his relatives at the palace gate. The same network that supported the court also made the loyalty of its officials a difficult question.']);

  path('关河与译场','From Guanzhong to the sutra halls','王猛在关中议政。几十年后，法显从长安出发，鸠摩罗什则由西向东进入长安。同一座城为何既是出发地，又是目的地？','Chang’an was a seat of government, a starting point for pilgrimage and a destination for translators.');
  person('wangmeng','王猛','Wang Meng','dongjin',[325,375],'景略 · 前秦宰辅','Minister of Former Qin',['王景略'],'晉書/卷114','《晋书·苻坚载记下》','晉書/卷113',
    '王猛字景略，北海剧人，早年在关中隐居。桓温北伐时，他穿着粗布衣服去军中议论形势，最终没有随军南下。苻坚即位后重用王猛，让他参与整顿吏治、治理京畿，又把进攻前燕的军队交给他。王猛去世八年后，前秦在淝水战败。',
    'Wang Meng met Huan Wen during a northern expedition but stayed in Guanzhong. He served Fu Jian as an administrator and commander, directing the campaign against Former Yan.',
    '前秦与后秦有何区别？','王猛辅佐的是苻氏前秦。后来迎鸠摩罗什入长安的姚兴属于姚氏后秦。','Wang Meng served the Fu house of Former Qin. The translators later worked for the Yao house of Later Qin.',print('Wang_Meng,_WuShuangPu_(1694,_1996).jpg',389,194,280,960,1280),
    [[354,'灞上','与桓温谈兵','Meeting Huan Wen','以桓温驻军区域标记关中会谈，具体地点未详。','The camp area represents the meeting. Its exact site is unknown.'],
     [357,'长安','入前秦政局','Serving Former Qin','苻坚即位后任用王猛。','Fu Jian entrusted him with government affairs.'],
     [370,'邺城','攻灭前燕','Conquest of Former Yan','前秦军攻入燕都。','The army entered the capital of Former Yan.'],
     [375,'长安','王猛病逝','Death of Wang Meng','苻坚失去重要辅臣。','Fu Jian lost a leading adviser.']],
    [370,'史','从长安到邺城','From Chang’an to Ye','前秦建元六年','Former Qin','长安在关中，邺城在太行山以东。王猛率军进攻前燕时，既要穿过山地，又要维持粮运。潞川交战中，前秦军袭击燕军辎重，继而逼近邺城。拿下都城之后，如何安置原先为燕效力的官员，又成了治理新占地区的难题。','Between Chang’an and Ye lay mountain passes and long supply lines. Striking Yan transport helped decide the campaign. The victors then had to govern the former enemy capital.']);
  person('faxian','法显','Faxian','dongjin',[337,422],'东晋僧人 · 求法旅行家','Buddhist pilgrim and translator',['释法显','法顯'],'佛國記','法显《佛国记》','https://igsnrr.cas.cn/cbkx/kpyd/dlxj/202009/t20200910_5692664.html',
    '法显是东晋时期的僧人。为寻找较完整的戒律文本，他从长安西行，经河西、西域和葱岭前往南亚，在摩揭陀等地学习语言、抄录经律。归程由海路经师子国，抵达山东沿海，再南往建康译经。他的行记留下了沿途城邑、寺院和交通的见闻。',
    'Faxian travelled overland from Chang’an to South Asia in search of monastic rules. He returned by sea via Sri Lanka and translated texts in Jiankang. His account describes travel, cities and monasteries.',
    '为何地图从西域跳到山东？','境外行程从略。两点间连线表示阅读次序，法显实际从南亚经海路返回。归国年份与登陆地点有异说。','Overseas stops are omitted. The line is a reading sequence. The landing year and site are debated.',drawing(0,0),
    [[399,'长安','西行求律','Leaving Chang’an','与同伴出发，目标是求取较完整的律藏。','He set out to find monastic texts.'],
     [400,'敦煌','准备渡沙','Preparing for the desert','约年。在河西取得补给后西行，境外路段从略。','Approximate year. Supplies preceded the desert crossing. Overseas legs are omitted.'],
     [412,'青州海岸','海路归来','Return by sea','通行纪年，今山东半岛沿海示意。','Conventional year. The coast is approximate.'],
     [413,'建康','南下译经','Translation in Jiankang','抵达建康，后与佛陀跋陀罗等合作译经。','He reached Jiankang and later collaborated with Buddhabhadra.']],
    [399,'旅','为什么要从长安出发','Why leave Chang’an?','按己亥年定位','Dated by the cyclical year','法显在开篇把出发的理由归结为律藏残缺。沿途每到一个地方，他都留意僧人如何饮食、如何集会、依什么规矩生活。这些细节让读者看到一套戒律在不同地方如何被执行。《佛国记》写抵达，也写等待季风、寻找向导和取得粮食。','Missing disciplinary texts prompted the journey. Faxian observed how communities ate, assembled and applied their rules. Travel depended on food, guides and seasonal winds.'],['约337—422（生卒有异说）','c. 337–422, disputed']);
  person('kumarajiva','鸠摩罗什','Kumarajiva','dongjin',[344,413],'龟兹高僧 · 译经家','Translator from Kucha',['罗什','鳩摩羅什'],'梁高僧傳/卷二','慧皎《高僧传》卷二','妙法蓮華經',
    '鸠摩罗什出身龟兹，少年曾随母亲外出求学。吕光攻破龟兹后，他被带往河西，在凉州停留多年。后秦姚兴迎他进入长安，召集僧众参与译经。《妙法莲华经》《维摩诘所说经》等译本流传深远，许多汉语读者由此接触佛教思想。',
    'From Kucha, Kumarajiva was taken east by Lü Guang and spent years in Liangzhou. At the court of Yao Xing in Chang’an he led collaborative translations including the Lotus Sutra.',
    '为何不标一个确定卒年？','传记与经录的纪年不一，有409年、413年等说。这里以译场活动的年代为主。','Accounts disagree on his death, with dates including 409 and 413. The map uses translation milestones.',drawing(1,0),
    [[384,'龟兹','吕光攻破龟兹','The fall of Kucha','此后被迫东行。','He was taken east after the conquest.'],
     [386,'姑臧','留居凉州','In Liangzhou','以吕光据姑臧之初定位河西时期，非精确抵达日。','A marker for the Liangzhou period, not an exact arrival date.'],
     [401,'长安','进入后秦都城','Arrival in Chang’an','姚兴迎请，译经活动逐步展开。','Yao Xing sponsored translation work.'],
     [406,'长安','译《妙法莲华经》','Translating the Lotus Sutra','依通行译年标注。','Conventional translation date.']],
    [406,'文','妙法莲华经','The Lotus Sutra','通行译年 · 长安译场','Conventional translation year','一部译经为何常只署一个人的名字？传记所记的长安译场里，有人讲解原文，有人记录，有人追问词义。主译者要在已经流行的汉语译词和新理解之间作出取舍。把经首的译者署名与传记中的讨论场景并读，便能看见这项集体劳动。','A single translator appears in the heading, yet biographies describe oral exposition, transcription and questions. The choice of Chinese vocabulary emerged from discussion.','妙法蓮華經'],['约344—413（卒年有异说）','c. 344–413, disputed']);

  path('山水与史笔','Landscapes and histories','永嘉的一场病、宣城的一次贬任、建康的一道修史诏，分别怎样改变了诗人和史家落笔的方式？','Illness, demotion and an imperial commission led to different ways of writing about place and time.');
  person('xielingyun','谢灵运','Xie Lingyun','nanbei',[385,433],'康乐公 · 山水诗人','Landscape poet',['谢康乐'],'宋書/卷67','《宋书·谢灵运传》','昭明文選/卷22',
    '谢灵运是东晋名将谢玄的孙子，曾袭封康乐公。入刘宋后，他被外放为永嘉太守，常游山水，离任后回到始宁经营庄园。山路、溪水和草木在他的诗中随着视线移动而展开。后来他出任临川内史，获罪徙广州，最终在广州被杀。',
    'A grandson of Xie Xuan, Xie Lingyun served in Yongjia and returned to his estate at Shining. His poems follow shifts in viewpoint across a landscape. He was executed in Guangzhou.',
    '池上楼的春景是哪一年？','通常系于永嘉任内次年春，标为423年。诗中无确日，坐标取郡治附近。','The poem is usually placed in the spring of 423. The pin marks the commandery seat.',print('Southern_and_Northern_Dynasties_poet_Xie_Lingyun.jpg',160,232,74,314,440),
    [[422,'永嘉','出任太守','Posted to Yongjia','由朝廷外放，赴今温州一带。','He took office in the Wenzhou area.'],
     [423,'永嘉','病后登楼','Looking out after illness','约年。诗中从病榻写到池塘。','Approximate date. His gaze moves from bed to pond.'],
     [423,'始宁','归居旧业','Back at Shining','离任后回到会稽山水之间。','He returned to his family estate.'],
     [433,'广州','岭南终章','Last days in the south','流徙广州后被杀。','He was executed after exile.']],
    [423,'诗','登池上楼','Climbing the Tower by the Pool','约作于永嘉任内','Probably written in Yongjia','开头的潜虬与飞鸿，一个深藏，一个高举，诗人却进退两难。直到久病的人掀开帷幕，诗才从心事转到耳目。草已经长出来，鸟声已经换了，他这才意识到春天来过。末尾重回离群独居的处境，眼前那一瞬生机因此格外短促。','The hidden dragon and soaring goose frame a dilemma. Only when the sick man opens his curtains do sights and sounds take over. Grass and birds reveal a spring he almost missed.','昭明文選/卷22']);
  person('fanye','范晔','Fan Ye','nanbei',[398,445],'蔚宗 · 《后汉书》作者','Historian of the Later Han',['范蔚宗'],'宋書/卷69','《宋书·范晔传》','https://lyj.nanyang.gov.cn/2024/04-08/402920.html',
    '范晔字蔚宗，顺阳人。刘宋初年入仕，后来因得罪彭城王刘义康，外任宣城太守。他采集前人所撰的多种东汉史书，重新撰成纪传，并在序、论、赞中表达自己的历史判断。晚年卷入拥立刘义康的案件，在建康被处死。',
    'Fan Ye drew on earlier histories of the Eastern Han during his posting to Xuancheng. His prefaces and appraisals give the work a distinctive voice. A court conspiracy case ended his life.',
    '今天读到的志也是范晔写的吗？','今本《后汉书》所附八志出自司马彪《续汉书》，不可把它们全部算到范晔名下。','The treatises in the received edition derive from Sima Biao’s continuation of Han history.',drawing(2,0),
    [[420,'建康','刘宋立国','A new dynasty','以刘宋朝廷标初仕背景，不定具体赴任地点。','The court marks his early career, not a specific journey.'],
     [432,'宣城','出任太守','Governor of Xuancheng','在外任期间开始整理东汉史事。','He began to arrange historical materials on the Eastern Han.'],
     [445,'建康','狱中论史','Writing from prison','在狱中致书亲属，回顾自己的史学写作。','A prison letter reflected on his work as historian.']],
    [432,'文','后汉书','History of the Later Han','宣城任职 · 非全书完成年','Start of a posting, not completion','东汉灭亡两百多年后，范晔面对的是多种前人史著。将人物放进同一组列传，就是一种选择。例如《党锢列传》把分散的个人遭遇排列起来，让读者看见士人声望、交游网络和朝廷禁令之间的关系。传末的论赞又留出了史家直接发言的位置。','Grouping individual lives in a collective biography makes an argument. In the biographies of those barred from office, personal reputations and court prohibitions become part of one story.','後漢書/卷67']);
  person('shenyue','沈约','Shen Yue','nanbei',[441,513],'休文 · 史家与诗人','Historian and poet',['沈休文'],'梁書/卷13','《梁书·沈约传》','宋書/卷100',
    '沈约字休文，吴兴武康人。少年时家遭变故，后来历仕宋、齐、梁。他在南齐奉诏修撰刘宋一代的历史，也参与永明年间关于诗歌声律的讨论。梁朝建立后，他长期居于朝廷中枢，留下兼具史家、文学家与官员身份的复杂经历。',
    'Shen Yue served three southern dynasties. Under Southern Qi he compiled the history of Liu Song and took part in debates on poetic sound. He became a senior minister of Liang.',
    '《宋书》写的是赵宋吗？','此处的宋是刘裕所建的刘宋。《宋书》纪传与诸志的写作进度也不同。','The subject is Liu Song, not the later Song dynasty. The treatises followed their own timetable.',drawing(0,1),
    [[487,'建康','奉诏修史','An imperial commission','齐武帝命撰刘宋国史。','Emperor Wu of Qi commissioned a history of Liu Song.'],
     [488,'建康','进呈纪传','Submitting the annals','先呈本纪与列传，诸志另有编纂过程。','The annals and biographies preceded the treatises.'],
     [502,'建康','参与梁初政务','A new court','萧衍建梁，沈约参与朝廷政务。','He served the new Liang court.'],
     [513,'建康','沈约去世','Death of Shen Yue','卒于梁武帝天监年间。','He died during the Tianjian era.']],
    [488,'文','宋书','Book of Song','纪传进呈年','Submission of annals and biographies','顺着《宋书》目录翻下去，先读到按年月排列的帝王本纪，再读到制度与人物。换一种排法，同一场政治变故就有了不同的主角。看范晔之死，可以把宋文帝本纪的朝廷视角与范晔传中的狱中自述对照起来。','The annals follow the court calendar, while individual lives preserve other voices. Compare Emperor Wen’s annals with the prison letter embedded in Fan Ye’s biography.','宋書/卷69']);

  path('梁都与茅山','The Liang court and Mount Mao','从皇帝到储君，再到宫城之外的学者。梁代的书籍、宗教和政务在建康与句曲山之间怎样流动？','Look beyond the palace to follow books, religious practice and policy between Jiankang and Mount Juqu.');
  person('xiaoyan','萧衍','Xiao Yan','nanbei',[464,549],'叔达 · 梁武帝','Emperor Wu of Liang',['梁武帝','萧叔达'],'梁書/卷03','《梁书·武帝纪下》','梁書/卷02',
    '萧衍字叔达，兰陵人。南齐末年在襄阳起兵，攻入建康后建立梁朝。他讲学、著述，支持佛经整理和寺院建设，又多次到同泰寺舍身。晚年接纳东魏降将侯景，后来侯景举兵围困台城。宫城陷落后，萧衍死于建康。',
    'Xiao Yan rose from Xiangyang to found Liang. A patron of scholarship and Buddhism, he repeatedly offered himself to Tongtai Monastery. He died after Hou Jing took the palace city.',
    '舍身就是退位吗？','本纪把舍身、群臣奉赎和返回宫廷连在一起。这个过程与另立新君的禅位礼不同。','The annals describe a ritual offering, redemption and return to court. No new emperor took office.',court('176.jpg',108,199,236,500,667),
    [[500,'襄阳','起兵反齐廷','Revolt at Xiangyang','南齐永元二年冬，举兵东下。','He began a campaign against the Qi court.'],
     [502,'建康','建立梁朝','Founding Liang','受齐禅，改元天监。','He took the throne and opened the Tianjian era.'],
     [527,'建康','同泰寺舍身','Offering at Tongtai','在都城举行舍身仪式。','He made a ritual offering of himself at the monastery.'],
     [549,'建康','台城陷落','The palace falls','侯景攻陷宫城，梁武帝随后去世。','Hou Jing took the palace. The emperor died soon after.']],
    [527,'史','皇帝走进同泰寺','An emperor enters a monastery','大通元年','First year of Datong','同泰寺靠近宫城，武帝可以从朝廷进入寺院，又在礼仪完成后回宫。舍身将皇帝暂时置于寺院的身份秩序中，群臣的反应则被写入本纪。对读几次舍身记录，会发现仪式规模与持续时间有别，不能把后一次的赎金套用到第一次。','A monastery close to the palace let the emperor move between court and religious life. The ceremonies varied. Later accounts of large payments should not be read into the first occasion.']);
  person('xiaotong','萧统','Xiao Tong','nanbei',[501,531],'德施 · 昭明太子','Crown Prince Zhaoming',['昭明太子','萧德施'],'梁書/卷08','《梁书·昭明太子传》','https://www.dpm.org.cn/lemmas/243875.html',
    '萧统字德施，梁武帝长子。生于襄阳，幼年被立为皇太子。他在东宫招集文士，搜集典籍，主持编选《文选》，也参与政务，曾为江南受灾地区的徭役问题进言。萧统先于父亲去世，未曾即位，后世以谥号称他为昭明太子。',
    'Born in Xiangyang, Crown Prince Xiao Tong gathered scholars and texts at court and led the compilation of the Wen xuan. He advised on public works and died before his father.',
    '选本能代表一代文学的全貌吗？','《文选》的序言说明取舍标准。没有入选的作品未必不重要，阅读时还须考虑编者怎样划分文体。','The anthology reflects criteria of selection and genre. An omission is not a verdict on a work’s importance.',print('昭明太子像.jpg',38,105,173,268,414),
    [[501,'襄阳','生于襄阳','Birth in Xiangyang','当时父亲萧衍已率军东下。','His father was campaigning eastward.'],
     [502,'建康','立为太子','Named heir','梁朝建立后确立储位。','The new dynasty appointed its heir.'],
     [530,'建康','上疏论水利','Memorial on labor','为吴兴等地征发民役一事上疏。','He questioned a labor levy for drainage works.'],
     [531,'建康','太子去世','Death of the heir','未即位而卒，谥昭明。','He died before succeeding to the throne.']],
    [530,'政','太子怎样算一笔水利账','The cost of draining a lake','中大通二年','Second year of Zhongdatong','吴兴连年受水灾，开渠泄水看来能长久受益。萧统的奏疏却从动工的当下算起。受灾户已有流离，邻郡收成也不齐，春天征发劳力还会耽误农作。把时间缩短到眼前这一季，工程的长期收益与百姓能否撑过春荒，便成了两个必须分别回答的问题。','Draining floodwater promised lasting gains. The prince asked whether displaced families and neighboring districts could spare workers at planting time. The immediate food supply changed the calculation.']);
  person('taohongjing','陶弘景','Tao Hongjing','nanbei',[456,536],'通明 · 华阳隐居','Scholar of materia medica',['华阳隐居','陶通明'],'梁書/卷51','《梁书·处士传》','本草經集注/卷第一',
    '陶弘景字通明，丹阳秣陵人。早年在南齐任职，后来辞官，隐居句容句曲山，自号华阳隐居。他整理道教典籍，也搜集药物的产地、形态与名称，编纂《本草经集注》。入梁后仍与朝廷保持书信联系，山中生活与宫廷学术并未隔绝。',
    'Tao Hongjing left the Southern Qi court for Mount Juqu. He edited Daoist writings, compared the names and origins of medicinal materials and maintained contact with the Liang court.',
    '今本是否保留原书全部面貌？','原书多有散佚，后世辑本利用残卷和其他本草的引文恢复文字。约500年用作编纂时期的标记。','The text survives through fragments and citations. The date around 500 is a guide to compilation.',print('TaoHongJing.jpg',56,79,40,150,232),
    [[492,'建康','辞去官职','Leaving court','离开南齐朝廷。','He left his post under Southern Qi.'],
     [492,'句曲山','入山隐居','A mountain retreat','隐居今句容茅山一带。','He settled in the Mao Mountains.'],
     [500,'句曲山','整理本草','Editing materia medica','约年，以居处标示编纂活动。','Approximate period, shown at his residence.'],
     [536,'句曲山','山中去世','Death on the mountain','梁大同二年卒。','He died in the second year of Datong.']],
    [500,'科','同名药物如何辨认','How to distinguish names and things','约年 · 文献史','Approximate date, textual history','同一个名字在两地可能指向不同东西，同一种东西又可能有几个名字。陶弘景把旧文、后人增补与自己的按语分层编排，常从产地和实物外形追问名称所指。今天用辑本读这些条目，还要分辨后世转引和原书文字之间的距离。','Different places might use a single name for several objects. Tao separated earlier texts from later additions and compared descriptions with local materials. The surviving compilations add a further layer of transmission.','本草經集注/卷第一']);

  path('江陵以北，建康以南','North and south of the Yangtze','侯景之乱改变了庾信与陈霸先的道路。前者在北方写故国，后者在南方建立陈朝。再从长安向东，观察北周怎样结束北方的分裂。','The upheaval under Hou Jing sent a poet north and helped a general rise in the south. From Chang’an, Northern Zhou would turn east against Northern Qi.');
  person('yuxin','庾信','Yu Xin','nanbei',[513,581],'子山 · 诗赋家','Poet and envoy',['庾子山'],'周書/卷41','《周书·庾信传》','寄王琳',
    '庾信字子山，南阳新野人。父亲庾肩吾也是文学家，父子曾同在梁朝宫廷供职。侯景起兵后，庾信辗转江陵。奉命出使西魏时，江陵陷落，他被留在北方，后来在北周任官。晚年诗赋里，江南故国与北方岁月一再交叠。',
    'Yu Xin served Liang as a writer and envoy. When Jiangling fell during his mission to Western Wei he remained in the north, later serving Northern Zhou. His poetry returns repeatedly to the lost south.',
    '诗中的玉关可以当作旅行地点吗？','玉关在诗中传达边塞阻隔的感受。这里仅用奉使长安之年定位入北经历，不断定写诗年份。','The frontier pass is a literary image. The embassy dates his move north, not the poem.',drawing(1,1),
    [[548,'建康','朱雀航守御','Defending a bridge','侯景军迫近，庾信奉命防守朱雀航。','He was ordered to defend the Zhuque pontoon bridge.'],
     [554,'江陵','奉梁命出使','A Liang embassy','以梁元帝都城标出使起点。','The Liang capital marks the mission’s origin.'],
     [554,'长安','使者滞北','Stranded in the north','出使西魏期间江陵失陷。','Jiangling fell while he was abroad.'],
     [581,'长安','晚年终点','End of a northern career','以北方朝廷所在地标晚年，非确切卒址。','The capital represents his final years, not an exact death site.']],
    [554,'诗','寄王琳','To Wang Lin','入北之年 · 诗作未确年','Embassy year, poem undated','前两句写路远、信少，读者已经知道一封信有多难送到。后两句偏把落泪写在拆信之前，像是刚认出故人的笔迹，情绪便已决堤。千行和万里一近一远，纸上看得见的是泪，纸外走不完的是归途。','Distance and infrequent messengers delay the letter. Tears appear in the poem before it is even opened. The immense distance outside the letter meets the most intimate of responses.','寄王琳']);
  person('chenbaxian','陈霸先','Chen Baxian','nanbei',[503,559],'兴国 · 陈武帝','Emperor Wu of Chen',['陈武帝','陈兴国'],'陳書/卷1','《陈书·高祖纪上》','陳書/卷2',
    '陈霸先字兴国，吴兴长城人。早年在岭南任职，侯景之乱时自始兴举兵北上，与王僧辩合力收复建康。梁元帝遇害后，两人围绕拥立何人发生冲突。陈霸先从京口袭取建康，掌握朝政，最后受梁禅建立陈朝。',
    'Chen Baxian marched north from Lingnan to fight Hou Jing alongside Wang Sengbian. A succession dispute divided the allies. Chen seized Jiankang and went on to found the Chen dynasty.',
    '为什么同一座城要读两次？','552年两人共同收复建康，555年陈霸先却在此袭杀王僧辩。盟友关系随局势而变。','In 552 the commanders were allies. In 555 Chen turned against Wang in the same city.',court('77.jpg',73,71,188,330,429),
    [[550,'始兴郡','岭南起兵','Mobilization in Lingnan','从今韶关一带起兵讨侯景。','He rallied against Hou Jing in the Shaoguan area.'],
     [552,'建康','收复都城','Recovering the capital','与王僧辩会师后进攻侯景。','He fought alongside Wang Sengbian.'],
     [555,'京口','从京口发兵','Setting out from Jingkou','转而举兵袭击王僧辩。','He turned on his former ally.'],
     [557,'建康','建立陈朝','Founding Chen','受梁禅，改元永定。','He took the throne and inaugurated the Yongding era.']],
    [555,'史','从并肩作战到京口出兵','When allies part','梁绍泰元年前后','Liang succession crisis','江陵失守后，建康要另立梁帝。王僧辩在北齐的军事压力下迎立萧渊明，陈霸先坚持拥立萧方智。他从京口发兵，沿江直指建康。两位平定侯景的盟友就此决裂，谁能控制江南政局，也取决于谁握有通往都城的水道。','After Jiangling fell the two allies backed different princes. From Jingkou, Chen could move directly up the river to Jiankang. Control of the waterway became a decisive political advantage.']);
  person('yuwenyong','宇文邕','Yuwen Yong','nanbei',[543,578],'祢罗突 · 北周武帝','Emperor Wu of Northern Zhou',['北周武帝','周武帝'],'周書/卷06','《周书·武帝纪下》','周書/卷05',
    '宇文邕是宇文泰之子。即位之初，朝政长期掌握在宇文护手里。他诛除宇文护后亲政，调整军政制度，并下令禁断佛、道二教。随后他亲自率军攻北齐，从汾河流域推进到晋阳、邺城。北齐灭亡次年，他在北征途中病重，返程去世。',
    'A son of Yuwen Tai, the Northern Zhou emperor removed the regent Yuwen Hu and imposed a ban on Buddhism and Daoism. He then led the conquest of Northern Qi and died the following year.',
    '灭北齐等于统一全国吗？','577年结束的是北周与北齐的对峙。长江下游仍有陈朝，直到589年才被隋所灭。','Northern Zhou defeated its northern rival in 577. Chen survived in the south until 589.',court('85.jpg',99,54,126,330,476),
    [[560,'长安','即皇帝位','Accession','即位之初由宇文护秉政。','Yuwen Hu controlled the court.'],
     [572,'长安','诛宇文护','Taking power','武帝开始亲掌政务。','The emperor took direct control.'],
     [574,'长安','禁断佛道','Religious prohibition','诏令僧尼、道士还俗。','A decree ordered Buddhist and Daoist clergy back to lay life.'],
     [576,'平阳','争夺晋州','Campaign for Jinzhou','北周以平阳为重要进攻目标。','Pingyang was a major objective.'],
     [577,'邺城','北齐灭亡','End of Northern Qi','周军进入北齐都城。','Zhou forces entered the Northern Qi capital.']],
    [574,'政','一纸禁令怎样改变身份','When a decree changes social status','建德三年','Third year of Jiande','诏令涉及经像，也涉及人。令僧尼和道士还俗，意味着一批原本属于宗教组织的人重新回到世俗户籍和赋役体系。读本纪能看出朝廷希望改变什么，至于各地寺院实际如何执行，还需要地方材料作证。','Ordering clergy back to lay life altered the relationship between monasteries and registered households. An imperial decree shows policy intent. Local implementation requires separate evidence.','周書/卷05']);

  // 百代群英 II. The last flag on a stop marks an event rather than a documented visit.
  v.parts=[{route:0,portrait:0},{route:v.paths.length,portrait:v.bios.length}];
  Object.assign(places,{
    许县:['Xu',113.89,34.02],官渡:['Guandu',114.02,34.77],下邳:['Xiapi',117.96,34.13],黎阳:['Liyang',114.55,35.68],
    柳城:['Liucheng',120.45,41.57],当阳长坂:['Changban',111.79,30.82],皖城:['Wan',116.58,30.63],益阳:['Yiyang',112.36,28.56],
    武昌:['Wuchang (Ezhou)',114.89,30.4],荡阴:['Dangyin',114.36,35.92],郏县:['Jia',113.21,33.97],
    寻阳:['Xunyang',115.96,29.72],石头城:['Shitou',118.74,32.05],樊溪:['Fanxi',114.84,30.39],
    平城:['Pingcheng',113.3,40.09],信都:['Xindu',115.58,37.55],韩陵:['Hanling',114.48,36.16],
    沙苑:['Shayuan',109.9,34.71],玉壁:['Yubi',111.01,35.56],平凉:['Pingliang',106.66,35.55],邙山:['Mount Mang',112.52,34.79]
  });
  const ink=(x,y)=>({...drawing(x,y),sheet:2});
  path('帐中与阵前','Counsel and command','一封回信，一次轻装远征，一场两军之间的会谈。三个人如何在消息不足时判断对手？','Read a letter, a rapid march and a negotiation between armies as decisions under uncertainty.');
  person('xunyu','荀彧','Xun Yu','sanguo',[163,212],'文若 · 汉尚书令','Han director of the secretariat',['文若','荀令君'],'三國志/卷10','《三国志·荀彧传》','三國志/卷01',
    '荀彧字文若，颍川颍阴人。离开袁绍投奔曹操后，他在曹操东征时协助守住兖州的据点，又力主迎奉汉献帝。朝廷迁许，他任尚书令，常在后方参与军国决策。晚年反对曹操进爵国公，随军南下时病留寿春。',
    'Xun Yu helped hold Yan Province for Cao Cao and urged him to receive Emperor Xian. He ran the Han secretariat at Xu and opposed making Cao Cao a duke.',
    '荀彧在官渡前线吗？','本传明记曹操写信问计。官渡只标战场。寿春之死另有异说，不据裴注所引传闻断定死因。','The advice came by letter. Guandu marks the battle. Accounts of his death differ.',print('Portrait_of_Xun_Yu.jpg',255,12,341,857,1329),
    [[196,'许县','天子都许','Court at Xu','献帝迁许，荀彧守尚书令。','He took charge of the Han secretariat.'],
     [200,'官渡','前线来信','A letter from the front','曹操粮少，问是否退回许县。此处为战场。','Cao Cao asked whether to withdraw. This pin marks the front.',true],
     [212,'寿春','病留寿春','Illness at Shouchun','南征途中留在寿春，卒于此。','He fell ill and died during the southern expedition.']],
    [200,'史','粮尽之前，退不退兵','Whether to withdraw','建安五年 · 书信往还','A wartime exchange','曹操想退回许县，引袁绍继续南进。荀彧把信里的一道粮草难题换了个问法。两军相持已久，先动的一方还能守住阵势吗？他认为袁绍投入兵力虽多，迟迟不能取胜也会生变，劝曹操等候战机。后来的乌巢之袭另有许攸提供消息，不能把两件事并成一条妙计。','Cao Cao considered drawing Yuan Shao south. Xun Yu argued that retreat might break his own line and that a prolonged stalemate also strained Yuan. Later intelligence about Wuchao came separately.']);
  person('guojia','郭嘉','Guo Jia','sanguo',[170,207],'奉孝 · 军师祭酒','Military adviser',['奉孝'],'三國志/卷14','《三国志·郭嘉传》','三國志/卷01',
    '郭嘉字奉孝，颍川阳翟人。早年见袁绍，后来经荀彧推荐进入曹操幕府。围下邳时，他劝曹操继续进攻。袁绍死后，郭嘉又主张暂缓进军，等待袁氏兄弟的矛盾暴露。他从柳城返回时病重，英年早逝。',
    'Recommended by Xun Yu, Guo Jia urged persistence at Xiapi and a pause against the heirs of Yuan Shao. He fell gravely ill returning from the Wuhuan campaign.',
    '柳城是不是郭嘉的卒地？','本传只说从柳城返回时病重。图上标北征方向，未据此指定病卒地点。','Liucheng marks the campaign, not a verified place of death.',print('GuoJia.jpg',68,0,134,285,581),
    [[198,'下邳','劝急攻吕布','Pressing the siege','军士疲倦，郭嘉仍劝继续进攻。','He advised persisting despite fatigue.'],
     [203,'黎阳','留待袁氏生变','A pause','黎阳战后，主张暂缓进逼袁谭、袁尚。','He urged a pause after fighting the Yuan brothers.'],
     [207,'柳城','北征乌桓','Northern expedition','标今朝阳一带，归途病重。','The campaign reached the Chaoyang area. He fell ill on the return.']],
    [207,'史','轻兵赶在消息之前','Outrunning the news','建安十二年 · 柳城之役','The Liucheng campaign','从河北到辽西，运粮的车队也会把大军的去向告诉沿途的人。郭嘉在行至易地时提出留下辎重，轻兵兼道。这个选择把军队能够携带的给养换成时间。把地图往回翻到黎阳，他又曾劝曹操停下来，两次建议都取决于对手还需要多久才能有所准备。','On the road to Liaoxi, a baggage train could give warning. Guo Jia advised leaving it behind to gain time. At Liyang he had earlier recommended waiting for a split between the Yuan brothers.']);
  person('lusu','鲁肃','Lu Su','sanguo',[172,217],'子敬 · 孙吴将领','General and envoy',['子敬'],'三國志/卷54','《三国志·鲁肃传》','三國志/卷47',
    '鲁肃字子敬，临淮东城人。早年与周瑜相交，经他引见孙权。曹操南下时，鲁肃赶赴荆州，在长坂与刘备相遇，推动双方合兵。周瑜去世后，他接管部众，移驻陆口，既要维持与刘备的联盟，也要面对双方争夺荆州诸郡的冲突。',
    'Zhou Yu introduced Lu Su to Sun Quan. Lu Su met Liu Bei at Changban, promoted an alliance, then inherited troops and negotiated a bitter territorial dispute.',
    '谁邀谁赴会？','鲁肃本传记他邀关羽相见，双方兵马退开，将领佩刀赴会。对话细节另见裴注引《吴书》。','Lu Su invited Guan Yu. The commanders met armed while troops stood apart.',print('LuSu.jpg',34,0,164,329,639),
    [[208,'当阳长坂','追及刘备','Meeting Liu Bei','在当阳长坂与刘备商议合力抗曹。','He discussed cooperation with Liu Bei.'],
     [214,'皖城','从攻皖城','Taking Wan','随孙权攻破皖城，地在今安徽潜山一带。','He joined Sun Quan near modern Qianshan.'],
     [215,'益阳','邀关羽相见','Meeting Guan Yu','两军相拒，双方约束兵马后会谈。','Troops kept their distance as the commanders met.']],
    [215,'史','益阳会面，谁的荆州','Whose Jing Province?','建安二十年 · 湘水两岸','On the Xiang River','鲁肃把争端追溯到刘备兵败南来、需要立足之地的时候。裴松之注引《吴书》又记下关羽的答辩，刘备也曾冒险出兵，难道可以一无所得？把两种说法并读，争论的恰是联盟中一方看作借出的土地，另一方如何计算共同作战的代价。','Lu Su recalled territory granted in a crisis. In a version preserved by Pei Songzhi, Guan Yu countered with the cost of fighting together. The dispute exposed two understandings of the alliance.']);
  path('竹林之后','Beyond the bamboo grove','同列竹林七贤，阮籍留下失眠的一夜，山涛写下举荐人才的评语，王戎却从军到了长江边。','One sleepless night, a file of appointments and a campaign across the Yangtze reveal three lives beyond the grove.');
  person('ruanji','阮籍','Ruan Ji','sanguo',[210,263],'嗣宗 · 阮步兵','Poet of Wei',['嗣宗','阮步兵','竹林七贤'],'晉書/卷049','《晋书·阮籍传》','詠懷詩_(夜中不能寐)',
    '阮籍字嗣宗，陈留尉氏人，父亲阮瑀以文章知名。他熟读《老子》《庄子》，善弹琴，与嵇康等人交游。曹爽用事时曾辞辟，后来先后在司马氏幕府任职，做过步兵校尉。传世五言《咏怀》组诗把许多难以明说的忧思留给了读者。',
    'A reader of Laozi and Zhuangzi, Ruan Ji played the qin and knew Ji Kang. He served the Sima family and wrote a sequence of poems about inner life.',
    '诗里的夜晚在哪一年？','首篇未署年月地点。以景元四年卒年收束生平，洛阳标魏廷背景，三处年标均不作写作地点或卒地的证据。','The opening poem is undated. Luoyang marks the court, not a proven setting for the poem or his death.',print('NAJDA-290-0047_古聖賢像伝略5_(阮籍).jpg',529,702,465,1539,2106),
    [[251,'洛阳','幕府更替','A change of patron','司马懿去世，本传接叙阮籍转入司马师幕府。','His biography records service under Sima Shi after Sima Yi died.',true],
     [254,'洛阳','魏廷授爵','A court title','曹髦即位，阮籍封关内侯。','He received a title on Cao Mao’s accession.',true],
     [263,'洛阳','景元四年冬','Winter of 263','本传记此冬去世。借魏都读诗，不定作年。','He died that winter. The poem itself is undated.',true]],
    [263,'诗','咏怀·夜中不能寐','Sleepless at night','卒年回读 · 诗无确年','Retrospective, poem undated','起身弹琴，原是人想为长夜添一点声音。隔着薄帷，月光照进来，风又吹动衣襟。等孤鸿与北林的鸟接过琴声，人的位置仿佛退到了画外。末句才落回一个“独”字。四周越有声，越显出无人应答。诗没有点出具体政敌，读到这里，不妨把那个问句再读一遍。','The speaker breaks the silence with a qin. Moonlight crosses the curtain, wind touches his collar and birds take up the sound. The final word of solitude makes us hear how little of this is an answer.']);
  person('shantao','山涛','Shan Tao','xijin',[205,283],'巨源 · 晋司徒','Jin minister',['巨源','山公','竹林七贤'],'晉書/卷043','《晋书·山涛传》','晉書/卷003',
    '山涛字巨源，河内怀人。早年与嵇康、阮籍相交，后来进入司马氏政权。魏晋易代时，他护送退位的曹奂前往邺城。入晋以后长期参与选官，为候选人分别写下评语，时称《山公启事》。晚年多次请求退职，拜司徒后不久去世。',
    'A friend of Ji Kang and Ruan Ji, Shan Tao escorted the former Wei ruler to Ye and evaluated candidates for office under Jin. He died shortly after becoming minister of education.',
    '《山公启事》写于一年吗？','本传将多次荐举合叙。太康三年是拜司徒之年，仅用来回顾此前选官经历。','The notices accrued over time. The year dates his appointment as situ.',print('NAJDA-290-0047_古聖賢像伝略5_(山濤).jpg',568,875,418,1536,2163),
    [[265,'邺城','护送陈留王','Escorting Cao Huan','魏帝退位为陈留王，山涛护送至邺。','He escorted the former emperor to Ye.'],
     [282,'洛阳','拜司徒','Appointed situ','《武帝纪》系于太康三年。','The annals date the appointment to 282.',true],
     [283,'洛阳','朝廷赐葬具','Funeral honours','正月去世，诏赐葬具，标颁诏地。','The court granted funeral honours.',true]],
    [282,'政','一份荐书，几位人选','A shortlist for office','太康三年 · 回看选官','Looking back at recruitment','一个职位出缺，山涛要揣摩皇帝的用意，也要列出可供选择的人。等任命下来，得官者有时并非名列最前的人，外间便怀疑他随意排定轻重。本传特别提到，他为所举的人各写评语。评语让人看见荐举的理由，也让荐举者的判断留在纸面上。','Appointments did not always follow the order of the shortlist. Shan Tao attracted criticism, but his written character sketches left a record of his judgments.']);
  person('wangrong','王戎','Wang Rong','xijin',[234,305],'濬冲 · 安丰侯','Marquis of Anfeng',['浚冲','王安丰','竹林七贤'],'晉書/卷043','《晋书·王戎传》','晉書/卷004',
    '王戎字濬冲，琅邪临沂人。年轻时与阮籍、嵇康往来，是竹林七贤中年纪最小的一位。入晋后历任地方长官，参与伐吴，进封安丰侯。晚年身逢八王之乱，随惠帝北行，兵败后辗转于邺城、洛阳之间，最后避乱郏县。',
    'The youngest of the Seven Sages, Wang Rong commanded troops against Wu. In the civil wars he accompanied Emperor Hui north and eventually fled to Jia.',
    '武昌是今天的武汉吗？','此处武昌在今湖北鄂州。王戎派罗尚、刘乔领前锋，图上标进攻目标。','This Wuchang is modern Ezhou. The pin marks the objective of his vanguard.',ink(0,0),
    [[280,'武昌','遣前锋攻吴','Vanguard against Wu','王戎遣罗尚、刘乔进攻武昌。','Luo Shang and Liu Qiao led the advance.',true],
     [304,'荡阴','随帝北行','Marching north','晋军在荡阴败绩，王戎又往邺城。','After defeat he went on to Ye.'],
     [305,'郏县','避乱而终','Refuge at Jia','永兴二年，卒于郏县。','He died at Jia.']],
    [280,'史','从竹林到长江北岸','From the grove to the river','太康元年 · 晋平吴','Jin conquers Wu','在地图上找武昌，要把目光从今天的武汉向东移到鄂州。王戎的前锋攻向这里，他本人督率大军临江，来降者带来了沿江城邑。渡江后，他又要安抚新附之人。把攻城、受降、安民分开看，便能读出一场战争怎样转入地方治理。','Find ancient Wuchang east of Wuhan. Wang Rong sent a vanguard ahead, received surrenders by the river and crossed to reassure new subjects. The sequence turns a campaign into a problem of government.','晉書/卷003']);
  path('建康之围','Relief of Jiankang','回到咸和三年。沿江向东，温峤在寻阳调兵，陶侃进至建康城外，郗鉴还要守住通往三吴的路。','In 328 follow the relief fleets downstream, then look east at the supply routes beyond the capital.');
  person('taokan','陶侃','Tao Kan','dongjin',[259,334],'士行 · 长沙郡公','Commander of the middle Yangtze',['士行','陶士行'],'晉書/卷066','《晋书·陶侃传》','晉書/卷007',
    '陶侃字士行，出身寒微，由地方小吏起家。在长江中游平定杜弢等部后，一度远任广州刺史，又回到荆州。苏峻攻陷建康，陶侃之子陶瞻遇害。温峤等人推他为盟主，他率水军东下。晚年仍统领数州军务，病重时交还印节。',
    'Tao Kan rose from local office to command on the middle Yangtze. After his son died in the fall of Jiankang he headed the relief coalition. He returned his seals before his death.',
    '陶侃攻打的是哪座城？','石头城是建康西面的江防据点。此处标战事范围，不能按今天长江岸线复原船位。','Shitou guarded the west of the capital. Modern banks cannot locate the ships precisely.',print('任熊_人物山水册_6.jpg',499,499,223,1545,1219),
    [[328,'石头城','水军东下','Fleet downstream','陶侃等进至蔡洲，又遣将进攻石头城，标战区。','The fleet reached Caizhou and attacked the Shitou sector.',true],
     [330,'寻阳','擒郭默','Capturing Guo Mo','郭默杀江州刺史刘胤，陶侃率军讨平。','He suppressed Guo Mo after the killing of Liu Yin.'],
     [334,'樊溪','归还印节','Returning the seals','交付军务后卒于樊溪，约标今鄂州一带。','He died near present-day Ezhou after handing over command.']],
    [328,'史','盟主为何想过退兵','Why consider withdrawing?','咸和三年 · 石头城外','Outside Shitou','联军顺江抵达，战事却没有立刻结束。粮食紧张，陶侃一度打算退回上游。温峤举昆阳、官渡两次以少胜多的战例，劝他合力决战。把视线从石头城移向上游，就能明白盟主同时惦记的，还有远在身后的本镇。','As provisions dwindled Tao Kan considered withdrawing upriver. Wen Jiao recalled Kunyang and Guandu to urge a joint stand. Its leader also had distant bases to defend.','晉書/卷067']);
  person('wenjiao','温峤','Wen Jiao','dongjin',[288,329],'太真 · 江州刺史','Governor of Jiang Province',['太真','温太真'],'晉書/卷067','《晋书·温峤传》','晉書/卷007',
    '温峤字太真，太原祁人。早年跟随刘琨在北方作战，奉命渡江联络江左，后来留在东晋朝廷。王敦举兵时，他参与守卫建康。出任江州刺史后，苏峻之乱又起，温峤联络陶侃、郗鉴等人救援京师，平乱后不久病逝。',
    'Wen Jiao served Liu Kun in the north before crossing the Yangtze as envoy. He defended Jiankang and later coordinated relief from Jiang Province.',
    '寻阳这一站怎样定年？','本传把屯兵连在起兵之后叙述，依《成帝纪》咸和三年正月系于328年，位置约标今九江一带。','The annals place his halt near modern Jiujiang in the first month of 328.',ink(1,0),
    [[326,'武昌','出任江州刺史','Governor of Jiang','受命镇武昌，约在今鄂州。','He took up command at ancient Wuchang.'],
     [328,'寻阳','舟师赴援','Sending relief','驻军寻阳，先遣水军救援京师。','He sent ships ahead to relieve the capital.'],
     [329,'石头城','迎回成帝','The emperor rescued','石头城战局逆转，成帝被护送至温峤船上。','The emperor was brought aboard his ship.']],
    [328,'史','寻阳的船，等谁同行','Whom should the fleet await?','咸和三年 · 寻阳','Xunyang in 328','温峤先派船出发，自己还有一件更难的事。陶侃介意自己未受明帝托孤，京城陷落后，庾亮又到了温峤这里。温峤和庾亮起先互推对方，后来采纳温充的建议，推陶侃主持联军。这样一来，上游的军队才有了共同听令的人。沿江而下的那些船，也把原本难以共事的人载到了同一处战场。','Wen sent ships ahead. Yu Liang had fled to him, while Tao Kan resented exclusion from the late emperor’s council. Backing Tao as commander gave the fleets a common authority.']);
  person('chijian','郗鉴','Chi Jian','dongjin',[269,339],'道徽 · 高平金乡人','Eastern Jin commander',['郗鑒','道徽','郗道徽'],'晉書/卷067','《晋书·郗鉴传》','晉書/卷007',
    '郗鉴字道徽，高平金乡人。北方战乱时，他聚集乡人保守山险，后来南渡，镇守广陵。苏峻攻入京师，郗鉴主张控制建康以东的要道，截断叛军的粮运。乱平后经营京口，历任司空、太尉，成为东晋倚重的方面重臣。',
    'Chi Jian sheltered displaced families in the north and later commanded at Guangling. He sought to close the eastern supply routes and strengthened Jingkou.',
    '守京口和救建康有何关系？','京口是郗鉴提出的防守重心。交战还涉及丹徒、曲阿等地，不把几座营垒合为一处。','Jingkou was the focus of a plan extending to Dantu and Qu’e.',ink(2,0),
    [[326,'广陵','兼领徐州','Additional command','镇广陵期间，兼领徐州刺史。','He added Xu Province to his responsibilities.'],
     [328,'京口','筹划断粮','Supply routes','遣人告温峤，建议守京口、截东道。标防区。','He proposed securing Jingkou and blocking the eastern route.',true],
     [329,'建康','论功授司空','Honours after victory','平乱后朝廷授司空，标授命朝廷。','The court appointed him sikong.',true],
     [338,'建康','进太尉','Grand commandant','咸康四年，朝廷调整辅政重臣的职任。','The court promoted him to grand commandant.',true]],
    [328,'史','守在都城的下游','Defending downstream','咸和三年 · 京口','Jingkou in 328','陶侃、温峤的船从上游赶来，郗鉴却把目光投向下游。倘若叛军挟持天子向会稽转移，既可逃出包围，又能就地获取粮食。郗鉴想用几处营垒扼住道路，再把附近物资收进城内。京口与建康之间的这段路，决定了叛军还能往哪里走。','While relief came downstream, Chi Jian looked farther east. Fortified routes and stores moved inside walls could block both a retreat with the emperor and access to grain.']);
  path('平城与东西魏','Pingcheng and the two Wei courts','先看平城朝廷怎样清查户口，再到沙苑，对读东西魏两方史书如何解释同一场胜负。','Begin with household registration at Pingcheng. At Shayuan compare rival accounts of the same battle.');
  person('fenghou','冯太后','Empress Dowager Feng','nanbei',[442,490],'文明太后 · 北魏','Northern Wei regent',['文明太后','文明皇后','冯太皇太后'],'魏書/卷13','《魏书·皇后列传》','魏書/卷7上',
    '冯氏是北魏文成帝皇后。献文帝年幼即位，她在诛除乙浑后临朝听政，后来亲自抚养孝文帝。献文帝去世，她以太皇太后身份再次临朝。平城朝廷在此期间实行俸禄、均田和三长等制度。她去世后，孝文帝才将都城迁往洛阳。',
    'Empress Feng governed twice and raised Emperor Xiaowen. Salaries, land allotments and a household administration system took shape under the regency at Pingcheng before the later move to Luoyang.',
    '哪项制度能看到她的明确意见？','《魏书·李冲传》载她支持三长制的理由。均田诏见孝文帝纪，不把朝廷诏令一概署作太后亲拟。','Li Chong’s biography records her support for household heads. The land decree appears in the emperor’s annals.',ink(0,1),
    [[476,'平城','再度临朝','Regency resumed','献文帝去世，尊为太皇太后，再次听政。','She resumed government as grand empress dowager.'],
     [484,'平城','班俸禄','Official salaries','太和八年，朝廷颁行俸禄制度。','The court introduced salaries for officials.',true],
     [485,'平城','诏令均田','Land allocation','太和九年，遣使与州郡长官办理授田。','Envoys were sent to oversee land allocation.',true],
     [486,'平城','议立三长','Household heads','李冲提议，文明太后表示支持。','She backed Li Chong’s proposal.'],
     [490,'平城','太后去世','Death at Pingcheng','太和十四年，崩于太和殿。','She died in Taihe Hall.']],
    [486,'政','户籍里消失的人家','Households missing from the rolls','太和十年 · 三长制','Household reform in 486','有些人家依附豪强，官府的户籍上看不见他们。李冲提出设邻长、里长、党长，让基层有人清点户口。反对者担心农忙时查户扰民。冯太后支持此议，理由是赋役有了共同尺度，隐漏的户口也能查出。把它和前一年均田诏连读，便会追问，官府要按户口授田征役，先得知道谁住在哪里。','Li Chong proposed three levels of local heads to register households obscured by powerful patrons. Critics feared disruption to farming. Feng argued that registration could make obligations predictable and bring hidden households onto the rolls.','魏書/卷53']);
  person('gaohuan','高欢','Gao Huan','nanbei',[496,547],'贺六浑 · 东魏权臣','Eastern Wei commander',['贺六浑','齐神武帝','高神武'],'北齊書/卷1','《北齐书·神武帝纪上》','北齊書/卷2',
    '高欢成长于北方边镇，早年在尔朱荣部下任职。起兵信都后，他在韩陵击败尔朱氏联军，控制北魏朝政。北魏分裂，他拥立孝静帝，以晋阳为军事重镇，长期与关中的宇文泰对峙。儿子高洋代魏建齐后，高欢被追尊为帝。',
    'Gao Huan rose in the northern garrisons, defeated the Erzhu forces and dominated Eastern Wei from Jinyang. His son Gao Yang founded Northern Qi after his death.',
    '为何史书称东魏将领为神武帝？','《北齐书》用后来的追尊称号。高欢在世时没有登基。玉壁曾两次受围，这里取韦孝宽守城的一次。','The imperial title was posthumous. This entry follows the later siege defended by Wei Xiaokuan.',ink(1,1),
    [[531,'信都','起兵信都','Rising at Xindu','以信都为据点，今河北冀州一带。','He established a base near modern Jizhou.'],
     [532,'韩陵','击败尔朱氏','Victory at Hanling','在邺城附近击败尔朱氏联军。','He defeated the Erzhu coalition near Ye.'],
     [537,'沙苑','西进受挫','Defeat at Shayuan','东魏军在今陕西大荔一带败退。','His army withdrew after defeat near Dali in Shaanxi.'],
     [546,'玉壁','围城未克','Siege of Yubi','围攻韦孝宽所守玉壁，未能攻克。','Wei Xiaokuan held the fortress.']],
    [537,'史','退了几步之后','A step back at Shayuan','东魏天平四年','Eastern Wei, 537','《北齐书》写东魏军受地形限制，稍稍后撤，西魏军趁势鼓噪而进。本纪没有细写高欢想怎样重新布阵，只说部伍随即大乱。再看宇文泰一篇，同一个瞬间换成了对方等待多时的战机。两书可以相互参照，战果数字仍要谨慎。','The Northern Qi history stresses constricted terrain and a small withdrawal. Western Wei pressed the opening. The rival narrative treats this moment as an opportunity prepared in advance.','北齊書/卷2']);
  person('yuwentai','宇文泰','Yuwen Tai','nanbei',[507,556],'黑獭 · 西魏丞相','Western Wei statesman',['黑獭','周文帝','宇文黑獭'],'周書/卷01','《周书·文帝纪上》','周書/卷02',
    '宇文泰出身武川，随贺拔岳进入关陇。贺拔岳遇害后，他赶到平凉接掌旧部，迎接西行的北魏孝武帝。西魏建立后，他掌握军政，凭关中与东魏抗衡，晚年推行六官制度。他去世的次年，儿子宇文觉建立北周。',
    'Yuwen Tai took over Heba Yue’s troops at Pingliang. He governed Western Wei from the Guanzhong region. His son founded Northern Zhou the year after his death.',
    '沙苑之战是谁在记述？','《周书》以北周先祖为中心，称宇文泰为太祖。与《北齐书》对读，沙苑标古战场区域。','The Zhou history looks back on him as a dynastic ancestor. The pin indicates the battlefield region.',ink(2,1),
    [[534,'平凉','接掌旧部','Taking command','贺拔岳遇害，宇文泰驰赴平凉。','He rode to Pingliang after Heba Yue was killed.'],
     [537,'沙苑','迎战东魏','Facing Eastern Wei','在沙苑一带击败高欢。','He defeated Gao Huan near Shayuan.'],
     [543,'邙山','邙山失利','Reverse at Mount Mang','夜登邙山交战，西魏军先胜后退。','Initial gains gave way to a retreat.']],
    [537,'史','芦苇间等来的战机','Waiting in the reeds','西魏大统三年','Western Wei, 537','《周书》把读者带到渭水附近的苇地。宇文泰采纳李弼的建议，利用地势隐蔽军队，约定闻鼓而起。东魏军逼近时，队伍渐乱，埋伏才发动。读到这里，再回看高欢本纪里的狭窄地形，便能理解同一片苇地为何一边写作障碍，一边写作掩护。','In the Zhou account Li Bi recommends concealment in reeds. The troops wait for drums as the approaching force loses order. Ground that one account treats as an obstacle becomes cover in the other.','周書/卷02']);

  // 百代群英 III. Period-only stops use a sorting/map anchor, not an asserted date.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,
    title:['乱世风骨与文明传承','Integrity and inheritance in an age of division']});
  Object.assign(places,{
    怀县:['Huai County',113.36,35.04],沛国:['Pei',116.94,34.72],姑孰:['Gushu',118.49,31.56],始平:['Shiping',108.49,34.3],吴兴:['Wuxing',120.09,30.87],庐山:['Mount Lu',115.98,29.56],
    衡山:['Mount Heng',112.7,27.27],三山:['Sanshan',118.63,31.91],罗浮山:['Mount Luofu',114.06,23.26]
  });
  const lateWei=['魏末','Late Wei'],earlyJin=['西晋初','Early Western Jin'],wudi=['晋武帝时','Under Emperor Wu of Jin'];
  const silk=(x,y)=>({sheet:3,crop:[627*x,627*y,627,1254,1254]});
  const relief=(x,y,w)=>({asset:'bamboo.jpg',source:'Seven_Sages_in_Bamboo_Glove2.JPG',crop:[x,y,w,1513,691]});
  const jin49='晉書/卷049',song93='宋書/卷93',monks='https://zh.wikisource.org/zh-hant/梁高僧傳/卷六';
  const uncertain=['生卒年未详','Dates uncertain'];
  path('故人、酒与弦声','Friends, wine and strings','从山阳旧居的笛声读到阮咸的琵琶。向秀、刘伶、阮咸与前两批四位合读，竹林七贤至此齐聚。','A flute, a wine vessel and a lute complete the circle of seven sages across three parts.');
  person('xiangxiu','向秀','Xiang Xiu','sanguo',[227,272],'子期 · 注庄学者','Commentator on Zhuangzi',['子期','竹林七贤'],jin49,'《晋书·向秀传》','思舊賦',
    '向秀字子期，河内怀人。少年时受山涛赏识，爱读老庄。他给嵇康打铁做过帮手，也曾与吕安在山阳灌园。嵇康死后，他随郡中上计之役入洛，后来任黄门侍郎。他为《庄子》作注，郭象又有增广，今本中两人的文字已很难逐句分开。',
    'Xiang Xiu helped Ji Kang at the forge and gardened with Lü An. After Ji Kang died he entered government service. Guo Xiang later expanded his work on the Zhuangzi.',
    '旧居的笛声响在哪一年？','赋序写明旧庐与笛声，正文点出山阳。本传把作赋与入洛相联，未记确年。地图按魏末定位。','The preface and text locate the house at Shanyang. The biography connects the work with travel to Luoyang without fixing a year.',relief(1210,236,182),
    [[250,'怀县','籍贯河内怀','Home county','本传所记籍贯，约今河南武陟一带。不定出生年月或出生地。','His recorded home county near Wuzhi, not a dated birthplace.',['籍贯','Origin']],
     [262,'山阳','过故人旧居','The old house','嵇康、吕安身后，向秀经过旧居，听见邻人吹笛。','He heard a neighbour’s flute after the deaths of Ji Kang and Lü An.',lateWei],
     [264,'洛阳','随郡计入洛','To Luoyang','本传记司马昭问及他的隐居之志。','Sima Zhao questioned him about his wish for seclusion.',lateWei]],
    [262,'文','思旧赋','Remembering old friends','含序 · 作年未详','With preface, undated','开篇是邻人的笛声，写到中间，却听见了嵇康临刑前的琴声。一声来自此刻，一声只能在记忆里听见。屋子还在，向秀一步步走到空巷，偏偏没有写进门后的情景。直到笛声断而复起，他才停下车，拿起笔。这篇赋保留了一个人迟迟不愿离开的时间。','A neighbour’s flute gives way to the memory of Ji Kang’s last qin performance. The house survives, but we never go inside. When the tune resumes the traveller halts to write.'],uncertain);
  person('liuling','刘伶','Liu Ling','xijin',[221,300],'伯伦 · 建威参军','Writer and former military aide',['伯伦','竹林七贤'],jin49,'《晋书·刘伶传》','酒德頌',
    '刘伶字伯伦，沛国人。《晋书》说他平时话少，择友谨慎，与阮籍、嵇康却一见相契。他做过建威参军，西晋泰始初参加对策，力陈无为而治，未获调任。传记写了许多饮酒轶事，他笔下的大人先生则把争论引向礼法和人的尺度。',
    'A quiet man who befriended Ruan Ji and Ji Kang, Liu Ling served as a military aide. His argument for minimal intervention did not win him a new post under Jin.',
    '可以把颂中的先生当作刘伶本人吗？','大人先生是作品中的人物。泰始初是本传记载的对策时期，洛阳标朝廷，颂的作年和地点不详。','The speaker is a literary character. The date refers to an examination at the start of Taishi, not the undated work.',relief(642,216,177),
    [[250,'沛国','籍贯沛国','Home region','本传仅记沛国，借曹魏治所沛县示意，不指认出生地。','The Wei administrative seat at Pei represents the region, not his birthplace.',['籍贯','Origin']],
     [260,'山阳','竹林交游','Friends in the grove','与嵇康、阮籍交游，标竹林传统所系地区，不定聚会日期。','The traditional region of the grove, not a dated gathering.',lateWei],
     [266,'洛阳','对策论无为','On nonintervention','本传只记泰始初，标西晋朝廷。','His response is dated only to early Taishi.',['泰始初','Early Taishi']]],
    [266,'文','酒德颂','In praise of wine','对策时期回读 · 颂无确年','An undated work','先把天地缩到一天，把日月安在门窗上。读者跟着大人先生把视野放远，再回头看两位怒气冲冲的说教者，原本声势惊人的礼法争论，竟小到像两只虫子。题目里最出人意料的字是“德”。通常拿来褒扬品行的颂体，竟给了一个不肯循规蹈矩的人。','The sun and moon become windows and two angry moralists dwindle to insects. The surprise lies in the genre itself, a formal tribute to a man who refuses convention.'],uncertain);
  person('ruanxian','阮咸','Ruan Xian','xijin',[230,290],'仲容 · 音乐家','Musician and official',['仲容','阮仲容','竹林七贤'],jin49,'《晋书·阮籍传附阮咸》','晉書/卷043',
    '阮咸字仲容，阮籍的侄子。叔侄二人同列竹林七贤。阮咸历任散骑侍郎等职，山涛曾荐他主管选官，晋武帝没有采纳。他精通音律，善弹琵琶，与荀勖讨论乐律，后来出任始平太守。传中还写到他与晚辈阮脩的音乐交往。',
    'A nephew of Ruan Ji, Ruan Xian played the lute and discussed pitch with Xun Xu. Shan Tao proposed him for personnel duties. He later governed Shiping.',
    '本传能证明他发明了阮琴吗？','本传记他善弹琵琶，没有记他发明某种乐器。始平标郡治槐里一带，任职年份未详。','The biography records his playing, not an invention. The date of his Shiping appointment is unknown.',print('晋阮咸.jpg',58,80,310,400,550),
    [[260,'山阳','叔侄同游','Uncle and nephew','与阮籍同为竹林之游，图示传统关联地。','The grove is a traditional association.',lateWei],
     [275,'洛阳','山涛荐才','A recommendation','山涛荐他典选，武帝未用，标朝廷。','The emperor declined Shan Tao’s proposal.',wudi],
     [280,'始平','出补太守','Governor of Shiping','郡治约在今陕西兴平一带，未详到任年。','The commandery seat was near modern Xingping.',['西晋 · 年未详','Western Jin, undated']]],
    [275,'史','听得清浊，能否识人','From pitch to judgment','武帝在位时 · 荐举未确年','Undated recommendation','山涛推荐阮咸时，说他辨得清浊，外物难以使他动摇。这个评价落在一位精通音律的人身上，读来仿佛在说听觉，山涛却是要请他选官。晋武帝在意的是他的饮酒与放达。两人看的是同一个人，心目中值得托付人事的标准却相去甚远。','Shan Tao’s praise of discrimination sounds almost musical. He wanted Ruan to assess officials. Emperor Wu instead worried about his drinking and disregard for convention.'],uncertain);

  path('笔下见山河','The landscape of the brush','从顾恺之笔下的眼神、王献之没有题写的匾额，到宗炳画在居室里的群山，看笔墨怎样留住人的选择。','A painted gaze, a blank plaque and mountains on a wall tell us what artists chose to leave behind.');
  person('gukaizhi','顾恺之','Gu Kaizhi','dongjin',[345,406],'长康 · 画家','Painter',['长康','顾长康'],'晉書/卷092','《晋书·文苑·顾恺之传》','晉書/卷098',
    '顾恺之字长康，晋陵无锡人。先后在桓温、殷仲堪幕府任参军，义熙初为散骑常侍。《晋书》既写他的谈谐，也记他如何替裴楷、谢鲲等人造像。他画人物时，会想这个人适合放在什么地方，又该让他的目光投向何处。',
    'Gu Kaizhi served Huan Wen and Yin Zhongkan. Accounts of his portraits consider where a subject belongs and where the eyes should look.',
    '传记里的作画故事就是画作年表吗？','点睛等故事没有确年。以荆州幕府为阅读背景，不能据此给传世摹本确定作者和年代。','The anecdotes are undated and do not authenticate surviving copies.',print('Gu_Kaizhi.jpg',357,4,326,991,1357),
    [[373,'姑孰','桓温幕府旧事','Huan Wen’s staff','曾任桓温参军。此标桓温驻镇地，非墓址。','Huan Wen’s base, not a tomb site.',['桓温在世时','Before Huan Wen died']],
     [395,'江陵','殷仲堪幕中','In Jing Province','任参军，曾借布帆归去，途中遭风。','He borrowed sails from Yin Zhongkan and ran into a storm.',['太元后期','Late Taiyuan']],
     [405,'建康','入为散骑常侍','Court service','本传系于义熙初，未记确年。','The appointment dates to early Yixi.',['义熙初','Early Yixi']]],
    [395,'史','为什么迟迟不画眼睛','Why leave the eyes blank?','荆州幕府时期回读','An undated painting anecdote','画完一个人，顾恺之有时会把眼睛空上几年。读《晋书》所记另外两件事，就能明白他等待的是什么。他给裴楷颊上添了三根毛，又把谢鲲放到山岩间。极少的几笔，甚至人物身外的一块石头，都可能比端正齐全的五官更贴近一个人。','A few hairs on Pei Kai’s cheek and rocks around Xie Kun help explain the unfinished eyes. A minute detail or a setting can carry the sitter’s character.'],['约345—406年，生卒有异说','c. 345–406, disputed']);
  person('wangxianzhi','王献之','Wang Xianzhi','dongjin',[344,386],'子敬 · 书法家','Calligrapher',['子敬','王大令','二王'],'晉書/卷080','《晋书·王羲之传附王献之》','晉書/卷009',
    '王献之字子敬，王羲之之子，后人合称父子为二王。他自幼习书，也擅绘画。谢安赏识他，请他担任长史。王献之后任吴兴太守、中书令。谢安去世，朝中议论应当如何追赠，王献之上疏陈述谢安的功劳。',
    'The son of Wang Xizhi, Wang Xianzhi was a calligrapher and painter. He served Xie An and later defended his record at court.',
    '太极殿榜是他的传世作品吗？','本传记谢安试探他的意愿，最后没有勉强。385年所系的是谢安身后议礼。','Xie An sounded him out and did not press him. The honours debate dates to 385.',print('Du_Jin_-_Wang_Xianzhi_(Wang_Hsien-Chih)_and_Two_Wives_Among_Willows_and_Rocks_-_Walters_355.jpg',627,1000,185,1101,1799),
    [[380,'建康','谢安试问题榜','A request for calligraphy','新起太极殿，谢安借旧事探问。','Xie An raised the matter indirectly.',['太元年间','Taiyuan era']],
     [383,'吴兴','出守吴兴','Governing Wuxing','本传记出任吴兴太守，随后征拜中书令。','He governed Wuxing before heading the secretariat.',['太元年间','Taiyuan era']],
     [385,'建康','上疏论谢安','Memorial for Xie An','谢安去世，王献之上疏申明其功。','He argued for honours after Xie An died.',true]],
    [385,'史','一块未题的匾，一封主动写的疏','The plaque and the memorial','太元十年 · 回看题榜旧事','After Xie An’s death','谢安想请王献之为新殿题榜，先讲了一个前代书家悬身高处写字的故事。王献之听出用意，反问朝廷怎能这样对待大臣。谢安便收住话头。后来要为故去的谢安争取应有的礼遇，王献之却主动提笔。两次动笔与否，写出了他们相处的分寸。','Xie An tested a request with an anecdote about a calligrapher working at a dangerous height. Wang objected and Xie let it drop. After Xie died, Wang took up his brush unasked to defend him.']);
  person('zongbing','宗炳','Zong Bing','nanbei',[375,443],'少文 · 山水画家','Landscape painter',['少文','宗少文'],song93,'《宋书·隐逸·宗炳传》',monks,
    '宗炳字少文，南阳涅阳人，通琴书，喜游山。他多次谢绝征辟，曾到庐山随慧远研习佛理，也曾游荆山、巫山，南登衡山。患病回到江陵后，他将游历过的景物画在居室里，从此足不出户也能重游山水。',
    'Zong Bing declined court posts, studied with Huiyuan and travelled to Mount Heng. Illness brought him back to Jiangling, where he painted landscapes he remembered.',
    '画在室内的群山还在吗？','《宋书》记其作画之事，本文不为这些图像指认现存真迹。443年是卒年。','The biography describes the pictures. No surviving original is identified here.',silk(0,0),
    [[412,'江陵','辞刘裕征辟','Declining Liu Yu','刘裕平刘毅后领荆州，征为主簿，宗炳未就。标征辟地。','Liu Yu invited him to serve in Jing Province.',true],
     [415,'庐山','从慧远问学','Study on Mount Lu','本传记他就慧远研习文义。','He studied texts with Huiyuan.',['东晋末','Late Eastern Jin']],
     [420,'建康','再辞太子舍人','An invitation at court','刘宋建立，朝廷征为太子舍人，未赴任。','He declined a position in the crown prince’s household.',true],
     [435,'衡山','结屋衡山','A mountain retreat','曾于衡山结屋，游历次序依本传，未详确年。','He built a retreat here. The year is unknown.',['游年未详','Undated journey']],
     [443,'江陵','病归后的山水','Mountains at home','晚年病归江陵，元嘉二十年卒。标晚年居处。','He returned to Jiangling in illness and died in 443.',true]],
    [443,'史','不出屋门，怎样再游名山','Travelling without leaving home','卒年回读 · 作画无确年','Looking back at the end of his life','宗炳先有一张用双脚走出来的地图。到年老生病，他把走过的地方一一画在室内。传记还保留了声音的线索，他弹起琴，希望群山都能回应。把画、琴和人的位置合在一起看，他设想的山水画可以让观者身在其中。','Zong first mapped the mountains on foot. Later he surrounded himself with their images and imagined them answering his qin. The room joined painting, sound and remembered travel.']);

  path('诗里的去与留','Parting in three poems','鲍照写水流四散，谢朓回望京城，萧纲从秋扇写起。读三首完整的诗，看人怎样面对身不由己的离别。','Read three complete poems through a stream, a receding city and a fan put aside in autumn.');
  person('baozhao','鲍照','Bao Zhao','nanbei',[414,466],'明远 · 鲍参军','Liu Song poet',['明远','鲍参军'],'https://zh.wikisource.org/zh-hant/宋書/卷51','《宋书·临川烈武王道规传附鲍照》','宋書/卷80',
    '鲍照字明远，曾受临川王刘义庆延揽，宋孝武帝时任中书舍人。他善写乐府，常让一个具体的人在诗里开口，讲路途、贫困和难以排遣的愁绪。后来入临海王刘子顼幕，任前军参军，掌管文书，兵败时死于乱军。',
    'Bao Zhao served Liu Yiqing and later the court. A master of yuefu verse, he died in the defeat of the prince whose correspondence he managed.',
    '诗中的不平可以坐实为某次遭遇吗？','取《拟行路难》十八首中的第四首全文。篇中无年款，466年依本传与临海王传系其卒年，不定为写作年。','This is the complete fourth poem. The date marks Bao’s death, not composition.',print('Chinese_poet_Bao_Zhao_of_the_Northern_and_Southern_Dynasties.jpg',131,258,78,303,468),
    [[440,'寻阳','临川王幕府','A princely household','刘义庆任江州时延揽文士，标幕府背景。','Liu Yiqing gathered writers in Jiang Province.',['元嘉年间','Yuanjia era']],
     [460,'建康','任中书舍人','Court service','孝武帝时任中书舍人。','He served Emperor Xiaowu.',['孝武帝时','Under Xiaowu']],
     [466,'江陵','荆州兵败','Defeat in Jing Province','临海王一方兵败，鲍照遇害。标荆州治所，不定遇害地点。','The provincial capital stands for the campaign, not a precise death site.',true]],
    [466,'诗','拟行路难·其四','The hard road, IV','卒年回读 · 作年未详','Retrospective, undated poem','水泼在平地上，竟会各往一方。开头似乎已经替人生找到了一个可以接受的解释。接下来诗人劝自己别愁，倒酒，举杯，歌声却断了。到最后，最初的反问又回来一次，方向完全变了。第一次问自己为什么要愁，第二次问自己怎么可能无动于衷。','Water runs apart even on level ground. The first question tries to dismiss sorrow. A cup interrupts the song, and a second question makes indifference impossible.','擬行路難'],['约414—466年，生年有异说','c. 414–466']);
  person('xietiao','谢朓','Xie Tiao','nanbei',[464,499],'玄晖 · 谢宣城','Southern Qi poet',['谢脁','玄晖','谢宣城','小谢'],'南齊書/卷47','《南齐书·谢朓传》','https://zh.wikisource.org/zh-hant/晚登三山還望京邑',
    '谢朓字玄晖，陈郡阳夏人。他在随王萧子隆幕中以文才受到赏识，曾掌文书，出任宣城太守，后任尚书吏部郎。卷入南齐末年宫廷纷争，下狱而死。他把舟行、登临时眼前景色的细微变化写进五言诗，后人常称他小谢。',
    'Xie Tiao served Xiao Zilong, governed Xuancheng and worked in the personnel ministry. He died in prison. His poetry catches changing perspectives during travel.',
    '三山是安徽的三山吗？','此处取建康西南江边的三山，江岸变迁，图为约位。常联系赴宣城之行来读，本传未为这首诗系年。','The site is approximate, southwest of Jiankang. The association with a posting to Xuancheng is not a dated colophon.',silk(1,0),
    [[495,'三山','还望京邑','Looking back','以赴宣城任前后的通行说定位，作年未详。','The posting provides context, not a secure date.',['约495年','c. 495']],
     [496,'宣城','出守宣城','Governor of Xuancheng','本传记任宣城太守，故有谢宣城之称。','The post gave him his later literary name.',['建武年间','Jianwu era']],
     [497,'京口','行南徐州事','Regional duties','建武四年，任南东海太守，行南徐州事。','He administered Southern Xu Province.',true],
     [499,'建康','下狱而死','Death in prison','南齐政局动荡中下狱身亡。','He died in prison amid political upheaval.']],
    [495,'诗','晚登三山还望京邑','Looking back at the capital from Sanshan','赴宣城前后 · 系年未定','Date uncertain','视线从屋脊移到江面，再落到洲上的鸟与花。诗人越往前走，回望时看得越细。写晚霞的绮有花纹，写澄江的练是白绢，一动一静，两种织物把天空与江水缝在了一起。等写到流泪，读者才发现，前半篇每一样看得清楚的东西都将离他远去。','Rooflines give way to river and flowers. Patterned silk in the sky meets plain silk on the water. Only the tears tell us why he looks so carefully at everything he is leaving.']);
  person('xiaogang','萧纲','Xiao Gang','nanbei',[503,551],'世缵 · 梁简文帝','Emperor Jianwen of Liang',['世缵','梁简文帝','晋安王'],'梁書/卷04','《梁书·简文帝纪》','怨詩_(蕭綱)',
    '萧纲字世缵，梁武帝之子，昭明太子萧统之弟。早年封晋安王，出镇襄阳。萧统去世后改立为皇太子。侯景攻入台城，武帝去世，萧纲在受制于侯景的处境中即位，后来被废遇害。他的诗常从器物、光色和人的动作写起。',
    'Xiao Gang succeeded his late brother as heir. He became emperor under Hou Jing’s control and was deposed and killed. His verse often begins with small domestic objects.',
    '可以用这首诗解释他被废的遭遇吗？','《玉台新咏》所收《怨诗》不署作年。531年标立储，不能据末年遭际反推诗中人就是作者。','The anthology supplies no year. The date marks his appointment as heir, not the voice or date of the poem.',silk(0,1),
    [[523,'襄阳','任雍州刺史','Governor of Yong','普通四年徙任雍州，标州治。','Appointed governor of Yong Province.',true],
     [531,'建康','入主东宫','Named crown prince','昭明太子去世后，萧纲被立为皇太子。','He succeeded Xiao Tong as heir.'],
     [549,'建康','即皇帝位','Accession','梁武帝去世，萧纲即位，受制于侯景。','He took the throne under Hou Jing’s control.'],
     [551,'建康','被废遇害','Deposition','大宝二年被废为晋安王，后遇害。','He was deposed and killed.']],
    [531,'诗','怨诗','Lament','立储年回读 · 作年未详','Heirship, poem undated','开头把秋风和白团扇放在一处。天气一凉，扇子就失了用处，人的处境也随之显出来。第三联写金铃、玉盘，物件越华贵，末尾的空对就越冷清。短短八句，读者看见的全是身边器物，偏偏见不到那位已经移情的人。','Autumn makes a round fan redundant. A gold bell and a jade dish sharpen the loneliness of their owner. The person whose affections have changed remains out of sight.']);
  path('山中与朝堂','Mountain and court','葛洪寻书，慧远请人重译，李冲把户籍改革带进朝堂。知识怎样走出书本，改变一座山、一间译场和一座都城？','Follow books to Luofu, translations to Mount Lu and a register of households to the Wei court.');
  person('gehong','葛洪','Ge Hong','dongjin',[283,363],'稚川 · 抱朴子','Scholar and alchemist',['稚川','抱朴子','葛稚川'],'晉書/卷072','《晋书·葛洪传》','晉書/卷004',
    '葛洪字稚川，丹阳句容人。少年时家贫，靠砍柴换取纸笔。他随郑隐学习，兼习医术，平石冰之乱后到洛阳访书。晚年请求出任句漏令，行至广州被留，转居罗浮山。他在《抱朴子》中既讨论炼丹与养生，也议论人事与政治。',
    'Ge Hong exchanged firewood for paper, studied with Zheng Yin and sought books in Luoyang. He settled at Mount Luofu. His writings range from alchemy to government.',
    '罗浮山的年代能定到哪一年？','本传记到广州、止罗浮的先后，未明记入山之年。卒年有异说，图上仅按先后定位。','The biography gives a sequence rather than an exact date for the move. Accounts of his death differ.',print('葛洪.jpg',203,27,226,820,1227),
    [[304,'洛阳','平乱后访书','Seeking books','平石冰后赴洛阳寻找异书，非确切到达年。','He sought uncommon books after the revolt.',['太安末前后','Around 304']],
     [331,'广州','南行受留','South to Guangzhou','请求出任句漏令，途中为广州刺史邓岳所留。','Deng Yue persuaded him to stay.',['东晋 · 年未详','Eastern Jin, undated']],
     [333,'罗浮山','居山著述','Writing at Luofu','居罗浮山多年，持续著述。','He spent years writing on the mountain.',['晚年','Later years']]],
    [333,'科','葛洪为何要去句漏','Why ask for a distant posting?','晚年回读 · 入山年未详','Later life, year uncertain','朝廷觉得以葛洪的资历，不该去做偏远小县的县令。他看中的是当地出产的丹砂。顺着地图读，能看出材料的产地怎样影响一个学者对仕途的选择。他终究没有到任，研究和著述落在罗浮山。阅读这些材料时，要把他对矿物的观察和他对长生的信念分开。','Ge Hong wanted access to cinnabar. The geography of a mineral shaped his choice of office, though he never reached the post. His observations about materials and his hopes of immortality deserve separate scrutiny.'],['约生于三世纪末，卒年有争议','Born late 3rd century, death disputed']);
  person('huiyuan','慧远','Huiyuan','dongjin',[334,416],'庐山慧远 · 东晋僧人','Monk of Mount Lu',['庐山慧远','释慧远','远公'],monks,'《高僧传》卷六·释慧远',song93,
    '慧远本姓贾，雁门楼烦人。少年研习儒家典籍与老庄，后从道安出家。移居庐山后，他延请译师，组织讲学，与长安的鸠摩罗什书信往还。僧人是否应向君主行俗礼，也成为他与桓玄讨论的问题。他晚年一直住在庐山。',
    'Huiyuan studied under Dao’an. At Mount Lu he encouraged translation, corresponded with Kumarajiva in Chang’an and debated monastic obligations with Huan Xuan.',
    '通信就意味着两人曾见面吗？','《高僧传》保存往还书信，罗什复信说两人未曾谋面。地图不为此次通信画出往返长安的路线。','The reply says the two had not met. Letters do not establish a journey to Chang’an.',print('Hui_Yuan.jpg',352,12,350,1057,1222),
    [[391,'寻阳','请译师重译','A second translation','僧伽提婆至寻阳，慧远请其重译论书。标译师到达地。','Sanghadeva reached Xunyang. Huiyuan asked for new translations.',true],
     [402,'庐山','精舍立誓','A gathering','依传中刘遗民誓文所系寅年，通行系于元兴元年。','The vow is conventionally dated to 402.'],
     [416,'庐山','卒于庐山','Death on Mount Lu','义熙十二年，慧远病逝。','He died in the twelfth year of Yixi.']],
    [391,'史','有了译本，为何还要重译','Why translate a text twice?','太元十六年 · 译师抵寻阳','The translator arrives','《高僧传》先说旧译的困难，译者尚不熟悉当地语言，读者遇到不少疑滞。僧伽提婆来到寻阳，慧远便请他重译《阿毗昙心》和《三法度论》，又为学习者写序提示要旨。把两次译事放在一起，才能看清一部外来典籍从有人译到有人读懂，中间还需要多少工作。','Earlier translations left questions because of linguistic difficulties. Huiyuan asked Sanghadeva to translate two treatises again and supplied introductions for students.']);
  person('lichong','李冲','Li Chong','nanbei',[450,498],'思顺 · 北魏尚书','Northern Wei minister',['李沖','李思顺'],'魏書/卷53','《魏书·李冲传》','魏書/卷7下',
    '李冲字思顺，陇西人。他在北魏平城朝廷提出三长制，希望让依附豪强的民户重新进入官府的户籍。孝文帝定迁洛阳之议，李冲与穆亮、董爵受命筹建新都。后来孝文帝南征，李冲还承担了留守洛阳的职责。',
    'Li Chong proposed household registration through local heads. He helped plan Luoyang as a new capital and remained there during imperial campaigns.',
    '谁提出三长制，谁推动施行？','《魏书·李冲传》记李冲上议、文明太后召集廷议并支持施行。营建洛京另见《高祖纪下》。','Li proposed the scheme and Empress Dowager Feng backed it. The annals record a separate commission for Luoyang.',silk(1,1),
    [[486,'平城','上三长之议','Household reform','建议设置邻、里、党三长，清查隐漏民户。','He proposed three levels of local heads.'],
     [493,'洛阳','经始洛京','Planning the capital','与穆亮、董爵奉诏筹建洛京。标工程所在地。','He was commissioned with Mu Liang and Dong Jue.',true],
     [498,'洛阳','留守生涯终结','End of service','太和二十二年去世，标任职背景。','He died in 498. The pin marks his sphere of office.',true]],
    [486,'政','查户口，为什么不能等到冬天','Why not wait until winter?','太和十年 · 三长之议','The reform debate','廷议中，有人主张等到冬闲再核对民户，免得耽误农时。李冲担心的是另一层麻烦。若把登记和征调拆开，百姓先看到的是查户的辛劳，迟迟看不到分担赋役的变化。他希望让两件事接在一起办。这是提议者预期的好处，各地究竟执行得怎样，还得另找材料。','Some officials preferred winter to avoid disturbing farm work. Li argued that registration should coincide with assessment so households could see the intended benefit. The speech gives his expectation, not measured results.']);

  // 百代群英 IV. BCE years stay signed. An approximate region is not an itinerary.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,
    title:['汉家雄风与丝路传奇','Han lives along the Silk Road'],han:true});
  Object.assign(places,{
    居延塞:['Juyan',101.15,41.95],江都国:['Jiangdu',119.44,32.4],楚国:['Chu',117.18,34.26],乌孙:['Wusun region',81.3,43.9],
    赤谷城:['Chigu region',78.3,42.45],太原郡:['Taiyuan',112.45,37.7],交河城:['Jiaohe',89.06,42.95],
    酒泉:['Jiuquan',98.51,39.74],乌垒城:['Wulei region',84.25,41.78],柳中:['Liuzhong',90.25,42.74],
    楼兰地区:['Loulan region',89.9,40.5],云中:['Yunzhong',111.34,40.31],雁门:['Yanmen',112.24,39.53],
    右北平:['Youbeiping',119.34,41.59],定襄郡:['Dingxiang',111.8,40.4],金城郡:['Jincheng',103.21,36.14],
    湟水流域:['Huangshui valley',101.61,36.65],陇西郡:['Longxi',104.63,35.0],浪泊:['Langbo region',105.86,21.08],
    壶头山:['Hutou region',110.6,28.64],安陵:['Anling',108.84,34.42],西鄂:['Xi’e',112.55,33.25],
    河间国:['Hejian',116.14,38.18],桂阳郡:['Guiyang Commandery',113.01,25.8]
  });
  const historical=(source,...crop)=>({source,crop,ext:'png'});
  const hanArt=(col,row)=>({sheet:4,crop:[Math.round(443.5*col),444*row,443,1774,887]});
  const origin=['籍贯','Origin'],xuandi=['宣帝时','Under Emperor Xuan'],wusun=['在乌孙时','In Wusun'];
  const hanshu='漢書/卷096下',west='漢書/卷096上',envoys='漢書/卷070';
  const trad=x=>'https://zh.wikisource.org/zh-hant/'+x;
  const isles='https://www.neac.gov.cn/seac/c103547/201007/1012202.shtml';
  const xuan=trad('漢書/卷008'),wu=trad('漢書/卷006');
  path('乌孙的三位女性','Three women in Wusun','细君把归乡的愿望写进歌里，解忧等到了回长安的车马，冯嫽又请求西行。三种去留，都见于《汉书·西域传》。','Xijun sang of home, Jieyou returned to Chang’an, and Feng Liao asked to go west again. Read the three accounts together.');
  person('liuxijun','刘细君','Liu Xijun','xihan',[-140,-95],'江都公主 · 乌孙和亲','Han princess in Wusun',['细君公主','乌孙公主','江都公主'],hanshu,'《汉书·西域传下·乌孙国》',isles,
    '细君是江都王刘建之女。乌孙遣使求婚，汉武帝封她为公主，送往乌孙。她来到异域，自建宫室，在宴饮时将财帛分赠给昆莫身边的贵人。语言不通，生活习惯又相去甚远，她作歌思乡。她后来与岑陬成婚，生女少夫，卒于乌孙。',
    'A daughter of Liu Jian, Xijun was sent to Wusun as a Han princess. She kept her own household, distributed gifts and sang of home. Her daughter was named Shaofu.',
    '《汉书》给这首歌题名了吗？','本传只说她自作歌。这里用后世通称《悲愁歌》。元封中是出嫁的时间范围，伊犁河谷标乌孙活动区域，不定宫室位置。','The song has no title in the account. Yuanfeng dates the marriage mission. The Ili valley represents a region, not a known palace.',hanArt(0,0),
    [[-113,'江都国','江都王之女','Family background','以江都国治所标示父家封国，不作出生地。','Her father’s principality, not a claimed birthplace.',['家世','Family']],
     [-108,'长安','受封出嫁','Marriage mission','元封年间，汉廷封细君为公主，标决策地。','The court granted her a title during Yuanfeng.',['元封年间','110–105 BCE']],
     [-106,'乌孙','异乡作歌','A song abroad','本传记其在乌孙作歌，作年不详。','Her song in Wusun is undated.',wusun]],
    [-106,'诗','悲愁歌','Song of sorrow','《汉书》所载六句 · 作年未详','Six lines, undated','开头两个句尾，一个是远得望不见的天边，一个是陌生的乌孙王。接着，目光收回到身边，落在毡墙、肉食和乳酪上。读者这才明白，所谓远方，原来就是每天起居的一间屋、每顿饭。最后她想变成一只黄鹄，六句中只有这一次，归途由自己决定。','The first two lines measure distance. The next two bring it indoors, to felt walls and food. Only in the final wish to become a bird can the speaker choose her own route home.'],['汉武帝时，生卒年未详','Active under Emperor Wu']);
  person('jieyou','解忧公主','Princess Jieyou','xihan',[-125,-49],'楚王之孙 · 汉使往来的联络人','Han princess in Wusun',['刘解忧','楚主','乌孙公主'],hanshu,'《汉书·西域传下·乌孙国》',xuan,
    '解忧是楚王刘戊的孙女。细君去世后，汉廷又将解忧嫁往乌孙。她与乌孙昆弥翁归靡育有三子二女，家族关系延伸到龟兹、莎车等国。匈奴进攻乌孙时，她与昆弥遣使向汉朝求援。晚年上书希望归葬汉地，终于回到长安。',
    'Jieyou married into the Wusun ruling house. Her family had ties to Kucha and Yarkand. She sought Han assistance with the Wusun ruler and eventually secured a return home.',
    '她回到长安时多大？','本传说年近七十，未详出生年份。甘露三年归京有帝纪互证，卒年据归后两年推算。','The account says nearly seventy. The annals confirm her return. Her death is placed two years later.',hanArt(1,0),
    [[-104,'楚国','楚王家世','Royal ancestry','以楚国都彭城标家世，不作出发地。','Pengcheng represents her ancestry.',['家世','Family']],
     [-72,'乌孙','会同昆弥请援','An appeal for aid','本始二年，公主与昆弥通过使者向汉廷求援。标乌孙地区。','The princess and ruler sought Han intervention.',true],
     [-51,'长安','归抵京师','Homecoming','甘露三年冬，公主与三名乌孙男女到京。','She reached the capital with three companions.'],
     [-49,'长安','归后两年','Two years later','本传记归后两年去世，标晚年居处。','Her last residence. The year is inferred.',['约前49年','c. 49 BCE']]],
    [-51,'史','一封请求归葬的书信','A request to return home','甘露三年冬','Winter, 51 BCE','早年的上书说的是乌孙遭受进攻，牵动两地军队。晚年的上书只为一件私事，她想把自己的遗骨留在汉地。班固把回京后的田宅、供养、朝见礼遇逐一记下，又写三名孙辈留下守墓。看似已经结束的远嫁，在下一代身上留下了一条反向的路。','Her earlier appeals concerned armies. The last was personal, a request to be buried at home. The account ends with three grandchildren remaining to tend her grave.'],['生年未详，约前49年卒','Died c. 49 BCE']);
  person('fengliao','冯嫽','Feng Liao','xihan',[-110,-45],'冯夫人 · 汉朝使者','Diplomatic envoy',['冯夫人','馮嫽'],hanshu,'《汉书·西域传下·乌孙国》',envoys,
    '冯嫽原是解忧公主的侍者，擅长文书，熟悉事务。她代表公主出使西域诸国，颁行赏赐，人称冯夫人。她嫁给乌孙右大将后，在王位之争中受郑吉委托劝说乌就屠。汉宣帝召她面询，随后让她持节再赴乌孙。',
    'A skilled writer and envoy for Jieyou, Feng Liao was married to a Wusun general. Zheng Ji enlisted her in negotiations. Emperor Xuan interviewed her and sent her back with credentials.',
    '乌孙两位昆弥的地界由谁划分？','冯嫽参与劝说与传诏。传文把其后分定人民地界的任务记在常惠名下。赤谷城仅标伊塞克湖附近的约略区域。','Feng negotiated and conveyed orders. Chang Hui handled the subsequent division of territory. Chigu is approximate.',hanArt(2,0),
    [[-55,'乌孙','劝说乌就屠','Negotiating','据传文先后定位，未给谈判指定某座营帐。','The meeting’s precise site and year are not given.',xuandi],
     [-54,'长安','宣帝面询','Imperial interview','奉召向宣帝说明局势，标朝廷。','The emperor asked her about conditions.',xuandi],
     [-53,'赤谷城','锦车持节','Returning with credentials','诏乌就屠至赤谷城，图标会合区域，非精确城址。','Chigu was the appointed meeting region.',xuandi]],
    [-53,'史','锦车上的使节','The envoy’s carriage','宣帝时 · 出使未定确年','Under Emperor Xuan, date uncertain','郑吉找冯嫽劝说乌就屠，有一层切实的考虑。她的丈夫与对方交好，消息有可能递到。回到汉廷，她又能亲自回答皇帝的问题。等她带着符节和副使再度出发，熟人之间的谈话已经变成两边都要认真对待的正式交涉。','Feng’s husband knew the claimant. Her first approach could use that relationship. Her return with an imperial token and deputies gave the mission a different authority.'],uncertain);

  path('使节与都护','Envoys and protectors','常惠借一次夜访打开僵局，郑吉的驻地随军粮而变，班勇在几代人之后重回柳中。沿途看消息、粮食和人员如何往来。','Follow a secret conversation, an army’s grain supply and the return to Liuzhong generations later.');
  person('changhui','常惠','Chang Hui','xihan',[-135,-47],'长罗侯 · 汉使','Envoy and Marquis of Changluo',['长罗侯'],envoys,'《汉书·常惠传》','漢書/卷054',
    '常惠是太原人。家贫时主动应募，随苏武出使匈奴，被拘多年。汉使再次到来时，他设法夜见来使，帮助揭穿苏武已死的说法。归汉后，常惠又数次出使乌孙，参与汉与乌孙的军事合作，受封长罗侯，后来接任右将军。',
    'Chang Hui volunteered for Su Wu’s mission and shared his captivity. A secret meeting helped secure their return. He later coordinated military action with Wusun and became a general.',
    '真有一只大雁把信带到了长安吗？','《苏武传》记雁足帛书是常惠教给汉使的说辞。夜见汉使在归国之前，具体年份没有单列。','The goose and letter were a story Chang advised the envoy to tell, not a recorded postal flight.',hanArt(3,0),
    [[-100,'长安','随苏武出使','Leaving with Su Wu','天汉元年随使团出行，标遣使朝廷。','He joined the mission sent by the court.',true],
     [-81,'长安','获释归汉','Return from captivity','苏武一行归汉，常惠拜光禄大夫。','Chang returned with Su Wu.'],
     [-72,'乌孙','再奉使节','Envoy to Wusun','公主及昆弥借常惠向汉廷陈情，标地区。','He carried an appeal from Wusun.',true],
     [-71,'长安','封长罗侯','Ennoblement','本始三年因护乌孙兵有功受封，标朝廷。','The court rewarded his service.',true]],
    [-81,'史','雁足传书背后的夜访','Behind the wild goose story','始元六年 · 归国回读','Return in 81 BCE','匈奴一方告诉汉使，苏武已经死了。常惠若是公开露面，未必能把消息传出去。他请看守陪自己夜见使者，再让使者声称天子在上林苑射得一只足系帛书的雁。故事里最难办到的那一步，其实是让两个活着的人在夜里见上一面。','Chang arranged a meeting at night and advised the envoy to claim that the emperor had found a letter tied to a goose. The difficult feat was getting two people into the same room.','漢書/卷054'],['生年未详，前47年卒','Died 47 BCE']);
  person('zhengji','郑吉','Zheng Ji','xihan',[-105,-49],'安远侯 · 西域都护','Protector-General',['安远侯','西域都护'],envoys,'《汉书·郑吉传》',west,
    '郑吉是会稽人，从普通士卒起家，多次前往西域。他与司马喜在渠犁屯田，率军进攻车师。后来他率西域诸国军队迎接匈奴日逐王归汉，受封安远侯。原先由他负责的南道之外，又增加北道事务，西域都护由此得名。',
    'Zheng Ji rose from the ranks. He farmed at Quli, campaigned at Jushi and received the Xiongnu Rizhu king. His authority extended from the southern route to the northern one.',
    '乌垒城能精确落到一座遗址吗？','《西域传上》记都护治乌垒。图上仅标今轮台一带，不指认某一处遗址。地节二年的车师战事与神爵年间兼护北道分列。','The seat at Wulei is marked near Luntai without identifying a particular ruin. The Jushi campaign and later expansion were separate.',hanArt(0,1),
    [[-68,'交河城','出兵车师','Campaign at Jiaohe','地节二年，郑吉、司马喜率军攻交河城。','Zheng Ji and Sima Xi attacked Jiaohe.'],
     [-67,'酒泉','东行奏事','East to Jiuquan','行至酒泉，又奉诏返回屯田。确年未详。','He was ordered back to the farming garrisons.',xuandi],
     [-60,'长安','迎日逐王归汉','Receiving the Rizhu king','本纪记受封，本传记送至京师。','He escorted the king to the capital and was ennobled.'],
     [-59,'乌垒城','兼护南北道','Both routes','以乌垒标治所，神爵年间为制度背景。','Wulei represents the office, not a dated arrival.',['神爵年间','Shenjue era']]],
    [-60,'政','从一条路到两条路','Responsibility for both routes','神爵二年 · 迎日逐王','60 BCE, reception of the king','郑吉最早承担的任务之一，是在渠犁种粮。等到交河城攻下，军粮用尽，部队还要回来收获。后来他的职权扩及南北两道，都护治所也设在靠近屯田官的乌垒。把城址与粮食放在一张图上，便能看出维持远方往来需要怎样的日常供给。','Zheng’s troops had to return for a harvest during the Jushi campaign. Wulei was close to farming officials. Supply helps explain the geography of an office responsible for both routes.',xuan],['生年未详，前49年卒','Died 49 BCE']);
  person('banyong','班勇','Ban Yong','donghan',[85,130],'宜僚 · 西域长史','Chief clerk of the Western Regions',['宜僚','班宜僚'],trad('後漢書/卷47'),'《后汉书·班梁列传附班勇》',trad('後漢書/卷88'),
    '班勇字宜僚，班超少子。东汉撤回西域都护时，他与兄长班雄出敦煌接应。其后，他在朝议中主张恢复与西域诸国的联系。出任西域长史后，他率军屯驻柳中，又出兵车师。后来因出征焉耆失期获罪，免官归家。',
    'A younger son of Ban Chao, Ban Yong helped evacuate Han personnel, later argued for renewed contact and commanded a garrison at Liuzhong. He lost office after a delayed campaign.',
    '班勇和父亲担任同一个职务吗？','班超曾任西域都护，班勇在延光二年受命为西域长史。《后汉书》另说明《西域传》取材于班勇所记。','Ban Yong served as chief clerk, distinct from his father’s protector-generalship. The history credits his records as a source.',hanArt(1,1),
    [[107,'敦煌','出迎归军','Receiving the returning forces','与兄班雄出敦煌，迎都护及甲卒。','The brothers helped bring the protector and troops back.'],
     [123,'柳中','五百人出屯','A garrison of five hundred','延光二年，任西域长史，驻柳中，约今鄯善县鲁克沁一带。','He took up command near modern Lukqun.'],
     [124,'楼兰地区','抵楼兰','In the Loulan region','本传称至楼兰，标罗布泊周边区域，不指定城址。','The pin denotes the Lop Nur region.',true]],
    [123,'史','同一座敦煌，两次出发','Two departures from the frontier','延光二年','123 CE','第一次从敦煌出塞，班勇要把人接回来。十六年后，他带着五百人去柳中驻守。后来他到楼兰，又返回柳中屯田。对读两个年份，便能看见同一条道路怎样先承担撤离，随后又靠驻军与耕作恢复联系。','In 107 he helped bring people home. Sixteen years later he took five hundred men west. A return to farming at Liuzhong followed his visit to Loulan.'],uncertain);
  path('边塞的三道难题','Three frontier decisions','箭快用完，粮食难运，前面的水路又太急。李广、赵充国、马援在不同的边地面对各自的难题。','Three commanders confronted shrinking supplies of arrows, costly grain transport and a river too swift for boats.');
  person('liguang','李广','Li Guang','xihan',[-184,-119],'飞将军 · 陇西成纪人','The Flying General',['飞将军','李将军'],'史記/卷109','《史记·李将军列传》',wu,
    '李广出身陇西成纪，汉文帝时从军，多次担任边郡太守。他善射，守右北平时有飞将军之称。出雁门兵败被俘，他夺马脱身。后来与张骞分路出右北平，部众损失惨重。最后一次随卫青北征，所部失道，李广在被问责前自尽。',
    'Li Guang served in several frontier commands. Captured after leaving Yanmen, he escaped on horseback. He survived an encirclement but died by suicide after losing his way on his last campaign.',
    '右北平是今天的北京吗？','图示辽西一带的出兵区域。军队损失，《史记》记几乎全军覆没，《汉书·武帝纪》记四千人尽失。本文叙事从《史记》。','The pin marks the departure region. The two histories differ on losses. This account follows the Shiji.',print('冥山射虎.jpg',372,367,150,800,1171),
    [[-134,'云中','屯驻云中','Garrison at Yunzhong','元光元年，以骁骑将军屯云中。','He commanded the garrison at Yunzhong.'],
     [-129,'雁门','出雁门失利','Defeat beyond Yanmen','出雁门作战，兵败被俘后逃归。','He escaped captivity after defeat.'],
     [-123,'定襄郡','随卫青出塞','With Wei Qing','元朔六年，以后将军出定襄。','He served as rear general.'],
     [-121,'右北平','与张骞分路','Separate columns','率四千骑出右北平。标出兵地区。','He led four thousand cavalry from the commandery.']],
    [-121,'史','最后的箭要留给谁','Saving the last arrows','元狩二年 · 右北平出兵','121 BCE','张骞和李广从同一边郡出发，走的却是两条路。李广被围，箭将用尽。他令士卒把弓拉满，暂不放箭，自己用强弩射击对方将领。援军第二天才到。读到传末的军功核算，再回看这一夜，便能体会在战场突围和达到封赏标准之间的距离。','Zhang Qian took another route. With arrows running out, Li ordered his men to draw and hold while he singled out enemy officers. Reinforcements arrived the next day. Saving survivors brought no reward.'],['生年未详，前119年卒','Died 119 BCE']);
  person('zhaochongguo','赵充国','Zhao Chongguo','xihan',[-137,-52],'翁孙 · 后将军','General and strategist',['翁孙','营平侯'],'漢書/卷069','《汉书·赵充国传》',xuan,
    '赵充国字翁孙，陇西上邽人，后迁金城令居。他从骑士起家，熟悉西北边情。宣帝时，他参加汉与乌孙合击匈奴的军事行动。年过七十又到金城处理羌事，主张区分各部，减少远距离追击，以驻军耕作减轻运输负担。',
    'A cavalryman from Longxi, Zhao Chongguo took part in the Wusun alliance and later advocated a smaller force farming in the Huangshui valley.',
    '奏疏里列出的数字是实收吗？','本传所录面积、人力、月粮是赵充国建议留田时的估算。次年请撤屯兵，另有奏报。','The figures are estimates in a proposal. The request to withdraw belongs to a subsequent report.',historical('Zhao_Chongguo,_Gu_Shengxian_Xiang_Zhuanlüe.png',193,243,183,507,712),
    [[-72,'长安','受命蒲类将军','Appointed general','本始二年秋征调人马，标任命朝廷。','Mobilisation began in autumn.',true],
     [-71,'长安','五将军出兵','Five armies depart','本始三年正月，五将军师发长安。','The five commands departed from Chang’an.'],
     [-61,'金城郡','渡河前的准备','Preparing to cross','兵至金城，侦察渡口，安排夜渡。','He prepared a night crossing in Jincheng.'],
     [-60,'湟水流域','请罢屯兵','Withdrawal proposed','次年五月奏请撤屯，标河湟战区。','He requested withdrawal the following May.',true]],
    [-61,'政','一万多人，怎样在河湟过冬','Feeding the garrison','神爵元年 · 屯田奏议','61 BCE','赵充国把一场军事争论写成了粮食账。他估计留田一万零二百八十一人，每月需要谷二万七千三百六十三斛。人留下来，还得修邮亭、疏渠道、整治道路桥梁。冰解以后，木材可以顺水运下。把这份奏议放回湟水两岸，能看出一条河在不同季节承担的不同任务。','Zhao budgeted 27,363 hu of grain per month for 10,281 people. His plan included posts, canals, bridges and floating timber after the thaw. These were proposed requirements.']);
  person('mayuan','马援','Ma Yuan','donghan',[-14,49],'文渊 · 伏波将军','General Ma Yuan',['文渊','伏波将军'],'後漢書/卷24','《后汉书·马援列传》','後漢書/卷24',
    '马援字文渊，扶风茂陵人。两汉之际，他先后接触隗嚣、公孙述和刘秀，最终为光武帝效力。任陇西太守时参与西北军政，随后率军南下镇压徵侧、徵贰姐妹起事。晚年再请出征武陵，在壶头山受阻，病死军中。',
    'Ma Yuan served Emperor Guangwu in Longxi and later led Han forces against the Trưng sisters. He died during a subsequent campaign in Wuling.',
    '壶头与充道，差别只在远近吗？','《后汉书》同时记马援与耿舒的判断。壶头水急，充道较平却需远运。标示沅水沿线大致区域。','The two routes differed in navigability and supply costs. The pin is regional.',historical('MaYuanSancaiTuhui.png',79,183,351,500,778),
    [[35,'陇西郡','任陇西太守','Governor of Longxi','建武十一年夏拜陇西太守，图标郡治狄道一带。','The commandery seat was in the Didao region.'],
     [42,'浪泊','南征交趾','War in Jiaozhi','与徵侧、徵贰一方交战。约标今越南北部，战场位置有异说。','Han forces fought the Trưng sisters. The site in northern Vietnam is approximate.',true],
     [48,'洛阳','再请出征','Volunteering again','刘尚军败后请行，标朝廷决策。','He sought command after Liu Shang’s defeat.',true],
     [49,'壶头山','船不得上','Boats halted','水急受阻，暑疫流行，马援病逝军中。','Swift water stopped the boats. He died during the campaign.']],
    [49,'史','近路为什么走得更慢','When the shorter route took longer','建武二十五年 · 沅水','49 CE','从充道走，地势平缓，运粮路远。从壶头进，路程短，却要逆着急流。马援想抢占要地，耿舒更看重部队能否展开。最终船只被急水挡住，天气渐热，病者越来越多。传里同时保留了两人的意见，读者可以先遮住结局，自己沿河选一次路。','The longer route offered easier ground. Ma favoured the shorter river passage while Geng Shu wanted room to deploy. Rapids stopped the boats as summer illness spread.']);

  path('史书、纸与星辰','History, paper and stars','班固怎样把一段历史写成诗？蔡伦的纸用什么做？张衡留下的仪器记载和四方之思，又各能告诉我们什么？','Read Ban Gu as a poet, Cai Lun as a workshop official and Zhang Heng as both an observer and a poet.');
  const banHistory=trad('後漢書/卷40下'),zhangHistory=trad('後漢書/卷59');
  person('bangu','班固','Ban Gu','donghan',[32,92],'孟坚 · 《汉书》作者','Historian and poet',['孟坚','班孟坚'],banHistory,'《后汉书·班彪列传下》',trad('後漢書/卷40上'),
    '班固字孟坚，扶风安陵人，班彪之子，班超之兄。他在父亲史稿基础上继续修史，奉诏撰述，编成《汉书》的主体。班昭后来参与续成未竟部分。班固还写赋和诗，曾奉命整理白虎观议论，晚年随窦宪出征，窦氏失势后死于狱中。',
    'Ban Gu continued his father’s historical work. Ban Zhao later helped finish the Han history. He compiled court debates and served Dou Xian before dying in prison.',
    '诗中的缇萦和班固生活在同一时代吗？','缇萦救父是西汉文帝时的故事。79年标白虎观会议，借此读班固的写史与咏史，未把诗系于当年。','The poem looks back to Emperor Wen of Western Han. The White Tiger Hall conference supplies a biographical date, not the poem’s date.',print('Ban_Gu.jpg',248,6,405,924,1517),
    [[60,'安陵','扶风班氏','Family background','史传所记籍贯，不定出生地点。','His recorded home county.',origin],
     [79,'洛阳','撰集白虎观议论','White Tiger Hall','章帝召集诸儒讲论五经，命班固整理。','He compiled the court discussions of the classics.',true],
     [90,'居延塞','出塞迎使','Beyond Juyan','出居延塞迎北单于，闻变引还。','He turned back after news of unrest.',['永元初','Early Yongyuan']],
     [92,'洛阳','死于狱中','Death in prison','窦氏败后，班固被捕，死于狱中。','Ban died in prison after Dou Xian fell.']],
    [79,'诗','咏史诗','On history','白虎观议论之年回读 · 诗无确年','An undated poem','前两句把刑罚放进漫长的历史里。到第三句，镜头忽然转向一个被押往长安的父亲。他慨叹家中无子，读者却马上听到女儿的心声。诗的结尾把百个男子和一个缇萦并列，既回答了父亲的埋怨，也把一场刑制变动写成女儿争取来的转机。','The poem starts with the history of punishment, then turns to a father lamenting his lack of sons. Its last contrast puts one daughter against a hundred men.','詠史詩_(班固)']);
  person('cailun','蔡伦','Cai Lun','donghan',[50,121],'敬仲 · 尚方令','Supervisor of imperial workshops',['敬仲','龙亭侯'],trad('後漢書/卷78'),'《后汉书·宦者列传·蔡伦》',trad('後漢書/卷78'),
    '蔡伦字敬仲，桂阳人，东汉宦官。早年入宫，和帝时任中常侍，后兼尚方令，负责宫廷器物的制造。他因奏上用树皮、麻头、旧布、渔网制成的纸而闻名，后来受封龙亭侯，也曾奉命监督东观校书。安帝亲政后，他受旧案牵连，自尽身亡。',
    'Cai Lun supervised imperial workshops and presented paper made from bark, hemp remnants, rags and fishing nets. He later oversaw textual collation and died during a court investigation.',
    '105年是纸最早出现的年份吗？','本传明确给出的是奏上之年。仅凭这一条，不能判定纸第一次出现的时间，更不能把整个工艺归给一个人。','The record dates a presentation to court. It does not establish the first paper or a sole inventor.',print('Cai-lun.jpg',99,70,158,375,469),
    [[75,'桂阳郡','桂阳人','Origins','郡治标示籍贯范围，不指定出生县。','The pin represents the commandery.',origin],
     [97,'洛阳','监督尚方制作','Imperial workshops','永元九年，监制宫廷器物。','He supervised manufacture for the palace.',true],
     [105,'洛阳','奏上所造纸张','Presenting paper','元兴元年奏上，标东汉朝廷。','He presented the paper to the court.',true],
     [117,'洛阳','监督东观校书','Collating texts','元初四年，奉命监督经传校勘。','He supervised the collation of classical texts.',true]],
    [105,'科','蔡侯纸的四种原料','Four sources of fibre','元兴元年 · 奏上之年','Presented in 105','把《后汉书》的清单分成两边，一边是树皮与麻头，一边是旧布与渔网。后两样已经有过一次用途，如今又可以成为书写材料。传记先提到简牍笨重、缣帛昂贵，才写到蔡伦奏纸。沿着这一顺序读，衡量纸的价值还要看它能替人省下什么。','Bark and hemp remnants sit beside discarded cloth and nets. The biography sets this reuse against the weight of slips and expense of silk before recording the presentation.'],['生年未详，121年卒','Died 121 CE']);
  person('zhangheng','张衡','Zhang Heng','donghan',[78,139],'平子 · 太史令','Astronomer and writer',['平子','张平子'],zhangHistory,'《后汉书·张衡列传》',trad('四愁詩並序'),
    '张衡字平子，南阳西鄂人。少年游学，入太学研习经籍，擅长辞赋，后来两任太史令，研究天文历算和器械。他在洛阳任职期间制作候风地动仪，后来出任河间相。史传里的观测者，也在《四愁诗》里写出了望向四方的牵挂。',
    'Zhang Heng studied the classics, wrote poetry and served twice as grand historian. His astronomical and mechanical work included a device for detecting earth motion. He later administered Hejian.',
    '地动仪能预报地震吗？','本传描述地动引发机关、铜丸落下。原器未存，内部构造的复原有不同方案。诗中的四处远方也不作为旅行记录。','The account describes a response to motion, not a forecast. The poem’s four destinations are not treated as visits.',hanArt(2,1),
    [[78,'西鄂','南阳西鄂人','Home county','以故里标人物籍贯，不确定出生旧址。','His home county, not a precise birthplace.',origin],
     [132,'洛阳','造候风地动仪','Detecting earth motion','阳嘉元年造仪，标任职都城。','The biography dates the instrument to 132.',true],
     [136,'河间国','出任河间相','Administrator of Hejian','本传系于永和初，标郡国治所附近。','The biography says early Yonghe.',['永和初','Early Yonghe']],
     [139,'洛阳','征拜尚书后去世','Final appointment','征拜尚书，永和四年卒。图标任命朝廷。','He died in 139. The pin denotes the court.',true]],
    [132,'科','落下一颗铜丸，能知道什么','What could a falling ball tell us?','阳嘉元年','132 CE','按《后汉书》的叙述，铜丸落下发出声音，守候的人循声查看哪条龙的机关发动。另一次记录特别有意思，京师的人没有感觉到地动，过了几天才有驿使从陇西带来消息。把落丸、听见、远方来报按先后排好，就能分清仪器的反应与事后的核实。','The sound directed an observer to the triggered dragon. In one account people in the capital felt nothing and news arrived from Longxi days later. Detection and confirmation were separate events.']);
  addChapter('zhangheng',[136,'诗','四愁诗','Four sorrows','河间任职背景 · 作年有异说','Hejian context, date uncertain','四章的脚步依次向东、向南、向西、向北。每次都是先想到一个人，继而遇上险路，再想起对方的赠礼，盘算如何回报。礼物一件比一件具体，送达的可能却越来越小。四方都望过一遍，人仍留在原处。这正是重章复唱让读者亲身走过的距离。','The speaker turns east, south, west and north. Each stanza finds an obstacle, recalls a gift and imagines a reply. By the last line we have faced every direction without leaving the starting point.',trad('四愁詩並序')]);

  // V. Years attached to period labels are ordering keys, never dated attestations.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,states:true,
    title:['春秋战国·诸子与列国','Thinkers and rival states']});
  Object.assign(places,{
    临淄:['Linzi',118.35,36.83],召陵:['Shaoling',114.15,33.59],葵丘:['Kuiqiu region',115.15,34.65],
    新田:['Xintian',111.36,35.62],遄台:['Chuantai region',118.32,36.86],齐地:['Qi region',118.35,36.83],
    吴都:['Wu capital',120.62,31.31],郢:['Ying',112.18,30.43],宋都:['Song capital',115.61,34.39],
    郑都:['Zheng capital',113.73,34.4],鲁都:['Lu capital',116.99,35.6],西河:['Xihe region',110.2,35.48],
    蒙地:['Meng region',115.69,34.5],濮水:['Pu River region',115.28,35.68],濠梁:['Hao River region',117.56,32.87],
    咸阳:['Xianyang',108.87,34.42],大梁:['Daliang',114.35,34.8],蓟:['Ji',116.35,39.89],
    观津:['Guanjin',115.98,37.53],邯郸:['Handan',114.47,36.59],渑池:['Mianchi',111.77,34.77],
    长平:['Changping',112.93,35.86],鄗:['Hao',114.61,37.61]
  });
  const shiji=n=>'史記/卷'+String(n).padStart(3,'0');
  const zuo=d=>trad('春秋左氏傳/'+d+'公');
  const qiHistory=shiji(32),wuHistory=shiji(65),zhaoHistory=shiji(81);
  path('齐国的三种本领','Three arts of Qi','管仲替国君找出兵的理由，晏婴当面指出君臣的分歧。齐人孙武把另一个问题带到吴国：怎样让一支军队听懂命令？','From diplomacy to dissent to the clarity of orders, follow two ministers of Qi and a strategist remembered in Wu.');
  person('guanzhong','管仲','Guan Zhong','chunqiu',[-730,-645],'夷吾 · 齐相','Minister of Qi',['管夷吾','管子','仲父'],qiHistory,'《史记·齐太公世家》',zuo('僖'),
    '管仲名夷吾，原先辅佐公子纠。小白即位为齐桓公后，鲍叔牙举荐了这位旧日对手。管仲主持齐政，因地利发展渔盐贸易，又随桓公经营诸侯关系。召陵的谈判和葵丘的会盟，让人看见齐国怎样借周王室的名义召集各国。',
    'Once an adviser to Jiu, Guan Zhong entered the service of his rival Duke Huan through Bao Shuya. Trade and alliances strengthened Qi.',
    '管仲是在召陵说起包茅的吗？','《左传》先记管仲答楚使，后记联军退至召陵、屈完来盟。地图标谈判的结果。葵丘暂按今民权一带标示。','Guan spoke before the withdrawal to Shaoling. The pin locates the eventual agreement. Kuiqiu is approximate.',historical('Guan_Zhong.png',146,217,185,476,680),
    [[-685,'临淄','由囚徒到执政','A rival recruited','桓公即位后用管仲，标齐都。','Duke Huan recruited Guan after his accession.',['桓公初立','Early reign of Huan']],
     [-656,'召陵','齐楚订盟','An agreement with Chu','鲁僖公四年，诸侯之师退至召陵，屈完与诸侯盟。','The coalition withdrew and made terms with Qu Wan.',true],
     [-651,'葵丘','受赐要不要拜','Receiving royal gifts','据《齐太公世家》，管仲劝桓公拜受周王所赐。','Guan advised Huan to bow for the royal gifts.']],
    [-656,'史','一束茅草为何牵动诸侯','A bundle of tribute grass','鲁僖公四年 · 齐楚交涉','Negotiations with Chu','楚使问，齐楚相隔这样远，齐军为什么越境？管仲举出两件旧事。楚国少交了周王祭祀滤酒用的包茅，周昭王南征又一去不返。楚使承认欠贡，至于昭王的下落，请齐人去问水边。一件可以补交，一件无从查问，答话给两军留下了议和的余地。','Chu accepted responsibility for missing ritual grass but referred the fate of a long-dead king to the riverside. The two answers left room for negotiation.',zuo('僖')],['生年未详—前645','?–645 BCE']);
  person('yanying','晏婴','Yan Ying','chunqiu',[-590,-500],'晏平仲 · 齐大夫','Counsellor of Qi',['晏子','晏平仲'],shiji(62),'《史记·管晏列传》',zuo('昭'),
    '晏婴历事齐灵公、庄公、景公。庄公被崔杼杀害后，他到崔氏门前，入内哭祭。出使晋国时，他向叔向谈起齐国的赋税和民心。回到景公身边，他常从君主眼前的小事说起，一碗羹汤也可以用来谈进谏。',
    'Yan served three rulers of Qi. He mourned Duke Zhuang, discussed public burdens with Shuxiang in Jin and advised Duke Jing through everyday analogies.',
    '遄台谈话见于哪一年？','《左传》昭公二十年记遄台问答，昭公三年记使晋。前一场政变另见《史记·齐太公世家》。遄台只标临淄附近。','The Zuo tradition places the visit to Jin in year three of Duke Zhao and the conversation in year twenty. The terrace is approximate.',historical('Yan_Ying.png',142,182,180,450,605),
    [[-548,'临淄','哭庄公','Mourning Duke Zhuang','崔杼弑君，晏婴入哭而出。','Yan mourned the murdered duke.'],
     [-539,'新田','访晋论齐政','A visit to Jin','与叔向谈齐政，图标晋都一带。','Yan discussed Qi with Shuxiang in Jin.'],
     [-522,'遄台','论和与同','Harmony and agreement','景公猎归，晏婴以羹为喻。','After a hunt Yan spoke of seasoning soup.']],
    [-522,'政','给国君调一碗羹','Seasoning a ruler’s soup','鲁昭公二十年 · 遄台','Chuantai','景公喜欢梁丘据，觉得他与自己最合得来。晏婴请他想一想厨师的手艺。汤淡了要添味，浓了要调开。国君有可取的主张，臣子要能说出其中行不通的部分。若把赞成的话原样再说一遍，就像拿水去调水，谁愿意喝呢？','A cook corrects excess and supplies what is missing. Yan asked what a minister adds by repeating the ruler’s opinion. Who would season water with water?',zuo('昭')],['生年未详—前500','?–500 BCE']);
  person('sunwuqi','孙武','Sun Wu','chunqiu',[-560,-480],'孙子 · 兵家','Military thinker',['孙子','孙武子','孙子兵法','Sun Tzu'],wuHistory,'《史记·孙子吴起列传》',zuo('定'),
    '《史记》称孙武是齐人，以兵法求见吴王阖闾，书中用宫中试兵的故事讲他如何发令、如何追究将领的责任。传世《孙子兵法》十三篇讨论谋略、地形与军需。关于孙武的生平，现存的早期记录远比兵书简略。',
    'The Shiji presents Sun Wu as a man of Qi who offered his military writings to the king of Wu. The received thirteen chapters discuss strategy, terrain and logistics.',
    '柏举之战能标出孙武的指挥位置吗？','《史记》把破楚入郢之功部分归于孙武。《左传》定公四年详记战事，没有点他的名。地图只标吴军战果。','The Shiji credits Sun in part. The Zuo account does not name him. Ying marks the campaign outcome.',print('吴司马孙武.jpg',42,11,212,276,300),
    [[-540,'齐地','齐人','From Qi','本传只说齐人，以国都示意。','The capital represents his state of origin.',origin],
     [-510,'吴都','以兵法见吴王','Audience in Wu','据《史记》所述，未确年。','An undated audience in the Shiji.',['阖闾时','Under Helü']],
     [-506,'郢','吴师入郢','Wu took Ying','战事关联地，孙武的具体部署无从复原。','Campaign site only. His precise role is unclear.',true]],
    [-510,'文','为什么把攻城放在最后','Why besiege a city last?','《孙子兵法·谋攻》 · 成篇年代未定','Planning attacks, undated','把一座城交给将领，他要先算时间。造攻城器械，《谋攻》算三个月。再堆土山，又三个月。将领若等不及，驱使士兵攀城，可能损兵而城仍在。读到这里再回看篇首，便知道保全一城有什么分量。城墙还在，城里城外的人也可能活下来。','Siege equipment takes three months in this reckoning and earthworks another three. An impatient assault can cost lives without taking the city. The chapter values an intact victory.',trad('孫子兵法')],['春秋末年，生卒未详','Late Spring and Autumn, dates uncertain']);

  path('郢城内外','Inside and outside Ying','沿江陵一带的同一个地点，读吴军入郢、墨家守城推演与吴起变法。三则材料分别来自编年、诸子和列传。','One capital, three accounts. Read an invasion, a simulated siege and a reform through annals, philosophical dialogue and biography.');
  person('wuzixu','伍子胥','Wu Zixu','chunqiu',[-560,-484],'伍员 · 楚人仕吴','From Chu to Wu',['伍员','伍子胥'],shiji(66),'《史记·伍子胥列传》',zuo('定'),
    '伍员字子胥，父兄被楚平王杀害后，他辗转宋、郑，逃亡到吴，参与阖闾谋划国事。吴军攻入楚都时，他昔日的朋友申包胥奔秦求救。到夫差在位，伍子胥屡次提醒吴王防备越国，渐失信任，终被赐剑自尽。',
    'Wu Zixu fled Chu through Song and Zheng to Wu. When Wu captured Ying, his friend Shen Baoxu sought help in Qin. His later warnings about Yue alienated King Fuchai.',
    '求援的是伍子胥吗？','赴秦的是申包胥。《左传》定公四年载秦哀公为他赋《无衣》。此处取《秦风》篇与之合读，图上不画伍子胥去秦的路线。','Shen Baoxu sought help in Qin. The poem is read alongside the Zuo account. No journey to Qin is attributed to Wu.',historical('Wu_Yun_(Wu_Zixu).png',220,96,220,712,960),
    [[-522,'宋都','投奔太子建','Joining Jian','据本传，伍员往宋寻建。','He joined Jian in Song.',['出亡初期','Early exile']],
     [-521,'郑都','由宋奔郑','Flight to Zheng','宋乱，与建往郑。','They left Song for Zheng.',['出亡途中','In exile']],
     [-520,'吴都','入吴','Arrival in Wu','携建之子胜奔吴，标吴都一带。','He fled with Jian’s son to Wu.',['入吴时','Arrival in Wu']],
     [-506,'郢','吴军入楚都','The capture of Ying','吴军攻入郢都，申包胥赴秦乞师。','Shen Baoxu sought help as Wu took Ying.',true],
     [-484,'吴都','赐剑','The king’s sword','夫差遣人赐剑，伍员自尽。','Fuchai sent a sword and Wu took his life.']],
    [-506,'诗','秦风·无衣','No clothes · Airs of Qin','鲁定公四年 · 赋诗背景，非作年','A performance, not the date of composition','城破之后，两个旧友站到了两边。伍子胥随吴军入郢，申包胥在秦庭连日哭求援兵。把这首诗放回求援的场景，最动人的是每章最后一步。先有共同的敌人，继而一起起身，终于并肩出发。答复藏在一连串动作里，听诗的人已经知道，自己不用独自回去了。','As Wu entered Ying, Shen begged Qin for help. Each stanza closes a step further along the road from a common enemy to rising together to marching side by side.',zuo('定')],['生年未详—前484','?–484 BCE']);
  person('mozi','墨子','Mozi','chunqiu',[-490,-380],'墨翟 · 墨家','Mohist teacher',['墨翟','公输','非攻'],'墨子/公輸','《墨子·公输》',shiji(74),
    '墨翟是墨家学派的代表人物，主张兼爱、非攻，重视节用和守御。《公输》把这些主张放进一场危机：楚国准备攻宋，墨子赶到郢都，与公输般演练攻防，又告诉楚王，弟子已经带着守城器械在宋国等候。',
    'Mozi advocated inclusive care, opposition to aggressive war and economy. In Gongshu he counters a planned attack on Song with both argument and preparations for defence.',
    '从哪里出发去郢？','所链《公输》本作起于齐。这里按该本叙事分列三地，齐、宋以国都代指。《史记》对墨子生活年代已存异说，三站均无确年。','This edition starts in Qi. Capitals stand for states. The Shiji already gives alternatives for his lifetime. All three stops follow the text.',print('Философ_Мо-Цзы.jpg',240,0,720,1080,1080),
    [[-420,'齐地','闻讯动身','News in Qi','据本篇，墨子听说公输般造了云梯。','He heard of the siege ladders.',['篇中起程','Departure in the text']],
     [-419,'郢','解带为城','A belt for a wall','用衣带围成城，以木片作器械。','His belt represented a wall.',['篇中推演','Debate in the text']],
     [-418,'宋都','归途遇雨','Rain on the way home','篇末写墨子路过宋国，求避雨而不得。','A guard refused him shelter in Song.',['篇中归途','Return in the text']]],
    [-419,'文','守住一座没人知道有危险的城','An invisible defence','《公输》 · 篇中叙事','Gongshu, undated','墨子把腰带解下来，围成一座小城。公输般一再变换攻法，墨子一一挡住。真正让楚王收回成命的，还有远在宋城的弟子。故事到这里本可结束，作者偏又写了一场雨。归途中的墨子想进闾门避雨，守门人把他挡在门外。危机既已消失，城里人又从何认识救城的人？','A belt stands for a wall, but defenders also wait in Song. On his way back the man who saved the city is denied shelter. How could a guard recognize a danger that never arrived?'],['春秋战国之际，生卒有异说','Spring and Autumn to Warring States, uncertain']);
  person('wuqi','吴起','Wu Qi','zhanguo',[-450,-381],'卫人 · 魏将楚相','General and reformer',['吴子'],wuHistory,'《史记·孙子吴起列传》',shiji(40),
    '吴起是卫人，先后在鲁、魏、楚任事。在魏国，他领兵攻秦，出任西河守，曾与魏武侯在船上讨论山河之险。到了楚国，悼王任用他整顿官制，削减疏远公族的待遇。悼王死后，吴起在宗室大臣发动的变乱中被杀。',
    'Wu Qi served Lu, Wei and Chu. He defended Xihe in Wei and later reduced offices and aristocratic privileges in Chu. His opponents killed him when King Dao died.',
    '变法各条都能系在前381年吗？','前381年是楚悼王去世之年。《史记》把多项措施合叙，不能据此排出逐年法令。西河仅标黄河西岸一带。','381 BCE dates the death of King Dao. The measures are grouped in the biography. Xihe is a regional marker.',print('Wu_Qi.jpg',201,321,414,779,1026),
    [[-410,'鲁都','为鲁将','Command in Lu','本传记为鲁将击齐。','He led troops against Qi.',['在鲁时','Service in Lu']],
     [-400,'西河','守魏西境','Guarding Xihe','任西河守，防备秦、韩。','He guarded against Qin and Han.',['在魏时','Service in Wei']],
     [-386,'郢','整顿官制','Reform in Chu','裁减不急之官，集中财用养兵。','He reduced offices to support troops.',['楚悼王时','Under King Dao']],
     [-381,'郢','悼王死后遇害','Death in Chu','宗室大臣作乱，吴起被杀。','Aristocrats attacked and killed Wu Qi.']],
    [-386,'政','裁掉的俸禄给了谁','Who received the savings?','楚悼王时 · 各条未详颁年','Reforms under King Dao','在西河船上，魏武侯赞叹山川险固，吴起却提醒他，船里的人也可能成为敌人。后来他在楚国裁撤官职，把省下的财用转向战士。哪些人会拥护新法，哪些人会等待时机推翻它？回看悼王身后的变乱，那条船上的问答便有了另一层意味。','Wu warned that enemies might be aboard the ruler’s own boat. In Chu he shifted resources from officeholders to soldiers. The backlash after his patron died gives that warning a bitter echo.'],['生年有异说—前381','?–381 BCE']);
  path('游说与拒绝','Offers and refusals','庄子拒绝楚王的聘请，张仪向楚王许诺土地，苏秦则要在燕与齐之间取得信任。话说出口以后，谁有能力兑现？','Zhuangzi refuses an appointment, Zhang Yi offers land and Su Qin negotiates trust. Who can deliver on a promise?');
  person('zhuangzi','庄子','Zhuangzi','zhanguo',[-380,-280],'庄周 · 蒙人','Philosopher from Meng',['庄周','庄子','南华经'],shiji(63),'《史记·老子韩非列传》',trad('莊子/秋水'),
    '庄周是蒙人，《史记》说他做过漆园吏，与梁惠王、齐宣王同时。楚威王以相位相邀，他用祭祀的牛作比，辞谢不往。传世《庄子》一书还写到钓鱼的庄周和与惠子辩论的庄周。那些鲜活的对话，给读者留下了思考的余地。',
    'The Shiji describes Zhuang Zhou as a minor official from Meng who declined an offer from Chu. The Zhuangzi stages his arguments in memorable settings.',
    '漆园、濮水和濠梁是一条行程吗？','蒙的地望有争议，暂标今商丘一带。《秋水》两则故事按篇中次序标出水域，不能据此认定到访顺序或古桥原址。','Meng is tentatively marked near Shangqiu. The rivers follow literary order, not a documented itinerary or an identified bridge.',historical('Zhuangzi.png',252,134,225,714,960),
    [[-350,'蒙地','曾为漆园吏','An official in Meng','据《史记》，漆园确址未定。','The precise site remains uncertain.',origin],
     [-330,'濮水','垂钓辞聘','Fishing by the Pu','《秋水》写楚使来访，标古濮水大致流域。','Literary setting on the Pu River.',['寓言场景','Literary setting']],
     [-329,'濠梁','与惠子论鱼','A debate with Huizi','标今安徽凤阳濠水一带。','The Hao River near Fengyang.',['篇中对话','Literary dialogue']]],
    [-329,'文','站在桥上，能知道鱼快乐吗','Can a spectator know a fish’s joy?','《庄子·秋水》 · 寓言地点','A scene from Autumn Floods','惠子问的是凭什么知道，庄子最后回答的却是从哪里知道。一个“安”字，从追问根据变成追问地点。再把眼光移回水面，鱼游得从容，两个人也正闲步桥上。人能否懂得鱼，争论还没结束。他们为什么谈起快乐，桥上的风景已经给了线索。','Huizi asks how one can know. Zhuangzi answers where he came to know. The shifting sense of a word brings us back to the bridge, where the friends are as unhurried as the fish.',trad('莊子/秋水')],['战国中期，生卒未详','Mid-Warring States, dates uncertain']);
  person('zhangyi','张仪','Zhang Yi','zhanguo',[-380,-309],'魏人 · 秦相','Diplomat of Qin',['连横','武信君'],shiji(70),'《史记·张仪列传》',shiji(5),
    '张仪是魏人，游说入秦，曾任秦相，也曾在魏国为相。秦想拆散齐楚之交，他以商於之地为条件劝楚怀王与齐断交。秦惠文王死后，张仪离秦赴魏。他在列国间的进退，与各国君主的更替紧密相连。',
    'Zhang Yi of Wei held office in Qin and Wei. His offer of land to Chu aimed to break its ties with Qi. He left Qin after his patron died.',
    '六百里是实际交割的土地吗？','六百里和六里的反差见于列传说辞，不能据此画出割地边界。相秦和卒于魏分别参校《秦本纪》惠文君十年、武王二年。','The territorial offers belong to a reported exchange. They cannot establish a new border. The Qin annals date his appointment and death.',historical('张仪.png',153,96,200,649,881),
    [[-328,'咸阳','为秦相','Minister of Qin','《秦本纪》记惠文君十年张仪相秦。','The Qin annals record his appointment.'],
     [-313,'郢','劝楚绝齐','An offer to Chu','据列传，张仪劝怀王先与齐绝交，标楚廷。','He urged Chu to break with Qi.',['楚怀王时','Under King Huai']],
     [-309,'大梁','卒于魏','Death in Wei','秦武王二年，张仪死于魏，以魏都示意。','The capital stands for the state of Wei.',true]],
    [-313,'史','六百里怎么变成了六里','Six hundred or six?','《张仪列传》 · 商於之约','The offer of Shangyu','把两国需要做的事写在纸上，先后次序就显出来了。楚国先要公开与齐绝交，秦国随后才交出土地。等楚使来接收时，张仪却只肯拿出六里封邑。陈轸早已提醒怀王，齐楚一旦断交，秦国还有什么理由拿六百里地来换？','Chu had to sever its alliance first. By the time its envoy came to collect, Qin already had what it wanted. Chen Zhen had warned of precisely this risk.'],['生年未详—前309','?–309 BCE']);
  person('suqin','苏秦','Su Qin','zhanguo',[-380,-280],'东周洛阳人 · 纵横家','Diplomat from Luoyang',['合纵','蘇秦'],shiji(69),'《史记·苏秦列传》','https://xb.hsu.edu.cn/_upload/article/files/57/28/3894139b489182e3b9676de45df5/56c761e3-83c0-4a38-8556-2f26d55a4af3.pdf',
    '苏秦是东周洛阳人。传世列传写他游说各国，倡议合纵，又写他周旋于燕、齐之间，最终在齐国遇刺。马王堆帛书《战国纵横家书》保存了一组涉及苏秦的书信和说辞，使人得以重新讨论他为谁效力、活动于何时。',
    'The received biography casts Su Qin as an advocate of alliances and a go-between for Yan and Qi. Silk manuscripts from Mawangdui have prompted new readings of his career.',
    '苏秦与张仪一定是同时较量的对手吗？','司马迁已指出异时相似的事也会附在苏秦名下。帛书出土后，苏秦行年仍有讨论。此处只标列传关联地，不把二人的对话排入同年纪事。','Sima Qian warns of conflated stories. The chronology remains debated. These places are associations, not dated encounters with Zhang Yi.',historical('苏秦.png',202,208,168,587,873),
    [[-340,'洛阳','东周人','From Eastern Zhou','据列传，籍贯雒阳。','The biography names Luoyang.',origin],
     [-310,'蓟','游说燕国','At the court of Yan','以蓟代表燕廷，未定会见处。','Ji represents the Yan court.',['说燕故事','Yan narrative']],
     [-290,'临淄','在齐遇刺','Assassinated in Qi','据列传，以齐都示意。','The capital stands for Qi.',['在齐时期','Service in Qi']]],
    [-310,'史','为什么要从列传末尾读起','Start with the historian’s warning','燕齐之间 · 行年有争议','Yan and Qi, chronology debated','列传开头，一个游说失意的人回家，家人都讥笑他。等他显贵再过洛阳，家人又不敢抬头。这样的前后照应很容易让人相信，故事都有清楚的顺序。可是读到篇末，司马迁自己却提醒读者，不同时候的相似经历，也有人归到了苏秦一人名下。','His family mocks the unsuccessful traveller and later bows before him. The story has a satisfying shape, yet the historian himself warns that anecdotes from different times have gathered around one name.'],['战国时期，行年有争议','Warring States, chronology disputed']);

  path('燕赵之间','Between Yan and Zhao','乐毅离燕投赵，蔺相如随赵王赴会，廉颇留在国境送行。一次换将、两本史册、一场送别，怎样改变两国的选择？','A change of command, rival court records and a farewell at the border show how decisions were made in Yan and Zhao.');
  person('yueyi','乐毅','Yue Yi','zhanguo',[-340,-260],'昌国君 · 望诸君','General of Yan',['昌国君','望诸君','樂毅'],shiji(80),'《史记·乐毅列传》',shiji(5),
    '乐毅从赵国到魏国，又以魏使的身份来到燕国，受燕昭王礼遇，留下任职。他率诸国联军在济水以西击败齐军，随后独率燕军进入临淄。燕惠王即位后改用骑劫，乐毅转往赵国，后来又与燕国恢复往来。',
    'Yue Yi came to Yan as an envoy of Wei, led a coalition against Qi and entered Linzi with Yan troops. Replaced by Qi Jie, he sought refuge in Zhao.',
    '进入临淄的还是整支联军吗？','《秦本纪》记济西破齐。《乐毅列传》分两步写，先是诸侯合兵，随后各军撤回，乐毅率燕军独追。','The Qin annals record the coalition victory. The biography distinguishes it from the pursuit by Yan alone.',print('乐毅像（清人绘）.jpg',326,188,960,1500,1668),
    [[-295,'大梁','由赵适魏','From Zhao to Wei','沙丘之乱后去赵，标魏都。','Wei after the Shaqiu crisis.',['离赵后','After leaving Zhao']],
     [-290,'蓟','由使者到燕臣','Envoy turned minister','燕昭王任以亚卿，图示燕廷。','King Zhao offered him office.',['燕昭王时','Under King Zhao']],
     [-284,'临淄','燕军入齐都','Entering Linzi','济西战后，燕军追至临淄。','Yan pursued the defeated army to Linzi.'],
     [-279,'观津','受封望诸君','Enfeoffed in Zhao','乐毅奔赵，受封观津。图标封地。','Guanjin marks his fief in Zhao.',['奔赵后','After flight to Zhao']]],
    [-284,'史','盟友在哪里停了下来','Where did the allies stop?','周赧王三十一年 · 伐齐','Campaign against Qi','齐国刚刚吞并宋国，周边国家都感到威胁。乐毅说服燕王借各国之力攻齐。联军打赢济西一战，各国军队便陆续离开。追到临淄、接管城邑、继续围攻莒和即墨，成了燕军自己的事。地图上最后这一段路，走的人已经少了许多。','Alarm over Qi brought a coalition together. Victory west of the Ji River was enough for the allies. Occupying the capital and taking the remaining cities became Yan’s burden.'],['战国后期，生卒未详','Late Warring States, dates uncertain']);
  person('linxiangru','蔺相如','Lin Xiangru','zhanguo',[-320,-255],'赵国上卿 · 奉璧使秦','Envoy of Zhao',['藺相如','完璧归赵'],zhaoHistory,'《史记·廉颇蔺相如列传》',shiji(43),
    '蔺相如原是赵国宦者令缪贤的舍人。秦王提出以城易璧，他奉璧出使，设法将璧送回赵国。后来他陪同赵惠文王赴渑池会，回国后位居廉颇之上。列传又写他避让廉颇，担心两人争胜会削弱赵国。',
    'A retainer of Miao Xian, Lin protected Zhao’s jade in Qin and accompanied his ruler to Mianchi. He later avoided a quarrel with General Lian Po.',
    '完璧归赵也在渑池吗？','献璧与渑池会是两次交涉。《赵世家》惠文王二十年记两王会于西河外，列传补出渑池。献璧另作未确年处理。','The jade mission and the summit are separate. The Zhao annals date the encounter and the biography names Mianchi.',historical('Lin_Xiangru_(a_general_of_the_State_of_Zhao).png',246,99,226,705,960),
    [[-283,'咸阳','奉璧入秦','A mission with jade','标秦廷，未定献璧宫殿位置。','The pin represents the Qin court.',['奉璧时','Jade mission']],
     [-279,'渑池','随赵王赴会','At the summit','秦赵两王相会，双方史官各有所书。','Both courts kept records.'],
     [-278,'邯郸','将相释嫌','Reconciliation','廉颇负荆请罪，标赵都。','Lian Po came to apologize.',['会后','After the summit']]],
    [-279,'史','两位史官各记下了什么','What did the two scribes write?','赵惠文王二十年 · 渑池会','Summit at Mianchi','秦王请赵王鼓瑟。乐声刚落，秦国史官已上前，记成秦王命赵王演奏。蔺相如捧来一件瓦制乐器，逼秦王也敲了一下，再请赵国史官记下来。酒席上只多了一声响，留给后世的记录却从一边下令变成了双方都有回应。','Qin recorded an order to play the zither. Lin obtained a single answering beat on an earthen instrument and called Zhao’s scribe. Each court now had a performance to record.'],['战国后期，生卒未详','Late Warring States, dates uncertain']);
  person('lianpo','廉颇','Lian Po','zhanguo',[-330,-240],'信平君 · 赵将','General of Zhao',['信平君','廉頗'],zhaoHistory,'《史记·廉颇蔺相如列传》',shiji(43),
    '廉颇以伐齐有功升为上卿。赵王赴渑池时，他送到边境，替国中安排最坏的打算。长平之战中他曾坚守营垒，后来赵括接替了他。长平败后，廉颇又率军击退燕国，晚年离赵投魏，后往楚国，死于寿春。',
    'Lian Po helped plan for his king’s possible detention, defended Changping before Zhao Kuo replaced him and later repelled Yan. He spent his last years in Wei and Chu.',
    '廉颇在渑池酒席上吗？','列传写他送到国境，与赵王约定归期。地图以邯郸标立太子的预案，随王入会的是蔺相如。','Lian escorted the king to the border. Handan marks the succession plan. Lin went on to Mianchi.',print('廉頗.jpg',433,141,484,1278,1588),
    [[-279,'邯郸','约定归期','A deadline for return','国都标示继位预案，送行地点在边境。','The capital marks the contingency plan.',true],
     [-260,'长平','坚壁与换将','Holding the line','赵括代廉颇为将。','Zhao Kuo replaced Lian Po.'],
     [-251,'鄗','击退燕军','Repelling Yan','赵孝成王十五年，燕军攻鄗，廉颇破之。','Lian defeated the invading Yan army.'],
     [-245,'大梁','出奔魏国','Flight to Wei','离赵投魏，居大梁。','He took refuge in Daliang.'],
     [-243,'寿春','客死于楚','Final years in Chu','列传记卒于寿春，未明卒年。','He died at Shouchun, date uncertain.',['晚年','Last years']]],
    [-279,'史','三十天以后怎么办','What if the king did not return?','赵惠文王二十年 · 送王至境','Farewell at the border','廉颇算了一笔时间账。赵王往返，加上会见礼节，三十天应当足够。若到时还不回来，就请允许拥立太子。秦国即使扣住赵王，也难再拿王位空缺作筹码。蔺相如在席上争取对等，廉颇在国境上想的是，怎样让对方扣人也无利可图。','Lian allowed thirty days for travel and ceremony. After that Zhao would enthrone the heir. The plan reduced the value of holding a king hostage while Lin negotiated at the summit.'],['战国后期，生卒未详','Late Warring States, dates uncertain']);

  // VI. Regnal years are conventional BCE labels. A literary setting may belong to another participant.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,qinHan:true,
    title:['大秦帝国与楚汉风云','Qin and the struggle between Chu and Han']});
  Object.assign(places,{
    阳翟:['Yangdi',113.47,34.16],新郑:['Xinzheng',113.74,34.4],云阳:['Yunyang region',108.8,34.65],
    辽东:['Liaodong',123.18,41.27],代地:['Dai region',114.14,39.83],大泽乡:['Dazexiang',117.06,33.53],
    蕲县:['Qi county',116.964,33.647],荥阳:['Xingyang',113.42,34.86],骊山:['Mount Li',109.27,34.37],
    定陶:['Dingtao',115.57,35.07],巨鹿:['Julu',115.03,37.22],洹水南岸:['South bank of the Huan',114.32,36.13],
    废丘:['Feiqiu region',108.49,34.31],沙丘:['Shaqiu',115.05,37.06],望夷宫:['Wangyi Palace area',108.89,34.5],
    居巢:['Juchao',117.87,31.61],薛:['Xue',117.16,34.9],鸿门:['Hongmen',109.21,34.37],
    修武:['Xiuwu region',113.43,35.23],钜野泽:['Juye marsh',116.1,35.45],睢阳:['Suiyang',115.62,34.39],
    垓下:['Gaixia region',117.52,33.42],六县:['Lu',116.5,31.75],蕲西:['West of Qi',116.94,33.48],
    番阳:['Poyang region',116.68,29.01],沛县:['Pei',116.94,34.73],绛县:['Jiang region',111.57,35.49]
  });
  const qinArt=(x,y)=>({sheet:6,crop:[418*x,418*y,418,1254,1254]});
  const hanPrint=(name,...crop)=>print('WUL-he21_01467_新鐫繪像東西漢全傳_01_('+name+').jpg',...crop);
  const qinAnnals=shiji(6),chuAnnals=shiji(7),gaoAnnals=shiji(8);
  const hans=i=>'https://zh.wikisource.org/zh-hans/'+shiji(i);
  const atQin=['入秦后','In Qin'],atHan=['高祖十二年','Gaozu, year 12'];
  path('咸阳的三位客人','Three visitors to Xianyang','商人把宾客的文章挂到市门，魏人向秦王算起合纵的代价，韩国公子却没能说服读过他文章的人。','A merchant published a book, a strategist priced an alliance and a writer faced a reader with the power to detain him.');
  person('lvbuwei','吕不韦','Lü Buwei','zhanguo',[-300,-235],'文信侯 · 秦相国','Chancellor of Qin',['吕氏春秋','文信侯','仲父','吕览'],trad(shiji(85)),'《史记·吕不韦列传》',qinAnnals,
    '吕不韦是阳翟商人。在邯郸经商时，他结识了留在赵国为质的秦公子子楚，入秦为其谋求继承人的地位。子楚即位后任他为相。吕不韦招揽宾客，汇集众说编成《吕氏春秋》。秦王政亲政后，他因嫪毐案免相，后来接到迁蜀的命令，饮毒而死。',
    'A merchant from Yangdi, Lü backed the Qin hostage Zichu in Handan and became his chancellor. His retainers compiled the Lüshi Chunqiu. After dismissal he died by suicide when ordered to Shu.',
    '平嫪毐与免相在同一年吗？','《秦始皇本纪》把平乱记在秦王政九年，免相在十年，吕不韦死在十二年。迁蜀是命令，不能据此在蜀地补画一站。','The annals place the revolt, dismissal and death in years nine, ten and twelve. The order to go to Shu does not attest a journey.',historical('吕不韦.png',204,159,212,683,914),
    [[-270,'阳翟','商人出身','A merchant','列传称阳翟大贾，图示今河南禹州。','The biography associates him with Yangdi.',origin],
     [-260,'邯郸','结识子楚','Meeting Zichu','子楚在赵为质，相识年月未详。','Zichu was a hostage in Zhao.',['经商时','Trading years']],
     [-249,'咸阳','拜相封侯','Appointment','庄襄王元年，任丞相，封文信侯。','Zichu appointed Lü chancellor.'],
     [-237,'咸阳','因嫪毐案免相','Dismissal','秦王政十年，相国免职。','The king dismissed his chancellor.'],
     [-235,'洛阳','就国后的死讯','Death after retirement','标河南封地，本纪未指明死亡地点。','His fief, not a verified death site.',true]],
    [-249,'文','市门上的千金','The reward at the market gate','拜相之年回读 · 悬赏未确年','Read at his appointment, publication undated','先看《吕氏春秋》的目录。十二纪以时令为序，另有八览、六论。这样一部书，许多人各写一部分，最后怎样让天下知道？列传说，吕不韦把书公布在咸阳市门，谁能增删一字就赏千金。故事留下了赏格，没留下领赏人的名字。读者倒可以从目录入手，看看众人的文章怎样合成了一部书。','Twelve seasonal records, eight surveys and six discussions brought many writers together. The biography records an offer for a one-character improvement at the market gate, but names no winner.'],['生年未详—前235','?–235 BCE']);
  person('weiliao','尉缭','Wei Liao','zhanguo',[-280,-220],'大梁人 · 秦国尉','Military adviser in Qin',['尉繚','尉缭子','国尉'],qinAnnals,'《史记·秦始皇本纪》','漢書/卷030',
    '尉缭来自魏都大梁。《史记》把他的入秦安排在秦王政十年。他担心各国突然联合，建议以财物拉拢诸侯身边的权臣。秦王待他十分优厚，他却因观察秦王的为人而试图离开。秦王察觉后执意挽留，任他为国尉。',
    'From Daliang, Wei Liao advised the king of Qin to disrupt hostile alliances by courting influential ministers. The king persuaded him to stay as a military officer.',
    '今本《尉缭子》能都算在他名下吗？','《汉书·艺文志》杂家和兵形势家分别著录《尉缭》，篇数不同。仅凭书名不能断定今本各篇都出自秦国尉。','The Han bibliography lists two works under the name Wei Liao with different chapter counts. The title alone cannot settle authorship.',qinArt(1,0),
    [[-255,'大梁','来自魏都','From Wei','《史记》称大梁人。','The biography names Daliang.',origin],
     [-237,'咸阳','向秦王献计','Advice at court','十年条记献计，图标秦廷。','The annals record his proposal in year ten.',true],
     [-236,'咸阳','被挽留为国尉','Retained in office','本纪接叙其事，未另记任命年月。','The narrative gives no separate date for the appointment.',atQin]],
    [-237,'政','秦王该把钱花在哪里','The price of a coalition','秦王政十年 · 游说','Royal year ten','秦国兵强，尉缭反而先谈最坏的情形。几个对手若突然一齐出手，强弱就要重算。他建议秦王舍得花钱，让各国有分量的大臣在本国朝堂上拆散合纵。说辞中提到的三十万金，是他为游说开出的估算。秦廷究竟付给谁、付了多少，这段本纪没有账目。','The adviser feared a sudden coalition. His figure of three hundred thousand in gold was an estimate in a proposal. The annals supply no ledger of actual payments.'],['秦王政时，生卒未详','Dates uncertain, active under King Zheng']);
  person('hanfei','韩非','Han Fei','zhanguo',[-290,-233],'韩国公子 · 《说难》','Prince and writer of Han',['韩非子','说难','五蠹','孤愤'],trad(shiji(63)),'《史记·老子韩非列传》',qinAnnals,
    '韩非是韩国公子，与李斯同学于荀卿。他见本国日益削弱，屡次上书劝谏，未受重用。《孤愤》《五蠹》传到秦国，引起秦王注意。等到韩国危急，韩非奉命出使秦国，却遭谗下狱，死于云阳。司马迁在传中大段抄录了他谈游说之难的文字。',
    'A prince of Han and fellow pupil of Li Si, Han Fei wrote advice his own ruler ignored. His writings reached Qin before he arrived as an envoy. He died in custody at Yunyang.',
    '书到了秦国，人就到了吗？','列传先记作品传秦，再记出使。本纪把出使和死于云阳系在秦王政十四年。云阳只标今陕西泾阳一带。','The biography separates the arrival of his writings from his embassy. The annals date the embassy and death to year fourteen.',qinArt(0,0),
    [[-245,'新郑','上书韩王','Advising Han','以韩都标示进谏背景，未详作书处。','The capital represents the court.',['在韩时','In Han']],
     [-240,'咸阳','书先入秦','His works reach Qin','《孤愤》《五蠹》传到秦廷，未记传书者姓名。','An unnamed intermediary brought his works.',['出使之前','Before the embassy']],
     [-233,'云阳','使秦遇害','Death in Qin','本纪记韩非使秦，死云阳。','He died at Yunyang during his mission.']],
    [-233,'文','说难','The difficulties of persuasion','出使之年回读 · 篇成未详','An earlier essay read against the embassy','弥子瑕与卫君游果园，吃到甜桃，舍不得独享，把余下的递给卫君。得宠时，这叫体贴。失宠以后，同一枚桃子却成了他冒犯君主的罪证。韩非让读者看清一件事：说话的人可以反复斟酌言辞，却不能决定听话的人明天还愿不愿意相信他。','A half-eaten peach shared with a ruler first proves affection, then becomes evidence of disrespect. The act stays the same while the listener’s feelings change.'],['生年未详—前233','?–233 BCE']);

  path('围城与决水','Walls and water','王贲引水破大梁，吴广在荥阳城下进退两难。后来守在废丘城里的人，是曾经率秦军东出的章邯。','Wang Ben flooded Daliang. Wu Guang stalled at Xingyang. At Feiqiu the Qin commander Zhang Han found himself on the other side of the walls.');
  person('wangben','王贲','Wang Ben','qin',[-265,-210],'通武侯 · 秦将','General of Qin',['王賁','通武侯'],qinAnnals,'《史记·秦始皇本纪》',trad(shiji(73)),
    '王贲是秦将王翦之子。他攻下魏都大梁，随后奉命进军辽东，俘燕王喜，回师又俘代王嘉。秦王政二十六年，王贲由燕地南下攻齐，俘齐王建。统一后，琅邪台刻石的随从名单中还可以读到他的名字。',
    'Wang Ben, son of Wang Jian, took Daliang, captured the rulers of Yan and Dai and advanced south into Qi. His title appears in the Langya inscription preserved by the annals.',
    '大梁是哪位王将军攻下的？','《白起王翦列传》概述父子战功，逐年分辨以《秦始皇本纪》为据。辽东、代地各标战事区域，未定俘获地点。','The annals identify the son as the commander at Daliang. Liaodong and Dai are regional markers.',qinArt(2,0),
    [[-225,'大梁','引水灌城','Flooding Daliang','大梁城坏，魏王请降。','The king of Wei surrendered.'],
     [-222,'辽东','俘燕王喜','Capture of the Yan ruler','奉命攻燕于辽东。','Campaign in Liaodong.',true],
     [-222,'代地','还攻代','Return against Dai','转攻代地，俘代王嘉。','The king of Dai was captured.',true],
     [-221,'临淄','从燕南下','South from Yan','齐王建被俘，图标齐都。','The capital marks the fall of Qi.',true]],
    [-225,'史','水从哪一面来','The water outside Daliang','秦王政二十二年 · 魏亡','The fall of Wei','把地图移到大梁，先找黄河，再看城外平原。守军原可凭城墙抵挡进攻，王贲却把河水引向城池。司马迁只用几笔，便从引水写到城坏、魏王请降。两千多年来黄河屡次改道，今天的河道能帮助辨认方向，却不能照着它画出秦军当年的引水渠。','Water turned the walls into a liability. The river has shifted repeatedly since the siege. Its modern course cannot locate the diversion channel.'],['秦统一前后，生卒未详','Active during unification, dates uncertain']);
  person('wuguang','吴广','Wu Guang','qin',[-250,-208],'字叔 · 张楚假王','Acting king of Zhang Chu',['吴叔','吳廣'],shiji(48),'《史记·陈涉世家》',qinAnnals,
    '吴广字叔，阳夏人，与陈胜同为戍卒屯长。大雨阻路，两人在大泽乡发动戍卒起事。陈胜在陈县称王后，任吴广为假王，督诸将西攻荥阳。城久攻不下，秦军逼近，部将田臧等假传陈王命令杀死吴广。',
    'Wu Guang and Chen Sheng led conscripts at Dazexiang. As acting king Wu directed the siege of Xingyang. His officers killed him under a forged order as Qin troops approached.',
    '两个“假”是同一个意思吗？','假王的假指代理。田臧等矫命杀吴广，才是假托君命。失期的后果依《陈涉世家》的叙述理解，不能外推到秦代一切徭役。','Acting king was a delegated office. The order used against Wu was forged. The account of delay does not describe every Qin labour levy.',qinArt(2,1),
    [[-209,'大泽乡','与陈胜起事','Rising with Chen Sheng','二世元年七月，大雨阻路。','Rain stopped the conscripts.'],
     [-209,'蕲县','进攻蕲县','Taking Qi','大泽乡起事后攻下蕲县。','The insurgents took Qi.'],
     [-209,'荥阳','围攻荥阳','Siege of Xingyang','受命西进，李由守城，未能攻下。','Li You held the city.'],
     [-208,'荥阳','田臧矫命','A forged command','围城后期被部将杀害，未钉定公历月日。','His officers killed him during the siege.',['围城后期','Late in the siege']]],
    [-209,'史','九百人为什么肯跟他走','How the conscripts rallied','秦二世元年 · 大泽乡','Dazexiang','陈胜和吴广商量起事时，读者已经知道雨下得多大。可是要让同行的人都站出来，还缺一个当众表态的时刻。《陈涉世家》特意先写吴广平日爱护士卒，再写他故意几次提起逃亡，激怒将尉。正因为大家认识这个人，眼前的鞭打才牵动了整支队伍。','Rain explains the delay. To explain solidarity the narrative first establishes Wu’s care for his men, then shows him deliberately provoking a public beating.'],['秦末，生卒年未详','Late Qin, dates uncertain']);
  person('zhanghan','章邯','Zhang Han','qin',[-255,-205],'少府 · 雍王','Qin commander and king of Yong',['雍王'],qinAnnals,'《史记·秦始皇本纪》',chuAnnals,
    '章邯原任少府。起义军迫近关中时，他请赦骊山刑徒，发给兵器，率军反击。定陶一战，项梁败死。巨鹿战局逆转后，章邯在洹水南岸与项羽订盟，降楚受封雍王。汉军还定三秦，他退守废丘，城破后自尽。',
    'Zhang Han mobilized convicts at Mount Li, defeated Xiang Liang and later surrendered to Xiang Yu. As ruler of Yong he held Feiqiu until the city fell.',
    '章邯是在巨鹿城下投降的吗？','《项羽本纪》先写王离围城、章邯运粮，后写棘原相持和洹水南岸订盟。废丘结局又见《高祖本纪》，图示今兴平一带。','The siege and the later surrender are distinct. Zhang’s final stand is recorded in the Gaozu annals. Feiqiu is approximate.',qinArt(0,1),
    [[-209,'骊山','赦徒授兵','Arming convicts','标征集兵员地，非交战点。','Recruitment area only.',true],
     [-208,'定陶','击破项梁','Defeat of Xiang Liang','秦军增援后击破楚军。','Qin reinforcements helped defeat Chu.'],
     [-207,'巨鹿','甬道运粮','A supply corridor','王离等围城，章邯军驻城南输粮。','Zhang supplied the besiegers from the south.',true],
     [-207,'洹水南岸','与项羽订盟','Agreement with Xiang Yu','洹水南殷虚一带，标今安阳附近。','An approximate location near Anyang.'],
     [-206,'废丘','受封雍王','King of Yong','以废丘为都。','Feiqiu became his capital.'],
     [-205,'废丘','城陷自尽','Last stand','汉军引水灌城，章邯自杀。','Han flooded Feiqiu and Zhang took his life.']],
    [-207,'史','巨鹿城外的运粮道','The road that fed a siege','秦二世三年 · 巨鹿','Julu','要找章邯在这场战事中的位置，可以顺着粮车往回走。围住巨鹿的是王离等人，章邯在南面筑起有遮护的甬道，给围城军队送粮。项羽渡河后截断了甬道。地图上围着一座城的那一圈军队，原来还要靠圈外的一条线才能站住。','Wang Li’s troops encircled Julu. South of them Zhang supplied the army through a protected corridor. Cutting it attacked the condition that made the siege possible.',chuAnnals],['生年未详—前205','?–205 BCE']);

  path('从沙丘到鸿门','From Shaqiu to Hongmen','一封没有交给使者的信，一枚举了三次的玉玦，一桌临时撤走的饭菜。看赵高、范增和陈平怎样把消息送到人前，又怎样让人猜疑。','An undelivered letter, a jade signal and a meal taken away. Three incidents turn on what a recipient knows.');
  person('zhaogao','赵高','Zhao Gao','qin',[-260,-207],'中车府令 · 秦相','Keeper of the carriages and chancellor',['中车府令','指鹿为马'],qinAnnals,'《史记·秦始皇本纪》',trad(shiji(87)),
    '赵高曾任中车府令，兼管符玺。始皇最后一次出巡时，他随行在侧。按《史记》的叙述，始皇死后，他与胡亥、李斯改变了继承安排。二世在位，赵高由郎中令升至丞相，又策动阎乐等逼死二世，后来被子婴一方所杀。',
    'Zhao Gao handled seals on the last imperial tour. The Shiji links him with the succession intrigue, his rise to chancellor and the coercion of the second emperor. Ziying’s party killed him.',
    '是谁带兵闯入望夷宫？','《秦始皇本纪》记赵高参与谋划，率吏卒入宫的是咸阳令阎乐。此站标事发地点。有关沙丘密谋的对话按《史记》叙事阅读。','Yan Le led the men into the palace. Zhao helped plan the action. The private dialogues at Shaqiu are the historian’s account.',qinArt(1,1),
    [[-210,'沙丘','符玺与封书','Seals and a letter','始皇在沙丘平台去世，标今河北广宗一带。','The emperor died in the Shaqiu area.'],
     [-209,'咸阳','任郎中令','Office under Huhai','二世元年，赵高任郎中令。','Zhao held office under the second emperor.'],
     [-207,'望夷宫','二世之死','Death of the second emperor','阎乐率人入宫，图示泾水附近。','Yan Le led the palace incursion.',true],
     [-207,'咸阳','死于斋宫','Death at the ritual residence','子婴称病，赵高亲往催请，被杀。以秦都示意。','Ziying feigned illness and Zhao came in person.',true]],
    [-210,'史','封好的信为什么没有送出','A letter under seal','始皇三十七年 · 沙丘','The last imperial tour','始皇写给扶苏的信已经封好，司马迁却还要交代一道手续：信在兼管符玺的赵高手里，尚未交给使者。信里的内容和信能否到达，从这一刻起分开了。再读李斯列传里的长篇游说，就能看出，先控制了传递文书的这一步，才有时间去改变旁人的决定。','The letter for Fusu was sealed but had not reached a courier. That small administrative detail explains how those controlling dispatch gained time to alter the succession.'],['生年未详—前207','?–207 BCE']);
  person('fanzeng','范增','Fan Zeng','qin',[-280,-204],'亚父 · 楚军谋臣','Adviser to Xiang Yu',['亚父','鴻門宴','鸿门宴'],chuAnnals,'《史记·项羽本纪》',hans(56),
    '范增是居巢人，年老时出而游说项梁，主张寻找楚怀王的后人，借旧楚民心聚众。后来他随军救赵，被项羽尊为亚父。在鸿门宴上，他几次示意项羽采取行动。荥阳相持时，项羽起疑，范增请求归乡，未到彭城便病逝。',
    'Fan urged Xiang Liang to restore a descendant of the Chu royal house. He advised Xiang Yu at Hongmen, lost his confidence at Xingyang and died before reaching Pengcheng.',
    '为什么不把彭城标作病逝地？','本纪明确说尚未到彭城。最后一站保留为荥阳军中辞行。鸿门宴据汉元年通行纪年，秦汉之际以十月为岁首。','He died before reaching Pengcheng. The last pin marks his departure. The banquet follows the conventional label for Han year one.',hanPrint('范增',339,342,255,990,1440),
    [[-220,'居巢','居巢人','Home region','今安徽巢湖一带。','Near modern Chaohu.',origin],
     [-208,'薛','劝立楚后','A royal descendant','项梁会诸将于薛，范增进言。标会盟背景。','The council at Xue provides the setting.',true],
     [-206,'鸿门','举玦示意','A signal in jade','宴上范增三次举起玉玦。','Fan raised his jade ring three times.'],
     [-204,'荥阳','辞别项羽','Departure from Chu service','项羽渐夺其权，范增请归。','Fan resigned after losing authority.']],
    [-206,'史','项羽看见那枚玉玦了吗','Did Xiang Yu see the jade signal?','汉元年 · 鸿门宴','Hongmen banquet','把视线从舞剑的项庄移回席间。范增先是向项羽使眼色，再三举起佩在身上的玉玦。司马迁写下项羽的沉默，随后才让范增离席去找项庄。读者知道信号发出了几次，却不知道项羽当时怎么想。正是这段沉默，让席间的主动权换了手。','Fan glanced at Xiang Yu and raised his jade ring three times. The narrator records silence, then Fan’s decision to leave and find Xiang Zhuang. We see the signal but never hear its recipient’s thoughts.'],['秦末楚汉之际，卒于汉三年','Died in Han year three']);
  person('chenping','陈平','Chen Ping','xihan',[-260,-178],'曲逆侯 · 汉丞相','Marquis of Quni and chancellor',['曲逆侯','陈丞相'],hans(56),'《史记·陈丞相世家》',hans(9),
    '陈平是阳武户牖乡人，先后事魏王咎、项羽，后来离楚归汉。荥阳被围，他建议离间楚军君臣，平城被围时也参与解困。高后去世后，他与周勃等迎立代王刘恒。由军中谋士做到丞相，陈平还留下了一场关于官员分工的问答。',
    'After serving Wei and Chu, Chen Ping joined Liu Bang. He advised him at Xingyang and Pingcheng, then helped bring Liu Heng to the throne. As chancellor he discussed the division of duties.',
    '白登解围的奇计究竟是什么？','《陈丞相世家》提到单于阏氏，随即说具体计策保密。后人补出的细节不作为本传实录。平城标大同附近。','The biography mentions the chanyu’s consort but calls the plan secret. Later details cannot be read back into it.',print('Chen_Ping,_Marquis_of_Quni.jpg',286,26,228,590,661),
    [[-205,'修武','渡河归汉','Joining Han','经魏无知引荐，得见汉王。','Wei Wuzhi arranged an audience.'],
     [-204,'荥阳','离间楚营','Undermining trust','汉军被围，陈平出计。','Chen advised the besieged king.'],
     [-200,'平城','随军被围','Besieged at Pingcheng','本传记陈平参与解围。','The biography credits Chen with helping secure release.'],
     [-180,'长安','参与迎立代王','A new emperor','与太尉周勃等共议迎立。','Chen and Zhou backed the king of Dai.'],
     [-179,'长安','丞相答问','Duties of a chancellor','文帝问狱讼与钱谷，未详问答年月。','The emperor asked about cases and revenue.',['文帝初年','Early reign of Wen']]],
    [-204,'史','一桌撤下去的饭菜','A feast withdrawn','汉三年 · 荥阳','Xingyang','楚使进门时，汉方已备好丰盛的饭菜。听说来人是项王的使者，接待者故作诧异，说原以为是亚父的人，随即撤掉盛馔，换上粗饭。使者回去只消如实说出亲眼所见，就足以加重项羽的怀疑。再对读范增辞行的记载，便能看到这顿饭在另一座军营里的后果。','A lavish meal was removed when the envoy identified himself as Xiang Yu’s man rather than Fan’s. The envoy needed only to report what he saw to deepen suspicion.'],['生年未详—前178','?–178 BCE']);
  addChapter('chenping',[-179,'政','丞相应该知道多少数字','Which figures must a chancellor know?','文帝初年 · 未详确年','Early reign of Wen','文帝问一年判了多少案子，又问一年出入多少钱粮。周勃答不上来，陈平却分别指出廷尉与治粟内史。皇帝追问，既然都有主管，丞相又管什么？陈平的回答把目光从账册移向百官：让每个人都能尽自己的职责，也是需要有人担负的工作。','Chen referred legal questions to the judicial officer and accounts to the fiscal officer. Pressed to explain his own job, he described making it possible for each officer to perform his duties.']);

  path('垓下之后，谁守天下','After Gaixia','彭越、英布都曾会师垓下，后来先后身死。把项羽与刘邦的两首歌读完，再随周勃走到长安北军的营门前。','Peng Yue and Ying Bu both fought at Gaixia. Read the songs of Xiang Yu and Liu Bang, then follow Zhou Bo to the Northern Army gate.');
  person('pengyue','彭越','Peng Yue','xihan',[-255,-196],'字仲 · 梁王','King of Liang',['梁王彭越','彭仲'],hans(90),'《史记·魏豹彭越列传》',chuAnnals,
    '彭越字仲，昌邑人，早年在钜野泽捕鱼。秦末聚众，楚汉相争时往来梁地，袭扰楚军粮道。汉王许地之后，他率部会师垓下。项羽死后，彭越受封梁王，定都定陶。后来他因谋反案被捕，先获赦为庶人，继而再遭告发被杀。',
    'A fisherman from Changyi, Peng Yue disrupted Chu supplies in Liang and joined the forces at Gaixia. As king of Liang he ruled from Dingtao. Accused of rebellion, he was pardoned, accused again and executed.',
    '固陵未到，垓下也未到吗？','《项羽本纪》记固陵失约，又记汉王许地。《魏豹彭越列传》明记彭越引兵会垓下。垓下暂标今安徽固镇濠城一带，歌声出自楚营。','Peng missed the Guling rendezvous but subsequently came to Gaixia. The regional pin near Guzhen cannot identify the tent where Xiang sang.',hanPrint('彭越',229,142,162,500,718),
    [[-210,'钜野泽','泽中捕鱼','Fishing in the marsh','古泽范围有变，标今巨野附近。','The ancient marsh lay near Juye.',['起兵前','Before mobilization']],
     [-203,'睢阳','袭楚后方','Raiding the rear','汉四年，彭越攻下睢阳、外黄等城。','Peng took Suiyang and other towns.'],
     [-202,'垓下','引兵会师','Joining the armies','彭越率部会师。此站对读项羽营中之歌。','Peng joined the allies. Xiang sang in the opposing camp.'],
     [-202,'定陶','封为梁王','King of Liang','受封后以定陶为都。','Dingtao became his capital.'],
     [-196,'洛阳','再遭告发','A renewed accusation','本传记吕后与彭越俱至洛阳，未标处刑点。','Empress Lü brought Peng back to Luoyang.']],
    [-202,'诗','垓下歌','Song at Gaixia','汉五年 · 彭越会师，项羽作歌','Peng joined the allies, Xiang Yu sang','彭越传写的是各路军队终于到齐，项羽本纪却把人带进一顶帐篷。第一句还有移山的力气，第二句连一匹马都不能使它前行。第三句把上句末尾的三个字重新唱了一遍，仿佛人也被困在原地。到末句，项羽喊了两声虞，天下的得失都收进了对一个人的问话里。','Peng’s biography gathers armies. Xiang’s annals enter a tent. The man who could lift mountains cannot move his horse. Three repeated syllables arrest the song before he calls twice to Yu.',chuAnnals],['生年未详—前196','?–196 BCE']);
  person('yingbu','英布','Ying Bu','xihan',[-255,-195],'黥布 · 九江王、淮南王','King of Jiujiang and later Huainan',['黥布','当阳君','九江王'],hans(91),'《史记·黥布列传》',trad('漢書/卷001'),
    '英布是六县人，受过黥刑，史书也称黥布。他在秦末起兵，随项羽救巨鹿，受封九江王。汉使随何劝他转向刘邦，后来他受封淮南王，参加垓下决战。韩信、彭越相继被杀后，英布起兵反汉，战败逃往江南，在番阳遇害。',
    'Ying Bu, also called Qing Bu after a tattooing sentence, fought for Chu and then Han. King of Huainan, he rebelled after the deaths of Han Xin and Peng Yue and was killed near Poyang.',
    '英布也参加了沛县的宴饮吗？','《高祖本纪》写刘邦击败英布后还过沛，另遣将领追击。番阳见《黥布列传》。沛县标作歌地点，英布的行迹止于番阳。','Liu returned through Pei while other commanders pursued Ying. Pei marks the song only. Ying’s last attested region was Poyang.',hanPrint('英布',300,342,262,998,1440),
    [[-207,'巨鹿','先渡河救赵','Crossing to relieve Zhao','当阳君英布、蒲将军领兵先渡。','Ying and General Pu crossed in advance.'],
     [-206,'六县','九江王都','Capital of Jiujiang','九江国都六，在今安徽六安一带。','The seat was near modern Lu’an.'],
     [-202,'垓下','与汉击楚','Battle at Gaixia','随汉军破楚。','He fought alongside Han.'],
     [-196,'蕲西','与汉军交战','Facing Han','起兵后与汉军交战，标蕲县以西的大致区域。','The battlefield lay west of Qi.',['起兵后','During the revolt']],
     [-195,'番阳','败走江南','Flight south','英布在番阳被杀，今江西鄱阳一带。','Ying was killed near Poyang.',atHan],
     [-195,'沛县','刘邦归乡作歌','Liu Bang’s homecoming','仅标刘邦宴饮地，与追击英布分线读。','Song setting only. No visit by Ying is implied.',atHan]],
    [-202,'史','随何替谁说出了决定','A decision spoken aloud','垓下会师回读 · 归汉在前','Looking back from Gaixia','随何来劝英布归汉，英布私下答应，却还不愿公开。偏在这时楚使也来催兵。随何径直坐到楚使上座，替英布宣布已经归汉。楚使一走，消息就会传回项羽那里。原先尚能拖延的选择，被随何一句话变成了必须立即处理的危局。','Ying agreed privately to change sides. When a Chu envoy came to demand troops, Sui He announced the defection in front of him. Delay was suddenly impossible.'],['生年未详，卒于高祖十二年','Died in Gaozu’s twelfth year']);
  addChapter('yingbu',[-195,'诗','大风歌','Liu Bang returns to Pei','高祖十二年十月 · 刘邦《大风歌》','Song of the Great Wind by Liu Bang','先把两件事分开。追赶英布的是别将，回沛县置酒的是刘邦。父老子弟围坐，刘邦击筑，教孩子们跟着唱。前两句从云天唱到故乡，声势越来越大，最后却问，哪里还有人能替他守住四方？曾经同他在垓下并肩作战的人，如今有的已经被杀，有的正被追赶。','While other officers pursued Ying, Liu taught children in Pei to sing. A triumphant homecoming ends with a question about defenders. Some former allies were already dead, others hunted.',gaoAnnals,'沛县']);
  person('zhoubo','周勃','Zhou Bo','xihan',[-255,-169],'绛侯 · 太尉','Marquis of Jiang',['绛侯','周太尉'],hans(57),'《史记·绛侯周勃世家》',hans(9),
    '周勃是沛人，早年靠编织蚕箔等谋生，也替人吹箫送丧。刘邦起兵，他从军攻城，后来受封绛侯。高后死后，周勃以太尉身份接掌北军，参与迎立文帝。罢相归封地后，他一度被告谋反而入狱，获释后回到绛地。',
    'Zhou Bo made woven screens and played music at funerals before joining Liu Bang. He took charge of the Northern Army during the succession crisis. Later accused of rebellion, he was released and returned to his fief.',
    '谁带兵进入了未央宫？','《吕太后本纪》分写两处。周勃取得北军指挥权，朱虚侯刘章向他请兵后入未央宫。图中长安点概括两地，不标周勃亲入宫门。','Zhou secured the Northern Army. Liu Zhang obtained troops from him and entered Weiyang Palace. The city pin does not put Zhou inside the palace.',qinArt(2,2),
    [[-209,'沛县','随沛公起兵','Joining Liu Bang','沛公初起，周勃即随军。','Zhou joined the initial rising.'],
     [-200,'平城','击胡骑','Cavalry at Pingcheng','本传记周勃在平城下作战。','Zhou fought near Pingcheng.'],
     [-180,'长安','入掌北军','Taking command','高后去世，周勃接掌北军，参与迎立代王。','Zhou secured the Northern Army and backed Liu Heng.'],
     [-177,'绛县','免相就国','Back to Jiang','标封地大致区域，未指认住宅。','Approximate area of his fief.',['文帝时','Under Emperor Wen']]],
    [-180,'史','太尉为什么进不了军门','A commander outside the gate','高后八年 · 长安北军','The succession crisis','周勃已经是太尉，却进不了北军。先有人持节让他入营，接着吕禄交出将印。直到周勃命军士用袒露哪一侧手臂来表示拥护谁，读者才看见普通士卒的选择。与此同时，未央宫门前另有一场争夺。把两处地点分开，才看得清陈平、周勃、刘章各自接手的是哪一步。','Zhou had the title but could not enter. A credential, a surrendered seal and a test of allegiance followed. At Weiyang Palace a different participant, Liu Zhang, led the troops.',hans(9)],['生年未详—前169','?–169 BCE']);


  // VII. Dates on period stops order the chapters only.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,tang:true,
    title:['盛唐气象与帝国山河','High Tang · court and frontiers']});
  const tangArt=(x,y)=>({sheet:7,crop:[512*x,512*y,512,1536,1024]});
  const oldTang=n=>trad('舊唐書/卷'+n);
  Object.assign(places,{
    玉华宫:['Yuhua Palace',108.93,35.15],陕州:['Shanzhou',111.16,34.77],黔州:['Qianzhou',108.17,29.3],
    新丰驿:['Xinfeng region',109.27,34.43],汴州:['Bianzhou',114.35,34.8],桂州:['Guizhou (Guilin)',110.29,25.28],
    华清宫:['Huaqing Palace',109.21,34.36],马嵬驿:['Mawei',108.29,34.32],
    蜀郡:['Shu Commandery',104.07,30.66],常山郡:['Changshan',114.57,38.15],土门:['Tumen pass',114.31,38.07],
    北庭:['Beiting',89.21,44.0],嘉州:['Jiazhou',103.76,29.55],陕郡:['Shan Commandery',111.16,34.77],
    潼关:['Tong Pass',110.3,34.61],石堡城:['Shibao region',101.15,36.53],灵宝西原:['West of Lingbao',110.8,34.57]
  });
  path('贞观的三位辅臣','Three advisers of Taizong','一纸调令、一场宫变、一次远征，三次考验秦王府旧人的判断。从宫门走到尚书省，再看皇帝离京后，谁能替他作主。','Follow three decisions in Chang’an, from the succession struggle to governing in the emperor’s absence.');
  person('fangxuanling','房玄龄','Fang Xuanling','tang',[579,648],'齐州临淄人 · 梁国公','Duke of Liang',['房乔','梁国公'],oldTang(66),'《旧唐书·房玄龄传》',oldTang(3),
    '房玄龄在渭北投奔李世民。秦王府每到一处，他留心访求人才，又替秦王起草文书。贞观年间任尚书左仆射，与杜如晦共掌朝政。太宗亲征辽东时，留他坐镇京师。晚年病重，仍上表劝太宗罢兵。',
    'Fang recruited talent and drafted documents for Li Shimin. He later shared the direction of government with Du Ruhui and held the capital during the eastern campaign. His last memorial urged peace.',
    '房玄龄卒于哪一年？','《旧唐书》本传写贞观二十三年，本纪将玉华宫之行和房玄龄之死同记于二十二年。这里取本纪的648年。','The biography gives Zhenguan 23. We follow the annals, which place the palace visit and his death in year 22 (648).',print('房玄龄.jpg',23,93,438,515,721),
    [[626,'长安','重入秦王府','Back in the household','被逐后秘密返回，参与谋划。','Fang returned secretly to advise the prince.'],
     [629,'长安','任左仆射','Left director','与杜如晦共掌朝政。','He shared authority with Du.'],
     [645,'长安','京城留守','Holding the capital','太宗亲征，军需与政务交房玄龄处理。','He oversaw supplies and civil affairs.'],
     [648,'玉华宫','病中进谏','A final memorial','奉召赴宫，病中谏止再征高丽。','Summoned to the palace, he urged an end to campaigns against Goguryeo.']],
    [645,'政','皇帝远征，谁从长安调拨军粮','Who supplied the army?','贞观十九年 · 留守','Zhenguan 19','太宗在手诏中把房玄龄比作萧何。接下来，传记列出两件实事，前线用的兵器和士卒吃的军粮，都交给他调拨。从长安望向辽东，隔着漫长的运输线。房玄龄一边为远征供给物资，一边屡次上言提醒太宗，切勿轻敌。','Fang arranged the dispatch of weapons and provisions over a long supply line, while repeatedly warning the emperor against underestimating the enemy.']);
  person('duruhui','杜如晦','Du Ruhui','tang',[585,630],'字克明 · 京兆杜陵人','Keming of Duling',['杜克明','莱国公'],oldTang(66),'《旧唐书·杜如晦传》','新唐書/卷096',
    '杜如晦早年做过滏阳尉，入秦王府后曾面临外调。房玄龄力劝李世民把他留下，此后杜如晦随军参与谋议，名列文学馆学士。贞观三年任尚书右仆射，仍掌选官事务，次年病逝。',
    'A former county officer, Du stayed in the prince’s service at Fang’s urging. He advised on campaigns and continued overseeing appointments as right director until illness ended his career.',
    '陕州这一步走成了吗？','本传先记任命，接着写秦王奏请留用。地图标出调令的目的地，不把它画成一次到任。','The appointment was followed by a successful request to retain him. The pin marks the proposed post.',print('杜如晦.jpg',84,215,665,780,1116),
    [[619,'陕州','一纸外调令','Proposed transfer','拟调陕州总管府长史，获留秦府。','The prince retained him.',['秦王府时期','Princely service']],
     [626,'长安','参与密谋','Secret deliberations','与房玄龄同被逐，又秘密返回。','He and Fang returned after dismissal.'],
     [629,'长安','右仆射知选事','Appointments','任右仆射，继续参与选官。','His new office retained personnel duties.'],
     [630,'长安','病卒','Death','太宗曾亲临问疾。','Taizong visited him during his illness.']],
    [629,'政','房杜共事，选官归谁','Who chose the officials?','贞观三年 · 尚书省','Zhenguan 3','杜如晦升任右仆射，传记特意说明他还管选官。接下来写房、杜共同厘定官署规制和用人办法。把这两句连起来读，便能看到一项制度落地的两面。朝廷要先定各司的职掌，还得挑出可以承担这些事的人。','Du retained appointments after promotion. Together the ministers shaped offices and chose the officials who would make those offices work.']);
  person('zhangsunwuji','长孙无忌','Zhangsun Wuji','tang',[594,659],'字辅机 · 文德皇后兄','Fuji, brother of Empress Wende',['赵国公','长孙辅机'],oldTang(65),'《旧唐书·长孙无忌传》',trad('新唐書/卷105'),
    '长孙无忌少年时就与李世民交好，唐军渡河后入幕，随秦王征讨。武德九年参与玄武门之变。太宗临终，召他与褚遂良受遗命。高宗朝，他反对改立武昭仪为后，后来遭许敬宗等构陷，流放黔州，被逼自缢。',
    'An early friend and adviser of Li Shimin, Zhangsun took part in the Xuanwu Gate coup and received Taizong’s last instructions. He opposed the change of empress and died under duress in exile.',
    '扬州为何没有画进路线？','本传有遥领扬州都督的记载。官衔所指的辖区和本人所在之处要分开读。黔州约当今重庆彭水一带。','He held the Yangzhou title in absentia. His exile was in Qianzhou, near modern Pengshui.',print('Zhangsun_Wuji.jpg',54,99,165,266,400),
    [[626,'长安','玄武门之变','Xuanwu Gate','参与谋划，随秦王入玄武门。','He entered the gate with the prince.'],
     [651,'长安','监修国史','Official history','永徽二年，监修国史。','Supervision of official history.'],
     [659,'黔州','流放与追讯','Exile','使者追至流所，逼令自缢。','An envoy forced him to take his own life.']],
    [626,'史','宫门内外，谁在何处','Inside and outside the gate','武德九年 · 玄武门','Wude 9','《资治通鉴》先写长孙无忌怎样设法召回房玄龄和杜如晦，再写长孙无忌等人随秦王入玄武门。把前后两段分开，能看出参与事前谋议和亲自到宫门埋伏是两件事。事后论功时，三人都被列在前面。','The chronicle distinguishes those recalled to advise the prince from those who entered the gate. All three advisers ranked high when rewards were allotted.',trad('資治通鑑/卷191')],['生年未详—659','?–659']);


  path('开元三相','Three ministers of Kaiyuan','从广州店铺的屋顶到汴州田里的蝗虫，再到东都筹划的稻田，沿着地方官收到的三道难题，读开元政事。末尾留一轮明月，读张九龄的另一面。','Read the reign through roof tiles, locust control and rice fields, then turn to Zhang Jiuling’s moonlit verse.');
  person('yaochong','姚崇','Yao Chong','tang',[651,721],'本名元崇 · 陕州硖石人','Originally Yuanchong',['姚元之','姚元崇'],oldTang(96),'《旧唐书·姚崇传》',oldTang(8),
    '姚崇历仕武后、睿宗和玄宗等朝，曾用名元之。玄宗在新丰讲武时再度起用他。开元初年蝗灾连年，地方官对捕杀蝗虫有顾虑，他派御史分道督办，留下了从朝廷争论到州县执行的一段详细记录。去相时推荐宋璟自代。',
    'Yao served several sovereigns. Recalled at Xinfeng, he pushed for coordinated locust control despite local resistance and recommended Song Jing to succeed him.',
    '两次捕蝗是否同一年？','本纪在开元三年、四年都记蝗灾。三年记派御史的奏请，传中把与汴州刺史的争论系于四年。','The annals record outbreaks in both 715 and 716. The biography places the Bianzhou dispute in the latter year.',historical('《三才图会》姚元之像.png',129,198,246,500,738),
    [[713,'新丰驿','讲武时再拜相','Recalled at Xinfeng','玄宗讲武，召姚元之任兵部尚书、同中书门下三品。','Xuanzong recalled Yao to high office.'],
     [715,'长安','请遣御史','Inspectors requested','奏请派御史督促地方捕蝗，标朝廷决策。','Court decision to supervise control efforts.',true],
     [716,'汴州','刺史拒命','Local resistance','倪若水起初不肯执行。标政策实施地。','Ni Ruoshui initially resisted. Site of implementation.',true]],
    [716,'政','一封公文怎样改变汴州的田野','A dispute over locusts','开元四年 · 地方执行','Kaiyuan 4','汴州刺史倪若水认为天灾应靠修德化解，还举出捕蝗失败的先例。姚崇回文反问，眼看庄稼被吃光，饥荒来了怎么办？他主张趁夜点火，在火旁掘坑焚埋。传中写下了刺史从拒绝到动手的转折，也让人看见政令到达地方后还要经过一场辩论。','Ni cited past failures and urged moral reform. Yao asked how the governor would face famine and proposed fires and pits at night. The exchange shows how a central order was contested locally.'],['650或651—721','650 or 651–721']);
  person('songjing','宋璟','Song Jing','tang',[663,737],'邢州南和人 · 广平郡公','From Nanhe in Xingzhou',['宋广平'],oldTang(96),'《旧唐书·宋璟传》',oldTang(8),
    '宋璟早年任御史，敢于追究权贵。外任广州都督时，他教人烧瓦，改建容易失火的店铺。开元四年末接替姚崇，与苏颋共掌朝政。后来玄宗东巡，他留守京城。晚年退居洛阳，皇帝到东都时仍派人送药慰问。',
    'Song investigated powerful figures as censor and promoted tile roofing in Guangzhou. He and Su Ting headed the government after Yao. Song later guarded the capital and retired to Luoyang.',
    '能给烧瓦这件事定年吗？','本传按任职先后叙述，未给这项措施标明年月。这里以广州都督任内为限，也不把改造店铺扩大到全城民宅。','The biography dates the measure only by his posting and specifically mentions shops.',tangArt(0,0),
    [[712,'广州','教民烧瓦','Making tiles','改造店铺，防止火势蔓延。','Tile roofs helped limit the spread of fire.',['任广州都督时','Guangzhou posting']],
     [716,'长安','接掌政事','Appointment','任吏部尚书兼黄门监。','Appointed to the personnel ministry and chancellery.'],
     [724,'长安','东巡留守','Staying behind','玄宗东巡，宋璟留守京城。','He held the capital during the eastern tour.'],
     [734,'洛阳','道旁迎驾','A roadside greeting','退休后在东都迎见玄宗。','He greeted the emperor after retirement.']],
    [712,'政','从一间店铺的屋顶读广州','Roofs above the shops','火灾与街市','Fire in the market','广州人用竹茅盖屋，店铺挨着店铺，起火后最怕延烧。宋璟的办法有两步，先教人烧瓦，再改建店铺。传记赞他使火势不再蔓延。这个说法记下了地方对他的评价，至于当时改了几条街、花费多少，传中没有交代。','Bamboo and thatch let fires spread. Song taught tile making and had shops rebuilt. The biography praises the result but gives no budget or count of streets.']);
  person('zhangjiuling','张九龄','Zhang Jiuling','tang',[678,740],'字子寿 · 韶州曲江人','Zishou of Qujiang',['张子寿','张曲江'],oldTang(99),'《旧唐书·张九龄传》',oldTang(8),
    '张九龄从岭南入仕，曾因母亲年老，希望在南方任职，后来出任桂州都督。开元二十一年入相，次年任中书令，奉命在河南诸州兴办水屯。罢知政事后，又因举荐周子谅受牵连，贬荆州长史。诗文传有《曲江集》。',
    'Zhang sought a southern post to be closer to his mother. He became chief minister, oversaw irrigated farming and was later demoted to Jingzhou for recommending Zhou Ziliang.',
    '诗中的海是哪片海？','《望月怀远》没有地名和纪年。荆州是贬官经历的落点，附诗供合读，不能据此断定写于江陵或贬后。','The poem specifies no location or year. Its association with the Jingzhou post is editorial.',print('Zhang_Jiuling.jpg',140,55,520,823,1665),
    [[720,'桂州','南方任职','A southern post','转任桂州都督，兼岭南道按察使。','He also inspected Lingnan.',['入相前','Before the chancellorship']],
     [734,'洛阳','奉命开稻田','Rice cultivation','玄宗在东都，命张九龄充河南开稻田使。','The emperor commissioned rice farming in Henan.',true],
     [736,'长安','罢知政事','Loss of authority','转尚书右丞相，罢知政事。','A new title accompanied a loss of authority.'],
     [737,'江陵','贬荆州长史','Demotion','因曾荐周子谅而贬官。','Demoted for having recommended Zhou Ziliang.'],
     [738,'江陵','客中读诗','Reading in exile','借荆州经历读诗，作年作地未详。','A reading alongside his exile, not a composition site.',['作年未详','Poem undated']]],
    [734,'政','洛阳发令，稻田开在哪里','Where were the fields?','开元二十二年 · 水屯','Kaiyuan 22','本纪先写玄宗在东都任命张九龄为河南开稻田使，八月又列出许、豫、陈、亳等州，命他设置水屯。顺着这些州名向南看，才知道这项差遣跨过多少河流。洛阳是任命的背景，田地分散在今天河南、安徽一带。','The commission came from the eastern capital. The annals name Xu, Yu, Chen and Bo among the prefectures for irrigated farming across modern Henan and Anhui.',oldTang(8)]);
  addChapter('zhangjiuling',[738,'诗','望月怀远','Watching the Moon, Thinking of Someone Far Away','荆州经历合读 · 作地未详','A thematic pairing','诗的开头把海面与天涯同时收入眼中。随后，视线一点点收回来，落在烛火、衣襟，最后停在两手之间。月光照满一室，却没有一捧可以寄给远人。诗人只好回去睡下，把白日里做不到的相会托付给梦。','The gaze narrows from the sea to a candle, a robe and two hands. Moonlight fills a room yet cannot be gathered as a gift. Only sleep offers a meeting.',trad('望月懷遠')]);


  path('从长安到常山','From Chang’an to Changshan','同是选官，李林甫主持的征才无人入选，杨国忠却要求当日定去留。战事一起，常山郡又有一位由安禄山提拔的官员，起兵反抗旧日上司。','Two experiments in selecting officials lead to a governor who defied his former patron when war broke out.');
  person('lilinfu','李林甫','Li Linfu','tang',[683,752],'唐宗室 · 晋国公','Tang imperial clan',['李哥奴','晋国公'],oldTang(106),'《旧唐书·李林甫传》',oldTang(8),
    '李林甫出身唐宗室，历任御史中丞、黄门侍郎等职。开元二十二年与张九龄同在政事堂，后来接任中书令。天宝年间久居相位，屡次参与排挤政敌。一次面向天下的征才，经过层层筛选，最后竟无一人入选。',
    'A member of the imperial clan, Li served alongside Zhang Jiuling and later succeeded him as head of the Secretariat. His long tenure saw repeated moves against rivals and a recruitment drive that selected no one.',
    '哪一年入相？','《旧唐书》本传把这次拜相系于开元二十三年，玄宗本纪记在二十二年。这里依本纪，取734年。','The annals place the appointment in 734, one year earlier than the biography.',tangArt(1,0),
    [[734,'洛阳','入相','Entering government','玄宗驻东都，李林甫同中书门下三品。','Appointment during the court’s stay at Luoyang.',true],
     [736,'长安','任中书令','Heading the Secretariat','张九龄罢知政事，李林甫任中书令。','Li took over the Secretariat.'],
     [747,'长安','征才无人及第','An empty list','限于此次特别征选。','A special recruitment only.',true],
     [752,'华清宫','病卒于行在','Death at the travelling court','标玄宗驻跸区域。','Approximate location of the court.',true]],
    [747,'政','一场没有录取者的考试','No successful candidates','天宝六载 · 特诏求才','Tianbao 6','玄宗下诏，身有一技之长的人都可应征。李林甫担心有人借机议论政事，请地方先选，再由尚书省复试。到京者要考诗、赋、论。结果无人及第，他反而上表祝贺，说民间再没有被遗漏的人才。读到这里要留意范围，这次特诏不能代表当年全部科举。','The call invited people with a single skill. Local selection and literary tests followed. Li celebrated the empty list as proof that no talent remained undiscovered. This was one special call.',trad('資治通鑑/卷215')],['生年未详—752','?–752']);
  person('yangguozhong','杨国忠','Yang Guozhong','tang',[700,756],'本名钊 · 蒲州永乐人','Originally Yang Zhao',['杨钊'],oldTang(106),'《旧唐书·杨国忠传》',oldTang(9),
    '杨国忠早年在蜀地谋生，受剑南节度使章仇兼琼引荐，进京后经手财赋、转运等事。李林甫死后，他继任右相，兼掌选官。安禄山起兵时以讨伐他为名。潼关失守，杨国忠随玄宗西行，在马嵬驿被军士杀死。',
    'Yang rose through a Sichuan patron and financial offices to succeed Li Linfu. An Lushan invoked his name to justify rebellion. Soldiers killed Yang on the flight west.',
    '兼领剑南就已经离京了吗？','本纪记天宝十载兼领剑南节度使，传中另记后来赴镇的争论。蜀郡点标辖区，不以兼领之日为抵达之日。','The appointment and the later debate over travel were separate. The Shu pin marks jurisdiction.',tangArt(2,0),
    [[751,'蜀郡','兼领剑南','Jiannan command','标剑南治所，不据此推断到达日期。','Seat of command, not an arrival date.',true],
     [752,'华清宫','继任右相','Right minister','李林甫死后，杨国忠拜相。标行在。','Appointment at the travelling court.',true],
     [753,'长安','尚书省唱名','Names read aloud','在都堂向左相和各司长官唱名。','Names were proclaimed before senior officials.'],
     [756,'马嵬驿','西行遇害','Death at Mawei','随驾出京，死于军变。','Killed by mutinous troops.']],
    [753,'政','选官的名单何时公布','When to announce appointments','天宝十二载 · 都堂','Tianbao 12','上年十二月，杨国忠奏请两京候选官员在铨选当天就定去留。新年正月，本纪又记他在尚书省拟定授官名单，接着在都堂当着左相和各司长官唱名。前一条说的是等待多久，后一条让人看见，宣布结果时有哪些人在场。','In the preceding month Yang proposed same-day decisions. In the new year the annals describe names being called before the left minister and department heads.',oldTang(9)],['生年未详—756','?–756']);
  person('yangaoqing','颜杲卿','Yan Gaoqing','tang',[692,756],'常山太守 · 颜真卿从兄','Governor of Changshan',['颜常山'],oldTang('187下'),'《旧唐书·忠义传下》',oldTang(9),
    '颜杲卿曾在安禄山部下任职，受其荐引，代理常山太守。安禄山攻陷东都后，平原太守颜真卿派人来联络。颜杲卿与袁履谦等谋开土门，河北多地响应。常山兵少援绝，城破后他被押往洛阳，当面斥责安禄山，遇害。',
    'Appointed with An Lushan’s support, Yan joined his cousin’s resistance. He sought to open Tumen, was captured at Changshan and died after confronting An in Luoyang.',
    '两位颜太守是否同城守御？','颜杲卿守常山，颜真卿守平原。使者在两地之间传信，传中没有说两人在城头会面。','The cousins communicated by messenger between two commanderies.',print('唐名臣像-12-顔杲卿.jpg',110,507,1115,1300,1791),
    [[755,'常山郡','平原来使','A messenger','颜真卿遣使联络。','Yan Zhenqing sent word.',['天宝十四载十二月','Tianbao 14, month 12']],
     [755,'土门','谋开关道','Opening a pass','标计策所指的关口，不认定本人到场。','Target of the plan, not a personal visit.',['天宝十四载十二月','Tianbao 14, month 12']],
     [756,'常山郡','城陷被俘','Fall of Changshan','守备耗尽，与袁履谦同被俘。','Both officials were captured.'],
     [756,'洛阳','被押至东都','Taken to Luoyang','当面斥责安禄山，遇害。','He denounced An Lushan and was killed.']],
    [756,'史','常山为什么要打开土门','Why open Tumen?','天宝十五载正月 · 回望举兵','Tianbao 15, month 1','从常山向西，越过太行山，才是唐军可能来援的方向。颜杲卿一方设法调开守关将领，又派人向太原求援。平原在东，两郡举兵，威胁到叛军的归路。关口打开了，援军却没有及时赶到。再读常山城破，便知道争的是哪几天。','Tumen offered a route west to potential relief. With Pingyuan to the east, the two commands threatened the rebels’ rear, but relief came too late.',null,'常山郡']);


  path('从天山到潼关','From the Tianshan to Tong Pass','先随岑参两度出塞，再跟着封常清东返。潼关前后两任主将，一人因退守获罪，一人奉命出关兵败。回头再听边地传唱的《哥舒歌》，歌声已有另一层意味。','Follow Cen Shen west and Feng Changqing east. One general was punished for retreating to Tong Pass, another lost after being ordered out.');
  person('censhen','岑参','Cen Shen','tang',[715,770],'边塞诗人 · 曾任嘉州刺史','Poet and prefect of Jiazhou',['岑嘉州','岑參'],trad('全唐詩/卷198'),'《全唐诗》卷一九八·岑参小传','https://www.chinawriter.com.cn/n1/2023/0804/c442005-40050033.html',
    '岑参天宝三载登进士第。两度出塞，先在高仙芝幕府任掌书记，后在封常清幕府任判官。安西与北庭分处天山南北，他的诗里既有军中宴饮，也有行旅中的偶遇。回朝后任右补阙，后来出任嘉州刺史，晚年留在蜀中。',
    'Cen passed the examinations in 744. He served Gao Xianzhi and Feng Changqing on opposite sides of the Tianshan, then held court office and governed Jiazhou. He spent his final years in Shu.',
    '两首诗都能落到一座城吗？','龟兹和北庭分别标两次出塞的军府背景。途中相遇的地点未详，白雪送别诗中的轮台也不能与北庭治所等同。','Kucha and Beiting mark military headquarters. The encounter is unlocated and Luntai is distinct from the Beiting seat.',tangArt(0,1),
    [[744,'长安','进士及第','Passing the examinations','《全唐诗》小传记天宝三载登第。','The anthology dates his degree to 744.'],
     [749,'龟兹','安西幕府','Anxi headquarters','第一次出塞，入高仙芝幕府。龟兹标军府治所。','First journey west to Gao Xianzhi’s staff at Kucha.'],
     [752,'长安','同登慈恩寺塔','Climbing the pagoda','与杜甫、高适等登塔赋诗，依通行系年。','With Du Fu and Gao Shi, following the conventional dating.'],
     [754,'北庭','封常清幕府','Feng’s staff','第二次出塞，入封常清幕府任判官。','Second journey west to serve on Feng Changqing’s staff.'],
     [767,'嘉州','出任刺史','Prefect of Jiazhou','嘉州治所在今四川乐山。','Jiazhou was centred on modern Leshan.',['代宗时','Under Daizong']]],
    [749,'诗','逢入京使','Meeting a Messenger Bound for the Capital','安西幕府背景 · 相逢处未详','Anxi background','题目里的使者向京城去，诗人偏偏回头向东望。两个人赶路的方向相反，留给他们说话的时间也短。前面湿透两袖，后面托人带回家的却只有报平安的口信。想让家人知道和舍不得让家人知道的，都藏在这四句里。','The messenger rides toward home while the speaker looks back. His sleeves are wet with tears, yet the only message he sends is reassurance. The brevity of their meeting shapes the poem.', '逢入京使',null,['初次出塞合读','First posting']],['约715—770，生卒年有异说','c. 715–770, dates disputed']);
  addChapter('censhen',[754,'诗','白雪歌送武判官归京','White Snow · Farewell to Judge Wu','北庭幕府背景 · 诗中写轮台','Beiting posting, Luntai in the poem','先看风吹草折，再看帐中的帘幕、弓箭和铠甲，雪一步步逼近人的身体。中军的乐声响过，镜头又移出辕门。风急，冻硬的红旗却不动。到了结尾，山路转弯，行人也消失了，只有送行者还站在原地，目光沿着马蹄印往前走。','Snow moves from grass to curtains and armour. Music gives way to a flag frozen stiff in the wind. When the rider vanishes around a bend, hoofprints carry the gaze onward.',trad('白雪歌送武判官歸京'),null,['再度出塞合读','Second posting']]);
  person('fengchangqing','封常清','Feng Changqing','tang',[700,756],'蒲州猗氏人 · 安西将领','Commander in Anxi',['封大夫'],oldTang(104),'《旧唐书·封常清传》',oldTang(9),
    '封常清幼年随外祖父在安西读书，自荐做高仙芝的随从，靠起草军报显露才干，后来主持安西军务，又兼管北庭。安禄山起兵，他临时在东都招募兵士，兵败西退，劝高仙芝退守潼关。两人随后同被处死。',
    'Feng studied in Anxi and won recognition drafting dispatches for Gao Xianzhi. Later in command himself, he raised troops at Luoyang and urged retreat to Tong Pass. Both commanders were executed.',
    '从洛阳直接退到潼关吗？','本传在两地之间写了陕郡。封常清先在那里见到高仙芝，说明战况。图上保留这次会合。','Feng first met Gao in Shan Commandery and reported what had happened. The map retains that intermediate stop.',tangArt(1,1),
    [[752,'龟兹','主持安西军务','Anxi command','王正见死后，封常清知节度事。','He assumed duties after Wang Zhengjian died.'],
     [754,'北庭','权北庭都护','Beiting command','暂掌北庭都护事务。','Acting protector-general at Beiting.'],
     [755,'洛阳','东都募兵','Raising troops','安禄山起兵后，在东都仓促募兵。','He raised a force in the eastern capital.'],
     [756,'陕郡','与高仙芝会合','Meeting Gao','战败西退，向高仙芝说明敌情。','He reported the defeat to Gao.',['天宝十四载十二月','Tianbao 14, month 12']],
     [756,'潼关','退守后被斩','Execution','与高仙芝同被处死。','Both commanders were executed.',['天宝十四载十二月','Tianbao 14, month 12']]],
    [755,'史','东都新募的兵能守多久','An army raised in haste','天宝十四载 · 东都','Tianbao 14','封常清在西域有多年领兵经验，来到洛阳却要从街市上重新招人。沿着传中记下的战地向西读，他在城门附近还试图伐树阻路。退到陕郡，他向高仙芝说明正面迎战的困难。潼关因此成了两人想保住的下一道防线。','Feng’s experience in the west could not supply trained troops in Luoyang. He tried blocking the approach with trees, then urged Gao to preserve the next line at Tong Pass.'],['生年未详—756','?–756']);
  person('geshuhan','哥舒翰','Geshu Han','tang',[699,757],'河陇将领 · 西平郡王','Commander in the northwest',['哥舒','西平郡王'],oldTang(104),'《旧唐书·哥舒翰传》',trad('新唐書/卷135'),
    '哥舒翰家世与安西军镇相连，壮年从军，在青海一带与吐蕃交战，攻取石堡城。安史之乱爆发时，他已因病休养，朝廷再次起用他镇守潼关。奉诏东出后，唐军在灵宝西原大败，他被部下劫持，送往洛阳。',
    'Geshu made his reputation fighting near Qinghai. Recalled from illness to hold Tong Pass, he was ordered east, defeated near Lingbao and handed over to the rebels.',
    '《哥舒歌》是谁写的？','《全唐诗》卷七八四将它收在西鄙人名下，作者姓名未详。诗中称颂哥舒翰，不能据此归入他的作品。卒年依《新唐书》系于唐军收复洛阳之后，《旧唐书》对遇害经过另有记载。','The anthology attributes the song to an unnamed westerner. Geshu is its subject. His death follows the New Tang History. The older account differs.',tangArt(2,1),
    [[749,'石堡城','取石堡城','Taking Shibao','标今青海日月山附近战区。','Approximate battle area near the Riyue Mountains.',true],
     [750,'石堡城','边地歌声','A frontier song','借河陇战事合读，歌中写临洮。','A regional pairing. The song names Lintao.',['歌谣作年未详','Song undated']],
     [756,'潼关','据险守关','Holding the pass','主张坚守，朝廷催促出兵。','Geshu urged holding while the court demanded action.'],
     [756,'灵宝西原','出关兵败','Defeat near Lingbao','南有险地，北临黄河，官军中伏。','Caught between steep terrain and the Yellow River.'],
     [756,'洛阳','被押至洛阳','Taken to Luoyang','被部下劫持，送交安禄山。','His men handed him over to An Lushan.']],
    [750,'诗','哥舒歌','Song of Geshu','西鄙人 · 河陇边事合读','Anonymous frontier voice','北斗在上，佩刀的人在下。短短十个字把整片夜空和一个守边人的身影放到了一起。后两句换到对面去看，用牧马者不敢越过的一条界线，写出边地百姓想象中的平安。歌里没有交战的过程，也没有为某一次战役纪年。','Stars above, a watchman below. In the second couplet the gaze crosses the frontier. The imagined limit of the horsemen’s advance measures security without naming a battle.',trad('全唐詩/卷784')],['生年未详—757','?–757']);
  addChapter('geshuhan',[756,'史','出潼关后，黄河在哪一边','Which side was the river on?','天宝十五载六月 · 灵宝','Tianbao 15, month 6','从潼关向东走，黄河在左，险峻的山地在右。前面传来的消息说敌人没有防备，哥舒翰却怀疑这是诱兵。朝廷接连催促，他终于出关。到灵宝西原，唐军被压在山河之间，前队遇伏，后队难以展开。回望潼关，才明白他为什么一再请求等待。','Marching east meant the river on the left and steep slopes on the right. Geshu suspected a trap but was ordered forward. The terrain left little room to recover when the attack came.',null,'灵宝西原']);



  // VIII. Period stops give a reading context, never a conjectural composition date.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,lateTang:true,
    title:['中晚唐风云与千年诗心','The later Tang · rebellion and remembrance']});
  const lateArt=(x,y)=>({sheet:8,crop:[512*x,512*y,512,1536,1024]});
  const newTang=n=>wiki('新唐書/卷'+n);
  Object.assign(places,{
    彭原郡:['Pengyuan',107.63,35.73],衡山:['Mount Heng',112.72,27.25],卢氏:['Lushi',111.05,34.05],
    真源:['Zhenyuan',115.48,33.86],雍丘:['Yongqiu',114.78,34.55],宁陵:['Ningling',115.31,34.45],
    睢阳:['Suiyang',115.61,34.38],高要:['Gaoyao',112.47,23.05],偃师:['Yanshi',112.78,34.73],
    奉天:['Fengtian',108.24,34.53],梁州:['Liangzhou (Hanzhong)',107.03,33.07],忠州:['Zhongzhou',108.04,30.3],
    蒲津:['Pujin',110.33,34.84],东渭桥:['East Wei Bridge',109.05,34.43],滁州:['Chuzhou',118.31,32.3],
    江州:['Jiangzhou',116,29.71],苏州:['Suzhou',120.62,31.31],郾城:['Yancheng',114,33.58],
    蔡州:['Caizhou',114.26,33],吴房:['Wufang',114.01,33.14],徐州:['Xuzhou',117.19,34.26],
    通州:['Tongzhou (Dazhou)',107.5,31.21],峡口:['Gorge mouth',111.28,30.73],鄂州:['Ezhou (Wuchang)',114.31,30.55],
    扬州:['Yangzhou',119.42,32.39],秦淮:['Qinhuai',118.79,32.02],湖州:['Huzhou',120.1,30.87],
    梓州:['Zizhou',105.09,31.09],金陵:['Jinling',118.8,32.06],成都:['Chengdu',104.07,30.66]
  });
  path('孤城与行在','A court on the move','肃宗在西北听取李泌的谋划，河南的守军却在一天天减少口粮。沿汴水看雍丘、宁陵与睢阳，读同一场战争中截然不同的两种时间。','As Suzong planned in the northwest, the defenders along the Bian measured their remaining time in rations.');
  person('limitang','李泌','Li Mi','tang',[722,789],'字长源 · 邺县侯','Changyuan, adviser to Suzong',['李长源','李邺侯'],oldTang(130),'《旧唐书·李泌传》',oldTang(10),
    '李泌少年以才学知名。安史之乱中，他从嵩山、颍水一带赶到肃宗行在，以山人身份参与谋议。此后归隐衡山，又数度出山。德宗时任陕虢观察使，继而入相，他的经历把战时的临时朝廷与战后的地方治理连在了一起。',
    'Li joined Suzong as an adviser without regular rank. He retired to Mount Heng, returned to provincial office and ultimately served as chief minister under Dezong.',
    '肃宗即位和李泌谒见在同一地吗？','肃宗在灵武即位。《旧唐书》本传把这次谒见写在彭原，地图依该传标在今甘肃庆阳一带。','Suzong took the throne at Lingwu. This meeting follows the biography’s location at Pengyuan.',print('Li_Bi,_WuShuangPu_(1694,_1996).jpg',168,230,320,960,1280),
    [[756,'彭原郡','谒见肃宗','Meeting Suzong','依本传定位，标彭原郡治一带。','Following the account in his biography.'],
     [758,'衡山','辞归衡岳','Retreat','请游衡山，得到准许。','Granted leave for Mount Heng.',['两京收复后','After the recovery']],
     [785,'陕州','治理陕虢','Regional office','任陕州长史，兼领陕虢防御观察。','He administered Shan and Guo.'],
     [786,'卢氏','请禁采宝石','Mining proposal','标奏议所指矿区所在县。','County affected by the proposal.',true]],
    [756,'史','山人怎样参与军机','A reluctant counsellor','至德元载 · 行在','Suzong’s travelling court','皇帝离开京城，驻跸处就成了行在。李泌赶到彭原，谈历代成败，肃宗把他请进卧内，遇事就问。李泌却坚持自称山人，起初推辞官秩，后来获授银青光禄大夫，掌管机要。要看见这个临时朝廷怎样运转，除了翻官员名册，还得看谁能够随时见到皇帝。','At the travelling court Li initially declined rank but later accepted office. A roster alone would miss his influence.']);
  addChapter('limitang',[786,'政','卢氏山里的宝石归谁','Who could mine the stones?','贞元二年 · 奏请与批复','Proposal and decision','虢州卢氏的矿山出了被称为瑟瑟的宝石。李泌上奏，请留作贡品，禁止百姓开采。德宗的答复恰好相反，他让百姓自行采求。若只读奏章便把禁采写进年表，就会把朝廷最后的决定整个颠倒过来。','Li asked to reserve the gems for tribute. Dezong allowed people to collect them. A proposal and the ruling it prompted point in opposite directions.']);
  person('zhangxun','张巡','Zhang Xun','tang',[709,757],'真源令 · 睢阳守将','Magistrate and commander',['张中丞'],newTang(192),'《新唐书·忠义中》',oldTang(10),
    '张巡在真源任县令时遇上安禄山起兵。他拒绝替降将迎接叛军，辗转守雍丘，后退保宁陵，与睢阳太守许远会合。睢阳被围后，张巡主持军事，多次设法突围求援。至德二载城破，他与南霁云等遇害。',
    'Zhang resisted orders to receive the rebels and defended Yongqiu. He withdrew to Ningling and joined Xu Yuan at Suiyang, where he directed the defence until the city fell.',
    '守城的代价能否用一个数字说明？','《新唐书》记围城断粮后发生食人惨剧，妇女、老人和弱者受害。传中数字难以独立复核，故不作为确切统计。','The biography records cannibalism and the deaths of vulnerable civilians. Its toll cannot be independently verified.',print('張巡_三才圖會.jpg',104,174,306,500,753),
    [[755,'真源','拒迎叛军','Refusing orders','任真源令，拒绝奉命迎敌军入境。','He refused to welcome rebel forces.',['安史之乱初','Early rebellion']],
     [756,'雍丘','据城抗敌','Defending Yongqiu','与贾贲合兵，后独当守城之任。','He joined Jia Ben and took command after Jia died.'],
     [756,'宁陵','移兵宁陵','Withdrawal','粮道受威胁，移兵东守。','Threats to supply forced a move east.'],
     [757,'睢阳','孤城陷落','Fall of Suiyang','与许远合守，城破遇害。','He died after the city fell.']],
    [757,'史','沿汴水退守的三座城','Three cities along the Bian','至德二载 · 睢阳','Suiyang under siege','从雍丘向东，经宁陵到睢阳，地图上的每一次移动都牵涉粮路。等到睢阳粮尽，守军只能等待外援。史书在记述张巡死守之后，也留下当时人的质问，为什么不早些带人突围？把这场争论和城中平民的遭遇一起读，才看得到守城的全部代价。','Each move east depended on supplies. The history preserves both the defence and a difficult question raised afterwards. Could an earlier evacuation have saved civilians?']);
  person('xuyuan','许远','Xu Yuan','tang',[709,757],'睢阳太守','Governor of Suiyang',['许太守'],newTang(192),'《新唐书·忠义中》',oldTang(10),
    '许远早年客居河西，后入剑南幕府，曾被贬为高要尉。安史之乱中出任睢阳太守。张巡率部来会，许远主动把军事指挥交给张巡，自己专管军粮与装备。城破后许远被俘押走，关于他的最后一程，史书留下了不同详略的记载。',
    'Xu served in Jiannan and was demoted to Gaoyao. At Suiyang he yielded military command to Zhang Xun and managed rations and equipment. He was captured at the fall.',
    '为何还标出偃师？','《旧唐书·肃宗纪》把许远列在睢阳陷落条下。《新唐书》详写他被押往洛阳，行至偃师遇害，此处从后者。','The annals group the deaths under the fall. The detailed account places Xu’s death en route at Yanshi.',print('NAJDA-290-0047_古聖賢像伝略7_(許遠).jpg',468,815,517,1575,2186),
    [[750,'高要','贬为县尉','County officer','在剑南任职后被贬。','Demoted after service in Jiannan.',['早年','Early career']],
     [757,'睢阳','掌军粮战具','Managing supplies','与张巡分工守城。','He managed stores and equipment.'],
     [757,'偃师','被押西行','Taken west','依《新唐书》所记遇害地。','Death site in the New Tang History.']],
    [757,'史','谁动用了睢阳的存粮','The missing grain','至德二载 · 围城粮账','Stores under siege','许远曾在睢阳积粮。河南节度使嗣虢王李巨下令调出一部分接济濮阳、济阴，许远力争，没能阻止。后来济阴得粮而叛。把这笔调拨补回守城经过，便会发现，太守担着供粮的责任，却没有独自决定粮食去向的权力。','Xu objected when higher authorities ordered grain transferred to Puyang and Jiyin. Responsibility for feeding the city did not give him control of all its stores.',null,'睢阳']);


  path('长安再陷与江南一舟','Another fall of Chang’an','泾原兵变后，陆贽在奉天起草诏令，李晟从渭水北岸谋划反攻。在江淮一带，韦应物笔下的滁州只有一座空渡口。','Read the edicts from Fengtian and the return to Chang’an alongside a quiet ferry in Chuzhou.');
  person('luzhitang','陆贽','Lu Zhi','tang',[754,805],'字敬舆 · 苏州嘉兴人','Jingyu of Jiaxing',['陆宣公','陆敬舆'],oldTang(139),'《旧唐书·陆贽传》',oldTang(13),
    '陆贽出身进士，德宗召为翰林学士。泾原兵变时随驾去奉天，起草诏书，劝皇帝向天下承认过失。后来又随驾到梁州。回朝后官至宰相，因与裴延龄争论财计失去信任，贬忠州别驾，晚年在当地搜集医方。',
    'Lu drafted edicts during the flight to Fengtian. Later a chancellor, he lost favour in disputes over finance and collected medical prescriptions in exile.',
    '奉天是哪座城？','这里是唐代京畿的奉天县，在今陕西乾县一带。顺着德宗出长安、再往梁州的方向看，两处行在都在关中及其以南。','Fengtian was in present-day Qian County, Shaanxi. Liangzhou here means Hanzhong.',print('陆宣公贽.jpg',60,114,303,400,580),
    [[783,'奉天','随驾草诏','Drafting edicts','泾原兵变，德宗出奔。','The emperor fled a mutiny.'],
     [784,'梁州','再随驾南行','Southward','随德宗到汉中，任谏议大夫。','He followed Dezong to Hanzhong.'],
     [795,'忠州','贬任别驾','Demotion','晚年居忠州，搜集方书。','He collected remedies in exile.']],
    [783,'政','逃难的朝廷怎样写诏书','How to write from exile','建中四年 · 奉天','Jianzhong 4','陆贽给德宗提了一个很具体的请求，准许起草诏书的人直说皇帝的过失。若每写一句都得避讳，前线拿到手的就只剩征兵和征粮的命令。德宗接受了劝告。本传称士卒读诏流泪，这是传记对诏书效果的描述，不能据此断定各军都已归心。','Lu asked for freedom to acknowledge imperial failings. His biography describes soldiers moved to tears, testimony to the intended force of the edicts rather than a count of supporters.']);
  person('lisheng','李晟','Li Sheng','tang',[727,793],'字良器 · 西平郡王','Liangqi, Prince of Xiping',['李良器'],oldTang(133),'《旧唐书·李晟传》',oldTang(139),
    '李晟早年从军西北，后来领神策军赴河北作战。泾原兵变消息传来，他率部西返，驻军东渭桥。德宗避往梁州后，李晟在关中联络诸军，击败朱泚，收复长安。其子李愬后来参加平定淮西的战争。',
    'Li marched back from the northeast and established a base near the Wei. He coordinated the recovery of Chang’an from Zhu Ci. His son Li Su later fought in Huaixi.',
    '为何标出东渭桥？','本传记军队在这里立营、调粮又出发。图上标渭河沿岸的大致范围，不能凭桥名复原每一次渡河的路线。','The pin marks the general staging area on the Wei, not an excavated crossing.',lateArt(0,0),
    [[783,'蒲津','由河中西返','Returning west','经蒲津向关中进军。','The army moved west via Pujin.'],
     [784,'东渭桥','移军渭桥','Concentrating forces','以渭桥为反攻据点。','A base for the counterattack.'],
     [784,'长安','收复京城','Retaking the capital','从城东北进攻，朱泚出逃。','Zhu Ci fled as Li advanced.']],
    [784,'史','先打宫城，还是先进坊市','Which part of the city first?','兴元元年 · 收复长安','Recovery of the capital','部将建议先控制外城，再向北清理宫阙。李晟担心坊市里巷狭窄，一旦打成巷战，居民与军队就会混在一起。他主张从东北方向逼近宫苑，迫使朱泚离开。胜负之外，进城后如何约束士卒、让店铺照常营业，也是他事先计算的事。','Li feared fighting through narrow residential lanes. An approach from the northeast aimed to drive Zhu Ci out while preserving markets and homes.',null,'长安']);
  const weiStudy='https://www.chinawriter.com.cn/n1/2017/0913/c404064-29533021.html';
  person('weiyingwu','韦应物','Wei Yingwu','tang',[737,792],'京兆人 · 世称韦苏州','Poet and prefect',['韦苏州','韦江州'],weiStudy,'《韦应物：盛唐的余音》',trad('全唐詩/卷193'),
    '韦应物少年时曾为玄宗侍卫，安史之乱改变了他的生活。后来读书入仕，做过地方官，先后任滁州、江州、苏州刺史。后人常以最后一处任所称他韦苏州。翻开他的诗集，渡口、郡斋和送朋友离开的水路都在其中。',
    'A former palace attendant, Wei became a provincial official after the rebellion. His three prefectures and the waterways connecting them recur in his verse.',
    '韦苏州写的西涧在苏州吗？','题目直接点出滁州。西涧篇的具体写作年月不据官职倒推，地图只定位到滁州一带。','The title names Chuzhou. His later nickname points to a different posting.',lateArt(1,0),
    [[783,'滁州','出守滁州','Chuzhou posting','西涧诗的地名背景。','Setting named by the poem.',['滁州任居期间','Chuzhou years']],
     [785,'江州','转任江州','To Jiangzhou','转任今江西九江一带。','He moved to modern Jiujiang.'],
     [788,'苏州','吴中为政','In Suzhou','后人因任所称他韦苏州。','The last posting gave him his familiar name.',['贞元年间','Zhenyuan era']]],
    [783,'诗','滁州西涧','West Stream at Chuzhou','春日野渡 · 作年未定','A spring ferry','视线先贴着岸边的草，黄鹂一叫，读者才抬头望向深树。后两句突然加快，春潮、暮雨一齐赶来。最妙的是船，水急而船横，无人执桨，反倒让人看清水流的力道。诗里没有写出兵乱，读者也不必替那只船指定一个政治寓意。','The ear lifts the eye from grass to branches. With evening rain the current quickens, made visible by a boat lying across it without an oarsman.',wiki('滁州西澗')],['约737—约792','c. 737–792']);

  path('元和的两封信','News across the empire','一边是通州病榻上传来的诗，一边是送到裴度军中的出兵日期。读过诗友的消息，再沿淮西战线入蔡州，看战后第一批撤掉的禁令。','A poem connects two exiles. A military message sets the date for a surprise attack. Follow both to see what changed under Xianzong.');
  person('yuanzhen','元稹','Yuan Zhen','tang',[779,831],'字微之 · 河南人','Weizhi of Henan',['元微之'],oldTang(166),'《旧唐书·元稹传》',trad('聞樂天授江州司馬'),
    '元稹与白居易同登书判拔萃科，交往终生。任监察御史时敢于弹劾，后贬江陵，又任通州司马。两人相隔千里，靠书信与诗篇互通消息。长庆年间元稹短暂入相，晚年任武昌军节度使，卒于任所。',
    'Yuan met Bai Juyi through the examinations. Demotions took him to Jiangling and Tongzhou. The friends exchanged letters and verse. He briefly became chancellor and died at his Wuchang command.',
    '诗中的九江是谁的去处？','元稹在通州，今四川达州。白居易被贬江州，治所在今江西九江。标题里的乐天是白居易的字。','Yuan was at Dazhou in Sichuan. Letian was Bai Juyi, demoted to Jiangzhou near modern Jiujiang.',print('Yuan_Chen.jpg',170,35,220,542,800),
    [[810,'江陵','贬为士曹参军','Demotion','离京赴江陵府。','He went to Jiangling.'],
     [815,'通州','得知好友被贬','News of Bai','白居易被贬江州，元稹作诗。','News of Bai’s demotion prompted the poem.'],
     [819,'峡口','峡口相会','Meeting again','白居易赴忠州途中，两人重逢。','Bai was travelling to Zhongzhou.'],
     [831,'鄂州','卒于武昌军任上','Last command','治所在今武汉武昌一带。','The seat was in present-day Wuchang.']],
    [815,'诗','闻乐天授江州司马','On Hearing of Bai’s Demotion','元和十年 · 通州','Tongzhou','灯快熄了，墙上的影子仍在晃。前两句从灯影写到消息，第三句才让人看见接信人的身体。病得难以起身的人突然坐起，下一刻，笔又落回窗外的风雨。全诗没有一句劝慰，朋友的遭际已经在这一个动作里有了分量。','A flickering shadow frames the news. The sick man suddenly sits up. Wind and rain take over before he can say anything to his distant friend.',trad('聞樂天授江州司馬')]);
  person('lisu','李愬','Li Su','tang',[773,821],'李晟之子 · 凉国公','Son of Li Sheng',['李元直'],oldTang(133),'《旧唐书·李晟传附李愬》',oldTang(170),
    '李愬是李晟之子，接手唐邓一线兵马时，前任接连失利。他收用降将，向熟悉道路与守备的人打听虚实，又设法保全遭到猜疑的李祐。元和十二年乘雪夜突入蔡州，生擒吴元济。其后移镇徐州，参与讨伐淄青。',
    'Li rebuilt an army after defeats and protected the surrendered officer Li You. His night assault captured Wu Yuanji at Caizhou. He later commanded at Xuzhou.',
    '为什么不沿地图逐里画夜袭路线？','传中记有张柴砦和行军里数，古路、渡口与今日道路并不重合。这里选吴房和蔡州对读，吴房是此前战场。','Wufang was an earlier battlefield. The pins do not reconstruct the night march along modern roads.',lateArt(2,0),
    [[817,'吴房','攻取外城','Outer walls','攻下外城后撤兵，分散对方兵力。','He withdrew to keep enemy forces divided.'],
     [817,'蔡州','雪夜入城','Night assault','降将李祐等率先登城。','Li You was among the first up the wall.'],
     [818,'徐州','移镇武宁','Wuning command','转向淄青战场。','He took command against Ziqing.']],
    [817,'史','雪夜之前，李愬先保住了谁','Before the snow fell','元和十二年十月 · 蔡州','Yuanhe 12','降将李祐熟悉对方军情，营中却有人怀疑他。李愬一面把他送往京师，一面密奏，请朝廷保全他的性命。李祐获释归队，夜袭时成了先登城墙的人。雪能掩藏一支队伍，却不能告诉它该从哪里进去。', 'Li sent the suspected defector to court while secretly pleading for his life. Released, Li You helped lead the assault. Snow concealed the column, but local knowledge guided it.',null,'蔡州']);
  person('peidu','裴度','Pei Du','tang',[765,839],'字中立 · 晋国公','Zhongli, Duke of Jin',['裴中立','裴晋公'],oldTang(170),'《旧唐书·裴度传》',oldTang(133),
    '裴度奉命赴淮西前线宣慰，返京后在武元衡遇刺当天也遭袭受伤。入相后他主张继续讨伐吴元济，亲赴郾城主持军务。李愬攻下蔡州，裴度随后入城，撤去多项约束居民日常生活的禁令。晚年居洛阳。',
    'Pei survived an assassination attempt, became chancellor and directed the campaign from Yancheng. Entering Caizhou after Li Su, he lifted restrictions on civilian life.',
    '谁先入蔡州？','李愬率兵先入，裴度随后抵达。本传写李愬在路旁以军礼迎接，不能把两人的抵达合成同一场夜袭。','Li Su arrived first and later greeted Pei with military honours.',print('唐裴晋国文忠公度.jpg',72,298,683,820,1170),
    [[815,'长安','遇刺受伤','Ambush','武元衡遇刺当日，裴度亦遭袭。','Pei survived a coordinated attack.'],
     [817,'郾城','临军督战','Field command','以郾城为治所，协调诸军。','He directed operations from Yancheng.'],
     [817,'蔡州','入城约法','Changing the rules','解除夜间点灯、往来等禁令。','Residents could light lamps and visit again.']],
    [817,'政','蔡州人又能在夜里点灯了','Lights return to Caizhou','元和十二年 · 战后治理','After the siege','过去，居民在路上交谈、夜间点灯、带着酒食串门，都可能触犯军令。裴度入城后，保留惩治盗窃与斗杀等条款，撤去其余苛禁。把这几条规矩一一倒过来想，就能看见一户蔡州人家的夜晚怎样变了。','Street conversation, lamps at night and visits with food had carried military penalties. Pei kept prohibitions on theft and violence while lifting these everyday restrictions.',null,'蔡州']);


  path('秦淮夜色到唐朝落幕','From Qinhuai to the end of Tang','杜牧听见隔江的歌，李商隐在雨夜想象重逢，韦庄经历长安战乱，又在成都见到新朝建立。沿着三人的诗与行迹，走到唐朝落幕的那一年。','Follow three poets from the river at Nanjing through the unrest at Chang’an to a new court in Chengdu.');
  person('dumu','杜牧','Du Mu','tang',[803,852],'字牧之 · 京兆人','Muzhi of Jingzhao',['杜牧之','杜樊川'],newTang(166),'《新唐书·杜佑传附杜牧》',trad('泊秦淮'),
    '杜牧是宰相杜佑的孙子，进士及第后又应制举。他在沈传师、牛僧孺幕府任职，往来江南、淮南，后来出任黄州、池州等地刺史，又自请到湖州。诗文之外，他还研读兵法，曾为《孙子》作注。',
    'Du served in regional administrations south of the Yangtze and in Huainan. Later a prefect in several cities, he also wrote a commentary on Sunzi.',
    '听到的歌可以证明作诗年份吗？','诗题和诗句可定位秦淮水边，不能精确到哪家酒楼或哪一年。其他任职地按传记另列。','The title identifies the river but neither a particular inn nor a year.',print('Du_Mu.jpg',255,32,376,796,1457),
    [[828,'长安','进士及第','Examination success','大和二年登第。','He passed the examination.'],
     [833,'扬州','入淮南幕府','Huainan staff','在牛僧孺幕下掌书记。','He served Niu Sengru.',['淮南幕府时期','Huainan years']],
     [840,'秦淮','夜泊听歌','A night mooring','诗中场景，非确切泊船处。','The poetic setting, not a precise mooring.',['作年未详','Undated poem']],
     [850,'湖州','自请出守','A requested posting','出任湖州刺史。','He became prefect.']],
    [840,'诗','泊秦淮','Mooring on the Qinhuai','金陵怀古','Remembering Jinling','开篇两次写笼，烟、水、月、沙交织，岸和水的界线已经模糊。后两句却把声音送得很清楚。陈后主时代的曲子还在唱，点曲的人却隐在酒家里。诗面上说的是歌女，读者不妨想想，隔江是谁在听，又是谁愿意听。','Moonlight and mist blur the shoreline, but the song carries clearly. The singer is visible in the verse while those who request the old court melody remain out of sight.',trad('泊秦淮')]);
  const liStudy='https://www.chinawriter.com.cn/n1/2021/0408/c403994-32073221.html';
  person('lishangyin','李商隐','Li Shangyin','tang',[813,858],'字义山 · 号玉谿生','Yishan, also called Yuxisheng',['李义山','玉谿生'],newTang(203),'《新唐书·文艺下》',liStudy,
    '李商隐早年受令狐楚赏识，学习章奏，进士及第后入王茂元幕府，并娶其女。仕途中多次辗转外地，曾随郑亚赴桂管，又入柳仲郢东川幕府。书信、夜雨与回忆在诗里反复出现，诗中收信人的身份却未必能从传记里找到。',
    'Li learned official prose under Linghu Chu, married Wang Maoyuan’s daughter and later worked in Guilin and eastern Sichuan. His poems often leave their addressees unnamed.',
    '《夜雨寄北》寄给谁？','传本还有《夜雨寄内》的题名，寄妻、寄友两说并存。巴山是诗中地名，梓州是幕府所在，两者不可直接等同。','Variant titles have prompted readings addressed to a wife or a friend. Zizhou is a posting, not a proven site of composition.',lateArt(1,1),
    [[837,'长安','登进士第','Degree','开成二年进士及第。','He passed in Kaicheng 2.'],
     [847,'桂州','入桂管幕府','In Guilin','任郑亚幕府判官。','He served under Zheng Ya.',['桂管任内','Guilin posting']],
     [851,'梓州','入东川幕府','Eastern Sichuan','应柳仲郢之聘入蜀。','He joined Liu Zhongying’s staff.'],
     [857,'长安','回读锦瑟','Reading Jinse','借早年登第地回读，不标写作地点。','Paired with his examination city.',['作年作地未详','Date and site unknown']]],
    [851,'诗','夜雨寄北','Rain at Night · Sent North','借入蜀经历合读','A Sichuan pairing','对方问什么时候回来，诗人答不上来。接下来的两句却跨过了整段分离，他设想两人已经坐在同一扇窗前，再回头讲今晚的雨。第一次听见雨时还独自一人，第二次说起它时，想象中已有了听众。','An unanswered question about returning opens into a future conversation. The same rain is first heard alone and then imagined as a shared memory.',wiki('夜雨寄北'),null,['作年未定','Poem undated']],['约813—858','c. 813–858']);
  addChapter('lishangyin',[857,'诗','锦瑟','The Inlaid Zither','身世与追忆 · 作意有异说','Many readings','一根弦牵出一个年头，接下来却没有按年讲往事。蝴蝶、杜鹃、珠泪、玉烟依次浮现，梦和醒、远和近都难分清。结尾又把时间折回来，原来当年身在其中也已经惘然。悼亡、自伤身世等读法，都要面对最后这个转折。','The strings suggest years, yet images replace chronology. The ending turns back on itself. Even at the time, experience was already elusive.',wiki('錦瑟')]);
  const zhuangStudy='https://www.cssn.cn/skgz/bwyc/202311/t20231106_5694934.shtml';
  person('weizhuang','韦庄','Wei Zhuang','tang',[836,910],'字端己 · 京兆杜陵人','Duanji of Duling',['韦端己','韦浣花'],zhuangStudy,'《韦庄流寓西蜀的晚达与矛盾心态》','https://www.sou-yun.cn/PoemBookNav.aspx?b=&d=23',
    '韦庄在长安应举时遭逢黄巢军入城，离开后辗转至洛阳，写成长篇叙事诗《秦妇吟》。多年后才登进士第。奉使入蜀使他结识王建，后来在成都为王建掌书记。唐亡后他参与前蜀建国，晚年官至宰相，诗集以浣花为名。',
    'Wei experienced the fall of Chang’an and wrote a long narrative poem in Luoyang. He passed the examinations late in life, served Wang Jian and became a minister in Former Shu.',
    '《台城》为何又见于《金陵图》？','《才调集》题作《台城》，另有选本把它与另一首同列《金陵图》。这里依《台城》单篇录足四句，金陵点只标诗中景物。','One anthology gives Taicheng as an independent title. Others pair it with another poem under Jinling Pictures. We follow the single-poem title.',lateArt(2,1),
    [[880,'长安','应举遇乱','War during the examinations','黄巢军入长安，韦庄身历战乱。','Wei was caught in the fighting.',['广明元年冬','Winter of Guangming 1']],
     [881,'长安','困居长安','Stranded in Chang’an','战乱中与家人失散。','Separated from family during the fighting.'],
     [883,'洛阳','写秦妇吟','A narrative poem','借一位女子的讲述回望长安战乱。','A woman’s account frames the war.'],
     [888,'金陵','台城怀古','Ruins of Taicheng','六朝故都入诗，非确考城墙位置。','A poetic setting in the old capital.',['作年未详','Poem undated']],
     [894,'长安','进士及第','Degree','乾宁元年登第。','He passed in Qianning 1.'],
     [907,'成都','唐亡与前蜀建立','The founding of Former Shu','王建在成都称帝，韦庄参与建国。','Wei helped Wang Jian establish Former Shu.']],
    [888,'诗','台城','Taicheng','金陵 · 六朝旧事','The Six Dynasties','江雨落下来，草长得整齐，鸟声却像落在空处。后两句忽然把责任推给柳树，怪它不懂兴亡。偏偏是年年都绿的柳树，才把时间的两种走法照得分明。春天可以重来，六朝已经回不去了。','Rain, grass and birds mark a returning season. The willows are blamed for indifference because spring can return while the vanished courts cannot.',trad('金陵圖')],['生年有异说—910','Birth disputed–910']);
  addChapter('weizhuang',[881,'史','长安城里的应试者','An examination candidate in wartime','广明末至中和初 · 长安','Chang’an in the uprising','韦庄进长安，本为应试。黄巢军入城，僖宗出奔，韦庄却因病滞留，又和弟妹失散。几年后他在洛阳写《秦妇吟》，把一座都城的遭遇写成途中相逢、一人听另一人讲述的故事。诗中女子的讲述有文学构思，不能逐句当成韦庄自己的日记。','Wei came for the examinations and was stranded by illness and war. His later narrative gives a woman the speaking voice. Her account cannot be read as his personal diary.','https://chinese.nccu.edu.tw/upload/35/doc/14939/2016%E9%81%93%E5%8D%97%E8%AB%96%E8%A1%A1--%E6%94%BF%E5%A4%A7%E4%B8%AD%E6%96%87%E7%A0%94%E7%A9%B6%E7%94%9F%E6%BC%A2%E5%AD%B8%E5%AD%B8%E8%A1%93%E6%9C%9F%E5%88%8A%28%E7%AC%AC%E4%BA%8C%E6%9C%9F%29.pdf#page=171']);
  addChapter('weizhuang',[907,'史','唐朝结束，韦庄的仕途还在继续','After the Tang','天祐四年 · 成都','Chengdu in 907','把地图从长安移到成都。韦庄以唐朝进士的身份走上仕途，又曾带着朝廷的使命入蜀，后来成为王建的幕僚。907年朱温代唐，王建也在成都称帝，建立前蜀。对读者来说，年表在这里换了朝代。对韦庄来说，熟悉文书、礼制和朝廷运作的本领，又要用来筹建另一座朝廷。','A Tang graduate and former envoy helped organize a new court in Chengdu when Wang Jian proclaimed himself emperor. His career crossed a boundary that dynastic tables draw sharply.']);



  // IX. The northern succession and the southern courts overlap in time.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,five:true,
    title:['五代十国·破碎山河与人间词话','Five Dynasties · divided lands and lyric voices']});
  const fiveArt=x=>({sheet:9,crop:[724*x,0,724,2172,724]});
  const newFive=n=>wiki('新五代史/卷'+String(n).padStart(2,'0'));
  const chronicle=n=>wiki('資治通鑑/卷'+n);
  Object.assign(places,{
    河中府:['Hezhong',110.34,34.84],开封:['Kaifeng',114.35,34.8],
    郓州:['Yunzhou',116.3,35.94],晋阳:['Jinyang',112.46,37.71],潞州:['Luzhou',113.11,36.19],
    绛州:['Jiangzhou (Xinjiang County)',111.22,35.62],河阳:['Heyang',112.78,34.9],
    魏州邺都:['Yedu in Weizhou',115.17,36.31],澶州:['Chanzhou',115.03,35.71],淮河沿岸:['Huai frontier',117.38,32.94],
    宋州:['Songzhou',115.61,34.38],临安县:['Lin’an County',119.72,30.23],越州:['Yuezhou',120.58,30],
    杭州:['Hangzhou',120.17,30.25],阆州:['Langzhou',105.97,31.58],剑门:['Jianmen Pass',105.57,32.21],
    润州:['Runzhou',119.45,32.2],洪州南都:['Southern capital (Nanchang)',115.89,28.68],抚州:['Fuzhou (Jiangxi)',116.36,27.95]
  });

  path('汴洛之间的三次易主','Three changes of power','同一座汴州，朱温把它升为东都，李嗣源从封丘门攻入，石敬瑭又把它定为东京。先认清这座城，再看黄河两岸的政权更替。','Follow the city of Bian through three regimes. Its gates stay in place while its political rank changes.');
  person('zhuwen','朱温','Zhu Wen','wudai',[852,912],'后梁太祖 · 曾名朱全忠','Founder of Later Liang',['朱全忠','朱晃','梁太祖'],newFive(1),'《新五代史·梁本纪》',newFive(2),
    '朱温起初随黄巢军作战，在同州转而归唐，获赐名全忠。他凭宣武军节度使的职位经营汴州，控制唐廷后逼昭宗东迁，又迫使哀帝让位。称帝前改名晃，建国号梁。晚年军中失利，死于儿子朱友珪发动的宫变。',
    'Zhu left Huang Chao for the Tang and built a base at Bian. He forced the court east and founded Later Liang. His son Zhu Yougui killed him in a palace coup.',
    '朱温、全忠、晃是三个人吗？','《梁本纪》用名随经历而变。全忠是归唐所赐，晃是登基前改的名字。三名共用一份年谱。','The annals change names with his status. Quanzhong was bestowed by Tang and Huang adopted before accession.',court('140.jpg',59,35,244,330,369),
    [[882,'河中府','转而归唐','Changing allegiance','经王重荣归唐，获赐名全忠。','He submitted through Wang Chongrong.'],
     [883,'汴州','入镇宣武','Xuanwu command','出任宣武军节度使。','He took up the Xuanwu command.'],
     [904,'洛阳','迫迁唐都','Forced transfer','标迁都目的地，长安居民亦受牵连。','Destination of the coerced transfer.',true],
     [907,'开封','建梁定东都','Founding Liang','升汴州为开封府，建为东都。','Bian was raised to Kaifeng prefecture.'],
     [912,'洛阳','宫变遇害','Palace coup','在西都遇害。','Killed in the western capital.']],
    [907,'政','唐朝的东都为何成了西都','When east became west','开平元年 · 两京','The two capitals','从长安望去，洛阳在东，唐人称它东都。朱温经营多年的汴州还在洛阳以东。建梁后，他把汴州升为开封府，称东都，洛阳随之成为西都。读到史书里的东都二字，先看年号，才能决定手指应当落在地图上的哪一边。','Luoyang lay east of Chang’an but west of Bian. When Zhu raised Bian to eastern capital, the old eastern capital became western. The date determines what the name means.',newFive(2)]);
  person('lisiyuan','李嗣源','Li Siyuan','wudai',[867,933],'后唐明宗 · 李克用养子','Mingzong of Later Tang',['李亶','唐明宗'],newFive(6),'《新五代史·唐明宗本纪》',chronicle(275),
    '李嗣源在李克用军中成长。李存勖与梁军对峙时，他袭取郓州，又率骑兵先入汴州。数年后奉命平定魏州兵变，自己的部队也发生变乱。庄宗死后，他在洛阳即位，裁减宫中人员，调整内库和地方进奉的归属。',
    'Raised in Li Keyong’s army, Li seized Yun and entered Bian ahead of Zhuangzong. A mutiny later brought him to power. He curtailed palace staffing and redirected provincial offerings.',
    '为什么两次进入汴州？','923年为庄宗攻梁，926年则是后唐内部的皇位危机。相同的城门，面对的对手已经变了。','The first entry helped destroy Liang. The second came in a Later Tang succession crisis.',court('143.jpg',90,77,163,330,476),
    [[923,'郓州','渡水袭郓','Taking Yun','袭破郓州，取得梁军侧后的据点。','A surprise assault gained a foothold.'],
     [923,'汴州','先入梁都','Entering Bian','率骑兵至封丘门，王瓒开门。','Wang Zan opened the Fengqiu Gate.'],
     [926,'汴州','抢先进汴','Race for Bian','先于庄宗控制汴州。','He secured Bian ahead of Zhuangzong.'],
     [926,'洛阳','即帝位','Accession','庄宗死后监国，随后即位。','He took power after Zhuangzong died.'],
     [931,'洛阳','除铁禁','Iron controls lifted','同条又记开始征收农具钱。','An implement levy appears in the same entry.',true]],
    [931,'政','铁禁解了，农具钱又来了','Iron and farm tools','长兴二年十二月 · 诏令','Changxing 2','《明宗本纪》把解除铁禁和始征农具钱写在同一天。农家可以怎样取得铁器，官府又从哪里收钱，这是两个问题。若只把前半句抄进政绩表，就会漏掉后半句的负担。至于每户实际多付还是少付，本纪这一条还算不出来。','The annals pair removal of iron controls with a new charge on farm implements. Access and taxation changed together. The entry alone cannot tell us the net cost per household.']);
  person('shijingtang','石敬瑭','Shi Jingtang','wudai',[892,942],'后晋高祖 · 河东节度使','Founder of Later Jin',['晋高祖'],newFive(8),'《新五代史·晋高祖本纪》',chronicle(280),
    '石敬瑭曾是李嗣源麾下将领，又是他的女婿。镇守河东时，后唐末帝下令调镇，他据太原起兵，向契丹求援。耶律德光率军南下，石敬瑭建立后晋，以幽、云等十六州为代价。后来又把汴州升为东京。',
    'Shi resisted transfer from Hedong and sought Khitan intervention. With Yelü Deguang’s support he founded Later Jin, ceding sixteen prefectures. He later raised Bian to eastern capital.',
    '十六州是一座关口吗？','本纪逐州列名，东有幽州，西有云州，横跨今京津冀及山西北部。晋阳点标建国与议约背景，不能代表割地范围。','The prefectures stretched from You to Yun. Jinyang marks the political setting, not the territory ceded.',court('144.jpg',45,38,262,330,367),
    [[936,'晋阳','请援与建晋','Alliance and accession','以太原为据点，受契丹支持称帝。','He founded Jin with Khitan support.'],
     [936,'潞州','南下上党','South to Shangdang','与契丹主南下，至潞州。','He reached Lu with Yelü Deguang.'],
     [936,'洛阳','入洛','Entering Luoyang','后唐末帝死，石敬瑭入城。','He entered after the last Tang ruler died.'],
     [938,'开封','升汴州为东京','Eastern capital','汴州为东京，洛阳为西京。','Bian and Luoyang became eastern and western capitals.',true]],
    [936,'史','从晋阳向北看十六州','Looking north from Jinyang','天福元年 · 河东','Tianfu 1','后唐围攻太原时，契丹援军从雁门一线南下。再把目光转向本纪列出的州名，幽州在今北京一带，云州在今大同一带。一次围城之急，牵动了东西相隔数百里的边地。这里按史书把割地之约系于建晋之年，各州交接不合并为同一天。','Relief came south through Yanmen. The agreement extended far beyond the siege, from modern Beijing to Datong. Its date need not be the transfer date of every prefecture.',chronicle(280),'晋阳']);

  path('谁能走过边界','Who could cross?','从太原南下的是一支军队，被截在宋州的是一位候选皇帝，过淮买粮的却是平民。跟着三种行程读后汉与后周的交替。','An army marches south, a successor is stopped at Songzhou and hungry families cross the Huai. Three journeys reveal the transition from Han to Zhou.');
  person('liuzhiyuan','刘知远','Liu Zhiyuan','wudai',[895,948],'后汉高祖 · 后更名暠','Founder of Later Han',['刘暠','汉高祖刘知远'],newFive(10),'《新五代史·汉本纪》',chronicle(286),
    '刘知远长期在河东军中任职，曾辅佐石敬瑭建晋。契丹军进入开封，后晋灭亡，他在太原即位，暂用晋高祖的天福年号。契丹主北返后，刘知远率军南下，经绛州、河阳进入开封，定国号汉。次年病逝。',
    'Liu helped Shi found Jin, then assumed power at Taiyuan after Jin fell. He retained the Tianfu era name, moved south through Jiangzhou and Heyang, and named his state Han at Kaifeng.',
    '即位时就以汉为国号吗？','《汉本纪》把太原即位与到京后改国号分列两处。地图保留这个先后次序。','The annals distinguish his accession in Taiyuan from the naming of Han after arrival in the capital.',court('145.jpg',33,22,197,250,289),
    [[947,'晋阳','在太原即位','Accession','仍用天福年号。','He retained the Tianfu era name.'],
     [947,'绛州','进抵绛州','At Jiangzhou','行军至今山西新绛一带。','Near present-day Xinjiang County in Shanxi.'],
     [947,'河阳','次河阳','At Heyang','军至黄河沿岸。','The army reached the Yellow River.'],
     [947,'开封','定国号汉','Naming Han','到京后改国号为汉。','The new state was named Han here.']],
    [947,'史','皇帝先即位，国号后落定','A throne before a name','天福十二年 · 入汴','Tianfu 12','在太原即位时，刘知远沿用石敬瑭的天福年号，越过后晋出帝的开运，续称天福十二年。到六月入京，史书才写改国号汉。今天说后汉，是为了和别的汉朝区别。对当时收到公文的人，最先读到的年号却仍属于旧朝。','Liu counted forward from Shi’s Tianfu era, bypassing the intervening Kaiyun years. Only after his arrival in the capital did the annals record Han as the state name.',null,'开封']);
  person('fengdao','冯道','Feng Dao','wudai',[882,954],'字可道 · 自号长乐老','Kedao of Jingcheng',['长乐老'],wiki('舊五代史/卷126'),'《旧五代史·冯道传》',newFive(54),
    '冯道早年为刘守光属官，后投河东，在晋王幕中掌文书。后唐以来屡居相位，政权更迭时多次留任。后汉隐帝死后，他奉命去徐州迎刘赟。到后周世宗即位，他又因反对皇帝亲征北汉，与柴荣当面争论。',
    'Feng drafted documents for the prince of Jin and served successive courts. Sent to escort a Han successor, he later argued against the Zhou emperor’s personal command in battle.',
    '去过高平战场吗？','《新五代史》说世宗不让他随军，改派他办理太祖葬事。地图标朝议地点，不画一条他随军北上的线。','The emperor left Feng behind to supervise funeral arrangements. The map records the debate, not a march to Gaoping.',print('Feng_Dao,_WuShuangPu_(1694,_1996).jpg',302,316,221,960,1280),
    [[923,'魏州邺都','入翰林','At the Hanlin Academy','庄宗即位于邺，冯道任翰林学士。','He received an academy appointment.'],
     [950,'徐州','奉命迎刘赟','Fetching Liu Yun','奉命迎立后汉宗室刘赟。','He went to escort the proposed heir.',['后汉乾祐三年末','End of Qianyou 3']],
     [950,'宋州','迎立中断','A halted journey','抵宋州，形势因澶州兵变逆转。','News of the mutiny changed the succession.',['后汉乾祐三年末','End of Qianyou 3']],
     [954,'开封','谏阻亲征','Against a royal campaign','劝柴荣不要亲自北上。','He opposed Chai Rong leading the army.']],
    [950,'史','一支没能抵京的迎驾队伍','An escort that never arrived','徐州至宋州 · 岁末','At the turn of the year','冯道从徐州迎刘赟去开封，到了宋州，等来的却是郭崇带来的军队。回头看地图，宋州在开封以东，郭威被拥立的澶州在开封东北。消息在两条路之间先走了一步，原来要进京继位的人就此失去了皇位。','The escort from Xu reached Songzhou east of the capital. News from Chanzhou to the northeast overtook it. The intended heir would never take the throne.',null,'宋州']);
  addChapter('fengdao',[954,'史','柴荣要亲征，冯道为何摇头','Should the ruler lead?','显德元年 · 高平战前','Before Gaoping','柴荣刚继位，北汉军已经南下。他相信可以凭兵力优势迅速取胜。冯道追问的却是一个前提，陛下真有把握自己就是占绝对优势的一方吗？后来周军在高平获胜。先把结局遮住，再来读这场争论，就能理解一位老臣担心的风险。','Chai Rong expected an easy victory. Feng questioned the assumption of overwhelming strength. Reading the exchange before learning the outcome restores the uncertainty of the decision.',newFive(54)]);
  person('guowei','郭威','Guo Wei','wudai',[904,954],'后周太祖 · 邢州尧山人','Founder of Later Zhou',['周太祖'],newFive(11),'《新五代史·周太祖本纪》',chronicle(290),
    '郭威在后汉掌枢密，出镇邺都后与隐帝朝廷决裂，率兵南下进入开封。随后借北征之机行至澶州，被军队拥立，返回京城建立后周。在位时一面防御北汉，一面处理淮河沿岸周、唐两境百姓通商买粮的问题。',
    'Guo marched from Yedu against the Han court and was acclaimed at Chanzhou. As founder of Zhou he faced Northern Han and managed trade with Southern Tang across the Huai.',
    '淮河上的标记是郭威到访地吗？','《资治通鉴》记沿淮州镇请示，朝廷答复。地图只示意政策涉及的河段，未指定某一座渡口。','The pin marks an affected stretch of river, not a visit or an identified ferry.',court('146.jpg',48,31,244,330,370),
    [[950,'魏州邺都','起兵南下','March from Yedu','闻后汉朝廷将加害，自魏起兵。','Guo rebelled when threatened by the court.'],
     [950,'澶州','军中拥立','Acclamation','北行途中发生兵变。','The army turned back here.',['后汉乾祐三年末','End of Qianyou 3']],
     [951,'开封','建立后周','Founding Zhou','正月即位，改元广顺。','He proclaimed the Guangshun era.'],
     [951,'淮河沿岸','许饥民过淮买粮','Buying grain','沿淮州县与渡口奉命放行。','The court ordered passage for grain buyers.',true]],
    [951,'政','南唐百姓能过淮买粮吗','Could hungry families cross?','广顺元年四月 · 淮河','Guangshun 1','淮河南岸属于南唐。那年四月，后周沿淮州镇上报，南岸饥民过河来买粮，地方官还没有拦阻。郭威下诏，沿途州县和渡口不得禁止。读到这里要分清，朝廷准许的是饥民过河买粮，不能由此推出两国间的粮食贸易从此全无限制。','Zhou officials reported hungry people crossing from Southern Tang. Guo ordered local offices and ferries to let them buy grain. The ruling addressed these buyers, not all future trade.',chronicle(290),'淮河沿岸']);


  path('钱塘潮与成都城','Tides and capitals','地方政权怎样经营山河？看钱塘江边的木桩、成都平原上的军镇，再听一首在后蜀编入词集的前蜀词人作品。','Set the sea wall of Hangzhou beside the struggle for Chengdu. A lyric anthology links two successive kingdoms in Sichuan.');
  person('qianliu','钱镠','Qian Liu','wudai',[852,932],'吴越武肃王 · 杭州临安人','Founder of Wuyue',['钱武肃王','钱鏐'],newFive(67),'《新五代史·吴越世家》',trad('十國春秋/卷078'),
    '钱镠从临安乡兵中起家，随董昌作战，后来讨平董昌，兼领镇海、镇东两军，治所在杭州。唐亡后接受后梁册封，成为吴越王。在钱塘江潮威胁城郭的地方，吴越修建海塘，城外的水势也成了政权必须面对的难题。',
    'Qian rose through local forces and took control of both Zhenhai and Zhendong. Recognized by Liang as king of Wuyue, he faced the tides threatening Hangzhou.',
    '射潮和筑塘怎么分开读？','《十国春秋》正文记筑塘和植柱，注文又引射潮故事。这里用工程记载解释防潮，射潮作为传说看待。','The chronicle describes the structure. Its annotation preserves a separate legend about shooting the tide.',print('錢鏐_無雙譜.jpg',103,104,223,500,752),
    [[875,'临安县','乡兵起家','Local militia','指杭州临安县，非南宋都城之名。','The county, not the later name of the Song capital.',['唐末早年','Early career']],
     [896,'越州','平董昌后受命','After Dong Chang','兼领两镇，越州称东府。','Yue became the eastern headquarters.',['平董昌后','After Dong Chang']],
     [907,'杭州','受封吴越王','King of Wuyue','后梁封钱镠为吴越王，标统治中心。','Seat of his government.',true],
     [910,'杭州','始筑捍海塘','Building a sea wall','钱塘江岸工程，未定位单根桩柱。','Approximate stretch of the Qiantang bank.',true],
     [932,'杭州','吴越传位','Succession','钱镠卒，钱元瓘继位。','His son succeeded him.']],
    [910,'政','潮水先遇到什么','What met the tide first?','开平四年八月 · 杭州','Kaiping 4','《十国春秋》在记石塘之后，特意补记塘外还有十多行木柱，用来减缓水势。若从水面朝岸上看，先迎潮的是一排排柱子，后面才是塘身。后世的射潮故事容易记住，木柱的位置却更能说明筑塘者如何对付江潮。','Beyond the stone wall stood more than ten rows of piles to break the force of the water. Seen from the river, the defences began well before the wall.',trad('十國春秋/卷078')]);
  const yongling='永陵王建像_2024-05-25_01.jpg';
  person('wangjianshu','王建','Wang Jian of Shu','wudai',[847,918],'前蜀高祖 · 字光图','Founder of Former Shu',['前蜀高祖','王光图'],newFive(63),'《新五代史·前蜀世家》',chronicle(266),
    '王建早年从军，曾随唐僖宗奔走。进入四川后，他先在阆州一带扩充兵力，继而夺取成都、兼并东川。唐亡后在成都称帝，国号蜀，史称前蜀。他任用韦庄等文士，成都成为唐末士人流寓与出仕的重要去处。',
    'A former imperial escort, Wang secured Chengdu and extended his power east. He founded Former Shu in 907 and employed scholars including Wei Zhuang.',
    '两位王建如何区分？','本条是葬在成都永陵的前蜀皇帝。唐代诗人王建另有其人。头像取自永陵石像照片，不能据此认定其真实容貌。','This is the ruler buried at Yongling, not the Tang poet. The portrait is a detail of a funerary sculpture.',
    {...print(yongling,253,48,278,809,1078),attribution:'Kcx36 · CC BY-SA 4.0'},
    [[887,'阆州','扩充军力','Building a force','攻取阆州，进逼利州。','Wang took Langzhou before pressing north.',['入蜀初期','Early campaigns']],
     [891,'成都','据成都','Taking Chengdu','取得西川，受唐廷任命。','He took Chengdu and received Tang office.'],
     [897,'梓州','兼并东川','Taking Dongchuan','唐廷派李洵、韦庄宣谕，未能止战。','Envoys including Wei Zhuang failed to halt the war.',true],
     [907,'成都','建立前蜀','Founding Former Shu','在成都称帝，次年改元武成。','He took the throne and changed era the next year.']],
    [897,'史','来劝停战的韦庄，后来为何留在蜀中','The envoy who returned','乾宁四年 · 两川之争','Qianning 4','在韦庄成为王建幕僚之前，他先以唐廷使者的身份出现。朝廷要王建停止进攻东川，王建拒不奉诏，梓州最终失守。十年后王建称帝，韦庄已在他身边。把两人的履历对在一起，能看出文士所服务的朝廷怎样从长安转到了成都。','Wei first appeared as an envoy charged with stopping Wang. Ten years later he served the new court. Their careers trace the movement of official talent from Chang’an to Chengdu.']);
  person('mengchang','孟昶','Meng Chang','wudai',[919,965],'后蜀后主 · 孟知祥之子','Last ruler of Later Shu',['后蜀后主'],newFive(64),'《新五代史·后蜀世家》',trad('花間集'),
    '孟昶在父亲孟知祥去世后继承蜀地，沿用明德年号，后来改元广政。后蜀长期据有成都，赵崇祚所编《花间集》在这一时期问世。宋军分路入蜀，剑门和夔州方向接连失利，孟昶在成都请降，被送往开封，不久去世。',
    'Meng succeeded his father in Chengdu. The anthology Among the Flowers appeared in his reign. Defeats on two fronts led to his surrender and removal to Kaifeng.',
    '为什么在孟昶卡片里读韦庄？','《花间集》收录前代词人。欧阳炯的序署后蜀广政三年，韦庄那时早已去世。本篇按编选史定位，作者仍是韦庄。','Ouyang Jiong dated his preface to 940, long after Wei died. The date belongs to the anthology, not the lyric.',fiveArt(0),
    [[934,'成都','继承后蜀','Succession','孟知祥卒，孟昶继位。','He succeeded Meng Zhixiang.'],
     [940,'成都','花间集作序','Anthology preface','标后蜀文化中心，非韦庄填词地。','Cultural centre, not a composition site.',true],
     [965,'剑门','剑门防线','Jianmen front','孟昶派太子出守，标战场方向。','The crown prince was sent here.',true],
     [965,'成都','奉表请降','Surrender','李昊草降表，后蜀亡。','Li Hao drafted the submission.'],
     [965,'开封','入宋','At the Song court','入宋后封秦国公，不久去世。','He died soon after arrival.']],
    [940,'诗','菩萨蛮·人人尽说江南好','Pusaman · Everyone Praises Jiangnan','韦庄 · 《花间集》序年','Wei Zhuang · anthology date','先听旁人说江南好，接着是船上听雨的人自己看见的春水和酒家。直到结尾，劝人留下的理由才变成一件难以说出的心事。若故乡已经回不得，眼前越是美好，回乡二字便越让人难受。此词收入《花间集》韦庄名下。','Praise of Jiangnan gives way to rain heard from a boat. Only at the end does staying sound like a defence against the pain of going home. The anthology names Wei Zhuang.',trad('花間集'),null,['广政三年作序','Preface of 940']]);
  addChapter('mengchang',[965,'史','两次亡国，同一位执笔人','Two surrenders, one writer','乾德三年 · 成都','Chengdu in 965','宋军沿两条路线入蜀，剑门一线失守，长江上游的夔州也守不住了。孟昶命李昊起草降表。《新五代史》特意回溯四十年前，前蜀王衍降后唐时，执笔的也是李昊。都城仍在成都，草拟文书的人还在，落款的皇帝却换了一家。','Li Hao drafted the submission to Song in 965. He had done the same for Wang Yan in 925. The two courts shared a capital and, in defeat, a writer.',null,'成都']);

  path('金陵城里读南唐','Reading Southern Tang','从徐知诰改姓建国，读到李璟迁往南都。其间穿插君臣各两首词。史书记下他们如何谈词，词里的小楼、池塘却未必能在宫城中指认。','Read four lyrics alongside the rise of Southern Tang and its move to Nanchang. Court anecdotes cannot locate the gardens in the poems.');
  const luTang=n=>wiki('陸氏南唐書/卷'+n);
  const lyrics889=wiki('全唐詩/卷889');
  person('libian','李昪','Li Bian','wudai',[889,943],'南唐烈祖 · 曾名徐知诰','Founder of Southern Tang',['徐知诰','徐诰','南唐烈祖'],luTang('01'),'陆游《南唐书·烈祖本纪》',newFive(62),
    '李昪幼年流离，成为徐温养子，名徐知诰。他在升州、润州任职，广陵发生变乱时迅速渡江掌握吴国政务。后来出镇金陵，受吴帝禅让，建国号齐，继而恢复李姓，改国号唐。史家为区别于此前的唐朝，称之为南唐。',
    'Adopted by Xu Wen, Xu Zhigao took control in Guangling. He accepted the Wu throne at Jinling, named the state Qi, then restored his Li surname and called the state Tang.',
    '937年国号就叫唐吗？','两部史书都记有先齐后唐的过程。这里用南唐作为检索名称，在年谱里保留称齐、复姓的先后。','Southern Tang is a retrospective label. The chronology preserves the earlier name Qi.',fiveArt(1),
    [[917,'润州','镇守江南','At Runzhou','徐温移治后，徐知诰任润州团练使。','He took office across the river from Guangling.'],
     [918,'广陵','渡江定乱','Crossing the river','徐知训被杀，徐知诰入广陵。','He entered after Xu Zhixun was killed.'],
     [937,'金陵','受禅建齐','Founding Qi','受吴禅，国号齐。','He succeeded Wu and named his state Qi.'],
     [939,'金陵','恢复李姓','Restoring the Li surname','恢复李姓，改国号唐。','His state became Tang.'],
     [940,'金陵','农时停役','Pausing construction','诏罢营造力役，避免妨碍农时。','An order suspended construction labour.',true]],
    [939,'史','徐知诰怎样变成李昪','From Xu Zhigao to Li Bian','昇元三年 · 姓氏与国号','Shengyuan 3','徐温的养子靠徐氏的权力进入吴国中枢，取代吴国时却先用了齐这个国号。后来徐家诸子上表请求他恢复李姓，朝廷又讨论祖先应当怎样祭祀。史书还写他自认出自唐室。族谱上的主张与可以核实的改姓、改号，需要分开看。','A change of surname required negotiations about ancestral rites. The court’s claim of descent from Tang royalty is distinct from the documented change of name.']);
  addChapter('libian',[940,'政','春天到了，先把工役停下','A pause for planting','昇元四年二月 · 力役','Spring labour','陆游在这一年二月记下一道很短的诏令，暂停营造征发的劳役，以免耽误农时。宫室和城墙的工地要人，春耕也要人，两处要的可能就是同一双手。这条记载说明停役的缘由，至于执行到哪些县、停了多少天，不能从原文中读出。','The order paused construction labour so that it would not interfere with farming. It gives a reason but no county list or duration.']);
  person('lijingnt','李璟','Li Jing of Southern Tang','wudai',[916,961],'南唐中主 · 字伯玉','Second ruler of Southern Tang',['李景通','李景','南唐元宗','南唐中主'],newFive(62),'《新五代史·南唐世家》',wiki('十國春秋/卷016'),
    '李璟继承父亲李昪的政权。南唐一度向闽、楚扩张，却没能长期控制新取之地。后周世宗南征，李璟献出江北余地，去帝号称国主。晚年迁往南都，留下太子李从嘉在金陵监国。父子二人的词后来合编为《南唐二主词》。',
    'Li expanded into Min and Chu but lost the lands north of the Yangtze to Zhou. He moved to Nanchang, leaving his son in Jinling. Their lyrics circulated together.',
    '李璟去世时多大？','《新五代史·南唐世家》正文作六十四岁，《十国春秋·元宗本纪》作四十六岁。这里按后者推算生年，标作约916年。','One text gives 64, another 46. The approximate birth year follows the latter traditional age.',court('160.jpg',42,37,257,330,440),
    [[943,'金陵','继位','Accession','李昪去世，李璟继位。','He succeeded his father.'],
     [945,'金陵','春恨词合读','A lyric of spring','借南唐都城读词，作地未详。','An editorial pairing with the capital.',['作年未详','Undated lyric']],
     [955,'金陵','秋荷词合读','A lyric of autumn','鸡塞是词中意象，未据此绘制北行路线。','The frontier in the lyric is not a recorded journey.',['作年未详','Undated lyric']],
     [958,'金陵','去帝号称国主','Change of title','奉后周正朔，双方以长江为界。','He adopted the Zhou calendar.'],
     [961,'洪州南都','迁都南昌','Moving to Nanchang','太子留守金陵，李璟在南都去世。','His heir stayed in Jinling.']],
    [958,'政','江北失守后，公文怎样纪年','Whose calendar?','后周显德五年 · 江淮','Xiande 5','从后周军围寿州，到南唐交出江北余地，双方反复遣使。议和之后，李璟去帝号，改称国主，又奉后周正朔。假如把当时的公文摊在地图上，疆界的变化能从州名中读到，两个朝廷地位的变化则写进了日期。','Zhou gained territory and Li relinquished the imperial title. Official dates now followed Zhou, registering the political settlement in a second way.'],['约916—961，生年有异说','c. 916–961, disputed']);
  addChapter('lijingnt',[945,'诗','摊破浣溪沙·手卷真珠上玉钩','Drawing up the pearl curtain','《全唐诗》卷八八九 · 署李璟','Ascribed to Li Jing','手把珠帘卷上去，视线本可以伸向远处，春恨却还锁在楼中。花落无人作主，青鸟也没送来消息。到了结尾，读者终于越过重楼看见江水，所等的人仍未出现。这里依《全唐诗》所署，另有归于李煜的说法。','Raising the curtain opens the view without releasing the sorrow. The scene finally reaches the river, but the awaited person never appears. Attribution follows the anthology.',lyrics889]);
  addChapter('lijingnt',[955,'诗','摊破浣溪沙·菡萏香销翠叶残','When the lotus scent fades','残荷与远梦 · 作年未详','An undated autumn lyric','上片写荷花，香先散了，叶也残了，最后才落到看花的人。下片把很远的边塞和眼前的小楼放在相邻两句里。梦醒只要一瞬，笙声却吹了许久。一个远字，一个寒字，分别写出了距离和时间。','A fading lotus gives way to its observer. A distant frontier and a small tower occupy adjacent lines. Waking takes an instant while the music lingers.',lyrics889]);
  person('fengyansi','冯延巳','Feng Yansi','wudai',[903,960],'字正中 · 一名延嗣','Zhengzhong of Guangling',['冯正中','冯延嗣'],luTang(11),'陆游《南唐书·冯延巳传》',newFive(62),
    '冯延巳是广陵人，在李璟尚未即位时就任掌书记。李璟继位后，他屡次入相，又曾出任抚州节度使。南唐在湖南用兵受挫、江北失地，他的政见受到批评。词作传有《阳春集》，善写春日里反复袭来的惆怅。',
    'Feng served Li Jing before his accession and later held high office. His advocacy of military ventures drew criticism. His lyrics dwell on the persistence of feeling.',
    '一池春水能在宫里找到吗？','陆游记李璟在宴中拿词句打趣，冯延巳以李璟词作回应。这则记载能帮助合读两首词，不能给池塘定位或给作品定年。','Lu You recounts an exchange about the two lyrics. It dates neither composition nor the pool.',fiveArt(2),
    [[946,'金陵','入相','Becoming chancellor','保大四年同平章事。','He entered the chancellery.'],
     [947,'抚州','出镇抚州','Provincial command','本传记拜抚州节度使，后因母丧去镇。','He left office on his mother’s death.',['首次罢相后','After his first dismissal']],
     [948,'金陵','春水词合读','The spring pool','借君臣谈词故事合读。','Linked by a court anecdote.',['作年未详','Undated lyric']],
     [953,'金陵','闲情词合读','Recurring sorrow','以仕宦地为阅读背景，桥址不详。','The bridge cannot be identified.',['作年未详','Undated lyric']],
     [958,'金陵','江北失地后罢相','Dismissal','本传把罢相与周军南下相连。','The biography links dismissal to the loss of Jiangbei.']],
    [948,'诗','谒金门·风乍起','A sudden breeze','与李璟秋荷词合读','Read with Li Jing','风吹出涟漪，人却装作闲散，逗鸳鸯、揉花蕊、靠栏杆。等到发钗斜坠，才知道她站了多久。结尾听见的是喜鹊，抬头的一刻，词便停住。人来没来，读者跟她一样还不知道。','Ripples give way to small gestures. A slipping hairpin measures the wait. A magpie sounds, she looks up, and the lyric ends before an arrival can be confirmed.',trad('謁金門_(馮延巳)')]);
  addChapter('fengyansi',[953,'诗','鹊踏枝·谁道闲情抛弃久','Who said the sorrow was gone?','小桥新月 · 作年未详','An undated lyric','开头以为旧情已经放下，春天一到又回到原处。下片偏要把它叫作新愁，紧接着却问，既是新的，怎么年年都有？问到这里，词人不再回答。人群散去，风灌满衣袖，一弯新月刚从平林上露出来。','An old feeling returns each spring. Why call it new when it comes every year? A solitary figure on a bridge, wind in the sleeves and a new moon take the place of an answer.',trad('鵲踏枝_(馮延巳)')]);



  // X. Northern Song. Distinguish journeys, policy sites and recalled places.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,songEra:true,
    title:['大宋风华·文治天下与士大夫精神','Song China · civil government and scholar-officials']});
  const songShi=n=>wiki('宋史/卷'+String(n).padStart(3,'0'));
  Object.assign(places,{
    陈桥驿:['Chenqiao',114.46,35.04],采石矶:['Caishi',118.46,31.66],涿州:['Zhuozhou',115.97,39.49],
    幽州城西:['West of Youzhou',116.33,39.93],泰山:['Mount Tai',117.1,36.26],象州:['Xiangzhou, Guangxi',109.7,23.97],
    应天府:['Yingtian (Shangqiu)',115.61,34.38],大名府:['Daming',115.21,36.32],相州:['Xiangzhou (Anyang)',114.35,36.1],
    青州:['Qingzhou',118.48,36.68],郑州:['Zhengzhou',113.66,34.75],渑池:['Mianchi',111.76,34.77],
    筠州:['Junzhou',115.38,28.42],太和县:['Taihe',114.89,26.79],德平镇:['Deping',116.88,37.52],
    黔州:['Qianzhou',108.17,29.3],宜州:['Yizhou',108.65,24.49]
  });
  path('一座浮桥，两场北伐','A bridge and two northern campaigns','从陈桥驿到采石矶，再向北看晋阳和幽州。开国的谋臣、渡江的主帅与亲征的皇帝，各自能调动什么？','Follow a minister, a general and an emperor from Chenqiao to the Yangtze and the northern frontier.');
  person('zhaopu','赵普','Zhao Pu','beisong',[922,992],'字则平 · 宰相','Chancellor',['则平','赵韩王'],songShi(256),'《宋史·赵普传》',songShi(1),
    '后周攻下滁州，赵普以军事判官的身份进入赵匡胤的幕府。陈桥兵变后，他先在枢密院掌军政，继而入相。太祖问怎样结束五代以来的频繁易姓，他把问题引向州镇手中可以自行支配的钱粮和兵力。','A military clerk at Chuzhou, Zhao became a chief adviser on how to curb provincial military power.',
    '谁事先知道兵变？','本传写赵普与后来的太宗入帐报信。卷末史论把二人预知其谋列作推测。把叙事与史家的判断分开，才看得出证据止于何处。','The biography records a report to the commander. The historian only conjectures prior knowledge.',print('宋丞相赵普.jpg',28,233,548,640,869),
    [[956,'滁州','从军幕起步','An army post','后周攻滁州后，范质奏用赵普为军事判官。','Fan Zhi recommended Zhao for a military post.',['后周显德年间','Later Zhou']],
     [960,'陈桥驿','入帐报信','News in camp','据本传，军众拥立赵匡胤，赵普等入告。','Zhao reported the acclamation.'],
     [964,'开封','乾德二年拜相','Appointment','范质等三相同日罢，赵普入相。','Zhao succeeded three outgoing ministers.']],
    [964,'政','节度使靠什么养兵','Who paid provincial armies?','乾德二年 · 由拜相回读建言','Reading back from 964','节度使在本镇收钱粮，再用这些钱粮养自己的兵，朝廷的一纸调令就未必管用。赵普向太祖建议把财赋和精兵逐步收归中央。拜相有确年，这场问答在本传中没有系日，措施也分多年施行。','Control of local revenues sustained regional armies. Zhao urged a gradual transfer of money and troops. The conversation is undated.']);
  person('caobin','曹彬','Cao Bin','beisong',[931,999],'字国华 · 统帅','General',['曹国华'],songShi(258),'《宋史·曹彬传》',songShi(3),
    '曹彬领兵攻南唐，先调战舰，再在采石矶架浮桥，水陆并进围困金陵。李煜出降之后，曹彬派人护送他回宫收拾行装。十一年后北伐，东路军攻入涿州，却在粮运和进退之间陷入困境。','Cao bridged the Yangtze and took Jinling. A later northern campaign foundered on logistics.',
    '攻下涿州为何又退？','本传写军中粮尽，先退雄州取粮，继而再进。两次进军之间夹着一次南撤，单看攻占过哪些城池容易错过这一步。','The army withdrew to Xiongzhou for supplies before advancing again.',print('Cao_Bin_scth.jpg',64,145,280,356,581),
    [[974,'采石矶','浮梁跨江','Pontoon bridge','开宝七年十一月，宋军架浮桥渡兵。','A floating bridge carried troops across.'],
     [975,'金陵','李煜出降','Surrender','宋军入城，南唐后主出降。','Li Yu surrendered.'],
     [986,'涿州','取城与退兵','Advance and retreat','雍熙北伐，曹彬所领东路军再进后败退。','The eastern army retreated in defeat.']],
    [974,'史','把江面变成军路','A road across the river','开宝七年','974','先在地图上找到采石矶，再顺流看金陵。宋军选择在都城上游渡江，把两岸连成一条可以持续过兵的路。南唐派战船逆流来攻，目标正是这座浮桥。曹彬传记架桥，潘美传补上了守桥的一战。','Upstream of Jinling, the bridge kept troops moving. Pan Mei’s biography recounts its defence.']);
  person('songtaizong','宋太宗','Emperor Taizong','beisong',[939,997],'赵炅 · 北宋第二帝','Zhao Jiong',['赵炅','赵光义','赵匡义'],songShi(4),'《宋史·太宗本纪》',songShi(5),
    '赵炅即位后，吴越钱俶纳土，北汉刘继元也在晋阳投降。太宗随即移师幽州，企图一举取得燕地，却在高梁河败退。从汴京出发的同一场亲征，前半程结束了北汉，后半程留下宋辽长期对峙的边界问题。','After the submission of Wuyue, Taizong conquered Northern Han but failed to take Youzhou.',
    '灭北汉就收回燕云了吗？','北汉的都城在今天太原附近。幽州在今天北京一带，当时由契丹控制。两地的对手与补给线路都不同。','Jinyang and Youzhou had different defenders and supply lines.',court('22.jpg',35,4,49,120,188),
    [[976,'开封','继承帝位','Accession','太祖去世，晋王即位。','The prince of Jin succeeded Taizu.'],
     [978,'开封','吴越纳土','Wuyue submits','钱俶献所辖州县。','Qian Chu surrendered his territory.'],
     [979,'晋阳','北汉降宋','Northern Han submits','太平兴国四年，刘继元降。','Liu Jiyuan surrendered.'],
     [979,'幽州城西','高梁河失利','Defeat at Gaoliang','围幽州未下，辽援军到来，宋军败还。图示战区。','Liao reinforcements broke the siege. Approximate area.']],
    [979,'史','胜利之后还走多远','How far after victory?','太平兴国四年','979','五月北汉降，七月宋军在幽州城外败退。沿地图量一量两座城之间的距离，能看到士卒在攻城之后还要向东北转进。六年多以后，宋廷再度组织北伐，曹彬的东路军又遇到远距离运粮的难题。','In two lunar months the army moved from victory at Jinyang to defeat near Youzhou. Supply would matter again in 986.',null,'幽州城西']);

  path('澶州河上，汴京席间','Across the river at Chanzhou','真宗过河，曹利用往返两军。沿着同一朝代的另一条路，读晏殊从殿试到执政的经历，再听两阕小令。','From negotiations on the Yellow River to the examination hall and two lyrics by Yan Shu.');
  person('songzhenzong','宋真宗','Emperor Zhenzong','beisong',[968,1022],'赵恒 · 北宋第三帝','Zhao Heng',['赵恒','赵德昌'],songShi(7),'《宋史·真宗本纪》',songShi(6),
    '赵恒即位后，宋辽在河北反复交兵。景德元年契丹军抵澶州，真宗亲临前线，渡黄河到北城。双方议定罢兵后，朝廷又把大批人力物力用于礼仪。大中祥符元年，他率百官东行，登泰山封禅。','Zhenzong crossed the Yellow River at Chanzhou. After peace with Liao he travelled east for the rites at Mount Tai.',
    '盟约该标哪一年？','本纪按景德元年记亲征和议和，岁末十二月已经跨到公元1005年初。地图以亲征发端的1004年串起全过程。','The campaign began in 1004. The last lunar month extended into early 1005.',court('23.jpg',104,30,128,330,488),
    [[997,'开封','太子即位','Accession','太宗去世，太子赵恒即位。','Zhao Heng succeeded Taizong.'],
     [1004,'澶州','渡河至北城','Across the river','景德元年冬，真宗渡河，登北城门楼。','Zhenzong reached the northern defences.'],
     [1008,'泰山','东行封禅','Imperial rites','大中祥符元年，真宗东封泰山。','The emperor performed the rites at Mount Tai.']],
    [1004,'史','皇帝站在黄河哪一岸','On which bank?','景德元年冬','Winter campaign of 1004','澶州分南北两城。黄河既能阻挡来军，也把北城守军隔在河的另一边。本纪特意记下渡河和登楼两步。寇准所坚持的亲征，到这里成了城下士兵抬头就能看见的事情。','The river protected the south but isolated the northern garrison. Crossing made the emperor visible to the defenders.']);
  person('caoliyong','曹利用','Cao Liyong','beisong',[1004,1029],'字用之 · 宋辽议和使臣','Envoy',['用之'],songShi(290),'《宋史·曹利用传》','https://www.guoxuedashi.com/renwu/13110r/',
    '曹利用以武职在真宗行在奏事，恰逢朝廷选使，受命到契丹军中议和。他两度出使，坚持不交关南之地。后来奉命南下平定宜州兵变，入掌枢密院。晚年因侄儿曹汭案遭贬，押送途中死于襄阳驿。','An officer sent twice to negotiate with Liao, Cao later led the military council and died on the way to exile.',
    '地图从哪一年开始？','《宋史》本传未载生年，另有生于971年一说，暂不据此推算年龄。第一站取本传明确记年的出使。末站取押送途中实际到达的襄阳，房州只是安置诏令指定的目的地。','The Song History gives no birth year. The proposed date 971 is uncertain. He died at Xiangyang.',{sheet:10,crop:[0,0,512,512,512]},
    [[1004,'澶州','往返议和','Two missions','地图标示澶州战区，契丹营帐的位置未作精确定位。','The pin marks the front, not the exact camp.',true],
     [1007,'象州','解象州之围','Relief of Xiangzhou','景德四年，曹利用等在象州击败兵变部众。','Cao helped defeat the mutineers.'],
     [1014,'开封','入枢密院','Military council','大中祥符七年，拜枢密副使。','Cao became deputy military commissioner.'],
     [1029,'襄阳','未抵房州','Short of Fangzhou','贬往房州，行至襄阳驿而死。','He died en route to exile.']],
    [1004,'政','关南土地与雄州交割','Land or annual payments','景德元年十二月 · 议和','Final lunar month of Jingde 1','契丹方面提出关南土地的旧账。曹利用坚持不许割地，谈判转向岁给财物。誓书把数目与交割办法一并写下，每年绢二十万匹、银十万两，送到雄州交割。谈判在澶州前线，日后交割另有地点。','The agreement substituted annual deliveries at Xiongzhou for territorial concessions. The negotiations took place near Chanzhou.','https://www.shidianguji.com/mid-page/7623160344526438446'],['生年待考—1029','Birth uncertain–1029']);
  const songUndated=['作年、作地未详','Date and place unknown'];
  person('yanshu','晏殊','Yan Shu','beisong',[991,1055],'字同叔 · 宰相、词人','Chancellor and lyricist',['晏同叔','晏元献','珠玉词'],songShi(311),'《宋史·晏殊传》',songShi(11),
    '临川人晏殊以神童获荐，复试时遇到练习过的赋题，主动请求换题。后来出知应天府，请范仲淹教授生徒。庆历年间入相，又参与边事和人事决策。他的《珠玉词》把一年中反复出现的景物，写成只属于某个人的一刻。','Yan asked for a new exam topic when he recognised the first. Later he recruited Fan Zhongyan to teach and became chancellor.',
    '小园和西楼在哪里？','两首词都没有提供足以定位的地名。应天府与开封是晏殊任职的地方，借来安排阅读，无法据此认定作词地点。','These two postings are reading anchors. Neither lyric identifies its setting.',historical('Yan_Shu_portrait_with_inscription_(Ming_dynasty)(cropped).png',96,343,380,665,912),
    [[1005,'开封','请换赋题','Another topic','景德二年，晏殊参加考试，赐同进士出身。','Yan received examination status.'],
     [1027,'应天府','延范仲淹讲学','An invitation to teach','应天府在今河南商丘一带。晏殊请范仲淹任教。','Yan invited Fan to teach in present-day Shangqiu.',['天圣年间','Tiansheng era']],
     [1042,'开封','加平章事','Higher office','庆历二年，晏殊加平章事，次年兼枢密使。','Yan gained the title of chief minister.']],
    [1027,'诗','浣溪沙·一曲新词酒一杯','Wine and a new song','《珠玉词》 · 应天府任上合读','Paired with Yingtian','新词才唱起，听曲的人却想到了去年。上片问夕阳什么时候回来，下片让一只燕子试着回答。燕子回来了，偏偏又不能认准是不是去年那一只。结尾的人还在走，脚下却只有小园里那一段路。','The returning swallow almost answers the question about time. Recognition falters as the walker circles the garden.','浣溪沙_(晏殊)',null,songUndated]);
  addChapter('yanshu',[1042,'诗','清平乐·红笺小字','A red letter','《珠玉词》 · 汴京仕履合读','Paired with Kaifeng','写信只用两句，余下六句都在写信送不出去。上片视线一上一下，雁在天，鱼在水。下片把远山拉到帘钩跟前，偏偏最想见的人仍然无处可寻。最后让水流出画面，楼上的人还停在原地。','The letter is ready, but its messengers are beyond reach. Water moves on while the writer remains.','清平樂_(晏殊)',null,songUndated]);

  path('庆历年间，谁来做官','Who should govern?','从仁宗的兴学诏读到韩琦的地方奏疏、富弼的救灾办法。看朝廷如何选官，也看选出来的人怎样办事。','Schools, objections from the provinces and a plan for flood relief put public service to the test.');
  person('songrenzong','宋仁宗','Emperor Renzong','beisong',[1010,1063],'赵祯 · 北宋第四帝','Zhao Zhen',['赵祯','赵受益'],songShi(11),'《宋史·仁宗本纪》',songShi(9),
    '赵祯少年即位，刘太后临朝，太后去世后亲政。西北战事吃紧，朝廷既要筹措军费，又要寻找能任边事的官员。庆历三年，他起用韩琦、范仲淹、富弼等人。地方学校、科举和官员考核，接连进入朝议。','After a regency, Renzong faced frontier wars and brought officials with military and diplomatic experience into government.',
    '同在开封，地图还能读什么？','沿年谱逐站读诏令。同一座都城，庆历三年调人入朝，四年诏令兴学，五年几位主持改革的大臣先后罢职。','Read successive changes in appointment, schooling and dismissal at one capital.',court('24.jpg',68,6,104,250,373),
    [[1022,'开封','即位与听政','Regency','真宗去世，仁宗即位，刘太后临朝。','Empress Dowager Liu governed.'],
     [1033,'开封','亲政','Personal rule','明道二年，刘太后去世，仁宗亲政。','The regency ended.'],
     [1043,'开封','庆历用人','New appointments','范仲淹任参知政事，韩琦、富弼先后任枢密副使。','Fan, Han and Fu held high office.'],
     [1044,'开封','诏州县立学','Local schools','庆历四年，诏令州县立学，更定科举法。','The court ordered schools and examination changes.'],
     [1045,'开封','执政去留','Departures','范仲淹、富弼、杜衍、韩琦相继罢去朝职。','Several ministers left office.']],
    [1044,'政','考场之前，先有学校','Before the examination','庆历四年三月','Third lunar month, 1044','一张试卷能选出善于作文的人，怎样看出他平时的学问和操行？庆历兴学把地方学校与应举资格联系起来，让考官有机会看到临场文章以外的记录。诏书从开封发出，各地筹师资、建学舍另有自己的进度。','Linking eligibility to study at local schools offered evidence beyond the examination paper. Schools took time to establish.',songShi(155)]);
  places.秦州=['Qinzhou',105.72,34.58];
  person('hanqi','韩琦','Han Qi','beisong',[1008,1075],'字稚圭 · 宰相','Chancellor',['韩魏公','韩稚圭'],songShi(312),'《宋史·韩琦传》',songShi(176),
    '韩琦早年参与陕西军务，好水川兵败后上章自劾。庆历年间与范仲淹先后进入枢密院，后来历事仁宗、英宗、神宗三朝。离开中枢后，他在大名府看到青苗钱下到州县的情形，又把地方的异议写回朝廷。','Han accepted responsibility for a frontier defeat. Later, as a former chancellor governing Daming, he challenged the crop loans.',
    '为何不把韩琦画在好水川？','领兵深入的是任福。韩琦向他发出军令，败后自劾，降官知秦州。地图标秦州任命，避免把发令者画进战阵。','Ren Fu led the troops in battle. Qinzhou marks Han’s subsequent appointment.',print('宋韩魏公琦.jpg',94,210,288,400,550),
    [[1041,'秦州','败后自劾','After defeat','好水川兵败后，韩琦降官知秦州。','Han received a reduced rank and a new posting.',true],
     [1043,'开封','枢密副使','Military council','庆历三年，韩琦与范仲淹同授枢密副使。','Han and Fan were appointed together.'],
     [1070,'大名府','论青苗钱','A memorial on loans','这里是北宋的北京，今河北大名一带。','Daming was Song’s northern capital.'],
     [1073,'相州','还判相州','Back in Xiangzhou','熙宁六年，回到家乡相州任职。','Han returned to his home prefecture.']],
    [1070,'政','常平仓的钱还能买粮吗','What can the granary still buy?','熙宁三年 · 判大名府','Daming, 1070','韩琦追问一笔钱的两种用途。谷贱时常平仓要动用本钱买粮，等到谷贵再卖给百姓。若把现钱尽数贷出，到秋收时拿什么去买粮？把这篇奏疏与神宗朝推行青苗的初衷对读，就能听见地方官的账怎么算。','Money lent in spring could be unavailable for buying grain at harvest. Han asked how one reserve could serve both purposes.',songShi(176)]);
  person('fubi','富弼','Fu Bi','beisong',[1004,1083],'字彦国 · 使臣、宰相','Envoy and chancellor',['富彦国','富郑公'],songShi(313),'《宋史·富弼传》',songShi(11),
    '富弼在宋夏交兵之际两度出使契丹，力争不割关南土地。回朝后进入枢密院，与范仲淹等推行新政。离开朝廷，出知郓州，后移青州。河北水灾，大批流民向东求食，他调用公私房舍，把人分散安顿下来。','Fu negotiated with Liao and joined the military council. At Qingzhou he arranged shelter for displaced families.',
    '出使途中在哪里见到辽主？','本传详记双方言辞，这里只标宋廷派遣使者的开封。没有把辽朝某一座都城直接当作谈判地点。','Kaifeng marks the dispatch of the mission. The exact meeting place is left open.',print('富彥國像.jpg',54,136,261,393,591),
    [[1042,'开封','两使契丹','Two missions','庆历二年，宋廷两度遣富弼出使。','The court sent Fu twice.',true],
     [1043,'开封','参与新政','Reform','庆历三年八月，授枢密副使。','Fu joined the military council.'],
     [1045,'郓州','出守郓州','A provincial post','离开中枢，出知郓州。','Fu left central government.'],
     [1048,'青州','分地安置灾民','Distributed relief','河北水灾，流民入境。青州为施政中心。','Qingzhou was the administrative centre for relief.',['知青州时','While governing Qingzhou']]],
    [1042,'政','国书上的一个字','One word in a treaty','庆历二年','1042','辽方重新提出土地要求，宋廷愿意增加岁币。再度出使时，争论细到国书里该用哪个动词。富弼反对把给付写成下对上的进献。钱物的数目可以清点，这次用的字却可能成为日后交往的先例。','Fu contested verbs that implied tribute. Wording could set a diplomatic precedent long after the payments were agreed.']);
  addChapter('fubi',[1048,'政','一处施粥，还是分散安置','Where would families get firewood?','知青州时','Qingzhou relief','把人都聚到一处，锅里有米，附近的柴和水却很快不够。富弼找来官舍和民房分头安置，让待缺官员就地管粮，又允许灾民取用山林池泽的物产。等到来年麦熟，再按回乡路程远近发给口粮。','Scattered housing shared access to water and fuel. When the wheat ripened, families received travel rations according to distance.']);

  path('新法与旧游，士人的两封信','Loans, letters and memories','在开封读青苗之议，到郑州读苏氏兄弟的唱和，再到德平读黄庭坚寄给南方故人的诗。每一封信都有自己的距离。','Read debates in Kaifeng, an exchange between the Su brothers and a poem sent south from Deping.');
  person('songshenzong','宋神宗','Emperor Shenzong','beisong',[1048,1085],'赵顼 · 北宋第六帝','Zhao Xu',['赵顼','赵仲针'],songShi(14),'《宋史·神宗本纪》',songShi(176),
    '赵顼继承英宗的皇位，起用王安石，与陈升之等筹议新法。各地官仓积存的钱谷怎样使用，成为变法之初的一道难题。大名府的韩琦把异议写成奏疏，神宗又拿给宰臣看。沿着奏疏传递的方向，可以读到新法的来回讨论。','Shenzong backed Wang Anshi. Officials debated how to use granary reserves, and the emperor put Han Qi’s objections to his ministers.',
    '两位政见不同的大臣能否同时读？','变法期间，司马光仍在编修《资治通鉴》。洛阳的书局和开封的朝廷处在同一个时代，图中洛阳仅指修书地。','Sima Guang continued to compile history at Luoyang. The emperor is not placed there.',court('26.jpg',75,20,102,250,378),
    [[1067,'开封','英宗之后','Accession','治平四年，赵顼即位。','Zhao Xu succeeded Yingzong.'],
     [1069,'开封','设置条例司','Reform office','陈升之、王安石主持制置三司条例司，议行新法。','Chen and Wang led the new commission.'],
     [1070,'开封','出示韩琦奏疏','An objection reaches court','韩琦从大名府上疏，神宗出示宰臣。','Han’s objections reached the ministers.'],
     [1084,'洛阳','《资治通鉴》书成','A history completed','元丰七年，司马光进呈全书。标修书地，非神宗行程。','Site of compilation, not an imperial visit.',true]],
    [1069,'政','春天借钱，到哪一天还','A loan before harvest','熙宁二年 · 青苗法','Crop loans, 1069','旧粮快吃完，新谷还在田里，农家最容易被迫借高利贷。条例司提议动用常平、广惠仓钱谷，按农时借出，随夏秋税归还。本意是让农户有别的选择。若地方官要靠放贷数目显示政绩，借不借还能由农户自己决定吗？','Public credit repayable with seasonal taxes was intended to ease dependence on costly loans. Lending targets put voluntary participation at risk.',songShi(176)]);
  addChapter('songshenzong',[1084,'史','递到御前的十九年','Nineteen years in the making','元丰七年十二月 · 以宋纪年','Last lunar month of Yuanfeng 7','司马光将分散在不同史书里的事重新排进同一条年月线。随正文送上的还有《目录》和《考异》，一部便于查找，一部说明史料冲突时如何取舍。读地图时也可以这样追问，同一年两个人的故事凭什么连在一起？','The chronicle came with an index and a record of disagreements between sources. Both help a reader reconstruct the compiler’s choices.','資治通鑑']);
  person('suzhe','苏辙','Su Zhe','beisong',[1039,1112],'字子由 · 文学家、谏臣','Writer and official',['苏子由','颍滨遗老','栾城集'],songShi(339),'《宋史·苏辙传》',songShi(176),
    '苏辙与兄长苏轼同年登进士第。兄长赴凤翔，他送到郑州，回程写诗忆及两人从前在渑池的题壁。熙宁初进入条例司，王安石请他细读青苗方案，他追问钱从官府到百姓手中会经过多少人。后来又受兄长诗案牵连，贬往筠州。','Su passed the examinations with his brother. A poet of parting, he also questioned how the new rural loans would be administered.',
    '同一首诗为什么有两处地名？','郑州是这次分别的地方，渑池是兄弟曾经同宿题壁的地方。两诗在同一页依次列出，先读弟弟的设想，再看哥哥如何接过韵脚。','Zhengzhou is the parting. Mianchi is a shared memory. The younger brother’s poem comes first.',print('宋门下侍郎苏文定公辙.jpg',28,160,322,400,553),
    [[1057,'开封','兄弟同榜','Two graduates','嘉祐二年，与苏轼同登进士第。','Both brothers passed.'],
     [1061,'郑州','送兄西行','Parting','苏轼赴凤翔，苏辙从郑州折回京师。','Su Zhe turned back here.'],
     [1061,'渑池','诗中旧游','A remembered stay','两诗追忆昔日僧房题壁。此点只标所忆之地。','Recalled in both poems, not a new visit.',true],
     [1069,'开封','在条例司议青苗','Debating loans','任条例司检详文字，向王安石陈述疑虑。','Su raised objections with Wang.'],
     [1079,'筠州','谪监盐酒税','A demotion','受苏轼诗案牵连，谪监筠州盐酒税。标贬命所指。','Destination of a demotion after his brother’s trial.',true]],
    [1061,'诗','怀渑池寄子瞻兄','Remembering Mianchi','嘉祐六年 · 原唱与和诗','1061 · Poem and reply','弟弟把雪泥写成行路的难处，哥哥却从泥里看到了飞鸿留下的趾印。读到第三联，弟弟还在问旧题，哥哥已经告诉他墙坏了。两首诗依次押泥、西、题、嘶四个韵脚。末尾遥相呼应的是两声嘶鸣，一声来自诗中的骓马，一声来自哥哥记忆里的驴。','The same four rhyme words return. Mud becomes a trace of passage, the inscribed wall has crumbled, and an old donkey answers a horse in the first poem.','懷澠池寄子瞻兄','郑州']);
  addChapter('suzhe',[1069,'政','从借钱到催钱','Who collects the debt?','熙宁二年 · 条例司','The commission, 1069','王安石把青苗方案交给苏辙，邀他直言。苏辙先看发钱的胥吏能否经得住诱惑，再看借钱的人到期还不上怎么办。若催收最终要靠鞭打，救急的好意便会在最后一步伤人。这是议法时的风险预判。','Su considered opportunities for clerks to abuse funds and the threat of violent collection. These were prospective risks.']);
  person('huangtingjian','黄庭坚','Huang Tingjian','beisong',[1045,1105],'字鲁直 · 诗人、书法家','Poet and calligrapher',['黄鲁直','山谷道人','涪翁'],songShi(444),'《宋史·黄庭坚传》','寄黃幾復',
    '黄庭坚在江西太和做县令，公务稍歇便登临快阁。后来身在山东德平，写诗遥寄岭南的黄几复。入朝参与修撰《神宗实录》，又因修史受到追问，贬往黔州。晚年再遭贬逐，在宜州去世。','A magistrate in Taihe and poet in Deping, Huang faced exile after an inquiry into the official record of Shenzong.',
    '寄诗要标寄出地还是收信地？','《寄黄几复》题下注明乙丑年德平镇作。诗的最后一联是想象友人读书的样子，不能据此给黄庭坚添一段岭南行程。','The heading names Deping. The final scene of the friend reading in the south is imagined.',print('黄庭坚.jpg',5,266,665,734,1023),
    [[1082,'太和县','登快阁','At Kuai Pavilion','太和即今江西泰和。此诗系年从通行编年。','Present-day Taihe, Jiangxi. Conventional dating.'],
     [1085,'德平镇','寄诗岭南','A poem sent south','题下注乙丑年德平镇作，德平在今山东临邑一带。','The heading identifies Deping, Shandong.'],
     [1095,'黔州','因修史遭贬','Exile','因《神宗实录》案，贬涪州别驾，黔州安置。','An inquiry into the Veritable Records led to exile.'],
     [1105,'宜州','卒于贬所','Death in exile','崇宁四年卒于宜州。','Huang died in Yizhou.']],
    [1082,'诗','登快阁','At Kuai Pavilion','元丰五年 · 太和','Taihe, 1082','开头的县令刚从案牍里抽身，登楼后连句子的空间都变了。落叶让远山显出来，月光把江水照成一道。到结尾，眼前的江面已经容得下一艘想象中的归船，人在阁上，笛声却像从很远的地方传来。','As the leaves fall, the view expands. The river becomes a route for an imagined voyage home.','登快閣']);
  addChapter('huangtingjian',[1085,'诗','寄黄几复','To Huang Jifu','元丰八年 · 德平镇','Deping, 1085','把第二联上下两行并排读。上句只有一次相聚，下句一下铺开十年。两行都省去动作，只让花、风、酒和雨夜的灯相对。结尾再越过千里，替远方的朋友添上白发和隔溪传来的猿声。','One meeting is set against ten years of separation. Images do the work of verbs until imagination reaches the distant reader.','寄黃幾復']);


  // XI. Regnal years follow the Chinese annals. Literary settings and military reports may be event-only.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,jingkang:true,
    title:['靖康之变·山河破碎与南宋风骨','The Jingkang crisis · lives across a divided realm']});
  const southArt=(x,y)=>({sheet:11,crop:[627*x,627*y,627,1254,1254]});
  Object.assign(places,{
    平江府:['Pingjiang',120.62,31.31],五国城:['Wuguocheng',129.56,46.32],青城金营:['Jin camp at Qingcheng',114.33,34.74],
    磁州:['Cizhou',114.37,36.36],临安府:['Lin’an (Hangzhou)',120.17,30.24],潭州:['Tanzhou',112.97,28.19],
    岳阳楼:['Yueyang Tower',113.09,29.38],涟水军:['Lianshui',119.26,33.78],宿州:['Suzhou (Anhui)',116.98,33.64],
    静江府:['Jingjiang',110.29,25.28],洞庭湖:['Dongting Lake',112.87,29.25],金中都:['Jin Zhongdu',116.34,39.87],
    零陵:['Lingling',111.62,26.23],奉新:['Fengxin',115.4,28.69],洪泽渡口一带:['Hongze reach of the Huai',118.73,33.28]
  });
  path('两次围城，谁守汴京','Two sieges of Kaifeng','沿城墙读一次守住的汴京，再到城南读第二次围城之后的朝廷。父子两位皇帝后来一同被押往北方。','Read the first defence on the walls, the second surrender outside the city and the emperors’ exile.');
  person('songhuizong','宋徽宗','Emperor Huizong','beisong',[1082,1135],'赵佶 · 北宋第八帝','Zhao Ji',['赵佶'],songShi(22),'《宋史·徽宗本纪》',songShi(28),
    '端王赵佶在哲宗死后即位。宫廷画院与书画收藏在他手中蔚为大观。宣和年间，朝廷与金相约攻辽，想取回燕地。等到金军转向南下，徽宗传位太子。宣和与靖康之交，他从一国之君变成太上皇，随后又成为俘虏。','An imperial patron of painting, Huizong allied with Jin against Liao. He abdicated as Jin advanced and later died in captivity.',
    '为什么北迁的线只画几站？','《高宗本纪》记建炎四年二帝从韩州迁到五国城，绍兴五年徽宗死在那里。五国城取今黑龙江依兰一带的通说，点位不指囚所遗址。','The annals record relocation in 1130 and death in 1135. The pin near Yilan is approximate.',court('28.jpg',28,17,53,120,206),
    [[1100,'开封','端王即位','Accession','元符三年，哲宗去世，端王即位。','The prince of Duan succeeded Zhezong.'],
     [1126,'开封','传位太子','Abdication','宣和七年十二月，已入公历1126年初，太子赵桓受禅。','The last lunar month of Xuanhe 7 extended into early 1126.'],
     [1127,'开封','被押北行','Captivity','靖康二年，徽宗被金军押离京城。','Jin forces took the former emperor north.'],
     [1130,'五国城','由韩州北迁','Further exile','金人迁二帝至五国城。','Both captives were moved from Hanzhou.'],
     [1135,'五国城','卒于北地','Death in exile','绍兴五年，徽宗死于五国城。','He died in captivity.']],
    [1126,'史','传位诏书上的两个年份','Two dates for one succession','宣和七年十二月','Last lunar month of Xuanhe 7','翻开《宋史》，传位记在宣和七年。按年号对照表查，这一年通常对应1125年。可当年的十二月一直延伸到次年年初。地图把受禅放在1126年，读者点进下一张卡，就能接上钦宗面对的第一次围城。','A lunar year crossed the January boundary. The handover leads straight into the first siege of 1126.',songShi(23)]);
  person('songqinzong','宋钦宗','Emperor Qinzong','beisong',[1100,1156],'赵桓 · 北宋末帝','Zhao Huan',['赵桓'],songShi(23),'《宋史·钦宗本纪》','金史/卷5',
    '赵桓接过皇位时，金军已向黄河逼近。第一次围城，朝中有人主张出走，李纲坚持守城。金军撤去后，割地交涉与太原战事仍在继续。第二次围城，汴京失陷，钦宗出城赴金营，终于被扣，和父亲一同北迁。','Qinzong faced two sieges. After the second he was detained outside Kaifeng and taken north with his father.',
    '钦宗卒年为何取1156年？','《金史·海陵纪》在正隆元年六月记天水郡公赵桓去世。《宋史》卷三十二则记绍兴三十一年（1161）宋廷收到讣告。本卡以金方纪年为据。','The Jin annals date Zhao Huan’s death to 1156. The Southern Song court received the news later.',court('29.jpg',89,76,119,330,562),
    [[1126,'开封','第一次围城','First siege','靖康元年初，起用李纲守城，金军一度退去。','Li Gang organised the defence.'],
     [1127,'青城金营','出城被留','Detained','靖康二年正月，钦宗再赴金营被扣。图示汴京南郊。','He was detained at the camp south of the capital.'],
     [1130,'五国城','与父同迁','Exile with his father','《宋史》卷二十六记二帝同迁。','Both captives were relocated.']],
    [1127,'史','城门到营门','From palace to camp','靖康二年正月','First lunar month of Jingkang 2','外城被攻破之后，宫廷还在运转，朝臣仍在筹措金银。钦宗第一次赴青城后得以回宫，再次出城却被留下。把破城、扣留、废帝和北迁分开，才看得清北宋最后几个月里命令从哪里发出。','After the outer defences fell, court business continued. Qinzong returned from one visit to the camp but was detained on the next.']);
  person('ligang','李纲','Li Gang','beisong',[1083,1140],'字伯纪 · 守城大臣','Minister of defence',['李伯纪','梁溪先生'],songShi(358),'《宋史·李纲传》',songShi(359),
    '李纲曾因京城水灾上疏议政。金兵逼近汴京，他劝钦宗留下，接手城防。一次夜袭失败使他去职，太学生和军民又把他推回守城的位置。高宗即位，李纲赶到应天府入相，议论如何收拾北方，数月间便被罢免。','Li defended Kaifeng during the first siege. Recalled after public protests, he briefly served Gaozong in 1127.',
    '是哪一次围城？','陈东等伏阙请用李纲，发生在第一次围城。第二次城破时李纲已经离开中枢，不能将两场守城合写成他的亲历。','The student petition belongs to the first siege. Li was out of office when the city fell.',print('Li_Kang.jpg',233,0,397,881,1516),
    [[1126,'开封','复掌城防','Reinstatement','陈东等为李纲申辩，朝廷复用。','Petitions secured his reinstatement.'],
     [1127,'应天府','入相议政','Chancellor','建炎元年六月，入见高宗，提出十议。北宋南京在今商丘。','Li presented ten proposals at present-day Shangqiu.'],
     [1132,'潭州','湖广宣抚','Regional command','绍兴二年，以湖广宣抚使兼知潭州。','Li took a regional command at Tanzhou.']],
    [1126,'政','城上缺了一个人','A missing commander','靖康元年 · 城防','Defence of the capital','姚平仲夜袭金营失利，李纲被罢。太学生陈东等到宫门前上书，军民也聚集起来。朝廷再召李纲时，城外的军队还在。守城需要弓弩与粮秣，也需要城里的人相信明天仍有人领他们守墙。','A failed raid cost Li his post. Students and townspeople pressed for his return while the enemy was still outside.']);
  addChapter('ligang',[1127,'政','新朝廷把手伸向哪里','How far could the new court reach?','建炎元年 · 十议','Ten proposals, 1127','李纲入见时把国是和皇帝驻在哪里放在十议前列。要让河北、河东仍在抵抗的军民听到朝廷号令，就得有人留在北边接应。他推荐宗泽去开封，给这座刚遭劫掠的旧都找一位能做主的人。','Li linked the court’s location to its ability to support northern resistance. He recommended Zong Ze for Kaifeng.',songShi(24)]);

  path('南渡的三条路','Three roads south','宗泽回到旧都，高宗辗转江南，陈与义一路避兵到了洞庭。沿着三个人的足迹，看同一场变故怎样改变方向。','Zong returned to the old capital, Gaozong travelled south and Chen fled towards Dongting.');
  person('zongze','宗泽','Zong Ze','nansong',[1060,1128],'字汝霖 · 东京留守','Defender of Kaifeng',['宗汝霖','宗忠简'],songShi(360),'《宋史·宗泽传》',songShi(24),
    '宗泽任磁州知州时，金兵已逼近州城。他劝康王赵构不要再往金营去，又参加救援汴京的军事行动。高宗即位后，宗泽回到残破的开封，修整城防，招纳各地武装，屡次上书请皇帝回到旧都。','Zong persuaded the future Gaozong to turn back at Cizhou. He later rebuilt the defences of Kaifeng and urged the court to return.',
    '东京留守留在哪座城？','宋人笔下的东京是开封。皇帝在南京应天府即位后又去了扬州，宗泽则把招集军民的中心设在旧京。','Dongjing meant Kaifeng. Zong remained there while the court moved to Yangzhou.',print('宗澤.jpg',651,1080,765,2045,3123),
    [[1126,'磁州','劝康王折返','A prince turns back','宗泽劝赵构不要再往金营，康王回到相州。','Zong advised Zhao Gou to return to Xiangzhou.'],
     [1127,'开封','收拾旧京','Rebuilding the capital','经李纲推荐，宗泽知开封府，后兼东京留守。','Li Gang recommended Zong to govern Kaifeng.'],
     [1128,'开封','病中仍请还京','A final petition','建炎二年病逝，遗表仍劝高宗还京。','His final memorial urged a return.']],
    [1127,'政','城外的人怎样成为守军','Who could defend the city?','建炎元年 · 开封','Kaifeng, 1127','城楼可以重修，散在城外的武装却各有首领。宗泽让前来归附的人带回号令，利用原来的组织联络各路义兵，又在城内积粮备战。把开封看成许多条道路的交点，就知道他为什么反复请皇帝回来。','Zong worked through local leaders to organise resistance. Food stores and a network of roads made Kaifeng a potential base.']);
  person('songgaozong','宋高宗','Emperor Gaozong','nansong',[1107,1187],'赵构 · 南宋开国皇帝','Zhao Gou',['赵构','康王'],songShi(24),'《宋史·高宗本纪》',songShi(29),
    '康王赵构在河北军中躲过了汴京的陷落。建炎元年，他在应天府即位，随后移驻扬州。金兵再度南下，他渡江入浙，甚至一度乘船避兵海上。绍兴年间朝廷在建康、临安之间往返，最后长期驻在临安。','Crowned at Yingtian, Gaozong moved through Yangzhou and Zhejiang and briefly escaped by sea. His court eventually settled at Lin’an.',
    '地图上怎么有两个南京？','建炎元年的南京应天府在今河南商丘。后来驻跸的建康才是今天江苏南京。两处相隔数百公里，先看府名，再看今名。','The Song southern capital was Shangqiu in Henan. Jiankang corresponds to today’s Nanjing in Jiangsu.',court('30.png',32,21,50,120,209),
    [[1126,'磁州','奉使折返','Mission cut short','听取宗泽等人劝告，折返相州。','The prince turned back.'],
     [1127,'应天府','南京即位','Accession','建炎元年五月，赵构在南京应天府即位。','The new court began in Shangqiu.'],
     [1127,'扬州','南驻扬州','South to Yangzhou','同年秋，朝廷移至扬州。','The court moved south that autumn.'],
     [1129,'杭州','渡江入浙','Flight into Zhejiang','建炎三年，离开扬州，渡江后辗转抵杭州。','Gaozong crossed the Yangtze and reached Hangzhou.'],
     [1137,'建康','移驻江防前沿','A court by the river','绍兴七年，车驾至建康。','The court moved to Jiankang.'],
     [1138,'临安府','自建康还临安','Back to Lin’an','绍兴八年，朝廷回到临安，此后长期驻跸。','Lin’an became the enduring seat of the court.'],
     [1162,'临安府','传位孝宗','Abdication','绍兴三十二年，传位赵昚，退居德寿宫。','He retired to Deshou Palace.']],
    [1127,'史','即位那天还没有过长江','Still north of the Yangtze','建炎元年五月','Fifth lunar month, 1127','宗泽建议在南京即位，理由之一是这里与宋太祖的发迹有关。应天府原是宋州，开国的记忆给新朝廷提供了立足的理由。把地图移到商丘，再往南找到扬州，能看出南宋的开端仍在黄淮之间。','Zong recommended Yingtian for its association with the founder. The new reign began far north of the Yangtze.',null,'应天府']);
  addChapter('songgaozong',[1138,'政','一座长期驻留的行在','When a travelling court settles','绍兴八年','1138','建康临江，便于接近江淮诸军。临安在浙西腹地，后方水路通向富庶的太湖平原。绍兴八年本纪先写从建康出发，再写抵临安。此后官署、宫廷和供给网络在这里扎根，文书里却仍常用皇帝所在之地的称呼“行在”。','Jiankang faced the military frontier. Lin’an offered access to the Taihu supply network and remained the seat of government.',songShi(29)]);
  person('chenyuyi','陈与义','Chen Yuyi','nansong',[1090,1138],'字去非 · 诗人、参知政事','Poet and councillor',['陈去非','简斋'],songShi(445),'《宋史·陈与义传》',songShi(28),
    '洛阳人陈与义曾任符宝郎，后谪监陈留酒税。金兵入汴，他避乱襄汉，再转湖湘，越过南岭。途中登岳阳楼，湖上夕照、远帆和回望北方的动作都写进了诗里。绍兴初到达行在，后来任参知政事。','From Luoyang, Chen fled by way of the Han valley and Hunan. He wrote at Yueyang and later joined Gaozong’s government.',
    '两首登楼诗为何放在一起？','同题二首，一首从地势起笔，一首从天光起笔。第二首才把回头的方向点明。另收《临江仙》追忆洛阳，借平江仕履合读，作年、作地未定。','One poem begins with geography, the other with light. The second names the direction of the backward glance.',print('Song_dynasty_poet_Chen_Yuyi.jpg',120,248,85,314,468),
    [[1090,'洛阳','故乡','Home','本传记陈氏自曾祖起居洛阳。此处标故乡。','Ancestral home since his great-grandfather.',true],
     [1128,'岳阳楼','避兵湖湘','Flight into Hunan','建炎二年秋登楼，系年从通行编年。','Conventionally dated to autumn 1128.'],
     [1136,'平江府','翰林学士','Hanlin academician','绍兴六年高宗至平江，十一月陈与义拜翰林学士。此处标朝廷所在。','Seat of the travelling court at the time of the appointment.',true],
     [1137,'建康','任参知政事期间','At court','绍兴七年正月拜参知政事。图标其后朝廷移驻地。','The pin marks the court’s subsequent move that year.',true]],
    [1128,'诗','登岳阳楼二首','Two poems at Yueyang Tower','建炎二年秋 · 二首合读','Autumn 1128 · Both poems','第一首里，楼上的人迟迟没有下楼。身后是几年的离乱，眼前是比人老得多的树。换到第二首，帆和雁都浮在亮处，视线也轻起来。直到他向北回头，才知道方才看的万里湖山里，少了一条回家的路。','The first poem lingers among old trees. The second lifts the eye to sails and geese before a northward glance turns light into homesickness.','https://www.gushiwen.cn/shiwenv_f56ddf3640ad.aspx']);

  addChapter('chenyuyi',[1136,'诗','临江仙·夜登小阁忆洛中旧游','Remembering Luoyang','南渡后 · 借平江仕履回望洛阳','Memories after the southern flight','上片把一个夜晚写到天亮，桥上有朋友，杏花丛里有笛声。下片转过二十多年，小阁上只剩下一个听者。两段都用声音收尾，当年吹笛的人还在记忆中，今夜传来的却是陌生人的渔歌。','Flutes among friends last until dawn. Decades later a solitary listener hears fishing songs at night.','宋詞三百首',null,['南渡后 · 作年、作地未定','After the flight south · undated']]);

  path('一纸和约，一江战船','Treaties and warships','从临安的宰相府到采石矶的渡口，再到宿州城外。二十年间，和议、守江和北伐先后成为朝廷的选择。','From the peace talks at Lin’an to the river crossing at Caishi and a northern campaign at Suzhou.');
  person('qinhui','秦桧','Qin Hui','nansong',[1090,1155],'字会之 · 宰相','Chancellor',['秦会之'],songShi(473),'《宋史·秦桧传》',songShi(365),
    '秦桧在靖康末年反对另立异姓，被金人带往北方。建炎四年，他携家人经涟水军水寨航海南归。第二次任相后，他长期主持对金和议，排斥异议者，推动对岳飞的追诉。绍兴二十五年，秦桧死于相位。','Taken north after the fall of Kaifeng, Qin returned by sea. As chancellor he pursued peace, suppressed dissent and pressed the case against Yue Fei.',
    '南归经历哪些部分有争议？','《宋史》既记录秦桧自述的脱身经过，也记下时人对他的质疑。地图只标史书所记归途，不把关于秘密使命的推断写成行程。','The history preserves both his account and contemporary suspicions. Only the reported route is mapped.',print('秦檜.jpg',265,83,409,1000,1638),
    [[1127,'开封','从京师北迁','Taken north','金军逼立异姓，秦桧主张保留赵氏，随后被押北行。','Qin supported the Zhao house and was taken north.'],
     [1130,'涟水军','从水寨入海','Return by sea','据本传，秦桧与家人从涟水军水寨出海。标州军辖境。','The pin indicates the district of departure.'],
     [1138,'临安府','再度入相','Second chancellorship','绍兴八年再相，力主对金议和。','Qin returned to power advocating negotiation.'],
     [1141,'临安府','议和与收兵权','Peace and command','绍兴十一年，朝廷改授大将枢密职务，收拢军权。','The court transferred field commanders to central posts.'],
     [1155,'临安府','卒于相位','Death in office','绍兴二十五年卒。','Qin died in office.']],
    [1141,'政','枢密院里多了三位将领','Three generals at the council','绍兴十一年','Shaoxing 11','韩世忠、张俊任枢密使，岳飞任枢密副使，原宣抚司的军队改隶枢密院。官位升高，直接指挥旧部的权力却被收回。同年宋金议和，岳飞下狱。史书记他死于这一年十二月，折合公历已是1142年初。','Central appointments removed three generals from field command. Yue’s execution in the last lunar month fell in early 1142.']);
  person('yuyunwen','虞允文','Yu Yunwen','nansong',[1110,1174],'字彬甫 · 文臣、宰相','Civil official and chancellor',['虞彬甫'],songShi(383),'《宋史·虞允文传》',songShi(32),
    '四川仁寿人虞允文以进士入仕。金主完颜亮大举南下，他奉命去采石犒军，正遇宋军更换主帅。面对散坐江边的士兵，他召集诸将，布置水陆应战。采石守住以后，他又沿江东下，参与京口防务，晚年回蜀任宣抚使。','Sent to reward the troops at Caishi, Yu found a gap in command. He organised resistance and then reinforced Jingkou.',
    '金军在采石失败后就撤走了吗？','完颜亮转向瓜洲，仍谋求渡江。采石和京口相隔一段长江水路，分开读才看得出第一次阻击之后的危险。','The Jin ruler turned towards Guazhou. A second crossing still threatened Jingkou.',southArt(0,0),
    [[1161,'采石矶','犒军遇敌','A crossing contested','绍兴三十一年十一月，虞允文在采石组织迎战。','Yu organised the defence of Caishi.'],
     [1161,'建康','回报江防','A warning','还建康，报告金军可能转向瓜洲。','He warned of a move towards Guazhou.'],
     [1161,'京口','转防下游','Downstream defences','到京口，会合守江诸军。京口即今镇江。','Yu joined forces at present-day Zhenjiang.'],
     [1172,'临安府','出镇四川','A western command','乾道八年再任四川宣抚使，图标朝廷任命地。','Site of appointment to the Sichuan command.',true]],
    [1161,'史','接任的人还没来','Between commanders','绍兴三十一年十一月','Eleventh lunar month, 1161','王权已经离开，接替他的李显忠尚未到任。虞允文的差事原是犒军。他先问将领谁愿意出战，再把步兵、骑兵和战船分开部署。读传记时不妨顺江再走一站，采石过后，京口的船够不够用成了新的问题。','Between two commanders, Yu organised land forces and ships. After Caishi the next question was how many vessels could defend Jingkou.',null,'采石矶']);
  person('songxiaozong','宋孝宗','Emperor Xiaozong','nansong',[1127,1194],'赵昚 · 南宋第二帝','Zhao Shen',['赵昚','赵伯琮','赵玮'],songShi(33),'《宋史·孝宗本纪》',songShi(35),
    '赵昚是宋太祖后裔，幼年被选入宫，后来由高宗立为太子。受禅后不久，他追复岳飞原官，起用张浚经营江淮。隆兴北伐先胜后败，朝廷重新与金谈判。乾道年间派范成大北上，争取改变两国往来时的受书礼。','A descendant of Taizu, Xiaozong restored Yue Fei’s rank, backed a failed northern campaign and later sent Fan Chengda to Jin.',
    '张俊与张浚是一个人吗？','绍兴十一年与韩世忠同任枢密使的是武将张俊。孝宗初年主持江淮军务、谋划北伐的是文臣张浚。读相邻几篇时尤其容易混淆。','The general appointed in 1141 and the civil minister directing the 1163 campaign were namesakes in romanisation.',court('31.jpg',89,37,131,330,583),
    [[1162,'临安府','受禅与复官','Accession','即位后下诏追复岳飞原官，以礼改葬。','Xiaozong restored Yue Fei’s rank posthumously.'],
     [1163,'宿州','隆兴北伐','Northern campaign','李显忠、邵宏渊所部先取宿州，随后败退。标战场，孝宗未亲征。','Battle site only. The emperor did not lead the army.',true],
     [1170,'临安府','遣范成大使金','An envoy to Jin','乾道六年，范成大奉命出使。','Fan Chengda was sent north.'],
     [1189,'临安府','传位光宗','Abdication','淳熙十六年内禅，退居重华宫。','He retired to Chonghua Palace.']],
    [1162,'政','迟到二十年的改葬','Reburial after two decades','绍兴三十二年','1162','高宗传位后，新皇帝沿用绍兴年号直到年底。因此在本纪里，追复岳飞原官的诏令落在绍兴三十二年，发布者已经是孝宗。恢复官职、以礼改葬、后来赐谥和追封，是先后发生的几件事。','Xiaozong retained his predecessor’s era name that year. Restoration and reburial preceded later honours.']);
  addChapter('songxiaozong',[1163,'史','宿州城里的胜报有多短','How long did victory last?','隆兴元年','1163','按日读《孝宗本纪》，先看到宋军收复宿州，紧接着又看到金军增援、李显忠交战、邵宏渊不援和军队夜溃。地图上的一个点，几天之间就能从推进的前锋变成撤退的起点。','The annals move rapidly from capture to counterattack. A city that marked the advance became the starting point of retreat.']);

  path('隔水望中原','Looking north across the water','建康城中的词、洞庭湖上的月、汴京桥头的问话、淮河上空的飞鸟。沿四处水岸读南宋人的远与近。','Read the Huai frontier, moonlit Dongting, a question in Kaifeng and birds crossing the border.');
  person('zhangxiaoxiang','张孝祥','Zhang Xiaoxiang','nansong',[1132,1170],'字安国 · 词人、地方官','Lyricist and governor',['张安国','于湖居士','于湖词'],songShi(389),'《宋史·张孝祥传》','于湖詞_(四庫全書本)/卷1',
    '张孝祥在绍兴二十四年廷试第一，曾参与江淮军务，兼领建康留守。离开静江府北归时，他经过洞庭湖。词中能容下边塞一川的火光，也写得出夜航时衣袖上的凉意。后来治理荆南，修筑堤防，筹备仓储。','First in the palace examination, Zhang served at Jiankang and Jingjiang. His lyrics range from frontier fires to the chill of a lake crossing.',
    '能在建康看到词里的全部景物吗？','《六州歌头》从长淮写到洙泗，又遥想中原父老。它跨越了一个人站在城头所能望见的距离。地图借建康任职合读，具体作年作地从慎。','The lyric ranges beyond a single viewpoint. Jiankang is a posting, not a verified place of composition.',southArt(1,0),
    [[1154,'临安府','廷试第一','First in the examinations','绍兴二十四年，高宗擢张孝祥第一。','Gaozong awarded Zhang first place.'],
     [1164,'建康','兼领留守','Government at Jiankang','参赞都督府军事，兼领建康留守。','Zhang helped administer the river defences.',['隆兴年间','Longxing era']],
     [1165,'静江府','出守桂林','In Guilin','任静江知府兼广南西路经略安抚使。','Zhang governed Jingjiang, modern Guilin.'],
     [1166,'洞庭湖','自桂林北归','North from Guilin','乾道二年经过洞庭。标湖区，不定舟行位置。','The lake is marked approximately.']],
    [1164,'诗','六州歌头·长淮望断','Looking down the Huai','建康留守经历合读','Paired with his service at Jiankang','上片像在屏息听。风越紧，边地越静，直到对岸骑火照亮河川，笳鼓声突然传过水来。下片把视线收回腰间和匣中，箭和剑都闲着。结尾又换了一双眼睛，让中原父老向南看，正与开篇向北望的人遥遥相对。','Silence gives way to drums across the water. The speaker looks down at unused arms, then imagines people on the other side looking south.','六州歌頭_(張孝祥)',null,['隆兴年间合读 · 作年未定','Paired with Longxing · date uncertain']]);
  addChapter('zhangxiaoxiang',[1166,'诗','念奴娇·过洞庭','Crossing Dongting','乾道二年 · 自桂林北归','Northbound, 1166','同在洞庭，陈与义登楼，张孝祥坐船。天上的银河与水里的倒影连在一起，船越小，天地越显得空明。下片忽然感到衣袖发冷，把人从月色里拉回来。到最后，他索性把北斗举作酒器，请眼前万物入席。','Unlike Chen on the tower, Zhang sits in a tiny boat. Cold sleeves restore his sense of a body before the stars become his drinking vessels.','念奴嬌_(張孝祥)']);
  person('fanchengda','范成大','Fan Chengda','nansong',[1126,1193],'字致能 · 诗人、使臣','Poet and envoy',['范至能','石湖居士','石湖诗集'],songShi(386),'《宋史·范成大传》','攬轡錄',
    '吴郡人范成大曾在处州整顿差役，后来奉使北行。使团经过北宋故都，他把州桥边父老的问话写进绝句。到达金中都，他又将事先草拟的奏章带进朝堂，提出改变受书礼。南归后出守静江府，又赴四川任职。','An envoy from Wu, Fan wrote about the old capital before presenting a request on diplomatic protocol at the Jin court. He later governed in the south and west.',
    '州桥是宋金边界吗？','桥在汴京城内，横跨汴河。使团抵达这里时已经过了淮河。诗把故都的街道与今日的使臣放在同一幅画面里。','The bridge was inside Kaifeng. The embassy had already crossed the Huai frontier.',southArt(0,1),
    [[1154,'临安府','登进士第','A graduate','绍兴二十四年登进士第，与张孝祥同年。','Fan passed in the same year as Zhang.'],
     [1170,'开封','过州桥','At Zhou Bridge','乾道六年北使途中经过汴京。图标旧都。','Fan passed through the former Song capital.'],
     [1170,'金中都','面陈受书礼','An audience at Zhongdu','至燕山，另进奏章，争取改变接受国书的礼仪。','Fan raised diplomatic protocol at the Jin capital.'],
     [1173,'静江府','知静江府','Governing Jingjiang','到任桂林，关注广西盐政与民生。','Fan dealt with salt administration in Guangxi.']],
    [1170,'诗','州桥','Zhou Bridge','乾道六年 · 奉使北行','Northern mission, 1170','诗人没有先写自己看见了什么。他让读者认出旧日的御街，再看路旁站着的人。第三句才露出使者的身份，第四句把回答的责任推到他面前。全诗收在问号上，使者的沉默也留在了桥头。','First the imperial road, then the waiting people. Only at the end do we recognise the traveller as the envoy who must face their question.','https://www.gushiwen.cn/gushiwen_00bf590fe7.aspx','开封']);
  addChapter('fanchengda',[1173,'政','一斤盐的价钱由谁承担','Who pays for salt?','静江府任内 · 盐政','Salt in Guangxi','广西地方财政倚重盐利。转运机构取走收入，属县还得维持开支，便产生加价、强派的弊病。范成大奏请朝廷限制转运机构向州县索取的数额，给地方留下足够的钱，再禁止强派。孝宗采纳了他的建议。','The transport office drew off salt revenue, leaving counties to raise prices or impose purchases. Fan successfully petitioned to limit the amount taken.',null,null,['知静江府时','During his Jingjiang posting']]);
  person('yangwanli','杨万里','Yang Wanli','nansong',[1127,1206],'字廷秀 · 诗人、谏臣','Poet and official',['杨廷秀','诚斋先生','诚斋集'],songShi(433),'《宋史·杨万里传》','初入淮河四絕句',
    '吉水人杨万里任零陵县丞时向张浚求教。后来治理奉新，设法减少催税吏下乡的骚扰。他在奏议里反复谈守淮与守江的关系。奉命迎接金使，船从洪泽驶入淮河，他把两岸船只与飞鸟的不同去向写进四首绝句。','Yang sought out Zhang Jun in Lingling and governed Fengxin. A defender of the Huai frontier, he wrote four quatrains while travelling to greet Jin envoys.',
    '为什么把四首都放在一个点？','题目记初入淮河，首篇写从洪泽岸边离开。下三首有追忆、有眼前景，也有设想。图中只示古洪泽一带的河段，不给每一首另造停泊地点。','The group identifies one stretch of river. Its changes of viewpoint do not establish four separate moorings.',southArt(1,1),
    [[1154,'临安府','登进士第','A graduate','绍兴二十四年登进士第。','Yang passed the examinations.'],
     [1159,'零陵','求见张浚','Meeting Zhang Jun','任零陵县丞，屡次求见谪居永州的张浚。','Yang sought an audience with the exiled minister.',['任零陵丞时','While in Lingling']],
     [1169,'奉新','县令如何催税','Tax collection','任奉新知县，约束催税吏。','Yang restricted visits by tax collectors.',['知奉新县时','While in Fengxin']],
     [1189,'洪泽渡口一带','迎金使入淮','Entering the Huai','淳熙十六年冬，迎接金使途中作诗。图示约略河段。','Written en route to greet Jin envoys. Approximate river reach.']],
    [1169,'政','把欠税名单贴在哪里','A list in the market','知奉新县时','Fengxin','《宋史》记杨万里不许催税吏随意进村，把欠税人的名字公布在市上。对县令而言，少派人下乡也能收足税。对被写上榜的人而言，熟人街坊的目光也会带来压力。传记写下前一种效果，后一种感受留给读者体会。','The biography praises posting arrears in the market instead of sending collectors into villages. How might a named taxpayer have felt?']);
  addChapter('yangwanli',[1189,'诗','初入淮河四绝句','Entering the Huai · four quatrains','淳熙十六年冬 · 迎金使','Winter of Chunxi 16','第一首拿遥远的桑干河来量脚下的淮河。第二首念起开国将相。第三首把目光降到水面，两岸的船各走各的，连波纹都像受了约束。第四首再看归雁，鸟能飞过边界，却没法把父老的苦楚说给人听。','The border draws nearer with each poem. Boats keep apart, birds fly freely, and the returning geese cannot speak for those left behind.','https://www.gushiwen.cn/shiwenv_a34515584d95.aspx']);


  // XII. The last decades of Song. Mark the location of an order separately from its battlefield.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,yashan:true,
    title:['崖山落日·大宋最后的山河','Sunset at Yashan · the last years of Song']});
  const seaArt=(x,y)=>({sheet:12,crop:[627*x,627*y,627,1254,1254]});
  const lastSong=songShi(47),loyalists=songShi(451),yuanShi=n=>wiki('元史/卷'+n);
  const diaoyu='https://dfz.cq.gov.cn/zqlswh/rwby_417819/202311/t20231102_12510430.html';
  const prisonVisit='https://www.shidianguji.com/book/SK2656/chapter/1lygdvr0ztx5y';
  Object.assign(places,{
    枣阳:['Zaoyang',112.77,32.13],重庆府:['Chongqing',106.58,29.56],钓鱼城:['Diaoyu Fortress',106.29,30],
    兴元府:['Xingyuan (Hanzhong)',107.03,33.07],嘉定府:['Jiading (Leshan)',103.77,29.56],樊城:['Fancheng',112.14,32.05],
    丁家洲:['Dingjiazhou',117.8,30.96],焦山:['Jiaoshan',119.48,32.23],元上都:['Shangdu',116.18,42.36],
    元大都:['Dadu',116.39,39.93],信州:['Xinzhou (Shangrao)',117.97,28.45],建阳:['Jianyang',118.12,27.33],
    武夷山:['Wuyi Mountains',117.96,27.65],温州:['Wenzhou',120.66,28.01],福州:['Fuzhou',119.3,26.08],
    泉州:['Quanzhou',118.59,24.91],硇洲:['Naozhou Island',110.59,20.89],崖山:['Yashan',113.08,22.28],
    沙洋:['Shayang',112.59,30.71],婺州:['Wuzhou (Jinhua)',119.65,29.09]
  });
  path('一座山城的粮道','Feeding a mountain fortress','从枣阳的一道堰，到重庆的屯田米，再到钓鱼山上的城。守城的人怎样把水、粮和援兵送到最需要的地方？','Follow irrigation, grain and reinforcements from the Han valley to the mountains above Chongqing.');
  person('menggong','孟珙','Meng Gong','nansong',[1195,1246],'字璞玉 · 京湖制置使','Jinghu commander',['孟璞玉','孟忠襄'],songShi(412),'《宋史·孟珙传》',songShi(416),
    '孟珙随父孟宗政守枣阳，既上城作战，也为城外农田谋水源。他领宋军与蒙古军合攻蔡州，金亡后又在荆襄抵御蒙古军。驻守江陵时，他既调兵收复襄樊，也把荆湖屯田积下的粮食送往四川。','Meng combined irrigation and defence at Zaoyang. After the joint siege of Caizhou, he resisted Mongol advances and supplied Sichuan.',
    '收复襄阳，谁先到城下？','本传写孟珙部署诸军，又点出刘全收复樊城、进而恢复襄阳。地图将襄阳标为部将作战地。','Liu Quan led the advance on Fancheng. The battlefield pin records the operation under Meng’s command.',print('孟珙.jpg',200,162,287,576,661),
    [[1228,'枣阳','请筑平堰','Irrigation','绍定元年，孟珙向制置司建议在枣阳筑平堰。','Meng proposed an irrigation weir.'],
     [1234,'蔡州','合兵攻金','The fall of Jin','端平元年正月，宋蒙联军攻破蔡州，金亡。','The allies took Caizhou, ending Jin rule.'],
     [1237,'江陵','知江陵府','Command at Jiangling','嘉熙元年，兼知江陵府，参与京湖防务。','Meng assumed responsibility at Jiangling.'],
     [1239,'襄阳','刘全复襄樊','Recovery of Xiangyang','嘉熙三年，刘全率部收复樊城，继复襄阳。','Liu Quan’s army recovered both cities.',true],
     [1242,'重庆府','援蜀的米粮','Provisions for Sichuan','余玠赴蜀，孟珙以屯田米相助。重庆标受援地。','Chongqing marks the destination of relief.',true]],
    [1228,'政','把水引到城墙之外','Beyond the walls','绍定元年','1228','守军可以把粮食锁进仓里，却无法把下一季的收成也搬进去。孟珙提出从八叠河引水，经营枣阳城外的田。本传还写到引水须跨过九处高地，建起长长的水槽。水要先越过高地，粮草才有着落。','The weir drew water from the Badie River. A garrison needed the next harvest as much as grain already in storage.']);
  addChapter('menggong',[1242,'史','十万石米从哪里来','Grain from military farms','淳祐二年 · 余玠入蜀','Yu’s Sichuan appointment, 1242','余玠赴蜀途中经过孟珙处。孟珙知道重庆存粮不多，据本传，拨给屯田米十万石，又派晋德领兵支援。把这笔账和枣阳的水利合读，能看到屯田积粮怎样让一地有余力救另一地。','Meng’s biography records a transfer of grain and troops to Yu. The figure is a report of provisions allocated, not a delivery receipt.']);
  person('yujie','余玠','Yu Jie','nansong',[1242,1253],'字义夫 · 四川制置使','Sichuan commander',['余义夫'],songShi(416),'《宋史·余玠传》',songShi(412),
    '蕲州人余玠早年投赵葵幕府，转战淮东。调往四川后，他在重庆延揽熟悉山川的人，采纳冉氏兄弟迁合州治所到钓鱼山的建议。城墙、粮仓、州县官署随之上山。此后他仍领兵出击，曾北上兴元。','Yu recruited local advisers in Chongqing and moved administrative centres to fortified heights. He also led a northern expedition.',
    '为什么连州治也要搬？','冉琎、冉璞提出择险积粮。官署一同迁入，战时城内才有人管粮、征调和安顿居民。宋史本传从这次献策写到十余座山城。','Moving the prefectural administration gave the fortress the means to organise provisions and shelter.',seaArt(0,0),
    [[1242,'重庆府','受命治蜀','A new command','淳祐二年，任四川安抚制置使兼知重庆府。图标任所。','Seat of the Sichuan command.',true],
     [1243,'钓鱼城','迁治筑城','A prefecture on a hill','淳祐三年起经营钓鱼山。图标营建地。','Construction site above Hezhou.',true],
     [1250,'兴元府','巡边至兴元','North to Xingyuan','淳祐十年冬，余玠率军至今陕西汉中一带。','Yu led an expedition towards Hanzhong.'],
     [1252,'嘉定府','嘉定交兵','Fighting at Jiading','淳祐十二年，战于嘉定，今四川乐山。','Yu fought near modern Leshan.']],
    [1243,'政','两个人在地上画的地图','Two advisers draw a map','合州迁治','Moving Hezhou','《宋史》写冉氏兄弟住进馆舍后，用白土在地上画山川和城池，画完便抹去。等到向余玠陈说，他们把山势、积粮和守将放在一起考虑。再把地图缩小，钓鱼城也只是四川多座山城中的一座。','The Ran brothers drew and erased maps on the ground. Their advice joined terrain, supplies and leadership in a wider network.'],['生年待考—1253','Birth uncertain–1253']);
  person('wangjianhezhou','王坚','Wang Jian of Hezhou','nansong',[1250,1264],'合州守将 · 钓鱼城','Defender of Hezhou',['合州王坚'],songShi(451),'《宋史·张珏传》',diaoyu,
    '王坚早年在孟珙麾下作战，后来转战四川。出任合州知州后，他整修钓鱼城，组织军民储水备粮。开庆元年，蒙古大汗蒙哥率军攻城，王坚与张珏协力守御。蒙军撤围之后，王坚被召入朝，张珏接着守这座城。','Wang served under Meng Gong and later strengthened Diaoyu. With Zhang Jue he defended it during Möngke’s campaign.',
    '蒙哥究竟怎么死的？','蒙哥在此次攻蜀期间去世，关于伤病和具体死因，文献与后世叙述有出入。此处只记战役与去世的先后，不把某一发炮石认作定论。','Möngke died during the campaign. Accounts of the cause differ.',seaArt(1,0),
    [[1250,'兴元府','参与川北战事','Northern campaign','据重庆地方志资料，参与兴元等地战事。','Regional history records his participation.',true],
     [1254,'钓鱼城','知合州','Command at Hezhou','宝祐二年，王坚出任合州知州，主持城防。','Wang took charge at Hezhou.'],
     [1259,'钓鱼城','与张珏守城','Defence with Zhang Jue','开庆元年，蒙古军围攻，城未陷。','The fortress held through the siege.'],
     [1260,'临安府','奉召入朝','Recalled','《张珏传》记景定初王坚被召，图标朝廷所在。','The court issued a recall.',['景定初','Early Jingding']]],
    [1259,'史','雨水流走以前','Before the water drains away','开庆元年','1259','城墙越高，从江边运水进城就越费力。王坚主持修城时在城内蓄水，平时组织耕作，战时用储备支撑守军。顺着山坡往下看，江水近在眼前，一旦山路被截，城里的水塘才是军民能够取用的水源。','The river lay below the defenders. Storage on the heights mattered once attackers blocked the paths.',diaoyu],['生年待考—1264（卒年一说1263）','Birth uncertain–1264 or 1263']);

  path('汉水断桥，长江失守','The bridge between two cities','樊城与襄阳隔汉水相望，浮桥断后，两座城怎样先后失守？再沿江东下，看丁家洲和焦山两场水战。','Cross the Han between Fancheng and Xiangyang, then follow the Yangtze to two naval defeats.');
  person('lvwenhuan','吕文焕','Lü Wenhuan','nansong',[1269,1286],'襄阳守将 · 后仕元','Defender of Xiangyang, later a Yuan officer',[],yuanShi(128),'《元史·阿里海牙传》','新元史/卷177',
    '吕文焕在襄阳守城多年，隔江的樊城与他互为支援。元军先破樊城，再把攻具移向襄阳。吕文焕与阿里海牙交涉后出降，转入元军。沿着汉水向南，沙洋和临安两站，留下了他改换身份之后的行动。','Lü defended Xiangyang until the fall of Fancheng. After surrendering he served Yuan on the advance towards Lin’an.',
    '出降以后去了哪里？','《元史》详记城下谈判。较晚成书的《新元史》卷一七七还记吕文焕率兵攻沙洋、入临安查视城防。年谱止于所选事件，生卒年未定。','The Yuan history records the negotiation. The later New Yuan History adds operations at Shayang and Lin’an.',seaArt(0,1),
    [[1269,'襄阳','城外筑围','Blockade','至元六年，围攻仍在继续。此为守城期间的一年。','The siege was already underway.'],
     [1273,'樊城','浮桥被焚','Bridge destroyed','宋军以浮桥沟通两城。元军焚桥，樊城失援。标对岸战场。','Battle site across the river, not a visit.',true],
     [1273,'襄阳','城下议降','Surrender','樊城陷落后，吕文焕以襄阳降元。','Lü surrendered after Fancheng fell.'],
     [1274,'沙洋','转为攻方','A change of sides','《新元史》记至元十一年十月，吕文焕引兵攻破沙洋。','Lü led Yuan troops against Shayang.'],
     [1276,'临安府','受命入城','Inside the capital','伯颜遣吕文焕入城查视城防、宣示文告。','Bayan sent Lü to inspect the capital.']],
    [1273,'史','汉水上连接两城的浮桥','The floating bridge','咸淳九年','1273','先点北岸的樊城，再看南岸的襄阳。桥还在时，两城守军能彼此应援。阿里海牙调水军焚桥，隔开两城，破樊城后再将攻具移向襄阳。吕文焕面对的局面已经改变，连对岸原来的友城也成了进攻的出发地。','The defenders could reinforce each other until the bridge burned. Once Fancheng fell, siege equipment moved against Xiangyang.',null,'襄阳'],['生卒年待考','Dates uncertain']);
  person('jiasidao','贾似道','Jia Sidao','nansong',[1213,1275],'字师宪 · 宰相','Chancellor',['贾师宪'],songShi(474),'《宋史·贾似道传》',songShi(173),
    '贾似道历任沿江、京湖重职，鄂州受围时督军增援。入相后，他试图用江南公田的租米供应军粮。襄樊失守，元军沿江东进，他亲自督师，在丁家洲一带大败。失势后被贬，押送途中遇杀。','Jia rose during the Ezhou campaign. He sought grain through public fields and lost power after the defeat at Dingjiazhou.',
    '史书对他的评价能代替账目吗？','本传收入《奸臣传》。看公田法时，再对照《食货志》记录的购田、付价和收租办法，才能追问制度的成本落在谁身上。','The biography is in a moral category. The fiscal treatise supplies mechanisms against which to test its judgement.',print('Jia_Sidao.1.jpg',69,114,95,233,256),
    [[1259,'鄂州','督军援鄂','Relief of Ezhou','贾似道奉命援鄂，忽必烈军围城。点位标战区。','Site of the siege and relief effort.',true],
     [1263,'临安府','推行公田法','Public fields','景定四年，朝廷推行买田收租、筹措军食的办法。','Land rents were to support the army.'],
     [1275,'丁家洲','督师败退','Defeat on the Yangtze','德祐元年，孙虎臣前军败，贾似道退走。图示池州下游战区。','Approximate battle area below Chizhou.',true]],
    [1263,'政','谁来付军粮的钱','Who pays for army grain?','景定四年 · 公田法','Public fields, 1263','过去官府要从民间买粮。公田法打算先买一部分田，再把租米直接交给军队。官府盼望省下每年的籴粮钱，田主拿到的价款却有一部分是纸币和其他凭券。算国库节省多少之前，还得问卖田人能兑现多少。','Rent in grain could replace annual state purchases. The value of the paper and certificates received by sellers was another matter.',songShi(173)]);
  addChapter('jiasidao',[1275,'史','江上的号令','Signals on the river','德祐元年二月','Second lunar month, 1275','前军在丁家洲接战，后面有贾似道所领舟师，另一支由夏贵统领。本纪写孙虎臣败走，又记夏贵没有接战便撤离。顺着江流分开看这几支兵，才知道纸面上合在一起的水陆大军，临战时怎样一段一段散开。','The annals distinguish the rout of Sun Huchen’s vanguard from Xia Gui’s withdrawal. Separate commands did not fight as one.',lastSong]);
  person('zhangshijie','张世杰','Zhang Shijie','nansong',[1275,1279],'宋末水军将领','Fleet commander',['张越国公'],loyalists,'《宋史·张世杰传》',yuanShi(156),
    '范阳人张世杰早年南奔入宋军。德祐元年，他在焦山组织舟师作战，兵败后仍收集部众。临安失守前后，他转向沿海，参与拥立益王，后率军围泉州。到崖山，他把巨舰相连布成水寨，战败后率船突围。','Zhang fought at Jiaoshan, supported the displaced court, besieged Quanzhou and commanded the fleet at Yashan.',
    '张世杰与陆秀夫同日死在崖山吗？','《宋史》本纪记张世杰后来投水，本传记突围后遇飓风覆舟。《元史·张弘范传》也记风坏舟。三处都把他离开战场写在身亡之前，末站只标突围处。','The annals and biographies differ about his death but agree that he escaped the battle first.',print('張世傑-吳郡名賢圖傳贊.jpg',78,107,75,227,300),
    [[1275,'焦山','舟师列阵','Fleet at Jiaoshan','德祐元年，宋军在镇江焦山一带江面迎战。','The fleet fought off Jiaoshan near Zhenjiang.'],
     [1276,'福州','奉益王','A new court','与陈宜中、陆秀夫等奉益王赵昰即位。','Zhang supported Zhao Shi’s accession.'],
     [1277,'泉州','围泉州','Siege of Quanzhou','景炎二年，围泉州，元军来援，未能取城。','The siege failed after reinforcements came.'],
     [1278,'崖山','移驻新会','Move to Xinhui','将海上行朝移到新会崖山。','The fleet moved to Yashan.'],
     [1279,'崖山','断缆突围','Breaking out','战败，张世杰率十余舟突围。此处为突围地点。','Zhang cut free with a small group of ships.']],
    [1275,'史','十艘船怎样听一声令','Ten ships at a time','德祐元年 · 焦山','Jiaoshan, 1275','张世杰在焦山把十艘船编成一组，下碇江中，规定没有命令不得起碇。这样能约束部伍，也让临阵转向更难。四年后在崖山，他再一次面对相似的选择，究竟该把船当作城墙，还是留出一条能走的水路？','At Jiaoshan groups of ten ships anchored under strict orders. At Yashan the tension between cohesion and mobility returned.'],['生年不详—1279','Birth unknown–1279']);
  addChapter('zhangshijie',[1279,'史','海水之间，淡水从哪里来','Fresh water at sea','祥兴二年二月','Second lunar month, 1279','元军从陆上切断汲水的道路，海面上的船再多，也无法把咸水当作饮水。把《张弘范传》记的封锁，与《张世杰传》里的联舟防守摆在一起，能看清围城的办法怎样被搬到了海上。','The Yuan account describes cutting access to water on land. A fleet tied into a fortress could be besieged like one.',yuanShi(156)]);

  path('临安城外，两条去路','Two roads out of Lin’an','北去的车船带走幼帝和琴师。江西战败的谢枋得却隐入闽北。跟着诗和琴声，看他们怎样度过改朝换代后的岁月。','Follow the captive court north and a fugitive into Fujian. Read what remained in music, letters and verse.');
  person('songgongdi','宋恭帝','Emperor Gong','nansong',[1271,1323],'赵㬎 · 降封瀛国公','Zhao Xian',['赵㬎','赵显','瀛国公'],lastSong,'《宋史·瀛国公本纪》','元史/卷15',
    '度宗去世后，幼年的赵㬎在临安即位，谢太皇太后临朝。德祐二年，元军逼近临安，朝廷奉表请降。赵㬎北上，到元上都朝见忽必烈，降封瀛国公。此时他的两位兄弟已离开临安，另一个宋廷正在东南沿海形成。','A child emperor under a regency, Zhao Xian surrendered at Lin’an and was given a ducal title at Shangdu. His brothers remained in the south.',
    '为什么有两个宋亡的年份？','1276年临安朝廷投降。福州另立赵昰，后来又立赵昺。这一支朝廷延续到1279年崖山战败。两年分别对应两处政权中心的终结。','Lin’an fell in 1276. The court continued under two brothers until 1279.',court('36.jpg',12,37,80,120,155),
    [[1271,'临安府','生于宫中','Birth','咸淳七年九月，生于临安宫中。','Zhao Xian was born in the palace.'],
     [1274,'临安府','幼帝即位','Accession','度宗去世，谢太皇太后临朝称诏。','Empress Dowager Xie presided over the court.'],
     [1276,'临安府','交出府库与符印','Surrender','元使入城，封府库，收取图书与印信。','Yuan officials sealed the treasuries.'],
     [1276,'元上都','降封瀛国公','A ducal title','德祐二年五月，朝见于上都。上都在今内蒙古正蓝旗一带。','Shangdu was in what is now Inner Mongolia.']],
    [1276,'史','一座都城怎样交接','Handing over a capital','德祐二年 · 临安','Lin’an, 1276','本纪把交接写成一张清单。元使封存府库，收走史馆、礼寺的图书和各衙门的印信、任命文书。试想一个州县明日收到两道命令，凭什么分辨真伪？那些体积并不大的印章，决定了谁还能以朝廷的名义发话。','Archives, seals and certificates changed hands. A small seal could determine which order a distant county would recognise.',null,'临安府'],['1271—约1323（卒年有异说）','1271–c. 1323 (disputed)']);
  person('wangyuanliang','汪元量','Wang Yuanliang','nansong',[1241,1317],'字大有 · 琴师、诗人','Court musician and poet',['汪水云','水云子','湖山类稿'],'https://www.gushiwen.cn/authorv.aspx?name=汪元量','《湖山类稿》作者小传及《文山集》',prisonVisit,
    '钱塘人汪元量以琴艺供奉宫廷。临安失守后，他随三宫北行，把一路的见闻写成《湖州歌》。留居北方期间，他到狱中为文天祥弹琴，两人还商量过如何用杜甫的诗句写琴曲。后来他获准南归，回到钱塘。','A court musician from Qiantang, Wang travelled north with the captive court, played for Wen Tianxiang in prison and eventually returned south.',
    '谁记下了那次演奏？','《文山集》记庚辰中秋汪水云来访，弹《胡笳十八拍》。十月再来，两人讨论集杜句之作。这段相会有听琴人自己的记述。','Wen recorded the Mid-Autumn performance and a second visit in the tenth lunar month.',seaArt(1,1),
    [[1276,'临安府','随三宫北行','Departure','德祐二年，随宫眷离开临安。','Wang left with the palace entourage.'],
     [1277,'元大都','留居北方','In the north','词题中的幽州指今北京一带。此为北居时期合读。','Youzhou denotes the Beijing region.',['北居期间','During his northern stay']],
     [1280,'元大都','中秋访文天祥','A prison visit','文天祥记汪水云中秋来访，十月再来。','Wen recorded two visits that year.'],
     [1289,'杭州','南归钱塘','Homecoming','至元二十五年获准南归，次年抵钱塘。','Permission came in 1288. Wang arrived the following year.']],
    [1276,'诗','湖州歌九十八首·其六','Songs of Huzhou · No. 6','德祐二年 · 北行途中','Journey north, 1276','第一眼往北，燕云远得看不见尽头。第二眼落在横过眼前的大江，江水向东。最后视线越过暮色里的鸦群，回到东南。短短四句转了三次方向。地图取离开临安这一站，渡江眺望处不强定。','The gaze moves north, east with the current and finally back southeast. The departure point does not fix the river crossing.','https://www.arteducation.com.tw/shiwenv_daafa8fe1f8f.html'],['约1241—1317年后','c. 1241–after 1317']);
  addChapter('wangyuanliang',[1277,'诗','望江南·幽州九日','Double Ninth in Youzhou','北居期间 · 重阳','Double Ninth in the north','重阳原是登高望远的日子，开头的人却一直坐着，直到月亮偏西。上片能听到城中的角声，下片隔着遥远的南北，想象一个人怎样面对菊花。结尾握在手上的琵琶，给这场无从回答的问话找到了声音。','A seated traveller hears a horn. An unanswered question about a distant companion gives way to the sound of a lute.','https://www.guwendao.net/shiwenv_e125d934daaf.aspx']);
  addChapter('wangyuanliang',[1280,'史','狱中两次来访','Two visits to prison','庚辰年中秋与十月','Mid-Autumn and the tenth month, 1280','文天祥先听汪元量弹完一曲。琴师请他作诗，他一时没有写成。十月琴师再来，文天祥已从杜甫诗中选取句子，依着琴曲的分拍重新组合。一个在牢中，一个从门外进来，两人竟还能坐下来商量诗句。','Wang asked for a poem. By the second visit Wen had assembled lines by Du Fu to match the musical sections.',prisonVisit]);
  addChapter('wangyuanliang',[1289,'诗','传言玉女·钱塘元夕','Lantern Festival in Qiantang','南归行迹合读 · 作年未定','Paired with the homecoming','词人先写潮水，它还和过去一样往复。换到下片，灯光竟然有了羞意，仿佛不忍把眼前的人照得太亮。等到结尾，热闹的灯市已经远去，读者听见的是从画楼上传出的角声。','The tide follows its old rhythm. Lights seem reluctant to illuminate the present, and the festival ends with a horn.','https://www.guwendao.net/shiwenv_168a4fd6c1dd.aspx',null,['作年未详','Undated']]);
  person('xiefangde','谢枋得','Xie Fangde','nansong',[1226,1289],'字君直 · 诗人、遗民','Poet and loyalist',['谢叠山','叠山先生'],songShi(425),'《宋史·谢枋得传》','https://www.hugbear.net/hugbear/viewinfobook723.html',
    '信州弋阳人谢枋得在江西领兵抗元，信州失守后改名入闽，在建阳卖卜、讲学。朝代更替，征召他出仕的书信接连到来，他一再拒绝。后来被强送北上，抵达大都，在悯忠寺绝食而死。','After losing Xinzhou, Xie hid in Fujian and taught in Jianyang. He refused calls to serve Yuan and died after being escorted north.',
    '诗中的十年能给作品定年吗？','诗里的时间也可以表示久别。此处将《武夷山中》与他的闽北生活合读，保留山名，不拿诗中数字倒推某一日的登山行程。','A duration in a poem need not be a precise date. The mountain is a literary setting.',print('謝枋得_三才圖會.jpg',48,100,105,194,300),
    [[1275,'信州','领兵守土','A regional command','德祐元年，任江西招谕使、知信州。','Xie took command in Xinzhou.'],
     [1276,'信州','兵败入闽','Flight to Fujian','信州失守，改名避入建宁府境内。','After the city fell he fled to Fujian.'],
     [1278,'建阳','市中卖卜','Life in Jianyang','本传记在市中卖卜，又与当地士子论学。','He told fortunes and taught.',['避居闽北时','In northern Fujian']],
     [1285,'武夷山','诗中山水','A poetic setting','以诗题标示山域，不定位到具体山峰。','The title identifies the mountains, not a summit.',['避居闽北时','In northern Fujian']],
     [1289,'元大都','绝食于悯忠寺','Death in Dadu','至元二十六年四月至京，后移悯忠寺，不食而卒。','Xie died at Minzhong Temple.']],
    [1278,'诗','庆全庵桃花','Peach blossoms at Qingquan Hermitage','建阳隐居经历合读','Paired with Jianyang','陶渊明笔下，渔人沿溪进入桃源。这次换成住在里面的人朝外看。每一片落花都有可能顺着溪水泄露来路。春天越美，越怕外面有人循着花瓣找来。诗到最后，惜花变成了忧惧。','The poem looks out from inside the hidden valley. Each petal floating downstream risks giving away the path.','慶全庵桃花',null,['作年、作地未定','Date and place uncertain']]);
  addChapter('xiefangde',[1285,'诗','武夷山中','In the Wuyi Mountains','闽北山中 · 作年未定','Northern Fujian · undated','开篇连梦里回乡的机会都没有。第二句独自面对青山野水，第三句连雨声也停了。天地这样安静，最后出现的梅花却带来一个极难回答的问题，人要修行多少世，才能活成它的模样？','Even a dream cannot carry him home. In the silence after rain, a plum blossom becomes a measure of the life he hopes to lead.','https://www.guwendao.net/shiwenv_cf40b2692a2f.aspx',null,['作年未定','Undated']]);

  path('从福州到崖山','From Fuzhou to Yashan','沿婺州、温州、福州一路入海，分清两位幼帝的行程。到崖山时，再读一位丞相在船上教的功课。','Trace the two young rulers by land and sea, then read about a minister’s lessons aboard ship.');
  person('songduanzong','宋端宗','Emperor Duanzong','nansong',[1269,1278],'赵昰 · 景炎帝','Zhao Shi',['赵昰','益王'],lastSong,'《宋史·二王本纪》',loyalists,
    '赵昰是度宗之子。临安告急，他和弟弟赵昺离开京城，辗转抵达福州。陈宜中、张世杰、陆秀夫等在那里奉他即位，杨太后听政。福州难守，行朝转入海上。赵昰在井澳遭遇风灾，后来病逝于硇洲。','Zhao Shi left Lin’an with his brother. Crowned at Fuzhou, he fled by sea and died on Naozhou after falling ill.',
    '端宗有没有到过崖山参加决战？','端宗在硇洲去世，赵昺继位后行朝才迁到新会崖山。两位孩子同行过很长一段路，最后一站不同。','Duanzong died on Naozhou before the surviving court moved to Yashan.',court('37.png',17,31,86,120,156),
    [[1276,'婺州','离开临安','Leaving Lin’an','元军抵皋亭山，扈从护送二王奔婺州，今浙江金华。','The princes fled towards modern Jinhua.'],
     [1276,'温州','群臣来会','Rejoining the princes','辗转到温州一带，陆秀夫等赶来追随。','Lu Xiufu and others followed the princes.'],
     [1276,'福州','益王即位','Accession','五月奉立益王，改元景炎，升福州为福安府。','The court adopted the era name Jingyan.'],
     [1278,'硇洲','风灾之后','After the storm','井澳遇风后病重，景炎三年四月卒于今广东湛江硇洲岛。','He died on Naozhou Island off Zhanjiang.']],
    [1276,'政','同一个五月，两座朝廷','One month, two courts','景炎元年五月','Fifth lunar month, 1276','《宋史》把两件相隔数千里的事紧挨着写。赵㬎在上都朝见元帝，受封瀛国公。同月，赵昰在福州即位，改元景炎。把地图从上都移到福州，可以看到一次皇位更替如何从同一座宫殿里的仪式变成南北两个消息。','While one brother received a title from the Yuan emperor at Shangdu, another began a new reign in Fuzhou.',null,'福州']);
  person('songmodi','宋少帝','Zhao Bing','nansong',[1272,1279],'赵昺 · 南宋末帝','Last Song emperor',['赵昺','宋帝昺','宋末帝'],lastSong,'《宋史·二王本纪》',yuanShi(156),
    '赵昺随兄长赵昰离开临安，在福州受封卫王。兄长去世后，大臣在硇洲拥立他，改元祥兴。张世杰统领船队，陆秀夫处理朝政，幼帝在船上读书。祥兴二年二月，元军攻破崖山水寨，陆秀夫背着他投海。','Zhao Bing succeeded his brother on Naozhou. The court moved aboard a fleet and ended when Yuan forces broke its defences at Yashan.',
    '硇洲和崖山相隔多远？','硇洲在雷州半岛以东，崖山在珠江口以西的新会。船队从粤西向东移驻。两点之间只表示先后，不据直线推定航道。','Naozhou lies off the Leizhou Peninsula, far west of Yashan. The pins show sequence, not a sailing chart.',court('38.jpg',51,125,224,330,439),
    [[1276,'福州','封卫王','Prince of Wei','赵昰即位，弟弟赵昺进封卫王。','The younger brother became Prince of Wei.'],
     [1278,'硇洲','继位','Accession','四月即位，五月改元祥兴。','Accession preceded the era change by one lunar month.'],
     [1278,'崖山','移驻崖山','East to Yashan','六月移驻新会崖山，行朝依靠舟师驻守。','The court moved to the fleet at Yashan.'],
     [1279,'崖山','祥兴二年二月','The final battle','崖山战败，赵昺与陆秀夫死于海中。','Zhao Bing and Lu Xiufu died in the battle.']],
    [1278,'史','船队为什么向东走','A fleet turns east','祥兴元年六月','Sixth lunar month, 1278','张世杰曾遣兵攻打雷州，几次交战都未能立足。本纪接着记载，船队已经转向新会。读图时先找到硇洲对面的雷州半岛，再沿海岸向东去崖山，能看见这个朝廷一直在海上寻找可以依托的陆地。','Attempts to take Leizhou failed. The move east reveals the court’s continuing need for a foothold on land.',null,'崖山']);
  addChapter('songmodi',[1279,'史','一座水寨的最后一天','Last day of a floating fort','祥兴二年二月','Second lunar month, 1279','从外面看，元军先断汲水，再从几面迫近。从里面看，船与船用大索相连，幼帝所在的大船很难独自驶离。把元将张弘范的传记和宋廷的本纪对读，一方写怎样攻入，另一方写为什么无法脱身。','Yuan accounts explain the attack. The Song annals show how the connected ships trapped the young ruler. Read the two views together.',yuanShi(156)]);
  person('luxiufu','陆秀夫','Lu Xiufu','nansong',[1236,1279],'字君实 · 左丞相','Chancellor',['陆君实','陆忠烈'],loyalists,'《宋史·陆秀夫传》',lastSong,
    '陆秀夫出身楚州盐城，幼时随家迁镇江，后在李庭芝幕府任职。临安危急，他追随二王南下，与陈宜中等拥立赵昰。端宗死后众人一度想散，陆秀夫主张再立卫王。行朝驻崖山时，他兼理军需、工役与幼帝的课业。','Raised in Zhenjiang, Lu served Li Tingzhi, followed the princes south and organised work and teaching aboard the fleet.',
    '船上写下的记录后来怎样了？','本传记陆秀夫曾把二王经历写成一书，托给邓光荐。史家还交代书的下落后来无从查考。这里采用本传所记，不能把今存的完整故事都当作他的亲笔。','Lu entrusted an account of the princes to Deng Guangjian. Its later fate is unknown.',print('陸秀夫.jpg',68,109,77,199,300),
    [[1238,'京口','随家迁镇江','Childhood in Zhenjiang','本传记三岁随父迁居镇江。','The biography records a childhood move.',['幼年','Childhood']],
     [1276,'温州','追随二王','Following the princes','陆秀夫与苏刘义等追随二王南下。','Lu followed the two princes south.'],
     [1276,'福州','参与拥立','A court reassembled','参与奉立赵昰，任签书枢密院事。','He joined the new court at Fuzhou.'],
     [1278,'硇洲','再立卫王','A second succession','端宗死后，陆秀夫等拥立赵昺。','Lu supported the surviving brother.'],
     [1278,'崖山','海上授书','Lessons afloat','据本传，陆秀夫在军务之间仍抄写《大学章句》。','Lu copied the Great Learning for his pupil.'],
     [1279,'崖山','负帝入海','The last crossing','水寨被攻破，陆秀夫登上幼帝所在的船，负帝赴海。','Lu carried the emperor into the sea.']],
    [1278,'史','海上还有一堂课','A lesson at sea','祥兴元年 · 海上行朝','The court afloat, 1278','在崖山，安排军需、调派工役、起草文书，都落在陆秀夫肩上。《宋史》却在这一串职务之后留下一个小动作，他每天抄写《大学章句》，给幼帝讲读。史书没有留下哪天讲了哪一章，却留下了一个老师仍在备课的身影。','Between logistics and correspondence, Lu copied lessons for the child. The biography preserves a teacher’s routine, not a transcript of his classes.',null,'崖山']);
  addChapter('luxiufu',[1279,'史','一部不知下落的书','The lost account','崖山之后 · 史料去向','After Yashan','陆秀夫生前把二王的事写成一书，托付给邓光荐。崖山战后，邓光荐带着它回到庐陵。传记追到这里，又记下邓死后不知书在何处。读完最后一战，再回头看这条小注，才知道今天还能讲述这段历史，曾经取决于谁把纸页带上了岸。','Deng carried Lu’s account back to Luling. After Deng died the trail went cold. The biography records both the rescue of a book and the limits of our knowledge.']);


  // XIII. Dates before 1271 belong to the Mongol empire.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,yuanRoads:true,
    title:['大元天下·草原帝国与四海交通','The Yuan · steppe empires and maritime routes']});
  const yuanArt=(x,y)=>({sheet:13,crop:[418*x,418*y,418,1254,1254]});
  Object.assign(places,{
    云中大同:['Datong',113.3,40.09],太原:['Taiyuan',112.55,37.87],闻喜:['Wenxi',111.22,35.36],
    六盘山:['Liupan Mountains',106.22,35.64],宝鸡:['Baoji',107.15,34.36],皋亭山:['Gaoting Hills',120.23,30.37],
    怯绿连河:['Kherlen valley',109.2,47.1],和林:['Karakorum',102.84,47.2],基辅:['Kyiv',30.52,50.45],穆希:['Muhi',20.93,47.98],伏尔加河下游:['Lower Volga',46.7,47.3],
    占城沿海:['Champa coast',109.2,13.9],马八儿海岸:['Maabar coast',79.85,10.7],爪哇东部:['East Java',112.5,-7.45],
    邢州:['Xingzhou',114.5,37.07],燕京:['Yanjing',116.37,39.9],怀州:['Huaizhou',112.94,35.09],白浮泉:['Baifu springs',116.26,40.19],积水潭:['Jishuitan',116.37,39.95],
    崇明州:['Chongming',121.65,31.58],上海浦:['Shanghai',121.49,31.23],直沽:['Zhigu',117.21,39.14],刘家港:['Liujiagang',121.26,31.6],
    旌德:['Jingde',118.54,30.29],吉州永丰:['Yongfeng',115.44,27.32],济南:['Jinan',117.02,36.66],真定:['Zhending',114.57,38.14]
  });
  path('三次南下 · 从河东到临安','Three campaigns south','沿太行山、四川山城和长江水道读三场战争。木华黎对阵金朝，蒙哥和伯颜面对南宋。','Follow the wars against Jin and Song through Shanxi, Sichuan and the Yangtze.');
  person('muqali','木华黎','Muqali','yuan',[1170,1223],'札剌儿部 · 国王','Jalayir commander',['木合黎'],yuanShi(119),'《元史》卷一一九·木华黎传',yuanShi('001'),
    '木华黎出自札剌儿部，随铁木真征战，蒙古建国后统领左翼。成吉思汗准备向西用兵，把对金战事托付给他，授太师、国王。他往来太行两侧，收编地方武装，任用降将。病逝闻喜时，金朝仍据有河南。','A Jalayir commander, Muqali led the left wing and took charge of the Jin front. He died before the fall of Jin.',
    '国王在这里指什么？','这是成吉思汗授予的封号。木华黎得以代表大汗发令，所领军队中也有契丹、女真和汉地兵马。','A title granted by Chinggis Khan, carrying delegated command over diverse troops.',yuanArt(0,0),
    [[1212,'云中大同','攻云中','Datong','本传壬申年记攻云中、九原。','The biography dates the attack to 1212.'],
     [1218,'太原','由西京入河东','Into Hedong','从金西京大同南下，太原在这一年进攻的州郡之列。','Taiyuan was among the targets south of Datong.'],
     [1223,'闻喜','渡河还军','Return crossing','渡黄河东还，在闻喜病重去世。','He died at Wenxi after recrossing the Yellow River.']],
    [1218,'史','太行山两侧的军令','Command across the Taihang','河东 · 戊寅年','Hedong, 1218','前一年受封时，木华黎领到一方金印。如今他从大同南下，一个难题也跟着南移。骑兵可以越岭，攻下的州县由谁长久驻守？本传把攻城和任命当地将领写在一起。顺着那些人的名字往下读，能看见一支远征军怎样逐渐把守城的责任留在当地。','The golden seal delegated authority. Appointments after each advance show how local garrisons sustained a mobile army.'],['约1170—1223','c. 1170–1223']);
  person('mongke','蒙哥','Möngke','yuan',[1209,1259],'蒙古大汗 · 元宪宗','Great Khan',['元宪宗','蒙哥汗'],yuanShi('003'),'《元史》卷三·宪宗本纪',songShi(45),
    '蒙哥是拖雷长子，曾随拔都西征，1251年即大汗位。命弟忽必烈进军大理，又派旭烈兀西行。晚年亲率一路军队入蜀，沿途招降、攻取山城，在合州钓鱼山一带去世。诸弟各掌重兵，汗位之争随之而来。','Tolui’s eldest son became khan in 1251. His brothers led campaigns west and south. His death in Sichuan opened a succession dispute.',
    '能断定蒙哥死于炮石吗？','《元史》本纪记去世时间和地点，未说明死因。不同记载有伤病之别，这里只标围城期间去世。','The annals give time and place but do not settle the cause of death.',court('138.jpg',59,16,130,250,333),
    [[1258,'六盘山','驻跸山中','Liupan camp','四月在六盘山接见地方官。','He received local officials in the fourth lunar month.'],
     [1258,'宝鸡','留辎重而南','Leaving baggage behind','七月留辎重于六盘山，由宝鸡进兵。','The army advanced through Baoji.'],
     [1259,'钓鱼城','合州围城','Siege of Hezhou','王坚守城，蒙哥于围城期间去世。','Wang Jian held the fortress. Möngke died during the siege.']],
    [1259,'史','山城下的大汗','A khan beneath the fortress','合州 · 钓鱼山','Hezhou, 1259','本纪写到合州，先有遣人招降，再有攻城。把视线移到山下，嘉陵江绕山而过，城内守军可以据高临水。围攻延续到夏秋之交，蒙哥去世。若把这一天直接接到忽必烈登基，中间便漏掉了阿里不哥也被拥立的另一场大会。','A failed summons preceded the siege. After the khan died, separate assemblies acclaimed Khubilai and Ariq Böke.']);
  person('bayanbaarin','伯颜','Bayan of the Baarin','yuan',[1236,1295],'八邻部 · 统军南征','Baarin commander',['巴颜','巴邻部伯颜'],yuanShi(127),'《元史》卷一二七·伯颜传',songShi(47),
    '伯颜出身蒙古八邻部，早年在西域，奉旭烈兀之命入朝，留在忽必烈身边。受命伐宋后，他在襄阳会师，渡长江取鄂州，击败贾似道所部，进至临安城外。后来又北上领军，在元成宗即位时主持宿卫。','Sent east by Hülegü, Bayan stayed with Khubilai. He led the advance on Lin’an and later served on the northern frontier.',
    '哪一位伯颜？','此人是忽必烈时统军伐宋的八邻部伯颜。元顺帝初年掌权的蔑儿乞部伯颜生活在后来。','The conqueror of Lin’an predates the Merkit minister of the late Yuan.',yuanArt(1,0),
    [[1274,'襄阳','汉水会师','Assembly','分三路南进，伯颜与阿术居中。','Bayan and Aju led the centre.'],
     [1274,'鄂州','渡江取鄂','Crossing','军队渡江，鄂州降。','Ezhou surrendered.'],
     [1275,'丁家洲','击败宋军','River battle','与贾似道统率的宋军交战。','Bayan defeated Jia Sidao’s forces.'],
     [1276,'皋亭山','临安城外受降','Outside Lin’an','宋使携降表及国玺至军前。','Song envoys brought the surrender and seal.']],
    [1275,'史','江面上谁先退了','Retreat on the river','丁家洲 · 两军对读','Dingjiazhou, 1275','《元史》把镜头放在岸边的骑兵和江上的大船之间，沿岸夹进，船队随之压上。《宋史》贾似道传则把溃败拆成几个动作，前军先退，鸣金之后，后面的船也掉头了。把两边的叙述放回同一段江道，才能看清一道命令能传多远。','Yuan accounts follow horsemen and ships. The Song account follows orders and retreat through a crowded fleet.']);
  addChapter('bayanbaarin',[1276,'史','国玺到了皋亭山','The seal at Gaoting','临安城北 · 德祐二年','North of Lin’an','在临安城内，商量的是谁出城递交降表。到了城外，伯颜还要安排谁入城接收府库、图籍。后来江南藏书与档案走上海路，这批船留下的经验，又被用来筹划北运粮食。','Receiving the seal led to taking custody of archives. Their transport by sea later informed plans to ship grain.',yuanShi('093')]);


  path('和林以远 · 草原与季风','Beyond Karakorum','沿诸王西征走到伏尔加河，再随一位畏吾儿使臣望向印度洋。两路相隔半个世纪。','Compare a western campaign with voyages half a century later.');
  person('ogedei','窝阔台','Ögedei','yuan',[1186,1241],'蒙古大汗 · 元太宗','Great Khan',['元太宗','窝阔台汗'],yuanShi('002'),'《元史》卷二·太宗本纪',yuanShi(101),
    '成吉思汗第三子窝阔台在怯绿连河流域即位。任内蒙古与南宋合兵灭金，随后诸王大举西征。草原上开始营建和林城和宫室，沿途设置驿站，牧户要供给往来使臣所需的马匹、食物和车辆。','Chinggis Khan’s third son presided over the fall of Jin, western campaigns, the building of Karakorum and a relay network.',
    '这里为何称元太宗？','窝阔台去世三十年后才有大元国号。元太宗是后世追称，在位时他是蒙古大汗。','The dynastic title is retrospective. The name Great Yuan dates from 1271.',court('136.jpg',57,63,150,250,318),
    [[1229,'怯绿连河','诸王大会','Assembly','据本纪标克鲁伦河流域，具体会址从略。','Regional marker for the Kherlen assembly.'],
     [1234,'蔡州','金亡','Fall of Jin','蒙古和宋军合围蔡州。标战场，大汗未亲临。','Battle site of the joint siege, not a personal visit.',true],
     [1235,'和林','筑城与远征','City and campaign','本纪同年记筑和林城、建万安宫和派诸王西征。','The annals pair construction with orders for a western expedition.',true]],
    [1235,'政','和林城外的下一匹马','The next horse','和林 · 驿传','Karakorum and the relays','宫殿可以标出权力的中心，消息怎样从这里走到远方？《元史·兵志》把驿传叫作站赤，分水陆，列出各站要备的牲畜与舟车。换一匹马就能继续赶路的使臣，身后是沿线许多户人家常年的饲养与供给。','Relay stations made fresh mounts available. Their speed depended on the households feeding animals and supplying transport.',yuanShi(101)]);
  const batuRef='https://szzy.7lue.cn/read/1a0ee984fa9c5a8c237bd9367a608356/66ed18f30e424272cc91f1e74284f304.md';
  person('batu','拔都','Batu','yuan',[1205,1256],'术赤之子 · 西征统帅','Son of Jochi',['拔都汗'],batuRef,'《中国大百科全书·中国历史》拔都条',yuanShi('002'),
    '拔都是成吉思汗长子术赤之子。窝阔台命诸王西征，拔都居统帅地位。大军攻入罗斯诸地，继而进至匈牙利。回师后，他以伏尔加河下游为统治重心，支持蒙哥即位。此后术赤家族的汗国与元廷各有政治中心。','Jochi’s son led a coalition into Rus and Hungary. Based on the lower Volga, he supported Möngke’s accession.',
    '图上的点都能落实到拔都本人吗？','基辅、穆希标军队作战区域，伏尔加河标驻地范围。西征分兵多路，无法把全军行程拼成一人的逐日路线。','Pins locate armies and a regional base. Separate columns followed different routes.',print('Batu_Khan_on_the_Throne_by_Rashid_al-Din_(cropped).jpg',164,0,325,585,811),
    [[1235,'和林','西征之命','Orders','与和林筑城同年。标蒙古政权中心，会址不确指。','Political centre, not an exact assembly site.',true],
     [1240,'基辅','攻陷基辅','Kyiv captured','蒙古军攻陷第聂伯河畔的基辅，城遭破坏。','The city on the Dnieper suffered devastation.',true],
     [1241,'穆希','赛约河畔','At the Sajó','拔都、速不台所部击败匈牙利军队。','Forces under Batu and Subutai defeated the Hungarian army.',true],
     [1243,'伏尔加河下游','回到也的里河','Volga base','回师至伏尔加河流域。点位不指萨莱城遗址。','Regional base, not the ruins of Sarai.',true]],
    [1241,'史','同一张图上的两支军队','Two armies','匈牙利 · 穆希','Muhi, Hungary','在穆希交战的同一个月，另一路蒙古军在今天波兰的莱格尼察附近作战。地图只标拔都这一路。再往东看，传记里的也的里河就是伏尔加河。回军之后，这条河成为术赤后裔经营草原与沿河城镇的重要轴线。','A separate column fought at Legnica that month. The Volga became central to Jochid power.'],['生卒年有异说，卒于1255或1256年','Dates disputed, died 1255 or 1256']);
  person('yiheimishi','亦黑迷失','Yighmish','yuan',[1265,1300],'畏吾儿人 · 海外使臣','Uyghur envoy',['亦黑迷实'],yuanShi(131),'《元史》卷一三一·亦黑迷失传',yuanShi(210),
    '亦黑迷失以宿卫出身，奉忽必烈之命多次渡海。他携带诏命，也带回药物与医者。至元二十九年，朝廷决定出兵爪哇，史弼掌军事，亦黑迷失掌海道。返航后因放走当地首领获罪，后来又获发还被没收的财物。','A palace guard turned envoy, Yighmish sought medicines overseas and oversaw maritime affairs during the Java campaign.',
    '传中四次渡海是终身总数吗？','这是一次君臣问答中的自述，写在征爪哇之前。古国疆域多有变化，地图取沿海区域，未定具体登陆港。','His answer to the khan preceded the Java expedition. Coastal markers do not identify ports.',yuanArt(1,1),
    [[1281,'占城沿海','招谕占城','Mission to Champa','标奉命招谕的地区，约在今越南中南部。','Destination region in present-day Vietnam.',true],
     [1287,'马八儿海岸','奉使马八儿','Mission to Maabar','印度东南岸。此年系受命，传记称途中阻风，行一年才到。','Year of commission. Adverse winds delayed arrival in southeast India.',true],
     [1292,'泉州','受命掌海道','Maritime command','至元二十九年十一月会师泉州，十二月从后渚启航。此处按元代纪年标示。','Assembly port of the Java expedition.',true],
     [1293,'爪哇东部','战后撤军','Retreat','元军卷入当地政权之争，最终撤回。','The Yuan force withdrew after intervening in local conflicts.',true]],
    [1287,'史','等风的一年','Waiting for wind','马八儿 · 奉命之年','Maabar mission','从中国海岸画一条线到印度很容易。亦黑迷失的传记却在去程写下因风受阻、历时一年。奉命寻访的是佛教圣物，回程记下的还有医生、药物和紫檀木。同行的医者让我们知道，海上流动的还有一门治病的手艺。','A voyage in search of Buddhist relics took a year. The doctors who returned carried medical skills across the sea.'],['生卒未详，1265年入宿卫','Dates unknown, recorded from 1265']);
  addChapter('yiheimishi',[1293,'史','爪哇岛上的撤军之议','A divided command','爪哇 · 至元三十年','Java, 1293','出航前忽必烈嘱咐诸将，到了爪哇先遣使来报。战局逆转，诸将议归，掌海道的亦黑迷失提出依原令先奏，史弼和高兴没有听从。传记留下这场争论，也留下一个难题，海上的军队能否等到远方的回音？','When the generals debated withdrawal, Yighmish urged sending a report first. The commanders sailed without waiting.']);


  path('建都、兴学与授时','City, school and calendar','两座都城怎样营建，国子学教些什么，冬至又怎样测定？从一座城走到一根表。','Explore the capital, a classroom and the gnomon that measured the solstice.');
  person('liubingzhong','刘秉忠','Liu Bingzhong','yuan',[1216,1274],'字仲晦 · 参预建都','Court adviser',['子聪','刘子聪'],yuanShi(157),'《元史》卷一五七·刘秉忠传',yuanShi('007'),
    '刘秉忠家居邢州，早年出家，法名子聪，入忽必烈幕府后多次上书论政。他建议选派地方官招集流民，又受命在滦水北岸相地筑城，后来参与营建燕京新城。大元国号、朝仪和官制的议定都有他的参与。','Formerly a monk named Zicong, Liu advised Khubilai on resettlement, two capitals, court ritual and the dynastic name.',
    '中都和大都相隔多远？','本传所说至元四年营建的中都新城，后来改名大都。图上两名同指今北京城区，与更早的金中都城址有别。','The new Zhongdu became Dadu. Its site differs from the older Jin capital.',print('劉秉忠_三才圖會.jpg',93,183,320,491,736),
    [[1245,'邢州','故乡的户口','A depleted hometown','上书陈述战后人户凋零，建议择官招复。','He urged resettlement in his home region.',['入幕后 · 年未详','Undated proposal']],
     [1256,'元上都','滦水北岸建开平','Kaiping','忽必烈命其择地，开平后来升为上都。','He selected the site of the future Shangdu.'],
     [1267,'燕京','筑中都新城','A new capital','受命营建中都，兴建宗庙宫室。','Work began on palaces and ancestral temples.'],
     [1271,'元大都','奏建国号','Dynastic name','奏建国号大元。地图沿用后来的都名。','He proposed Great Yuan. The map uses the later city name.',true]],
    [1267,'政','一座新城从哪里算起','Where a city begins','中都 · 至元四年','Zhongdu, 1267','先在滦水北岸选址，再到燕京经营新城。刘秉忠传写两次建城，一处落笔在山水方位，一处特意提到宗庙。对穿行草原与农耕地带的朝廷而言，两座城后来都要接待皇帝和随行官员，驿路把两地连成一年往返的路程。','One account describes terrain, the other ancestral temples. Seasonal travel connected the two seats of government.']);
  addChapter('liubingzhong',[1271,'政','定国号与改都名','Naming the dynasty','至元八年 · 建国号诏','Dynastic proclamation','这一年忽必烈颁诏，取意于《周易》乾卦，定国号为大元。刘秉忠传把建国号和改都名紧接着写，容易读成同年。对照世祖本纪，中都改称大都还要等到至元九年，也就是1272年。','The proclamation drew on the Book of Changes. The capital received the name Dadu the following year.',yuanShi('007')]);
  person('xuheng','许衡','Xu Heng','yuan',[1209,1281],'字仲平 · 号鲁斋','Teacher and scholar',['许鲁斋'],yuanShi(158),'《元史》卷一五八·许衡传',yuanShi(164),
    '许衡字仲平，金末辗转求学。忽必烈治理关中时，召他主持京兆教育。入朝后任国子祭酒，挑选年长学生陪伴幼童读书，把日常礼节也编进课程。晚年与王恂、郭守敬等议定新历，主张从实际观测冬至入手。','Xu taught in Shaanxi, directed the imperial school and worked on calendar reform with Wang Xun and Guo Shoujing.',
    '伴读是给老师打下手吗？','许衡请来的伴读分住各斋，担任斋长。学生从起居到问答都有年长同学可学。','Senior students lived in the school and led its residential groups.',print('至聖先賢半身像_冊-120-許衡.jpg',633,1040,1220,2415,3320),
    [[1254,'长安','京兆兴学','Teaching in Jingzhao','主持京兆学事，传记记载家长送子来学。','Families brought children to study.',['忽必烈治关中时','During the Shaanxi administration']],
     [1271,'燕京','教蒙古子弟','Imperial students','任集贤大学士兼国子祭酒。','Xu took charge of young Mongol pupils.'],
     [1276,'元大都','应召议历','Reforming the calendar','与王恂等讨论测定节气。','He advised on solar observations.'],
     [1280,'元大都','新历奏上','Presentation','新历获名授时历。标奏进地。','The court named the new calendar Shoushi.',true]],
    [1271,'政','十二位伴读','Twelve senior students','国子学 · 至元八年','Imperial school','孩子们年纪小，许衡先请来十二名伴读，分别住进各斋，担任斋长。日常进退应对，由年长者带着学。遇到疑问，身边就有人可以商量。这份名单比一张书目更能让人想象当时学舍里的声音。','Twelve older companions modelled conduct and answered questions. The list of people brings the school to life.']);
  person('guoshoujing','郭守敬','Guo Shoujing','yuan',[1231,1316],'字若思 · 天文水利','Astronomer and engineer',['郭若思'],yuanShi(164),'《元史》卷一六四·郭守敬传',yuanShi(158),
    '郭守敬是邢州邢台人，熟习天文、水利与仪器制作。张文谦举荐他面陈水利六事。改历时他与王恂等分工，创制简仪、高表，组织多地观测。后来又踏勘大都附近水源，提出引白浮泉水入城，使漕船能够抵达积水潭。','Guo designed astronomical instruments, organised observations and proposed a water supply for the canal into Dadu.',
    '授时历是谁的作品？','许衡、王恂、郭守敬等共同参与。测验、推算、审定各有分工，传记与历志合读才能见到这个团队。','Observation, calculation and review were shared by a team.',yuanArt(2,0),
    [[1276,'元大都','受命修历','Reform begins','与王恂等汇集南北历家。','Specialists assembled from north and south.'],
     [1280,'元大都','授时历告成','Shoushi calendar','至元十七年冬颁新历，次年施用。','Promulgated in winter for use the following year.'],
     [1291,'白浮泉','建议引泉','A new intake','踏勘后进水利建议，图示引水源头。','Source named in his proposal.',true],
     [1293,'积水潭','通惠河得名','Tonghui Canal','忽必烈见积水潭舟船云集，为河赐名。','Khubilai named the canal after seeing the boats.',true]],
    [1280,'史','怎样从影子里找冬至','Finding the solstice','大都 · 授时历','The Shoushi calendar','正午量一根直表的影子，冬至前后影子最长，相邻几天却差得极少。郭守敬把表做高，影长的细小差别随之放大。影子边缘变模糊怎么办？景符上的小孔让太阳成像，观测者便能更清楚地辨认读数的位置。','A tall gnomon amplified small changes in shadow length. A pinhole device helped observers locate the solar image.']);
  addChapter('guoshoujing',[1293,'政','船怎样进得了积水潭','Boats in the capital','通惠河 · 至元三十年','Tonghui Canal','白浮泉在城北，水先向西绕行，再经瓮山泊入城。看似舍近求远，沿着地势走，才能把水留在足够的高度。船从通州方向来，一道道闸门分段蓄泄。忽必烈在积水潭看见船只密集，眼前正是引水与节水两件事合在一起的结果。','A long contour route preserved elevation. Locks managed the descent towards Tongzhou, allowing boats into the capital.']);


  const baotu='https://digitalarchive.npm.gov.tw/Collection/Detail?dep=P&id=323';
  const nongshu='https://www.chnmuseum.cn/zp/zpml/gjwxbt/202203/t20220301_254053.shtml';
  path('米船、诗卷与木活字','Grain, brush and type','从长江口起航，去济南看一卷书法，再到皖南看县志怎样印出来。','From the Yangtze estuary to a Jinan scroll and an Anhui printing workshop.');
  person('zhuqing','朱清','Zhu Qing','yuan',[1276,1303],'字澄叔 · 海运','Maritime transport',['朱澄叔'],yuanShi('093'),'《元史》卷九十三·食货志海运条','新元史/卷182',
    '崇明人朱清与张瑄熟悉长江口水道。元军接收南宋图籍后，两人参与由海路北运。后来朝廷试运江南粮食，他们又和罗璧等承办。运粮规模扩大，朱清参与整合海运机构，也参与另选航线。大德年间朱、张两家获罪。','Zhu Qing and Zhang Xuan helped move Song archives and later grain by sea. Zhu advised on new routes and helped oversee the transport service.',
    '船上的粮食全送到了吗？','《食货志》有些年份分列起运数与到达数，中间有损失。数量单位保留原书的石，不直接换算成今天的吨。','The fiscal record separates quantities loaded and received. Its grain measures are retained.',yuanArt(2,1),
    [[1276,'崇明州','图籍出海','Archives by sea','接收宋廷图籍后由崇明州海运，古沙洲位置随水道变迁。','The estuary islands have shifted.',['平宋之际','During the conquest']],
     [1282,'上海浦','造船试运','Trial shipment','以上海标示罗璧等承办区域，文献未详首航码头。','Administrative area, exact pier unknown.',true],
     [1283,'直沽','次年方到','Arrival','首批海运粮船次年抵直沽。点位指船队。','The fleet arrived the following year.',true],
     [1292,'刘家港','另开海道','A new course','朱清等提出旧道险恶，志书记新道从刘家港出洋。','Departure point of the revised route.',true]],
    [1282,'政','六十条船的试航','Sixty ships','江南 · 至元十九年','Jiangnan, 1282','伯颜想起运送宋朝图籍的旧事，建议试走海路运粮。罗璧、朱清、张瑄等奉命造平底海船六十艘，运粮四万六千余石。船队沿山寻泊，又误了风期，次年才到直沽。把起运和到达分成两站，就能看见第一次试航付出的时间。','Sixty flat-bottomed ships carried over 46,000 shi. Searching for shelter and missing favourable winds delayed arrival until the next year.'],['生年未详—1303','Birth unknown–1303']);
  addChapter('zhuqing',[1292,'史','从刘家港开洋','Off Liujiagang','长江口 · 改道','Estuary routes','《食货志》写新旧航路，最密集的是沙嘴、岛屿和转向。靠岸航行容易辨认山形，也容易碰上浅滩。把船开到离岸更远的水域，水手又得学会在看不见岸的地方认方向。图上的港口是读这份航路记录的起点。','The list of shoals and turns captures a trade-off between visible landmarks and deeper offshore water.']);
  person('wangzhennong','王祯','Wang Zhen','yuan',[1295,1313],'字伯善 · 农学家','Agronomist',['王伯善','王祯农书'],nongshu,'中国国家博物馆藏《农书》说明','https://zh.wikisource.org/zh-hans/王禎農書/卷二十二',
    '王祯先后任旌德、永丰县令，两地分属今安徽、江西。在地方任上，他把各地耕作经验编入《农书》，用图和文字说明农具的构造与用法。他还试验木活字排印，曾以县志试印。今天在农具图谱之后，仍能读到他留下的排字方法。','A magistrate in Jingde and Yongfeng, Wang compiled an illustrated agricultural manual and tested wooden movable type on a local gazetteer.',
    '《农书》也是木活字印的吗？','国博藏品说明将木活字试印的《旌德县志》与1313年雕版刊印的《农书》分列。两本书用了不同的工艺。','The gazetteer used movable type. The 1313 agricultural manual used woodblocks.',yuanArt(0,1),
    [[1295,'旌德','出任县令','Magistrate','在旌德开始编撰农书。','He began compiling the manual.'],
     [1298,'旌德','木活字试印','Trial printing','在任期间试印《旌德县志》百部。','A hundred copies of the gazetteer were printed.',['旌德任内','Jingde tenure']],
     [1300,'吉州永丰','调任永丰','Transfer','调任今江西永丰，继续编书。','He continued compiling in Jiangxi.'],
     [1302,'吉州永丰','初稿完成','First draft','据国博藏品说明，调任两年后完成初稿。','The museum dates the draft two years after transfer.']],
    [1298,'科','怎样从几万个字里找一个字','Finding one character','旌德 · 造活字印书法','Jingde, movable type','刻好一批木字，排书时最费事的可能是找字。王祯把字依韵分类，放到可以转动的字盘上。一个人念字，另一个人转盘拣字。书印完了，版要拆开，字还得放回原来的位置。这个顺序也决定下一本书能印得多快。','Rotating cases organised type by rhyme. One worker called out characters, another selected them and later returned them to their places.'],['生卒未详，元代中期任官','Dates unknown, active in the middle Yuan']);
  addChapter('wangzhennong',[1302,'史','把一架农具画给异乡人','Drawing a farm tool','永丰 · 《农书》初稿','Yongfeng, first draft','两地的农人可能用不同的名字称呼同一件工具。翻到《农器图谱》，先看图上人站在哪里，手握哪根木杆，再看文字怎样说部件和用法。图能跨过方言的阻隔，文字则补出一幅静止的图没法演示的动作。','A drawing shows where to stand and what to hold. Words supply the movement a still image cannot convey.']);
  person('zhaomengfu','赵孟頫','Zhao Mengfu','yuan',[1254,1322],'字子昂 · 号松雪道人','Calligrapher and painter',['赵子昂','赵松雪','赵孟俯'],yuanShi(172),'《元史》卷一七二·赵孟頫传',baotu,
    '赵孟頫是宋宗室后裔，家在湖州。宋亡后居乡读书，经程钜夫访求人才而入元廷。出任济南路同知时，他参与地方政务，也把泉水、湖山写入诗卷。晚年官至翰林学士承旨。诗、书、画在他留下的卷轴上常可相互参看。','A descendant of Song royalty, Zhao entered Yuan service and administered Jinan. His poems and calligraphy preserve views of its springs.',
    '卷上所有诗都是赵孟頫写的吗？','故宫著录把本幅与后人题跋分开。《趵突泉》从本幅抄录，只收本题八句。卷后其他人的和诗另有作者。','The transcript distinguishes Zhao’s work from later colophons. Only his eight lines belong to this poem.',historical('Copy_of_a_Portrait_of_Zhao_Mengfu.png',108,82,395,630,630),
    [[1254,'湖州','湖州赵氏','Family home','标家族居地。','Home of his family.',true],
     [1286,'元大都','受荐入朝','At court','程钜夫访求江南人才，赵孟頫获荐入见。','Cheng Jufu recommended him.'],
     [1292,'济南','出任济南路同知','Serving in Jinan','总管缺任，赵孟頫独署府事。','He handled affairs while the senior post was vacant.']],
    [1292,'诗','趵突泉','Baotu Spring','济南 · 诗与手卷','Jinan and the scroll','开头把泉眼缩成一只玉壶。再读到山名和湖名，雾气已经蒸到华不注山，水声一直震到大明湖。一眼泉铺开成一座城。最后诗人俯身洗去尘土，那片山水又收进一个人的怀抱。','The spring expands from a jade vessel to mountain and lake, then returns to the poet washing off dust.',baotu,null,['济南任职始于1292年 · 诗作年未详','Jinan posting from 1292, poem undated']]);


  const quDate=['元代 · 作年未详','Yuan · undated'];
  const drama='宋元戲曲史/附錄';
  const artist=name=>'https://www.guwendao.net/authorv.aspx?name='+name;
  Object.assign(places,{杭州西湖:['West Lake',120.14,30.24],咸阳故城:['Qin Xianyang',108.84,34.4]});
  path('曲中山河 · 一城与四季','Cities and seasons in song','杭州在关汉卿笔下铺开。马致远用小令和套曲写两种秋思，白朴让同一支曲牌唱过四季。','Explore Hangzhou, two songs of autumn, and four seasons in one tune.');
  person('guanhanqing','关汉卿','Guan Hanqing','yuan',[1220,1310],'号已斋叟 · 杂剧与散曲','Playwright',['已斋叟','己斋叟','窦娥冤'],drama,'王国维《宋元戏曲史》附录所辑曲家资料',artist('关汉卿'),
    '关汉卿活跃于元代前期，传世杂剧有《窦娥冤》《救风尘》《单刀会》等。他善于让身处困境的人开口说话，几句对白就能听出身份与处境。读他的散曲，也能听见独守南窗的人和穿行杭州街巷的人各自的语气。','Guan wrote plays including The Injustice to Dou E. His songs move between intimate monologue and the voice of a bustling city.',
    '杭州是他的确切行踪吗？','《录鬼簿》有大都人之说，籍贯尚有异议。《杭州景》确实写到杭州和西湖，未据此给他排定某年南游的行程。','Sources differ on his origins. The song describes Hangzhou but cannot date a visit.',print('Guanhanqing.jpg',200,155,280,613,800),
    [[1280,'元大都','曲家著录','Biographical tradition','以大都作为曲家资料的阅读起点。四季小令写作地不详。','Biographical association only. The songs are undated.',quDate],
     [1281,'杭州','城中街衢','City streets','套曲写街市、楼阁和江边亭榭。标作品地点。','Cityscape in the suite.',quDate],
     [1282,'杭州西湖','尾曲远望','Closing view','尾曲转向西湖暮山。此处是曲中远景。','The closing view turns to West Lake.',quDate]],
    [1280,'诗','双调·大德歌·春夏秋冬','Four seasons of longing','四首小令 · 作地未详','Four short songs','春天在等一封信，到了夏天，镜子前少了画眉的人。秋天的声音最多，虫声退了还有雨声。冬天忽然把门掩上，读到末尾才看见人仍在栏边。四支小令各自收束，连起来读，等候有了一整年的长度。','Letters, a mirror, insects and a closed door carry the waiting voice through four separate songs.','大德歌'],['生卒年未详 · 元代前期','Dates unknown, early Yuan']);
  addChapter('guanhanqing',[1281,'诗','南吕·一枝花·杭州景','Scenes of Hangzhou','杭州 · 三支联套','Hangzhou in three sections','开篇一口气说出新旧两朝，紧接着就挤进人群。中段像在街口不断转身，盐场是白的，吴山是绿的，钱塘江有玻璃的光。等到了西湖，方才说得那么快的那个人，竟嫌画笔落不下去。','After naming two dynasties the singer plunges into the crowd. The final view defeats the painter’s brush.','一枝花·杭州景']);
  person('mazhiyuan','马致远','Ma Zhiyuan','yuan',[1250,1324],'号东篱 · 散曲家','Poet and dramatist',['马东篱','汉宫秋'],drama,'王国维《宋元戏曲史》附录所辑曲家资料',artist('马致远'),
    '马致远号东篱，元代曲家。曲家资料记他曾任江浙行省务官，任期不详。杂剧《汉宫秋》写王昭君出塞。他还把同一个秋思题目写成两种篇幅，一支小令收在黄昏的古道，一套散曲却让人从帝王宫阙一直走到篱边酒席。','Ma wrote Autumn in the Han Palace and served in the Jiangzhe administration. His two autumn songs differ greatly in scale.',
    '小桥流水能定位到哪一座桥？','曲里没有地名。地图用大都提示籍贯一说，用杭州提示江浙行省治所，均不作为小令写作地。','The bridge is unnamed. Neither the traditional place of origin nor the provincial seat locates the poem.',yuanArt(1,2),
    [[1280,'元大都','籍贯一说','Reported origin','大都人一说有异议。小令中的古道没有确切地名。','Traditional origin only. The road is unnamed.',quDate],
     [1281,'杭州','江浙行省','Provincial seat','仅标行省治所，具体任职地点和任年未详。','Seat of the province, exact posting unknown.',['任期未详','Posting undated']],
     [1282,'咸阳故城','套曲怀古','Remembered palaces','取秦都示意套曲所咏秦宫。未据此推定西行。','Literary reference to Qin palaces, not a visit.',quDate]],
    [1280,'诗','越调·天净沙·秋思','Autumn thoughts · Tianjingsha','小令 · 五句','A short song','前三句一共摆出九样东西。桥边有住处，路上却只有一匹疲惫的马。再往下读，太阳落了，直到最后一句，人才在画面里有了名字。回看桥边的人家，便懂得行路的人为何偏偏注意到它。','Nine images precede the sunset. Only the ending reveals the traveller who sees a home beside the bridge.','天淨沙·秋思'],['约1250—1321至1324年间，生卒有异说','c. 1250–1321/24, disputed']);
  addChapter('mazhiyuan',[1282,'诗','双调·夜行船·秋思','Autumn thoughts · Yexingchuan','套数 · 七支联套','Suite in seven sections','开头把百年光阴压成一场梦，中间让秦汉宫阙、魏晋兴亡轮番过去。到了第五支，低头一看，床前一双鞋就能说尽无常。最后一支忽然忙起来，蚂蚁、蜜蜂、苍蝇各有各的争夺，唱曲的人却转身煮酒去了。','The suite moves from vanished dynasties to shoes by a bed. The final rush of insects gives way to wine.','https://www.guwendao.net/shiwenv_37c49c241c71.aspx']);
  person('baipu','白朴','Bai Pu','yuan',[1226,1306],'字仁甫 · 号兰谷','Playwright and lyricist',['白仁甫','白兰谷','梧桐雨'],artist('白朴'),'白朴小传与《天籁集》相关资料',drama,
    '白朴幼年经历金末汴京战乱，承元好问照料，后来居真定，晚年寓居金陵。他写下《梧桐雨》《墙头马上》等杂剧，又有词集《天籁集》传世。长篇戏曲能写几代人的悲欢，到了四季小令里，他只用几笔颜色便让人知道时令。','After the siege of Kaifeng, Bai was cared for by Yuan Haowen. He lived in Zhending and later Jinling and wrote plays and lyrics.',
    '四季写的是金陵吗？','四首都没有写明地点。金陵是白朴晚年寓居地，借此合读全组，四幅景物不逐一落到实地。','Jinling is a later residence. None of the four songs identifies the landscape.',yuanArt(2,2),
    [[1233,'开封','汴京离乱','Flight from Kaifeng','金末汴京陷落，年幼的白朴由元好问照料。','Yuan Haowen cared for the child.'],
     [1250,'真定','寓居河北','Zhending','曾居今河北正定。','He lived in present-day Zhengding.',['寓居时期','Residence undated']],
     [1290,'金陵','晚居江南','Later life','晚年寓居今南京。四季曲作年未详。','A later residence. The songs are undated.',['晚年 · 曲作年未详','Later life, songs undated']]],
    [1290,'诗','越调·天净沙·春夏秋冬','Four seasons · Tianjingsha','同调四首 · 随晚居地合读','Four songs in one tune','春天从楼阁望到院里的秋千，夏天连瓜的甜味都能尝到。秋天开头的残霞和寒鸦压低了颜色，一只飞鸿掠过，下面忽然铺满青、绿、白、红、黄。冬天先让人听见号角，末了只剩淡烟里的村落。','The songs move from a spring courtyard to summer sweetness, a sudden spread of autumn colours and a distant winter village.','天淨沙_(白樸)'],['1226—1306年后，卒年未详','1226–c. 1306 or later']);



  // XIV. Keep associations distinct from journeys and later charges distinct from verdicts.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,mingRise:true,
    title:['元末烽烟·群雄逐鹿与大明开国','The fall of Yuan and the founding of Ming']});
  const mingArt=(x,y)=>({sheet:14,crop:[418*x,418*y,418,1254,1254]});
  const ms=n=>wiki('明史/卷'+String(n).padStart(3,'0'));
  const rebels=ms(122),rivals=ms(123),scholars=ms(128),writers=ms(285);
  Object.assign(places,{
    '应天府（金陵）':['Yingtian (Nanjing)',118.79,32.04],栾城:['Luancheng',114.65,37.88],永年:['Yongnian',114.72,36.7],颍州:['Yingzhou',115.82,32.89],
    武安:['Wuan',114.2,36.7],亳州:['Bozhou',115.78,33.87],安丰:['Anfeng (Shouxian)',116.78,32.58],
    汴梁:['Bianliang',114.35,34.8],瓜步:['Guabu',118.98,32.26],白驹场:['Baiju saltworks',120.37,33.05],
    高邮:['Gaoyou',119.44,32.79],平江路:['Pingjiang',120.62,31.31],采石矶:['Caishi',118.46,31.67],
    洪都:['Hongdu',115.89,28.68],鄱阳湖:['Lake Poyang',116.24,29.28],巢湖:['Lake Chao',117.56,31.57],
    瞿塘关:['Qutang Gorge',109.58,31.04],曲靖:['Qujing',103.8,25.49],捕鱼儿海:['Lake Buir',117.72,47.8],
    建昌:['Jianchang',102.27,27.89],和州:['Hezhou (Hexian)',118.35,31.72],
    宁国县:['Ningguo',118.98,30.63],青田:['Qingtian',120.29,28.14],婺州:['Wuzhou (Jinhua)',119.65,29.1],
    夔州:['Kuizhou',109.46,31.02],松江府:['Songjiang',121.23,31.01],吴淞江畔:['Wusong River',120.94,31.29],
    雨花台:['Yuhuatai',118.78,32.0],富春山:['Fuchun hills',119.7,29.77],处州:['Chuzhou (Lishui)',119.92,28.45]
  });
  path('红巾初起 · 从颍州到汴梁','The Red Turbans','祖籍、举兵地、都城和避难地分开看。沿三个人的命运读懂龙凤纪年。','Separate family origins from battle sites and follow the court of the Longfeng era.');
  person('hanshantong','韩山童','Han Shantong','yuan',[1300,1351],'红巾起事倡议者','Religious organiser',['韩山童起事'],yuanShi('042'),'《元史》卷四十二·顺帝纪',rebels,
    '韩山童家族原籍栾城，先人因白莲会事迁往永年。元末，他借弥勒下生之说吸引信众。刘福通等人又称他是宋徽宗后人，约定以红巾为号。起事计划泄露，韩山童被捕遇害，妻子杨氏带着儿子韩林儿逃往武安。','Han spread a millenarian message. His arrest separated his fate from that of the uprising and the son who survived him.',
    '宋室后裔的说法可靠吗？','《元史》把这一说法记在刘福通等人名下。它能说明起事者如何号召人众，不能据此补出一份宋室家谱。','The claim is attributed to organisers. It does not establish imperial descent.',mingArt(0,0),
    [[1330,'栾城','祖籍','Family origins','史书追溯家世的起点，不据此认定出生地。','Family origin only.',['先世','Ancestry']],
     [1340,'永年','先人迁居','Family migration','以广平府永年县旧治一带标家族迁居地。','The old county seat marks a family association.',['先世迁居','Family association']],
     [1351,'颍州','事泄被捕','Arrest','标刘福通起兵区域。史传未详韩山童被捕的具体地点。','Uprising area, not a documented arrest site.',true]],
    [1351,'史','一条红巾，两种号召','Two appeals','至正十一年 · 颍州','Yingzhou, 1351','把两部史书放在一起读，先出现的是弥勒下生的预言，随后才是恢复宋室的说法。前者许诺将有新世，后者借一个旧王朝聚集人心。韩山童在起事之初就死了。四年后，众人拥立的是当年逃走的孩子。','Prophecy promised a new world. An appeal to Song descent invoked the past. Four years later the surviving son was enthroned.'],['生年未详—1351','Birth unknown–1351']);
  person('liufutong','刘福通','Liu Futong','yuan',[1351,1363],'颍州人 · 龙凤政权丞相','Red Turban leader',['颍州刘福通'],rebels,'《明史》卷一二二·韩林儿传',yuanShi('045'),
    '刘福通起兵颍州，拥立韩林儿，建立以宋为国号、以龙凤纪年的政权。他派遣多支军队向北进兵，自己攻下汴梁，迎韩林儿迁都。元军围城后，他退回安丰。张士诚部将吕珍来攻，安丰失守，刘福通的结局在史料中留下分歧。','Liu took Bianliang and brought Han Liner there. After the Yuan counterattack he withdrew to Anfeng. Accounts of his end vary.',
    '为什么只把行踪写到安丰？','本篇依《明史·韩林儿传》记至1363年吕珍破安丰。有关刘福通是否死于此战，后世有异说，故不延画赴瓜步的路线。','The account here follows the Ming history to the fall of Anfeng, without projecting a later journey.',mingArt(1,0),
    [[1351,'颍州','红巾起兵','Uprising','事泄后率众攻入颍州。','He seized Yingzhou.'],
     [1355,'亳州','迎立韩林儿','Enthronement','刘福通等拥立韩林儿，建元龙凤。','The Longfeng era began.'],
     [1358,'汴梁','攻入旧都','Taking Bianliang','元将竹贞弃城，刘福通迎韩林儿迁入。','The Yuan commander withdrew.'],
     [1359,'安丰','汴梁失守','Withdrawal','元军破城，刘福通奉韩林儿退守安丰。','The court withdrew to Anfeng.'],
     [1363,'安丰','吕珍攻城','Anfeng falls','据《明史》韩林儿传，刘福通在城破时遇害。','The Ming history places his death here.']],
    [1358,'史','为什么要迎小明王进汴梁','Why Bianliang?','龙凤四年 · 北宋故都','The old Song capital','军队攻进汴梁后，刘福通又做了一件事，派人从安丰迎来韩林儿。一支以恢复宋室号召天下的队伍，如今可以在北宋旧都发号施令。下一年，围城的元军在城外连营，城内粮食日少，这份地利很快变成了困局。','Moving the court to the old Song capital gave the restoration claim a visible seat. Siege and dwindling supplies soon reversed that advantage.',yuanShi('045')],['生年未详，卒年有争议','Dates disputed']);
  addChapter('liufutong',[1351,'史','颍州起事与无名氏的《醉太平》','The uprising and an anonymous song','颍州 · 起事之年，非曲作年','Yingzhou uprising, not a composition date','陶宗仪把一支街巷传唱的小令记进《辍耕录》。开河是治河工程，变钞是纸币制度的变动，唱曲的人却把两项政令和眼前的日子串成了一口气。到末尾，官与贼在相同的几个字里换了位置。读完再看史书上的颍州起兵，就多听见了一种声音。','Tao Zongyi recorded an anonymous song. Its reversals of officials and thieves turn grievances about river works and currency into a popular judgement.','輟耕錄/卷23']);
  addChapter('liufutong',[1359,'史','撤回淮南的朝廷','Retreat south','安丰 · 今安徽寿县一带','Anfeng, 1359','从汴梁回到安丰，韩林儿失去了最能象征宋朝的都城，却还有一座靠近淮河的据点。再看江南，朱元璋的军中仍用龙凤纪年。城池能在一日之间易手，文书上沿用的年号却又延续了几年。','Bianliang fell, but Zhu Yuanzhang’s forces continued to use the Longfeng era name for years.']);
  person('hanliner','韩林儿','Han Liner','yuan',[1351,1366],'小明王 · 龙凤政权','Ruler of the Longfeng era',['小明王','韓林兒'],rebels,'《明史》卷一二二·韩林儿传',ms(129),
    '韩林儿是韩山童之子。父亲被捕后，他随母逃难，几年后被刘福通等迎立于亳州，世称小明王。他随军在安丰和汴梁之间迁移。安丰再度陷落后，朱元璋将他安置在滁州。韩林儿死后，朱元璋的政权才改用吴元年。','After escaping with his mother, Han became ruler at Bozhou. His court moved between Anfeng and Bianliang before he was taken to Chuzhou.',
    '瓜步覆舟能说明谁下令吗？','《韩林儿传》以“或曰”引入覆舟说，《廖永忠传》又记朱元璋为此责备廖永忠。两传不足以坐实幕后指使。','The biographies frame the capsizing differently. They do not establish a secret order.',mingArt(2,0),
    [[1351,'武安','随母避难','Refuge','与母亲杨氏逃至武安山中。','He fled with his mother.'],
     [1355,'亳州','龙凤元年','Longfeng begins','即位，国号宋。','He was enthroned as ruler of Song.'],
     [1358,'汴梁','移都','New seat','从安丰迎至汴梁。','The court moved from Anfeng.'],
     [1359,'安丰','南撤','Withdrawal','随刘福通退离汴梁。','He withdrew with Liu.'],
     [1363,'滁州','安丰解围之后','A new residence','朱元璋击退吕珍，将韩林儿安置滁州。','Zhu settled him at Chuzhou.'],
     [1366,'瓜步','迎归途中','Final voyage','据史传所记覆舟说，标瓜步附近江段。','Approximate location in the capsizing account.',true]],
    [1366,'史','最后一页龙凤年历','The last Longfeng year','瓜步 · 两传对读','Guabu, 1366','瓜步在长江北岸，离应天已不算远。船上的事有不同叙述，年号的变化却可以接着追下去。朱元璋早已受称吴王，军中文书仍用龙凤。韩林儿死后，接下来的一年称吴元年，再下一年才是洪武元年。','The voyage is disputed. The dating sequence is clearer. Longfeng was followed by the Wu year of 1367 and Hongwu in 1368.'],['生年未详—1366','Birth unknown–1366']);


  path('两面临江 · 汉与吴','Han and Wu','以应天为中点，逆流向西是陈友谅，顺江转入太湖一带是张士诚。','Look west from Yingtian towards Han, then east to Wu.');
  person('chenyouliang','陈友谅','Chen Youliang','yuan',[1320,1363],'大汉政权建立者','Ruler of Han',['汉王陈友谅'],rivals,'《明史》卷一二三·陈友谅传',ms(125),
    '陈友谅出身沔阳渔家，参加徐寿辉部，掌握长江中游兵权。他在采石杀徐寿辉，建立汉政权，向东进攻朱元璋。失去江州后退据武昌，后来率大军围洪都。朱元璋回援，双方在鄱阳湖交战，陈友谅突围时中箭身亡。','Chen rose in Xu Shouhui’s army and founded Han at Caishi. The siege of Hongdu drew him into the fatal battle on Lake Poyang.',
    '巨舰是不是处处占优？','本传先写陈军借船尾登上太平城墙，后写鄱阳湖连舟作战。两段记述放在一起，船的高度和转向的难易各有用处。','Height helped at a wall. Turning and separating mattered on a lake.',mingArt(0,1),
    [[1360,'采石矶','建国号汉','Founding Han','徐寿辉被杀，陈友谅以五通庙为行殿即位。','Chen assumed the throne after Xu’s killing.'],
     [1361,'武昌','退出江州','Retreat','江州失守，退往武昌。','He withdrew to Wuchang.'],
     [1363,'洪都','围城','Siege','围攻今南昌，朱文正等守城。','Zhu Wenzheng helped defend present-day Nanchang.'],
     [1363,'鄱阳湖','湖上决战','Lake battle','陈友谅在突围中中箭身亡，标战区。','He died during the breakout. The pin marks the battle area.']],
    [1360,'史','战船靠上城墙','Ships against the wall','太平至采石 · 至正二十年','Taiping to Caishi','太平城久攻不下，陈友谅让巨舟贴近西南城墙，士卒从船尾攀上城堞。再往前便是采石矶。他在这里除掉名义上的君主徐寿辉。沿这段江面走短短一程，船队已经换了国号。','A high stern helped soldiers scale the wall. Further on at Caishi, Chen killed Xu and declared a new dynasty.'],['生年有异说—1363','Birth disputed–1363']);
  addChapter('chenyouliang',[1363,'史','从围城到突围','From siege to breakout','鄱阳湖 · 至正二十三年','Lake Poyang, 1363','围洪都时，陈友谅要切断守军与外界的联系。朱元璋回援，陈军撤围出战，局势渐渐倒转。读战事末段，目光要从湖心移向通长江的出口。陈军粮食渐少，原本围城的人如今要为自己找一条出路。','The besiegers of Hongdu now needed a passage out of the lake as their own stores dwindled.',null,'鄱阳湖']);
  person('zhangshicheng','张士诚','Zhang Shicheng','yuan',[1321,1367],'白驹场盐民 · 吴王','Salt worker and ruler of Wu',['张九四','东吴张士诚'],rivals,'《明史》卷一二三·张士诚传',ms(125),
    '张士诚早年在两淮盐场以运盐为业，与兄弟起兵，据高邮。脱脱被撤职后，元军解体，张氏势力渡江进入平江。他曾接受元廷官职，向北运粮，后来又自称吴王。徐达、常遇春围攻平江，城破后张士诚被俘，死于应天。','A salt boatman, Zhang survived a siege at Gaoyou, moved to Pingjiang and ruled Wu until his capture in 1367.',
    '两位吴王如何区分？','张士诚的中心在平江，朱元璋的中心在应天。史书和地图有时用东吴、西吴区别这两支势力。','Zhang held Pingjiang in the east. Zhu ruled from Yingtian to the west.',print('ZhangShicheng.jpg',39,40,176,254,352),
    [[1353,'白驹场','盐场起兵','Saltworks uprising','与兄弟及同伴起事。','Zhang rose with his brothers.'],
     [1354,'高邮','元军围城','Siege','脱脱被撤，围城形势逆转。','The dismissal of Toghto changed the siege.'],
     [1356,'平江路','移驻平江','Move to Pingjiang','从高邮渡江，以今苏州为中心。','He moved to present-day Suzhou.'],
     [1367,'平江路','长围之后','Fall of the city','徐达、常遇春所部攻入平江。','The besiegers entered Pingjiang.'],
     [1367,'应天府（金陵）','被俘东吴王','Captive ruler','被押至应天，死于当地。','He died in captivity.']],
    [1354,'史','城外换将的那一天','A change of command','高邮 · 元军撤帅','Gaoyou, 1354','张士诚接连战败，高邮外城也被攻破。这时从远方来的一道命令撤去元军主帅脱脱。参与围城的各支军队失去统一指挥，给了张士诚反击的机会。两年后，他把自己的政治中心从运河边移到了太湖东岸。','The outer defences had fallen when Toghto lost command. The disarray gave Zhang a chance to recover.']);
  addChapter('zhangshicheng',[1367,'史','最后的平江','The last days of Pingjiang','苏州 · 吴元年','Suzhou, 1367','先看湖州，再看平江。徐达等先取外围城镇，等到兵临城下，又筑长围，把水乡的出入通道一条条截断。城破之后，张士诚被送往应天。沿江对峙的两位吴王，只剩下一位。','The loss of Huzhou preceded the long encirclement. Zhang was taken to the rival court at Yingtian.',null,'平江路']);

  path('渡江与北伐 · 从采石到塞外','Crossings and campaigns','先跟着常遇春登岸，再换到廖永忠的船上，最后随蓝玉走向草原。','Follow a landing, a river assault and a march into the steppe.');
  person('changyuchun','常遇春','Chang Yuchun','ming',[1330,1369],'字伯仁 · 追封开平王','General of the northern expedition',['常伯仁','常十万'],ms(125),'《明史》卷一二五·常遇春传',ms(129),
    '常遇春是怀远人，在朱元璋准备渡江时来投。采石之战率先登岸，后来参加鄱阳湖大战、围攻平江，任副将军随徐达北伐。明军进入大都后，他又领兵北出，攻取元上都开平，回师途中在柳河川病逝。','Chang led a landing at Caishi and later served as Xu Da’s deputy. He died on the return from taking the Yuan upper capital.',
    '开平王是在开平称王吗？','开平是常遇春最后一役攻下的城。他在回师途中去世，开平王是朝廷追封的爵位。','Kaiping was the city he captured. The princely title came after his death.',print('開平王常遇春坐像.jpg',183,0,452,924,1527),
    [[1355,'采石矶','争上江岸','Landing','渡江部队受阻，常遇春先登。','Chang climbed the bank under attack.'],
     [1363,'鄱阳湖','射退张定边','Defending the flagship','据廖永忠传，张定边逼近朱元璋座船，常遇春以箭相救。','Chang drove back an attack on Zhu’s vessel.'],
     [1367,'平江路','与徐达攻吴','Siege of Wu','攻下张士诚据守的平江。','Pingjiang fell.'],
     [1368,'元大都','北伐入城','Entering Dadu','以副将军随徐达进入大都。','Chang entered Dadu with Xu.'],
     [1369,'元上都','攻下开平','Taking Kaiping','攻取元上都，班师途中病逝柳河川。','He died on the return march.']],
    [1355,'史','船头到岸上的几步','From bow to bank','采石矶 · 渡江','Caishi, 1355','船到岸边，士兵仍低于岸上的守军。《明史》写常遇春乘小舟上前，借长兵器腾身登岸，众军才跟着上去。把战场缩到船沿与崖岸之间，便容易明白为什么传记把一次渡江的转折写在一个人的动作上。','The biography focuses on the gap between boat and bank. Chang’s landing gave the troops behind him a foothold.']);
  addChapter('changyuchun',[1368,'史','大都城里的军令','Orders in Dadu','洪武元年 · 北伐','Dadu, 1368','元顺帝已北走。徐达、常遇春进入大都，攻城之后的紧要事是约束军队，封存府库，保护城中居民。下一年常遇春还要重新出发，向北去往另一座元朝都城开平。','The commanders had to secure stores and restrain troops. Another campaign would take Chang to the upper capital.']);
  person('liaoyongzhong','廖永忠','Liao Yongzhong','ming',[1323,1375],'巢湖水军 · 德庆侯','Naval commander',['德庆侯'],ms(129),'《明史》卷一二九·廖永忠传',rebels,
    '廖永忠是巢湖水军将领，随兄廖永安归附朱元璋。鄱阳湖大战中，他乘快船追击张定边，后来率舟师南下广东，又溯江攻蜀。瓜步覆舟的记载使他与韩林儿的死联系在一起。洪武八年，朝廷以僭用龙凤等罪名赐死。','Liao served in the Chao Lake fleet and campaigned in Guangdong and Sichuan. He was ordered to die in 1375.',
    '为何把瓜步标为事件地？','史传记他奉命迎韩林儿，未留下可以复原的行船日志。标出瓜步只为对读两传。','Guabu marks the event described in the biographies. No navigational log survives here.',mingArt(1,1),
    [[1355,'巢湖','水师归附','Fleet joins Zhu','与兄长等率水军归附。','He joined with his brother.'],
     [1363,'鄱阳湖','快船追击','Pursuit','常遇春射退张定边后，廖永忠乘飞舸追击。','Liao pursued Zhang Dingbian.'],
     [1366,'瓜步','奉命迎韩林儿','Receiving Han','两传所涉覆舟地点。','Location in two accounts.',true],
     [1368,'广州','舟师入粤','Guangdong','从海道入广东，抵广州。','The fleet reached Guangzhou.'],
     [1371,'瞿塘关','入蜀破关','Gateway to Sichuan','与汤和分进，突破瞿塘关。','The fleet passed Qutang.']],
    [1371,'史','峡江上的铁索','Chains across the gorge','瞿塘关 · 洪武四年','Qutang, 1371','守军在江上设铁索，水急，船又难以展开。廖永忠分兵走山路，把小船也带过险处，再从上游放下。江面上看似只有一道关口，把视线移到两岸山径，进攻的方向便多出来一个。','Troops carried small craft along mountain paths to launch them upstream of the river barrier.']);
  person('lanyu','蓝玉','Lan Yu','ming',[1371,1393],'定远人 · 凉国公','Ming general',['凉国公'],ms(132),'《明史》卷一三二·蓝玉传',ms(3),
    '蓝玉是常遇春的妻弟，早年在常遇春帐下从军。他随傅友德等征云南，后来独当一面，率军深入草原，在捕鱼儿海突袭北元营地，进封凉国公。洪武二十六年，蓝玉被控谋反处死，案件牵连大批将领及家属。','Lan served under Chang Yuchun and Fu Youde. His victory at Lake Buir preceded his execution on treason charges.',
    '捕鱼儿海是海吗？','这里指今天中蒙边界一带的贝尔湖。点位取湖面，只说明战区，不推定当年营帐所在的岸段。','The name refers to Lake Buir. The pin does not locate an encampment.',mingArt(2,1),
    [[1381,'曲靖','征云南','Yunnan campaign','洪武十四年冬，明军在曲靖击败元军。依年号纪年。','The winter campaign is dated by the Ming calendar.'],
     [1388,'捕鱼儿海','突袭北元营地','Lake Buir','蓝玉命王弼为前锋，北元君主脱古思帖木儿逃脱。','Wang Bi led the attack. The Yuan ruler escaped.'],
     [1393,'应天府（金陵）','蓝玉案','Treason case','朝廷以谋反罪处死蓝玉。标朝廷所在地。','Seat of the court that condemned Lan.',true]],
    [1388,'史','看不见营帐的时候','An unseen camp','捕鱼儿海 · 洪武二十一年','Lake Buir, 1388','明军走到百眼井时，侦察的人仍没有发现目标，蓝玉有意回师。王弼主张继续前进。传记特别写到军士掘穴做饭，以免炊烟暴露行踪。草原上的这场遭遇，先取决于谁能看见谁。','With no camp visible, Lan considered turning back. Wang Bi urged an advance. Cooking in pits concealed smoke.'],['生年未详—1393','Birth unknown–1393']);
  addChapter('lanyu',[1393,'史','从战功簿到案卷','From honours to indictment','应天 · 洪武二十六年','Yingtian, 1393','《明史》先叙军功，再写告发、审讯和株连。读到同案者的姓名，要分清谁曾共同出征，谁被指参与谋反。前一件事可以用军令和战役核对，后一件事还须追问指控来自谁、形成于怎样的审讯。','Shared campaigns and charges in a criminal case are different kinds of evidence. The records of accusation require separate scrutiny.']);


  path('相府与朝堂 · 洪武政局','The chancellery','从军粮到相权，再读洪武年间的大案。功臣受封、罢相与追案各有年次。','Read honours, administrative change and later prosecutions in chronological order.');
  person('lishanchang','李善长','Li Shanchang','ming',[1314,1390],'字百室 · 韩国公','Founding chancellor',['韩国公李善长'],ms(127),'《明史》卷一二七·李善长传',ms(308),
    '李善长是定远人，朱元璋在滁阳一带用兵时前往谒见。他长期主持后方事务，供应军粮、接纳降附，又参与开国礼制与律令的制定。洪武三年封韩国公。胡惟庸被诛十年后，李善长也因胡案牵连，与家人一同被处死。','Li managed provisions and administration and helped establish Ming institutions. He was executed ten years after Hu Weiyong.',
    '他与胡惟庸是同一年获罪的吗？','胡惟庸在1380年被诛，李善长在1390年被追究。案情经过多年追查与追加，须分开看各次指控的时间。','The cases were ten years apart. Later accusations need to be dated separately.',print('李善长.jpg',126,164,186,500,728),
    [[1354,'滁州','谒见朱元璋','Meeting Zhu','朱元璋略地滁阳时，李善长前往迎谒。','Li sought out Zhu near Chuzhou.',['滁阳用兵时','Chuzhou campaign']],
     [1355,'和州','留守和阳','Garrison duty','朱元璋出兵，李善长设伏挫败来袭元军。','Li defended the base.',['驻和阳时','Hezhou campaign']],
     [1370,'应天府（金陵）','封韩国公','Duke of Han','大封功臣，李善长位列公爵。','He received a dukedom.'],
     [1390,'应天府（金陵）','追坐胡案','Later prosecution','李善长与家人遭诛。标朝廷所在地。','Seat of the court that prosecuted Li.',true]],
    [1370,'政','没有冲锋的开国功臣','A different kind of service','洪武三年 · 大封功臣','Honours of 1370','论功时，朱元璋特意为李善长说到军食。把地图移回和州，渡江的军队走了，粮食还得跟着走，留下的营地也得有人守。后来李善长位居文臣之首，皇帝在封赏时仍记得这笔后方的账。','In explaining the dukedom, Zhu singled out provisions. Every advance depended on stores and secure bases behind it.']);
  addChapter('lishanchang',[1390,'史','十年以后，案卷重开','Ten years later','洪武二十三年 · 胡案追究','Prosecution in 1390','胡惟庸死后，李善长还曾受命处理御史台事务。十年后，告发、旧日交往与亲属关系又被放在一起追究。《明史》在本传之后还录入替他申辩的意见。同一卷里，可以读到指控，也能读到对证据的质问。','Li continued in public service after Hu died. His biography also preserves arguments questioning the later charges.']);
  person('huweiyong','胡惟庸','Hu Weiyong','ming',[1355,1380],'定远人 · 中书左丞相','Ming chancellor',['胡惟庸案'],ms(308),'《明史》卷三〇八·胡惟庸传',ms(72),
    '胡惟庸在和州归附朱元璋，历任宁国主簿、知县等职，经李善长推荐进入朝廷。洪武六年拜右丞相，后迁左丞相。洪武十三年被诛，朝廷撤销中书省，废丞相。其后案件延伸多年，追究范围不断扩大。','Hu rose from county administration to the chancellery. His execution in 1380 accompanied the abolition of that office. Prosecutions continued.',
    '怎么读《奸臣传》？','卷名已经表明修史者的评价。官职和制度可与职官志互证，传中有关密谋、私下言语的说法还要考察出处。','The heading expresses a judgement. Administrative changes and allegations require different checks.',mingArt(0,2),
    [[1355,'和州','入元帅府','Joining Zhu','在和州归附，任元帅府奏差。','He joined Zhu’s staff.',['和州时期','Hezhou period']],
     [1360,'宁国县','从主簿到知县','County service','任职先后见本传，未详具体年份。','The biography gives the sequence only.',['任年未详','Undated posting']],
     [1373,'应天府（金陵）','拜右丞相','Right chancellor','洪武六年七月任右丞相。','Appointed in the seventh lunar month.'],
     [1380,'应天府（金陵）','胡案与罢相','Abolition','胡惟庸被诛，中书省和丞相一并撤销。','The central secretariat and chancellery were abolished.']],
    [1380,'政','一份奏报少经过哪一层','A shorter reporting chain','洪武十三年 · 中央官制','Central government, 1380','先把六部写在纸上，再在上面写中书省与丞相。洪武十三年撤去这一层，六部各自向皇帝负责。后来内阁逐渐承担拟议政务的工作，若把后来的内阁直接填回这张图，就会错过皇帝亲自总揽部务的变化。','The six ministries now reported to the emperor. The later Grand Secretariat grew in a different institutional setting.',ms(72)],['生年未详—1380','Birth unknown–1380']);
  const rainSource='五月十九日大雨';
  person('liujiqing','刘基','Liu Ji','ming',[1311,1375],'字伯温 · 诚意伯','Adviser and poet',['刘伯温','诚意伯'],scholars,'《明史》卷一二八·刘基传','劉基集/15卷',
    '刘基是青田人，元进士，曾参与处州防务，后来应聘到应天辅佐朱元璋。他参与军政决策和开国制度的讨论，封诚意伯。传说中的刘伯温往往能预知未来，传记里的刘基却时常遇到自己的建议未被采纳的局面。另有《郁离子》等著作。','A Yuan graduate from Qingtian, Liu advised Zhu on war and institutions. He also wrote poems and political fables.',
    '他反对出兵安丰，预见了什么？','本传记刘基担心汉、吴乘虚而入，朱元璋仍出兵。把陈友谅、张士诚两方的位置标在地图上，便能理解这种风险判断。','Liu worried about exposure to both Han and Wu. His advice drew on their positions.',print('Liu_Ji.jpg',240,44,388,817,1772),
    [[1358,'处州','参与守城','Defending Chuzhou','元末与石抹宜孙守处州。','He helped defend present-day Lishui.',['元末 · 任年未详','Late Yuan']],
     [1360,'应天府（金陵）','应聘而来','Joining Zhu','与宋濂等受聘。应天府名沿用至明初。','Liu and Song Lian entered Zhu’s service.'],
     [1363,'鄱阳湖','随军参谋','Adviser afloat','随朱元璋出战，传记记其在座船上。','His biography places him on Zhu’s vessel.'],
     [1371,'青田','归老还乡','Retirement','获准归乡。诗歌随归里经历合读。','He returned home.'],
     [1375,'青田','病归','Final return','朝廷派人护送回乡，旋即病逝。','He died after returning home.']],
    [1363,'史','先救安丰，还是先防陈汉','Which front first?','安丰与洪都 · 两线之间','Anfeng and Hongdu','安丰若失，张士诚便能把力量伸到淮河一带。朱元璋北援，陈友谅却顺势围住洪都。把刘基传与韩林儿传合起来看，劝阻者担心的是西面的空隙，决定出兵的人忧虑的是东面的对手。两边的危险后来都成了战事。','The adviser feared a western attack. Zhu feared the growing power of Wu in the east. The two biographies illuminate the competing risks.']);
  addChapter('liujiqing',[1371,'诗','五月十九日大雨','Rain on the nineteenth day','题中有月日 · 年地未详','Day known, year and place unknown','一开始听见风和雷，抬头看，城墙几乎被云压住。雨停之后，诗人还在找那条兴云的龙，耳边却全是蛙声。短短四句，声音从天上落到池边。题里留下五月十九日，哪一年的哪一座城却不能靠这几个字确定。','Thunder gives way to frogs beside a pond. The title supplies a month and day, but no year or town.',rainSource,null,['作年与作地未详','Date and location unknown']]);
  addChapter('liujiqing',[1375,'诗','古戍','Old garrison','随生平末站合读 · 诗中地点未定','A landscape of war','开头一联有火光，有号角。中间忽然把眼前的两座城放大到整个天下，连寻常的桑麻都成了难得的景象。最后视线落在几朵野梅上。火烧过的地方还有花，数量少得可以一朵一朵数出来。','Fire and horns yield to a few surviving plum blossoms. The shift from a whole country to a countable handful gives the ending its force.','古戍',null,['作年与作地未详','Date and location unknown']]);


  const yuhua='https://www.guwendao.net/shiwenv_7e4a3ee32b4d.aspx';
  const verseUnknown=['作年未详 · 随相关地点合读','Undated work, associated site'];
  Object.assign(places,{浦江:['Pujiang',119.89,29.45]});
  path('江南文脉 · 湖上歌与开国史','Songs and histories','先听西湖船歌，再登雨花台。两位修过《元史》的人，一个为江山作诗，一个写信般送别学生。','Read West Lake songs, a hilltop panorama and a farewell from a historian.');
  person('yangweizhen','杨维桢','Yang Weizhen','yuan',[1296,1370],'字廉夫 · 号铁崖','Poet of the late Yuan',['杨铁崖','铁笛道人'],writers,'《明史》卷二八五·杨维桢传','西湖竹枝歌',
    '杨维桢是山阴人，元泰定四年进士，曾任天台县尹等职。战乱中避居富春山，迁钱塘，后来居松江。张士诚几次招揽，他都没有就任。明初朝廷征召编纂礼乐书，他曾入京，事毕还乡。他的古乐府和竹枝歌各有声调。','After serving the Yuan, Yang moved through Fuchun and Hangzhou to Songjiang. He briefly assisted a Ming compilation before returning home.',
    '竹枝歌等于元曲吗？','竹枝本有歌唱传统。这组作品依《列朝诗集》所录，九首各四句，按竹枝体诗阅读，不另立散曲曲牌。','This cycle of nine quatrains follows a song tradition. Its source presents it as poetry.',mingArt(2,2),
    [[1355,'富春山','避乱山中','Refuge','兵乱中避居富春山，取山水区域。','Regional marker for his refuge.',['元末避乱','Late Yuan']],
     [1356,'杭州','徙居钱塘','Qiantang','曾居钱塘，西湖竹枝歌随此站合读。','He lived in Qiantang.',['居钱塘时 · 诗作年未详','Qiantang residence, poems undated']],
     [1360,'松江府','文人往来','Songjiang circle','迁居松江，东南文人相继来访。','Writers gathered at his home.',['元末','Late Yuan']],
     [1370,'应天府（金陵）','奉召入京','A brief summons','洪武三年赴京参与礼乐书编纂，后归。','He assisted a court compilation.']],
    [1356,'诗','西湖竹枝歌','Nine songs of West Lake','《列朝诗集》所录九首','Nine poems in the collected text','把九首里的地名一一找出来，苏堤、南北高峰、断桥、飞来峰次第出现。峰顶一边有云一边有雨，桥有立柱，船却无舵。湖上人借眼前看得见的东西，说出心里没把握的事。读完一首再读下一首，似乎又换了一条船。','Hills, rain, a boat without a rudder and a bridge with piers give shape to uncertainty. Each quatrain sounds like another passing boat.','西湖竹枝歌']);
  person('gaoqi','高启','Gao Qi','ming',[1336,1374],'字季迪 · 号青丘子','Poet and historian',['高季迪','青丘子'],writers,'《明史》卷二八五·高启传',ms(140),
    '高启是长洲人，张士诚据吴时住在吴淞江畔的青丘。明初应召参与修撰《元史》，曾教授诸王，辞去户部右侍郎的任命，回乡授徒。后来苏州知府魏观因改修府治获罪，高启为此所作的上梁文也受到追究，最终被杀。','Gao lived at Qingqiu, worked on the Yuan history and returned to teach. He was executed in connection with Wei Guan’s rebuilding of the prefectural offices.',
    '雨花台上的视线朝哪里？','雨花台在南京城南。诗人登高写长江，又把钟山、石头城和六朝旧事放入一幅图中。诗中视野远过一处观景台。','The poem combines visible terrain with earlier dynasties. It is not a survey of a single line of sight.',mingArt(1,2),
    [[1360,'吴淞江畔','青丘读书','Qingqiu','标青丘居地一带。《寻胡隐君》未明言访友地点。','The poem does not identify the friend’s home.',['张士诚据吴时 · 诗未系年','Under Zhang, poem undated']],
     [1369,'应天府（金陵）','入局修史','Compiling history','参与修撰《元史》。','Gao joined the history project.'],
     [1370,'雨花台','城南望江','Looking out','诗题所指地点。洪武三年辞官归乡，登台之年未详。','Site in the title. His departure is dated, the poem is not.',verseUnknown],
     [1374,'苏州','魏观案','Wei Guan case','标改修府治所在地，不标为行刑地。','Site of the building project, not the execution.',true]],
    [1360,'诗','寻胡隐君','Visiting a recluse','江上访友 · 作地未详','A riverside visit','一条水过去，前面还有水。花也是看过一处又一处。两个重复的动作把路拉得很长，结尾人却已经到了朋友家门口。旅程有多远，脚和心各自有一个答案。','Repeated crossings and pauses lengthen the path, yet the visitor arrives almost without noticing.','尋胡隱君']);
  addChapter('gaoqi',[1370,'诗','登金陵雨花台望大江','The Yangtze from Yuhuatai','金陵 · 登临怀古','A view from Nanjing','开头江水与群山都向东，只有钟山迎着江流向西。到了石头城，诗人想起凭江而守却没能守住的六朝。最后长江还在，诗人希望它从此不再隔断南北。开篇两股相反的力量，到这里才有了着落。','The river runs east against a westward mountain. Memories of failed defences lead to a hope that the river will cease to divide north from south.',yuhua]);
  person('songlian','宋濂','Song Lian','ming',[1310,1381],'字景濂 · 号潜溪','Historian and essayist',['宋景濂','宋潜溪'],scholars,'《明史》卷一二八·宋濂传','送東陽馬生序',
    '宋濂家世出自金华潜溪，后来迁居浦江。朱元璋取婺州后，宋濂受聘讲学，又到应天教授太子。洪武初任《元史》总裁官，参与两次修史。告老后曾回京朝见，写下送给东阳马生的赠序。晚年受孙辈案件牵连，谪往茂州，途中病逝夔州。','Song taught the crown prince and directed work on the Yuan history. He died at Kuizhou on the road to exile.',
    '赠序为何写了那么多自己的事？','马君则来拜访同乡前辈，即将回家探亲。宋濂把早年的求学经历当作临别礼物，写到末段才交代眼前的这位读者。','The student was leaving to visit his parents. The author’s memories became a parting gift.',print('Portrait_of_Song_Lian_by_Gu_Jianlong.jpg',87,155,525,717,840),
    [[1359,'婺州','郡学讲经','Prefectural school','应召在新设郡学讲经。','He taught at the new school.',['取婺州后','After the conquest of Wuzhou']],
     [1360,'应天府（金陵）','入应天','Entering Yingtian','与刘基等同受征聘。','He arrived with other scholars.'],
     [1369,'应天府（金陵）','开局修史','Writing Yuan history','任总裁官，主持纂修。','He helped direct the compilation.'],
     [1377,'浦江','致仕归乡','Retirement','告老后回乡。','Song retired.'],
     [1378,'应天府（金陵）','马生来访','A student visits','致仕后入朝，遇东阳马君则。','Ma Junze came to see him.'],
     [1381,'夔州','谪途中病逝','Death en route','未抵茂州，卒于夔州。','He never reached Maozhou.']],
    [1369,'史','一部正史为什么修了两次','Why open the office twice?','洪武二年 · 纂修《元史》','The Yuan history, 1369','第一批史官手边有元朝历代实录，到了最后一朝，材料却不齐。朝廷派人访求元末史事，次年重新开局，续补顺帝一朝。今天翻到记载红巾起兵的那些卷，读到的正是新朝需要回头访求的一段往事。','The first compilation lacked material for the final reign. A second session followed the collection of further records.']);
  addChapter('songlian',[1378,'文','送东阳马生序','Farewell to a student from Dongyang','洪武十一年 · 赠序全文','The full farewell essay','读到借书、抄书和雪天赶路，很容易以为这是一篇自传。到了第三段，宋濂把镜头移到太学，衣食、师友、藏书一一回应前文。末段才有马生亲自出场。若只读到求学之苦，便听不到老人最后解释自己为何要说这些话。','The academy answers each hardship of the early paragraphs. Only at the end does the student appear and the purpose of the gift become clear.','送東陽馬生序']);



  // XV. Court records, sites associated with decisions and offshore evidence.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,yongle:true,
    title:['永乐盛世·靖难风云与万里海疆','Yongle · succession and the seven voyages']});
  const oceanArt=(x,y)=>({sheet:15,crop:[512*x,512*y,512,1536,1024]});
  const courtBook=n=>wiki('明史/卷'+n);
  const jianwenCourt=ms(141),threeYang=ms(148),mingEnvoys=ms(304),xingcha='星槎勝覽/卷1',yingya='瀛涯勝覽';
  const yongleUndated=['作年未详 · 随地合读','Undated, associated site'];
  Object.assign(places,{
    大同:['Datong',113.30,40.09],北平府:['Beiping',116.39,39.93],北京:['Beijing',116.39,39.93],金川门:['Jinchuan Gate',118.76,32.09],
    溧水:['Lishui (Jiangsu)',119.03,31.65],分宜:['Fenyi',114.68,27.78],嘉兴:['Jiaxing',120.75,30.75],
    宁海:['Ninghai',121.43,29.29],南郑:['Hanzhong',107.03,33.07],庆寿寺:['Qingshou Temple',116.37,39.91],
    文渊阁南京:['Wenyuan Hall, Nanjing',118.82,32.04],长洲县:['Changzhou (Suzhou)',120.62,31.31],
    吉水:['Jishui',115.13,27.21],泰和:['Taihe',114.9,26.8],江夏县:['Jiangxia',114.3,30.55],淮安府:['Huaian',119.14,33.5],
    榆木川:['Yumuchuan region',116.1,42.4],建安县:['Jianan',118.32,27.04],石首:['Shishou',112.41,29.72],
    长乐太平港:['Taiping anchorage',119.54,25.97],长乐南山:['Nanshan, Changle',119.52,25.96],
    绍兴府:['Shaoxing',120.58,30],昆山:['Kunshan',120.98,31.39],南京龙江:['Longjiang, Nanjing',118.74,32.09],
    乐安州:['Lean (Huimin)',117.51,37.49],居庸关:['Juyong Pass',116.07,40.29],宣府镇:['Xuanfu',115.05,40.61],
    土木堡:['Tumu',115.54,40.37],北京南宫:['Southern Palace',116.4,39.9],蔚州:['Yuzhou',114.57,39.84]
  });
  path('一座城门 · 建文朝的四年','Four years of Jianwen','京师的削藩议论、北平的兵变与金川门外的燕军，合读本纪和三位大臣的列传。','Read the annals and three ministers’ lives against the advance from Beiping.');
  person('jianwendi','建文帝','Jianwen Emperor','ming',[1377,1402],'朱允炆 · 明惠帝','Zhu Yunwen',['朱允炆','明惠帝','明惠宗'],courtBook(4),'《明史》卷四·恭闵帝本纪',jianwenCourt,
    '朱允炆是太子朱标之子。父亲去世后，他被立为皇太孙，后来继承祖父朱元璋的皇位。朝廷先后削夺多位藩王的爵位和兵权。燕王朱棣从北平举兵，三年后进入南京。宫中火起，建文帝此后的下落未有定论。','Zhu Biao’s son succeeded his grandfather. Measures against the princes led to civil war. His fate after the palace fire remains uncertain.',
    '为什么没有画出逃亡路线？','本纪记下宫火、燕王派人寻尸和安葬的消息，也明确说皇帝下落不明。出家远遁等传闻不足以落实到行程。','The annals record a fire and burial but leave his fate open. Later escape stories supply no reliable itinerary.',court('96.jpg',87,158,163,330,453),
    [[1392,'应天府（金陵）','立皇太孙','Heir apparent','朱标死后，朱允炆被立为皇太孙。','Designated after his father died.'],
     [1398,'应天府（金陵）','即皇帝位','Accession','洪武三十一年即位，次年才改元建文。','The era name changed the next year.'],
     [1399,'北平府','燕王举兵','Rebellion','标燕王起兵处，建文帝在南京。','Site of the revolt, not the emperor.',true],
     [1402,'金川门','燕军入城','Fall of Nanjing','金川门被打开，宫中随后起火。此点标城门。','The gate opened before the palace fire.',true]],
    [1402,'史','火起之后，史书停在哪里','Where the record ends','金川门 · 建文四年','Nanjing, 1402','本纪先写城门被打开，再写宫中失火。接下来有两条很难拼合的消息，皇帝下落不明，八天后却举行了葬礼。记载葬礼可以证明当时的朝廷如何处置此事，辨认遗体还需要另一层证据。地图因此停在城破这一天。','A funeral was recorded eight days later. Evidence for a ceremony cannot by itself establish whose remains were buried.'],['1377年生，1402年城破后下落未明','Born 1377, fate unknown after 1402']);
  person('qitai','齐泰','Qi Tai','ming',[1384,1402],'初名德 · 兵部尚书','Minister of War',['齐德'],jianwenCourt,'《明史》卷一四一·齐泰传',courtBook(4),
    '齐泰是溧水人，洪武年间从礼、兵二部主事升至兵部左侍郎。朱允炆即位后，他与黄子澄同参国政。在削藩的顺序上两人各有所见。燕兵起后，齐泰主张公开声讨。南京失守，他在外谋求恢复建文政权，被捕后遇害。','A veteran of the War Ministry, Qi debated which prince to confront first and advocated a public denunciation of Yan.',
    '两位大臣意见完全一致吗？','黄子澄传记齐泰想先针对燕王，黄子澄则主张先削周王。两人赞成削藩，次序上有分歧。','Both favoured curbing the princes but differed over the first target.',oceanArt(0,0),
    [[1384,'溧水','籍贯','Native county','标籍贯。洪武十七年在应天乡试中名列第一。','Native county, not the examination venue.',['籍贯','Origin']],
     [1395,'应天府（金陵）','升兵部左侍郎','Vice minister','本传记他熟悉边将履历和军中图籍。','Known for his command of military records.'],
     [1399,'北平府','议削燕王属籍','Denouncing Yan','标军令所指，议事在南京。','Target of the order issued in Nanjing.',true],
     [1402,'应天府（金陵）','被执归京','Taken to the capital','城破后被捕，押回京师遇害。','He was brought back and killed.']],
    [1399,'政','宗室名册上的战事','A name on the register','北平 · 朝廷军令所指','Beiping, 1399','燕军以讨伐齐泰、黄子澄为出兵的理由。齐泰反过来主张削去燕王的宗室属籍，先让天下知道朝廷将以什么身份处置这位皇叔。檄文传到州县，地方官面对的问题便是究竟该接哪一方的命令。','Yan targeted the ministers. Qi urged removing the prince from the imperial register, clarifying which orders officials were expected to obey.'],['生年未详—1402','Birth unknown–1402']);
  person('huangzicheng','黄子澄','Huang Zicheng','ming',[1385,1402],'名湜 · 以字行','Imperial adviser',['黄湜'],jianwenCourt,'《明史》卷一四一·黄子澄传',courtBook(4),
    '黄子澄是江西分宜人，洪武十八年会试第一，曾伴读东宫。朱允炆在皇太孙时期便向他问及诸王拥兵之事。即位后，两人再议削藩，黄子澄主张先动周王。燕军南下后，他曾谋求援兵，最后在嘉兴谋举事时被捕。','A former companion to the heir, Huang advocated acting first against Zhou. He was captured while organising resistance in Jiaxing.',
    '开封这个点代表什么？','周王封地在开封。黄子澄在朝廷提议，由李景隆领兵执行，不能把行动地点当成他的亲历。','Kaifeng marks the target. Li Jinglong led the operation.',historical('Huang_Zicheng.png',350,527,413,1119,1543),
    [[1385,'分宜','故里','Home county','只标籍贯。','Origin only.',['籍贯','Origin']],
     [1385,'应天府（金陵）','会试第一','Examination','中会试第一，后入翰林。','He topped the metropolitan examination.'],
     [1398,'开封','议先削周','Zhou first','周王被废。此处标封地。','The prince was deposed.',true],
     [1402,'嘉兴','谋举事','Resistance','本传记赴嘉兴与杨任谋划，事泄被捕。','He was captured after conferring with Yang Ren.']],
    [1398,'政','为什么先到开封','Why Kaifeng came first','洪武三十一年 · 削藩','Kaifeng, 1398','要阻止北平的燕王起兵，第一支军队却开往了开封。黄子澄认为燕王戒备严密，仓促动手未必有胜算。先夺周王的力量，也就削弱了燕王可能得到的支援。把两地在图上一对照，便看出这是一场关于先后顺序的争论。','Huang hoped to isolate Yan by moving first against Zhou, whose seat lay far to the south.'],['生年有异说—1402','Birth disputed–1402']);
  person('fangxiaoru','方孝孺','Fang Xiaoru','ming',[1357,1402],'字希直 · 正学先生','Teacher and scholar',['方希直','方正学'],jianwenCourt,'《明史》卷一四一·方孝孺传',courtBook(4),
    '方孝孺是浙江宁海人，师从宋濂。曾在汉中任教授，又受蜀王礼聘为世子师。建文帝召他入朝讲读，军兴后诏檄多出其手。南京失守，他拒绝替朱棣起草即位诏书，遭到杀害。后世对这次拒绝的叙说日益繁多。','A student of Song Lian, Fang taught in Hanzhong and advised Jianwen. He refused to draft the new ruler’s accession proclamation.',
    '能写出确切的株连数字吗？','本传记亲友、门生受牵连，也记下若干姓名。后世流传的十族说和精确人数不据此坐实。','The biography names victims. Later totals and categories are not treated as settled.',print('Fang-xiaoru.jpg',94,124,189,422,618),
    [[1380,'宁海','宁海故里','Ninghai','标籍贯。','Native county.',['籍贯','Origin']],
     [1392,'南郑','汉中讲学','Teaching','汉中府学所在区域。','Seat of the prefectural school.',['洪武年间','Hongwu era']],
     [1398,'应天府（金陵）','入为侍讲','Court lecturer','建文帝即位后征召。','Summoned by Jianwen.'],
     [1402,'应天府（金陵）','拒草诏书','Refusal','拒为新君草诏，被杀。','He refused and was killed.']],
    [1402,'史','谁来写即位诏书','Who writes an accession edict?','南京 · 两朝之间','Nanjing, 1402','方孝孺此前替建文朝起草声讨燕王的文字。南京易主后，同一支笔被要求向天下宣布燕王即位。新朝需要借重他的声望，方孝孺的拒绝也因此有了分量。关于临刑场面的传说很多，先看他被要求写的究竟是哪一份文书。','The court wanted the former author of denunciations to announce Yan’s accession. Refusal carried weight because the writer was already known.']);


  const greatBook='https://www.nlc.cn/pcab/xctg/bd/20190321_176962.shtml';
  path('燕府与文渊阁 · 谁来辅政','From Yan to the imperial library','一个僧人守城，一群翰林编书。到榆木川兵营，起草文书又成了决定继承秩序的大事。','A monk defends the city. Scholars compile books and face a succession at a frontier camp.');
  person('yaoguangxiao','姚广孝','Yao Guangxiao','ming',[1335,1418],'僧名道衍 · 太子少师','Monk and adviser',['道衍','姚少师'],ms(145),'《明史》卷一四五·姚广孝传',greatBook,
    '姚广孝是长洲人，少年出家，法名道衍。随燕王朱棣到北平，住持庆寿寺，参与燕府谋议。靖难期间留守北平。朱棣即位后赐名广孝，他仍着僧衣居寺，参与重修《太祖实录》和编纂《永乐大典》，晚年卒于北京。','A monk from Changzhou, Yao served the prince of Yan and helped compile the imperial encyclopaedia after the war.',
    '庆寿寺和燕王府是同一处吗？','本传分记住持寺院和出入王府。地图以庆寿寺旧址附近标居所，守城事件另标北平全城。','The monastery was his residence. The wider city marks the defence.',historical('明人画姚广孝像轴.png',169,33,182,500,770),
    [[1382,'庆寿寺','随燕王北上','To Beiping','随燕王到北平，住持庆寿寺。','He became abbot of Qingshou.'],
     [1399,'北平府','协守北平','Defending Beiping','燕王袭大宁时，道衍协助世子守城。','He helped the heir defend the city.'],
     [1407,'应天府（金陵）','大典进呈','Encyclopaedia presented','标进书朝廷，缮写仍在继续。','Presentation at court preceded final copying.',true],
     [1418,'庆寿寺','病中会面','Last visits','明成祖赴寺探病。','The emperor visited his sick adviser.']],
    [1399,'史','燕王离城以后','In the prince’s absence','北平 · 建文元年','Beiping, 1399','朱棣往大宁去，李景隆赶来围北平。翻开仁宗本纪，守城的是燕世子朱高炽。翻到姚广孝传，夜里从城头缒下士兵袭击围军的细节又浮现出来。把两传并排放着，一位主持城守的世子和一位参与布防的僧人便站到了同一座城墙上。','The annals follow the heir. Yao’s biography adds a night sortie. Both describe the defence during Zhu Di’s absence.']);
  addChapter('yaoguangxiao',[1407,'史','定稿之后还有多少笔墨','After the presentation','永乐五年 · 类书进呈','Presentation, 1407','读到永乐五年进呈和永乐六年成书，先看两处说的是什么工序。大部头类书定稿、进呈、定名之后，还要依次缮写。书中按韵排字，字下收录许多旧书中的整段文字。后人能从残卷中找回散佚文献，正得益于这种编法。','Presentation and fair copying were distinct stages. Long passages grouped under rhyme headings preserve fragments of lost works.',greatBook]);
  person('xiejin','解缙','Xie Jin','ming',[1369,1415],'字大绅 · 翰林学士','Hanlin scholar',['解大绅','解縉'],ms(147),'《明史》卷一四七·解缙传',greatBook,
    '解缙出身江西吉水，洪武年间中进士。朱棣即位后，解缙与黄淮等入直文渊阁，参与机务，受命编纂大型类书。后来遭贬远行，入京奏事时曾谒见太子，这次会面又成为政敌攻击他的理由。他被捕入狱，死于永乐十三年。','Xie joined the Wenyuan scholars and led an early compilation. A later visit to the crown prince figured in the accusations preceding his imprisonment.',
    '书名从一开始就叫《永乐大典》吗？','早期编本称《文献大成》，后来扩大编纂规模，进呈后才有《永乐大典》的书名。','The earlier compilation bore the name Wenxian dacheng. The new title came later.',historical('解縉.png',66,96,221,345,400),
    [[1388,'吉水','籍贯','Native county','吉水为家乡，非殿试地。','His home county.',['籍贯','Origin']],
     [1402,'文渊阁南京','入直文渊阁','Wenyuan Hall','与黄淮、杨士奇等参与机务。','Joined a circle of court advisers.'],
     [1403,'应天府（金陵）','奉命编书','Compilation begins','朱棣命解缙等编纂类书。','The emperor commissioned the work.'],
     [1410,'应天府（金陵）','入京见太子','Visiting the heir','皇帝北征时解缙谒见太子，后来因此被攻讦。','The audience was later used against him.']],
    [1403,'史','怎样在万卷书中找一个字','A path through thousands of books','永乐元年 · 开局编书','The commission of 1403','朝廷想把散在群书中的知识汇为一编。解缙等先编成《文献大成》，后来又扩大搜罗范围。读《永乐大典》，先循韵找字，再看字下聚集的解释、掌故和文献。一个字就能把相隔几个朝代的书带到同一页。','Entries assembled material from many books under characters arranged by rhyme. A single search could bring together sources centuries apart.',greatBook]);
  person('yangrong','杨荣','Yang Rong','ming',[1371,1440],'字勉仁 · 建安人','Grand secretary',['杨子荣','东杨'],threeYang,'《明史》卷一四八·杨荣传',courtBook(7),
    '杨荣初名子荣，建安人，建文二年进士。朱棣即位后入直文渊阁，多次随驾出塞，参与军务。成祖死在北征归途中，杨荣与金幼孜等商量如何报丧。仁宗、宣宗和英宗初年继续辅政，与杨士奇、杨溥并称三杨。','Yang accompanied northern campaigns and brought news of the emperor’s death to the heir. He continued serving under three successors.',
    '榆木川能精确落在今天哪里吗？','本纪和列传都写榆木川。沿用主图多伦附近的区域示意，营地确址不作断定。','The marker follows the atlas near Duolun, without locating the camp precisely.',historical('Yang_Rong.png',86,154,229,390,539),
    [[1400,'建安县','建安故里','Jianan','标福建建安故里。','Family origin in Fujian.',['籍贯','Origin']],
     [1402,'文渊阁南京','参预机务','Court service','与解缙等入直。','He joined Xie Jin.'],
     [1424,'榆木川','行营议事','Council in camp','北征回师，成祖病逝，商议报丧。','The emperor died on the return march.'],
     [1424,'北京','驰报太子','News to the heir','杨荣与海寿先行，向太子报丧。','Yang and Haishou rode ahead.']],
    [1424,'史','一封不能称作敕书的信','A message without an imperial seal','榆木川 · 永乐二十二年','Yumuchuan, 1424','军队离京还远，有人提议借别的事情写一道敕书，把消息带给太子。杨荣和金幼孜反对，皇帝既已去世，谁还能用他的名义发令？他们最后决定由人先行报丧。在新君即位之前，连一封信的署名都关系到权力的交接。','The advisers rejected issuing an edict in a dead emperor’s name. Messengers rode ahead to inform the heir.',null,'榆木川']);
  person('yangshiqi','杨士奇','Yang Shiqi','ming',[1365,1444],'名寓 · 以字行','Grand secretary',['杨寓','西杨'],threeYang,'《明史》卷一四八·杨士奇传',ms(147),
    '杨士奇是江西泰和人，早年在湖湘等地教书，在江夏停留很久。建文初年参与修《太祖实录》，后入文渊阁，辅导太子朱高炽。仁宗即位后他多次参与朝政讨论，到英宗年幼即位时又成为辅臣。政务之外，还留下清新的水乡诗篇。','A teacher before entering court, Yang advised the crown prince and several emperors. His poems include a quiet view of Huaian.',
    '为什么淮安这一站没有确年？','诗题能确定出发地，诗中未记哪一年经过。图上只标淮安一带，不推断当日登船的具体河埠。','The title supplies a departure place but no year or exact pier.',historical('Yang_Shiqi.png',101,160,238,399,557),
    [[1390,'江夏县','授徒自给','Teaching','本传记早年在江夏居留最久。','He spent years teaching in Jiangxia.',['入仕前','Before court service']],
     [1402,'文渊阁南京','入直','Court appointment','奉命入直文渊阁。','He served in Wenyuan Hall.'],
     [1424,'北京','议继位礼','Succession','杨荣报丧抵京，太子命与杨士奇等议事。','The heir consulted senior advisers.'],
     [1426,'淮安府','舟行淮安','A boat at Huaian','诗题关联地。','Location supplied by the title.',yongleUndated]],
    [1424,'政','太子怎样听到不同意见','Private advice','北京 · 新君与旧臣','Beijing, 1424','朱高炽即位后，杨士奇与杨荣、金幼孜等获赐银章，可以密封进言。消息从榆木川传到北京，靠的是先行的使者。轮到身边的臣子指出政事过失，皇帝又给了他们一条可以不经众人传阅的途径。','Special seals allowed confidential advice. The arrangement gave the new ruler another channel for criticism.']);
  addChapter('yangshiqi',[1426,'诗','发淮安','Leaving Huaian','诗题所见 · 淮安水乡','A waterside scene','前三种颜色分给了蓼花、水荇和茨菰。读到第三句才发现，船头还有一位采菱人。她背过身去，诗人的目光也停在那里。四句写一次擦船而过，连一句对话都没有。','Three colours lead to a girl gathering water chestnuts. Her turn away ends the encounter without a spoken word.','https://www.guwendao.net/shiwenv_aacda5e3e84e.aspx']);


  const changle='https://data.fjdsfzw.org.cn/upload/Annals/2011/%E7%A6%8F%E5%B7%9E%E5%B8%82%E5%BF%97%28%E7%AC%AC8%E5%86%8C%29/epub/ops/657.htm';
  const feiPreface='星槎勝覽/星槎勝覽序';
  path('万里海疆 · 使者、通译与水手','Envoys, interpreters and sailors','把长乐碑与两位随行者的书放在一起。打开航海图可逐航查港口、贡使和分遣记录。','Compare the Changle inscription with two eyewitness accounts and explore the seven voyages.');
  person('wangjinghong','王景弘','Wang Jinghong','ming',[1405,1431],'下西洋正使','Fleet envoy',['王景宏'],mingEnvoys,'《明史》卷三〇四·郑和传',changle,
    '王景弘是明初出使西洋的宦官。《明史》在永乐三年的出使命令中将他与郑和并列。费信追记从刘家港启程时，也写到两位正使。到了宣德年间，长乐碑的末尾仍能找到王景弘的名字。他的事迹分散在同行者的传记与碑文中。','Wang appears beside Zheng He in the first commission, Fei Xin’s departure account and the inscription at Changle.',
    '七次航行都有他的逐日记录吗？','正使署名能证实他参与这项使命。每次分船由谁带领、某日谁在哪一港，需要逐条另查。','A joint commission does not identify the commander of each detachment.',oceanArt(2,0),
    [[1405,'刘家港','同奉使西洋','First commission','《郑和传》记王景弘等奉命出使。标船队出发地。','Departure area of the fleet.',true],
     [1409,'刘家港','九月开船','Departure','费信记从太仓刘家港开船。','Fei names both envoys.'],
     [1409,'长乐太平港','十月驻泊','Anchorage','十月到港，十二月出五虎门。','Anchored before the offshore crossing.'],
     [1431,'长乐南山','碑尾列名','Signatures','郑和、王景弘同列正使。','Both men appear as principal envoys.']],
    [1409,'旅','从内河到外海要多久','Before the open sea','永乐七年 · 农历九月至十二月','Lunar months nine to twelve','费信把几个时间分得很清楚。九月从刘家港开船，十月泊在长乐，十二月才从五虎门入海。到了占城，笔下又换成按昼夜数日子。一次下西洋有好几个可以称为出发的时刻，读史时先问写的是哪一个港。','Fei dates departure from Taicang, anchorage at Changle and passage through Wuhumen separately. His next measure is days and nights at sea.',xingcha,'刘家港'],['生卒未详，永乐至宣德间见载','Dates unknown, recorded under Yongle and Xuande']);
  addChapter('wangjinghong',[1431,'史','两位正使，八位副使','Names at the foot of the stone','长乐 · 碑尾署名','Changle inscription','碑文开头以郑和等人自称，读到末尾，才看见王景弘与他并列，下面接着是李兴、朱良、周满、洪保等副使。把这份名单同航海图里的分遣记录对读，就知道为什么同一次出航会留下不同方向的行程。','The names below the two principal envoys help explain how separate squadrons could travel on different missions.',changle]);
  person('mahuan','马欢','Ma Huan','ming',[1413,1451],'会稽山樵 · 随船通译','Interpreter and author',['瀛涯胜览','马宗道'],yingya,'马欢《瀛涯胜览》自序及各国条',courtBook(326),
    '马欢在《瀛涯胜览》序中自述，永乐十一年因能翻译番书，随郑和使团出海。书里既有从一地到另一地要走几昼夜的记载，也有各地买卖、度量衡和起居习惯。书中不同年代的题署，让人看见一部海上见闻录在回航后如何继续生长。','Ma joined the voyages as an interpreter. His account combines sailing times, trading practices and customs, with dated material from several decades.',
    '书里写天方，便能确定他去过吗？','天方条写通事等七人借当地船前往，没有列出姓名。只凭这一段文字不能确认马欢本人在七人之中。','The seven travellers are unnamed. The passage alone cannot establish Ma’s presence.',oceanArt(0,1),
    [[1413,'长乐太平港','通译随行','Interpreter','自序记本年应命，取船队常用驻泊区示意，不指受命地点。','Fleet anchorage for orientation, not the place of appointment.',true],
     [1416,'绍兴府','会稽山樵署序','First preface','据序末署名标会稽，写作地点未定。','Association from his signature, not a writing site.',true],
     [1431,'长乐南山','末航分遣','Last expedition','标船队驻泊地，分遣记录另见航海图。','Fleet anchorage. See the voyage chart for the separate mission.',true],
     [1451,'绍兴府','景泰辛未题署','A later date','卷末另有景泰辛未署名，地点同取会稽之意。','A later signature again names Kuaiji.',true]],
    [1416,'史','古里港的一次击掌','A bargain at Calicut','随自序合读 · 交易未系年','Read with the preface, transaction undated','在古里，买卖双方谈妥价钱，写下约定，各收一份。牙人当众报出交易年月日，击掌为定。这里最值得细看的是纸和手，纸上存着数目，当众的动作让周围的人都知道交易已经成立。通译的笔记把一座港口写到了桌面上。','A written agreement recorded prices. A broker announced the date and sealed the deal with a clap. Ma gives us the workings of a port at table level.',yingya,null,['古里贸易 · 见闻未系年','Calicut trade, undated observation']],['生卒未详，自序署永乐十四年','Dates unknown, preface dated 1416']);
  addChapter('mahuan',[1431,'旅','从古里换船的七个人','Seven travellers changed ships','随第七航合读 · 分遣日期未详','A detachment of the last expedition','《瀛涯胜览》写到古里有船往天方，使团选派通事等七人，带着麝香、瓷器等物搭船同行。往返用了一年，还带回一幅图。读到这里，航海图需要分出一个新的标记，主船队和换乘当地船只的七个人走的是两条路。','Seven delegates took passage on a local vessel. The year-long round trip brought back goods and a drawing. Their destination has its own marker.',yingya,null,['第七航 · 分遣未系确日','Seventh voyage, exact departure unknown']]);
  person('feixin','费信','Fei Xin','ming',[1409,1436],'字公晓 · 《星槎胜览》作者','Author of Xingcha Shenglan',['星槎胜览','费公晓'],feiPreface,'费信《星槎胜览》自序',xingcha,
    '费信自述祖籍昆山，十四岁代兄从军，家贫而借书自学。随使团出海后，他将各地见闻编成《星槎胜览》，书中既写行程与物产，也用诗收束见闻。正统元年所作的序，特意向读者交代了亲历和采辑传译两种材料的区别。','Fei served in place of his brother and borrowed books to study. His preface distinguishes personal observations from material gathered through others.',
    '怎样使用前集和后集？','依费信自序，前集重在目见，后集多采辑与传译。即使列在前集，也要分别看行程记载、当地传闻和作者评语。','The preface distinguishes what he saw from what he compiled. Even eyewitness chapters include reported material.',oceanArt(1,1),
    [[1409,'刘家港','随船开行','Setting out','《占城国》条从刘家港写起。','His Champa chapter begins at Liujiagang.'],
     [1409,'长乐太平港','候风开洋','Waiting to sail','停泊长乐后，从五虎门出海。','The ships sailed through Wuhumen.'],
     [1436,'昆山','玉峰署序','Preface','以自序所述祖籍定位，不据此判断作序地点。','Family origin, not a claim about where he wrote.',true]],
    [1409,'诗','星槎胜览·占城国附诗','Poem on Champa','占城国条 · 随出航合读','Poem appended to the Champa account','这首诗从使节出发写到香木、纸张和大象，最后才交代写诗要献给谁。读时不妨把开头和结尾先放在一起，再看中间的物产描写。作者写给朝廷的目的，也影响他怎样称呼异乡人。原文中的旧称保留了当时的偏见。','The opening and ending reveal a court audience. The catalogue in between reflects both observation and the prejudices of its period.',xingcha,'长乐太平港',['随1409年行程合读 · 作年未详','Read with the 1409 voyage, poem undated']],['生卒未详，1436年署序','Dates unknown, preface dated 1436']);
  addChapter('feixin',[1436,'史','两册书，两种见闻','Two kinds of evidence','正统元年 · 自序','Preface, 1436','费信替后人做了一道重要的区分。他亲眼看到的地方编入前集，搜求来的材料和经人翻译的见闻另编后集。若要把这部书画成地图，翻到国名时还要看看它在书的哪一半。','Which half of the book contains a place matters when deciding whether to plot a personal visit.']);


  path('仁宣之间 · 两道相反的诏令','Two reigns and two decisions','仁宗即位时停罢西洋宝船，宣宗后来重新遣使。这几年里，东宫旧臣也走进了内阁。','Follow the suspension and renewal of voyages and the return of an imprisoned adviser.');
  person('mingrenzong','明仁宗','Hongxi Emperor','ming',[1378,1425],'朱高炽 · 洪熙皇帝','Zhu Gaochi',['朱高炽','洪熙帝'],courtBook(8),'《明史》卷八·仁宗本纪',mingEnvoys,
    '朱高炽是明成祖长子。靖难中守北平，永乐二年立为太子，成祖北征时多次监国。即位后停罢西洋宝船等事务，召回旧臣，又筹划还都南京。他在位不足一年，迁都计划未能完成，太子朱瞻基从南京北返继位。','Zhu Gaochi defended Beiping and governed during his father’s campaigns. He suspended the voyages and considered returning the capital to Nanjing.',
    '为什么1424年就有洪熙皇帝的政策？','永乐二十二年八月即位，次年才改元洪熙。在位起点和年号起点相差几个月。','His first orders preceded the first year of the Hongxi era.',court('53.jpg',75,37,107,250,364),
    [[1399,'北平府','留守燕府','Defence','协同道衍等守城。','He held the city with Daoyan.'],
     [1404,'应天府（金陵）','册立太子','Heir apparent','奉召入京，立为皇太子。','Designated heir.'],
     [1424,'北京','即位停罢宝船','Suspension','即位之初下令停罢西洋宝船。','The voyages were suspended.'],
     [1425,'应天府（金陵）','筹划还都','Return proposed','命郑和守备南京，后又命太子居守。标命令所及。','Destination of orders, not a royal visit.',true]],
    [1424,'政','宝船暂歇，船队去了哪里','What followed the suspension?','永乐二十二年 · 即位诏','Accession, 1424','仁宗本纪把西洋宝船、西北买马和云南交趾的采办写在一起，读者由此看见新君首先收束了哪些事务。再往后翻，洪熙元年二月，郑和被派往南京守备。远航暂停后，人和军队仍有新的差遣。','The annals place the voyages alongside horse purchases and regional procurement. Zheng He was subsequently assigned to Nanjing.']);
  addChapter('mingrenzong',[1425,'政','还都的诏令先到了南京','A capital in prospect','洪熙元年 · 两京','The two capitals','朝廷准备还都，先改北京各官署的称呼，随后命太子赴南京谒孝陵并留守。几周后，催太子返京的命令又从北方送来。地图上两道命令方向相反，夹在其中的是仁宗最后一场病。','The heir went south to Nanjing and was summoned back north when his father fell ill.']);
  person('yangpu','杨溥','Yang Pu','ming',[1372,1446],'字弘济 · 石首人','Grand secretary',['南杨','杨弘济'],threeYang,'《明史》卷一四八·杨溥传',ms(147),
    '杨溥是石首人，和杨荣同年中进士，曾在东宫辅佐朱高炽。永乐十二年，太子迎驾迟缓，杨溥等受牵连入狱。仁宗即位后他才获释，后来入阁，与杨士奇、杨荣共事。英宗即位时年幼，杨溥又参与辅政。','Yang spent a decade in prison over a court reception. Freed by Hongxi, he entered the cabinet and later helped advise a child emperor.',
    '是哪两位杨姓官员同年中进士？','本传说杨溥与杨荣同举进士。杨士奇早年授徒，后因修史进入朝廷，入仕经历不同。','Yang Pu and Yang Rong passed together. Yang Shiqi entered through historical compilation.',oceanArt(1,0),
    [[1400,'应天府（金陵）','同榜进士','Examination','建文二年与杨荣同榜。','He passed with Yang Rong.'],
     [1414,'北京','受牵连下狱','Imprisonment','东宫官员因迎驾事获罪，标北京狱事。','The crown prince’s officials were punished.',true],
     [1424,'北京','获释','Released','仁宗即位，释出，授翰林学士。','He was released on the accession.'],
     [1425,'北京','入阁','Joining the cabinet','宣宗即位后召入内阁。','Xuande brought him into the cabinet.']],
    [1424,'史','书页上过去的十年','Ten years of reading','北京 · 东宫旧臣','The former household','传记写杨溥在狱中读书，把经史诸子读过好几遍。再看同卷的杨荣传，这十年间另一位同榜进士已多次随皇帝出塞。等到两人在京师重新共事，一人带回边地的见闻，一人刚从狱中出来。','While Yang Pu reread the classics in confinement, his examination contemporary travelled with the army. The court brought them together again.']);
  person('mingxuanzong','明宣宗','Xuande Emperor','ming',[1399,1435],'朱瞻基 · 宣德皇帝','Zhu Zhanji',['朱瞻基','宣德帝'],courtBook(9),'《明史》卷九·宣宗本纪',mingEnvoys,
    '朱瞻基是仁宗长子，少年时随祖父朱棣出行。父亲病危时他从南京北返，即位次年亲征乐安，平定叔父朱高煦之乱。宣德年间明廷从交趾撤军，又重新派遣郑和、王景弘等出海。他还留下不少赐给臣下的诗文。','Zhu Zhanji returned from Nanjing to succeed his father, put down a princely revolt and commissioned the last voyage.',
    '第七航从1430年还是1431年算起？','宣德五年是下令之年，龙湾开船在该年闰十二月，已跨入公历1431年。长乐碑另以宣德六年记出使。','The commission, departure at Longwan and anchorage at Changle belong to different calendar conventions.',court('54.jpg',76,24,101,250,315),
    [[1425,'应天府（金陵）','居守南京','Nanjing','父病后奉召返京。','Summoned back during his father’s illness.'],
     [1426,'乐安州','平汉王之乱','Revolt of Han','朱高煦在乐安降，今山东惠民一带。','The prince surrendered near modern Huimin.'],
     [1427,'北京','赐夏原吉诗','Verse for Xia Yuanji','据御制诗题记系年，标朝廷。','Dated by the colophon, court marker.',true],
     [1430,'北京','复遣使西洋','New commission','命郑和等出使。标发令地。','Seat of the order.',true]],
    [1427,'诗','赐夏原吉','To Xia Yuanji','宣德二年四月 · 赐诗','Fourth lunar month, 1427','皇帝给户部尚书写祝寿诗，先把寿星请到天上，再用古代贤臣申伯和仲山甫比拟眼前的人，末句又请出传说中长寿的广成子。四句都在说长久，既祝老臣长寿，也盼他继续支撑朝政。','A star of longevity, exemplary ministers and an immortal turn a birthday wish into a request for lasting service.','宣宗皇帝御製詩']);
  addChapter('mingxuanzong',[1430,'政','一纸命令与两季海风','The order and the winds','宣德五年 · 最后一次遣使','Last commission','从北京发令，到长江边备船，再到闽江口等风，船队还没驶出近海，史料里已经出现了不同的年份。翻到《前闻记》，龙湾、刘家港、长乐各有日子。长乐碑写到这一航时，使团还在港内，后来的归期当然要另找证据。','The court order, river departure and wait for wind have separate dates. The inscription predates the fleet’s return.',mingEnvoys]);

  path('土木堡之后 · 北京的抉择','After Tumu','沿去程与回程看亲征，再从北京城里读留守、被俘与复位。','Follow the road out and back, then read the capital’s response.');
  person('wangzhenming','王振','Wang Zhen','ming',[1435,1449],'蔚州人 · 司礼太监','Palace eunuch',['王振太监'],mingEnvoys,'《明史》卷三〇四·王振传',courtBook(10),
    '王振是蔚州人，曾在内书堂读书，英宗为太子时便在身旁侍奉。英宗即位后，他在宫中掌握越来越多的权力。正统十四年瓦剌入侵，王振力主皇帝亲征。大军抵大同后回撤，在土木被围，王振死于乱军之中。','Wang served the future emperor in the palace and urged a personal campaign in 1449. He died during the retreat at Tumu.',
    '回军是否真的经过蔚州？','王振传记的是一度拟议的路线。英宗本纪记大同回师，次宣府，后至土木。地图没有把回乡的打算画成已经走过的路。','A proposed detour through his home county is not plotted as a completed march.',oceanArt(2,1),
    [[1435,'蔚州','故乡','Home county','标籍贯，与回军路线分开。','Origin only.',['籍贯','Origin']],
     [1442,'北京','宫中权势变化','Changing court','太皇太后去世，王振权势日重。','His influence grew after the grand empress dowager died.'],
     [1449,'宣府镇','随军出关','With the army','传记写军行遇风雨，廷臣再谏。','Ministers renewed their warnings.'],
     [1449,'土木堡','撤军败亡','Death at Tumu','明军溃败，王振死。','Wang died as the army collapsed.']],
    [1449,'史','没有走成的回乡路','A proposed detour','宣府 · 两种记载','Xuanfu, 1449','王振传把一度打算绕道家乡和后来改走宣府连在一起。本纪则用干支逐日列出驻地。把一条动机的解释和一张行军日程分开，便能看清哪些地方大军确实经过，哪些地名只在议论中出现。','The biography recounts a proposed detour. The annals list actual camps, separating intention from movement.',null,'宣府镇'],['生年未详—1449','Birth unknown–1449']);
  person('mingyingzong','明英宗','Emperor Yingzong','ming',[1427,1464],'朱祁镇 · 正统与天顺','Zhu Qizhen',['朱祁镇','正统帝','天顺帝'],courtBook(10),'《明史》英宗前纪、后纪',courtBook(12),
    '朱祁镇年幼即位，初由太皇太后和重臣辅政，后来信任王振。正统十四年亲征瓦剌，在土木被俘。弟弟朱祁钰即位，次年朱祁镇获释回京，居南宫。景泰八年他在政变中复位，改元天顺，成为明代两次登基的皇帝。','Captured at Tumu, Zhu Qizhen returned to confinement in Beijing. A coup restored him in 1457 under a second era name.',
    '为什么一人对应两段在位期？','1449年之后景泰帝在位。英宗回京时身份是太上皇，到1457年才恢复帝位。','His brother ruled between the two reigns. Returning to Beijing did not restore him to power.',court('55.jpg',87,60,78,250,334),
    [[1435,'北京','幼主即位','Accession','宣宗去世，太子继位。','The crown prince succeeded Xuande.'],
     [1449,'居庸关','北出居庸','Crossing the pass','随军出关。','The emperor crossed the pass.'],
     [1449,'大同','议旋师','Turning back','抵大同后议还。','The army turned back.'],
     [1449,'宣府镇','再经宣府','Back through Xuanfu','标回军时所经。','Return passage.'],
     [1449,'土木堡','被围遇俘','Capture','明军溃败，英宗被俘。','The emperor was captured.'],
     [1450,'北京南宫','回京居南宫','Return to Beijing','以太上皇身份居南宫。','Returned as retired emperor.'],
     [1457,'北京','夺门复位','Restoration','石亨、徐有贞等迎复，改元天顺。','Restored in the coup.']],
    [1449,'史','一天之隔，两种身份','From commander to captive','土木堡 · 正统十四年','Tumu, 1449','本纪把抵达土木、遭到包围和次日溃败分作两天。此前记皇帝从哪座关口出入，此后却要追着被俘的皇帝往哪里去。把视线移回北京，守城的人此时又得决定，面对敌方带来的皇帝，城门究竟开不开。','The annals change from an imperial itinerary to the movements of a captive. The capital now faced the danger of coercion. ',null,'土木堡']);
  addChapter('mingyingzong',[1457,'史','从南宫到奉天殿','From the Southern Palace','天顺元年 · 复位','Restoration, 1457','从土木被俘到获释回京，前后约一年。回到北京之后，从南宫到皇位却又隔了六年多。景泰帝病重时，石亨、徐有贞等迎他复位。次日朝臣面对的是一位见过的皇帝和刚刚改变的政局。于谦的命运也随之逆转。','The return from captivity came in 1450. More than six years in the Southern Palace followed before the coup that also sealed Yu Qian’s fate.',courtBook(12)]);



  // XVI. Dates on undated readings are ordering anchors only.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,wanli:true,
    title:['大明中兴·心学、海防与万历风云','Ming renewal · learning, coastal defence and Wanli']});
  {
    const art=(x,y)=>({sheet:16,crop:[512*x,512*y,512,1536,1024]});
    const undated=['年代未详 · 地点关联','Associated place, date uncertain'];
    const exam=['籍贯 · 非行程','Native place, no journey implied'];
    const hall='https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3000/site/attach/0/ed0b0f21ad1940f6bac0d334eec923ea.pdf#page=24';
    const book='https://wlt.hubei.gov.cn/bmdt/mtjj/202208/t20220824_4277457.shtml';
    const coast='https://www.fujian.gov.cn/zwgk/ztzl/sxzygwzxsgzx/sdjj/wvjj/202401/t20240112_6378100.htm';
    const history=n=>wiki('明史/卷'+n);
    const source=x=>typeof x==='number'?history(x):x;
    const life=(id,zh,en,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,...chapters)=>{
      const make=([year,kind,title,titleEn,body,bodyEn,ref,site])=>{
        const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
        return [year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,source(ref),site];
      };
      person(id,zh,en,'ming',[start,end],style,english,aliases,history(vol),'《明史》卷'+vol,source(extra),
        biog,summary,q,answer,answerEn,portrait,events,make(chapters[0]));
      for(const c of chapters.slice(1))addChapter(id,make(c));
    };
    Object.assign(places,{
      安丰盐场:['Anfeng salt works',120.37,32.73],江西南昌:['Nanchang',115.89,28.68],余姚县:['Yuyao',121.15,30.04],
      山阴县:['Shanyin',120.58,30],越中天泉桥:['Tianquan Bridge, Shaoxing',120.57,30.01],贵溪县:['Guixi',117.21,28.29],
      安陆州:['Anlu, now Zhongxiang',112.59,31.17],北京宫城:['Imperial palace',116.397,39.917],松江华亭:['Huating',121.23,31.01],
      分宜县:['Fenyi',114.68,27.79],琼山县:['Qiongshan',110.36,20],吴淞江:['Wusong River',121.16,31.26],
      绩溪县:['Jixi',118.58,30.07],塘栖镇:['Tangqi',120.19,30.48],舟山岑港:['Cengang',121.98,30.06],
      晋江县:['Jinjiang, Quanzhou',118.59,24.91],兴化平海卫:['Pinghai',119.21,25.2],宜黄县:['Yihuang',116.24,27.55],
      蓟镇:['Ji command',117.4,40.05],新郑县:['Xinzheng',113.74,34.4],大同边镇:['Datong frontier',113.3,40.09],
      宁夏镇:['Ningxia, Yinchuan',106.28,38.46],乌程县:['Wucheng',120.1,30.87],高家堰:['Gaojiayan',118.84,33.27],
      清口河道:['Qingkou',119.01,33.6],蕲州城:['Qizhou',115.34,30.07],金陵书坊:['Nanjing book trade',118.79,32.02]
    });

    path('心学之路 · 从盐场到天泉桥','Learning beyond the academy','王阳明的学生中，有盐场子弟，也有会试中式却不肯马上廷试的读书人。循着三人的脚步，看一门学问怎样离开老师的书院。','Follow a salt worker and two examination candidates beyond Wang Yangming’s academy.');
    life('wanggen','王艮','Wang Gen',1483,1541,'字汝止 · 号心斋','Master Xinzai',['王心斋','王银'],283,'https://szw.yancheng.gov.cn/art/2017/12/28/art_542_330060.html',art(0,0),
      '王艮生于泰州安丰盐场，家贫，幼时未能读完乡塾。父亲在严寒中出役，他便想代父承担。成年后他带着书向来往的人求教，到江西与王守仁反复辩论，终于执弟子礼。后人把从他发端的一支学问称为泰州学派。','A salt worker’s son, Wang Gen studied with Wang Yangming and inspired the Taizhou school.',
      '他为什么一度又坐回客座？','《明史》说他初拜师后次日反悔，改以宾客身份交谈，最后才心服。传记没有逐字记录这场辩论。','The biography describes a change of mind without a verbatim debate.',
      [[1483,'安丰盐场','盐场之家','Salt community','今江苏东台安丰一带。','Anfeng in present Dongtai.'],
       [1520,'江西南昌','赴江西问学','Learning in Jiangxi','地方志记虚岁三十八赴江西。以南昌标区域。','Nanchang represents Jiangxi.',true],
       [1521,'北京','乘车讲学','Teaching journey','本传记车至京师，未记确年。','The account gives no exact year.',undated]],
      [1520,'史','盐场子弟怎样拜师','Changing seats','读王艮拜师的故事，先看座位。坐在客座，双方可以平等辩论；行了弟子礼，身份便变了。王艮来回换了两次身份。他日后把穿衣吃饭、侍奉父母这样的事带入讲学，读者也能从他自己的生活里找到线索。','A seat marked the difference between a guest arguing as an equal and a student accepting a teacher.']);
    life('qiandehong','钱德洪','Qian Dehong',1497,1574,'号绪山 · 以字行','Master Xushan',['钱宽','钱绪山'],283,hall,art(1,0),
      '钱德洪是余姚人。王守仁回乡后，四方学子前来求学，常先由他和王畿讲解要旨。两人放下仕途，料理老师的丧事，后来又同登进士第。钱德洪曾任刑部郎中，也参与整理老师的言论和年谱。','Qian welcomed students, helped arrange his teacher’s funeral and preserved his teachings.',
      '为何会试和进士相隔六年？','嘉靖五年他没有接着参加廷试。老师去世后又有奔丧、守丧之事，到嘉靖十一年才成进士。','He deferred the palace examination and later mourned his teacher.',
      [[1497,'余姚县','余姚人','Native county','地图标县治。','County seat.',exam],
       [1526,'北京','会试后归乡','Left after the examination','未接着参加廷试。','He deferred the palace examination.'],
       [1527,'越中天泉桥','临行问学','Farewell discussion','后学记载的天泉论学。','Known from later accounts.'],
       [1529,'贵溪县','迎丧','Mourning','嘉靖七年冬，公历已跨年，赴贵溪迎丧。','Winter of Jiajing 7, early 1529.'],
       [1532,'北京','登进士第','Palace examination','与王畿同榜。','Graduated alongside Wang Ji.']],
      [1527,'史','知道了善恶，下一步呢','Knowing and doing','王守仁将赴广西，门人追问心与行动的关系。钱德洪更关心初学者怎样改过。倘若在一件小事上已经知道该怎样做，能不能真的去做？后来的天泉故事把这层工夫放在了师生分别前。','Qian emphasised the learner’s practical work of correcting faults. The meeting was retold later.',hall],
      [1532,'史','迟到六年的廷试','A delayed examination','把两次进京连在一起，容易漏掉途中那次转身。钱德洪与王畿听到老师的讣告，改往贵溪。两人讨论该穿怎样的丧服，连父母是否健在也影响了选择。学问在此变成一件衣服的分寸。','A change of destination and a debate over mourning clothes interrupted their route to office.']);
    life('wangjilongxi','王畿','Wang Ji',1498,1583,'字汝中 · 号龙溪','Master Longxi',['王龙溪','王汝中'],283,hall,art(2,0),
      '王畿是山阴人。王守仁出征思恩、田州时，让他和钱德洪主持书院。他后来在南京兵部任职，离开官场后长期在吴、楚、闽、越讲学。他常借禅宗语言阐发自己的理解，同门对他的说法也有异议。','Wang Ji taught widely after serving at the Nanjing Ministry of War.',
      '天泉论学能当作现场笔录吗？','论学经过由门人追记和传述。地图标记绍兴的讲学传统，讨论内容采用概述。','This is a teaching tradition remembered by disciples.',
      [[1498,'山阴县','山阴人','Native county','今绍兴一带。','Present Shaoxing.',exam],
       [1527,'越中天泉桥','与钱德洪论学','Discussion with Qian','相传在老师出发前问学。','Traditional meeting site.'],
       [1529,'贵溪县','同赴师丧','Mourning journey','参读钱德洪传。','Also recorded in Qian’s account.'],
       [1532,'北京','廷试','Palace examination','与钱德洪同年。','Same cohort as Qian.']],
      [1527,'史','同一座桥，两种问法','Two questions on one bridge','钱德洪从改过入手，王畿把问题往前推了一步。假如一个人先存着让别人看见自己行善的念头，他所做的好事该怎样理解？这是理解两人分歧的一个例子。王畿要人回看念头是怎样生起的。','Consider a good deed done for praise. This illustration brings out Wang’s concern with the origin of intention.',hall]);


    path('嘉靖朝堂 · 一道奏疏的代价','Remonstrance at court','从安陆入京的大礼之争，经过严嵩与徐阶的交替，到海瑞上疏入狱。把写奏章的人和读奏章的人放在一起看。','Read the same court through the emperor, two secretaries and a remonstrating official.');
    life('mingshizong','明世宗','Jiajing Emperor',1507,1567,'朱厚熜 · 嘉靖皇帝','Zhu Houcong',['朱厚熜','嘉靖帝'],17,18,court('60.jpg',92,82,66,250,337),
      '武宗无子，兴献王之子朱厚熜从安陆入继大统。他坚持尊崇生父，与群臣发生大礼议之争。后来长期居处西苑，通过手诏和阁臣处理政务。北边的蒙古骑兵、东南沿海的倭患和宫廷营建同时向国库索取钱粮。','The succession dispute, northern raids and coastal fighting shaped Jiajing’s long reign.',
      '安陆是今天的安陆市吗？','兴王府所在的安陆州后来升为承天府，治所在今湖北钟祥。','The princely seat was at present Zhongxiang.',
      [[1521,'安陆州','离开兴王府','Leaving Anlu','奉迎使到后启程。','Summoned to the throne.'],
       [1521,'北京','入继大统','Accession','入京前已对礼仪提出异议。','He questioned the rites before entry.'],
       [1524,'北京宫城','大礼议','Rites dispute','廷臣伏阙争礼，朝廷下令廷杖。','Protesting officials were beaten.'],
       [1566,'北京','海瑞上疏','Hai Rui’s memorial','下令将海瑞收监。','Hai was imprisoned.']],
      [1524,'政','皇帝该叫谁父亲','Who counted as father','对朱厚熜来说，亲生父亲是兴献王。朝臣争论的却是，新皇帝在皇室谱系中应承继哪一房。一旦写入祭祀礼文，称谓便决定谁以什么身份进入国家祭典。嘉靖三年，殿门外的争论以逮捕和廷杖告终。','The choice of parent in ritual language determined dynastic succession. The dispute ended in arrests and beatings.']);
    life('yansong','严嵩','Yan Song',1480,1567,'字惟中 · 号介溪','Grand secretary',['严介溪'],308,18,print('Yansong2.jpg',380,181,760,1500,1925),
      '严嵩是分宜人，早年归乡读书，以诗文知名。入阁后长期在西苑值班，承接世宗交来的文字与政务。晚年其子严世蕃深度介入权力运作。御史邹应龙弹劾严氏父子后，严嵩罢职，严世蕃后来另案被杀。','Yan served the emperor in the Western Park. His son’s role in government became a focus of accusations.',
      '罢相与严世蕃被杀在同一年吗？','严嵩在嘉靖四十一年退职，严世蕃在四十四年被处死。史书沿用相称，明代此时已经没有丞相官职。','The dismissal in 1562 preceded his son’s execution in 1565.',
      [[1480,'分宜县','分宜人','Native county','江西分宜。','Jiangxi.',exam],
       [1505,'北京','进士及第','Examination','弘治十八年中进士。','Entered the Hanlin career track.'],
       [1542,'北京宫城','入直文渊阁','Entered the secretariat','仍掌礼部事。','Retained the rites portfolio.'],
       [1562,'北京','奉命致仕','Dismissal','邹应龙弹劾后罢职。','Dismissed after impeachment.']],
      [1562,'史','谁能先看到皇帝的手诏','Access to the emperor','在西苑值班，阁臣随时要接皇帝的手诏，迅速拟好答复。严嵩年老后，严世蕃常替父亲揣摩皇帝的意思。私人父子关系由此嵌进朝廷文书的传递。读《奸臣传》时，可以把这些具体记事和史官的褒贬分开看。','Yan’s son helped interpret imperial orders. The details of paperwork help readers assess a morally charged biography.']);
    life('xujie','徐阶','Xu Jie',1503,1583,'字子升 · 号存斋','Grand secretary',['徐子升','徐存斋'],213,19,print('徐階.jpg',367,62,220,800,743),
      '徐阶是松江华亭人。早年因谏改孔子祀典遭贬，后来进入内阁。严嵩退职后，他主持阁务。世宗去世，徐阶与张居正商议遗诏，纠正一批旧案。隆庆二年他退居乡里，家族田产又卷入地方争议。','Xu helped draft the late emperor’s testament and later faced disputes over family land.',
      '遗诏里的话都是皇帝亲口说的吗？','《明史》记徐阶草拟，并与张居正商量。诏书以皇帝的名义发布，起草者也参与了政策选择。','Xu drafted the edict in consultation with Zhang Juzheng.',
      [[1503,'松江华亭','华亭人','Native county','今上海松江。','Present Songjiang.',exam],
       [1562,'北京','主持阁务','Senior secretary','严嵩罢职后居首。','Succeeded Yan.'],
       [1567,'北京宫城','草拟遗诏','Imperial testament','嘉靖四十五年十二月，已入公历1567年。','The final lunar month fell in early 1567.'],
       [1568,'松江华亭','退居故里','Retirement','地图标归里方向。','Retirement destination.',true]],
      [1567,'政','以先帝的名义改变先帝的政策','Reversing policy by testament','在皇帝去世和新君亲政之间，遗诏给了内阁一个短暂的窗口。斋醮、营建、额外采买可以停下，因进谏获罪的人也能重新审查。把徐阶传与穆宗本纪对读，就能从起草桌一直读到赦令下达。','The testament allowed officials to halt purchases and reconsider punishments as a new reign began.']);
    life('hairui','海瑞','Hai Rui',1514,1587,'字汝贤 · 号刚峰','Censor and governor',['海刚峰','海青天'],226,'治安疏',print('海瑞.jpg',204,184,201,603,1025),
      '海瑞是琼山人，做过教谕、知县、户部主事。嘉靖末年因批评皇帝入狱，新君即位才获释。巡抚应天十府时，他提议疏浚河道，追究豪强侵占田产，也因执行过严受到批评。晚年任职南京。','Imprisoned for criticising Jiajing, Hai later tackled waterworks and land disputes in the lower Yangtze.',
      '能把退田的每一案都当成冤案昭雪吗？','本传既记他抑制兼并，也记有人借机诬告。评价政策要分开看目标、证据和实际执行。','The biography records both abuses of landholding and false allegations.',
      [[1514,'琼山县','琼山人','Native county','今海南海口。','Present Haikou.',exam],
       [1566,'北京','上治安疏','Remonstrance','嘉靖四十五年二月上疏，后被收押。','Imprisoned for his memorial.'],
       [1567,'北京宫城','新君颁赦','Release','标赦令颁布地。','Site of the order.',true],
       [1569,'吴淞江','请浚河道','River proposal','图示江南工程区域。','Project area.',true]],
      [1566,'政','为什么写给皇帝的奏疏要谈家计','From households to the throne','海瑞把君主的日常选择同百姓的日常开支并排写下。宫里多一次营建，地方就可能多一层征派。他还追问，大臣明知政令有失，为什么不肯直说？这一问把写奏疏的人自己也放进了责任之中。','Hai connected palace expenditure to local levies and held silent officials responsible too.','治安疏'],
      [1569,'政','江南的水要往哪里去','An outlet to the sea','吴淞江和白茆河都承担着排水。上游的田即使修好圩岸，下游河道淤塞，积水依旧难退。海瑞任内提出疏浚，读地图时不妨从田地顺流看到出海口。','Hai proposed dredging the Wusong and Baimao waterways so water could drain to sea.']);


    path('东南海防 · 从岑港到平海卫','From Cengang to Pinghai','从总督、巡抚和领兵将领三个位置读海防。打开海防图，逐年查看浙江、福建两地战场。','Read campaign decisions through three offices and a year-by-year coastal map.');
    life('huzongxian','胡宗宪','Hu Zongxian',1512,1565,'字汝贞 · 号梅林','Supreme commander',['胡梅林'],205,18,print('胡宗憲.jpg',226,75,270,717,1314),
      '胡宗宪是绩溪人，做过余姚知县，后来巡按浙江、总督东南军务。他在徐海、陈东等人之间运用招抚与离间，又派人往海外接触汪直。与赵文华、严氏父子的关系也给他带来政治风险，最终死于狱中。','Hu combined negotiations and military pressure. His links with the Yan family later put him at risk.',
      '汪直到岑港时，胡宗宪也在那里吗？','《明史》记汪直的船到岑港。地图把这个港口标作招抚事件发生地，未据此安排胡宗宪登岛。','Cengang marks Wang Zhi’s anchorage, not a visit by Hu.',
      [[1512,'绩溪县','绩溪人','Native county','今安徽绩溪。','Present Jixi.',exam],
       [1556,'塘栖镇','驻营塘栖','Camp at Tangqi','徐海等进攻乍浦时驻此。','Camp during the Zhapu attacks.'],
       [1557,'舟山岑港','汪直船至','Wang Zhi’s arrival','招抚交涉所涉港口。','Site of negotiations.',true],
       [1565,'北京','再度下狱','Imprisonment','因严世蕃案受牵连，死于狱中。','He died in custody.']],
      [1556,'史','一座围城外的几封信','Letters beyond a siege','桐乡受围时，胡宗宪遣人游说徐海，又让不同首领怀疑彼此已在暗中求降。徐海交还部分被掳者，撤离桐乡。后来官军又进攻其营。把这几步分开，才能理解招抚为何会在短时间里转为武力。','Negotiations fractured a coalition. The return of captives and withdrawal from Tongxiang preceded an attack on Xu Hai’s camp.']);
    life('yudayou','俞大猷','Yu Dayou',1503,1579,'字志辅 · 号虚江','Coastal commander',['俞虚江'],212,222,print('Bust_of_Yu_Dayou.jpg',190,55,390,787,800),
      '晋江人俞大猷早年读《易》，也学习剑术与兵法。他的战场横跨浙、闽、粤沿海。围攻岑港久未奏效时，他一度受到追究。福建兴化失陷后，他主张等待援军会合，后来与刘显、戚继光同战平海。','Yu fought along three provinces and favoured concentrating forces before attacking at Pinghai.',
      '为什么等援军也可能是将领的选择？','本传与戚继光传交代了兵力不足、敌方据险和浙兵尚未到齐的背景。守候与失机的界限在当时就有争论。','The commanders faced limited troops, strong positions and delayed reinforcements.',
      [[1503,'晋江县','泉州晋江人','Native county','图取当时府县治附近。','County seat.',exam],
       [1558,'舟山岑港','围攻岑港','Cengang siege','部分守军后来转移出海。','Some defenders escaped by sea.'],
       [1563,'兴化平海卫','右军合击','Right wing','平海之战率右军。','Yu led the right wing.']],
      [1558,'史','一座港口为什么久攻不下','A difficult anchorage','岑港的守军倚险，官军仰攻，先登的人伤亡很重。等对方移往别处造船，战场又由陆上转到海上。俞大猷等人截击时击沉一船，其余南下。攻入一处据点与阻止对手转移，是两件不同的事。','The defenders shifted to shipbuilding elsewhere. An interception sank one vessel while others sailed south.'],
      [1563,'史','等到浙兵抵达','Waiting for reinforcements','兴化府城陷落后，刘显兵少，俞大猷也没有独自强攻。四月浙兵到达，刘显与俞大猷分列左右。把时间从城破推到会师，才看得见两翼为什么在这一刻能够同时出动。','Relief from Zhejiang made coordinated action by the two wings possible.']);
    life('tanlun','谭纶','Tan Lun',1519,1577,'字子理 · 号二华','Governor and minister',['谭二华'],222,212,print('譚綸.jpg',194,363,188,521,852),
      '谭纶是宜黄人，进士出身，在台州知府任上训练乡兵。巡抚福建时，他与戚继光、俞大猷、刘显协同作战。战后奏请减缓赋税，重建水寨。隆庆初年，他又奉命总督蓟、辽、保定军务。','A civil official, Tan organised local defence, coastal garrisons and later northern frontier training.',
      '两篇列传写的中军为何不完全一样？','谭纶传先记谭纶自将中军，接着写他命戚继光率中军逼近敌垒。戚继光传着重写戚奉令进攻。可区分调度与临阵行动，难据此复原每一刻的指挥位置。','One biography describes Tan’s overall command, the other Qi’s advance. Exact positions remain uncertain.',
      [[1519,'宜黄县','宜黄人','Native county','今江西宜黄。','Jiangxi.',exam],
       [1544,'北京','登进士第','Examination','嘉靖二十三年。','Jiajing 23.'],
       [1563,'兴化平海卫','福建巡抚督战','Provincial command','与俞、戚诸将合兵。','Coordinated the attack.'],
       [1567,'蓟镇','转任北边','Northern assignment','以蓟镇示意辖境。','Command area.',true]],
      [1563,'政','战报写完，沿海怎样恢复','After the dispatch','平海战后，谭纶把目光从眼前的海湾移到延平、建宁、汀州、邵武等地。他请求缓征、免赋，又查旧制建水寨。一件事关百姓能否恢复生计，一件事关下一次海警到来时有没有常备力量。','Tan sought tax relief in damaged prefectures and renewed coastal naval bases.'],
      [1567,'政','从台州乡兵到北边练兵','A change of frontier','东南战事稍缓，朝廷征调谭纶北上。南方训练出来的将士，到了蓟镇要面对关口、长城和骑兵。传记中反复出现的难题，是将领能否长期负责同一批士兵的训练。','A new frontier raised questions of continuity in training and command.']);

    path('隆庆到万历 · 谁在决定边事','Frontiers under Longqing and Wanli','俺答封贡时，高拱与张居正并肩。新君即位不久，高拱出局。二十年后，宁夏与朝鲜的军报几乎同时送到北京。','A frontier agreement, a succession and two overlapping crises.');
    life('mingmuzong','明穆宗','Longqing Emperor',1537,1572,'朱载垕 · 隆庆皇帝','Zhu Zaihou',['朱载垕','朱载坖','隆庆帝'],19,327,court('61.jpg',127,92,77,330,440),
      '朱载垕是世宗第三子，曾封裕王。即位后停罢斋醮等事，释放海瑞，起用一批旧臣。隆庆五年正式封俺答为顺义王。临终时，他召高拱、张居正、高仪接受顾命。','Longqing released political prisoners, recognised Altan Khan and named three advisers for his heir.',
      '封贡后北边就没有战争了吗？','俺答所部与明廷关系改善，其他蒙古部众和边区形势仍有差别。一次协议不能代表整条边境。','The settlement did not bind every group along the frontier.',
      [[1567,'北京宫城','即位颁赦','Accession','嘉靖四十五年十二月即位，次年改元。','The lunar year changed shortly after accession.'],
       [1571,'大同边镇','俺答封贡','Frontier agreement','以大同示意边区，诏令出自北京。','Regional marker for an order issued in Beijing.',true],
       [1572,'北京宫城','召辅臣受命','Regency arrangements','病重时召三位大学士。','Three senior advisers were summoned.']],
      [1571,'政','一个封号怎样改变边境','A title on the frontier','封号先给双方往来确定名分，随后还有贡马、回赐和互市。对于边民，变化看得见摸得着，原来可能是警报传来的方向，如今也有成群的马和等候交易的人。协议的效果仍须分地区观察。','Tribute, gifts and trade gave practical force to the settlement, though its reach varied.']);
    life('gaogong','高拱','Gao Gong',1513,1578,'字肃卿 · 号中玄','Grand secretary',['高肃卿'],213,19,print('高拱.jpg',202,0,318,712,1134),
      '高拱是新郑人，曾为裕王讲读。隆庆年间一度离开内阁，复出后掌管吏部，支持王崇古处理俺答孙子把汉那吉来降之事。穆宗临终授予他辅政重任，神宗即位不久他便被罢免。','Gao taught the future emperor, backed frontier negotiations and lost office soon after the succession.',
      '高拱和张居正始终是政敌吗？','两人在封贡问题上曾共同支持边臣。到新君即位时，他们在朝中的合作关系已经破裂。','They cooperated over frontier policy before their political break.',
      [[1513,'新郑县','新郑人','Native county','今河南新郑。','Henan.',exam],
       [1566,'北京宫城','入阁','Joined the secretariat','嘉靖四十五年。','Jiajing 45.'],
       [1570,'北京','支持边臣','Backed negotiations','与张居正支持王崇古的处置。','Supported Wang Chonggu.'],
       [1572,'北京宫城','受命与罢免','Loss of office','穆宗病危受命，神宗即位后罢。','Removed shortly after the succession.']],
      [1570,'政','从一个来降者到一场谈判','The opening for talks','把汉那吉来到明朝边境，边臣王崇古先要决定是否接纳。请求送到北京，朝议反对者甚多。高拱和张居正共同支持授官，边臣才有余地继续谈判。下一年封贡的起点，藏在这份人事请示里。','Gao and Zhang supported granting a post to Altan’s grandson, opening space for negotiation.'],
      [1572,'史','顾命为何没有保住首辅','A fragile mandate','穆宗临终召见三名辅臣，交代身后政事。此后的政局却由幼帝、两宫、内阁与司礼监之间的关系重新决定。高拱被罢，张居正居首，两位共同参与封贡的阁臣就此分道。','A mandate from the dying emperor did not settle relations among the new court’s competing centres of authority.',20]);
    life('mingshenzong','明神宗','Wanli Emperor',1563,1620,'朱翊钧 · 万历皇帝','Zhu Yijun',['朱翊钧','万历帝'],20,21,court('62.jpg',123,88,94,330,476),
      '朱翊钧年幼即位，初年由张居正主持阁务。张居正去世后，他逐渐清算旧辅臣。万历中后期，宁夏、朝鲜、播州接连用兵，朝廷又为立太子问题争执多年。晚年辽东局势急转直下。','The young emperor inherited a reforming court. Later campaigns and a long succession dispute strained the state.',
      '地图上的宁夏代表皇帝亲征吗？','此点标军报所涉地区。神宗在京师任命将领、调遣兵力。','Ningxia marks a military crisis directed from Beijing.',
      [[1572,'北京宫城','幼主即位','Accession','次年改元万历。','The Wanli era began the following year.'],
       [1582,'北京','张居正去世','Death of Zhang','万历十年六月。','Sixth lunar month.'],
       [1592,'宁夏镇','宁夏兵变','Ningxia rebellion','事件区域，今银川。','Event site at Yinchuan.',true],
       [1592,'北京宫城','出兵援朝','Korean campaign','京师调兵，未标皇帝出征。','Orders issued from the capital.']],
      [1582,'史','首辅去世以后','After Zhang’s death','首辅去世时，皇帝仍给他很高的身后礼遇。对张家财产和用权的追究却在后来展开。把万历十年与十二年分开读，才会发现身后荣誉并没有保障家属的命运。','Honours at Zhang’s death did not protect his family from later investigations.',213],
      [1592,'史','两处战事交错的几个月','Two fronts in one year','三月宁夏兵变，五月朝鲜王都陷落，朝鲜国王遣使求援。七月明军初援平壤失利，宁夏的战事此时也未结束。后人把几场战争分列为万历三大征，翻开这一年的本纪，两场危机却是逐月交错的。','The Ningxia rebellion and the invasion of Korea overlapped, as the monthly entries reveal.']);


    path('万历六年 · 河工与本草','Water and medicine in 1578','黄淮交汇处，潘季驯要把两股水引到一起。蕲州书案上，李时珍却要把混成一名的药物分开。','Compare the logic of river engineering with the classification of medicines.');
    life('panjixun','潘季驯','Pan Jixun',1521,1595,'字时良 · 号印川','River commissioner',['潘印川'],223,20,art(0,1),
      '潘季驯是乌程人，曾任九江推官，前后四次主持河务。万历初年黄河决口，淮水南徙，运河航道也受到威胁。他主张堵塞决口、修筑堤防，利用水流冲刷泥沙。张居正身后家属受难，他又出面请求宽免。','Pan directed river works four times and sought clemency for Zhang Juzheng’s family.',
      '束水攻沙能一劳永逸吗？','河道会因洪水、泥沙和决口改变。传记后来仍记夏镇受灾与堵筑，工程效果须看具体河段和时段。','Later floods required further work. Results varied with time and location.',
      [[1521,'乌程县','乌程人','Native county','今浙江湖州。','Huzhou.',exam],
       [1565,'北京','初任总河','First appointment','标朝廷任命。','Appointing court.',true],
       [1578,'高家堰','议筑高堰','Embankment plan','标洪泽湖东岸堤段。','Eastern shore of Lake Hongze.',true],
       [1578,'清口河道','借淮刷黄','River junction','标历史汇流区，河道已有变迁。','Approximate historic junction.',true],
       [1588,'北京','再任总河','Reappointed','万历十六年重设专官。','Appointing court.',true]],
      [1578,'政','为什么把清水引向浑水','Why join two rivers','黄河含沙多，水流一缓，泥沙就容易落下来。潘季驯想用高家堰约束淮水，使它向清口集中，借较清的淮水合力冲刷下游。顺着地图再向上游看，堤内蓄水也改变了湖区居民所承受的风险。','The proposal concentrated Huai water at Qingkou to help carry Yellow River sediment downstream. Retention also affected the lake region.'],
      [1588,'政','为什么又请他回来','A fourth commission','过去河务与漕务曾由一人统筹。万历十六年，朝廷又设专官负责河道。下一年洪水冲入夏镇，潘季驯重新堵筑。传记把一次任命和一次洪水排在一起，恰好能看出治河需要多长的时间。','A separate river office was restored. Flooding at Xiazhen the next year required renewed work.']);
    life('lishizhen','李时珍','Li Shizhen',1518,1593,'字东璧 · 濒湖山人','Physician and naturalist',['李东璧','濒湖山人'],299,book,art(1,1),
      '蕲州人李时珍出身医家。他发现旧本草中有同物异名、异物混称的问题，于是查阅旧书、比对实物，反复修订《本草纲目》。他生前经历了编写和付刻，金陵本刊行时已经去世。','Li compared names, texts and specimens. The Jinling edition appeared after his death.',
      '为什么没有把1596年画成李时珍的南京一站？','金陵本刊行是书的经历。李时珍已于1593年去世，图中只标生前付刻所涉书坊区域。','The publication belongs to the book’s history. Li had already died.',
      [[1518,'蕲州城','蕲州人','Native place','今湖北蕲春。','Present Qichun.',exam],
       [1552,'蕲州城','着手编修','Compilation begins','采用湖北地方文博资料的编年，以蕲州关联。','Regional chronology.',true],
       [1578,'蕲州城','书稿初成','First draft','故里作编书关联地。','Hometown association.',true],
       [1590,'金陵书坊','金陵付刻','Printing project','标胡承龙刻书地，非到访记录。','Printing centre, not a personal visit.',true]],
      [1578,'史','两个药名，究竟是几种东西','Counting names and things','把两本旧书摊开，如果同一样东西在两地有不同名字，照抄就会多出一条；如果两样东西碰巧同名，又会少掉一条。李时珍先要辨明每个名字究竟指什么，才能决定怎样编排条目。读这部书，可以先从辨名的方法入手。','Different names could duplicate a single item, while one name could hide two things. Identification preceded classification.'],
      [1590,'史','一部书的三个年份','Three dates for one book','据湖北文旅部门介绍，1578年是书稿初成的节点，1590年胡承龙在金陵开始刻印，1596年金陵本问世。作者写完一部书，书坊还要备版、刊刻、校印。把三个年份分开，才看得清作者与刻书人的接力。','The Hubei account distinguishes the draft in 1578, work on the blocks in 1590 and publication in 1596.',book]);
  }



  // XVII. A month in the annals refers to the traditional calendar.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,jiashen:true,
    title:['日暮大明·辽东烽火与山河易代','Ming twilight · Liaodong and the transition of 1644']});
  {
    const art=(x,y)=>({sheet:17,crop:[512*x,512*y,512,1536,1024]});
    const native=['籍贯 · 非行程','Native place only'];
    const uncertainDates={
      yanghao:['生年未详，1629年卒','Birth unknown, died 1629'],
      zudashou:['生年未详，1656年卒','Birth unknown, died 1656'],
      wusangui:['生年有异说，1678年卒','Birth disputed, died 1678']
    };
    const qing=n=>wiki('清史稿/卷'+n);
    const history=n=>wiki('明史/卷'+n);
    const source=x=>typeof x==='number'?history(x):x;
    const life=(id,zh,en,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,...chapters)=>{
      const make=([year,kind,title,titleEn,body,bodyEn,ref,site])=>{
        const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
        return [year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,source(ref),site];
      };
      const isQing=['dorgon','shunzhi'].includes(id);
      const [title,link]=typeof vol==='number'?['《明史》卷'+vol,history(vol)]:vol;
      person(id,zh,en,isQing?'qing':'ming',[start,end],style,english,aliases,link,title,source(extra),
        biog,summary,q,answer,answerEn,portrait,events,make(chapters[0]),uncertainDates[id]);
      for(const c of chapters.slice(1))addChapter(id,make(c));
    };
    const qvol=n=>['《清史稿》卷'+n,qing(n)];
    const exam=(y)=>[y,'北京','登进士第','Examination','中进士，进入仕途。','Passed the palace examination.'];
    const home=(y,city)=>[y,city,'籍贯','Home region','图示籍贯，未确定出生地点。','Native county, not a precise birthplace.',native];
    Object.assign(places,{
      商丘县:['Shangqiu',115.62,34.38],辽阳城:['Liaoyang',123.17,41.27],萨尔浒一带:['Sarhu',124.08,41.88],
      山海关城:['Shanhai Pass',119.76,40.01],宁远卫城:['Ningyuan',120.71,40.62],高阳城:['Gaoyang',115.78,38.69],
      仁和县:['Renhe',120.17,30.27],镇江堡:['Zhenjiang on the Yalu',124.4,40.13],皮岛东江镇:['Pidao',124.33,39.5],旅顺双岛:['Shuangdao',121.16,38.86],
      乾清宫:['Qianqing Palace',116.397,39.921],
      肃宁县:['Suning',115.83,38.43],阜城途中:['Fucheng area',116.15,37.87],
      锦州城:['Jinzhou',121.13,41.12],大凌河城:['Dalinghe',121.36,41.17],松山堡:['Songshan',121.13,41.04],盛京城:['Mukden',123.46,41.8],
      福建南安:['Nanan',118.55,25],黑水峪:['Heishui valley',108.2,34.05],汝州城:['Ruzhou',112.84,34.16],潼关故城:['Tong Pass',110.32,34.61],
      武昌城:['Wuchang',114.31,30.54],西充一带:['Xichong',105.89,30.99],重庆府城:['Chongqing',106.58,29.56],成都府城:['Chengdu',104.07,30.66],
      煤山:['Coal Hill',116.397,39.926],正阳门:['Zhengyang Gate',116.397,39.899],
      武英殿:['Wuying Hall',116.393,39.914],通州城:['Tongzhou',116.66,39.91],北京南郊:['Southern altar',116.408,39.883],
      洛阳福王府:['Fu residence',112.47,34.68],南京宫城:['Nanjing palace',118.82,32.04],太平府城:['Taiping',118.49,31.56],
      浦口江岸:['Pukou',118.71,32.1],扬州城:['Yangzhou',119.43,32.4],南京城:['Nanjing',118.79,32.05]
    });
    path('辽东烽火 · 四路出师与一座前城','Four columns and a forward city','杨镐在辽阳安排四路出兵，孙承宗后来把守线推到宁远。翻到毛文龙的海岛，还能看到另一条补给线。','Compare a field campaign, a forward garrison and an island base.');
    life('yanghao','杨镐','Yang Hao',1580,1629,'商丘人 · 辽东经略','Liaodong commissioner',['杨经略'],259,qing(1),art(0,0),
      '杨镐是商丘人，曾赴朝鲜督师。万历末年，抚顺、清河接连失守，明廷再度任用他经略辽东。他从各地调兵，分四路向后金进军。三路败后，杨镐被捕，久系狱中，直到崇祯二年才被处死。','A veteran of the Korean war, Yang coordinated the four columns of 1619. He was executed a decade later.',
      '四路明军都在萨尔浒覆没了吗？','萨尔浒直接关联杜松一路。马林、刘綎各有战场，李如柏接到撤令后回师。战役总名不能代替每一路的经历。','Du Song fought at Sarhu. Li Rubai withdrew while two other columns lost separate battles.',
      [[1618,'辽阳城','经略辽东','Liaodong command','抚顺失陷后受命。','Appointed after Fushun fell.'],
       [1619,'萨尔浒一带','西路败绩','Western column lost','杜松所部战场。杨镐在后方调度。','Site of Du Song’s battle.',true],
       [1629,'北京','伏法','Execution','崇祯二年，距败战已十年。','Ten years after the defeat.']],
      [1619,'史','同一份军令，四条山路','Orders across four roads','从开原、抚顺、清河、宽甸分别出发，约期会师，地图上看似可以同时抵达。真正传递消息要靠人马。杜松部败讯传来时，另几路所处的位置已经不同。读到杨镐下令撤军，可以沿路去看谁还来得及接到命令。','After Du Song’s defeat, the recall order reached columns at very different stages of their journeys.']);
    life('sunchengzong','孙承宗','Sun Chengzong',1563,1638,'字稚绳 · 高阳人','Grand secretary',['孙稚绳'],250,259,historical('孙承宗.png',204,111,184,580,557),
      '孙承宗以翰林出身，曾给熹宗讲学，后来亲自出关巡视。他支持守宁远，安排祖大寿兴工、袁崇焕等驻守。崇祯年间再次受命处理关外军务，大凌河失利后归乡。清军进攻高阳时，他率家人守城，城破身亡。','An imperial tutor, Sun backed the Ningyuan garrison and later died defending his hometown.',
      '宁远大捷时，他还在前线吗？','孙承宗在天启五年去职。次年守城者可利用此前修筑的城防，应把主持营建与临阵守御分开。','Sun had left office before the siege of 1626.',
      [[1622,'山海关城','出镇关门','Frontier command','天启二年出镇。','Took up command.'],
       [1623,'宁远卫城','议守宁远','Forward defence','巡边后支持在此设防。','Backed a forward garrison.'],
       [1631,'大凌河城','前沿再筑','Rebuilding','标工程与围城地点。','Site of the works.',true],
       [1638,'高阳城','守乡城','Defending home','高阳城破，孙承宗死。','He died after the city fell.']],
      [1623,'政','山海关外还要不要筑城','Beyond the pass','城墙往东移一步，运粮的路就要多走一段。孙承宗仍然支持守宁远，因为明军若退至关内，关外居民和沿海据点都将失去依托。他把兴工和守城交给不同将领，城防才从一次争论变成一项持续的工程。','Defending Ningyuan meant accepting longer supply lines to protect communities beyond the pass.'],
      [1638,'史','回到高阳','Return to Gaoyang','在辽西，他可以向朝廷请饷、调将、议筑城。到了高阳，传记写得最具体的却是家人怎样登城。把这两处放在一起，能看到一位退居乡里的旧督师最后可以动用的力量。','The frontier commissioner ended his life defending a county town with his family.']);
    life('maowenlong','毛文龙','Mao Wenlong',1576,1629,'字振南 · 东江总兵','Dongjiang commander',['毛振南'],259,22,art(1,0),
      '毛文龙是浙江仁和人。辽沈失守后，他从海路袭击鸭绿江边的镇江堡，后来在皮岛建立东江镇，收纳辽民，从海上牵制后金。兵额、军饷与指挥权屡起争议。崇祯二年，袁崇焕在双岛将他处死。','Mao established a maritime base on Pidao. Disputes over troop strength and command culminated in his execution.',
      '镇江堡和今天江苏镇江有何关系？','此处在鸭绿江下游，图示今丹东一带。皮岛则在朝鲜半岛西北近海。','This Zhenjiang was on the Yalu near Dandong.',
      [home(1576,'仁和县'),[1621,'镇江堡','海路袭镇江','Yalu raid','天启元年攻取镇江堡。','A raid near the Yalu.'],
       [1622,'皮岛东江镇','海岛设镇','Island command','以皮岛为基地经营东江，设镇过程跨年。','The island base developed over time.',['天启初年','Early Tianqi']],
       [1629,'旅顺双岛','双岛之会','Meeting at Shuangdao','袁崇焕以阅兵为名召会。','Summoned for an inspection.']],
      [1621,'史','鸭绿江边的镇江','A fortress on the Yalu','先把视线从辽阳移向江口，再回望山东海岸。毛文龙从海上绕到辽东东侧，使明廷在陆路失利之后仍有一处可以联系当地军民的据点。后来运粮还得走海路，风季和船只都成了军务的一部分。','The sea offered another approach after land routes were lost. It also dictated supply conditions.'],
      [1629,'史','列罪与定论之间','Reading the charges','《袁崇焕传》记下袁当场宣读的罪状。那份清单首先说明袁用哪些理由处置部将。至于岛上有多少兵、军粮实际发到谁手中，还要有名册和支领记录才能逐项核实。','The biography records Yuan’s accusations. A payroll audit would require separate evidence.']);

    path('宫门内外 · 万历之后的七年','A succession and a purge','从储位之争到移宫、东林诏狱，沿一道奏疏看见皇帝、宦官和言官。','Follow a succession and the consequences of a memorial.');
    life('mingguangzong','明光宗','Taichang Emperor',1582,1620,'朱常洛 · 泰昌皇帝','Zhu Changluo',['朱常洛','泰昌帝'],21,244,court('63.jpg',125,84,80,330,507),
      '朱常洛是神宗长子。朝臣围绕储位反复争论，万历二十九年他才正式成为皇太子。即位后不久就患病，鸿胪寺官李可灼进药，次日皇帝去世。此事后来演成红丸案，与宫廷继承和官员问责纠缠在一起。','The long-awaited heir died a month after accession. The dispute over medicine became a political case.',
      '服药和病逝先后相接，能认定死因吗？','本纪可以核对进药与去世的次序，单凭先后关系无法作出医学诊断。','Chronology alone cannot establish the cause of death.',
      [[1601,'北京宫城','册立太子','Investiture','万历二十九年十月。','Tenth lunar month.'],
       [1620,'北京','八月即位','Accession','万历四十八年八月初一。','First day of the eighth month.'],
       [1620,'乾清宫','九月病逝','Death','九月初一去世。','First day of the ninth month.']],
      [1620,'史','等了多年，在位一月','A reign of one month','先把两页日历并在一起。八月初一，新皇帝即位。九月初一，他已去世。次年原定启用的泰昌年号怎么办？朝廷最后将这一年八月以后追称泰昌元年，次年另起天启。','The court retrospectively assigned the closing months to Taichang before beginning Tianqi.']);
    life('mingxizong','明熹宗','Tianqi Emperor',1605,1627,'朱由校 · 天启皇帝','Zhu Youjiao',['朱由校','天启帝'],22,305,court('64.jpg',48,43,23,120,155),
      '朱由校是光宗长子。父亲突然去世，宫中为李选侍应否迁出乾清宫发生争执。他在位时辽沈失守，关外转向经营宁远。内廷的魏忠贤与客氏势力上升，杨涟等官员死于诏狱。熹宗死后，弟弟信王继位。','His reign saw the loss of Liaodong cities and the rise of Wei Zhongxian.',
      '移宫案中，谁要搬走？','争议焦点是光宗的李选侍是否迁出乾清宫，涉及新君起居和谁能接近新君。','The dispute concerned Lady Li’s residence and access to the heir.',
      [[1620,'乾清宫','移宫争议','Palace dispute','光宗去世后发生。','After his father’s death.'],
       [1621,'辽阳城','辽阳失陷','Loss of Liaoyang','战场关联，皇帝在北京。','Battle site only.',true],
       [1626,'北京宫城','批准建祠','Approval of a shrine','准浙江巡抚为魏忠贤建生祠。','Approved a shrine to Wei.'],
       [1627,'乾清宫','熹宗去世','Death','天启七年八月。','Eighth lunar month.']],
      [1620,'史','乾清宫里谁来照看新君','Access to the heir','新君尚未正式登基，谁能传话、召见阁臣、安排起居，取决于谁在身边。杨涟等人坚持先解决李选侍迁宫的问题。读这场争论，宫殿的门槛也成了政治权力的一道界线。','Whoever controlled access to the young heir could influence messages and audiences.',244]);
    life('yanglian','杨涟','Yang Lian',1572,1625,'字文孺 · 应山人','Remonstrating official',['杨文孺'],244,305,print('楊漣.jpg',98,91,193,390,505),
      '杨涟在常熟任知县时以清廉闻名。光宗去世后，他参与迎护皇长子，力主李选侍移宫。天启四年，他上疏列举魏忠贤二十四项罪状。翌年被捕入京，在诏狱中受酷刑而死。','Yang defended the succession and impeached Wei. He died under interrogation the following year.',
      '弹劾和下狱是同一次事件吗？','奏疏在天启四年六月提出。次年的逮捕另借汪文言案牵连，须分开阅读。','A separate case was used against him the following year.',
      [exam(1607),[1620,'乾清宫','力争移宫','Palace intervention','参与迎护皇长子。','Helped escort the heir.'],
       [1624,'北京','上疏劾魏','Impeachment','天启四年六月。','Sixth lunar month.'],
       [1625,'北京宫城','死于诏狱','Death in custody','以京城概示，不定位牢房。','Capital marker only.',true]],
      [1624,'政','二十四条如何送到皇帝手里','A memorial in transit','一纸奏疏要经过内廷才能送到皇帝面前。杨涟弹劾的却正是能够影响这条通道的人。读完列举的事项，再看本传怎样描述奏疏呈进、皇帝答复和言官接连上言，文书传递本身也成了争议的一部分。','The official under accusation could influence how the memorial reached the emperor.']);
    life('weizhongxian','魏忠贤','Wei Zhongxian',1568,1627,'肃宁人 · 司礼监秉笔太监','Palace eunuch',['李进忠'],305,22,art(0,1),
      '魏忠贤入宫后与熹宗乳母客氏结为助力，掌东厂，借助内廷职务与外朝官员往来。杨涟等人上疏弹劾后，东林人士接连遭追捕。信王即位，魏忠贤失势，被命前往凤阳，途中自缢。','Wei combined palace access with the Eastern Depot. He lost power after Tianqi’s death.',
      '建生祠能说明地方百姓都拥护他吗？','最早的一批奏请由地方官发起。官员的奏章与百姓的态度需要分别考察。','Official petitions do not establish popular opinion.',
      [home(1568,'肃宁县'),[1624,'北京','遭杨涟弹劾','Impeached','皇帝仍留用。','Retained by the emperor.'],
       [1626,'北京宫城','浙江请建生祠','Shrine petition','朝廷批准奏请。','Approval at court.',true],
       [1627,'阜城途中','失势身亡','Death en route','奉命往凤阳途中自缢。','Died before reaching Fengyang.']],
      [1626,'史','谁在为活人建祠','Shrines for a living official','浙江巡抚潘汝桢上请建生祠，得到朝廷允准。地方官于是看见了一种可以公开表达政治立场的办法。次年甚至有人提议在太学附近建祠。这样的建筑，从选址到奏请都值得追问。','Approval encouraged further petitions, even one for a shrine near the Imperial Academy.',22]);

    path('两座孤城 · 松山与锦州','Songshan and Jinzhou','守城者等援军，援军也被围。把两座城的日历翻到同一年，再看两位降将各自的选择。','Read the siege through the garrison and the relief army.');
    life('zudashou','祖大寿','Zu Dashou',1622,1656,'字复宇 · 辽东将领','Liaodong general',['祖复宇'],qvol(234),250,art(2,0),
      '祖大寿早年在辽东从军，参与宁远城防，后来长期驻守锦州。大凌河被围时，他粮尽出降，又得以返回锦州，继续为明朝守城。十余年后松山失守，援军已败，祖大寿再次出降，此后留在清廷。','Zu returned to Ming service after surrendering at Dalinghe. His surrender at Jinzhou came more than a decade later.',
      '为什么地图上有两次出降？','1631年发生在大凌河，1642年发生在锦州。两次出降中间还有长期守锦州的经历。','The first surrender did not end his Ming command.',
      [[1626,'宁远卫城','守宁远','Defended Ningyuan','协助袁崇焕等守城。','Served with Yuan.'],
       [1631,'大凌河城','粮尽出降','Surrender','后金围困大凌河。','Besieged by the Later Jin.'],
       [1631,'锦州城','复归锦州','Return','回到明军据守的锦州。','Rejoined the Ming garrison.'],
       [1642,'锦州城','举城降清','Final surrender','崇德七年三月。','Third lunar month.']],
      [1631,'史','回到锦州以后','Back in Jinzhou','后金希望借祖大寿返回锦州的机会一并取城，计划没有成功。再读此后十年的军报，祖大寿仍以明将身份守在锦州。若只给人物标上一次归属，读者便很难理解他为何还会在这座城里等候明朝援军。','A plan to take Jinzhou through Zu failed. He remained there awaiting Ming relief.'],
      [1642,'史','城外的援军已经不在了','No relief in sight','锦州被围时，洪承畴的援军驻在南面的松山。后来松山也被围。清方本纪将两次失守分别记在二月和三月。地图上这段很短的距离，到此成了无法打通的最后一段路。','Songshan fell in the second lunar month. Jinzhou surrendered in the third.',qing(3)]);
    life('hongchengchou','洪承畴','Hong Chengchou',1593,1665,'字亨九 · 福建南安人','Commander and minister',['洪亨九'],qvol(237),qing(3),print('洪承畴.jpg',192,75,159,550,942),
      '洪承畴进士出身，长期在陕西等地与起义军作战，后调任蓟辽总督。他集结各镇兵马救锦州，失利后困守松山，被俘降清。清军入关后，他参与中枢政务，后来又奉命经略南方。','A Ming commissioner captured at Songshan, Hong later served the Qing court and directed campaigns in the south.',
      '被俘、归降、重新任官是同一天吗？','松山陷落时先被俘，清方另记召见劝降。顺治元年六月的任命又是两年后的事。','Capture, submission and appointment were separate events.',
      [home(1593,'福建南安'),exam(1616),
       [1641,'松山堡','援锦受困','Relief stalled','援军受阻，退守松山。','The relief force was trapped.'],
       [1642,'松山堡','城破被俘','Captured','守军内部有人接应清军。','The garrison was betrayed.'],
       [1642,'盛京城','降清','Submission','被俘后转至盛京。','Taken to the Qing capital.'],
       [1644,'北京','佐理机务','Court appointment','顺治元年六月。','Sixth lunar month.']],
      [1641,'史','援军为何也成了守军','The besieged rescuers','洪承畴要解决的是锦州的粮道。各镇军队集中在松山附近，自己也要靠南面的粮运。一旦营伍分散、退路被截，留下的人只能依托城堡等待新的援兵。此时若从宁远向北读地图，挡在救兵面前的已经有两层包围。','The army sent to relieve Jinzhou depended on supplies from the south. It became a second besieged garrison.'],
      [1644,'政','旧官衔，新朝廷','An office across dynasties','顺治元年六月，清廷命洪承畴仍以兵部尚书身份协助内院处理政务。官名听来熟悉，发令和受命的关系却已改变。把这条任命接在松山被俘之后，才能看清他的军事经历如何转成新朝所用的地方经验。','The Qing retained Hong’s ministerial title when assigning him to assist the Inner Academies.',qing(4)]);
    life('wusangui','吴三桂','Wu Sangui',1612,1678,'字长伯 · 辽东将领','Frontier general',['吴长伯','平西王'],qvol(474),qing(4),print('Wu_Sangui.jpg',82,0,116,283,375),
      '吴三桂早年在辽东从军，参加松锦之战，后守宁远。北京失陷之际，他的部队转至山海关。李自成东征，吴三桂遣使向多尔衮求援，清军入关后与吴军合击大顺军。后来他镇守云南，又举兵反清。','Wu moved from Ningyuan to Shanhai Pass, served the Qing and later rebelled against it.',
      '一段爱情传说足以解释开关吗？','可以落实到时序的是调兵、北京陷落、双方书信和关前交战。个人情感的具体分量难由这些记载判断。','Military orders, letters and battle are documented. Private motives remain uncertain.',
      [[1641,'松山堡','参加援锦','Relief expedition','随洪承畴赴援。','Served in Hong’s army.'],
       [1644,'宁远卫城','撤离宁远','Leaving Ningyuan','奉调撤兵入关。','Recalled towards the capital.'],
       [1644,'山海关城','遣使求援','Appeal for help','四月清军抵关。','Qing troops arrived in month four.']],
      [1644,'史','从请求援兵到开关','From appeal to entry','把四月的记事逐条排开，多尔衮先从盛京出师，行军途中接到吴三桂的求援书，随后再接催促。山海关前的会合有一个过程。后来的戏曲和诗歌常把它浓缩成一个瞬间，史书留下的却是几次往返。','Dorgon had already set out when the appeals arrived. Several exchanges preceded the joint battle.']);

    path('潼关以东 · 北京与成都','Tong Pass, Beijing and Chengdu','从孙传庭最后的出关，追到北京城破。长江上游，张献忠的军队又走出另一条路线。','Follow the collapse of the western defence and a separate campaign up the Yangtze.');
    life('sunchuanting','孙传庭','Sun Chuanting',1593,1643,'字百雅 · 代州人','Ming field commander',['孙百雅'],262,309,print('孙传庭.jpg',173,31,198,544,812),
      '孙传庭在陕西招练士卒，曾于黑水峪擒获高迎祥。此后因与朝廷意见不合而下狱，重新起用时又要组织新军。崇祯十六年，他率军出潼关，在河南失利，退至关口附近战死。','Sun captured Gao Yingxiang, endured imprisonment and died in the collapse of the Tong Pass defence.',
      '地图为何不标确切殉难点？','记载涉及潼关及其西侧战事，战后遗体未能确指。图中只取故关一带。','The pass represents a battle area, not a known place of death.',
      [exam(1619),[1636,'黑水峪','擒高迎祥','Capture of Gao','今陕西周至一带。','Zhouzhi area.'],
       [1643,'汝州城','豫西战局','Western Henan','以汝州一带标粮道受威胁的地区。','Threatened supply area.',true],
       [1643,'潼关故城','退兵战死','Death in battle','关城与附近战场。','Pass and surrounding area.']],
      [1636,'史','高迎祥被俘以后','After Gao was captured','孙传庭在黑水峪擒获高迎祥。传记接下来写到李自成被推为闯王。对朝廷，这是一次可以奏报的大捷；从对方阵营看，旧首领被俘以后，部众又聚集到另一位首领身边。','Gao’s capture was a victory for Sun, but his followers chose Li Zicheng to lead them.'],
      [1643,'史','军粮落在了队伍后面','A column without supplies','出潼关后，明军一度推进。连雨、缺粮和粮道受到威胁，使将领不得不分兵回迎辎重。当队伍掉头时，前后军对撤退的理解并不一致。潼关一失，从河南通向关中的局势便倒转过来。','Rain and shortages forced a change of direction. The retreat exposed the approaches to Guanzhong.',309]);
    life('zhangxianzhong','张献忠','Zhang Xianzhong',1606,1647,'号八大王 · 大西政权','Leader of the Great West',['八大王','西王'],309,'明史紀事本末/卷77',print('張獻忠.jpg',1250,1550,730,3067,4104),
      '张献忠起兵于明末，部众转战陕西、河南、湖广和四川。攻取武昌后，他又向长江上游进军，在成都建立大西政权。地方文献和正史都留下战争与杀戮的记载。顺治三年岁末，公历已入1647年，他在川北与清军交战时身亡。','Zhang founded the Great West in Chengdu after campaigns across central China. He died fighting Qing forces in northern Sichuan.',
      '为什么不在地图上填写屠杀总数？','战争、杀戮、疫病和逃亡都影响人口记录。不同材料的统计对象和时段不一，不能把夸大的斩杀数当作可信普查。','Accounts of mass violence do not supply reliable population totals.',
      [[1643,'武昌城','攻入武昌','Wuchang captured','崇祯十六年。','Chongzhen 16.'],
       [1644,'重庆府城','进入重庆','Chongqing taken','沿长江入川。','Campaign up the Yangtze.'],
       [1644,'成都府城','建立大西','Great West','攻入成都后在此建政。','Capital of the new regime.'],
       [1647,'西充一带','川北战死','Death in Sichuan','顺治三年岁末，今四川西充一带。','Late in Shunzhi 3, early 1647.']],
      [1644,'史','从武昌看长江上游','Looking upriver','北京换主时，四川的战事仍有自己的节奏。张献忠自夔州、万县一线进入，经过重庆，再向成都推进。在成都，他以原蜀王府为宫，设置官署。顺着江路来看，战局的转折与北京相隔数月。','The campaign through Chongqing to Chengdu had a chronology distinct from the fall of Beijing.',309,'成都府城'],
      [1647,'史','两个年份，同一次战事','One event, two calendars','有些记载把张献忠之死列在顺治三年，有些年表却写1647年。顺治三年大部分在公历1646年，最后一个月已经跨年。沿用原纪年并注明换算后的公历年，就能避免把西充战事重复算作两次。','Shunzhi 3 extended into the opening weeks of 1647. This accounts for the different year labels.','https://www.rmzxw.com.cn/c/2019-07-25/2395308.shtml']);
    life('chongzhen','崇祯帝','Chongzhen Emperor',1611,1644,'朱由检 · 明思宗','Zhu Youjian',['明思宗','朱由检','信王','明毅宗'],24,23,court('104.jpg',64,143,145,330,755),
      '朱由检原封信王，继兄长熹宗即位。早年处置魏忠贤，起用袁崇焕。此后辽东战事、各地起义与灾荒同时加重财政压力。崇祯十七年李自成军逼近北京，京城失守，他在煤山自缢。南方随后仍有明朝宗室相继建政。','Chongzhen inherited several crises. He died on Coal Hill as Beijing fell. Ming claimants continued in the south.',
      '北京城破就是各地同时易代吗？','三月北京陷落，五月南京福王即位。许多地方此后仍经历多轮政权变动。','The court in Nanjing and regional struggles continued.',
      [[1627,'北京宫城','信王即位','Accession','天启七年即位，次年改元。','Era name changed the following year.'],
       [1630,'北京','处死袁崇焕','Execution of Yuan','崇祯三年。','Chongzhen 3.'],
       [1644,'煤山','京城陷落','Fall of the capital','三月十九，今北京景山。','Nineteenth day of month three.']],
      [1644,'史','三月十九，城内和城外','Inside and outside Beijing','把视线从煤山移到西北面。太原、大同、宣府和居庸关相继失守，北京接到的军报越来越近。等到三月十九日，皇帝已无法从宫中指挥各地的守军。而远在长江下游的官员还要等消息传到，才知道该向谁请令。','The court collapsed before officials far away could learn what had happened.']);

    path('甲申两京 · 谁在何处即位','The two capitals','南京拥立福王时，清朝皇帝尚在盛京。跟随两个朝廷的诏令、车驾与书信，看南京、扬州、北京如何相互牵动。','Track two courts through journeys, edicts and letters.');
    life('dorgon','多尔衮','Dorgon',1612,1650,'睿亲王 · 摄政王','Prince Regent',['睿亲王'],qvol(218),qing(4),print('Dorgon,_the_Prince_Rui_(17th_century).jpg',234,146,229,700,958),
      '多尔衮是努尔哈赤第十四子，曾随皇太极出征。皇太极去世后，福临即位，多尔衮与济尔哈朗辅政。顺治元年多尔衮率军入关，先于福临进入北京，随后主持接收官署、安排迁都等事务。','A son of Nurhaci, Dorgon shared the regency and entered Beijing before the young emperor.',
      '五月到北京的是谁？','五月初二入北京的是多尔衮所部。福临八月才从盛京动身，九月到北京。','Dorgon entered Beijing in month five. Fulin arrived in month nine.',
      [[1631,'大凌河城','参与围城','Siege','随皇太极出征。','Campaign with Hong Taiji.'],
       [1643,'盛京城','受命辅政','Co-regency','与济尔哈朗辅政。','Shared the regency with Jirgalang.'],
       [1644,'山海关城','四月入关','Entry at the pass','与吴三桂部合击大顺军。','Fought alongside Wu.'],
       [1644,'武英殿','五月入京','Entered Beijing','入居武英殿。','Took up quarters in Wuying Hall.']],
      [1644,'政','城门打开，官署怎么办','Taking over a capital','五月初二，多尔衮进北京，住进武英殿。接下来要派谁守城，如何让原有官员继续办事，怎样向各地传达新的命令？在皇帝尚未抵达的几个月里，接收城市的日常工作已陆续展开。','Guarding gates and staffing offices began months before the young emperor arrived.',qing(4),'武英殿']);
    life('shunzhi','顺治帝','Shunzhi Emperor',1638,1661,'福临 · 清世祖','Fulin',['爱新觉罗·福临','福临','清世祖'],qvol(4),qing(218),court('65.jpg',43,23,36,120,197),
      '福临是皇太极之子，幼年在盛京即位，由济尔哈朗、多尔衮辅政。顺治元年秋天，他离开盛京，经山海关进入北京，在南郊祭天，再次举行即位典礼。多尔衮去世后，福临亲政，后来由玄烨继位。','Fulin succeeded in Mukden before a second accession ceremony at Beijing. He later ruled personally.',
      '第一次即位在北京吗？','崇德八年已在盛京继位。次年北京的仪式是在迁都之后举行的。','The first accession was in Mukden in 1643.',
      [[1643,'盛京城','八月继位','Accession in Mukden','次年改元顺治。','The era began the next year.'],
       [1644,'盛京城','八月出发','Departure','离开盛京。','Left the old capital.'],
       [1644,'山海关城','九月过关','Crossing the pass','此时距关前交战已数月。','Months after the battle.'],
       [1644,'通州城','迎驾','Reception','多尔衮等到行殿迎接。','Met by the regent.'],
       [1644,'正阳门','进入北京','City gate','从正阳门入宫。','Entered via Zhengyang Gate.'],
       [1644,'北京南郊','十月告祭','Southern altar','十月初一举行典礼。','Ceremony on the first day.']],
      [1643,'史','先有盛京的皇位','The earlier accession','皇太极去世时没有预先确定继承人。诸王议定奉福临继位，由两位亲王辅政。读到次年山海关前的军令时，要记得那道命令发自一座已经有了新君的都城。','The princes agreed on a child ruler and two regents before the next year’s campaign.'],
      [1644,'政','从正阳门入宫之后','After the city gate','九月，清帝的车驾经通州、正阳门入京。十月初一，福临赴南郊告祭天地，同日颁行时宪历。都城、礼仪、历书在这里相接，新朝的时间很快就会出现在各地的公文上。','A reception and entry in month nine preceded a ceremony and calendar promulgation in month ten.',qing(4),'北京南郊']);
    life('hongguang','弘光帝','Hongguang Emperor',1607,1646,'朱由崧 · 福王','Zhu Yousong',['朱由崧','明安宗'],120,274,court('105.jpg',119,61,112,330,448),
      '朱由崧是万历帝之孙。洛阳失陷后，他逃离河南的王府，后来袭封福王。北京失陷，南京官员和江北将领商议拥立，朱由崧先监国、后称帝。次年清军渡江，他逃往太平府方向，被俘后押往北方。','The Prince of Fu became regent and then emperor at Nanjing. He was captured after the Qing crossed the Yangtze.',
      '为什么甲申年五月还不是弘光元年？','五月即位，诏定次年改元。史料里的弘光元年对应1645年。','The new era began in 1645.',
      [[1641,'洛阳福王府','洛阳失陷','Flight from Luoyang','父亲遇害，朱由崧逃出。','His father died in the city.'],
       [1644,'南京宫城','监国与即位','Accession in Nanjing','四月入南京，五月即位。','Entered in month four and acceded in month five.'],
       [1645,'太平府城','离开南京','Flight','图示今安徽当涂一带。','Present Dangtu area.']],
      [1644,'政','南京如何选出一位皇帝','Choosing a ruler in Nanjing','北方消息传来以后，南京既要追问太子下落，也要决定眼下由谁主持军政。福王是神宗之孙，又有江北诸将支持。随着他进入南京，围绕宗室人选的书信往来很快转为监国与即位的礼仪安排。','Royal descent and the backing of several commanders helped determine the succession.']);
    life('shikefa','史可法','Shi Kefa',1602,1645,'字宪之 · 祥符人','Minister and commander',['史忠正'],274,'復多爾袞書',print('史可法像.jpg',443,155,548,1508,2694),
      '史可法曾督漕运，任南京兵部尚书。甲申年他渡江至浦口，得知北京失陷。福王即位后，他出督江北，调解各镇驻地争端，并与多尔衮通信。弘光元年清军围攻扬州，史可法在城破时殉难。','Shi managed grain transport and military affairs before directing the northern bank defences. He died at Yangzhou.',
      '梅花岭墓能定位他的遗体吗？','城破后遗体未能确定。梅花岭有衣冠冢，地图将殉难地点标在扬州城范围。','The memorial is a cenotaph. The city is marked rather than a precise grave.',
      [[1644,'浦口江岸','闻京师失守','News at Pukou','北上勤王途中闻变。','News reached the relief expedition.'],
       [1644,'南京城','议立新君','Succession debate','参与南都议政。','Joined the deliberations.'],
       [1644,'扬州城','督师江北','Northern bank command','处置各镇争驻之事。','Negotiated garrison assignments.'],
       [1645,'扬州城','扬州失守','Fall of Yangzhou','弘光元年四月。','Fourth lunar month.']],
      [1644,'史','一封信要走多久','A letter across the front','多尔衮遣书的时间与史可法作答的时间，常被压在同一个月份里。《小腆纪年》特意把七月遣使与九月十五日答书分开。南北道路阻隔，送出、收到和答复各有自己的日期。','A chronological note distinguishes the seventh-month mission from the reply dated the fifteenth day of month nine.','小腆紀年/卷07','扬州城'],
      [1645,'史','城墙以内的人','Inside Yangzhou','前一年史可法就在为哪支军队可以驻进扬州而奔走。次年清军逼近时，城外援军无法及时解围。史可法的传记写到守臣的结局，城中居民经历的屠杀与流离也应留在这座城市的历史里。','The history of the siege includes the deaths and displacement of civilians as well as the fate of the commander.']);

    path('云间余响 · 两代人的故乡','Voices of Songjiang','以松江师生的两篇作品收卷。陈子龙的春雨与夏完淳临别的山河，各有自己的声调。','Read a lyric and a farewell poem by two generations of Songjiang writers.');
    const lyric='點絳脣·春日風雨有感';
    const songjiang='https://www.songjiang.gov.cn/sjsz/sjnj/sjnj2019/files/basic-html/page346.html';
    life('chenzilong','陈子龙','Chen Zilong',1608,1647,'字卧子 · 华亭人','Poet of Songjiang',['陈卧子'],277,lyric,print('陳子龍.jpg',435,165,175,800,743),
      '陈子龙是松江华亭人，工诗词和骈文，曾任绍兴推官。福王即位后，他在南京上疏议论防守，批评朝廷在危急时刻因循自安。南京失守后，他在江南继续组织抵抗，后来被捕，乘隙投水而死。','A Songjiang poet and official, Chen urged the Nanjing court to prepare its defences. He died after capture.',
      '词里的故国可以直接换成某场战役吗？','这首词没有写出具体战役或日期。此处按故乡与作者经历合读，时间仅作篇目编排。','The lyric names neither a battle nor a date.',
      [exam(1637),[1644,'南京城','上疏议防','Defence proposals','在南京朝廷进言。','Advised the court.'],
       [1645,'松江华亭','云间词人','Songjiang lyric','故乡关联。','Hometown association.',['作年未详 · 故乡合读','Undated lyric, hometown association']],
       [1647,'松江华亭','兵败身死','Final resistance','标松江活动区，未标确切投水处。','Regional marker only.',true]],
      [1644,'政','新朝廷的太平气象','Too soon to celebrate','在南京新君即位以后，陈子龙把庆贺的声响与眼下的处境放在一起。他担心朝廷沉浸在安定的表象里，因而要求及早筹防。把这篇传记与江北驻军的争议合读，更能理解他为什么着急。','Chen contrasted court celebrations with the unresolved dangers north of the river.'],
      [1645,'诗','点绛唇·春日风雨有感','Spring wind and rain','全词从满眼春色起笔，先让风吹走花，再让烟雾遮住它。下片写梦中寻路，醒目的三个字把无人护花的无奈推到无人护春。最后杜鹃的声音、红色的雨和泪水落到一起。','Wind, mist and a cuckoo’s cry turn the loss of flowers into a question about who will protect spring.',lyric]);
    life('xiawanchun','夏完淳','Xia Wanchun',1631,1647,'字存古 · 松江人','Songjiang poet',['夏存古'],['《松江年鉴》',songjiang],'別雲間',art(2,1),
      '夏完淳是夏允彝之子，少时从陈子龙问学。清军进入江南，他随父参加抵抗。父亲殉难后，夏完淳继续奔走联络，事泄被捕，押往南京，最终遇害。他的诗把少年人的家庭之痛与易代时的故国之思写在了一起。','A pupil of Chen Zilong, Xia continued the resistance after his father died. He was executed in Nanjing.',
      '云间在哪里？','云间是松江的旧称。诗题能说明告别的故乡，无法精确复原押送途中的每一站。','Yunjian is an old name for Songjiang. The transport route is not reconstructed.',
      [home(1631,'松江华亭'),[1645,'松江华亭','随父起事','Joined his father','图示松江一带。','Songjiang region.'],
       [1647,'松江华亭','辞别云间','Farewell','诗题所指为故乡。','The place in the title.',true],
       [1647,'南京城','押赴南京','Taken to Nanjing','被押至南京后遇害。','Executed in Nanjing.']],
      [1647,'诗','别云间','Farewell to Songjiang','开头的三年把奔走的日子收紧到今日，下一联却忽然把眼前的地方放大到整个天地。明知生命将尽，真正难以割舍的仍是故乡。末联再把目光向上移，越过眼前的囚途，想象身后仍能看到的旗帜。','Three years narrow into today. The view then expands to heaven and earth before returning to the pain of leaving home.','別雲間','松江华亭']);
  }

  // XVIII. Southern Ming courts, maritime resistance, and scholars/painters across the transition.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,nanming:true,
    title:['南明孤帆·海上风云与山河故人','Southern Ming · seas, courts and survivors']});
  {
    const aiCrops=[[72,130,310,1344,756],[500,120,340,1344,756],[960,145,310,1344,756]];
    const art=idx=>({sheet:18,crop:aiCrops[idx]});
    const native=['籍贯 · 非行程','Native place only'];
    const uncertainDates={
      sunkewang:['生年未详，1660年卒','Birth unknown, died 1660']
    };
    const qing=n=>wiki('清史稿/卷'+n);
    const history=n=>wiki('明史/卷'+n);
    const xt=n=>wiki('小腆紀年/卷'+String(n).padStart(2,'0'));
    const source=x=>typeof x==='number'?history(x):x;
    const life=(id,zh,en,dyn,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,...chapters)=>{
      const make=([year,kind,title,titleEn,body,bodyEn,ref,site])=>{
        const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
        return [year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,source(ref),site];
      };
      const [title,link]=typeof vol==='number'?['《明史》卷'+vol,history(vol)]:vol;
      person(id,zh,en,dyn,[start,end],style,english,aliases,link,title,source(extra),
        biog,summary,q,answer,answerEn,portrait,events,make(chapters[0]),uncertainDates[id]);
      for(const c of chapters.slice(1))addChapter(id,make(c));
    };
    const qvol=n=>['《清史稿》卷'+n,qing(n)];
    const xvol=n=>['《小腆纪年》卷'+n,xt(n)];
    const exam=(y)=>[y,'北京','登进士第','Examination','中进士，进入仕途。','Passed the palace examination.'];
    Object.assign(places,{
      福州城:['Fuzhou',119.30,26.08],延平府城:['Yanping (Nanping)',118.18,26.64],汀州城:['Tingzhou (Changting)',116.36,25.84],
      泉州南安:['Nan’an, Quanzhou',118.38,24.96],绍兴城:['Shaoxing',120.58,30.00],芜湖城:['Wuhu',118.38,31.33],
      杭州城:['Hangzhou',120.16,30.27],肇庆城:['Zhaoqing',112.46,23.05],桂林城:['Guilin',110.29,25.27],
      安龙城:['Anlong',105.44,25.10],昆明城:['Kunming',102.71,25.04],缅甸阿瓦:['Ava (Burma)',96.00,21.85],
      长沙城:['Changsha',112.94,28.23],衡阳城:['Hengyang',112.57,26.89],勐腊:['Mengla',101.56,21.48],
      常熟城:['Changshu',120.75,31.65],余姚城:['Yuyao',121.15,30.05],昆山城:['Kunshan',120.98,31.38],
      吴中旧居:['Wu region',120.98,31.38],济南城:['Jinan',117.00,36.67],曲沃城:['Quwo',111.47,35.64],
      湘西草堂:['Hengyang (Chuanshan)',112.30,26.95],南昌城:['Nanchang',115.86,28.68],奉新山寺:['Fengxin hills',115.39,28.70],
      宣城城:['Xuancheng',118.76,30.95]
    });

    path('闽浙孤帆 · 隆武与海疆','Fujian and Zhejiang · Longwu and the sea','南京失守后，福州隆武朝廷与绍兴鲁监国在闽浙同时立起。沿着隆武帝、郑芝龙与张煌言的行迹，看清陆上关隘与海上舟师之间的拉锯。','After Nanjing fell, parallel Ming courts rose in Fuzhou and Shaoxing. Follow the tension between mountain passes and maritime fleets.');
    life('longwu','隆武帝','Longwu Emperor','ming',1602,1646,'朱聿键 · 明绍宗','Zhu Yujian',['朱聿键','唐王','明绍宗'],xvol(11),history(118),court('107.jpg',30,15,280,330,434),
      '朱聿键原封唐王，崇祯间曾因擅自勤王遭废锢凤阳。南京弘光朝覆灭后，郑芝龙、黄道周等迎他在福州即位，改元隆武。他立意亲征北伐，却处处受制于郑氏兵饷与浙东鲁监国分歧。1646年清军越仙霞关入闽，隆武帝退走汀州被俘遇害。',
      'Formerly Prince of Tang, Zhu Yujian took the throne in Fuzhou in 1645 as the Longwu emperor. Constrained by Zheng Zhilong’s hold on funds and rivalry with the Shaoxing regency, he was captured at Tingzhou in 1646.',
      '隆武朝廷与浙东鲁监国是上下级关系吗？','1645年闰六月，朱聿键在福州称帝与鲁王朱以海在绍兴监国几乎同时发生，两地互不统属，甚至为诏书名分产生摩擦。','Fuzhou and Shaoxing operated as rival courts in 1645–1646 rather than a single chain of command.',
      [[1645,'福州城','福州即位','Accession in Fuzhou','闰六月称帝，升福州为天兴府。','Enthroned in Fuzhou in intercalary month 6.'],
       [1646,'延平府城','驻跸延平','Forward court at Yanping','亲征受阻，驻今福建南平筹措出关。','Halted at Yanping while preparing to cross the passes.'],
       [1646,'汀州城','汀州遇害','Captured at Tingzhou','八月清军入闽，退至长汀被执身亡。','Captured and died at Tingzhou in month 8.']],
      [1645,'政','福州建元与仙霞关的困局','A court behind mountain passes','隆武帝即位后接连下诏整肃吏治、筹划出师，然而福建的税源与水师掌握在郑芝龙手中。黄道周等臣子仓促募兵出关遇害，皇帝本人的诏令很难越过仙霞关变成前线兵粮。','Imperial edicts could not override local control of Fujian’s revenue and passes.'],
      [1646,'史','延平到汀州：为什么走不出福建','From Yanping to Tingzhou','1646年夏郑芝龙撤回仙霞关守兵后，清军迅速南下。隆武帝自延平匆忙西行，试图经赣南赴湖广，却在汀州被追兵截获。地图上短短一段闽西山路，终结了东南陆上行朝的最后一次北伐设想。','Once the passes were abandoned, the hasty flight west from Yanping ended at Tingzhou.',xt(12)]);
    life('zhengzhilong','郑芝龙','Zheng Zhilong','ming',1604,1661,'字飞黄 · 福建南安人','Maritime magnate',['郑一官','南安伯'],qvol(224),xt(12),print('Portrait_of_Zheng_Zhilong.jpg',120,70,115,300,548),
      '郑芝龙出身泉州南安，早年往来澳门、日本平户与台湾海峡，凭借武装商船纵横东南沿海。崇祯初接受明廷招抚，历任总兵，掌握闽海通商与水师。隆武朝立后他把持军政，1646年权衡利害赴福州降清，后被软禁北京，因招抚其子郑成功不成于1661年遇害。',
      'A maritime magnate from Nan’an whose armed merchant fleet dominated the Fujian coast, Zheng backed the Longwu court before submitting to the Qing in 1646. Executed in Beijing in 1661 after failing to persuade his son Zheng Chenggong to surrender.',
      '郑芝龙降清时，郑成功随行了吗？','没有。郑芝龙赴福州降清之际，郑成功痛哭劝阻不成，与父决裂，率旧部在闽南与金厦继续抗清。','Zheng Chenggong opposed his father’s submission and broke away to continue maritime resistance.',
      [[1628,'泉州南安','受抚明廷','Commissioned by Ming','崇祯元年受招抚，控制闽海航道。','Accepted a Ming naval commission while controlling coastal trade.'],
       [1645,'福州城','拥立隆武','Backing Longwu','立唐王于福州，掌握兵饷大权。','Backed the Fuzhou court and held financial control.'],
       [1646,'福州城','赴福州降清','Submission to Qing','撤仙霞关守兵，十一月降于贝勒博洛。','Submitted to Qing forces in Fuzhou in late 1646.'],
       [1661,'北京','柴市遇害','Execution in Beijing','顺治十八年十月，因招抚郑成功无果被杀。','Executed in Beijing in late 1661.']],
      [1646,'史','降清之前：海上商团的筹码','A merchant fleet’s wager','从泉州南安到福州，郑芝龙首先是一支跨海贸易武装的首领。他以为交出福建关隘能换取清廷封王与原有海上垄断权，却在进入福州清营后立刻失去人身自由，被挟持北上，也彻底撕裂了郑氏家族。','Hoping to preserve his coastal empire by trading away Fujian’s passes, Zheng lost both his freedom and his son’s allegiance.',xt(12),'福州城']);
    life('zhanghuangyan','张煌言','Zhang Huangyan','ming',1620,1664,'字玄著 · 号苍水','Zhejiang resistance leader and poet',['张苍水'],xvol(20),wiki('八月辭故里'),print('张煌言.jpg',58,28,178,294,368),
      '张煌言是浙江鄞县人，崇祯十五年举人。1645年清军下江南后，他与钱肃乐等在浙东起兵迎立鲁王监国，此后十九年间辗转舟山、闽浙海岛坚持抗清。1659年随郑成功入长江北伐，独率偏师收复皖南二十余州县。1664年在象山悬嶴被执，押赴杭州就义。',
      'A Zhejiang scholar-commander who rallied to the Prince of Lu in 1645 and waged nineteen years of coastal resistance. After spearheading the Anhui wing of the 1659 Yangtze expedition, he was captured in 1664 and executed in Hangzhou.',
      '《入武林》里的“于氏墓”“岳家祠”指哪两位前人？','指葬于杭州西湖畔的明代于谦墓与南宋岳飞祠。张煌言赴杭州就义途中借两位守土忠烈明志。','They refer to the West Lake tombs of Ming defender Yu Qian and Song general Yue Fei.',
      [[1645,'绍兴城','浙东起兵','Zhejiang uprising','迎鲁王监国于绍兴，奔走江海。','Joined the Prince of Lu’s resistance in eastern Zhejiang.'],
       [1659,'芜湖城','独进皖南','Anhui advance','随郑成功入江，自芜湖传檄徽宁太平诸郡。','Advanced from Wuhu across southern Anhui during the 1659 campaign.'],
       [1664,'杭州城','就义西湖','Execution in Hangzhou','康熙三年九月初七在杭州遇害，葬南屏山麓。','Executed in Hangzhou in autumn 1664.']],
      [1659,'史','长江北伐中的偏师：自舟山到芜湖','The Anhui wing of 1659','1659年郑成功主攻瓜洲、镇江与南京时，张煌言率偏师溯江西上芜湖，未遇大规模血战便传檄二十余城。南京败讯传来后退路尽断，他弃舟改走徽州、天台山路潜返浙东海岛，留下《北征录》逐日纪事。','While Zheng besieged Nanjing, Zhang rallied over twenty districts from Wuhu before escaping overland through the mountains back to the coast.',xt(19)],
      [1664,'诗','入武林','Entering Hangzhou','这首七律作于被执押往杭州途中。前两联直接把目光投向西湖边的岳飞祠与于谦墓，将明末海疆抗争接续到南宋与景泰的守土记忆；末联借伍子胥素车白马的钱塘怒涛作结，不作哀鸣而声气凛然。','Written on the way to execution in Hangzhou, the poem aligns his death with Yue Fei and Yu Qian beside West Lake before closing on the surging Qiantang tide.',wiki('八月辭故里')]);

    path('西南行朝 · 桂林、安龙与缅甸','The southwestern courts · Guilin, Anlong and Burma','永历朝廷辗转肇庆、桂林、安龙、昆明直至缅甸，历经绍武并立、瞿式耜留守与大西军联明。把不同政权驻地与人物路线分开读，才看得清西南十六年。','Trace the Yongli court across Guangdong, Guangxi, Guizhou, Yunnan and Burma through officials and allied commanders.');
    life('yongli','永历帝','Yongli Emperor','ming',1623,1662,'朱由榔 · 桂王','Zhu Youlang',['朱由榔','桂王','明昭宗'],120,xt(20),art(0),
      '朱由榔是万历帝之孙、桂端王朱常瀛之子。1646年隆武朝覆灭后，他在肇庆监国称帝，以次年为永历元年，是南明延续最久的政权。朝廷先后依托瞿式耜留守桂林、李定国联明抗清，辗转两广、贵州安龙与云南昆明，1659年避入缅甸，1662年被吴三桂押回昆明缢杀。',
      'Grandson of the Wanli emperor, Zhu Youlang reigned as the Yongli emperor from 1646 to 1662—the longest-lived Southern Ming court. Shifting from Zhaoqing and Guilin to Anlong, Kunming and Burma, he was surrendered and executed in Kunming in 1662.',
      '1646年冬两广有几个南明朝廷？','两个。十一月朱由榔在肇庆称帝，同月隆武帝弟朱聿鐭在广州称帝改元绍武，两朝内讧交战，至十二月清军突袭广州，绍武政权覆亡。','Two rival Ming courts existed simultaneously in Zhaoqing (Yongli) and Guangzhou (Shaowu) in late 1646.',
      [[1646,'肇庆城','肇庆即位','Accession at Zhaoqing','十月监国，十一月称帝，与广州绍武并立。','Enthroned at Zhaoqing while Shaowu reigned in Guangzhou.'],
       [1652,'安龙城','移驻安龙','Court at Anlong','应孙可望之请移居贵州安隆所，改安龙府。','Relocated to Anlong in Guizhou under Sun Kewang.'],
       [1656,'昆明城','李定国奉迎入滇','Escorted to Kunming','脱离孙可望挟持，入驻昆明。','Escorted into Kunming by Li Dingguo.'],
       [1659,'缅甸阿瓦','避入缅甸','Exile in Burma','清军入滇后西走，居阿瓦江畔咒水城。','Crossed into Burma near Ava in 1659.'],
       [1662,'昆明城','昆明遇害','Death in Kunming','康熙元年四月被吴三桂缢杀于昆明。','Executed by Wu Sangui in Kunming in 1662.']],
      [1646,'史','肇庆与广州：四十天的两朝并立','Two courts in forty days','1646年冬清军尚在闽赣，广东境内的肇庆永历与广州绍武却因正统之争在三水一带先期开战。结果清将李成栋轻骑突袭广州，绍武朝廷仅存四十日即灭，广东防线随之瓦解。','Before Qing troops even reached Guangdong’s core, the Zhaoqing and Guangzhou Ming courts fought each other, leaving Guangzhou exposed to a surprise raid.',xt(12)],
      [1662,'史','从阿瓦回到昆明：行朝的终点','Return from Ava to Kunming','1661年缅甸咒水之难杀戮随行文武，岁末吴三桂陈兵阿瓦江畔，缅王交出永历帝。次年四月永历父子遇害于昆明，大陆上的南明行朝终结，而台湾的明郑政权仍继续奉用永历年号直至1683年。','Surrendered by Burma in late 1661 and executed in Kunming in 1662, Yongli’s reign title nonetheless continued to be used in Taiwan until 1683.',xt(20),'昆明城']);
    life('qushisi','瞿式耜','Qu Shisi','ming',1590,1651,'字起田 · 常熟人','Defender of Guilin',['瞿稼轩'],280,xt(17),print('Qu_Shisi.jpg',60,180,380,500,760),
      '瞿式耜是江苏常熟人，万历进士，尝从钱谦益问学。1646年他与丁魁楚等在肇庆拥立永历帝，清军西逼后力主留守桂林，以文臣督军三度击退清军围城。1650年十一月孔有德破桂林，瞿式耜与张同敞端坐署中不屈被执，于顺治七年闰十一月十七日（公历1651年1月8日）就义。',
      'A Changshu official who helped enthrone the Yongli emperor in 1646 and held Guilin through three sieges. Captured when Guilin fell in late 1650, he was executed in January 1651.',
      '为何瞿式耜卒年常见1650与1651两种写法？','他就义于顺治七年闰十一月十七日；顺治七年大部分在1650年，但闰十一月已跨入公历1651年1月，本图按公历换算标1651年并注明旧历。','Intercalary month 11 of Shunzhi 7 fell in January 1651 on the Gregorian calendar.',
      [exam(1616),
       [1646,'肇庆城','拥立永历','Enthroning Yongli','任吏部右侍郎，主拥立桂王于肇庆。','Helped establish the Yongli court at Zhaoqing.'],
       [1647,'桂林城','留守桂林','Holding Guilin','永历帝西走全州，瞿式耜誓死留守桂林屡退清军。','Defended Guilin repeatedly while the court evacuated.'],
       [1651,'桂林城','从容就义','Execution in Guilin','顺治七年闰十一月十七日（公历1651年1月）遇害。','Executed in January 1651 after Guilin fell.']],
      [1647,'史','留守桂林：行朝背后的支点','Holding the gate at Guilin','永历初年行朝屡闻警即走，瞿式耜却坚持留守桂林。城池守住一日，湘桂与粤西的州县便仍有一处联络中心。读他与焦琏并肩守城的奏疏，能看见一位地方文臣在朝廷摇摆时的定力。','While the court fled repeatedly, Qu’s steadfast defence of Guilin gave southwestern loyalists a stable anchor.'],
      [1651,'史','顺治七年岁末与公历1651年','Crossing the calendar year','1650年十一月桂林陷落，瞿式耜被囚四十余日，与张同敞赋《浩气吟》唱和，闰十一月十七日就义。因顺治七年闰月跨入公历新年，整理南明人物年表时必须将破城（1650冬）与就义（1651初）分开换算。','Guilin fell in late 1650, while Qu’s execution after forty days in custody occurred in January 1651.',history(280),'桂林城']);
    life('sunkewang','孙可望','Sun Kewang','ming',1620,1660,'原大西军将领 · 秦王','Former Great West commander',['秦王'],xvol(18),qing(248),art(2),
      '孙可望是张献忠养子及大西军主要将领。张献忠战死川北后，他率余部南下入滇经营云南，并于1652年迎奉永历帝居贵州安龙，受封秦王，一度主导联明抗清大局。后因专擅挟制朝廷，与李定国爆发内讧，1657年败走长沙降清，献出云贵山川图册，1660年病卒北京。',
      'Leading remnant Great West forces into Yunnan after Zhang Xianzhong’s death, Sun allied with the Yongli court and hosted it at Anlong. After losing a power struggle with Li Dingguo, he defected to the Qing in 1657 with intelligence on Yunnan and Guizhou.',
      '孙可望降清对西南战局影响有多大？','他长期经营云贵，降清时详陈西南兵力与山川险要，使清廷次年得以分三路直入云南，加速了永历朝廷的覆亡。','His defection supplied the Qing with crucial intelligence for their 1658 three-pronged invasion of Yunnan.',
      [[1647,'昆明城','入据云南','Base in Yunnan','张献忠死后率大西军余部入滇平定土司。','Secured Yunnan with remnant Great West forces.'],
       [1652,'安龙城','迎永历居安龙','Hosting the court','奉永历帝移驻安龙，掌控行朝军政。','Controlled the court at Anlong as Prince of Qin.'],
       [1657,'长沙城','兵败降清','Defection at Changsha','交水内讧败于李定国，赴长沙向洪承畴投降。','Defected to Hong Chengchou at Changsha after losing to Li Dingguo.'],
       [1660,'北京','病卒京师','Death in Beijing','封义王，顺治十七年卒。','Died in Beijing in 1660.']],
      [1657,'史','安龙内讧之后：为何转身降清','From ally to defector','大西军余部与南明行朝本是危难中的政治同盟。孙可望在安龙谋求禅让与专权，与忠于永历的李定国兵戎相见；交水一败，他径赴长沙降清，西南抗清阵营遂由内而外彻底瓦解。','A bitter rift over control of the Yongli court ended with Sun’s surrender at Changsha, exposing Yunnan to Qing invasion.']);
    life('lidingguo','李定国','Li Dingguo','ming',1621,1662,'字宁宇 · 晋王','Southern Ming general',['李晋王','安西王'],xvol(18),xt(20),art(1),
      '李定国出身陕西延安，早年为张献忠部将，大西军转入云南后力主联明抗清。1652年他率军出贵州连克桂林、衡阳，先后毙清定南王孔有德与敬谨亲王尼堪，史称“两蹶名王”。1656年奉永历帝入昆明，清军入滇后仍转战滇缅边境谋求营救，1662年闻永历遇害，悲愤病卒勐腊。',
      'A former Great West commander who became the Yongli court’s fiercest champion. In 1652 he killed two Qing princes at Guilin and Hengyang; after escorting Yongli to Kunming in 1656, he died on the Burma border in 1662 upon hearing of the emperor’s death.',
      '“两蹶名王”发生在哪两座城？','1652年七月克桂林，清定南王孔有德自焚；十一月衡阳伏击战，清敬谨亲王尼堪阵亡。两场大捷相隔仅数月。','Kong Youde died when Guilin fell in month 7 of 1652, and Prince Nikan fell in an ambush near Hengyang in month 11.',
      [[1652,'桂林城','克桂林毙孔有德','Victory at Guilin','七月攻克桂林，孔有德自焚。','Captured Guilin in lunar month 7.'],
       [1652,'衡阳城','衡阳毙尼堪','Victory at Hengyang','十一月诱伏清军，敬谨亲王尼堪战死。','Killed Qing commander Nikan outside Hengyang.'],
       [1656,'昆明城','奉迎永历入滇','Escort to Kunming','自安龙迎永历帝入昆明，封晋王。','Escorted the Yongli emperor to Kunming.'],
       [1662,'勐腊','病卒滇边','Death at Mengla','六月闻永历遇害，呕血病逝于西双版纳勐腊一带。','Died at Mengla in 1662 after learning of Yongli’s death.']],
      [1652,'史','两蹶名王：桂林与衡阳的半年','Two victories in six months','1652年下半年，李定国以严明军纪与象阵奇兵，短短数月间在桂林、衡阳接连击毙两位清军主帅，令东南抗清士气大振。然而背后孙可望的猜忌与补给局限，使这场北伐最终未能向长江推进。','In half a year Li Dingguo stunned the Qing at Guilin and Hengyang, though factional distrust behind him checked any wider advance.',xt(18),'衡阳城'],
      [1662,'史','勐腊：没能走通的营救之路','The last camp at Mengla','清军占领昆明后，李定国在磨盘山设伏重创清军，随后数年徘徊于中缅边境多方联络营救永历帝，终因瘴疠与孤军粮绝无功。临终遗嘱部众“宁死荒徼，无降也”，成为南明抗清的悲壮绝响。','Stranded in malarial borderlands after Kunming fell, Li died still trying to rescue the emperor.',xt(20)]);

    path('山河故人 · 经世之学与三大儒','Scholars in transition · practical statecraft','当行朝接连覆灭，士人把痛楚写进政论、考据与史评。对照钱谦益的曲折晚节，看黄宗羲、顾炎武、王夫之如何在余姚、曲沃与石船山重塑清初思想。','As Ming courts fell, scholars turned defeat into political theory, philology and historical critique.');
    life('qianqianyi','钱谦益','Qian Qianyi','qing',1582,1664,'字受之 · 号牧斋','Poet, bibliophile and official',['钱牧斋','虞山先生'],qvol(484),wiki('列朝詩集小傳'),print('錢謙益.jpg',180,10,210,612,948),
      '钱谦益是江苏常熟人，万历探花，晚明文坛领袖，在南京弘光朝任礼部尚书。1645年清军抵南京时率先迎降，赴京任礼部侍郎，次年即托病南归常熟。此后二十年间他编纂《列朝诗集》存录明诗，并暗中与郑成功、张煌言等海上抗清力量通联，1664年卒于故里。',
      'A leading late-Ming poet and bibliophile from Changshu who submitted to the Qing in 1645 before returning home in 1646. He compiled a monumental anthology of Ming verse and quietly corresponded with coastal loyalists.',
      '钱谦益降清后为何又被卷入反清案件？','他归里后因“黄毓祺案”被捕入狱，获释后仍与柳如是暗通郑成功、张煌言，清乾隆朝将其著作列入禁毁并入《贰臣传》。','After returning south he was arrested in a loyalist plot and later secretly corresponded with Zheng Chenggong and Zhang Huangyan.',
      [exam(1610),
       [1645,'南京城','迎降清军','Submission at Nanjing','弘光元年五月率南京诸臣迎降多铎。','Submitted to Qing forces entering Nanjing in 1645.'],
       [1646,'常熟城','归居绛云楼','Return to Changshu','托病辞官南归，著书并暗通海上义旅。','Returned to Changshu, compiling Ming verse and aiding loyalists.'],
       [1664,'常熟城','病卒故里','Death in Changshu','康熙三年卒于常熟。','Died in Changshu in 1664.']],
      [1645,'史','迎降之后：官衔、故园与晚年转向','Submission and second thoughts','1645年南京迎降令钱谦益背负终生争议，但他的晚年并非单一标签所能概括：半年后即辞清官归常熟，与柳如是守望绛云楼，借编订《列朝诗集》保存明代文献，也在1659年郑成功入江时赋诗寄望。','His 1645 surrender stained his reputation, yet his rapid retirement to Changshu and preservation of Ming poetry reveal a far more conflicted afterlife.']);
    life('huangzongxi','黄宗羲','Huang Zongxi','qing',1610,1695,'字太冲 · 号梨洲','Political thinker and historian',['黄梨洲','南雷先生'],qvol(480),wiki('明夷待訪錄/原君'),print('Huang_Zong-Xi.jpg',300,65,265,865,1200),
      '黄宗羲是浙江余姚人，东林名臣黄尊素之子，崇祯初曾袖铁锥入京讼父冤。1645年清军南下，他在浙东招募“世忠营”辅佐鲁王监国，奔走江海数年。抗清无望后归隐余姚、鄞县讲学著述，1663年撰成《明夷待访录》，又编《明儒学案》，终生拒不应清廷博学鸿词科征召。',
      'Son of a martyred Donglin official, Huang Zongxi fought for the Prince of Lu in Zhejiang before retiring to teach and write. His 1663 Mingyi Daifanglu mounted a penetrating critique of unchecked autocracy.',
      '《明夷待访录》的书名有什么含义？','“明夷”出自《周易》，喻光明受挫、贤人隐晦；“待访”意为把反思君权、学校与田赋的制度方案留待后世明君采择。','From the Yijing hexagram for ‘darkening of the light’, meaning institutional proposals preserved for future rulers.',
      [[1628,'北京','入京讼父冤','Petition in Beijing','崇祯元年赴京诉魏党杀父之冤。','Petitioned in Beijing over his father’s murder under Wei Zhongxian.'],
       [1645,'绍兴城','浙东起兵','Zhejiang resistance','纠合义旅辅鲁王监国，后随奔海上。','Raised troops for the Prince of Lu in Zhejiang.'],
       [1663,'余姚城','著《明夷待访录》','Mingyi Daifanglu','康熙二年撰成，直指“为天下之大害者，君而已矣”。','Completed his critique of autocracy in 1663.'],
       [1695,'余姚城','卒于余姚','Death in Yuyao','康熙三十四年卒，年八十六。','Died in Yuyao aged eighty-five.']],
      [1663,'政','明夷待访录：把君主放回制度中检验','Testing monarchy by institutions','经历明亡的黄宗羲没有停留在道德指责，而在《原君》《原臣》《学校》诸篇中追问：为何一家之私可以凌驾天下之公？他主张以宰相分权、以学校公议制衡君主，把明末惨痛教训化成了清初最具锋芒的政论。','Rather than blaming individuals alone, Huang proposed institutional checks—strong ministers and public schools—to restrain imperial autocracy.',wiki('明夷待訪錄/原君')]);
    life('guyanwu','顾炎武','Gu Yanwu','qing',1613,1682,'字宁人 · 号亭林','Scholar of statecraft and philology',['顾亭林','顾绛'],qvol(481),wiki('日知錄/卷13'),print('Gu_yanwu.jpg',340,50,280,960,1344),
      '顾炎武原名绛，江苏昆山人。1645年参与昆山抗清，嗣母王氏绝食殉明并遗命勿事二姓。此后二十余年他以两马两骡载书北游齐鲁、燕赵、晋陕，实地勘查边塞地理与碑刻金石，著《日知录》《天下郡国利病书》《音学五书》，开清代朴学先河，1682年卒于山西曲沃。',
      'After joining the 1645 defence of Kunshan, Gu Yanwu spent over two decades travelling northern China with pack-animals loaded with books, pioneering empirical philology and historical geography in his Rizhilu.',
      '“天下兴亡，匹夫有责”是顾炎武原句吗？','原句见《日知录》卷十三《正始》：“保国者，其君其臣肉食者谋之；保天下者，匹夫之贱与有责焉耳矣。”后由梁启超凝练为八字名言。','His original passage in Rizhilu distinguishes defending a dynasty from defending civilization itself; Liang Qichao later coined the eight-character motto.',
      [[1645,'昆山城','昆山抗清','Defence of Kunshan','弘光元年夏参与家乡抗清。','Joined the defence of his native Kunshan in 1645.'],
       [1651,'吴中旧居','咏《精卫》明志','Jingwei poem','作年未详，随江南易代旧事合读。','Undated poem read with his Jiangnan transition years.',['作年未详 · 易代合读','Undated poem, transition context']],
       [1657,'济南城','北游齐鲁','Northern travels','渡江北上，载书考察山川关塞。','Began twenty years of northern geographical fieldwork.'],
       [1670,'曲沃城','初刻《日知录》与久居晋陕','Rizhilu & Shanxi years','1670年淮安初刻《日知录》八卷，晚年久居晋陕增订。','Published the first edition of Rizhilu in 1670 and revised it in Shanxi.'],
       [1682,'曲沃城','卒于曲沃','Death in Quwo','康熙二十一年正月初九卒于山西曲沃。','Died in Quwo, Shanxi, in early 1682.']],
      [1651,'诗','精卫','The Jingwei Bird','全诗借神话中精卫衔木填海自况。前四句借旁人发问“尔何空自苦”，中间陡转“大海无平期，我心无绝时”，末句把奔走筑巢的众鸟与孤身衔木者并置，写尽易代遗民明知不可为而守志不移的心境。','Borrowing the myth of the bird trying to fill the sea with twigs, Gu contrasts his unending resolve against the crowd of birds hurrying to build comfortable nests.',wiki('精衛_(顧炎武)')],
      [1670,'文','日知录：亡国与亡天下之辨','Dynasty versus civilization','《日知录》是顾炎武三十年读书与行旅的札记总汇。卷十三把改朝换代的“亡国”与礼义伦常崩塌的“亡天下”严加区分，指出维持文化底线并非朝堂肉食者独责，而是普通读书人亦须担当的本分。','In Rizhilu, Gu separates dynastic collapse from the collapse of moral culture—placing responsibility for the latter on every ordinary person.',wiki('日知錄/卷13')]);
    life('wangfuzhi','王夫之','Wang Fuzhi','qing',1619,1692,'字而农 · 号船山','Philosopher and historian',['王船山','姜斋'],qvol(480),wiki('讀通鑑論'),print('王夫之.jpg',155,30,185,500,779),
      '王夫之是湖南衡阳人，崇祯举人。1648年在衡山举兵抗清失败，1650年南赴肇庆任永历朝廷行人司行人，因目睹党争排挤愤而辞归。此后隐居衡阳石船山湘西草堂四十余年，穷困中手写著述百余种，撰《读通鉴论》《宋论》《周易外传》，至晚清刊刻始大显于世。',
      'A Hunan thinker who raised forces on Mount Heng in 1648 and briefly served the Yongli court at Zhaoqing in 1650 before retreating to Chuanshan for forty years to write over a hundred works of philosophy and history.',
      '王夫之的著作生前为何很少流传？','他隐居湘西草堂刻意避祸，书稿多藏于山中故家，直到十九世纪中叶（晚清同治年间）才由曾国藩等系统刊行《船山遗书》。','His manuscripts remained hidden in Hunan for nearly two centuries until printed in the mid-nineteenth century.',
      [[1648,'衡阳城','衡山举兵','Uprising at Mount Heng','在南岳衡山起兵抗清，兵败退走。','Raised an anti-Qing force near Mount Heng.'],
       [1650,'肇庆城','赴永历行朝','At the Yongli court','任行人司行人，遭党争排挤遂辞归。','Served briefly at Zhaoqing before resigning over factional strife.'],
       [1675,'湘西草堂','石船山著书','Writing at Chuanshan','康熙十四年建湘西草堂，闭门著书至卒。','Built his thatched study at Chuanshan and wrote until his death in 1692.']],
      [1650,'史','辞别行朝：从肇庆回到湘西草堂','Leaving court for Chuanshan','1650年王夫之奔赴肇庆投效永历，却见朝中楚党、吴党互相倾轧，连瞿式耜与严起恒都遭构陷。他看透行朝内部已难成事，辞官退回衡阳深山，把未能施展的经世之志全部转入书斋。','Disillusioned by bitter court infighting at Zhaoqing, Wang withdrew to the hills of Hengyang to pursue his lifelong writing.'],
      [1675,'文','船山遗书：孤山中的历史长卷','History from a mountain study','在湘西草堂纸笔匮乏的岁月里，王夫之逐卷重读《资治通鉴》，写成三十卷《读通鉴论》。他以“势”与“理”剖析秦汉以降郡县、兵制与民力兴衰，在孤绝山村中留下了明清之际最系统的历史哲学。','Working in poverty at Chuanshan, Wang re-read the entire Comprehensive Mirror to craft a rigorous philosophy of institutional change.',wiki('讀通鑑論')]);

    path('墨痕遗民 · 宗室画僧的山水','Ink and exile · royal painter-monks','当刀兵渐息、山河定鼎，两位明朝宗室后裔披上袈裟。看朱耷在南昌以极简笔墨写孤愤，石涛在宣城与扬州以“一画”劈开清初画坛。','Two descendants of Ming royal houses took monastic vows—turning exile into two of the boldest visual revolutions in Chinese art.');
    life('zhuda','朱耷','Zhu Da (Bada Shanren)','qing',1626,1705,'号八大山人 · 个山','Painter and calligrapher',['八大山人','个山','雪个'],qvol(504),wiki('清史稿/卷504'),print('个山小像（局部）.jpg',280,55,360,960,1504),
      '朱耷是明太祖子宁王朱权九世孙，生于江西南昌。甲申明亡后避难削发为僧，隐居奉新、进贤山寺三十余年，曾号雪个、个山。晚年还俗居南昌青云谱前后，始署“八大山人”，画中鱼鸟多翻白眼、山水枯寂荒寒，落款连写似“哭之”“笑之”，开创大写意花鸟新境。',
      'Ninth-generation descendant of Ming Prince of Ning, Zhu Da became a monk in Jiangxi after 1644. Later signing himself Bada Shanren in Nanchang, his stark birds, fish and landscapes transformed ink painting.',
      '“八大山人”四个字为何常被解读为“哭之笑之”？','晚年朱耷常把“八大山人”四字草书连缀，上二字形近“哭”或“笑”，下二字连写如“之”，将宗室亡国之痛藏进笔墨署名之中。','He linked the four characters of his signature in cursive script so they visually resembled ‘weeping’ and ‘laughing’.',
      [[1626,'南昌城','生于南昌宗室','Born in Nanchang','明宁王朱权九世孙。','Born into the Ming Prince of Ning lineage in Nanchang.'],
       [1648,'奉新山寺','削发避难','Monastic retreat','明亡后遁入赣北奉新山寺为僧。','Took monastic vows in the hills of Fengxin after Ming’s fall.'],
       [1684,'南昌城','始署八大山人','Bada Shanren','康熙二十三年起多署“八大山人”，寓居南昌作画终老。','Adopted the signature Bada Shanren around 1684 in Nanchang.']],
      [1684,'文','八大山人：白眼鱼鸟里的身世密码','Silent ink in Nanchang','不靠长篇政论，朱耷用一根枯枝、一只白眼向天的孤鸟、一尾悬在空白里的鱼，把易代后的疏离与倔强压进最克制的笔墨。晚年还俗居南昌，身世隐在署名之间，却影响了此后三百年中国写意画。','With a single branch and a bird turning white eyes to the sky, Zhu Da distilled royal exile into the sparsest ink brushwork in Chinese art.']);
    life('shitao','石涛','Shitao','qing',1642,1707,'原济 · 苦瓜和尚','Painter and art theorist',['原济','苦瓜和尚','清湘老人'],qvol(504),wiki('苦瓜和尚畫語錄'),print('石濤.jpg',78,145,92,280,478),
      '石涛本姓朱，名若极，明靖江王朱赞仪十世孙，生于广西桂林。甲申国变后家族遭难，幼年被内官携出削发为僧，法名原济。青年时漫游庐山、宣城、黄山与金陵，主张“搜尽奇峰打草稿”；晚年定居扬州大涤草堂，撰《苦瓜和尚画语录》，提出“笔墨当随时代”与“一画”论。',
      'Born into the Ming Prince of Jingjiang branch in Guilin, Shitao escaped childhood massacre by becoming a monk. Travelling across Mount Huang and Xuancheng before settling in Yangzhou, he authored a landmark treatise on painting.',
      '石涛与朱耷见过面吗？','两人虽同为明宗室画僧且曾有书信往还、合作画作（如《兰竹图》），但现存文献未证实两人曾经当面相见，画作系隔地寄题合作。','Though both Ming royal monks corresponded and collaborated on paintings by mail, no source confirms a face-to-face meeting.',
      [[1642,'桂林城','生于靖江王府','Born in Guilin','明靖江王后裔，国变后幼年避难为僧。','Born in the Jingjiang princely household before fleeing as a child.'],
       [1666,'宣城城','游历宣城黄山','Xuancheng & Mount Huang','寓居宣城敬亭山十余年，屡登黄山写生。','Spent over a decade based in Xuancheng, sketching Mount Huang.'],
       [1689,'扬州城','定居扬州大涤草堂','Yangzhou studio','晚年客居扬州，撰《苦瓜和尚画语录》。','Settled in Yangzhou and composed his painting treatise.']],
      [1666,'旅','搜尽奇峰打草稿：宣城与黄山','Sketching every peak','清初画坛盛行临摹古人，青年石涛却在宣城与黄山之间反复穿行，把奇松、云海与山岩直接化作笔势。他反对一味泥古，提出“笔墨当随时代”，把亡国孤僧的流浪变成了亲眼丈量山川的契机。','Rejecting slavish imitation of old masters, Shitao roamed Xuancheng and Mount Huang to draw directly from living mountains.'],
      [1689,'文','苦瓜和尚画语录与“一画”之法','The Single Brushstroke','晚年居扬州时，石涛把数十年写生心得凝结为《苦瓜和尚画语录》十八章。开篇以“一画”为众有之本，主张法从心出而不为旧法所缚——在清初严密的文化秩序下，为绘画守住了一方自由天地。','In Yangzhou he distilled decades of travel into his treatise on the Single Brushstroke, asserting artistic freedom against orthodox convention.',wiki('苦瓜和尚畫語錄')]);
  }

  // XIX. High Qing frontiers, court institutions, poetry, fiction, and the Siku library.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,kangqian:true,
    title:['康乾盛世·万里经略与人间世相','High Qing · frontiers, statecraft and literature']});
  {
    const aiCrops=[[68,45,290,1248,832],[480,28,290,1248,832],[890,35,290,1248,832],[78,455,260,1248,832],[495,455,260,1248,832]];
    const art=idx=>({sheet:19,crop:aiCrops[idx]});
    const uncertainDates={
      caoxueqin:['约1715—约1763（生卒有异说）','c. 1715–c. 1763, disputed']
    };
    const qing=n=>wiki('清史稿/卷'+n);
    const source=x=>typeof x==='number'?qing(x):x;
    const life=(id,zh,en,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,...chapters)=>{
      const make=([year,kind,title,titleEn,body,bodyEn,ref,site])=>{
        const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
        return [year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,source(ref),site];
      };
      const [title,link]=typeof vol==='number'?['《清史稿》卷'+vol,qing(vol)]:vol;
      person(id,zh,en,'qing',[start,end],style,english,aliases,link,title,source(extra),
        biog,summary,q,answer,answerEn,portrait,events,make(chapters[0]),uncertainDates[id]);
      for(const c of chapters.slice(1))addChapter(id,make(c));
    };
    const exam=(y)=>[y,'北京','登进士第','Examination','中进士，步入仕途。','Passed the palace examination.'];
    Object.assign(places,{
      铜山港:['Tongshan (Dongshan)',117.43,23.70],澎湖列岛:['Penghu',119.57,23.57],台湾府城:['Taiwan Prefecture (Tainan)',120.20,23.00],
      尼布楚:['Nerchinsk',116.58,51.98],桐城:['Tongcheng',116.95,31.05],西宁城:['Xining',101.78,36.62],
      山海关外:['Beyond Shanhai Pass',119.85,40.08],北京纳兰宅:['Beijing (Shichahai)',116.39,39.94],
      淄川柳泉:['Zichuan (Zibo)',117.97,36.64],宝应县:['Baoying',119.32,33.23],曲阜城:['Qufu',116.99,35.59],
      全椒县:['Quanjiao',118.27,32.09],北京西山:['Western Hills, Beijing',116.20,39.99],
      潍县署中:['Weixian (Weifang)',119.10,36.71],南京随园:['Suiyuan, Nanjing',118.77,32.05],
      乌鲁木齐:['Urumqi',87.62,43.82],北京文渊阁:['Wenyuan Hall, Beijing',116.40,39.92]
    });

    path('海疆与中枢 · 康雍两朝经略','Frontiers & council · Kangxi and Yongzheng','从澎湖海战、尼布楚缔约到军机处设立与青海大捷，看康熙、雍正两朝的武将与枢臣怎样把辽阔边疆纳入常态治理。','Follow naval expeditions, border treaties, frontier campaigns and the Grand Council across Kangxi and Yongzheng.');
    life('shilang','施琅','Shi Lang',1621,1696,'字尊侯 · 靖海侯','Qing naval admiral',['施靖海'],260,wiki('恭陳臺灣棄留疏'),print('Generaal_Shi_Lang_met_een_gezelschap_hoogwaardigheidsbekleders_bij_een_waterput_aan_zee_(cropped).jpg',140,105,310,600,800),
      '施琅是福建晋江人，早年曾为郑芝龙、郑成功部将，因与郑成功产生嫌隙且父弟遇害而归降清廷，屡任福建水师提督。1683年六月他统率水师自铜山出征，在澎湖大破刘国轩主力，促使明郑归降。随后上《恭陈台湾弃留疏》力陈海防要冲，促成清廷1684年在台湾设府置县。',
      'Originally a commander under the Zheng clan before defecting to Qing after a family feud, Admiral Shi Lang defeated Ming-Zheng naval forces at Penghu in 1683 and persuaded Kangxi to retain Taiwan as a prefecture.',
      '澎湖海战胜利后，清廷最初想保留台湾吗？','朝议一度主张“迁其人、弃其地”。施琅呈上《恭陈台湾弃留疏》，逐条分析台湾屏藩江浙闽粤的海防地位，康熙帝才最终拍板设府。','Many officials initially favoured evacuating Taiwan; Shi Lang’s memorial convinced Kangxi of its coastal defence importance.',
      [[1683,'铜山港','誓师东渡','Sailing from Tongshan','康熙二十二年六月率战船二百余艘出海。','Launched over 200 ships from Tongshan in summer 1683.'],
       [1683,'澎湖列岛','澎湖海战','Battle of Penghu','激战七日重创明郑水师主力。','Decisively defeated Liu Guoxuan’s fleet at Penghu.'],
       [1684,'台湾府城','设府置县','Taiwan Prefecture','清廷采纳《恭陈台湾弃留疏》，设台湾府隶福建。','Taiwan Prefecture established under Fujian in 1684.']],
      [1683,'史','澎湖七日：风向、潮汐与水师决战','Seven days at Penghu','1683年六月施琅力主乘南风攻澎湖，恰与清廷内部稳妥缓进的意见相反。激战中清军依托风潮与炮火击毁明郑主力战舰，澎湖既失，台湾本岛已无险可守，遂迎来了郑克塽的和平受降。','Riding the summer monsoon into Penghu, Shi Lang broke the Ming-Zheng fleet so thoroughly that Taiwan surrendered without a mainland-style siege.'],
      [1684,'政','恭陈台湾弃留疏：一座海岛的去留辩论','Debating Taiwan’s retention','战事结束后，更关键的决断发生在朝堂。施琅指出若弃台湾，西方商船与海盗必将复据，东南四省永无宁日。这篇奏疏把台湾从“海外孤岛”重新定义为东南海防的锁钥，直接促成设府建制。','Shi’s memorial reframed Taiwan from a remote frontier into the protective screen of four coastal provinces.',wiki('恭陳臺灣棄留疏')]);
    life('songgotu','索额图','Songgotu',1636,1703,'赫舍里氏 · 领侍卫内大臣','Manchu statesman and diplomat',['索相'],269,7,art(1),
      '索额图出身赫舍里氏，索尼第三子、孝诚仁皇后之叔。康熙八年协助年轻的康熙帝智擒鳌拜，历任保和殿大学士、领侍卫内大臣。1689年奉命率团赴尼布楚，与沙俄全权使节戈洛文谈判并签订《尼布楚条约》。晚年深卷皇太子胤礽储位党争，1703年遭圈禁病死宗人府。',
      'Son of regent Sonin who helped young Kangxi oust Oboi in 1669, Songgotu led the Qing delegation that negotiated the 1689 Treaty of Nerchinsk with Russia before falling victim to succession factionalism.',
      '《尼布楚条约》签字文本用的是哪种语言？','条约以满、俄、拉丁三种文字写就，并由随行耶稣会士张诚、徐日升担任拉丁语译员，以拉丁文本作为双方核对的正式基准。','The treaty was drafted in Manchu, Russian and Latin, with Jesuit interpreters using Latin as the authoritative text.',
      [[1669,'北京','协助擒鳌拜','Ousting Oboi','康熙八年助皇帝亲政，历任大学士。','Helped Kangxi remove regent Oboi and assume personal rule.'],
       [1689,'尼布楚','签订尼布楚条约','Treaty of Nerchinsk','康熙二十八年与俄方划定外兴安岭至额尔古纳河边界。','Negotiated the northeastern border with Russia in 1689.'],
       [1703,'北京','储位党争获罪','Downfall in Beijing','因结党干预皇太子事被圈禁病卒。','Imprisoned and died in 1703 during succession struggles.']],
      [1689,'政','尼布楚谈判桌上的地图与拉丁文','Maps and Latin at Nerchinsk','1689年夏索额图率万余八旗护军与耶稣会士译员抵尼布楚，在两度雅克萨之战的军事筹码下，清俄双方以近代外交条约形式划定东北边界，换来了此后百余年黑龙江流域的相对安宁。','Backed by troops and Jesuit Latin interpreters, Songgotu secured a treaty that stabilized the Amur frontier for over a century.']);
    life('zhangtingyu','张廷玉','Zhang Tingyu',1672,1755,'字衡臣 · 桐城人','Grand Councillor and historian',['张文和'],288,9,print('Zhang_Tingyu.jpg',95,10,110,300,400),
      '张廷玉是安徽桐城人，大学士张英之子，康熙三十九年进士。历仕康熙、雍正、乾隆三朝五十余年，在雍正朝深得倚重，参与筹设军机处并草拟军机章程，又总裁官修《明史》于乾隆四年刊成。他是清代唯一配享太庙的汉族大臣，晚年因致仕配享风波遭乾隆申饬，卒归桐城。',
      'Son of Grand Secretary Zhang Ying, Zhang Tingyu served three emperors for over fifty years, helping establish the Grand Council under Yongzheng and overseeing the completion of the official History of Ming.',
      '军机处最初是为了取代内阁吗？','并非直接废除内阁。雍正七年（1729年）为西北用兵保密与速递军报设“军机房”，后演变为常设军机处，承旨出政而内阁渐理例行题本。','Created in 1729 as a secret military office for northwestern campaigns, it gradually superseded the Grand Secretariat in major policymaking.',
      [exam(1700),
       [1729,'北京','筹设军机处','Grand Council','雍正七年西北用兵，与允祥等筹办军机房。','Helped establish the confidential Grand Council in 1729.'],
       [1739,'北京','总裁《明史》告成','History of Ming','乾隆四年三百三十二卷《明史》正式刊行。','Oversaw final publication of the official History of Ming.'],
       [1755,'桐城','卒于故里','Death in Tongcheng','乾隆二十年卒，谥文和，配享太庙。','Died at home in Tongcheng in 1755.']],
      [1729,'政','一间简陋值房如何改变清代中枢','The modest room of the Grand Council','军机处起初只是隆宗门内数间值房，没有独立衙署与属官，却凭“廷寄”直达督抚，绕开繁复的内阁票拟流程。张廷玉拟定的日值、抄录与保密规制，奠定了此后近两百年清朝最高中枢的运转方式。','With no formal ministry building, the Grand Council’s direct secret dispatches reshaped Qing imperial governance for nearly two centuries.'],
      [1739,'文','历时九十余年的《明史》定稿','Ninety years to finish Ming History','自顺治二年开明史馆起，历经黄宗羲弟子万斯同、王鸿绪等人几代修纂，至张廷玉总裁最终于1739年刊布。今天阅读明代与南明人物时，仍要将这部官修定本与明末清初私家野史相互参校。','Completed in 1739 after nine decades of work by multiple generations, the official History of Ming remains a baseline best read alongside private memoirs.']);
    life('niangengyao','年羹尧','Nian Gengyao',1679,1726,'字亮工 · 抚远大将军','Frontier general under Yongzheng',['年大将军'],295,9,print('年羹尧.jpg',165,65,200,527,800),
      '年羹尧出身汉军镶黄旗，康熙进士，早年任四川巡抚、川陕总督，妹妹为雍正帝敦肃皇贵妃。1723至1724年任抚远大将军出镇西宁，与岳钟琪奇袭平定青海罗卜藏丹津之乱，权势煊赫一时。旋因傲慢专权、结党贪渎触怒雍正，1725年连贬至杭州将军，岁末（公历1726年1月）赐自尽。',
      'Governor-General of Sichuan and Shaanxi whose sister was Yongzheng’s consort, Nian Gengyao crushed the 1723–1724 Qinghai uprising before his arrogance and patronage networks led Yongzheng to order his suicide in early 1726.',
      '年羹尧赐死在雍正三年还是1726年？','雍正三年十二月十一日赐自尽；十二月已跨入公历1726年1月，故本图按公历标1726年并注旧历。','The eleventh day of lunar month 12 in Yongzheng 3 fell in January 1726.',
      [exam(1700),
       [1724,'西宁城','平定青海','Pacifying Qinghai','雍正二年与岳钟琪破罗卜藏丹津，封一等公。','Crushed Lobzang Danjin’s revolt from Xining in 1724.'],
       [1726,'北京','罗列九十二罪赐死','Ordered to suicide','雍正三年十二月（公历1726年1月）赐自尽。','Ordered to commit suicide in January 1726.']],
      [1724,'史','青海大捷与“年选”的由盛转衰','Triumph in Qinghai and sudden fall','雍正初年皇帝在朱批中屡称年羹尧为“恩人”，准其荐举官吏号称“年选”。然而青海凯旋还京后，他在王公面前倨傲失礼，不到一年便从一等公连降为看守城门的小卒，留下清代君臣关系最剧烈的翻转样本。','Within a single year of his triumph in Qinghai, extravagant imperial favour turned into ninety-two articles of indictment.']);

    path('词心与志怪 · 康熙文坛的三面镜子','Lyrics, tales & drama under Kangxi','相府侍卫在山海关外写乡心，落第塾师在淄川柳泉记狐鬼，圣裔文人在秦淮旧院问兴亡。三部作品从三种位置照见康熙时代。','An imperial guardsman, a village tutor and a playwright mirror three worlds of Kangxi’s reign.');
    life('nalanxingde','纳兰性德','Nalan Xingde',1655,1685,'原名成德 · 字容若','Manchu ci poet',['纳兰容若','纳兰成德'],484,wiki('長相思_(納蘭性德)'),print('Nalan_Xingde.jpg',355,80,260,960,1288),
      '纳兰性德是满洲正黄旗人，大学士明珠长子，康熙十五年进士，官至一等侍卫。他虽身处显贵，却厌倦官场应酬，结交顾贞观、朱彝尊等江南名士，并倾力营救流放宁古塔的吴兆骞。1682年随康熙帝东巡出山海关，三十一岁英年早逝，所著《饮水词》清丽真挚，被王国维誉入清词之冠。',
      'Eldest son of Grand Secretary Mingju and an imperial guardsman, Nalan Xingde befriended Jiangnan literati and helped ransom exiled poet Wu Zhaoqian. Dying at thirty, his candid ci lyrics became classics of Qing literature.',
      '《长相思》里的“榆关”是哪里？','榆关即山海关。康熙二十一年（1682年）春，纳兰性德随康熙帝东巡盛京谒陵，出山海关遇风雪写下此词。','Yuguan is Shanhai Pass, which Nalan crossed during Kangxi’s 1682 eastern tour to Mukden.',
      [[1676,'北京纳兰宅','中进士授侍卫','Palace guardsman','康熙十五年中进士，选授御前侍卫。','Passed the palace exam and became an imperial guardsman.'],
       [1678,'北京纳兰宅','木兰花令 · 京师赠友','Lyric for a friend','作年未详，随京师交游合读。','Undated lyric read with his Beijing circle.',['作年未详 · 京师合读','Undated lyric, Beijing context']],
       [1682,'山海关外','扈从出榆关','Crossing Shanhai Pass','随康熙东巡盛京，风雪营中赋《长相思》。','Composed Changxiangsi in snow beyond Shanhai Pass.'],
       [1685,'北京纳兰宅','英年早逝','Early death','康熙二十四年五月病逝，年三十一。','Died at thirty in summer 1685.']],
      [1678,'诗','木兰花令·拟古决绝词柬友','If Life Were Only Like Our First Meeting','首句“人生若只如初见”几乎成了汉语记忆里的公共叹息。全词先用班婕妤秋扇、唐明皇与杨贵妃骊山私语层层铺垫，把友朋离合与男女情变写进同一个问题：初见时的真心为何总敌不过岁月推移？','Opening with one of the most quoted lines in Chinese verse, the lyric weaves classical allusions of autumn fans and Li Mountain vows into a meditation on how time alters devotion.',wiki('木蘭花_(人生若只如初見)')],
      [1682,'诗','长相思·山一程','Crossing Mountains and Rivers','全词仅三十六字，白描如话。上片“山一程，水一程”把行军跋涉推向夜幕下连绵不绝的“千帐灯”；下片骤转风雪打帐，一句“故园无此声”把御前侍卫身在盛世巡游中的孤寂轻轻点破。','In thirty-six plain characters, a thousand glowing imperial camp tents give way to wind and snow—ending on the quiet realization that home knows no such sound.',wiki('長相思_(納蘭性德)')]);
    life('pusongling','蒲松龄','Pu Songling',1640,1715,'字留仙 · 聊斋先生','Short-story writer',['蒲留仙','柳泉居士'],485,wiki('聊齋自誌'),print('Pu_Songling_Portrait.jpg',200,290,175,564,1080),
      '蒲松龄是山东淄川人，十九岁童子试连夺县、府、道三个第一，此后却屡应乡试不第，直至七十二岁始补岁贡生。除早年短赴江苏宝应入幕外，一生多在故乡淄川设馆教书，1679年作《聊斋自志》，穷数十年心血撰成文言短篇集《聊斋志异》，以孤愤之笔借狐鬼写人间冷暖。',
      'A brilliant examinee who repeatedly failed the provincial exams until aged seventy-one, Pu Songling taught in his native Zichuan while crafting Strange Tales from a Chinese Studio—using ghosts and fox-spirits to illuminate human society.',
      '《聊斋志异》是1679年就全部写完的吗？','不是。1679年（康熙十八年）他写下《聊斋自志》时已具规模，此后直到晚年仍在陆续增补润色，生前一直以手抄本流传。','His 1679 preface marked a major milestone, yet he kept adding and revising stories for decades; printed editions appeared only after his death.',
      [[1670,'宝应县','南游入幕','Secretary in Baoying','应同乡孙蕙之邀赴江苏宝应任幕宾。','Served briefly as private secretary in Baoying, Jiangsu.'],
       [1679,'淄川柳泉','作《聊斋自志》','Preface to Strange Tales','康熙十八年写定《聊斋自志》，“集腋为裘，妄续幽冥之录”。','Wrote his celebrated preface at Willow Spring in 1679.'],
       [1715,'淄川柳泉','卒于故里','Death in Zichuan','康熙五十四年正月病卒，年七十六。','Died in Zichuan in early 1715.']],
      [1679,'文','聊斋自志：集腋成裘的孤愤之书','The lonely preface at Willow Spring','《聊斋自志》开篇自比被贬人间的苦行僧，直言“浮白载笔，仅成孤愤之书”。从《促织》的官逼民反到《席方平》的阴司贪墨，蒲松龄把落第读书人看透的基层实情，全藏进了鬼狐世界的奇诡外壳里。','Calling his collection a book of ‘solitary indignation’, Pu used supernatural courts and spirits to expose tax cruelty, corruption and exam obsession.',wiki('聊齋自誌')]);
    life('kongshangren','孔尚任','Kong Shangren',1648,1718,'字聘之 · 号东塘','Playwright of The Peach Blossom Fan',['孔东塘','云亭山人'],484,wiki('桃花扇'),print('孔尚任.jpg',45,40,230,333,500),
      '孔尚任是山东曲阜人，孔子六十四代孙。1684年康熙帝南巡至曲阜祭孔，他御前讲经受赏，破格授国子监博士。后随员赴淮扬治河三年，屡游南京秦淮、栖霞与明孝陵，访问遗老搜集史料，三易其稿于1699年在北京写成传奇《桃花扇》，与洪昇《长生殿》并称清代戏曲双璧。',
      'A sixty-fourth-generation descendant of Confucius appointed after lecturing before Kangxi in Qufu in 1684, Kong Shangren gathered Southern Ming memories in Nanjing to write The Peach Blossom Fan in 1699.',
      '《桃花扇》写的是爱情故事还是南明史？','作者在凡例中明言“借离合之情，写兴亡之感”。剧中侯方域与李香君的聚散，每一折都严格对应弘光朝自1643至1645年的政局转折。','Kong explicitly framed the romance of Hou Fangyu and Li Xiangjun as a vehicle to chronicle the rise and collapse of the 1644–1645 Hongguang court.',
      [[1684,'曲阜城','御前讲经受赏','Lecture before Kangxi','康熙南巡曲阜，破格授国子监博士。','Appointed to court after lecturing before Kangxi in Qufu.'],
       [1689,'扬州城','淮扬治河访遗老','River works & interviews','随员治河并屡访南京秦淮搜集南明史料。','Gathered Southern Ming accounts in Yangzhou and Nanjing.'],
       [1699,'北京','《桃花扇》脱稿','The Peach Blossom Fan','康熙三十八年完稿搬演轰动京师，次年罢官。','Completed the play in Beijing in 1699; dismissed the next year.']],
      [1684,'史','曲阜讲经：从圣裔布衣到京官','From Qufu scholar to court official','1684年康熙帝亲至曲阜行三跪九叩礼祭孔，既是对儒家道统的政治宣示，也让布衣孔尚任一步踏入清廷官场。然而随后江南治河的三年，却让他亲耳听见了南京遗老口中另一种未曾平息的历史记忆。','Kangxi’s ceremonial visit to Qufu launched Kong’s career, yet his subsequent posting in Jiangsu immersed him in lingering memories of the fallen Ming.'],
      [1699,'文','桃花扇：借离合之情写兴亡之感','Love and dynastic collapse','《桃花扇》脱稿于康熙三十八年，此时距弘光朝覆灭已逾半个世纪。孔尚任把史可法、左良玉、马士英、阮大铖与秦淮歌妓李香君同置一台，末折“哀江南”一套曲把南明故都的残山剩水定格在戏曲史巅峰。','Half a century after Nanjing fell, Kong placed generals, corrupt ministers and courtesan Li Xiangjun on one stage to examine how a dynasty unravels.',wiki('桃花扇')]);

    path('世态与孤愤 · 雍乾小说与扬州墨竹','Satire, dreams & bamboo','吴敬梓冷眼笑看儒林科举，曹雪芹在西山以十年心血写家族浮沉，郑板桥在潍县与扬州把民间疾苦画进一枝墨竹。','Three masterpieces of satire, family tragedy and ink bamboo across Nanjing, Beijing and Yangzhou.');
    life('wujingzi','吴敬梓','Wu Jingzi',1701,1754,'字敏轩 · 号粒民','Satirical novelist',['吴敏轩','文木老人'],485,wiki('儒林外史'),print('WuJingzi.jpg',280,35,270,726,800),
      '吴敬梓出身安徽全椒科举世家，早年散财好客、家道中落，雍正十一年（1733年）移居南京秦淮水亭，拒应乾隆博学鸿词科。他熟知八股取士对士人人格的扭曲，历经十余年于1749年前后写成章回小说《儒林外史》，塑造范进、严监生、杜少卿等经典人物，1754年客死扬州。',
      'Born into a scholarly family in Quanjiao, Wu Jingzi moved to Nanjing after his fortune waned and refused imperial examination recommendations. Completed around 1749, his novel The Scholars remains China’s sharpest satire of exam culture.',
      '《儒林外史》为什么把背景设在明代？','全书托言明代成化至万历间，实则处处写雍正、乾隆年间的科举、幕府与江南名士风气，以古写今既避文网，也拉开了审视礼教的距离。','Set nominally in the Ming dynasty, the novel vividly satirizes High Qing examination obsession, gentry hypocrisy and literati pretensions.',
      [[1701,'全椒县','生于科举世家','Born in Quanjiao','祖父与族中多位进士，早年家境丰厚。','Born into a prominent exam-passing lineage in Quanjiao.'],
       [1749,'南京城','《儒林外史》成书','The Scholars completed','寓居南京秦淮十余年，约乾隆十四年定稿。','Completed The Scholars in Nanjing around 1749.'],
       [1754,'扬州城','客死扬州','Death in Yangzhou','乾隆十九年冬客游扬州病逝。','Died while visiting Yangzhou in winter 1754.']],
      [1749,'文','儒林外史：没有主角的士林群像','A satire without a single hero','与传统演义不同，《儒林外史》没有贯穿全书的单一主角：范进中举发疯、严监生临终伸两根指头、杜少卿携妻游清凉山，一个个登场又退场。吴敬梓用近乎冷酷的克制白描，写透了功名制度对人心的塑形。','Moving seamlessly from character to character, Wu’s understated realism exposes how the quest for official rank reshapes human dignity.',wiki('儒林外史')]);
    life('caoxueqin','曹雪芹','Cao Xueqin',1715,1763,'名霑 · 号雪芹','Author of Dream of the Red Chamber',['曹霑','芹圃','梦阮'],485,wiki('紅樓夢'),print('Cao_Xueqin.jpg',180,130,190,611,800),
      '曹雪芹出身清初内务府正白旗包衣世家，祖父曹寅久任江宁织造，康熙南巡多次驻跸曹家。雍正六年（1728年）曹家因亏空获罪抄家，少年曹雪芹随家北归北京，晚年困居西山黄叶村一带，在“举家食粥酒常赊”的清贫中披阅十载写成《石头记》（《红楼梦》），约卒于乾隆二十七或二十八年岁末。',
      'Descendant of the imperial textile commissioners in Nanjing whose household was confiscated in 1728, Cao Xueqin lived in poverty near Beijing’s Western Hills, spending a decade crafting Dream of the Red Chamber.',
      '曹雪芹的生卒年为何学界至今有争论？','清代正史未为曹雪芹立传，其生年有1715年、1724年等说，卒年有壬午除夕（1763年2月）与癸未除夕（1764年2月）两说，均据敦诚、敦敏诗文与脂砚斋批语考订。','No official biography survives; scholars deduce his approximate birth and death (early 1763 or 1764) from friends’ poems and manuscript commentaries.',
      [[1728,'南京城','江宁织造抄家','Confiscation in Nanjing','雍正六年曹家获罪抄产，举家迁回北京。','The Cao family’s Nanjing estate was confiscated in 1728.'],
       [1754,'北京西山','《石头记》甲戌本','Jiaxu manuscript','乾隆十九年脂砚斋重评《石头记》甲戌本问世。','The annotated 1754 Jiaxu manuscript of Story of the Stone.'],
       [1763,'北京西山','泪尽而逝','Death in Western Hills','约乾隆二十七或二十八年岁末病逝，前八十回流传。','Died around 1763–1764 leaving the first eighty chapters.']],
      [1754,'文','石头记：从江宁繁华到西山黄叶村','From Nanjing splendour to Western Hills','1728年江宁织造府的抄家，让曹雪芹亲历了钟鸣鼎食之家瞬间倾覆的全过程。二十余年后他在北京西山写大观园里的诗词灯火与“白茫茫大地真干净”，把一家一族的兴衰升华为中国古典小说的最高峰。','Having witnessed his family’s abrupt fall in Nanjing, Cao turned memory into an unmatched portrait of impermanence and compassion.',wiki('紅樓夢')]);
    life('zhengbanqiao','郑板桥','Zheng Banqiao',1693,1766,'名燮 · 字克柔 · 兴化人','Painter, calligrapher and magistrate',['郑燮','板桥道人'],504,wiki('濰縣署中畫竹呈年伯包大中丞括'),{source:'Zheng_Xie.png',ext:'png',crop:[225,65,225,686,998]},
      '郑燮号板桥，江苏兴化人，乾隆元年进士，“扬州八怪”代表人物，诗、书、画称“三绝”，创“六分半书”。曾任山东范县、潍县知县十二年，逢山东大饥擅自开仓贷谷救民，触怒大吏于1753年罢官归扬州，以卖画自给并公开张贴《板桥润格》，1766年初（乾隆三十年十二月）病逝兴化。',
      'Jinshi of 1736 and leading figure of the Eight Eccentrics of Yangzhou, Zheng Xie served twelve years as magistrate in Shandong, opening granaries during famine before retiring to Yangzhou to sell his famed bamboo paintings.',
      '郑板桥为什么公开给自己的画明码标价？','罢官后他不愿攀附权贵换取润笔，遂写《板桥润格》明确大幅六两、中幅四两，直言“画竹多于买竹钱”，既维持生计，也宣示文人自立的坦荡姿态。','Posting an explicit price list freed him from flattery and patron obligations, turning commercial painting into a declaration of independence.',
      [exam(1736),
       [1746,'潍县署中','潍县画竹悯民','Magistrate in Weixian','乾隆十一年任潍县知县，灾年赈济并赋画竹诗。','Served in Weixian, writing his celebrated bamboo poem for the governor.'],
       [1756,'扬州城','扬州卖画与《竹石》','Bamboo & rock in Yangzhou','作年未详，随罢官后扬州卖画岁月合读。','Undated poem read with his Yangzhou years.',['作年未详 · 扬州合读','Undated poem, Yangzhou context']],
       [1766,'扬州城','卒于兴化','Death in early 1766','乾隆三十年十二月（公历1766年1月）卒，图示江淮故里一带。','Died in January 1766 in the Jianghuai region.']],
      [1746,'诗','潍县署中画竹呈年伯包大中丞括','Hearing Bamboo in the Weixian Office','首联把夜深衙斋外风吹竹叶的萧萧声，直接听成灾年百姓的叹息；后两句自称“些小吾曹州县吏”，把一官之责落到每一枝一叶的日常关切中。画竹在此不再是雅玩，而是基层官吏的良心自白。','Listening to wind-swept bamboo outside his county office, Zheng hears the sighs of famine-stricken peasants—turning ink bamboo into a magistrate’s pledge.',wiki('濰縣署中畫竹呈年伯包大中丞括')],
      [1756,'诗','竹石','Bamboo on the Rock','二十八字全篇无一字直接言志，只写竹根死死咬住破岩缝隙，任凭四季八面狂风吹打而不折。这是郑板桥无数幅墨竹画的灵魂题跋，也是他罢官卖画后孤傲骨气的写照。','Without once naming virtue, twenty-eight words anchor bamboo roots into cracked cliff rock against winds from every quarter.',wiki('竹石')]);

    path('四库与盛世背影 · 乾隆朝文臣与权臣','The Siku library & late Qianlong','南京随园里提倡真性情，紫禁城文渊阁中编纂三千五百种巨帙，而盛世末年的军机处里，和珅的骤贵与覆灭已映出王朝转折的暗影。','Poetic freedom in Nanjing, monumental compilation in Beijing, and the shadow of late-Qianlong corruption.');
    life('yuanmei','袁枚','Yuan Mei',1716,1798,'字子才 · 随园老人','Poet and critic',['袁子才','简斋'],485,wiki('隨園詩話'),print('袁枚.jpg',330,225,265,960,1578),
      '袁枚是浙江钱塘人，乾隆四年进士，曾任溧水、江浦、沭阳、江宁知县。1748年三十二岁辞官，购南京小仓山旧园改筑“随园”，此后五十年徜徉山水、著书立说，撰《随园诗话》《小仓山房诗文集》《随园食单》，提倡“性灵说”并广泛收授女弟子，是乾隆朝最具影响力的在野文坛领袖。',
      'Retiring from his Nanjing magistracy at thirty-two in 1748, Yuan Mei built Suiyuan Garden, championed emotional authenticity in poetry, authored a classic cookbook, and openly mentored women poets.',
      '袁枚为什么要招收女弟子？','在清代礼教日趋严密之际，袁枚公开为江南闺秀评诗刻集（《随园女弟子诗选》），遭章学诚等正统学者痛斥，却保存了大量清代女性诗人的真实声音。','Publishing anthologies of his women students drew orthodox attacks yet preserved vital voices of Qing women’s literature.',
      [exam(1739),
       [1748,'南京随园','辞官营筑随园','Building Suiyuan','乾隆十三年辞江宁知县，购小仓山筑随园。','Resigned office and built Suiyuan Garden in Nanjing in 1748.'],
       [1798,'南京随园','卒于随园','Death at Suiyuan','嘉庆二年十一月（公历1798年1月）卒于南京。','Died at Suiyuan in early 1798.']],
      [1748,'文','随园诗话：在格律与考据之外谈性灵','Spontaneity at Suiyuan Garden','乾隆学界崇尚考据与格调，袁枚却在南京随园里旗帜鲜明地主张“诗者，人之性情也”，反对堆砌典故、束缚真情。从《随园诗话》到《随园食单》，他写出了盛清江南士人最鲜活的日常生活审美。','In an age of austere philology, Yuan Mei insisted poetry belonged to genuine feeling—capturing the vivid everyday culture of High Qing Jiangnan.',wiki('隨園詩話')]);
    life('jiyun','纪昀','Ji Yun',1724,1805,'字晓岚 · 献县人','Chief editor of Siku Quanshu',['纪晓岚','石云'],320,wiki('閱微草堂筆記'),print('Ji_Yun.jpg',100,5,200,400,836),
      '纪昀字晓岚，直隶献县人，乾隆十九年进士，历官礼部尚书、协办大学士。1768年因泄露卢见曾盐案消息谪戍乌鲁木齐两年，赦归后于1773年出任《四库全书》总纂官，主持审定三千余种古籍并定稿二百卷《四库全书总目提要》。晚年撰《阅微草堂笔记》，以简淡史笔记人间奇闻与世态。',
      'Exiled to Urumqi in 1768 before being recalled to serve as chief editor of the 3,500-title Siku Quanshu imperial library, Ji Yun also authored the witty, sceptical Notes of the Thatched Abode of Close Observations.',
      '《四库全书》只是保存古籍吗？','它是中国古代规模最大的丛书工程，抄成七部入藏南北七阁；但编纂同时伴随严厉的禁毁与抽改，大量明末清初文献遭删改或销毁，须两面并看。','While preserving over 3,400 works in seven imperial libraries, the project simultaneously censored or destroyed thousands of books deemed politically sensitive.',
      [exam(1754),
       [1768,'乌鲁木齐','谪戍乌鲁木齐','Exile in Urumqi','乾隆三十三年因卢见曾案发往新疆军台效力。','Exiled to Urumqi for two years in 1768.'],
       [1773,'北京文渊阁','总纂《四库全书》','Siku Quanshu editor','乾隆三十八年任总纂官，历时十余年成书与《提要》。','Appointed chief editor of Siku Quanshu in 1773.'],
       [1805,'北京','卒于京师','Death in Beijing','嘉庆十年卒，谥文达。','Died in Beijing in 1805.']],
      [1768,'旅','乌鲁木齐两年：边塞见闻怎样进入笔记','Two years in Urumqi','1768年纪昀因私泄盐案被发往乌鲁木齐，反倒亲眼看见了天山北路屯田、多民族商旅与边塞风物。他写下《乌鲁木齐杂诗》百六十首，晚年更将西域见闻融进《阅微草堂笔记》，比书斋空谈多出一层辽阔视野。','Exile gave the court scholar firsthand knowledge of Xinjiang’s garrisons and peoples, later woven into his poems and celebrated notebooks.'],
      [1773,'文','四库全书总目：整理与审查并行的巨典','Cataloguing and censoring an empire’s books','自1773年开馆至全书告成，纪昀领衔审阅全国征集典籍，写出二百卷《四库全书总目提要》，为传统目录学立下丰碑；但同样在这套标准下，明末抗清文集与违碍字句遭到系统删毁，成为盛世文化政策的双面注脚。','The 200-chapter Siku catalogue set a high-water mark in bibliography even as the same imperial mandate purged sensitive late-Ming writings.']);
    life('heshen','和珅','Heshen',1750,1799,'钮祜禄氏 · 字致斋','Powerful late-Qianlong minister',['和致斋'],319,15,print('Hesen.jpg',250,95,310,800,1485),
      '和珅出身满洲正红旗，早年为三等轻车都尉、乾清门侍卫，乾隆四十年后骤获乾隆帝极度宠信，历任户部尚书、军机大臣、文华殿大学士，兼掌内务府与崇文门税务二十余年。他精明强干、通晓满汉蒙藏四语，却大肆纳贿揽权，助长乾隆晚年吏治腐败。1799年乾隆崩后旬日，嘉庆帝宣布二十大罪赐其自尽。',
      'Fluent in Manchu, Chinese, Mongolian and Tibetan, Heshen rose rapidly from imperial guardsman to dominate the Grand Council and treasury for over twenty years under aging Qianlong—until Jiaqing arrested him days after Qianlong’s death in 1799.',
      '“和珅跌倒，嘉庆吃饱”的抄家数额确切吗？','民间常传抄家银高达八亿两，远超清廷当时年财政收入；正史与近代档案研究显示确有巨额田产、当铺与珍宝充公，但八亿两之说多出野史夸大，不可作精确统计。','Popular claims of 800 million taels are exaggerated folklore; archival research confirms immense confiscated wealth, though far below that figure.',
      [[1776,'北京','入值军机处','Entering the Grand Council','乾隆四十一年年仅二十六岁任军机大臣、户部侍郎。','Entered the Grand Council at twenty-six in 1776.'],
       [1790,'北京','权倾内务府与户部','Peak of power','兼掌财政、税务与理藩事务，并受命编修《平定台湾功臣像赞》。','Controlled imperial finances and key ministries across late Qianlong.'],
       [1799,'北京','嘉庆赐死','Executed by Jiaqing','嘉庆四年正月十八日（1799年2月）赐自尽。','Ordered to commit suicide in February 1799.']],
      [1776,'政','二十六岁入军机：乾隆晚年的财政与宠臣','A twenty-six-year-old Grand Councillor','和珅绝非不学无术的庸人：他精通多语、善于筹措乾隆晚年高昂的巡游与军费开销，因而深合老迈君主心意。当议罪银等机制把朝廷财政与私人进献捆在一起，清代中枢的监督防线便随之松动。','Able and multilingual, Heshen met late Qianlong’s vast fiscal demands through informal surcharges that blurred public revenue and private graft.'],
      [1799,'史','正月十八的赐死令与盛世转折','The reckoning of 1799','1799年正月初三乾隆帝驾崩，十五日后和珅便在狱中自尽。嘉庆帝迅雷不及掩耳地抄没权臣家产，却未能扭转白莲教战事与官僚系统的结构性疲态——康乾盛世的余晖至此正式转入嘉道中衰。','Executing Heshen fifteen days after Qianlong’s death filled the treasury briefly, yet could not halt the wider fiscal and administrative decline of the 1790s.']);
  }

  // XX. Late Qing transformation, reform, engineering, and modern cultural awakening (400-person milestone).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,jindai:true,
    title:['嘉道变局与近代启蒙 · 维新、铁路与新文化','Modern transition · reform, railways & New Culture']});
  {
    const qing=n=>wiki('清史稿/卷'+n);
    const source=x=>typeof x==='number'?qing(x):x;
    const life=(id,zh,en,dyn,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,...chapters)=>{
      const make=([year,kind,title,titleEn,body,bodyEn,ref,site])=>{
        const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
        return [year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,source(ref),site];
      };
      const [title,link]=typeof vol==='number'?['《清史稿》卷'+vol,qing(vol)]:vol;
      person(id,zh,en,dyn,[start,end],style,english,aliases,link,title,source(extra),
        biog,summary,q,answer,answerEn,portrait,events,make(chapters[0]));
      for(const c of chapters.slice(1))addChapter(id,make(c));
    };
    const wref=(label,page)=>[label,'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page)];
    Object.assign(places,{
      镇江京口:['Zhenjiang',119.45,32.20],丹阳:['Danyang',119.60,32.00],镇南关:['Zhennan Pass (Guangxi)',106.71,21.97],
      钦州:['Qinzhou',108.65,21.98],广州万木草堂:['Guangzhou',113.26,23.13],天津:['Tianjin',117.20,39.08],
      八达岭青龙桥:['Badaling & Qinglongqiao',116.01,40.35],张家口:['Zhangjiakou',114.88,40.82],
      北京大学红楼:['Peking University, Beijing',116.41,39.93],北京清华园:['Tsinghua & Summer Palace',116.32,40.00],
      上海:['Shanghai',121.47,31.23],安庆:['Anqing',117.05,30.51],绩溪:['Jixi',118.59,30.07],
      绍兴:['Shaoxing',120.58,30.00],日本仙台:['Sendai (overseas study)',121.47,31.23],
      北京菜市口:['Caishikou, Beijing',116.37,39.89],香港:['Hong Kong',114.17,22.32]
    });

    path('睁眼看世界 · 嘉道危机与边海抗争','Awakening & frontier defence (1839–1885)','鸦片战争前夜，龚自珍在南归途中发出风雷警钟；战后魏源在扬州写下《海国图志》；四十年后近七旬老将冯子材在镇南关跃出长墙迎战法军。','From Gong Zizhen’s 1839 poems and Wei Yuan’s world geography to Feng Zicai’s victory at Zhennan Pass.');
    life('gongzizhen','龚自珍','Gong Zizhen','qing',1792,1841,'字璱人 · 号定庵','Late-Qing poet and thinker',['龚定庵'],486,wiki('己亥雜詩'),print('Gong_Zizhen.jpg',20,35,390,433,574),
      '龚自珍是浙江仁和（今杭州）人，道光九年进士，官至礼部主事。他以敏锐史识批评嘉道之际官场沉闷与土地兼并，呼吁“更法”并力挺林则徐南下禁烟。1839年愤然辞官南归，沿途写下三百一十五首《己亥杂诗》，1841年暴卒于江苏丹阳云阳书院。',
      'A Hangzhou poet and reform-minded scholar who warned of dynastic stagnation on the eve of the Opium War. Resigning office in 1839, he wrote 315 poems on his journey south before dying suddenly in Danyang in 1841.',
      '《己亥杂诗》是在哪一年写的？','道光十九年岁次己亥（1839年）。龚自珍四月辞官离开北京，一路南行至杭州，随后北返迎眷，沿途以绝句日记体写下三百一十五首。','Written throughout the Jihai year (1839) as a poetic travel diary after resigning his post in Beijing.',
      [[1829,'北京','中进士任礼部','Office in Beijing','道光九年中进士，呼吁“更法”并送别林则徐赴粤。','Passed the palace exam and urged institutional reform.'],
       [1839,'北京','辞官出都赋《其五》','Leaving Beijing','四月离京南归，作《己亥杂诗·其五》“落红不是无情物”。','Composed his fifth Jihai quatrain on leaving Beijing.'],
       [1840,'镇江京口','镇江赋《其一二五》','At Zhenjiang','1839年十月过镇江作“九州生气恃风雷”，随鸦片战争前夜合读。','Written in late 1839 at Zhenjiang, read with the 1840 crisis.',['1839年十月作 · 变局合读','Written late 1839, crisis context']],
       [1841,'丹阳','卒于云阳书院','Death in Danyang','道光二十一年八月暴卒于江苏丹阳。','Died suddenly in Danyang in 1841.']],
      [1839,'诗','己亥杂诗·其五','Jihai Poem No. 5','辞官出都本是失意之行，龚自珍却用“落红”与“春泥”完成反转：离开朝堂并非心灰意冷，化作春泥仍愿护持新生。二十八字把个人去留写出了开阔的代际担当。','Turning resignation into renewal, fallen blossoms become spring soil nourishing the next generation.',wiki('己亥雜詩'),'北京'],
      [1840,'诗','己亥杂诗·其一二五','Jihai Poem No. 125','鸦片战争爆发前一年，龚自珍在镇江一语道破嘉道朝野“万马齐喑”的沉寂，呼唤风雷震荡与不拘一格的变局人才。这首绝句后来成为整个近代改革浪潮反复引用的宣言。','On the eve of the Opium War, Gong diagnosed an empire’s eerie silence and pleaded for storm and unorthodox talent.',wiki('己亥雜詩'),'镇江京口']);
    life('weiyuan','魏源','Wei Yuan','qing',1794,1857,'字默深 · 邵阳人','Geographer and statecraft thinker',['魏默深'],486,wiki('海國圖誌'),{source:'Wei_Yuan.png',ext:'png',crop:[255,85,200,658,991]},
      '魏源是湖南邵阳人，嘉道经世致用思潮的核心人物，早年佐贺长龄辑《皇朝经世文编》，协助陶澍推行海运与票盐改革。鸦片战争爆发后受好友林则徐托付，在扬州据《四洲志》等译料编成《海国图志》，系统介绍世界地理与西洋船炮，首倡“师夷长技以制夷”。',
      'A leading statecraft thinker from Hunan who compiled Illustrated Treatise on the Maritime Kingdoms in Yangzhou from Lin Zexu’s translations, introducing world geography and urging China to learn Western technology.',
      '《海国图志》在东亚产生了什么影响？','该书自1843年初刊五十卷扩至百卷，不仅启发晚清洋务自强，1850年代传入日本后更被多次翻刻，深刻影响了幕末维新志士的世界观。','Expanded to 100 chapters, it influenced both China’s Self-Strengthening Movement and late-Tokugawa reformers in Japan.',
      [[1826,'扬州城','辑《皇朝经世文编》','Statecraft anthology','协助筹划漕运海运与两淮票盐改革。','Assisted grain-transport and salt reforms in Jiangsu.'],
       [1843,'扬州城','初刊《海国图志》','Haiguo Tuzhi published','据林则徐所赠《四洲志》成书，首倡“师夷长技以制夷”。','Published his landmark world geography in Yangzhou in 1843.'],
       [1857,'杭州城','病逝杭州','Death in Hangzhou','咸丰七年卒于杭州东园僧舍。','Died in Hangzhou in 1857.']],
      [1843,'政','海国图志：从天朝天下观到万国舆图','From Tianxia to world geography','《海国图志》的真正突破不只在介绍轮船枪炮，而在于把五大洲各国的疆域、政制与商贸并列于同一套世界地图中。魏源提出“师夷长技以制夷”，标志着中国士人开始主动正视近代世界秩序。','Beyond ships and cannon, Wei Yuan placed continents and foreign polities side by side on modern maps, inaugurating China’s global awakening.',wiki('海國圖誌')]);
    life('fengzicai','冯子材','Feng Zicai','qing',1818,1903,'字南干 · 钦州人','Hero of Zhennan Pass',['冯萃亭'],459,459,print('Feng_Zicai.jpg',78,12,92,253,380),
      '冯子材是广东钦州（今属广西）人，行伍出身，历任广西提督。1885年中法战争危急之际，清廷起用已退隐在乡的近七旬老将冯子材帮办广西军务。他在镇南关前筑长墙御敌，三月亲执长矛率两子跃出战壕冲锋，大破法军并收复谅山，取得晚清对外战争中罕见的陆战大捷。',
      'Called out of retirement at nearly seventy during the Sino-French War, General Feng Zicai built a defensive wall at Zhennan Pass and personally led a spear charge in March 1885 that routed French forces.',
      '镇南关大捷后为何仍签了《中法新约》？','虽然前线大捷并直接导致法国茹费理内阁倒台，但清廷主和派担心战事扩大及沿海受袭，旋即下令停战撤军并签约，留下“不败而败”的近代悲叹。','Though victory toppled the French cabinet in Paris, Beijing’s peace faction feared coastal escalation and halted the advance.',
      [[1862,'镇江京口','镇守江防','Jiangsu command','早年转战江南，后升广西提督。','Commanded river defences before serving in Guangxi.'],
       [1885,'镇南关','镇南关大捷','Battle of Zhennan Pass','年近七旬跃出长墙亲冒矢石，大破法军克谅山。','Led a decisive charge at Zhennan Pass in March 1885.'],
       [1903,'钦州','卒于故里','Death in Qinzhou','光绪二十九年病卒，年八十六。','Died in Qinzhou aged eighty-five.']],
      [1885,'史','镇南关长墙：老将亲征与外交转折','The trench wall at Zhennan Pass','面对配备后膛枪炮的法军，冯子材在关前隘口深沟高垒、以近战短兵破敌火网。然而前线将士浴血收复谅山的消息尚未传遍天下，朝廷的停战撤兵电报已先一步抵达南疆。','Using entrenchments to neutralize French firepower, Feng won on the battlefield only to be halted by telegraphed orders from Beijing.']);

    path('维新与变法 · 甲午之后的救亡图存','Reform & survival after 1895','《马关条约》的震荡把变法推上历史前台：康有为、梁启超奔走公车上书与《时务报》，谭嗣同在菜市口以鲜血警世，严复在天津译出《天演论》。','Shocked by defeat in 1895, Kang Youwei, Liang Qichao, Tan Sitong and Yan Fu reshaped political thought.');
    life('kangyouwei','康有为','Kang Youwei','qing',1858,1927,'字广厦 · 南海先生','Leader of the 1898 Reform',['康南海'],wref('康有为','康有为'),464,print('Kang_Yu-wei_cph.3a45114.jpg',310,115,360,960,1242),
      '康有为是广东南海人，1891年在广州设万木草堂讲学，著《新学伪经考》《孔子改制考》托古改制。1895年《马关条约》签字之际在北京发起“公车上书”，1898年获光绪帝召见主持百日维新。政变后流亡海外十六年，组建保皇会，民国后仍坚持尊孔复辟立场，1927年卒于青岛。',
      'A Cantonese scholar who taught at Wanmu Caotang, organized the 1895 exam-candidates’ petition, and led Emperor Guangxu’s 1898 Hundred Days’ Reform before spending sixteen years in exile.',
      '康有为的一生为何前后评价悬殊？','1895至1898年他站在中国制度维新的最前沿；但辛亥革命后他反对共和并参与1917年张勋复辟，昔日维新先驱反成时代保守派，折射出近代变革的疾速。','A bold institutional reformer in 1898, he later opposed republicanism and backed the 1917 Manchu restoration attempt.',
      [[1891,'广州万木草堂','设万木草堂讲学','Wanmu Caotang','在广州授徒讲学，梁启超等拜门。','Taught reformist thought to Liang Qichao and others in Guangzhou.'],
       [1895,'北京','发起公车上书','1895 petition','借会试举人联名上书拒签《马关条约》、请求变法。','Organized scholars’ protest against the Treaty of Shimonoseki.'],
       [1898,'北京','主持戊戌维新','Hundred Days’ Reform','获光绪帝召见推行百日新政，九月政变出亡海外。','Guided the 1898 reforms before fleeing into exile.']],
      [1898,'政','百日维新：从万木草堂到颐和园召见','From Guangzhou academy to the throne','1898年夏，光绪帝在颐和园召见康有为两个多小时，随后一百零三天内连发百余道变法上谕，涉及科举、学校、铁路与官制。然而急切革旧触动庞大守旧利益，九月政变令这场自上而下的改良戛然而止。','In 103 days over a hundred reform edicts poured from the throne—until conservative backlash halted the movement in September.']);
    life('liangqichao','梁启超','Liang Qichao','roc',1873,1929,'字卓如 · 任公','Journalist, reformer and historian',['梁任公','饮冰室主人'],wref('梁启超','梁启超'),wiki('少年中國說'),print('Liang_Qichao_portrait.jpg',210,165,480,899,1055),
      '梁启超是广东新会人，康有为高足。1896年在上海主笔《时务报》，1898年参与戊戌维新，政变后流亡日本创办《清议报》《新民丛报》，撰《少年中国说》以奔放“新民体”文章影响整代青年。民国后历任司法、财政总长，晚年退出政坛执教清华国学研究院，撰《中国历史研究法》，1929年卒于北京。',
      'Kang Youwei’s brilliant disciple whose Shanghai and exile journalism—especially Young China—inspired generations. Later a Republican cabinet minister and Tsinghua professor who modernized Chinese historiography.',
      '“中华民族”一词与梁启超有关吗？','是的。1902年梁启超在《论中国学术思想变迁之大势》等文中首次系统使用“中华民族”概念，把近代民族国家意识带入汉语公共讨论。','In 1902 Liang pioneered the modern concept of the ‘Chinese nation’ (Zhonghua minzu) in public discourse.',
      [[1896,'上海','主笔《时务报》','Editing Shiwubao','在上海创办并主笔维新喉舌，风靡海内。','Edited the influential reform journal Shiwubao in Shanghai.'],
       [1898,'北京','参与戊戌变法','1898 Reform','主办京师译书局，政变后流亡日本撰《少年中国说》。','Served in the 1898 reforms before fleeing to Japan.'],
       [1925,'北京清华园','执教清华国学院','Tsinghua Institute','与王国维等同任四大导师，深耕史学与清代学术史。','Taught modern historiography at Tsinghua’s National Studies Institute.']],
      [1896,'文','新民体与《少年中国说》的笔锋','The journalism that moved a generation','从上海《时务报》到流亡日本写下“故今日之责任，不在他人，而全在我少年”，梁启超打破传统古文藩篱，把报刊评论写得笔锋常带情感，成为晚清民初最具号召力的公共知识分子。','Breaking classical prose conventions, Liang’s passionate journalism made newspapers the decisive arena of modern Chinese public opinion.',wiki('少年中國說')]);
    life('tansitong','谭嗣同','Tan Sitong','qing',1865,1898,'字复生 · 号壮飞','Martyr of the 1898 Reform',['谭复生'],464,wiki('獄中題壁'),print('Tansitong.jpg',125,30,130,369,770),
      '谭嗣同是湖南浏阳人，早年游历西北与东南十余省，著《仁学》猛烈抨击君主专制与三纲名教。1898年入京任军机章京参预新政。九月戊戌政变爆发，友人劝他东渡日本，他直言“各国变法，无不从流血而成”，毅然留京被捕，于刑部狱中题壁绝句，九月二十八日就义北京菜市口，年三十三。',
      'A Hunan thinker whose Renxue challenged autocracy and rigid hierarchy. Serving in the 1898 reform, he refused to escape after the coup, writing his famous prison quatrain before execution at Caishikou aged thirty-three.',
      '“去留肝胆两昆仑”的“两昆仑”指谁？','历来有康有为与大刀王五、康有为与梁启超等多种解读，梁启超注称一指走避海外者、一指留京赴死者，意在托付未竟之志。','Scholars interpret the ‘two Kunluns’ variously—often as those who went into exile to carry on and those who stayed to die.',
      [[1897,'长沙城','筹办湖南时务学堂','Shiwu Academy in Changsha','与黄遵宪、梁启超在湖南推行维新新政。','Helped launch modern academies and newspapers in Hunan.'],
       [1898,'北京','任军机章京参新政','1898 Reform council','光绪帝擢为四品卿衔军机章京，主持维新诏令。','Served on the Grand Council staff during the Hundred Days.'],
       [1898,'北京菜市口','狱中题壁与就义','Execution at Caishikou','拒绝出逃，九月二十八日与戊戌六君子同殉难。','Refused flight and was executed at Caishikou in September 1898.']],
      [1898,'诗','狱中题壁','Written on the Prison Wall','前两句借东汉党锢中张俭流亡与杜根忍死待时分写走避与留守，后两句“我自横刀向天笑，去留肝胆两昆仑”把赴死升华为坦然托付。二十八字既是绝命辞，也是近代中国最早的维新宣言之一。','Invoking Han-dynasty parallels for exile and endurance, Tan’s closing couplet turned execution into a fearless pledge for future reform.',wiki('獄中題壁'),'北京菜市口']);
    life('yanfu','严复','Yan Fu','roc',1854,1921,'字又陵 · 几道','Translator of Western classics',['严几道'],wref('严复','严复'),wiki('天演論'),print('Yan_fu.jpg',30,35,320,380,500),
      '严复是福建侯官（今福州）人，早年考入福州船政学堂并赴英国格林威治海军学院留学，归国后长期主持天津北洋水师学堂。甲午战败后发表《原强》《救亡决论》，1898年刊行译作《天演论》，继译《原富》《法意》等八部西学名著，提出“信、达、雅”翻译标准，1912年出任北京大学首任校长。',
      'Trained at the Royal Naval College in Greenwich and long head of the Beiyang Naval Academy in Tianjin, Yan Fu’s 1898 translation of Huxley’s Evolution and Ethics transformed Chinese thought before he became Peking University’s first president in 1912.',
      '《天演论》是逐字直译赫胥黎原著吗？','严复采用雅驯古文意译并加入大量按语，借赫胥黎演说阐发斯宾塞社会演进观，把“物竞天择，适者生存”化作警醒国人自强保种的危机宣言。','Rather than a literal rendering, Yan adapted Huxley into classical prose with extensive commentaries urging national self-strengthening.',
      [[1880,'天津','主持北洋水师学堂','Beiyang Naval Academy','自英国留学归来，在天津执掌海军教育二十年。','Headed naval education in Tianjin for two decades after studying in Britain.'],
       [1898,'天津','刊行《天演论》','Tianyanlun published','在天津正式出版《天演论》，“物竞天择”震动全国。','Published Evolution and Ethics in Tianjin in 1898.'],
       [1912,'北京大学红楼','任北京大学首任校长','First President of PKU','京师大学堂改称北京大学，严复出任首任校长。','Became the first president of renamed Peking University in 1912.']],
      [1898,'文','天演论：物竞天择与“信达雅”','Evolution and the art of translation','1898年《天演论》问世后，从胡适（原名嗣穈，改名“适之”即取自“适者生存”）到青年鲁迅，无数读书人第一次在演化论的尺度下重新审视国家存亡。严复的译例言更奠定了中国近代翻译理论的基石。','Tianyanlun reshaped an entire generation—even inspiring Hu Shih’s adopted name—while its preface defined modern Chinese translation theory.',wiki('天演論')]);

    path('实业、铁路与新学 · 近代中国的制度转型','Railways, universities & scholarship','詹天佑用八达岭“人字形”铁轨回应外国质疑，蔡元培把京师大学堂改造成思想自由的现代大学，王国维则在甲骨文与诗词之间架起新旧学术之桥。','Engineering independence at Badaling, academic freedom at Peking University, and new historical methods at Tsinghua.');
    life('zhantianyou','詹天佑','Zhan Tianyou','roc',1861,1919,'字眷诚 · 中国铁路之父','Chief engineer of Jingzhang Railway',['Jeme Tien Yow'],wref('詹天佑','詹天佑'),'https://zh.wikipedia.org/wiki/%E4%BA%AC%E5%BC%A0%E9%93%81%E8%B7%AF',print('1918年詹天佑.jpg',55,50,175,273,374),
      '詹天佑祖籍安徽婺源、生于广东南海，1872年作为首批留美幼童赴美，毕业于耶鲁大学土木工程系。归国后参与修建津芦、关内外等铁路，1905至1909年主持设计建造京张铁路，创青龙桥“人字形”折返线与竖井法开凿八达岭隧道，提前两年全线通车，1919年积劳病逝汉口。',
      'One of the first boys sent to study in the United States in 1872 and a Yale civil engineering graduate, Zhan Tianyou designed and built the 1905–1909 Beijing–Zhangjiakou Railway wholly with Chinese engineers.',
      '青龙桥“人字形”线路解决什么难题？','八达岭山势陡峭，单靠直爬坡度远超当时蒸汽机车牵引力；詹天佑设前后两台机车推拉、在青龙桥折返爬升，大幅降低了坡度与隧道工程造价。','The switchback with push-pull locomotives conquered Badaling’s steep gradient while slashing excavation costs.',
      [[1872,'上海','首批留美幼童放洋','First overseas cohort','十二岁随容闳主持的留美幼童自上海启程，后入耶鲁大学。','Departed Shanghai at twelve for schooling in the United States and Yale.'],
       [1909,'八达岭青龙桥','京张铁路全线通车','Jingzhang Railway opens','提前两年完工，以“人字形”线与八达岭隧道闻名中外。','Completed the Beijing–Zhangjiakou line ahead of schedule in 1909.'],
       [1919,'武昌城','卒于汉口','Death in Hankou','主持粤汉、川汉铁路督办期间病逝于汉口。','Died in Hankou in 1919 while directing trunk railway projects.']],
      [1909,'科','八达岭“人字形”：中国自主铁路的起点','The Badaling switchback','1905年清廷决定自修京张铁路时，外媒曾嘲讽“能修此路的中国工程师尚未出生”。詹天佑背着标杆踏勘险峰，用竖井对挖法打通八达岭隧道，1909年全线通车不仅省下数十万两经费，更树立了近代中国工程自信。','Mocked by foreign papers as impossible for Chinese engineers, Zhan’s switchback and shaft-dug tunnel opened two years early and under budget.']);
    life('caiyuanpei','蔡元培','Cai Yuanpei','roc',1868,1940,'字鹤卿 · 号孑民','Educator and PKU president',['蔡孑民'],wref('蔡元培','蔡元培'),wiki('就任北京大學校長之演說'),print('Cai_Yuanpei-loc-nodate-crop.jpg',125,18,345,553,662),
      '蔡元培是浙江山阴（今绍兴）人，光绪进士、翰林院编修，戊戌后弃官投身新教育并留学德国莱比锡大学。1912年任中华民国首任教育总长，1917年出任北京大学校长，推行“思想自由，兼容并包”与教授治校，使北大成为新文化运动与五四运动策源地；晚年创办中央研究院，1940年卒于香港。',
      'A Qing Hanlin scholar who studied in Leipzig, Cai Yuanpei became the Republic’s first Minister of Education in 1912 and transformed Peking University from 1917 through academic freedom and faculty governance.',
      '“兼容并包”在北大意味着什么？','北大同时聘请提倡白话文的陈独秀、胡适、李大钊，也保留拖着辫子的辜鸿铭与主守旧学的刘师培、黄侃，以学术造诣而非单一派别延揽师资。','Cai recruited radical reformers alongside staunch traditionalists, judging faculty by scholarship rather than ideological conformity.',
      [[1912,'南京城','任首任教育总长','First Education Minister','在南京临时政府主持制定民国新学制，提倡美育。','Framed modern Republican education policy in Nanjing in 1912.'],
       [1917,'北京大学红楼','掌校北大倡导兼容并包','President of Peking Univ.','发表就职演说，重塑大学精神，汇聚新文化名师。','Transformed Peking University under academic freedom from 1917.'],
       [1940,'香港','病逝香港','Death in Hong Kong','晚年主持中央研究院并投身抗日救亡，1940年卒。','Died in Hong Kong in 1940 after founding Academia Sinica.']],
      [1917,'政','思想自由，兼容并包：现代大学的诞生','Birth of the modern Chinese university','1917年蔡元培走进积习甚深的北京大学，第一场演说便直言“大学者，研究高深学问者也”，反对把学校当作做官发财的阶梯。在他护持下，不同学术流派在红楼自由论辩，塑造了中国现代大学的典范。','Telling students that a university existed for scholarship rather than climbing official ladders, Cai turned Peking University into modern China’s intellectual beacon.',wiki('就任北京大學校長之演說')]);
    life('wangguowei','王国维','Wang Guowei','roc',1877,1927,'字静安 · 号观堂','Scholar of oracle bones and poetics',['王静安','王观堂'],wref('王国维','王国维'),wiki('人間詞話'),print('王國維.jpg',220,120,540,960,1290),
      '王国维是浙江海宁人，早年入上海《时务报》馆，留学日本并研习康德、叔本华哲学，著《红楼梦评论》《人间词话》《宋元戏曲考》开创近代文艺美学与戏曲史研究。辛亥后转攻甲骨文与金文，提出地下新材料与纸上文献互证的“二重证据法”，1925年任清华国学研究院导师，1927年自沉颐和园昆明湖。',
      'A pioneering bridge between classical scholarship and modern humanities, Wang Guowei wrote Renjian Cihua, founded Chinese drama history, and applied oracle bones to Shang history before his death at the Summer Palace in 1927.',
      '什么是王国维提出的“二重证据法”？','1925年在清华讲授《古史新证》时，他主张把新出土的甲骨、金文、简牍等“地下之新材料”与传世古籍“纸上之材料”互相印证，奠定了现代中国古史研究方法。','His 1925 ‘dual-evidence method’ cross-checks newly excavated oracle bones and inscriptions against transmitted classical texts.',
      [[1908,'北京','撰《人间词话》','Renjian Cihua','提出“境界说”与古今成大事业者三境界。','Authored Renjian Cihua in Beijing around 1908.'],
       [1925,'北京清华园','任清华国学院导师','Tsinghua Institute','讲授《古史新证》，系统阐发“二重证据法”。','Taught his dual-evidence historical method at Tsinghua in 1925.'],
       [1927,'北京清华园','自沉昆明湖','Death at Kunming Lake','1927年6月2日于颐和园鱼藻轩投水辞世，年五十。','Died at the Summer Palace’s Kunming Lake in June 1927.']],
      [1925,'文','二重证据法：从纸上文献到地下甲骨','Dual evidence: texts and oracle bones','1917至1925年间，王国维利用安阳殷墟甲骨卜辞印证了《史记·殷本纪》商王世系，打破疑古派全盘否定先秦文献的困局。他在清华园留下的治学方法，至今仍是历史与考古研究的基本准则。','By verifying the Shang king list in Sima Qian’s Shiji against Anyang oracle bones, Wang established the cornerstone of modern Chinese historiography.']);

    path('新声与呐喊 · 现代文学与白话启蒙','New Youth & vernacular literature','陈独秀在上海创办《新青年》，胡适倡言白话文学改良，鲁迅以《狂人日记》与上海十年杂文直面国民灵魂。','How New Youth, vernacular reform and Lu Xun’s fiction forged modern Chinese literature.');
    life('chenduxiu','陈独秀','Chen Duxiu','roc',1879,1942,'字仲甫 · 怀宁人','Founder of New Youth',['陈仲甫'],wref('陈独秀','陈独秀'),wiki('敬告青年'),print('Chen_Duxiu4.jpg',95,85,290,485,678),
      '陈独秀是安徽怀宁（今安庆）人，早年留学日本参与反清革命。1915年在上海创办《青年杂志》（后改名《新青年》），发表《敬告青年》高举民主与科学大旗；1917年任北京大学文科学长，成为新文化运动与五四运动的核心领袖之一，后参与创建中国共产党，晚年客居四川江津，1942年病逝。',
      'Founder of New Youth in Shanghai in 1915 and Dean of Letters at Peking University from 1917, Chen Duxiu galvanized the New Culture Movement with his call for democracy and science before co-founding the CCP.',
      '“德先生”与“赛先生”出处在哪里？','1919年1月陈独秀在《新青年·本志罪案之答辩书》中正式将 Democracy 与 Science 音译并称“德先生”“赛先生”，成为五四时期最具标志性的启蒙口号。','In January 1919 Chen famously personified Democracy and Science as ‘Mr. De’ and ‘Mr. Sai’ in New Youth.',
      [[1915,'上海','创办《青年杂志》','Founding New Youth','9月在上海创刊并撰发刊词《敬告青年》。','Launched Youth Magazine (New Youth) in Shanghai in 1915.'],
       [1917,'北京大学红楼','任北大文科学长','Dean of Letters at PKU','应蔡元培之邀北上，将《新青年》迁入北京。','Moved New Youth’s editorial center to Peking University in 1917.'],
       [1942,'重庆府城','晚年病逝江津','Death in Jiangjin','1942年5月卒于今重庆江津，终年六十三。','Died in Jiangjin (near Chongqing) in 1942.']],
      [1915,'文','敬告青年：从上海弄堂吹起的启蒙风','Call to Youth from Shanghai','1915年秋上海法租界里创刊的《青年杂志》起初印数寥寥，却以《敬告青年》六条呼吁击中了民国初年复辟乱象下的青年苦闷：自主的、进步的、进取的、世界的、实利的、科学的。','Issued from a Shanghai lane in 1915, Chen’s six appeals to youth challenged political stagnation and launched the New Culture era.',wiki('敬告青年')]);
    life('hushi','胡适','Hu Shih','roc',1891,1962,'字适之 · 绩溪人','Leader of vernacular Chinese',['胡适之'],wref('胡适','胡适'),wiki('文學改良芻議'),print('Hu_Shih_1960_color_Crop.jpg',15,20,315,345,518),
      '胡适祖籍安徽绩溪、生于上海，1910年考取庚款留美，入康奈尔大学与哥伦比亚大学师从杜威。1917年在《新青年》发表《文学改良刍议》首倡白话文运动，归国执教北京大学，著《中国哲学史大纲》《红楼梦考证》引入现代实证考据，历任驻美大使、北京大学校长与中央研究院院长，1962年卒于台北。',
      'Educated at Cornell and Columbia under John Dewey, Hu Shih ignited China’s vernacular language revolution with his 1917 essay in New Youth and later served as ambassador to the United States and president of Peking University.',
      '胡适为什么主张用白话取代文言？','他认为文言已成脱离口语的“死文字”，只有以活的日常白话写作，才能让现代科学、文学与公共教育真正普及到普通国民。','He argued classical Chinese had become detached from living speech; vernacular prose was essential for mass literacy and modern literature.',
      [[1917,'上海','发表《文学改良刍议》','Literary Reform essay','《新青年》刊出此文，倡“须言之有物、不避俗字俗语”。','Published his vernacular manifesto in New Youth in 1917.'],
       [1917,'北京大学红楼','执教北大倡新诗','Teaching at PKU','归国任北大教授，出版中国首部白话新诗集《尝试集》。','Joined Peking University and pioneered modern vernacular poetry.'],
       [1946,'北京大学红楼','出任北京大学校长','President of PKU','抗战胜利后返北平掌校，1962年卒于台北。','Returned as president of Peking University in 1946.']],
      [1917,'文','文学改良刍议：让汉语回到活的口语','Returning literature to living speech','胡适在留美期间寄回上海的这篇文章，用温和商榷的语气提出“八不主义”，却掀起了两千年来汉语书写体系最深刻的一次变革——现代散文、小说、报刊与教科书由此全面步入白话时代。','Written in a modest, persuasive tone from America, Hu’s eight proposals reshaped two millennia of Chinese written prose into modern vernacular.',wiki('文學改良芻議'),'上海']);
    life('zhoushuren','鲁迅','Lu Xun','roc',1881,1936,'原名周树人 · 字豫才','Founder of modern Chinese literature',['周树人','周豫才'],wref('鲁迅','鲁迅'),wiki('吶喊/自序'),print('LuXun1930.jpg',220,40,560,960,1281),
      '鲁迅原名周树人，浙江绍兴人。早年东渡日本学医，1903年作《自题小像》，因“幻灯片事件”决意弃医从文。1918年在《新青年》发表《狂人日记》，继作《阿Q正传》《孔乙己》《药》《朝花夕拾》《野草》，奠定中国现代文学基石。1927年定居上海虹口，以犀利杂文与木刻运动投身时代抗争，1936年病逝上海。',
      'Born Zhou Shuren in Shaoxing, Lu Xun abandoned medical studies in Japan to heal the national spirit through literature. His 1918 A Madman’s Diary, The True Story of Ah Q, and Shanghai essays define modern Chinese writing.',
      '《自题小像》写于哪里？为什么图上标在东京/上海方向？','此诗1903年作于日本东京留学期间，后于1931年在上海手书赠友人许寿裳；境内底图以早年故乡绍兴与留日东渡口岸为阅读背景，不把东京标在国内。','Composed in Tokyo in 1903 and brushed again in Shanghai in 1931; the map anchors his early life in Shaoxing and Shanghai without placing Tokyo inside China.',
      [[1903,'绍兴','东渡留日与《自题小像》','Self-Portrait poem','1903年留日东京作此诗，以故乡绍兴标故园背景。','Wrote his 1903 Self-Portrait poem in Tokyo; Shaoxing marks his homeland.',['1903年东京作 · 故园合读','Written in Tokyo, 1903; homeland context']],
       [1918,'北京大学红楼','发表《狂人日记》','A Madman’s Diary','5月刊于《新青年》，并在北大讲授《中国小说史略》。','Published A Madman’s Diary in May 1918 and taught at PKU.'],
       [1927,'上海','定居上海虹口','Final decade in Shanghai','1927至1936年居上海，写下大量杂文并倡导新兴木刻运动。','Spent his final nine years in Shanghai until his death in 1936.']],
      [1903,'诗','自题小像','Inscribed on My Portrait','二十二岁的青年剪去辫发留影，写下“风雨如磐暗故园”。明知寒星微弱、故园沉暗，仍决意“我以我血荐轩辕”，这二十八字预演了鲁迅此后三十余年弃医从文、横眉冷对的一生。','Written at twenty-two after cutting his queue in Tokyo, twenty-eight words foreshadowed a lifetime devoted to awakening his homeland.',wiki('自題小像')],
      [1918,'文','狂人日记：从铁屋子中发出的第一声呐喊','A Madman’s Diary and the iron house','1918年发表的《狂人日记》是第一篇彻底用白话写成的现代小说。鲁迅在《呐喊》自序中把沉睡的旧社会比作绝无窗户的铁屋子，而狂人从满页“仁义道德”缝隙中看出的两个字，成了五四新文学最震撼的开篇。','Comparing traditional society to a windowless iron house, Lu Xun’s first vernacular story opened modern Chinese fiction with unforgettable force.',wiki('吶喊/自序')]);
  }

  // XXI. Republican science, industry, Southwest Associated University, and Anti-Japanese War heroes.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,minguo:true,
    title:['民国科学、实业与抗战烽火','Republican science, industry & wartime defence']});
  {
    const wref=(label,page)=>[label,'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page)];
    const wurl=page=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page);
    const life=(id,zh,en,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,...chapters)=>{
      const make=([year,kind,title,titleEn,body,bodyEn,ref,site])=>{
        const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
        return [year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,ref,site];
      };
      const [title,link]=vol;
      person(id,zh,en,'roc',[start,end],style,english,aliases,link,title,extra,
        biog,summary,q,answer,answerEn,portrait,events,make(chapters[0]));
      for(const c of chapters.slice(1))addChapter(id,make(c));
    };
    Object.assign(places,{
      南京:['Nanjing',118.80,32.05],南通:['Nantong',120.89,31.98],塘沽:['Tanggu, Tianjin',117.65,39.02],四川五通桥:['Wutongqiao, Sichuan',103.82,29.40],
      杭州钱塘江:['Qiantang River, Hangzhou',120.13,30.19],武汉:['Wuhan',114.31,30.58],
      江西庐山:['Mount Lu, Jiangxi',115.99,29.56],贵州湄潭:['Meitan, Guizhou',107.47,27.77],
      五台山佛光寺:['Foguang Temple, Wutai',113.39,38.87],宜宾李庄:['Lizhuang, Yibin',104.80,28.81],
      昆明西南联大:['Kunming (Southwest Associated Univ.)',102.70,25.06],
      山东临沂:['Linyi, Shandong',118.35,35.10],湖北宜城:['Yicheng, Hubei',112.26,31.72],
      山西左权:['Zuoquan (Liaoxian), Shanxi',113.38,37.08],广西昆仑关:['Kunlun Pass, Guangxi',108.72,22.98],
      云南畹町:['Wanding, Yunnan (Burma Road)',98.07,24.08]
    });

    path('实业救国与大桥化工 · 现代工业奠基','Industry, bridges & chemistry (1895–1949)','张謇在南通以实业与教育营建近代模范城，侯德榜在塘沽与五通桥打破西洋制碱垄断，茅以升在杭州钱塘江筑起中国首座现代双层大桥。','Zhang Jian’s Nantong model city, Hou Debang’s soda-ash breakthrough, and Mao Yisheng’s Qiantang River Bridge.');
    life('zhangjian','张謇','Zhang Jian',1853,1926,'字季直 · 号啬庵 · 南通人','Industrialist & educator',['张季直'],wref('张謇','张謇'),wurl('南通博物苑'),print('Zhang_Jian.jpg',220,60,520,945,1192),
      '张謇是江苏海门（今属南通）人，光绪二十年（1894）恩科状元。甲午战败后毅然弃官返乡，提出“父教育、母实业”主张，在南通创办大生纱厂、通海垦牧公司、通州师范与我国第一座公共博物馆南通博物苑，成为近代实业救国与地方自治的典范。',
      'Top imperial exam graduate of 1894 who left office after the Sino-Japanese War to build Dasheng Cotton Mill, modern schools, and China’s first public museum in Nantong.',
      '南通博物苑为何在近代史上有特殊地位？','1905年张謇自费创办南通博物苑，集动植物标本、文物陈列与园林于一体，是中国人自主创办的第一座公共博物馆，比故宫博物院早二十年。','Founded by Zhang Jian in 1905, Nantong Museum was China’s first public museum established by Chinese initiative.',
      [[1895,'南通','筹办大生纱厂','Dasheng Cotton Mill','甲午战后回乡筹设大生纱厂，1899年投产，开近代民族轻工业先河。','Launched Dasheng Cotton Mill in Nantong after 1895.'],
       [1905,'南通','创办南通博物苑','Nantong Museum','创立中国首座公共博物馆，配套建设师范、农校与近代城建。','Founded China’s first public museum in Nantong in 1905.'],
       [1926,'南通','病逝南通','Death in Nantong','1926年8月卒于南通，年七十四。','Died in Nantong in August 1926.']],
      [1905,'政','南通博物苑与大生纱厂：状元办实业与近代第一城','The scholar-industrialist and China’s first museum','在晚清士大夫仍视商工为末业之时，状元张謇以“棉铁主义”扎根桑梓，把纱厂利润持续投入学校、医院、气象台与博物苑。南通由此成为二十世纪初中国最具系统性的近代城市实验。','Reinvesting cotton-mill profits into schools, hospitals and China’s first museum, Zhang turned Nantong into a model of modern civic development.',wurl('南通博物苑')]);
    life('houdebang','侯德榜','Hou Debang',1890,1974,'字致本 · 闽侯人 · 化工先驱','Pioneer of Chinese chemical engineering',['侯致本'],wref('侯德榜','侯德榜'),wurl('侯氏制碱法'),print('侯德榜院士.jpg',120,20,240,496,684),
      '侯德榜是福建闽侯（今福州）人，早年考入清华留美，获哥伦比亚大学化学工程博士学位。1921年受范旭东之邀回国任塘沽永利碱厂总工程师，1926年产“红三角”牌纯碱获费城世博会金奖；1933年用英文出版《纯碱制造》公开索尔维法技术秘密；抗战入川后在五通桥创立“侯氏制碱法”，享誉世界化工史。',
      'Columbia-trained chemical engineer who built Yongli Soda Works in Tanggu, published Manufacture of Soda in 1933, and invented the revolutionary Hou Process in wartime Sichuan in 1943.',
      '“侯氏制碱法”相比旧工艺突破在哪里？','传统索尔维法食盐利用率仅约70%且副产废液氯化钙；侯氏联合制碱法将制碱与合成氨结合，使食盐利用率提升至96%以上，并同时副产农用氮肥氯化铵。','Combining soda-ash production with synthetic ammonia raised salt utilization above 96% and replaced waste with ammonium chloride fertilizer.',
      [[1926,'塘沽','永利产“红三角”纯碱','Red Triangle soda ash','在天津塘沽攻克索尔维制碱技术难关，获费城万国博览会金奖。','Produced award-winning Red Triangle soda ash in Tanggu in 1926.'],
       [1943,'四川五通桥','创立“侯氏制碱法”','The Hou Process','抗战迁川后在乐山五通桥经数百次试验，建成联合制碱新工艺。','Perfected the combined alkali-ammonia Hou Process in Sichuan in 1943.'],
       [1974,'北京','病逝北京','Death in Beijing','新中国成立后任化工部副部长，1974年卒于北京。','Served as Vice Minister of Chemical Industry and died in Beijing in 1974.']],
      [1943,'政','侯氏制碱法：抗战后方的化工突围','Chemical breakthrough in wartime Sichuan','抗战爆发后塘沽与南京厂区相继陷落，侯德榜率技术骨干西迁四川五通桥。在缺乏进口设备与低品位井盐的艰苦条件下，他另辟蹊径发明联合制碱法，让中国化工首次站上世界技术前沿。','Driven inland by war, Hou overcame poor local brine and equipment shortages in Sichuan to invent an alkali process adopted worldwide.',wurl('侯氏制碱法')]);
    life('maoyisheng','茅以升','Mao Yisheng',1896,1989,'字唐臣 · 镇江人 · 桥梁专家','Father of modern Chinese bridge engineering',['茅唐臣'],wref('茅以升','茅以升'),wurl('钱塘江大桥'),print('茅以昇院士.jpg',110,20,380,600,800),
      '茅以升是江苏镇江人，卡内基理工学院首位工学博士。1933年受命主持设计建造钱塘江大桥，以射水法、沉箱法与浮运法攻克钱塘涌潮与深层流沙难题，1937年9月建成中国首座现代化双层铁路公路两用桥。同年12月为阻日军南下亲手布药炸桥，抗战胜利后主持修复，并参与武汉长江大桥建设。',
      'Carnegie Tech’s first engineering PhD who designed and built the Qiantang River Bridge in 1937—China’s first modern double-deck road-rail bridge—before reluctantly blowing it up to slow the Japanese advance.',
      '钱塘江大桥为何建成不到三个月就炸毁了？','1937年9月26日铁路桥先通车后，日军迅速逼近杭州；茅以升早在建桥时便依国防要求在14号桥墩预留炸药洞，12月23日掩护大量军民撤离后含泪引爆，并写下“抗战必胜，此桥必复”。','Built with demolition chambers for defence, the bridge was blown up on 23 December 1937 after evacuating refugees and troops; Mao vowed to rebuild it after victory.',
      [[1937,'杭州钱塘江','钱塘江大桥通车与炸桥','Qiantang River Bridge','9月建成通车，12月23日为阻日军南下奉命炸毁，1948年修复。','Completed the Qiantang Bridge in Sept 1937 and demolished it in Dec to halt the invasion.'],
       [1953,'武汉','参建武汉长江大桥','Wuhan Yangtze Bridge','任武汉长江大桥技术顾问委员会主任委员，推动万里长江第一桥建成。','Chaired the technical advisory committee for the Wuhan Yangtze River Bridge.'],
       [1989,'北京','卒于北京','Death in Beijing','1989年11月卒于北京，享年九十三岁。','Died in Beijing in 1989 aged ninety-three.']],
      [1937,'史','钱塘江大桥：九月通车与十二月含泪炸桥','Building and demolishing Qiantang Bridge','钱塘江潮涌流急、地质松软，外国工程师曾断言“难于架桥”。茅以升历时两年半攻克难关，却在大桥通车第八十九天亲手引爆炸药。从设计时预埋爆破点到战后复建，这座桥浓缩了近代中国工程师的家国担当。','Built in 30 months against tidal bores and shifting silt, then blown up 89 days after opening, the bridge embodied wartime sacrifice and engineering mastery.',wurl('钱塘江大桥')]);

    path('格致山河与古建测绘 · 地质、气象与营造','Earth sciences & architectural heritage (1920–1955)','李四光在庐山勘定冰川并创立地质力学，竺可桢率浙大西迁贵州湄潭，梁思成与林徽因在七七事变前夜于五台山佛光寺发现唐代木构大殿。','Li Siguang’s geology, Zhu Kezhen’s wartime university trek, and Liang Sicheng & Lin Huiyin’s discovery of Tang architecture at Foguang Temple.');
    life('lisiguang','李四光','Li Siguang',1889,1971,'原名仲揆 · 黄冈人 · 地质学家','Founder of geomechanics',['李仲揆'],wref('李四光','李四光'),wurl('李四光'),print('李四光委员长.jpg',55,15,250,363,484),
      '李四光是湖北黄冈人，早年留日加入同盟会，后赴英国伯明翰大学专攻地质学。1920年归国执教北京大学，创立地质力学理论体系；1934年在庐山等地证实中国东部存在第四纪冰川遗迹；新中国成立后任地质部部长，以新华夏构造体系理论指导全国石油与矿产普查，打破“中国贫油论”。',
      'Birmingham-trained geologist who founded geomechanics, identified Quaternary glacial traces at Mount Lu, and guided China’s post-1949 petroleum exploration.',
      '李四光怎样打破了“中国贫油论”？','近代西方学者曾以中国缺少海相沉积盆地断言中国贫油；李四光结合地质力学分析新华夏构造体系的沉降带，指出松辽、华北等陆相盆地蕴藏丰富油气，为大庆等油田发现指明方向。','Countering claims that China lacked marine oil basins, his geomechanical analysis pinpointed continental subsidence basins such as Songliao and North China.',
      [[1920,'北京大学红楼','执教北大地质系','Peking Univ. Geology','受蔡元培之邀任北大教授，创立蜓科化石鉴定标准与地质力学雏形。','Joined Peking University in 1920 to pioneer Chinese geology.'],
       [1934,'江西庐山','确认庐山第四纪冰川','Mount Lu glaciation','系统考察庐山等地地貌，发表中国东部第四纪冰川研究。','Documented Quaternary glacial traces on Mount Lu in 1934.'],
       [1952,'北京','出任地质部部长','Minister of Geology','领导全国地质普查与石油勘探，1971年卒于北京。','Led national geological surveys from 1952 until his death in 1971.']],
      [1934,'史','庐山第四纪冰川与地质力学奠基','Mount Lu glaciation and geomechanics','1930年代中国地质学尚处草创，李四光背着地质锤踏遍长江中下游山岭，在庐山谷地辨认出冰碛砾石与擦痕，引发国际地质界瞩目。他把大地构造与力学分析结合，为后来寻找战略资源打下根基。','Hammer in hand across the Yangtze hills, Li Siguang challenged foreign geological orthodoxy and laid the foundations of modern Chinese earth science.']);
    life('zhukezhen','竺可桢','Zhu Kezhen',1890,1974,'字藕舫 · 上虞人 · 气象与教育家','Founder of modern Chinese meteorology',['竺藕舫'],wref('竺可桢','竺可桢'),wurl('浙江大学西迁'),print('Zhu_Kezhen_01.jpg',20,10,260,300,394),
      '竺可桢是浙江上虞（今绍兴）人，哈佛大学气象学博士，中国近代气象学与地理学奠基人。1928年在南京筹建中央研究院气象研究所；1936年出任浙江大学校长，抗战爆发后率师生历时两年多西迁浙江建德、江西吉安泰和、广西宜山，终抵贵州遵义、湄潭坚持办学七年，被誉为“东方剑桥”；晚年著《中国近五千年来气候变迁的初步研究》。',
      'Harvard-trained meteorologist who built China’s weather service and led Zhejiang University on a 2,600-km wartime trek to Guizhou, earning acclaim as the “Cambridge of the East”.',
      '竺可桢西迁办学期间为何被李约瑟称为“东方剑桥”？','浙大在战火中辗转六省、迁徙五千里，却在贵州遵义与湄潭的祠堂古庙里保持了极高的科研与教学水准，培养出大批物理、数学与农林学者，1944年英国科学史家李约瑟考察后盛赞其为“东方剑桥”。','Despite a 2,600-km evacuation across six provinces, Zhejiang University maintained world-class research in Guizhou temples, impressing visiting historian Joseph Needham in 1944.',
      [[1928,'南京','筹建气象研究所','Institute of Meteorology','在南京北极阁建立中国现代气象观测与台风研究体系。','Established China’s modern meteorological institute in Nanjing in 1928.'],
       [1937,'杭州城','率浙大踏上西迁路','Westward trek begins','日军逼近杭州，11月率师生携图书仪器撤离，开启“文军长征”。','Led Zhejiang University’s evacuation from Hangzhou in November 1937.'],
       [1940,'贵州湄潭','遵义湄潭办学七年','Wartime campus in Meitan','定址遵义、湄潭，坚持“求是”校训，培养出大批现代科学栋梁。','Sustained teaching and research in Zunyi and Meitan from 1940 to 1946.']],
      [1940,'史','文军长征：浙大西迁遵义湄潭七年','The academic Long March to Meitan','面对日机轰炸与经费断绝，竺可桢在颠沛流离中不仅保全了浙大文脉，更每天坚持记下气象与物候日记。在湄潭清贫的古庙实验室里，中国科学家完成了世界级研究，诠释了“求是”二字的分量。','Amid air raids and poverty in Guizhou, Zhu preserved scholarship and kept daily phenological logs that later anchored his five-millennium climate history.',wurl('浙江大学西迁')]);
    life('liangsicheng','梁思成','Liang Sicheng',1901,1972,'广东新会人 · 梁启超长子','Founder of modern Chinese architecture',['梁公'],wref('梁思成','梁思成'),wurl('佛光寺'),print('步入晚年的梁思成.jpg',15,20,270,300,423),
      '梁思成是梁启超长子，宾夕法尼亚大学建筑学硕士，中国现代建筑学与古建筑保护奠基人。1931年加入中国营造学社，十余年间与林徽因等踏遍二百余县测绘两千余处古建；1937年7月在山西五台山佛光寺发现唐代木构大殿；抗战中避居四川李庄完成《中国建筑史》与英文《图像中国建筑史》，战后创办清华大学建筑系。',
      'Penn-trained architect and son of Liang Qichao who surveyed over 2,000 historic buildings, identified the Tang-dynasty Foguang Temple hall in 1937, and wrote A Pictorial History of Chinese Architecture in wartime Lizhuang.',
      '佛光寺东大殿的发现为什么轰动世界建筑史？','此前日本学者曾断言中国境内已无唐代木构建筑，欲看唐风只能去日本奈良；1937年梁思成与林徽因在佛光寺大殿梁架上找到“唐大中十一年（857年）”题记，以实物改写了东亚建筑史。','Japanese scholars had claimed no Tang timber halls survived in China; discovering the 857 CE inscription at Foguang Temple overturned that claim overnight.',
      [[1931,'北京','入中国营造学社','Society for Research in Chinese Architecture','赴河北蓟县独乐寺、山西应县木塔等地开启系统古建测绘。','Began nationwide surveys of historic Chinese timber architecture in 1931.'],
       [1937,'五台山佛光寺','发现唐代木构大殿','Foguang Temple discovery','7月初确认佛光寺东大殿建于唐大中十一年，数日后闻七七事变南撤。','Identified the 857 CE Tang hall days before the Marco Polo Bridge Incident.'],
       [1944,'宜宾李庄','撰《中国建筑史》','History of Chinese Architecture','在四川李庄克服病痛与物资匮乏，完成中国首部现代体例建筑通史。','Completed China’s first modern architectural history in wartime Lizhuang.']],
      [1937,'史','五台山佛光寺：七七事变前夜的唐代大殿','Finding a Tang hall on the eve of war','1937年盛夏，梁思成与林徽因骑驴穿行晋北山路，凭敦煌壁画线索寻到五台山深处的佛光寺。当手电光在蝙蝠栖息的大梁上照出“女弟子宁公遇”与唐大中十一年墨迹时，千年木构终于在战火降临前夕被写入人类建筑史册。','Guided by a Dunhuang mural, Liang and Lin found the 857 CE Tang timber hall in Shanxi just days before full-scale war engulfed North China.',wurl('佛光寺')]);
    life('linhuiyin','林徽因','Lin Huiyin',1904,1955,'原名徽音 · 闽侯人 · 建筑家与诗人','Architect and modernist poet',['林徽音'],wref('林徽因','林徽因'),wiki('你是人間的四月天'),print('Lin_Huiyin_portrait.jpg',140,160,520,804,1280),
      '林徽因祖籍福建闽侯、生于杭州，毕业于宾夕法尼亚大学美术系并选修建筑课程，是兼具诗才与工程视野的建筑学家。她与丈夫梁思成同为中国营造学社核心成员，冒酷暑严寒实地测绘晋陕古建并率先辨认出佛光寺唐代题记；抗战中在四川李庄重病卧床仍协助撰写建筑史；新中国成立后参与中华人民共和国国徽与人民英雄纪念碑浮雕设计。',
      'Penn-educated architect and poet who co-led historic building surveys with Liang Sicheng, spotted the Tang inscription at Foguang Temple, and later contributed to designing the national emblem and Monument to the People’s Heroes.',
      '林徽因仅是民国才女诗人吗？','绝非如此。她在建筑测绘与史学研究上与梁思成并肩同行：佛光寺唐代供养人像与梁架题记正是由她率先发现；晚年身患肺病仍投身景泰蓝工艺抢救与国徽、纪念碑设计，是现代中国杰出的女建筑学家。','Far more than a salon poet, she was a field-hardened architectural historian who spotted key inscriptions at Foguang Temple and helped design national monuments.',
      [[1934,'北京','发表《你是人间的四月天》','April Days poem','1934年4月刊于《学文》创刊号，以光影、微风与花开谱写现代抒情名篇。','Published her celebrated lyric poem in Beiping in April 1934.'],
       [1937,'五台山佛光寺','同测佛光寺唐代木构','Surveying Foguang Temple','率先发现大殿梁下“佛殿主女弟子宁公遇”题记并与经幢互证断代。','Spotted the key Tang-dynasty donor inscription inside Foguang Temple.'],
       [1941,'宜宾李庄','李庄病榻整理古建档案','Wartime years in Lizhuang','肺病复发仍坚持校订《中国建筑史》书稿，战后任教清华大学建筑系。','Edited architectural manuscripts through severe illness in Sichuan.']],
      [1934,'诗','你是人间的四月天','You Are the April of This World','这首诗写于1934年北平之春，全诗以建筑师特有的空间感与光影层次，把轻灵、微风、星子、细雨、鹅黄与燕语编织成流动的春日图景。三年后战火骤起，诗人随即转入万里流亡与古建抢救的漫长岁月。','Composed in 1934 Beiping with an architect’s sense of light and rhythm, the poem captures a luminous spring only three years before war forced years of exile.',wiki('你是人間的四月天')]);

    path('刚毅坚卓与西南联大 · 战时学术薪火','Southwest Associated University (1937–1946)','梅贻琦主持北大、清华、南开三校合组西南联大八年，闻一多徒步三千余里赴滇并在昆明写下书生风骨，华罗庚在油灯下完成世界级数论巨著。','How Mei Yiqi, Wen Yiduo, and Hua Luogeng sustained China’s intellectual flame in wartime Kunming.');
    life('meiyiqi','梅贻琦','Mei Yiqi',1889,1962,'字月涵 · 天津人 · 终身校长','President of Tsinghua & Southwest Associated Univ.',['梅月涵'],wref('梅贻琦','梅贻琦'),wurl('国立西南联合大学'),print('梅貽琦校長.png',70,20,460,600,800),
      '梅贻琦是天津人，1909年首批庚款留美学生，归国后在清华大学任教并从1931年起担任清华大学校长。就职演说中提出名言“所谓大学者，非谓有大楼之谓也，有大师之谓也”。抗战期间三校南迁，他以西南联合大学常委主席身份实际主持校务八年，坚持学术自由与教授治校，培养出杨振宁、李政道、邓稼先等一代科学巨匠，1962年卒于台北。',
      'Longtime president of Tsinghua University who coined the maxim that a university is defined by its masters rather than its buildings, and steered Southwest Associated University through eight years of war in Kunming.',
      '西南联大办学条件那么艰苦，为何成就如此辉煌？','战时昆明校舍多为铁皮顶土坯房，空袭频仍，但梅贻琦坚持通才教育、兼容并包与严格治学，汇聚三校最顶尖教授，使联大八年间走出了两位诺贝尔奖得主与逾百位院士。','Despite tin-roofed mud classrooms and air raids, strict academic standards and intellectual freedom produced two Nobel laureates and over a hundred academicians.',
      [[1931,'北京清华园','就任清华校长倡“大师说”','Tsinghua presidency','1931年12月就职演说提出“大学非大楼之谓，乃大师之谓”。','Delivered his famous “masters, not buildings” inaugural address at Tsinghua in 1931.'],
       [1938,'昆明西南联大','主持西南联大校务八年','Leading Southwest Associated Univ.','统筹北大、清华、南开三校合作，在滇池畔维系中国最高学府薪火。','Guided the merged wartime university in Kunming from 1938 to 1946.'],
       [1946,'北京清华园','率清华复员北平','Return to Tsinghua','抗战胜利后主持清华北返复校，晚年于新竹复办清华大学。','Oversaw Tsinghua’s postwar return to Beijing in 1946.']],
      [1938,'文','大师之谓：从清华园到西南联大','Masters over buildings: from Tsinghua to Kunming','1938年昆明城西的简陋校舍里没有宏伟红楼，只有穿长衫躲警报的教授与席地听讲的青年。梅贻琦以寡言沉毅的治理手腕平衡三校传统，让“刚毅坚卓”四字化作中国现代教育史上最难忘的传奇。','In Kunming’s humble mud-walled classrooms, Mei Yiqi’s quiet stewardship unified three rival universities into a legend of modern Chinese education.',wurl('国立西南联合大学')]);
    life('wenyiduo','闻一多','Wen Yiduo',1899,1946,'原名家骅 · 浠水人 · 诗人与学者','Poet, classical scholar & martyr',['闻家骅'],wref('闻一多','闻一多'),wiki('死水_(聞一多)'),print('闻一多01.jpg',10,55,195,236,490),
      '闻一多是湖北浠水人，早年赴美习美术，归国后倡新格律诗，著《红烛》《死水》与《七子之歌》，并专精《诗经》《楚辞》与甲骨金文考证。1938年随西南联大“湘黔滇旅行团”步行三千余里抵昆明执教。抗战胜利后积极反对内战、呼吁和平民主，1946年7月15日在李公朴追悼会上发表《最后一次讲演》，当晚在昆明西仓坡遇刺殉难。',
      'Modernist poet of Dead Water and classical scholar who walked over 1,600 km to Kunming with Southwest Associated University and was assassinated hours after delivering his defiant Last Lecture in July 1946.',
      '闻一多为什么提出新诗“三美”原则？','他在1926年《诗的格律》中主张现代新诗应兼具“音乐的美、绘画的美、建筑的美”，《死水》全诗五节、每行九字、严整押韵，正是新格律诗最具代表性的典范。','In 1926 he proposed musical, pictorial, and architectural beauty for modern verse—exemplified by Dead Water’s strict nine-character lines.',
      [[1926,'北京','发表新诗《死水》','Dead Water published','1926年4月发表于北京《晨报副刊·诗镌》，以反讽意象痛砭旧时代沉疴。','Published Dead Water in Beijing in April 1926.'],
       [1938,'昆明西南联大','步行入滇任教西南联大','Walk to Kunming','随湘黔滇旅行团徒步六十八日抵昆明，蓄须明志、潜心《楚辞》研究。','Walked 68 days from Changsha to Kunming to teach at Southwest Associated University.'],
       [1946,'昆明西南联大','《最后一次讲演》后殉难','Last Lecture & assassination','1946年7月15日发表慷慨讲演，当晚遇刺殉难于昆明。','Assassinated in Kunming on 15 July 1946 hours after his Last Lecture.']],
      [1926,'诗','死水','Dead Water','闻一多用“翡翠”“桃花”“罗绮”“云霞”等极尽华美的词藻，去反衬一沟腐败绝望的死水，在极具建筑感与音乐性的九字格律中，迸发出对旧社会彻底决裂的悲愤力量。','Contrasting glittering words like jade and peach blossoms with stagnant decay, Wen’s strict nine-character stanzas forged a fierce modernist indictment.',wiki('死水_(聞一多)')],
      [1946,'史','最后一次讲演：西南联大的书生风骨','The Last Lecture in Kunming','1946年7月15日，好友李公朴遇害四天后，闻一多明知特务环伺仍登台痛斥暗杀行径。数小时后枪声响彻昆明西仓坡，这位曾埋首甲骨《楚辞》的学者以生命写完了中国知识分子的最后一课。','Four days after his colleague’s murder, Wen defied death threats to denounce political terror—paying with his life that same evening in Kunming.',wurl('最后一次讲演')]);
    life('hualuogeng','华罗庚','Hua Luogeng',1910,1985,'江苏金坛人 · 现代数学大师','Self-taught master of number theory',['华老'],wref('华罗庚','华罗庚'),wurl('堆垒素数论'),print('Hua_Luogeng_1956.jpg',95,45,230,422,500),
      '华罗庚是江苏金坛人，仅有初中文凭，因家贫辍学看守杂货铺并在左腿致残后坚持自学数学。1930年在《科学》发表论文引起熊庆来赏识，1931年破格进入清华大学，后赴英国剑桥大学深造。抗战爆发后放弃海外优渥条件回国任西南联大教授，1940年在昆明农舍油灯下完成世界名著《堆垒素数论》；1950年再度归国奠基中国现代数学体系。',
      'Self-taught shopkeeper’s son who rose from junior-high schooling to Cambridge and completed his landmark Additive Theory of Prime Numbers by oil lamp in wartime Kunming.',
      '华罗庚如何从杂货店学徒成长为世界级数学家？','1930年二十岁的华罗庚在《科学》杂志发表《苏家驹之代数的五次方程式解法不能成立的理由》，清华数学系主任熊庆来慧眼识珠将其调入清华，此后凭惊人天赋与勤奋在解析数论与典型群领域享誉国际。','His 1930 journal paper caught the eye of Tsinghua’s Xiong Qinglai, launching an extraordinary career in analytic number theory and algebra.',
      [[1931,'北京清华园','破格入清华数学系','Invited to Tsinghua','受熊庆来赏识入清华任助理，数年间跃升为国际瞩目的青年数论学者。','Recruited to Tsinghua in 1931 without a university degree.'],
       [1940,'昆明西南联大','油灯下成《堆垒素数论》','Additive Theory of Prime Numbers','抗战中住昆明城郊牛棚楼上，在微弱煤油灯下完成经典数论专著。','Completed his classic monograph in a humble Kunming farmhouse in 1940.'],
       [1950,'北京清华园','归国筹建中科院数学所','Return to China','辞去美国伊利诺伊大学终身教职归国，培养出陈景润、王元等数学名家。','Left a tenured US chair in 1950 to build China’s modern mathematics community.']],
      [1940,'史','堆垒素数论：昆明油灯下的数论丰碑','Writing number theory by wartime oil lamp','1940年的昆明郊外，华罗庚全家挤在楼下养牛、楼上住人的土屋里，躲避日机空袭之余趴在木箱上演算素数分布难题。这部《堆垒素数论》不仅获国民政府首届学术奖，更被译成俄、德、英、日多语种传世。','Working atop a wooden crate above a cowshed during air raids, Hua produced a number-theory classic translated into Russian, German, English and Japanese.',wurl('堆垒素数论')]);

    path('血肉长城与抗战将星 · 山河誓死守','Anti-Japanese War heroes (1937–1945)','张自忠在宜城渡襄河殉国，左权在太行十字岭掩护总部突围牺牲，戴安澜率远征军200师血战同古、归途殉国——不同战线上的中国军人以生命筑起不屈防线。','Three frontline commanders—Zhang Zizhong, Zuo Quan, and Dai Anlan—who gave their lives in defence of China.');
    life('zhangzizhong','张自忠','Zhang Zizhong',1891,1940,'字荩忱 · 临清人 · 抗日名将','Top-ranking WWII Chinese general killed in action',['张荩忱'],wref('张自忠','张自忠'),wurl('枣宜会战'),print('Tzu-Chung_Chang.jpg',140,40,460,820,1110),
      '张自忠是山东临清人，抗战时期任第五十九军军长、第三十三集团军总司令。1938年春驰援山东临沂大破日军板垣师团，为台儿庄大捷打开局面；随后转战徐州、武汉、随枣。1940年5月枣宜会战中，他亲笔致信副将冯治安誓言“奔着我们最终之目标（死）往北迈进”，亲率精锐渡襄河截击日军主力，5月16日在湖北宜城南瓜店身中数弹壮烈殉国，是二战中同盟国牺牲军阶最高的集团军总司令。',
      'Commander of the 33rd Group Army who won the 1938 Battle of Linyi before personally leading a crossing of the Xiang River in May 1940 and dying in action at Yicheng—the highest-ranking Allied army group commander killed in WWII.',
      '张自忠在1940年渡襄河前写下了怎样的遗书？','5月6日他在快活铺致副总司令冯治安手启中写道：“因为战区全面战争之关系，及本身之责任，均须过河与敌一拼……无论作好作坏，一定求良心得到安慰。”十日后即以身殉国。','On 6 May 1940 he wrote to his deputy that duty compelled him to cross the river and fight to the death for peace of conscience; ten days later he fell in battle.',
      [[1933,'北京','长城抗战喜峰口','Great Wall defence','参与长城抗战，以大刀队夜袭重创日军，初显抗日虎将本色。','Fought in the 1933 Great Wall defence against Japanese troops.'],
       [1938,'山东临沂','临沂血战大捷','Victory at Linyi','率五十九军急行军驰援临沂，重创日军板垣师团，保障台儿庄侧翼。','Led the 59th Corps to a vital victory at Linyi in March 1938.'],
       [1940,'湖北宜城','渡襄河殉国南瓜店','Fell at Yicheng','5月16日率部在宜城南瓜店与数倍日军血战，身中数弹壮烈殉国。','Died fighting against overwhelming odds at Nanguadian, Yicheng on 16 May 1940.']],
      [1940,'史','渡襄河与绝笔遗书：宜城南瓜店殉国','Crossing the Xiang River to his final stand','作为集团军总司令，张自忠本可在襄河西岸坐镇指挥，却在战局危急时留下绝笔信亲率两千余精锐渡河东进。5月16日十里长山硝烟散尽，连日军也不得不脱帽致敬；十万宜昌军民冒着空袭护灵西送重庆。','Choosing to lead from the front rather than command from safety, Zhang fell at Yicheng; 100,000 civilians braved air raids to escort his coffin up the Yangtze.',wurl('枣宜会战')]);
    life('zuoquan','左权','Zuo Quan',1905,1942,'字孳麟 · 醴陵人 · 八路军副参谋长','Deputy Chief of Staff of the Eighth Route Army',['左纪传'],wref('左权','左权'),wurl('十字岭战斗'),print('左紀傳將軍.jpg',30,30,440,510,669),
      '左权是湖南醴陵人，黄埔军校一期生，后赴苏联伏龙芝军事学院深造。抗战爆发后任八路军副参谋长、前方总部参谋长，协助朱德、彭德怀转战华北太行山敌后战场，筹划并指挥百团大战与黄崖洞保卫战。1942年5月日军对太行根据地发动大“扫荡”，25日他在山西辽县（今左权县）麻田十字岭指挥总部机关与北方局突围时，遭炮弹击中壮烈牺牲，年仅三十七岁。',
      'Whampoa and Frunze-trained strategist who served as Deputy Chief of Staff of the Eighth Route Army in the Taihang Mountains and died on 25 May 1942 covering headquarters’ breakout at Shiziling.',
      '山西为何有一座以他命名的“左权县”？','1942年5月左权在山西辽县十字岭牺牲后，晋冀鲁豫边区政府应太行军民请求，于同年9月将辽县正式改名为左权县，以永久纪念这位抗战英烈。','In September 1942, four months after his death, Liaoxian in Shanxi was renamed Zuoquan County in his memory.',
      [[1937,'五台山佛光寺','东渡黄河挺进华北','Marching into Shanxi','随八路军总部进驻山西五台山一带，开辟敌后抗日根据地。','Entered Shanxi with Eighth Route Army headquarters in autumn 1937.'],
       [1940,'山西左权','协助指挥百团大战','Hundred Regiments Offensive','在太行八路军前方总部协助彭德怀筹划指挥百团大战与黄崖洞保卫战。','Helped direct the 1940 Hundred Regiments Offensive in the Taihang Mountains.'],
       [1942,'山西左权','十字岭掩护突围牺牲','Fell at Shiziling','1942年5月25日在辽县麻田十字岭断后指挥突围时壮烈牺牲，年三十七。','Killed by artillery fire on 25 May 1942 while directing the breakout at Shiziling.']],
      [1942,'史','太行十字岭：抗战牺牲的八路军副参谋长','Shiziling Ridge in the Taihang Mountains','牺牲前三天，左权在战火间隙写下最后一封家书，惦念远在延安的妻子与两岁女儿“太北”。5月25日十字岭突围的生死关头，他坚持留在最后指挥机关同志冲出封锁线，把生命永远留在了太行山脊。','Three days after writing a tender letter to his wife and two-year-old daughter in Yan’an, Zuo stayed behind on Shiziling Ridge so headquarters personnel could escape.',wurl('十字岭战斗')]);
    life('daianlan','戴安澜','Dai Anlan',1904,1942,'字衍功 · 号海鸥 · 无为人','Commander of the 200th Division',['戴海鸥'],wref('戴安澜','戴安澜'),wurl('同古保卫战'),print('Dai_Anlan.jpg',35,20,340,413,600),
      '戴安澜是安徽无为人，黄埔军校三期生，国民革命军第一支机械化部队第200师师长。抗战中先后参加古北口、台儿庄、武汉会战；1939年冬在广西昆仑关血战重创号称“钢军”的日军第五师团。1942年3月率200师作为中国远征军先遣师入缅作战，在同古以孤军死守十二日掩护盟军撤退，5月翻越野人山归国途中在缅北茅邦村伤重殉国，年仅三十八岁。',
      'Commander of China’s mechanized 200th Division who fought at Kunlun Pass (1939) and held Toungoo in Burma for twelve days in 1942 before dying of wounds on the jungle march home.',
      '戴安澜在缅甸同古保卫战中为何写下遗书？','1942年3月200师孤军守同古，面对日军重兵合围与盟军右翼撤退，他给夫人王荷馨写下遗书“余此次奉命固守同古，因上面大计未定，与后方联络过远，敌人行动又快，现在孤军奋斗，决以全部牺牲，以报国家养育”，以必死之心重创敌军。','Cut off at Toungoo in March 1942, he wrote to his wife vowing complete sacrifice to repay his country, holding the Japanese for twelve critical days.',
      [[1938,'武汉','参加台儿庄与武汉会战','Taierzhuang & Wuhan','先后率部激战鲁南与武汉外围，翌年升任机械化第200师师长。','Fought in the Taierzhuang and Wuhan campaigns before taking command of the 200th Division.'],
       [1939,'广西昆仑关','血战克复昆仑关','Battle of Kunlun Pass','1939年12月率200师主攻昆仑关，击毙日军少将中村正雄，身负重伤不下火线。','Led the 200th Division in recapturing Kunlun Pass in December 1939.'],
       [1942,'云南畹町','远征入缅血战同古殉国','Toungoo & Burma Road','1942年经畹町出征缅甸，同古血战十二日后归途伤重殉国于缅北茅邦村（以出征口岸畹町标境内背景）。','Marched via Wanding into Burma, held Toungoo for 12 days, and died of wounds in northern Burma in May 1942.',['1942年缅北同古/茅邦村 · 畹町出征合读','Toungoo & Maobang, Burma (1942); Wanding border context']]],
      [1942,'史','同古血战与远征军200师：归途殉国','Toungoo and the 200th Division’s long march','1942年春，戴安澜率200师经云南畹町踏上滇缅公路，在异国同古以不足万人顶住日军精锐十二昼夜，赢得中外盟军盛赞。归国途中在缅北丛林身中两弹，临终前犹命部下扶起向北遥望祖国方向。','Crossing Wanding into Burma, his 200th Division held Toungoo for twelve days against elite Japanese troops; mortally wounded on the jungle retreat, he asked to face north toward China before dying.',wurl('同古保卫战')]);
  }

  // XXII. Cross-dynasty women of letters, science & defence, plus Silk Road envoys and Dunhuang guardians.
  v.parts.push({route:v.paths.length,portrait:v.bios.length,silkWomen:true,
    title:['跨代女性与边疆丝路 · 红妆才学与万里行纪','Cross-dynasty women & Silk Road journeys']});
  {
    const ai22=(col,row)=>({sheet:22,crop:[512*col,512*row,512,1024,1024]});
    const wref=(label,page)=>[label,'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page)];
    const wurl=page=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page);
    const life=(id,zh,en,dyn,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,chapter,dates)=>{
      const [year,kind,title,titleEn,body,bodyEn,ref,site]=chapter;
      const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
      const [label,link]=vol;
      person(id,zh,en,dyn,[start,end],style,english,aliases,link,label,extra,
        biog,summary,q,answer,answerEn,portrait,events,[year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,ref,site],dates);
    };
    Object.assign(places,{
      秭归:['Zigui, Hubei',110.98,30.83],呼和浩特:['Hohhot (Inner Mongolia)',111.75,40.84],
      会稽:['Kuaiji (Shaoxing)',120.58,30.00],拉萨:['Lhasa, Tibet',91.13,29.65],青海日月山:['Riyue Mountain, Qinghai',101.10,36.56],
      海南崖州:['Yazhou, Hainan',109.17,18.36],松江乌泥泾:['Wunijing, Shanghai',121.43,31.14],
      吴兴:['Huzhou (Wuxing)',120.09,30.89],大都:['Dadu (Beijing)',116.40,39.92],
      太仓:['Taicang, Jiangsu',121.13,31.46],广东高州:['Gaozhou, Guangdong',110.85,21.92],海南儋州:['Danzhou, Hainan',109.58,19.52],
      重庆石柱:['Shizhu, Chongqing',108.11,30.00],沈阳浑河:['Hun River, Shenyang',123.43,41.75],
      新疆喀什:['Kashgar, Xinjiang',75.99,39.47],新疆哈密:['Hami, Xinjiang',93.51,42.83],
      敦煌莫高窟:['Mogao Caves, Dunhuang',94.81,40.04]
    });

    path('汉唐巾帼与和亲远行 · 咏絮与雪域','Han–Tang women of letters & frontier peace (33 BCE–680 CE)','王昭君出塞北上阴山带来汉匈数十年和平，谢道韫在江南留下“咏絮之才”与《泰山吟》，文成公主入藏雪域促成唐蕃交融。','Wang Zhaojun’s northern peace, Xie Daoyun’s Eastern Jin verse, and Princess Wencheng’s journey to Lhasa.');
    life('wangzhaojun','王昭君','Wang Zhaojun','xihan',-52,-15,'名嫱 · 南郡秭归人','Han envoy of northern peace',['王嫱'],
      ['《汉书》卷九十四下·匈奴传',wiki('漢書/卷094下')],wiki('後漢書/卷89'),{source:'Wang_Zhaojun.png',ext:'png',crop:[290,115,210,756,1095]},
      '王昭君名嫱，西汉南郡秭归（今湖北兴山）人。汉元帝竟宁元年（前33年），南匈奴呼韩邪单于入朝长安求亲，王昭君自请远嫁匈奴，封宁胡阏氏。她不仅促成汉匈边界数十年无战事、商旅往来不绝，更以其子孙推动中原农耕礼俗与草原文化交融，青冢遗迹至今犹存内蒙古呼和浩特南郊。',
      'A palace lady from Zigui who volunteered in 33 BCE to marry Xiongnu Chanyu Huhanye, securing decades of Han–Xiongnu frontier peace and cultural exchange.',
      '正史记载的“昭君出塞”与《西京杂记》画师毛延寿故事有何不同？','《汉书》仅载元帝赐单于宫女五人、昭君愿行；《后汉书》始言其“入宫数岁，不得见御，乃请掖庭令求行”；至于画工毛延寿贪贿点痣之说，则出自魏晋《西京杂记》的文学演义。','The Hanshu records her voluntary marriage concisely; the famous tale of the corrupt court painter Mao Yanshou comes from later literary anecdotes in Xijing Zaji.',
      [[-52,'秭归','生于南郡秭归','Born in Zigui','西汉南郡秭归香溪人，后以良家子入选长安掖庭。','Born in Zigui before entering the Han imperial palace.',['约前52年生 · 生卒年无确载','c. 52 BCE; exact dates unrecorded']],
       [-33,'长安','竟宁元年自请出塞','Volunteered in Chang’an','汉元帝竟宁元年辞别长安，嫁呼韩邪单于，号“宁胡阏氏”。','Left Chang’an in 33 BCE to marry Chanyu Huhanye.'],
       [-31,'呼和浩特','定居阴山南北草原','Life on the northern steppe','在匈奴居阴山南北，维系汉匈数十年和平，今呼和浩特南郊存昭君墓。','Lived on the Yinshan steppe; her commemorative mound stands near Hohhot.',['约前31—前15年 · 阴山合读','c. 31–15 BCE; Yinshan context']]],
      [-33,'史','竟宁元年出塞：一纸和亲换得边城数十年安宁','One journey that quieted the northern frontier','相较于卫青、霍去病横扫大漠的铁骑，王昭君于竟宁元年离开长安的背影同样改写了汉匈关系。呼韩邪单于归附称臣后，“边城晏闭，牛马布野，三世无犬吠之警”，和平本身便是最深沉的边疆伟业。','As decisive as military campaigns, Wang Zhaojun’s 33 BCE marriage ushered in three generations of peace along the Great Wall frontier.'],
      ['约前52年','约前15年']);
    life('xiedaoyun','谢道韫','Xie Daoyun','dongjin',340,399,'东晋才女 · 陈郡谢氏','Eastern Jin poet & scholar',['谢夫人'],
      ['《晋书》卷九十六·列女传',wiki('晉書/卷096')],wiki('泰山吟_(謝道韞)'),print('Xie_Daoyun.jpg',295,210,220,857,1234),
      '谢道韫是东晋名相谢安侄女、王羲之次子王凝之之妻。幼年即以“未若柳絮因风起”咏雪闻名，开“咏絮之才”千古美誉；曾施青绫步障为小叔王献之解围清谈。隆安三年（399年）孙恩起义攻破会稽，夫子遇害，她镇定抽刀出门手刃数人，以大义折服孙恩护全外孙，晚年寡居会稽著诗赋颂诔传世。',
      'Niece of statesman Xie An and celebrated Eastern Jin poet who coined the “willow catkins in the wind” snow metaphor and calmly defended her grandson sword in hand during Sun En’s 399 uprising.',
      '谢道韫仅以“咏絮”一句留名吗？','她的现存诗作《泰山吟》气象高旷、直追建安与玄言诗高峰；更难得的是其在399年会稽兵变中的临危胆魄，令《晋书》赞其“神情散朗，故有林下风气”。','Beyond her famous snow simile, her surviving poem Song of Mount Tai displays lofty grandeur, and her courage in 399 earned lasting praise in the Book of Jin.',
      [[350,'建康','“未若柳絮因风起”','Willow catkins in the snow','东晋谢氏家庭雪日联句，以柳絮喻雪赢得叔父谢安大赞。','Coined her famous snow metaphor at a Xie family gathering in Jiankang.',['东晋早年 · 建康谢氏合读','Early youth in Jiankang']],
       [375,'会稽','作《泰山吟》抒高旷之志','Song of Mount Tai','中年随夫赴任江浙，写下“峨峨东岳高，秀极冲青天”的旷达五言诗。','Composed her lofty five-character poem Song of Mount Tai.',['约东晋中后期 · 传世诗合读','Mid-to-late Eastern Jin; undated poem']],
       [399,'会稽','孙恩之乱执刃护孙','Defending her grandson','隆安三年孙恩破会稽，夫子遇难，谢道韫抽刀手刃数贼，从容保全外孙。','Fought off rebels in Kuaiji in 399 to protect her grandson.']],
      [375,'诗','泰山吟','Song of Mount Tai','全诗十句无一字闺阁柔靡气，开篇“峨峨东岳高，秀极冲青天”便直入云端，由自然造化写到人生寄托，淋漓展现东晋名士“林下风气”的开阔胸襟。','Free of conventional boudoir tropes, these ten lines soar straight to Mount Tai’s cloud-wrapped peak with serene Eastern Jin philosophical grandeur.',wiki('泰山吟_(謝道韞)')],
      ['约340年','约399年']);
    life('wencheng','文成公主','Princess Wencheng','tang',625,680,'唐宗室女 · 和亲入藏赞蒙','Tang princess who wed Songtsen Gampo',['文成'],
      ['《旧唐书》卷一百九十六上·吐蕃传',wiki('舊唐書/卷196上')],wiki('新唐書/卷216上'),print('Princess_Wencheng.jpg',80,35,115,276,405),
      '文成公主是唐太宗宗室女，贞观十五年（641年）奉诏和亲吐蕃，由礼部尚书江夏王李道宗护送，经青海日月山、柏海入藏嫁吐蕃赞普松赞干布。她携释迦牟尼十二岁等身像、经史农书、历算医典及工匠乐师入拉萨，推动大昭寺、小昭寺营建与汉藏技术文化深度交融，在雪域高原生活近四十年，深受藏族人民敬仰。',
      'Tang imperial princess who journeyed across Qinghai to Lhasa in 641 to marry Tibetan king Songtsen Gampo, bringing Buddhist icons, texts, crafts and agricultural knowledge that reshaped Sino-Tibetan ties.',
      '文成公主入藏对唐蕃关系与西藏文化有何深远影响？','她带去谷种、纺织、酿酒、造纸与历算医药典籍，并促成吐蕃派遣贵族子弟入长安国子监学习诗书，开启了唐蕃“和同为一家”的漫长文化交流史。','She introduced seeds, crafts, medicine and calendars to Tibet while encouraging Tibetan nobles to study in Chang’an, forging centuries of cultural exchange.',
      [[641,'长安','贞观十五年辞长安和亲','Departing Chang’an','唐太宗许婚吐蕃，命江夏王李道宗持节护送文成公主西行。','Departed Chang’an in 641 escorted by Prince Li Daozong.'],
       [641,'青海日月山','经青海日月山柏海迎亲','Crossing Qinghai','松赞干布亲率精锐至青海柏海迎候，礼敬甚厚。','Met Songtsen Gampo on the Qinghai plateau along the Tang–Tibet road.'],
       [680,'拉萨','居雪域近四十年卒于拉萨','Forty years in Lhasa','在拉萨主持建小昭寺、传汉地艺文农桑，永隆元年（680年）逝世。','Lived nearly forty years in Lhasa until her death in 680.']],
      [641,'史','唐蕃古道：贞观十五年入藏拉萨','The Tang–Tibet road of 641','从长安经日月山、河源柏海直抵拉萨，这段海拔数千米的唐蕃古道因641年的和亲使团而化作文明动脉。文成公主在雪域高原度过近四十载春秋，让拉萨大昭寺与长安宫阙在历史长河中遥相辉映。','Stretching from Chang’an across high Qinghai passes to Lhasa, the 641 bridal mission turned the Tang–Tibet road into a lasting cultural bridge.',null,'青海日月山'],
      ['约625年','680年']);

    path('宋元明清才女与科学女杰 · 织造、丹青与物理','Women of arts, craft & science (1262–1997)','黄道婆在松江革新棉纺衣被天下，管道昇以墨竹与《我侬词》冠绝元代，王贞仪在江宁用铜镜灯盏实证月食，吴健雄以钴-60实验改写现代物理学。','From Huang Daopo’s cotton-weaving revolution and Guan Daosheng’s ink bamboo to Wang Zhenyi’s astronomy and Chien-Shiung Wu’s nuclear physics.');
    life('huangdaopo','黄道婆','Huang Daopo','yuan',1245,1330,'松江乌泥泾人 · 棉纺革新家','Pioneer of Chinese cotton weaving',['黄婆婆'],
      ['陶宗仪《南村辍耕录》卷二十四',wiki('南村輟耕錄/卷24')],wurl('黄道婆'),ai22(0,0),
      '黄道婆是松江府乌泥泾（今上海徐汇华泾）人，幼年家贫流落海南崖州（今三亚），随黎族织女习得精湛的棉纺与错纱配色技艺。元贞年间（约1295年）年逾半百乘船北归故里，将黎族技术改良推广，创制搅车、弹弓与三锭脚踏纺车，使松江棉布迅速跃居全国之冠，赢得“衣被天下”的美誉。',
      'A Song–Yuan textile innovator who learned cotton weaving from the Li people in Hainan and returned to Shanghai around 1295 to revolutionize spinning and looms across Jiangnan.',
      '黄道婆的棉纺革新为何改变了中国人的衣着史？','宋元以前普通百姓多穿麻布葛衣，御寒困难；黄道婆改良的轧花、弹花与三锭纺车大幅提升了棉布产量与品质，使松江成为明清全国纺织中心，棉布由此普及千家万户。','Her improved ginning, bowing and three-spindle spinning wheels made affordable, warm cotton cloth accessible to ordinary Chinese households for the first time.',
      [[1265,'海南崖州','流落崖州习黎族棉纺','Learning weaving in Hainan','早年流落海南崖州三十余年，精研黎族植棉、捍弹与织锦技艺。','Learned advanced cotton weaving from Li artisans in Hainan.',['约13世纪下半叶 · 崖州学艺','Late 13th c.; years in Hainan']],
       [1295,'松江乌泥泾','元贞间北归改革棉纺','Transforming Songjiang textiles','返回松江乌泥泾改良轧花搅车与三锭纺车，教乡人织造崖州被。','Returned to Shanghai around 1295 to spread improved spinning wheels and looms.',['约元贞年间（1295—1297）','c. 1295–1297']],
       [1330,'松江乌泥泾','卒于故里乡人立祠祭祀','Honored in Songjiang','逝世后松江乡民感其恩德，立先棉祠世代纪念。','Honored by Songjiang weavers with a memorial shrine after her death.',['约1330年前后 · 卒年无确载','c. 1330; exact death year unknown']]],
      [1295,'政','衣被天下：从海南崖州到松江乌泥泾','From Hainan cotton to Songjiang’s looms','正史常记帝王将相，却极少为一位普通农妇留名。黄道婆跨越琼州海峡带回江南的不只是一架三锭纺车，更是一场让亿万平民摆脱寒麻短褐的静默技术革命。','Rarely mentioned in dynastic annals, an ordinary woman’s return from Hainan sparked a quiet technological revolution that clothed millions in cotton.'],
      ['约1245年','约1330年']);
    life('guandaosheng','管道昇','Guan Daosheng','yuan',1262,1319,'字仲姬 · 吴兴人 · 书画家','Yuan painter, calligrapher & poet',['管夫人'],
      ['《元史》卷一百七十二·赵孟頫传附',wiki('元史/卷172')],wiki('我儂詞'),print('Famous_Women,_1799_(O).jpg',360,365,115,560,800),
      '管道昇字仲姬，浙江吴兴（今湖州）人，元代书画宗师赵孟頫之妻，受封魏国夫人。她工小楷、善画墨竹梅兰，创“晴竹新篁”一格，元仁宗曾命将赵孟頫、管道昇及子赵雍墨迹同装一卷入藏秘府。其传世名作《我侬词》以白话俚语写夫妻情深，直白炽烈，传诵七百年。',
      'Acclaimed Yuan ink-bamboo painter, calligrapher and wife of Zhao Mengfu, whose colloquial lyric Song of You and Me remains one of China’s most beloved love poems.',
      '管道昇在元代书画史上的地位有多高？','她绝非依附夫名的闺秀：其墨竹清劲秀雅，传世《竹石图》《水竹图卷》藏于台北故宫等处；元仁宗盛赞“使后世知我朝有一家夫妇父子皆善书，亦奇事也”。','An independent master whose ink-bamboo scrolls entered imperial collections alongside Zhao Mengfu’s, praised by Emperor Renzong as a rare family miracle.',
      [[1289,'吴兴','嫁赵孟頫同居松雪斋','Marriage in Huzhou','于浙江吴兴与赵孟頫结缡，相伴切磋书画与古籍鉴藏。','Married Zhao Mengfu in Huzhou, beginning a lifelong artistic partnership.'],
       [1310,'大都','墨竹入藏秘府作《我侬词》','Imperial honors & lyric','随夫入大都受元仁宗礼遇封魏国夫人，传世《我侬词》脍炙人口。','Honored at the Yuan court in Dadu; celebrated for her Song of You and Me.',['元大德至延祐间 · 传世词合读','Early 14th c.; lyric context']],
       [1319,'吴兴','病逝舟中归葬德清','Death on the journey south','延祐六年五月离大都南归途中病逝于临清舟次，归葬吴兴德清东衡山。','Died in 1319 while returning south to Zhejiang.']],
      [1310,'诗','我侬词','Song of You and Me','全词不用一典，全用江南日常口语，把“把一块泥，捻一个你，塑一个我，将咱两个一齐打破，用水调和”写得既活泼俏皮又深情决绝，堪称元代白话小令的绝唱。','Using lively Jiangnan colloquialisms without a single arcane allusion, Guan turned wet clay into an unforgettable emblem of inseparable devotion.',wiki('我儂詞')]);
    life('wangzhenyi','王贞仪','Wang Zhenyi','qing',1768,1797,'字德卿 · 江宁人 · 女天文学家','Qing astronomer, mathematician & poet',['金陵女史'],
      ['钱仪吉《碑传集》与《德风亭集》',wiki('作者:王貞儀')],wurl('王贞仪'),ai22(1,0),
      '王贞仪字德卿，清代江宁（今南京）人。自幼随祖父与父亲游历吉林、宣化、京师等地，博览藏书，兼通天文历算、地理医学与诗词。她著《月食解》《地圆论》《岁差日至辨疑》及《术算简存》，在室内悬水晶灯、置圆桌与铜镜亲手模拟日、地、月三球运行解释月食成因，年仅二十九岁英年早逝；国际天文学联合会以她命名金星陨石坑。',
      'A self-taught Qing astronomer and mathematician from Nanjing who built a tabletop lamp-and-mirror model to demonstrate lunar eclipses before dying at twenty-nine; a Venus crater bears her name.',
      '王贞仪如何用日常器物向世人解释月食？','在民间仍迷信“天狗食月”的乾隆年间，她在《月食解》中记录用圆桌作地球、悬水晶灯作太阳、立圆镜作月亮，以几何光学实验清晰演示地影遮月原理，并力证大地为球形。','Using a round table as Earth, a hanging lamp as the Sun, and a mirror as the Moon, she proved lunar eclipses were caused by Earth’s shadow.',
      [[1782,'北京','随父北游博览群书','Northern travels','少年随父赴吉林、京师、宣化等地，开阔山川眼界并习骑射算学。','Traveled north to Jilin and Beijing with her family, studying astronomy and classics.'],
       [1792,'南京','居江宁著《月食解》','Treatise on Lunar Eclipses','定居江宁潜心天文算学，撰《月食解》《地圆论》并作诗集《德风亭集》。','Authored her astronomical treatises and poetry in Nanjing.',['乾隆五十七年前后 · 江宁著述','c. 1792; Nanjing writings']],
       [1797,'镇江京口','登焦山吟咏 · 卒年二十九','Mount Jiao & early death','婚后往来宣城、江宁与镇江焦山，嘉庆二年病逝，年仅二十九岁。','Composed poems along the Yangtze including Mount Jiao before dying aged 29 in 1797.',['嘉庆初年 · 诗作合读','Late 1790s; poem context']]],
      [1797,'诗','登焦山','Climbing Mount Jiao','清代闺阁诗多写花鸟愁怨，王贞仪登上镇江焦山却写出“峰势长江矗，涛飞天外声”“凭高一耸目，东望海云平”的雄阔江海气象，正如她抬头仰望星辰月食的科学视野。','Breaking free of domestic themes, Wang’s view from Mount Jiao over the surging Yangtze echoes the vast cosmic horizon of her astronomy.',wiki('作者:王貞儀')]);
    life('wujianxiong','吴健雄','Chien-Shiung Wu','roc',1912,1997,'江苏太仓人 · 实验物理学家','First Lady of Physics',['吴教授'],
      wref('吴健雄','吴健雄'),wurl('吴氏实验'),print('Chien-shiung_Wu_(1912-1997)_(cropped).jpg',35,85,355,425,630),
      '吴健雄生于江苏太仓浏河，毕业于南京国立中央大学物理系，1936年赴美师从劳伦斯获加州大学伯克利分校博士学位。1956年底，她设计并主持极低温钴-60 β衰变实验（“吴氏实验”），首次在实验上证实杨振宁、李政道提出的弱相互作用下宇称不守恒理论，震动世界物理学界。她是首位沃尔夫物理学奖得主与美国物理学会首位女会长，1997年逝世后归葬故乡太仓浏河明德学校。',
      'Born in Taicang and educated in Nanjing before earning her Berkeley PhD, Wu conducted the landmark 1956 cobalt-60 experiment proving parity violation in weak interactions and became the first Wolf Prize laureate in physics.',
      '“吴氏实验”为何在20世纪物理学史上具有里程碑意义？','此前物理界普遍坚信自然界所有基本相互作用都满足左右对称（宇称守恒）；吴健雄克服接近绝对零度的极难实验条件，精准测出电子发射方向不对称，一举推翻了宇称守恒定律。','By cooling cobalt-60 near absolute zero and observing asymmetric electron emission, Wu overturned the long-held dogma of universal parity conservation.',
      [[1934,'南京','毕业于国立中央大学','Nanjing physics degree','在南京国立中央大学物理系受施士元指导毕业，翌年赴浙江大学与中研院从事研究。','Graduated in physics from National Central University in Nanjing in 1934.'],
       [1956,'上海','主持“吴氏实验”证实宇称不守恒','The Wu Experiment','1936年自上海启程赴美深造，1956年底在哥伦比亚大学与美标准局完成钴-60实验（以启程口岸上海标国内背景）。','Sailed from Shanghai in 1936; proved parity violation in the US in late 1956.',['1956年美国实验 · 上海启程合读','1956 US experiment; Shanghai departure context']],
       [1997,'太仓','叶落归根归葬太仓浏河','Resting place in Taicang','1997年逝世于纽约，依遗愿归葬故乡江苏太仓浏河明德学校紫薇阁旁。','Buried at her father’s Mingde School in Taicang in 1997.']],
      [1956,'史','吴氏实验：推翻宇称守恒定律的精准一击','The Wu Experiment and parity violation','当理论界还在怀疑“宇称不守恒”是否只是纸面猜想时，吴健雄以近乎苛刻的实验严谨性，在0.01开尔文的极低温磁场中让原子核给出了不容置疑的答案，奠定了“东方居里夫人”的传奇地位。','While theorists doubted parity could fail, Wu’s meticulous cryogenic experiment let cobalt-60 nuclei deliver an unmistakable answer.',wurl('吴氏实验')]);

    path('岭南圣母与巾帼统帅 · 跨海与沙场','Frontier heroines & women commanders (522–1648)','冼夫人历梁陈隋三朝安抚岭南与海南，梁红玉在镇江黄天荡击鼓抗金，秦良玉率白杆兵万里勤王成为正史唯一单独立传的女将军。','Lady Xian’s pacification of Lingnan and Hainan, Liang Hongyu’s war drums at Huangtiandang, and Ming general Qin Liangyu.');
    life('xifuren','冼夫人','Lady Xian','sui',522,602,'高凉冼氏 · 谯国夫人','Guardian of Lingnan & Hainan',['谯国夫人','诚敬夫人'],
      ['《隋书》卷八十·列女传',wiki('隋書/卷80')],wiki('北史/卷91'),print('Xian_Furen,_WuShuangPu_(1694,_1996).jpg',310,130,210,728,1105),
      '冼夫人是南北朝至隋初高凉（今广东高州、茂名一带）俚人女首领，嫁高凉太守冯宝，大力推动百越与汉人通婚融合。梁末侯景之乱后她平定叛乱保境安民，并请设崖州使海南儋耳归附中央；隋灭陈后，她审时度势率岭南数州归顺隋朝，年过七旬仍披甲巡抚各州，被隋文帝册封谯国夫人，周恩来赞其为“中国巾帼英雄第一人”。',
      'A Li tribal leader in Guangdong who married Han prefect Feng Bao, pacified Lingnan and Hainan across the Liang, Chen and Sui dynasties, and rode in armor past seventy to uphold regional peace.',
      '冼夫人历经梁、陈、隋三朝为何始终受岭南百姓拥戴？','她一生以“唯用一好心”为训，不恋地方割据私利，始终维护国家统一与民族和睦，晚年更率兵平定贪暴官吏，被岭南与海南民间尊为“岭南圣母”。','Guided by her motto of serving the people with a single upright heart, she promoted unity over separatism and protected civilians across three dynasties.',
      [[540,'海南儋州','请置崖州安抚海南','Pacifying Hainan','协助朝廷招抚海南儋耳千余洞俚人归附，推动梁朝重设崖州。','Helped bring Hainan’s Li communities peacefully under imperial administration.',['梁大同间 · 海南儋耳合读','c. 540s; Hainan context']],
       [589,'广东高州','率岭南归附隋朝','Uniting Lingnan with Sui','隋灭陈后遣孙冯魂迎隋军入广州，岭南诸州免于战火和平统一。','Guided Lingnan peacefully into the reunified Sui dynasty in 589.'],
       [602,'广东高州','披甲巡抚岭南卒于仁寿','Final patrol & death','晚年亲披甲乘介马巡视各州，隋仁寿二年（602年）卒，谥诚敬夫人。','Patrolled the southern provinces in armor past seventy before dying in 602.']],
      [589,'政','唯用一好心：历经三朝的岭南和平守护者','A single upright heart across three dynasties','589年隋军南下灭陈，岭南各州群龙无首、兵祸一触即发。冼夫人辨清陈后主亲笔手书与旧物信标后，果断率部迎隋使定广州，用半个世纪的威望为华南与海南换来长久安宁。','When Chen fell in 589, Lady Xian verified the imperial token and brought Lingnan peacefully into Sui, sparing South China from devastating war.'],
      ['约522年','602年']);
    life('lianghongyu','梁红玉','Liang Hongyu','nansong',1102,1135,'楚州人 · 抗金女杰','Southern Song heroine of Huangtiandang',['梁夫人'],
      ['《宋史》卷三百六十四·韩世忠传',wiki('宋史/卷364')],wurl('黄天荡之战'),print('古今百美圖之梁夫人（One_hundred_beauties_Lady_Liang）.png',195,20,145,800,650),
      '梁红玉是北宋末年楚州（今江苏淮安）人，南宋抗金名将韩世忠之妻。建炎三年（1129年）苗刘兵变中，她单骑驰出杭州城报信助韩世忠平叛，获封护国夫人；建炎四年（1130年）金兀术大军北撤至镇江，她在金山与黄天荡之战中亲登中军战舰击鼓指挥，助八千宋军死困十万金兵四十八日；绍兴五年（1135年）随夫镇守楚州，披荆斩棘修筑城防，同年病逝。',
      'Wife of Southern Song general Han Shizhong who rode out of Hangzhou to thwart the 1129 coup, beat the war drums at the 1130 Battle of Huangtiandang, and helped rebuild frontier defences at Chuzhou.',
      '梁红玉在《宋史》中有多真实的记载？','《宋史·韩世忠传》明确记载了她1129年单骑驰报苗刘之变、1130年黄天荡“梁夫人亲执桴鼓，金兵终不得渡”以及晚年弹劾夫婿失机、随军筑城楚州等史实，绝非戏曲虚构。','The Song History explicitly records her 1129 ride, her drumming during the 48-day Yangtze blockade of 1130, and her frontier service in Chuzhou.',
      [[1129,'杭州城','单骑驰报平苗刘兵变','Thwarting the 1129 coup','苗傅、刘正彦劫持宋高宗，梁红玉单骑冲出临安城通知韩世忠平叛。','Rode alone from Hangzhou to alert Han Shizhong during the 1129 mutiny.'],
       [1130,'镇江京口','黄天荡亲执桴鼓抗金','War drums at Huangtiandang','建炎四年与韩世忠以八千水师迎击金兀术，登楼船击鼓困敌四十八日。','Beat the war drums on the Yangtze near Zhenjiang, trapping Jurchen troops for 48 days.'],
       [1135,'扬州城','随夫镇守淮东病逝','Frontier defence & death','随韩世忠经略江淮楚州，披草莱立军府，绍兴五年病逝，年三十四。','Helped fortify the Huai frontier before dying in 1135 aged thirty-three.']],
      [1130,'史','黄天荡鼓声：八千水师阻金兵四十八日','Drums on the Yangtze at Huangtiandang','建炎四年春，金军铁骑刚踏破江南一路北撤，却在镇江江面撞上了韩世忠与梁红玉的宋军水师。江风烈烈中，梁红玉亲执桴鼓指挥海舟进退，一举打碎了金兵“渡江如履平地”的傲气。','As Jurchen armies withdrew north across the Yangtze in 1130, Liang Hongyu’s war drums from the command deck anchored a 48-day naval standoff.']);
    life('qinliangyu','秦良玉','Qin Liangyu','ming',1574,1648,'字贞素 · 忠州人 · 石柱宣抚使','Only woman general with an individual Ming History biography',['秦贞素'],
      ['《明史》卷二百七十·秦良玉传',wiki('明史/卷270')],wurl('秦良玉'),print('秦良玉.jpg',185,55,155,524,800),
      '秦良玉字贞素，四川忠州（今重庆忠县）人，嫁石柱宣抚使马千乘，夫卒后代领其职，统率以白木长矛著称的“白杆兵”。明末东北告急，她遣兄邦屏、弟民屏率白杆兵血战辽东浑河，亲赴榆关防务；崇祯三年率军万里勤王解京师之围，崇祯帝亲赋四诗旌表；晚年仍固守川东石柱，1648年卒于任上，是中国二十四史中唯一载入将相列传（而非列女传）的女将军。',
      'Ming commander of the White-Staff Army from Shizhu who sent troops to the Liaodong front, marched to relieve Beijing in 1630, and became the only female general given an individual military biography in China’s Twenty-Four Histories.',
      '为什么说秦良玉在二十四史中绝无仅有？','历代正史多把杰出女性归入《列女传》，唯独《明史》卷二百七十将秦良玉与名将同列，单独立传记录她平播州、援辽东、救京师与守川东四十余年的军功。','Unlike earlier heroines placed in biographies of women, the Ming History placed Qin Liangyu directly among male military commanders for four decades of campaigns.',
      [[1621,'沈阳浑河','遣白杆兵血战辽东浑河','Battle of Hun River','天启元年遣兄、弟率川中白杆兵驰援辽东，在浑河血战后金精锐。','Sent her Shizhu White-Staff troops to fight the Later Jin at the Hun River in 1621.'],
       [1630,'北京','万里勤王解京师之围','Relieving Beijing','崇祯三年率白杆兵北上收复永平四城，崇祯帝在平台召见并赋四诗褒奖。','Marched north to relieve Beijing in 1630 and received four poems from Emperor Chongzhen.'],
       [1648,'重庆石柱','坚守石柱卒年七十五','Defending Shizhu','晚年率部固守川东石柱，明亡后仍受南明封忠贞侯，1648年病逝。','Defended Shizhu in eastern Sichuan until her death in 1648 aged seventy-four.']],
      [1630,'史','白杆兵万里勤王：正史唯一的女将列传','White-Staff troops and a unique biography','1630年皇太极兵临北京城下，各镇勤王兵马观望不前，五十六岁的秦良玉却变卖家产充饷，率石柱子弟千里北上连复四城。崇祯帝叹其“蜀锦征袍自剪成，桃花马上请长缨”，为晚明山河留下最铿锵的一笔。','Selling family assets to pay her troops, fifty-six-year-old Qin Liangyu marched from Sichuan to relieve Beijing, winning four imperial poems from Emperor Chongzhen.']);

    path('丝路行纪与敦煌守望 · 跨洲与大漠','Silk Road envoys & Dunhuang guardianship (97–1994)','东汉甘英西出葱岭临波斯湾探大秦，明永乐陈诚五使西域抵撒马尔罕与赫拉特，现代画家常书鸿弃巴黎繁华守望敦煌莫高窟半世纪。','Gan Ying’s 97 CE mission toward Rome, Ming envoy Chen Cheng’s journeys to Samarkand and Herat, and Chang Shuhong’s lifelong guardianship of Dunhuang.');
    life('ganying','甘英','Gan Ying','donghan',60,110,'东汉西域副使','Han envoy to the Persian Gulf',['甘副使'],
      ['《后汉书》卷八十八·西域传',wiki('後漢書/卷88')],wurl('甘英'),ai22(0,1),
      '甘英是东汉西域都护班超麾下掾史。汉和帝永元九年（97年），班超遣甘英出使大秦（罗马帝国）。他自龟兹、疏勒（今喀什）翻越葱岭，穿越安息（帕提亚）帝国腹地，直抵条支（今伊拉克南部）临西海（波斯湾）岸边。虽因安息船人夸大航海艰险未能渡海，但甘英成为有史可查抵达最西方的中国古代使节，其见闻写入《后汉书·西域传》，奠定了汉代对西亚与罗马世界的认知。',
      'Subordinate of Ban Chao who in 97 CE crossed the Pamirs and Parthia to reach the Persian Gulf in search of Rome (Daqin), bringing back Han China’s earliest firsthand account of Western Asia.',
      '甘英当年究竟走到了哪里？','学界普遍考定他穿越今新疆喀什、中亚与伊朗高原，抵达两河流域南端临波斯湾（“西海”）的条支港；这是中国古代官方使团西行最远的一次陆路探险。','Scholars identify his farthest point as the head of the Persian Gulf in southern Mesopotamia—the farthest westward official Han embassy.',
      [[91,'龟兹','佐班超镇守西域都护府','Serving under Ban Chao','在西域都护府驻地龟兹协助班超经略丝路诸国。','Served at Ban Chao’s Western Regions headquarters in Kucha.'],
       [97,'新疆喀什','自疏勒西出葱岭使大秦','Mission toward Rome','永元九年自疏勒（喀什）启程翻越葱岭、穿安息抵条支西海之滨（境内以喀什标出关口岸）。','Departed Kashgar across the Pamirs to reach the Persian Gulf in 97 CE.',['97年西抵条支西海 · 喀什出关合读','Reached Persian Gulf in 97 CE; Kashgar gateway context']],
       [102,'洛阳','归报西亚与大秦实录','Reporting to Luoyang','所记安息、条支、大秦山川物产收入东汉史馆，后成《后汉书·西域传》重要史源。','His geographic reports entered Han archives and the Book of the Later Han.',['约102年前后 · 史料归档合读','c. 102; archive context']]],
      [97,'史','永元九年望西海：汉使与罗马帝国擦肩而过','Looking across the Persian Gulf in 97 CE','公元97年波斯湾畔的海风吹过甘英衣袂，距地中海东岸的罗马行省仅一步之遥。虽然安息船人的一番危言阻断了汉罗直接通使，但甘英带回的万里风土志，已让洛阳史官第一次清晰望见了欧亚大陆西端。','Standing on the Persian Gulf in 97 CE, Gan Ying came within reach of Roman territory; though dissuaded from sailing, his report opened Western Asia to Han historiography.'],
      ['约60年','约110年']);
    life('chencheng','陈诚','Chen Cheng','ming',1365,1457,'字子鲁 · 吉水人 · 明代陆路使节','Ming Yongle envoy to Central Asia',['陈子鲁'],
      ['《明史》卷三百三十二·西域传',wiki('明史/卷332')],wiki('西域番國志'),ai22(1,1),
      '陈诚字子鲁，江西吉水人，洪武二十七年进士。明永乐年间，与郑和七下西洋相呼应，陈诚奉命五次出使西域（1413—1420），其中1413—1415年作为正使经肃州、哈密、吐鲁番、别失八里、撒马尔罕直抵帖木儿帝国都城哈烈（今阿富汗赫拉特）。归国后撰《西域番国志》《西域行程记》，详录中亚十七国山川城郭、巴扎商贸与风俗，堪称明代陆上丝路百科全书。',
      'Ming scholar-diplomat who led five overland embassies to Central Asia under Emperor Yongle (1413–1420), reaching Samarkand and Herat and writing indispensable eyewitness accounts of the Timurid realm.',
      '陈诚出使西域与郑和下西洋有何历史呼应？','永乐朝推行海陆并进的对外交往：郑和统宝船经略印度洋，陈诚则率陆路使团贯通河西走廊至帖木儿帝国，其《西域番国志》与马欢《瀛涯胜览》并称明代域外地理双璧。','While Zheng He sailed the Indian Ocean, Chen Cheng reopened overland diplomacy with the Timurids; his travelogues rival Ma Huan’s maritime records.',
      [[1406,'南京','入翰林任吏部员外郎','Ming official in Nanjing','洪武进士，早年曾出使安南与西宁，以干练外交才干获永乐帝赏识。','Passed the palace exam and gained diplomatic experience under Yongle.'],
       [1414,'新疆哈密','出使撒马尔罕与哈烈','Embassy to Timurid Herat','1413年出嘉峪关经哈密、吐鲁番西赴撒马尔罕与哈烈（今赫拉特），1415年归京献《西域番国志》（境内以哈密标丝路门户）。','Passed Hami and Turpan to reach Samarkand and Herat in 1414.',['1414年抵撒马尔罕/赫拉特 · 哈密门户合读','Reached Samarkand & Herat in 1414; Hami gateway context']],
       [1420,'北京','五使西域毕归报京师','Five embassies completed','1413至1420年间五次奉使西域，沟通明朝与帖木儿帝国朝贡贸易，晚年归老江西。','Completed five Central Asian missions by 1420 before retiring to Jiangxi.']],
      [1414,'政','西域番国志：永乐朝陆上丝路百科全书','Encyclopedia of the Ming overland Silk Road','与同时代郑和船队扬帆南海一样，陈诚骑马穿越塔克拉玛干北缘与帕米尔，在撒马尔罕的集市与赫拉特的学堂里逐日记录风物。这份写实冷静的《西域番国志》，为十五世纪中亚史留下了独一无二的中文实录。','Parallel to Zheng He’s voyages, Chen Cheng’s clear-eyed diary of Samarkand and Herat remains a priceless Chinese record of 15th-century Central Asia.',wiki('西域番國志')]);
    life('changshuhong','常书鸿','Chang Shuhong','roc',1904,1994,'杭州人 · 敦煌守护神','Founding Director of Dunhuang Art Institute',['敦煌守护神'],
      wref('常书鸿','常书鸿'),wurl('敦煌研究院'),print('敦煌之子常书鸿.jpg',250,40,560,1026,1368),
      '常书鸿是浙江杭州人，1927年赴法国留学，油画多次入选巴黎沙龙展。1935年在塞纳河畔旧书摊偶见伯希和《敦煌图录》，震撼于祖国千年壁画惨遭劫掠，毅然放弃巴黎优渥生活回国。1943年他穿越河西走廊抵达荒凉的莫高窟，1944年出任国立敦煌艺术研究所首任所长，在无水无电的戈壁中筑沙墙、清积沙、编号临摹壁画，坚守大漠近五十年，终老后长眠莫高窟对面三危山下。',
      'Paris-trained painter from Hangzhou who gave up a European career after seeing Paul Pelliot’s Dunhuang plates in 1935, moved to the desert in 1943, and devoted nearly fifty years to protecting the Mogao Caves.',
      '常书鸿为什么被称为“敦煌守护神”？','1943年他到达莫高窟时，洞窟无人看管、流沙掩门、壁画剥落；他率领第一代敦煌人忍受严寒孤寂与家庭变故，修筑围墙、抢救编号并系统临摹，让莫高窟从荒废走向世界文化遗产保护典范。','Arriving at neglected, sand-buried caves in 1943, he built protective walls, cataloged the grottoes, and trained generations of Dunhuang conservationists.',
      [[1936,'北京','弃巴黎归国任教北平艺专','Returning from Paris','1935年在巴黎见《敦煌图录》深受震动，1936年辞去海外教职归国。','Left Paris in 1936 after encountering Dunhuang photographs to serve China’s art heritage.'],
       [1943,'敦煌莫高窟','西入大漠筹建敦煌研究所','Arriving at Mogao Caves','1943年春抵敦煌莫高窟，1944年任国立敦煌艺术研究所首任所长，开启近半世纪坚守。','Reached the Mogao Caves in 1943 and became founding director of the Dunhuang institute in 1944.'],
       [1994,'敦煌莫高窟','逝世归葬三危山畔','Eternal rest facing Mogao','1994年病逝北京，骨灰依遗愿安葬于莫高窟对面三危山下，生生世世守望敦煌。','Died in 1994; his ashes rest on Mount Sanwei facing the Mogao Caves.']],
      [1943,'史','大漠五十年：从塞纳河畔到莫高窟三危山','From the Seine to fifty years in the desert','1943年的敦煌没有自来水、没有电灯，只有漫天黄沙与摇摇欲坠的千年彩塑。常书鸿用一生回答了一个画家对文明的承诺——“如果来生再活一次，我还要到敦煌去。”','Trading Paris studios for freezing desert mud huts in 1943, Chang devoted his life to saving a millennium of Silk Road art.',wurl('敦煌研究院')]);
  }

  // XXIII. PRC “Two Bombs, One Satellite” and modern Chinese scientific pioneers (100 routes in Vol. IX).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,liangdan:true,
    title:['新中国两弹一星与现代科学群星','Two Bombs, One Satellite & modern science']});
  {
    const wref=(label,page)=>[label,'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page)];
    const wurl=page=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page);
    const life=(id,zh,en,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,chapter)=>{
      const [year,kind,title,titleEn,body,bodyEn,ref,site]=chapter;
      const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
      const [label,link]=vol;
      person(id,zh,en,'prc',[start,end],style,english,aliases,link,label,extra,
        biog,summary,q,answer,answerEn,portrait,events,[year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,ref,site]);
    };
    Object.assign(places,{
      青海海晏221基地:['Haiyan Base 221, Qinghai',100.90,36.96],新疆罗布泊:['Lop Nur, Xinjiang',89.95,40.80],
      新疆马兰基地:['Malan Base, Xinjiang',87.22,42.16],甘肃酒泉:['Jiuquan Launch Center, Gansu',100.29,40.96],
      辽宁葫芦岛:['Huludao, Liaoning',120.84,40.71],湖南怀化安江:['Anjiang, Huaihua (Hunan)',110.15,27.32],
      湖南长沙:['Changsha, Hunan',112.94,28.23],海南三亚:['Sanya, Hainan',109.51,18.25],
      福建厦门:['Xiamen, Fujian',118.09,24.48],昆明:['Kunming, Yunnan',102.71,25.05]
    });

    path('航天奠基与核盾初成 · 归国赤子','Aerospace & nuclear foundations (1948–1970)','钱学森冲破五年阻挠归国掌舵导弹与航天，钱三强筹建核物理团队统筹“两弹”攻关，郭永怀在空难瞬间以身护住绝密试验数据。','Qian Xuesen’s aerospace leadership, Qian Sanqiang’s nuclear organization, and Guo Yonghuai’s ultimate sacrifice.');
    life('qianxuesen','钱学森','Qian Xuesen',1911,2009,'祖籍杭州 · 中国航天之父','Father of Chinese rocketry & spaceflight',['钱老'],wref('钱学森','钱学森'),wurl('东方红一号'),{source:'歸國後的錢學森.png',ext:'png',crop:[40,10,330,393,554]},
      '钱学森祖籍浙江杭州、生于上海，毕业于交通大学，留美获麻省理工硕士与加州理工博士学位，师从冯·卡门创立卡门-钱学森公式。1955年冲破美方五年软禁归国，受命组建国防部第五研究院，主持我国近程导弹、“两弹结合”试验与东方红一号人造卫星总体系统工程，奠定中国航天与系统科学基石，获“两弹一星”功勋奖章。',
      'Caltech-trained aerodynamicist who broke through five years of US detention to return in 1955 and lead China’s missile, spaceflight, and systems-engineering programs.',
      '钱学森为何能以一人之力带动整个中国航天体系？','他不仅精通空气动力学与喷气推进，更把《工程控制论》与现代系统工程管理方法引入科研，在百废待兴的1956年即起草《建立我国国防航空工业的意见书》，培养出孙家栋、王永志等数代航天总师。','Beyond aerodynamics, he introduced systems engineering and trained generations of chief designers starting from his 1956 blueprint.',
      [[1955,'上海','冲破阻挠乘船归国','Returning to China','历经五年软禁交涉，1955年10月由香港抵穗再赴沪京投身国防建设。','Returned to China in October 1955 after five years of detention.'],
       [1966,'甘肃酒泉','主持“两弹结合”试验','Missile-nuclear test','在酒泉发射场组织东风二号甲导弹携带核弹头飞行命中罗布泊靶区。','Directed the 1966 nuclear-tipped missile test from Jiuquan to Lop Nur.'],
       [1970,'甘肃酒泉','东方红一号成功升空','Dong Fang Hong 1 launch','1970年4月24日东方红一号卫星由长征一号送入太空，中国迈入航天时代。','Oversaw China’s first satellite launch on 24 April 1970.']],
      [1970,'史','酒泉发射场与东方红一号：中国航天元年','Dong Fang Hong 1 and China’s space age','1955年归国时，面对“中国人能不能自己造导弹”的提问，钱学森答道：“外国人能搞的，难道中国人不能搞？”十五年后，东方红乐曲从酒泉升空响彻苍穹，成为新中国自立自强的响亮注脚。','Fifteen years after returning in 1955, Qian’s systems engineering carried Dong Fang Hong 1 into orbit from the Gobi Desert.',wurl('东方红一号')]);
    life('qiansanqiang','钱三强','Qian Sanqiang',1913,1992,'浙江湖州人 · 核物理学家','Organizer of China’s nuclear program',['钱所长'],wref('钱三强','钱三强'),wurl('596工程'),print('年轻的钱三强.jpg',75,50,700,850,1176),
      '钱三强原籍浙江湖州、生于绍兴，毕业于清华大学，1937年赴法国巴黎师从约里奥-居里夫妇，与夫人何泽慧共同发现铀核三分裂、四分裂现象。1948年放弃海外学术盛名归国，新中国成立后创建中国科学院近代物理研究所（后原子能研究所），在“两弹一星”工程中荐举邓稼先、于敏、王淦昌等核心栋梁，被誉为“中国原子弹之父”。',
      'Paris-trained nuclear physicist who co-discovered ternary uranium fission with He Zehui, returned in 1948, and recruited and organized the scientific core behind China’s atomic and hydrogen bombs.',
      '钱三强在“两弹”工程中最不可替代的贡献是什么？','除自身杰出的核物理成就外，他以卓越的科学眼光组建了中国第一代核科研“满门忠烈”：亲自点将邓稼先担纲核弹理论、安排于敏提前预研氢弹，为原子弹与氢弹接连突破打下组织根基。','His scientific vision built China’s nuclear research base—personally selecting Deng Jiaxian for atomic design and assigning Yu Min early hydrogen-bomb research.',
      [[1948,'北京','辞巴黎归国执教清华','Returning to Beijing','与何泽慧放弃法国科研条件回到北平，筹建清华大学原子能实验室。','Returned from Paris with He Zehui in 1948 to build nuclear research in Beijing.'],
       [1958,'北京','建成首座重水反应堆','First nuclear reactor','主持北京房山原子能所建成我国第一座实验性重水反应堆与回旋加速器。','Built China’s first experimental heavy-water reactor and cyclotron in 1958.'],
       [1964,'新疆罗布泊','第一颗原子弹试验成功','First atomic test','所统筹培养的核物理核心团队于1964年10月16日在罗布泊成功起爆。','His recruited teams achieved China’s first atomic detonation on 16 October 1964.']],
      [1964,'史','点将邓稼先与提前布局氢弹：核盾背后的伯乐','Architect of China’s nuclear talent','1958年组建核武器研究所时，钱三强力荐年仅三十四岁的邓稼先挑大梁；1961年原子弹尚未试爆，他又前瞻性安排于敏启动氢弹原理预研，使中国从原子弹到氢弹仅用两年零八个月。','By recruiting Deng Jiaxian in 1958 and initiating Yu Min’s hydrogen-bomb studies in 1961, Qian enabled China’s remarkably swift nuclear breakthroughs.',wurl('596工程')]);
    life('guoyonghuai','郭永怀','Guo Yonghuai',1909,1968,'山东荣成人 · 力学大师','Aerodynamics & nuclear weapons pioneer',['郭先生'],wref('郭永怀','郭永怀'),wurl('两弹一星'),print('郭永怀烈士.jpg',120,10,720,957,1337),
      '郭永怀是山东荣成人，先后就读北京大学、西南联大，1945年获加州理工博士学位，任康奈尔大学教授，创立跨声速流动与奇异摄动理论（PLK方法）。1956年焚毁手稿冲破阻挠归国，任中科院力学所副所长与九院副院长，是唯一在核弹、导弹与人造卫星三个领域均获追授“两弹一星”功勋奖章的科学家。1968年12月5日乘机返京失事，遇难瞬间与警卫员牟方东紧紧抱住装有热核试验绝密数据的公文包。',
      'Cornell aerodynamics professor who returned in 1956 to work across China’s nuclear, missile and satellite programs; in a 1968 plane crash he shielded classified test data with his own body.',
      '郭永怀为何是唯一横跨“两弹一星”三领域的功勋科学家？','他既用力学与结构分析解决原子弹、氢弹内爆与弹头再入气动加热难题，又参与导弹与东方红一号卫星总体力学攻关；1968年他护住的热核数据完好无损，二十二天后该次试验圆满成功。','His mechanics expertise bridged nuclear implosion, missile reentry, and satellite design; the data he shielded in the 1968 crash enabled a successful test 22 days later.',
      [[1956,'北京','归国任中科院力学所副所长','Returning to Mechanics Institute','放弃康奈尔大学终身教职，携夫人李佩归国与钱学森共事。','Left a tenured Cornell chair in 1956 to co-lead the Institute of Mechanics in Beijing.'],
       [1963,'青海海晏221基地','赴青海高原攻关核弹力学','Working at Qinghai Base 221','常年奔波北京与海拔三千多米的青海金银滩基地，攻克内爆结构难关。','Worked at 3,200-meter Qinghai Base 221 solving nuclear structural mechanics.'],
       [1968,'北京','空难瞬间以身护绝密资料','Final sacrifice','1968年12月5日自青海返京在首都机场迫降失事，与警卫员以身护住绝密文件袋。','Died in a Beijing landing crash on 5 December 1968 while shielding classified test data.']],
      [1968,'史','1968年12月5日：烈火中完好无损的公文包','The intact briefcase in the 1968 crash','当人们在首都机场失事飞机残骸中艰难分开两具紧抱在一起的遗体时，夹在郭永怀与警卫员胸口之间的那份绝密热核数据公文包竟完好无损。二十二天后，罗布泊上空再次升起蘑菇云。','Separated from his bodyguard’s embrace in the wreckage, the briefcase of thermonuclear test data between their chests survived unscathed—guiding a successful test 22 days later.',wurl('两弹一星')]);

    path('大漠惊雷与氢弹丰碑 · 隐姓埋名','Atomic & hydrogen bomb pioneers (1958–1986)','邓稼先隐姓埋名二十八载扎根青海与罗布泊，于敏在上海“百日会战”突破氢弹构型，王淦昌以一句“我愿以身许国”化名王京铸剑大漠。','Deng Jiaxian’s 28 years in secrecy, Yu Min’s hydrogen-bomb breakthrough, and Wang Ganchang’s pledge to serve the nation.');
    life('dengjiaxian','邓稼先','Deng Jiaxian',1924,1986,'安徽怀宁人 · 两弹元勋','Chief theorist of China’s atomic & hydrogen bombs',['老邓'],wref('邓稼先','邓稼先'),wurl('596工程'),print('Deng_Jiaxian_1949.jpg',100,20,330,537,806),
      '邓稼先是安徽怀宁人，西南联大物理系毕业，1950年获美国普渡大学物理学博士学位，第九天即启程归国，被称为“娃娃博士”。1958年受命担任核武器研究所理论部主任，告别妻儿隐姓埋名二十八年，在青海金银滩221基地与新疆罗布泊用算盘与手摇计算机完成第一颗原子弹与氢弹核心理论设计；1979年因徒手寻找未爆弹片遭受强辐射，1986年病逝前仍与于敏联名上书推动核武器技术跨越。',
      'Purdue PhD who returned nine days after graduation in 1950 and spent 28 years in strict secrecy designing China’s first atomic and hydrogen bombs at Qinghai Base 221 and Lop Nur.',
      '邓稼先隐姓埋名二十八年，连家人都不知道他在做什么吗？','1958年接受任务当晚他只对夫人许鹿希说“要调动工作，以后家里的事我就不能管了”。直到1986年他病重弥留之际，国家才首次解密并公开“两弹元勋邓稼先”的事迹。','He told his wife only that he was changing jobs and could no longer manage family affairs; his role remained classified until shortly before his death in 1986.',
      [[1958,'北京','领命出任核武器理论部主任','Taking charge of nuclear theory','带领二十八位刚毕业的大学生从零推导原子弹起爆状态方程。','Led 28 young graduates in deriving atomic implosion equations from scratch.'],
       [1964,'新疆罗布泊','第一颗原子弹成功起爆','First atomic detonation','1964年10月16日主持理论设计的中国首颗原子弹在罗布泊试验成功。','Saw his team’s first atomic bomb detonate at Lop Nur on 16 October 1964.'],
       [1986,'北京','病逝北京 · 绝笔建言核科技','Final memorandum & death','长期受核辐射侵蚀，1986年7月逝世前与于敏联合提交关键技术建议书。','Died in July 1986 after co-authoring a strategic nuclear-technology proposal with Yu Min.']],
      [1964,'史','算盘算出的原子弹：二十八年隐姓埋名','Calculated by abacus: 28 years in secrecy','苏联专家撤走后，邓稼先率领平均年龄二十三岁的理论团队三班倒用手摇计算尺与算盘反复验算九次，硬是攻破了高压状态方程难关。1964年10月16日戈壁巨响那一刻，中国拥有了捍卫和平的核盾牌。','Working three shifts with slide rules and abacuses after Soviet advisers withdrew, Deng’s young team cracked implosion physics and gave China its nuclear shield.',wurl('596工程')]);
    life('yumin','于敏','Yu Min',1926,2019,'河北宁河人 · 中国氢弹之父','Father of China’s hydrogen bomb',['于老'],wref('于敏','于敏'),wurl('于敏构型'),print('于敏早年照.jpg',90,25,580,796,1116),
      '于敏生于河北宁河（今天津宁河），毕业于北京大学物理系，是未曾留洋却享誉世界的本土理论物理学家。1961年受钱三强之托转向氢弹原理探索，隐姓埋名二十八年。1965年秋在上海嘉定利用国产计算机开展“百日会战”，从成堆纸带数据中洞察热核材料自持燃烧机制，独创与美苏迥异的“于敏构型”，使中国于1967年6月17日成功引爆第一颗氢弹，获国家最高科学技术奖与共和国勋章。',
      'Entirely China-educated theoretical physicist who decoded thermonuclear self-ignition during Shanghai’s 1965 “Hundred-Day Campaign”, creating the Yu Min configuration for China’s 1967 hydrogen bomb.',
      '为什么国际核物理界称赞“于敏构型”独树一帜？','世界上独立掌握氢弹构型只有泰勒-乌拉姆构型与于敏构型两种。于敏在缺乏大型电子计算机的条件下凭深厚物理直觉独立开创轻小型化氢弹路径，为中国核威慑的长期可靠性奠定了决定性基础。','One of only two known hydrogen-bomb configurations worldwide, Yu’s independent design enabled compact, long-term reliable thermonuclear weapons.',
      [[1961,'北京','奉命转向氢弹原理预研','Starting hydrogen-bomb research','在原子能所组建轻核理论组，提前三年探索热核聚变基础物理。','Began foundational thermonuclear physics research in Beijing in 1961.'],
       [1965,'上海','上海“百日会战”突破构型','Shanghai Hundred-Day Campaign','在上海嘉定华东计算所夜以继日分析打印纸带，发现氢弹自持燃烧关键原理。','Discovered the key thermonuclear ignition mechanism in Shanghai in autumn 1965.'],
       [1967,'新疆罗布泊','第一颗氢弹空爆试验成功','First hydrogen bomb test','1967年6月17日三百万吨当量氢弹在罗布泊成功空爆，震撼世界。','China’s first hydrogen bomb detonated successfully at Lop Nur on 17 June 1967.']],
      [1965,'史','上海百日会战：一叠纸带里的氢弹密码','The Shanghai Hundred-Day Campaign','1965年秋，于敏在上海一间闷热机房里捧着堆积如山的穿孔计算纸带，忽然从细微数值变化中捕捉到热核点火的物理奥秘，给北京拍出那封著名的暗语电报——“我们几个人去打了一次猎，打上了一只松鼠”。','Porings over stacks of computer printouts in Shanghai in 1965, Yu cracked thermonuclear ignition and telegraphed Beijing in code: “We went hunting and caught a squirrel.”',wurl('于敏构型')]);
    life('wangganchang','王淦昌','Wang Ganchang',1907,1998,'江苏常熟人 · 核物理泰斗','Nuclear physicist & initiator of Project 863',['王京'],wref('王淦昌','王淦昌'),wurl('863计划'),print('年轻时的王淦昌.jpg',105,40,420,618,859),
      '王淦昌是江苏常熟人，清华大学毕业后赴德国柏林大学师从迈特纳获博士学位。早年曾提出验证中微子存在的经典实验方案，1959年在苏联杜布纳发现反西格马负超子震撼世界。1961年受命主持核武器试验研究，当场写下“我愿以身许国”，化名“王京”在青海221基地与罗布泊隐姓埋名十七年；1986年与王大珩、杨嘉墀、陈芳允联名倡议“863计划”，开启中国高技术发展新篇章。',
      'Berlin-trained physicist who proposed neutrino detection and discovered the anti-sigma-minus hyperon before adopting the alias “Wang Jing” for 17 years of nuclear work and co-initiating China’s 863 high-tech program.',
      '王淦昌的“我愿以身许国”发生在哪一年？','1961年4月，五十四岁的王淦昌已在国际粒子物理界功成名就，却毅然放弃继续角逐诺贝尔奖的前沿课题，以“王京”化名奔赴海拔三千多米的青海金银滩爆轰试验场，一去便是十七年。','In April 1961, already an international star in particle physics, he abandoned open research for 17 years under the alias “Wang Jing” at Qinghai’s high-altitude test range.',
      [[1961,'青海海晏221基地','化名“王京”扎根金银滩','Alias “Wang Jing” at Base 221','誓言“我愿以身许国”，在青海高原顶风雪主持爆轰物理实验。','Adopted the alias “Wang Jing” to lead implosion experiments in Qinghai.'],
       [1964,'新疆罗布泊','见证原子弹试验与激光聚变','Lop Nur test & inertial fusion','保障1964年首颗原子弹起爆成功，并同年独立提出激光惯性约束聚变构想。','Helped secure the 1964 atomic test and independently proposed laser inertial fusion.'],
       [1986,'北京','联名倡议“863计划”','Initiating Project 863','1986年3月与王大珩等四位科学家上书中央，推动国家高技术研究发展计划启动。','Co-authored the March 1986 proposal launching China’s 863 high-tech program.']],
      [1961,'政','“我愿以身许国”：从前沿粒子物理到青海爆轰场','“I pledge myself to the nation”','从国际顶尖高能物理舞台骤然消失，在青海风沙中与年轻技术员一起搅炸药、看示波器，王淦昌把一生最黄金的十七年化作“王京”二字；晚年又以八旬高龄倡议“863计划”，目光始终投向国家未来。','Stepping off the world stage of particle physics into Qinghai’s freezing blast ranges, Wang later spent his eighties championing China’s next-generation technology strategy.',wurl('863计划')]);

    path('东方红与深海核盾 · 核试、卫星与潜艇','Nuclear tests, satellites & submarines (1958–1988)','程开甲扎根新疆马兰基地主持三十余次核试验，赵九章奠基东方红一号卫星蓝图，黄旭华隐姓埋名三十年铸就中国第一代核潜艇。','Cheng Kaijia at Malan Base, Zhao Jiuzhang’s satellite blueprint, and Huang Xuhua’s thirty-year nuclear submarine quest.');
    life('chengkaijia','程开甲','Cheng Kaijia',1918,2018,'江苏吴江人 · 中国核司令','Chief designer of China’s nuclear testing',['程司令'],wref('程开甲','程开甲'),wurl('马兰基地'),print('年轻程开甲.jpg',60,40,520,640,941),
      '程开甲是江苏吴江人，浙江大学毕业后赴英国爱丁堡大学师从玻恩获博士学位，1950年归国。1960年起奉命参与核武器研制，1962年受命组建核试验技术研究所，扎根新疆罗布泊马兰基地二十余年，从零建立完整的核试验监测、抗辐射加固与地下平洞/竖井试验体系，主持和参与了三十余次核试验，荣获“两弹一星”功勋奖章、国家最高科学技术奖与“八一勋章”。',
      'Edinburgh-trained physicist who led China’s nuclear testing technology at Malan Base in Xinjiang for over twenty years, overseeing more than thirty atmospheric and underground tests.',
      '程开甲为何被称为“中国核司令”？','核武器不仅要造得出来，更要精准测出百万分之一秒内的爆炸物理数据并安全转入地下试验；程开甲设计了首颗原子弹百米铁塔方案，并在罗布泊戈壁坚守二十余载，建立了中国完整的核试验科学体系。','He engineered the first atomic test tower, millisecond diagnostics, and China’s transition to underground testing during two decades in the Xinjiang desert.',
      [[1962,'新疆马兰基地','扎根马兰建核试验所','Founding Malan test institute','深入新疆罗布泊戈壁筹建核试验技术研究体系，设计首爆铁塔与测试方案。','Established China’s nuclear testing science system at Malan Base in 1962.'],
       [1964,'新疆罗布泊','主持首颗原子弹试验测试','1964 atomic test diagnostics','10月16日首爆获取97%以上关键测试数据，随后主持1967年氢弹空爆与首次地下核试。','Captured over 97% of diagnostic data in 1964 and later led underground tests.'],
       [2018,'北京','百岁辞世 · 功勋永存','Centenarian laureate','晚年获国家最高科学技术奖与八一勋章，2018年卒于北京，享年百岁。','Honored with the State Preeminent Science Award before dying aged 100 in 2018.']],
      [1962,'史','马兰花开：扎根罗布泊二十余年的核试验总师','Twenty years in the desert at Malan','走进罗布泊“死亡之海”时，程开甲已年过四十；他不仅亲下地下核试验坑道勘察，更建立起世界先进的抗核加固学科，把人生最宝贵的二十余载献给了大漠深处的马兰基地。','Spending over twenty years in the Taklamakan margins, Cheng turned Lop Nur’s harsh testing ground into a world-class scientific proving range.',wurl('马兰基地')]);
    life('zhaojiuzhang','赵九章','Zhao Jiuzhang',1907,1968,'浙江吴兴人 · 东方红卫星奠基人','Pioneer of Chinese satellites & geophysics',['赵所长'],wref('赵九章','赵九章'),wurl('东方红一号'),print('1936年的赵九章.jpg',95,5,175,473,630),
      '赵九章祖籍浙江吴兴、生于河南开封，清华大学毕业，德国柏林大学气象学博士，中国现代气象学、地球物理学与空间科学奠基人。1958年苏联发射人造卫星后，他敏锐提出“我们也要搞人造卫星”，担任中科院“581组”副组长，主持制定了东方红一号卫星的总体方案与空间探测计划，推动探空火箭与磁层物理研究，1999年被追授“两弹一星”功勋奖章。',
      'Berlin-trained geophysicist who championed China’s first artificial satellite program in 1958 and laid the scientific blueprint for Dong Fang Hong 1 and Chinese space physics.',
      '赵九章与东方红一号人造卫星有什么渊源？','早在1958年他就牵头开展人造卫星预研，1964年上书中央建议正式立项，1965年出任中科院卫星设计院院长，确立了东方红一号“上得去、抓得住、听得见、看得见”的总体构想。','From 1958 he led satellite feasibility studies and in 1965 headed the Academy’s satellite design institute, shaping Dong Fang Hong 1’s core architecture.',
      [[1947,'南京','主持中央研究院气象所','Directing meteorology','继承竺可桢事业将数学物理引入气象学，推动现代动力气象研究。','Introduced mathematical physics into modern Chinese meteorology in Nanjing.'],
       [1958,'北京','倡议研制中国首颗人造卫星','Launching China’s satellite quest','出任中科院“581组”副组长，开启探空火箭与空间环境探测研究。','Co-led China’s first satellite planning group in Beijing in 1958.'],
       [1965,'北京','任卫星设计院院长定总体方案','Dong Fang Hong 1 blueprint','主持东方红一号总体方案论证，1968年含冤逝世，1999年获追授“两弹一星”功勋奖章。','Directed the Dong Fang Hong 1 design blueprint; posthumously honored in 1999.']],
      [1958,'史','“581组”与卫星蓝图：把目光投向近地轨道','Project 581 and China’s first satellite blueprint','1958年秋，赵九章率代表团赴苏考察空间技术后敏锐意识到自力更生的重要性，回国即组建中国第一支空间科学队伍，从探空火箭到热控电源逐项突破，为十二年后东方红一号升空铺平了道路。','Recognizing the need for self-reliance in 1958, Zhao built China’s first space-physics teams, laying every scientific stone for the 1970 launch.',wurl('东方红一号')]);
    life('huangxuhua','黄旭华','Huang Xuhua',1926,2025,'广东汕尾人 · 中国核潜艇之父','Chief designer of China’s first nuclear submarines',['黄总师'],wref('黄旭华','黄旭华'),wurl('09I型核潜艇'),print('Huang_Xuhua_in_1952_(image_only).jpg',30,10,350,392,432),
      '黄旭华是广东海丰（今汕尾）人，毕业于上海交通大学造船系。1958年受命调入北京参与中国第一代核潜艇（09I型攻击核潜艇与09II型战略核潜艇）研制，从此隐姓埋名三十年，三十年未曾回乡探母。在无外援、无计算机的年代，他带领团队用算盘与磅秤精确计算艇体配重，1970年我国首艘核潜艇在辽宁葫芦岛下水；1988年以六十二岁高龄亲自随艇下潜至水下三百米极限深度，成为世界首位亲历极限深潜的核潜艇总设计师，获共和国勋章。',
      'Naval architect who spent thirty years in secrecy designing China’s first nuclear submarines—using abacuses and scales to balance hull weight—and personally joined the 1988 300-meter deep-dive test at age sixty-two.',
      '黄旭华为什么在1988年坚持亲自参加300米极限深潜？','极限深潜风险极高，他作为总设计师说“深潜不是为了冒险，而是对全艇数据有底，同时给全艇一百七十名官兵吃颗定心丸”。那次试验圆满成功，中国由此具备了可靠的深海战略威慑能力。','At sixty-two he boarded the submarine to reassure its 170 crewmen and verify his calculations firsthand during the high-risk 300-meter test dive.',
      [[1958,'北京','奉命隐姓埋名研核潜艇','Secret nuclear submarine mission','被选调入京参与09工程，此后三十年严格保密、与家乡断绝音信。','Joined the top-secret nuclear submarine design team in Beijing in 1958.'],
       [1970,'辽宁葫芦岛','首艘核潜艇“长征一号”下水','First nuclear submarine launched','1970年12月26日我国第一艘攻击核潜艇在葫芦岛造船厂下水，1974年服役。','China’s first nuclear submarine launched at Huludao on 26 December 1970.'],
       [1988,'武汉','主持极限深潜 · 扎根七一九所','Deep dive & Wuhan institute','长期扎根武汉中国船舶719所，1988年亲随艇完成水下300米极限深潜试验，2025年卒于武汉。','Based in Wuhan, he joined the 1988 300-meter deep dive and died in 2025 aged 98.']],
      [1970,'史','算盘与磅秤造出的核潜艇：赫赫而无名三十年','Built with abacuses and scales: thirty years unnamed','为了确保核潜艇重心毫厘不差，黄旭华要求每块钢板、每截电缆进艇前都用磅秤过称记账；为了保密，他三十年里只给老母亲寄汇款单却从不言明去处。1970年葫芦岛一声汽笛，中国成为世界第五个拥有核潜艇的国家。','Weighing every cable and steel plate on scales to balance the hull, Huang kept his mission secret even from his mother for thirty years until Huludao’s historic launch.',wurl('09I型核潜艇')]);

    path('稻穗、医仁与哥德巴赫 · 民生与纯粹科学','Rice, medicine & pure math (1953–2021)','袁隆平从安江稻田到海南三亚攻克杂交水稻，林巧稚在协和亲手迎接五万新生命，顾方舟在昆明研成小儿麻痹糖丸，陈景润在六平米小屋摘下哥德巴赫猜想明珠。','Yuan Longping’s hybrid rice, Lin Qiaozhi’s obstetrics, Gu Fangzhou’s polio vaccine sugar pills, and Chen Jingrun’s Goldbach theorem.');
    life('yuanlongping','袁隆平','Yuan Longping',1930,2021,'江西德安人 · 杂交水稻之父','Father of hybrid rice',['袁老'],wref('袁隆平','袁隆平'),wurl('杂交水稻'),{source:'Yuan_Longping_at_news_conference_(cropped).png',ext:'png',crop:[40,25,460,538,717]},
      '袁隆平祖籍江西德安、生于北平，毕业于西南农学院，1953年赴湖南怀化安江农校任教。面对饥荒记忆，他打破国际遗传学界“水稻无杂交优势”的定论，1964年在稻田发现天然雄性不育株，1970年其团队在海南三亚发现野生稻雄性不育株（“野败”），1973年成功实现三系法杂交水稻配套，亩产跃升两成以上，随后又引领两系法与超级杂交稻攻关，获首届国家最高科学技术奖与共和国勋章。',
      'Agronomist who challenged textbook dogma from a rural Hunan school, discovered the “wild abortive” rice line in Hainan in 1970, and developed high-yield hybrid rice that helped feed hundreds of millions.',
      '海南三亚的“野败”对杂交水稻成功起了什么决定性作用？','此前人工培育的不育系难以稳定保持不育特性；1970年助手李必湖在三亚南红农场沼泽地发现一株花粉败育的野生稻（“野败”），袁隆平慷慨将其材料分享给全国协作组，三年内即攻克三系配套难关。','The 1970 discovery of a wild male-sterile rice plant in Sanya—shared openly by Yuan with nationwide teams—unlocked stable three-line hybrid rice within three years.',
      [[1964,'湖南怀化安江','安江稻田发现不育株','First sterile rice plant','在湖南安江农校烈日下排查一万四千余穗稻株，找到六株天然雄性不育株。','Found six naturally male-sterile rice plants after inspecting 14,000 panicles in Hunan.'],
       [1970,'海南三亚','南繁基地发现“野败”','“Wild abortive” breakthrough','在海南三亚发现野生稻不育株“野败”，为全国三系法杂交稻打开突破口。','Team discovered the crucial “wild abortive” wild rice line in Sanya in 1970.'],
       [1973,'湖南长沙','三系法杂交水稻育成推广','Hybrid rice nationwide','在长沙及全国大面积推广杂交水稻并惠及亚非数十国，2021年卒于长沙。','Scaled hybrid rice across China and globally before dying in Changsha in 2021.']],
      [1973,'政','禾下乘凉梦：从安江农校到海南南繁田','Dreaming of shade beneath giant rice stalks','从偏远湘西的安江农校起步，穿着胶鞋下田六十余年，袁隆平把论文写在了中国与世界的万里稻浪里。他一生只有两个朴素梦想：一是禾下乘凉梦，二是杂交水稻覆盖全球梦。','Starting in a remote Hunan agricultural school, Yuan spent over sixty years wading through paddies to turn hybrid rice into a global pillar of food security.',wurl('杂交水稻')]);
    life('linqiaozhi','林巧稚','Lin Qiaozhi',1901,1983,'福建厦门人 · 万婴之母','Founder of modern Chinese obstetrics & gynecology',['林大夫'],wref('林巧稚','林巧稚'),wurl('北京协和医院'),print('林巧稚.jpg',55,35,310,416,551),
      '林巧稚生于福建厦门鼓浪屿，1929年毕业于北京协和医学院获医学博士学位，后赴英美深造，成为北京协和医院首位中国籍妇产科主任与1955年中国科学院首批学部委员中唯一的女性。她一生未婚，却亲手接生五万余名婴儿，开创中国现代胎儿宫内呼吸、新生儿溶血换血治疗与妇科肿瘤普查，临终前仍在病榻间口述急诊叮嘱，把全部积蓄捐给幼儿园与医学教育。',
      'Xiamen-born Peking Union Medical College graduate who became its first Chinese OB-GYN chair and the sole female founding academician of the Chinese Academy of Sciences, delivering over 50,000 babies.',
      '林巧稚为什么被尊称为“万婴之母”？','她从医五十余年，在协和与北京街头巷尾亲手迎接了五万多名新生命，许多孩子被父母起名为“念林”“爱林”“敬林”；她更牵头在全国推行妇科常见病普查，大幅降低了孕产妇与新生儿死亡率。','Delivering over 50,000 infants across five decades and pioneering nationwide maternal screenings, she dramatically reduced maternal and infant mortality.',
      [[1921,'福建厦门','离鼓浪屿考入北京协和','Leaving Xiamen for PUMC','在厦门考场上因救护晕倒考生几乎误场，反以镇定医德获协和医学院破格录取。','Admitted to Peking Union Medical College after calmly aiding a fainting examinee in Xiamen.'],
       [1940,'北京','任协和首位中国籍妇产科主任','Chair of OB-GYN at PUMC','在战乱关闭协和期间于北京东堂子胡同开私人诊所坚持接诊贫苦产妇。','Became PUMC’s first Chinese OB-GYN chair and kept treating poor mothers through wartime.'],
       [1955,'北京','当选首届中科院女学部委员','First female CAS academician','1955年成为首届中科院唯一女学部委员，主导全国妇产医学与绒癌研究，1983年卒于北京。','Named the sole female founding CAS academician in 1955; died in Beijing in 1983.']],
      [1955,'史','协和五万次啼哭：一生未婚的“万婴之母”','Fifty thousand first cries at Peking Union','“我的唯一伴侣就是床头那部电话。”半个多世纪里，无论深夜风雪还是高龄病榻，只要产房来电林巧稚便即刻起身。她用一生把现代产科学从洋楼带进了中国千家万户。','“My only companion is the telephone beside my bed.” For over fifty years, Lin brought modern obstetrics from elite wards to ordinary Chinese families.',wurl('北京协和医院')]);
    life('gufangzhou','顾方舟','Gu Fangzhou',1926,2019,'浙江宁波人 · 糖丸爷爷','Creator of China’s oral polio vaccine sugar pills',['糖丸爷爷'],wref('顾方舟','顾方舟'),wurl('脊髓灰质炎疫苗'),print('人民科学家顾方舟.jpg',30,15,375,435,580),
      '顾方舟生于浙江宁波，北京大学医学院毕业，留苏获病毒学副博士学位。1957年国内多地暴发脊髓灰质炎（小儿麻痹症），他临危受命率队攻关，1959年赴云南昆明深山自建医科院医学生物学研究所疫苗基地。为检验活疫苗安全性，他不仅以身试药，更毅然给刚满月的儿子服下首批疫苗；为方便农村儿童服用与储运，又独创“脊灰减毒活疫苗糖丸”，使中国于2000年被世卫组织认证为无脊灰国家，获“人民科学家”国家荣誉称号。',
      'Virologist who built China’s polio vaccine production base in Kunming, tested the live vaccine on himself and his infant son, and invented sweet vaccine sugar pills that eradicated polio in China.',
      '顾方舟为什么把脊灰疫苗做成“糖丸”？','液态疫苗不仅口感微苦让幼童抗拒，而且在当时中国农村极难冷藏运输；顾方舟团队用奶粉、奶油、葡萄糖包裹活疫苗制成常温下可保存数日的糖丸，让亿万城乡儿童在甜甜一笑中远离终身残疾。','Liquid vaccines were bitter and required cold chains scarce in rural China; encapsulating live vaccine in sweet milk-sugar pills allowed mass immunization of hundreds of millions of children.',
      [[1957,'北京','临危受命攻关脊灰疫苗','Polio vaccine mission','针对国内频发的小儿麻痹症疫情，受命研究脊髓灰质炎减毒活疫苗。','Tasked in 1957 with developing a polio vaccine for China’s children.'],
       [1960,'昆明','昆明基地试产并发明糖丸','Sugar-pill vaccine in Kunming','在昆明玉案山白手起家建起疫苗基地，以身试药并研制出享誉世界的糖丸剂型。','Built the Kunming vaccine institute and developed the oral sugar-pill vaccine.'],
       [2000,'北京','见证中国实现无脊灰认证','Polio-free China certified','2000年代表中国在世卫组织“中国消灭脊髓灰质炎证实报告”上签字，2019年卒于北京。','Signed the WHO certificate declaring China polio-free in 2000; died in 2019.']],
      [1960,'史','一颗糖丸护两代人：昆明玉案山上的脊灰克星','One sweet pill protecting generations','1960年的昆明山沟里没有现成厂房，顾方舟和同事们自己挖洞、拉电线建起实验室；为了证明活疫苗对婴幼儿绝对安全，他瞒着妻子给满月幼子喂下第一勺疫苗。四十年后，七十四岁的他亲笔签下中国消灭脊灰的证书。','Testing the first infant dose on his own month-old son in Kunming, Gu lived to sign the 2000 WHO certification declaring China polio-free.',wurl('脊髓灰质炎疫苗')]);
    life('chenjingrun','陈景润','Chen Jingrun',1933,1996,'福建福州人 · 数论大师','Mathematician who proved Chen’s theorem (1+2)',['陈先生'],wref('陈景润','陈景润'),wurl('陈氏定理'),print('Chen_Jingrun.jpg',30,15,385,445,600),
      '陈景润是福建福州人，1953年毕业于厦门大学数学系，因发表改进华罗庚《堆垒素数论》的论文获华罗庚赏识，1957年破格调入中国科学院数学研究所。在仅有六平方米的简陋小屋里，他借煤油灯与几麻袋稿纸十年如一日钻研筛法，1966年发表简报、1973年发表完整论文证明“每一个充分大的偶数都可以表示为一个素数及一个不超过两个素数的乘积之和”（即哥德巴赫猜想“1+2”），被国际数学界命名为“陈氏定理”，至今仍是该猜想最接近终点的里程碑。',
      'Xiamen University graduate recruited by Hua Luogeng who worked in a six-square-meter room to prove Chen’s theorem (1+2) on the Goldbach conjecture—still the closest major result to date.',
      '“1+2”和“1+1”到底是什么意思？','哥德巴赫猜想（简称“1+1”）断言任何大于2的偶数都可写成两个素数之和；陈景润证明的“1+2”指任意充分大偶数可写成1个素数加最多2个素数的乘积，是两百余年来攻克这座数学皇冠明珠最辉煌的突破。','Goldbach’s conjecture (“1+1”) posits every even integer >2 is a sum of two primes; Chen’s “1+2” proved every sufficiently large even integer is a prime plus a product of at most two primes.',
      [[1953,'福建厦门','毕业于厦门大学潜心数论','Xiamen University years','在厦大图书馆资料室任管理员期间研读华罗庚《堆垒素数论》并写出改进论文。','Studied Hua Luogeng’s number theory while working as a library clerk at Xiamen University.'],
       [1957,'北京','获华罗庚赏识调入数学所','Recruited by Hua Luogeng','受华罗庚破格调入北京中科院数学研究所，开启冲击哥德巴赫猜想之路。','Joined the Chinese Academy of Sciences Institute of Mathematics in Beijing in 1957.'],
       [1973,'北京','发表“1+2”陈氏定理全文','Chen’s theorem published','在六平方米小屋用数麻袋草稿纸完成完整证明，震动世界数学界，1996年卒于北京。','Published the full proof of Chen’s theorem in 1973; died in Beijing in 1996.']],
      [1973,'史','六平方米小屋与几麻袋草稿纸：攀登哥德巴赫猜想','A six-square-meter room and Chen’s theorem','1978年徐迟报告文学《哥德巴赫猜想》发表后，埋首六平方米锅炉房小屋演算素数的陈景润成为改革开放前夕亿万青年的科学灯塔，也点燃了整代中国人向科学进军的春天。','Working by dim light with sacks of scratch paper, Chen’s 1973 theorem inspired an entire generation of young Chinese to embrace science in 1978.',wurl('陈氏定理')]);
  }

  // XXIV. Chinese medicine, agronomy/craft, and masters of painting, tea & calligraphy (452 figures).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,baigong:true,
    title:['中华医药、农工与书画百工','Medicine, crafts & masters of painting']});
  {
    const ai24=(col,row)=>({sheet:24,crop:[512*col,512*row,512,1024,1024]});
    const wurl=page=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page);
    const life=(id,zh,en,dyn,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,chapter,dates)=>{
      const [year,kind,title,titleEn,body,bodyEn,ref,site]=chapter;
      const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
      const [label,link]=vol;
      person(id,zh,en,dyn,[start,end],style,english,aliases,link,label,extra,
        biog,summary,q,answer,answerEn,portrait,events,[year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,ref,site],dates);
    };
    Object.assign(places,{
      河北任丘:['Renqiu, Hebei',116.10,38.71],山东临淄:['Linzi, Shandong',118.30,36.82],
      陕西咸阳:['Xianyang, Shaanxi',108.71,34.33],河南南阳:['Nanyang, Henan',112.53,32.99],
      陕西耀州:['Yaozhou, Shaanxi',108.98,34.91],山东寿光:['Shouguang, Shandong',118.79,36.86],
      开封汴梁:['Kaifeng (Bianliang)',114.31,34.80],江西分宜:['Fenyi, Jiangxi',114.69,27.81],
      湖北天门:['Tianmen (Jingling), Hubei',113.17,30.66],浙江富阳:['Fuyang (Fuchun River)',119.96,30.05],
      江苏无锡:['Wuxi, Jiangsu',120.31,31.49],江苏苏州:['Suzhou, Jiangsu',120.59,31.30]
    });

    path('悬壶济世与医圣药王 · 中医临床根基','Masters of Chinese medicine (400 BCE–682)','战国扁鹊周游列国奠定望闻问切四诊法，东汉医圣张仲景著《伤寒杂病论》确立辨证论治，唐代药王孙思邈以《千金方》与《大医精诚》垂范千古。','Bian Que’s four diagnostic methods, Zhang Zhongjing’s clinical treatise, and Sun Simiao’s medical ethics.');
    life('bianque','扁鹊','Bian Que','zhanguo',-407,-310,'姓秦名越人 · 渤海郑人','Legendary founder of Chinese diagnostics',['秦越人'],
      ['《史记》卷一百五·扁鹊仓公列传',wiki('史記/卷105')],wurl('扁鹊'),print('Chinese_woodcut,_Famous_medical_figures;_Portrait_of_Bian_Que_Wellcome_L0039317.jpg',175,215,155,533,800),
      '扁鹊姓秦名越人，战国时期渤海郡郑（今河北任丘）人。他游医齐、赵、魏、秦诸国，随俗为变，兼长内科、妇科、儿科与针灸，确立望、闻、问、切“四诊法”并首重脉诊。《史记》记载其望齐桓侯之色而知病入骨髓、针灸救活虢太子尸厥等著名医案，后入秦为太医令李醯所忌被害，成为中国医学史上最早立传的名医宗师。',
      'Warring States physician Qin Yueren, famed as Bian Que, who traveled across rival states, pioneered pulse diagnosis and the four-method clinical exam, and received the earliest medical biography in Sima Qian’s Shiji.',
      '《史记》中扁鹊为何横跨数百年？','司马迁在《扁鹊列传》中整合了战国诸地多个神医传说，学界一般认为“扁鹊”既是战国名医秦越人之号，也是当时民间对游方名医学派的尊称。','Historians note that Sima Qian combined accounts of Qin Yueren with wider Warring States healer traditions under the honorific title Bian Que.',
      [[-380,'河北任丘','习医渤海开启游医之路','Origins in Bohai','早年于渤海郡郑（今河北任丘）从长桑君学医，习脉诊与方药。','Trained in pulse diagnosis and herbal medicine in Hebei.',['约战国中期 · 传世年代合读','Mid-Warring States; traditional chronology']],
       [-360,'山东临淄','过齐见桓侯望色断病','Diagnosing Lord Huan of Qi','游医齐国临淄，望齐桓侯面色预判病势由腠理入骨髓，留“讳疾忌医”典故。','Warned Qi’s ruler by complexion alone, inspiring the idiom on hiding illness.',['约战国中期 · 齐国医案','Mid-Warring States; Qi case']],
       [-310,'陕西咸阳','入秦行医遭忌遇害','Final journey to Qin','晚年西入秦国咸阳，因医术高明遭秦太医令李醯嫉妒派人刺杀。','Assassinated in Qin after outshining the court physician.',['约前310年前后 · 传世年代合读','c. 310 BCE; traditional date']]],
      [-360,'史','望闻问切与讳疾忌医：中国最早的名医列传','Four diagnostic methods in the Shiji','司马迁在《史记》中专辟《扁鹊仓公列传》，把民间医家与帝王将相并列。扁鹊在齐国“望而知之”的警示，不仅确立了中医四诊合参传统，更道出了防微杜渐的千古哲理。','By giving Bian Que a full Shiji biography, Sima Qian placed clinical medicine alongside statesmanship, preserving the four-method exam for two millennia.'],
      ['约前407年','约前310年']);
    life('zhangzhongjing','张仲景','Zhang Zhongjing','donghan',150,219,'名机 · 南阳涅阳人 · 医圣','Sage of Chinese medicine',['张机'],
      ['张仲景《伤寒杂病论》自序',wiki('傷寒論')],wurl('张仲景'),print('Chinese_woodcut,_Famous_medical_figures;_Zhang_Zhongjing_Wellcome_L0039319.jpg',185,220,145,533,800),
      '张仲景名机，东汉南阳涅阳（今河南邓州、南阳一带）人，曾举孝廉、传任长沙太守。建安年间大疫频发，其宗族二百余口不到十年死去三分之二，其中十分之七死于伤寒。他痛感时弊，勤求古训、博采众方，写成十六卷《伤寒杂病论》（后世分为《伤寒论》与《金匮要略》），首次系统建立六经辨证与理法方药完备体系，被后世尊为“医圣”。',
      'Eastern Han physician from Nanyang who survived devastating late-Han epidemics that killed two-thirds of his clan and authored Treatise on Cold Damage, founding Chinese clinical medicine.',
      '《伤寒杂病论》为什么被称作“众方之祖”？','张仲景创造性地将外感热病归为六经传变，确立“观其脉证，知犯何逆，随证治之”的辨证论治原则，所载桂枝汤、麻黄汤、小柴胡汤等百余首经方至今仍广泛用于临床。','His six-channel framework and formulas such as Guizhi and Xiaochaihu decoctions established syndrome differentiation and remain in clinical use today.',
      [[175,'河南南阳','师从同郡张伯祖习医','Training in Nanyang','早年于故乡南阳刻苦钻研医典，渐成名医。','Studied medicine under local master Zhang Bozu in Nanyang.',['东汉灵帝间 · 南阳习医','Late 2nd c.; Nanyang training']],
       [200,'湖南长沙','传任长沙太守坐堂行医','Serving in Changsha','相传任长沙太守期间每月初一、十五在大堂为百姓诊病，留“坐堂医”佳话。','Traditionally recalled for holding public clinics in the Changsha government hall.',['建安年间 · 长沙合读','Jian’an era; Changsha tradition']],
       [205,'河南南阳','撰《伤寒杂病论》传世','Treatise on Cold Damage','痛惜建安大疫夺去宗族百余人性命，勤求古训写就《伤寒杂病论》。','Completed his monumental clinical treatise after devastating Jian’an epidemics.',['约建安十年 · 成书合读','c. 205; treatise composition']]],
      [205,'政','建安大疫与《伤寒杂病论》：确立辨证论治','Epidemics and clinical syndrome differentiation','在兵燹与瘟疫交织的东汉末年，张仲景在自序里沉痛写下宗族十去其七的惨剧。他没有退向玄虚祈禳，而是以冷静的临床观察归纳出严密的辨证施治体系，为中医立下千年临床准绳。','Facing catastrophic epidemics at the end of the Han, Zhang rejected superstition for systematic clinical observation that shaped Chinese medicine for 1,800 years.',wiki('傷寒論')],
      ['约150年','约219年']);
    life('sunsimiao','孙思邈','Sun Simiao','tang',581,682,'京兆华原人 · 药王','King of Medicine & author of Thousand Gold Formulas',['孙真人'],
      ['《旧唐书》卷一百九十一·方伎传',wiki('舊唐書/卷191')],wiki('備急千金要方'),print('Chinese_woodcut,_Famous_medical_figures;_Sun_Simiao_Wellcome_L0039324.jpg',210,225,140,533,800),
      '孙思邈是唐代京兆华原（今陕西铜川耀州）人，博通经史百家与道佛典籍，曾屡辞隋文帝、唐太宗、唐高宗征召，隐居太白山与耀州五台山（今药王山）采药济世。他认为“人命至重，有贵千金”，历数十年写成《备急千金要方》《千金翼方》六十卷，收录五千余方，首创妇科、儿科专卷，其开篇《大医精诚》成为中国医德最高典范，寿逾百岁卒于永淳元年（682年）。',
      'Centenarian Tang physician from Shaanxi who declined imperial posts to compile Essential Formulas Worth a Thousand Gold and authored China’s foundational code of medical ethics.',
      '《大医精诚》提出了怎样的行医准则？','孙思邈主张医生须兼具“精”（医术精湛）与“诚”（品德赤诚），无论贵贱贫富、老幼妍媸，皆应一视同仁，“不得问其贵贱贫富，怨亲善友”，至今仍是医学生必诵经典。','He demanded both technical mastery (“jing”) and compassion (“cheng”), treating rich and poor, friend and foe with equal devotion.',
      [[630,'长安','屡辞朝廷征召隐居采药','Declining court office','唐太宗、高宗先后召至京师赐官，孙思邈固辞不受，返山潜心医学。','Repeatedly declined imperial appointments in Chang’an to practice freely.',['贞观至显庆间 · 长安合读','Early Tang; Chang’an context']],
       [652,'陕西耀州','成《备急千金要方》三十卷','Thousand Gold Formulas','于故乡耀州与终南山整理毕生医案，永徽三年写成《备急千金要方》。','Completed Essential Formulas Worth a Thousand Gold in 652.'],
       [682,'陕西耀州','成《千金翼方》百岁辞世','Supplement & centenarian death','晚年再撰《千金翼方》三十卷补遗，永淳元年（682年）卒于故里，寿逾百岁。','Completed his 30-chapter supplement before dying aged over 100 in 682.']],
      [652,'文','大医精诚：人命至重，有贵千金','Medical ethics worth a thousand gold','“凡大医治病，必当安神定志，无欲无求，先发大慈恻隐之心，誓愿普救含灵之苦。”孙思邈在公元652年写下的《大医精诚》，比近代医学伦理学早了一千余年，至今仍温暖着每一代医者。','Written in 652, Sun’s essay on medical ethics demanded equal compassion for every suffering soul—a timeless counterpart to the Hippocratic oath.',wiki('備急千金要方')],
      ['约581年','682年']);

    path('齐民要术与天工开物 · 农工格致百科','Agronomy, printing & technology (533–1637)','北魏贾思勰撰《齐民要术》，北宋布衣毕昇发明胶泥活字，晚明徐光启合译《几何原本》并著《农政全书》，宋应星田野调研成《天工开物》。','Jia Sixie’s agronomy, Bi Sheng’s movable type, Xu Guangqi’s geometry & agriculture, and Song Yingxing’s craft encyclopedia.');
    life('jiasixie','贾思勰','Jia Sixie','nanbei',480,550,'北魏齐郡益都人 · 高阳太守','Northern Wei agronomist & author of Qimin Yaoshu',['贾太守'],
      ['贾思勰《齐民要术》自序',wiki('齊民要術')],wurl('齐民要术'),print('贾思勰像.jpg',365,145,110,800,600),
      '贾思勰是北魏齐郡益都（今山东寿光、青州一带）人，曾任高阳郡太守。面对战乱后北方农业凋敝，他遍访齐鲁、晋冀老农并亲身试种畜牧，约于533至544年间写成十卷九十二篇的《齐民要术》。全书系统总结黄河中下游耕作保墒、绿肥轮作、果树嫁接、畜牧兽医与酿造食品加工技术，是世界现存最早、最完整的农学百科全书。',
      'Northern Wei prefect in Shandong who interviewed veteran farmers and conducted field experiments to author Qimin Yaoshu (c. 533–544), the world’s earliest surviving comprehensive agricultural manual.',
      '《齐民要术》中的“齐民”是什么意思？','“齐民”即平民百姓；“要术”指谋生安民的实用技艺。贾思勰在序言中强调“采捃经传，爰及歌谣，询之老成，验之行事”，把田间经验提升到了科学农学高度。','“Qimin” means ordinary commoners; Jia combined classical texts with folk songs, farmer interviews and firsthand trials to serve everyday livelihoods.',
      [[520,'洛阳','仕北魏历官考察中原农事','Northern Wei service','早年仕北魏并游历河北、山西、河南等地，留心各地耕作畜牧异同。','Observed farming and livestock practices across North China under Northern Wei.',['北魏后期 · 中原游历','Late Northern Wei; travels']],
       [535,'山东寿光','任高阳太守撰《齐民要术》','Writing Qimin Yaoshu','任高阳郡太守（今山东寿光一带），约533—544年写成《齐民要术》十卷。','Compiled the ten-volume Qimin Yaoshu while serving in Shandong.',['约533—544年 · 东魏成书','c. 533–544; composition']],
       [544,'山东寿光','总结旱作农学惠泽千年','Legacy in agronomy','所创耕耙耱防旱保墒体系与轮作绿肥法被后世沿用逾千年。','His dryland tillage and crop-rotation methods guided Chinese farming for a millennium.',['约6世纪中叶 · 卒年无确载','Mid-6th c.; death year unknown']]],
      [535,'政','采之老农，验之行事：《齐民要术》的实证精神','Empirical agronomy in Qimin Yaoshu','当六朝士族沉溺清谈玄言时，高阳太守贾思勰却俯身田埂，把老农谚语、种子选育、嫁接时令与酱醋酿造一一记录验证。这部十一万字的农书，至今读来仍满是泥土与烟火的温度。','While elites debated metaphysics, Jia walked the furrows of Shandong, recording seed selection, grafting and fermentation with empirical rigor.',wiki('齊民要術')],
      ['约480年','约550年']);
    life('bisheng','毕昇','Bi Sheng','beisong',972,1051,'北宋布衣发明家','Inventor of ceramic movable-type printing',['毕布衣'],
      ['沈括《梦溪笔谈》卷十八·技艺',wiki('夢溪筆談/卷18')],wurl('毕昇'),print('Beijing.Musee_imprimerie.caracteres_mobiles.Bisheng.jpg',5,180,105,530,800),
      '毕昇是北宋庆历年间（1041—1048）的平民工匠。针对雕版印刷刻一书须费数年、一字出错整版报废的局限，他独创胶泥活字印刷术：用细黏土刻制单字反文，火烧成陶质坚硬活字，在铁板上敷松脂、蜡与纸灰混合剂，置铁范排满活字，微火烘烤压平冷却即可刷印；印毕再烘烤取下活字重复使用，并设两板交替提速。此举比欧洲古腾堡金属活字早约四百年。',
      'Northern Song commoner artisan who invented ceramic movable-type printing during 1041–1048—baking clay characters set in reusable wax-resin iron frames four centuries before Gutenberg.',
      '我们今天是如何知道布衣毕昇的发明细节的？','正史未给布衣工匠立传，全赖同时代科学家沈括在《梦溪笔谈》卷十八用三百余字详尽记录了毕昇胶泥活字的制字、排版、拆版与“之、也等字每字有二十余印”的实用设计。','Dynastic histories ignored commoners; we owe our exact knowledge of Bi Sheng’s craft to Shen Kuo’s 300-character technical account in Dream Pool Essays.',
      [[1025,'开封汴梁','北宋雕版坊间习印刷技艺','Early printing craft','北宋汴梁与江南书坊繁盛，毕昇在雕版印刷实践中萌生单字活排构想。','Worked amid Northern Song woodblock workshops before conceiving reusable type.',['北宋天圣间 · 汴梁合读','c. 1020s; Kaifeng context']],
       [1045,'开封汴梁','庆历年间发明胶泥活字','Inventing clay movable type','庆历年间创制胶泥烧陶活字与松脂蜡板排版法，实现单字反复拆装印刷。','Perfected fired-clay movable type and reusable wax-resin plates during 1041–1048.',['庆历年间（1041—1048）','Qingli era (1041–1048)']],
       [1051,'杭州城','卒后胶泥活字为沈括族人珍藏','Preserved in Jiangnan','毕昇逝世后，其胶泥活字印版由钱塘沈括群从所得，至今宝藏并载入《梦溪笔谈》。','After his death his clay type passed to Shen Kuo’s relatives in Hangzhou.',['约皇祐间 · 沈括记载合读','c. 1051; Shen Kuo account']]],
      [1045,'政','胶泥火烧与松脂铁范：领先世界四百年的活字术','Clay type four centuries before Gutenberg','毕昇不仅想出把整版拆成单字，更用双板交替、常用字多刻二十余枚、用纸条标韵部检字等精巧工程思维，解决了活字效率难题。一位不见于正史的布衣工匠，就此改写了人类知识传播史。','Using twin alternating plates, extra copies of common characters, and rhyme-indexed storage, an unheralded Song artisan transformed how humanity prints books.',wiki('夢溪筆談/卷18')],
      ['约972年','约1051年']);
    life('xuguangqi','徐光启','Xu Guangqi','ming',1562,1633,'字子先 · 号玄扈 · 上海人','Ming scientist, translator of Euclid & agronomist',['徐文定'],
      ['《明史》卷二百五十一·徐光启传',wiki('明史/卷251')],wiki('幾何原本'),print('徐光啟.jpg',55,140,305,415,800),
      '徐光启字子先，号玄扈，南直隶松江府上海县（今上海徐家汇）人，万历三十二年进士，官至礼部尚书兼文渊阁大学士。他是中国近代科学启蒙的伟大先驱：1607年与意大利传教士利玛窦合译欧几里得《几何原本》前六卷，创立“点、线、面、平行、三角形”等汉语数学词汇；主持修撰《崇祯历书》引进西方天文数学；并在家乡试种甘薯、编纂六十卷《农政全书》，倡导“欲求超胜，必须会通”。',
      'Shanghai-born Ming Grand Secretary who co-translated Euclid’s Elements with Matteo Ricci in 1607, coined modern Chinese geometry terms, led calendar reform, and authored the 60-chapter Complete Treatise on Agriculture.',
      '徐光启翻译《几何原本》留下了哪些今天仍在使用的词？','几何、点、线、直线、曲线、平行线、角、直角、钝角、锐角、三角形、四边形、圆、半径等几乎全部基础中文几何术语，皆出自1607年徐光启与利玛窦之手。','Nearly all basic Chinese geometry vocabulary—point, line, parallel, angle, triangle, circle—was coined by Xu Guangqi and Matteo Ricci in 1607.',
      [[1607,'北京','与利玛窦合译《几何原本》','Translating Euclid’s Elements','1607年在北京刻行《几何原本》前六卷，首次系统引入公理化演绎逻辑。','Published the Chinese translation of Euclid’s Elements Books I–VI in Beijing in 1607.'],
       [1629,'北京','主修《崇祯历书》融通中西','Chongzhen calendar reform','崇祯二年受命开历局，组织中西学者编译《崇祯历书》百三十七卷。','Directed the 137-volume Chongzhen calendar reform integrating Western astronomy.'],
       [1633,'上海','卒于京师归葬上海徐家汇','Legacy & Nongzheng Quanshu','崇祯六年卒于北京，归葬上海徐家汇，遗著《农政全书》六十卷由陈子龙等刊行。','Died in 1633 and was buried in Xujiahui, Shanghai; his Complete Treatise on Agriculture was published posthumously.']],
      [1607,'文','欲求超胜，必须会通：1607年《几何原本》中译','Translating Euclid to surpass through synthesis','面对晚明空疏学风，徐光启敏锐看到《几何原本》的价值不在实用算题，而在严密的逻辑推理训练，盛赞其“不必疑，不必揣，不必试，不必改”。三百年后，“会通以求超胜”依然是最具远见的科学态度。','Recognizing that Euclid offered rigorous deductive reasoning rather than mere calculation, Xu urged China to synthesize global knowledge in order to surpass it.',wiki('幾何原本')]);
    life('songyingxing','宋应星','Song Yingxing','ming',1587,1666,'字长庚 · 江西奉新人','Late-Ming scientist & author of Tiangong Kaiwu',['宋长庚'],
      ['宋应星《天工开物》自序',wiki('天工開物')],wurl('宋应星'),ai24(0,0),
      '宋应星字长庚，江西奉新人，万历四十三年举人，后六次赴京会试不第。在多次往返南北旅途及出任江西分宜教谕期间，他广泛走访田野农舍、织布机坊、瓷窑、矿井与冶铁工场，于崇祯十年（1637年）刊行《天工开物》三卷十八篇。全书配百余幅精细插图，涵盖农业、纺织、陶瓷、冶金、炼锌、造纸、采煤与舟车兵器，被李约瑟誉为“中国十七世纪的工艺百科全书”。',
      'Jiangxi scholar who failed six metropolitan exams, surveyed farms, kilns, mines and workshops, and published Tiangong Kaiwu (1637)—acclaimed by Joseph Needham as China’s 17th-century encyclopedia of technology.',
      '《天工开物》为何在明末清初一度在中国失传？','宋应星在序言坦言此书与八股科举毫无关系，加之明清易代战火与清代书禁，原刻本在国内渐稀；反倒早在17世纪传入日本被多次翻刻，民国初年学者才从日本寻回珍本重印。','Ignored by exam-focused literati and disrupted by dynastic war, it survived via early Japanese reprints and was rediscovered by Chinese scholars in the early 20th century.',
      [[1615,'江西分宜','中举后六赴会试考察百工','Surveying workshops','万历四十三年中举，屡次北上会试沿途细察南北农工与矿冶技术。','Observed diverse regional crafts and mines across China while traveling for imperial exams.'],
       [1637,'江西分宜','任分宜教谕刊行《天工开物》','Publishing Tiangong Kaiwu','崇祯十年在江西分宜任上写成并刊刻《天工开物》十八卷，图文并茂记述百工技艺。','Published the illustrated 18-chapter Tiangong Kaiwu while teaching in Fenyi in 1637.'],
       [1644,'江西分宜','明亡归隐奉新终老故乡','Retiring to Fengxin','甲申之变后辞官隐居江西奉新山中，著书终老，约1666年卒。','Retired to his native Fengxin after the Ming collapse in 1644.',['约1666年前后 · 奉新终老','c. 1666; retired in Fengxin']]],
      [1637,'政','此书于功名进取毫不相关：《天工开物》的百工图谱','China’s 17th-century encyclopedia of craft','当晚明士子人人埋首八股时艺，宋应星却在序言中坦然写下“丐大业文人，弃掷案头！此书于功名进取毫不相关也”，转而用一百二十余幅版画，为脚踏水车、炼锌鼓风与织机上的普通工匠立传。','Dismissing exam orthodoxy in his preface, Song documented the ingenuity of unnamed farmers, metallurgists, potters and weavers in 120 woodblock plates.',wiki('天工開物')],
      ['1587年','约1666年']);

    path('吴带当风、茶经与汴京长卷 · 盛唐至北宋艺林','Tang & Song painting, tea & urban scrolls (713–1145)','画圣吴道子在洛阳长安开创“吴带当风”，茶圣陆羽在湖州苕溪写就《茶经》与《六羡歌》，张择端以五米长卷《清明上河图》定格北宋东京汴梁。','Wu Daozi’s sweeping brushwork, Lu Yu’s Classic of Tea, and Zhang Zeduan’s panoramic Qingming Scroll.');
    life('wudaozi','吴道子','Wu Daozi','tang',680,759,'又名道玄 · 阳翟人 · 画圣','Sage of Painting in High Tang',['吴道玄'],
      ['张彦远《历代名画记》卷九',wiki('歷代名畫記/卷09')],wurl('吴道子'),ai24(1,0),
      '吴道子又名道玄，唐代阳翟（今河南禹州）人。早年孤贫，在洛阳师从张旭、贺知章学书，后专攻丹青，开元年间被唐玄宗召入长安宫廷任内教博士、宁王友。他以抑扬顿挫、极具运动感的“兰叶描”取代六朝平直细线，所绘佛道人物衣褶飘举如风，世称“吴带当风”；相传在长安大同殿一日挥就嘉陵江三百里山水，于两京寺观作壁画三百余堵，被尊为“画圣”。',
      'High Tang master from Henan summoned by Emperor Xuanzong to Chang’an, renowned for his kinetic “orchid-leaf” brushwork (“Wu’s robes billowing in the wind”) and over 300 temple murals.',
      '“吴带当风”和“曹衣出水”有什么区别？','北齐曹仲达画人物衣纹紧贴躯体如刚出水，称“曹衣出水”；唐代吴道子笔势圆转飘逸、衣带似迎风飞扬，称“吴带当风”，代表了中国古代人物画两种截然不同的线条美学。','While Cao Zhongda’s clinging folds looked freshly emerged from water, Wu Daozi’s sweeping, rhythmic robes seemed caught in a brisk breeze.',
      [[710,'洛阳','洛阳习书画初露锋芒','Early mastery in Luoyang','早年居洛阳研习草书笔法并化入绘画，于寺观作壁画震动东都。','Translated cursive calligraphy dynamics into bold temple murals in Luoyang.',['唐中宗至开元初 · 洛阳习画','Early 8th c.; Luoyang years']],
       [725,'长安','入长安宫廷画嘉陵江山水','Imperial court in Chang’an','受唐玄宗召入宫廷，据传于大同殿一日画成嘉陵江三百里山水，获称画圣。','Served at Emperor Xuanzong’s court in Chang’an, painting Jialing River landscapes.',['开元年间 · 长安宫廷合读','Kaiyuan era; Chang’an court']],
       [755,'洛阳','两京壁画三百余堵影响千载','Three hundred murals','一生于长安、洛阳寺观留下三百余堵宗教与人物壁画，虽原作不存，拓本与画风泽被敦煌与宋元。','Left over 300 murals across Luoyang and Chang’an whose legacy shaped centuries of painting.',['天宝末年前后 · 卒年无确载','c. 755; death year unknown']]],
      [725,'文','吴带当风与大同殿山水：盛唐线条的解放','The liberation of brushwork in High Tang','从六朝严谨工整的铁线描，到吴道子笔下如狂草般飞动的兰叶描，盛唐的自信与气象尽在一笔提按之间。苏轼曾叹：“画至于吴道子，而古今之变，天下之能事毕矣。”','Turning calligraphic energy into sweeping figure lines, Wu Daozi embodied High Tang vitality—leading Su Shi to declare that with Wu, the transformations of painting reached completion.',wiki('歷代名畫記/卷09')],
      ['约680年','约759年']);
    life('luyu','陆羽','Lu Yu','tang',733,804,'字鸿渐 · 复州竟陵人 · 茶圣','Tea Sage & author of The Classic of Tea',['陆鸿渐','桑苎翁'],
      ['《新唐书》卷一百九十六·隐逸传',wiki('新唐書/卷196')],wiki('茶經'),{source:'Lu_Yü.png',ext:'png',crop:[110,140,185,400,632]},
      '陆羽字鸿渐，唐代复州竟陵（今湖北天门）人。幼为弃儿，由龙盖寺智积禅师抚养长大并习煎茶，青年时曾入戏班作优伶、遍游巴蜀荆楚与东南考察茶山名泉。安史之乱后定居浙江湖州苕溪，与颜真卿、僧皎然往来唱和，历二十余年写就三卷十节的《茶经》，系统总结茶叶源流、采制、器具与煮饮美学，辞朝廷征召不就，被尊为“茶圣”。',
      'Orphan raised in a Hubei monastery who traveled China’s tea mountains before settling in Huzhou to write The Classic of Tea—the world’s first monograph elevating tea drinking into an art.',
      '《茶经》是如何改变中国饮茶方式的？','唐以前人们常把茶叶混入葱姜橘皮煮成“茶粥”或药汤；陆羽在《茶经》中系统规范蒸青团茶炙烤碾罗、择水候汤与二十四器，开创了清饮品茗的东方茶道传统。','Replacing earlier spiced tea broths, Lu Yu codified steaming, roasting, water selection and twenty-four utensils, founding East Asian tea aesthetics.',
      [[745,'湖北天门','幼居竟陵龙盖寺习煎茶','Youth in Jingling','幼年被智积禅师收养于复州竟陵龙盖寺，自小精于煎茶并酷爱文史。','Raised at Longgai Monastery in Jingling, Hubei, where he first learned tea brewing.',['天宝年间 · 竟陵早年','Tianbao era; youth in Hubei']],
       [760,'吴兴','定居湖州苕溪著《茶经》','Writing The Classic of Tea','安史之乱后寓居湖州，与颜真卿、皎然交游，写成世界首部茶学专著《茶经》。','Settled in Huzhou after 755 and authored The Classic of Tea.'],
       [780,'吴兴','作《六羡歌》辞征召终老苕溪','Song of Six Envies','屡辞朝廷太子文学等征召，以《六羡歌》明志，贞元二十年（804年）卒于湖州。','Declined court office with his Song of Six Envies and died in Huzhou in 804.',['唐代后期 · 诗作合读','Late 8th c.; poem context']]],
      [780,'诗','六羡歌','Song of Six Envies','“不羡黄金罍，不羡白玉杯。不羡朝入省，不羡暮入台。”短短三十四字，道尽陆羽弃绝金玉功名、独恋故乡竟陵一江清水的隐逸襟怀，也正是《茶经》清雅之魂。','In thirty-four terse words, Lu Yu renounced golden goblets and high office for the clear river flowing past his hometown—the quiet spirit at the heart of tea culture.',wiki('六羨歌')]);
    life('zhangzeduan','张择端','Zhang Zeduan','beisong',1085,1145,'字正道 · 密州东武人','Northern Song painter of the Qingming Scroll',['张正道'],
      ['金张著《清明上河图》题跋',wurl('清明上河图')],wurl('张择端'),ai24(0,1),
      '张择端字正道，山东密州东武（今山东诸城）人。早年游学汴京，后习绘画，工于界画，尤擅舟车、市桥、城郭与人物风俗。北宋徽宗朝供职翰林图画院，绘成高24.8厘米、长528.7厘米的绢本设色长卷《清明上河图》。画卷从汴京郊野春景徐徐展开，经汴河虹桥船运高潮直至城门闹市，细腻绘出八百余位各色人等与百余间店铺，成为中国古代写实风俗画的巅峰。',
      'Shandong-born painter in Emperor Huizong’s Imperial Painting Academy whose 5.28-meter scroll Along the River During the Qingming Festival captured Northern Song Kaifeng in astonishing urban detail.',
      '我们关于张择端生平的记载为什么非常稀少？','宋代画史几乎未载其详传，后人对其籍贯、字号与供职翰林图画院的了解，主要来自金代藏家张著在1186年写于《清明上河图》卷尾的八十五字题跋。','Song biographies barely mention him; our core facts come from an 85-character colophon written by Jin collector Zhang Zhu on the scroll in 1186.',
      [[1101,'开封汴梁','游学汴京入翰林图画院','Imperial Painting Academy','早年自山东东武游学东京汴梁，以界画绝技供职宋徽宗翰林图画院。','Joined Emperor Huizong’s Painting Academy in Kaifeng.',['北宋徽宗朝 · 汴京供职','Huizong reign; Kaifeng academy']],
       [1115,'开封汴梁','绘五米长卷《清明上河图》','Painting the Qingming Scroll','以写实界画全景绘出汴河漕运、虹桥险渡与东京街市酒楼百业。','Created his 5.28-meter urban panorama of Kaifeng along the Bian River.',['北宋宣和前 · 创作合读','Early 12th c.; scroll creation']],
       [1127,'北京','画卷流转历代终藏故宫','Scroll’s enduring legacy','靖康之变后画卷流落北方，经金明清数百年递藏，今珍藏于北京故宫博物院。','Passing through Jin, Ming and Qing collections, the scroll now resides in Beijing’s Palace Museum.',['宋金之际 · 传世合读','Song–Jin transition; provenance']]],
      [1115,'史','虹桥、漕船与八百市民：《清明上河图》里的北宋','Rainbow Bridge and 800 citizens in Kaifeng','没有帝王仪仗，没有神仙鬼怪，张择端把五米长的绢素全部交给了赶脚夫、船工、说书人、茶坊伙计与修车匠。靖康烽火之后，这幅画卷成了后人遥望北宋繁华最清晰的一扇窗口。','Ignoring emperors and deities, Zhang gave five meters of silk to boatmen, cartwrights, storytellers and shopkeepers—preserving Song urban life forever.',wurl('清明上河图')],
      ['约1085年','约1145年']);

    path('富春山居与吴门风流 · 元明文人画峰','Yuan & Ming literati masters (1347–1524)','黄公望晚年隐居富春江畔绘就《富春山居图》，倪瓒泛舟太湖以简淡枯笔写“胸中逸气”，唐寅筑苏州桃花庵以诗书画三绝惊艳吴门。','Huang Gongwang’s Fuchun Mountains, Ni Zan’s austere Lake Tai ink, and Tang Yin’s Peach Blossom Studio.');
    life('huanggongwang','黄公望','Huang Gongwang','yuan',1269,1354,'字子久 · 号大痴道人 · 常熟人','Foremost of the Four Masters of the Yuan',['黄大痴','黄子久'],
      ['夏文彦《图绘宝鉴》与《富春山居图》题跋',wurl('富春山居图')],wurl('黄公望'),ai24(1,1),
      '黄公望本姓陆，字子久，号一峰、大痴道人，江苏常熟人，幼年过继永嘉黄氏。早年曾任浙西宪吏，中年因张闾案牵连入狱，出狱后绝意仕进，入全真教云游松江、杭州与富春江畔，五十岁始专攻山水画，著《写山水诀》。至正七年（1347年）年近八旬开始创作水墨长卷《富春山居图》，历三四年而成，以苍润披麻皴奠定明清六百年山水画宗风，居“元四家”之首。',
      'Foremost of the Four Yuan Masters who turned to landscape painting past fifty after a brief imprisonment and spent his late seventies creating the immortal scroll Dwelling in the Fuchun Mountains.',
      '《富春山居图》为什么分成两半？','清顺治七年（1650年）收藏家吴洪裕临终遗命将此画焚烧殉葬，其侄吴静庵从火中抢出，画卷前段烧损裁成《剩山图》（现藏浙江省博物馆），后段为《无用师卷》（现藏台北故宫博物院）。','In 1650 a dying collector ordered it burned as a burial offering; rescued from the flames, its two surviving sections are held in Hangzhou and Taipei.',
      [[1315,'北京','中年受张闾案牵连绝意仕途','Turning from office','早年任书吏并随赴大都，受狱案牵连获释后看破仕途，归隐江南入道。','Abandoned official life after a 1315 political case and returned south.'],
       [1347,'浙江富阳','居富春江畔绘《富春山居图》','Painting Fuchun Mountains','七十九岁始在富春江畔随游随画，1350年题跋赠无用师，成就中国山水画第一长卷。','Began Dwelling in the Fuchun Mountains at seventy-eight and completed it by 1350.'],
       [1354,'江苏苏州','著《写山水诀》卒年八十六','Treatise & death','晚年往来常熟、苏州与松江授徒传艺，至正十四年卒，年八十六。','Taught landscape painting across Suzhou and Songjiang until his death in 1354.']],
      [1347,'史','画中之兰亭：七十九岁高龄绘就《富春山居图》','The Orchid Pavilion of landscape painting','五十岁才正式提笔学画，七十九岁动笔绘《富春山居图》，黄公望在富春江畔不急不躁画了三四年，“兴之所至，不觉亹亹”。这份历经世变后的松弛与苍茫，让这幅水墨长卷成为中国山水画的永恒巅峰。','Beginning serious painting only at fifty and this scroll at seventy-eight, Huang distilled a lifetime of travel into ink-wash serenity along the Fuchun River.',wurl('富春山居图')]);
    life('nizan','倪瓒','Ni Zan','yuan',1301,1374,'字元镇 · 号云林 · 无锡人','Yuan literati painter of sparse ink landscapes',['倪云林'],
      ['《明史》卷二百九十八·隐逸传',wiki('明史/卷298')],wurl('倪瓒'),print('Портрет_Ни_Цзаня_ок_1340_Аноним.Гугун,_Тайбэй..jpg',388,92,88,800,342),
      '倪瓒字元镇，号云林，江苏无锡人，“元四家”之一。早年家境富庶，筑清閟阁珍藏古籍名画、以极度洁癖闻名江南。至正年间见元末战乱将起，毅然散尽家财，驾一叶扁舟浪迹太湖五湖二十余年。其山水画创“折带皴”与“一河两岸、荒寒空亭”简淡构图，喜用干笔淡墨、画中绝少人物，留下画论名言“仆之所谓画者，不过逸笔草草，不求形似，聊以自娱耳”。',
      'Wuxi literatus of the Four Yuan Masters who gave away his fortune ahead of late-Yuan rebellions to live on a Lake Tai houseboat, pioneering minimalist dry-brush landscapes.',
      '倪瓒的山水画里为什么几乎从来不画人？','他曾答友人“世间哪得有人”——在元末兵荒马乱与避世心境中，无人空亭、寒林疏竹与辽阔水面正是他守护精神洁净的桃花源，也把中国文人画的“简淡荒寒”推至极致。','Asked why his landscapes had no figures, he replied there were none left in a chaotic world—turning empty pavilions and sparse trees into symbols of inner purity.',
      [[1340,'江苏无锡','筑清閟阁藏书画鉴古','Qingbi Pavilion in Wuxi','在无锡故居建清閟阁收藏法书名画，与黄公望、张雨等名士诗画雅集。','Built Qingbi Pavilion in Wuxi as a famous center of Yuan book and art collecting.',['元至正初 · 无锡清閟阁','c. 1340; Qingbi Pavilion']],
       [1352,'江苏无锡','散尽家财泛舟太湖避乱','Life afloat on Lake Tai','预见元末兵祸，变卖田产散给亲友，驾舟漂泊太湖、吴江、松江二十余年。','Dispersed his wealth to live on a houseboat across Lake Tai for over twenty years.'],
       [1372,'江苏苏州','绘《容膝斋图》卒于明初','Rongxi Studio & death','明洪武五年绘代表作《容膝斋图》，洪武七年（1374年）病逝江阴，年七十四。','Painted his iconic Rongxi Studio in 1372 before dying in 1374.']],
      [1352,'文','逸笔草草，聊写胸中逸气：太湖扁舟上的倪云林','A few untrammeled strokes on Lake Tai','别人画山要雄奇险峻，倪瓒只用枯笔淡墨画几块坡石、三五株瘦树、一座空亭与大片留白江水。正是在散尽家财、漂泊五湖的二十年里，他用最少的笔墨画出了中国画史上最辽阔的寂静。','Leaving vast expanses of blank paper between sparse trees and empty pavilions, Ni Zan turned twenty years of exile afloat into China’s purest minimalist ink art.',wurl('倪瓒')]);
    life('tangyin','唐寅','Tang Yin','ming',1470,1524,'字伯虎 · 号六如居士 · 苏州人','Ming poet-painter of the Four Masters of Wu',['唐伯虎','六如居士'],
      ['《明史》卷二百八十六·文苑二',wiki('明史/卷286')],wiki('桃花庵歌'),print('唐寅.jpg',145,115,145,430,800),
      '唐寅字伯虎，号六如居士，江苏苏州人，与沈周、文徵明、仇英并称“吴门四家”。弘治十一年（1498年）南京应天府乡试高中第一名解元，翌年赴京会试因牵涉徐经科场泄题案下狱革黜，从此仕途断绝。南归后他在苏州城北桃花坞筑桃花庵，以卖画赋诗为生，师承周臣而融合南宋院体与元人笔意，存世《落霞孤鹜图》《秋风纨扇图》与《桃花庵歌》皆脍炙人口。',
      'Suzhou prodigy who placed first in the 1498 provincial exam before an exam scandal ended his official hopes; living by his brush at Peach Blossom Studio, he became one of the Four Masters of Wu.',
      '历史上的唐伯虎真像戏曲里那样风流富贵吗？','恰恰相反。1499年科场案毁了他的仕途，归乡后又遇妻离、家贫，晚年一度靠卖画度日、穷困潦倒；他装疯拒绝宁王朱宸濠叛乱招揽，才情横溢却一生坎坷。','Far from a wealthy playboy, the 1499 scandal ruined his career; he lived modestly by selling paintings and feigned madness to escape Prince Ning’s rebellion.',
      [[1498,'南京','应天府乡试高中第一名解元','First place in Nanjing exam','弘治十一年二十九岁中应天府解元，声动江南，次年赴京因科场案遭黜。','Placed first in the 1498 Nanjing provincial examination before the 1499 scandal.'],
       [1505,'江苏苏州','筑苏州桃花庵作《桃花庵歌》','Peach Blossom Studio','在苏州城北桃花坞筑庵隐居，卖画赋诗自给，作名篇《桃花庵歌》。','Built Peach Blossom Studio in Suzhou around 1505 and composed his famous song.',['弘治末至正德初 · 诗作合读','c. 1505; poem context']],
       [1524,'江苏苏州','卖画终老卒于嘉靖二年','Final years in Suzhou','晚年潜心佛理自号六如居士，嘉靖二年十二月（1524年初）病逝苏州，年五十四。','Lived as a freelance painter in Suzhou until his death in early 1524.']],
      [1505,'诗','桃花庵歌','Song of Peach Blossom Studio','科场蒙冤归来，唐寅在苏州桃花坞用最通俗流转的歌行体写下“别人笑我太疯癫，我笑他人看不穿”。看似狂放醉语，背后却是一个被体制放逐的天才以笔墨换酒、守护尊严的沧桑自白。','After disgrace in the capital, Tang Yin’s playful verses at Peach Blossom Studio mask a poignant declaration of artistic independence.',wiki('桃花庵歌')]);
  }

  // XXV. Pre-Qin to Ming-Qing Confucian, Daoist & Buddhist thinkers (465 figures).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,sijia:true,
    title:['先秦至明清儒道释思想家','Confucian, Daoist & Buddhist thinkers']});
  {
    const ai25=col=>({sheet:25,crop:[20+510*col,175,470,1536,864]});
    const wurl=page=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page);
    const life=(id,zh,en,dyn,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,chapter,dates)=>{
      const [year,kind,title,titleEn,body,bodyEn,ref,site]=chapter;
      const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
      const [label,link]=vol;
      person(id,zh,en,dyn,[start,end],style,english,aliases,link,label,extra,
        biog,summary,q,answer,answerEn,portrait,events,[year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,ref,site],dates);
    };
    Object.assign(places,{
      河南鹿邑:['Luyi, Henan',115.49,33.86],河南函谷关:['Hangu Pass, Henan',110.92,34.64],
      山东曲阜:['Qufu, Shandong',116.99,35.60],山东兰陵:['Lanling, Shandong',118.07,34.86],
      浙江天台山:['Mount Tiantai, Zhejiang',121.04,29.18],湖北黄梅:['Huangmei, Hubei',115.94,30.08],
      广东韶关:['Shaoguan (Nanhua Temple)',113.64,24.66],陕西眉县:['Meixian, Shaanxi',107.75,34.27],
      江西铅山鹅湖:['Goose Lake, Jiangxi',117.83,28.25],福建武夷山:['Mount Wuyi, Fujian',117.95,27.64],
      浙江上虞:['Shangyu, Zhejiang',120.87,30.03],福建泉州:['Quanzhou, Fujian',118.67,24.87],
      湖北麻城:['Macheng, Hubei',115.01,31.17],安徽休宁:['Xiuning, Anhui',118.19,29.79]
    });

    path('洙泗杏坛与函谷紫气 · 先秦儒道源流','Pre-Qin Confucian & Daoist origins (518–238 BCE)','老子西出函谷关留五千言《道德经》，孔子曲阜杏坛设教、周游列国整理六经，荀子三为稷下祭酒倡“制天命而用之”。','Laozi’s Daodejing at Hangu Pass, Confucius’s private academy in Qufu, and Xunzi at Qi’s Jixia Academy.');
    life('laozi','老子','Laozi','chunqiu',-571,-471,'姓李名耳 · 字聃 · 楚苦县人','Founder of Daoism & author of Daodejing',['李耳','老聃'],
      ['《史记》卷六十三·老子韩非列传',wiki('史記/卷063')],wiki('道德經'),print('Zhang_Lu-Laozi_Riding_an_Ox.jpg',135,245,155,439,800),
      '老子姓李名耳，字聃，春秋楚国苦县（今河南鹿邑）人，曾任周室守藏室之史（国家典籍档案官）。孔子曾自鲁适周向其问礼。见周室衰微，老子辞官西行，至函谷关应关令尹喜之请写就五千言《道德经》（《老子》），提出“道法自然”“无为而治”“柔弱胜刚强”与朴素辩证法，开道家学派千古源头，后世亦尊其为道教太上老君。',
      'Royal Zhou archivist from Luyi who met Confucius in Luoyang and composed the 5,000-character Daodejing at Hangu Pass, founding Daoist philosophy.',
      '老子所说的“无为”是消极什么都不做吗？','并非消极不作为，而是反对统治者违背规律的妄为与苛政。《道德经》言“为无为，则无不治”，主张顺应自然与民心规律，让万物自化。','“Wuwei” means refraining from coercive, unnatural meddling rather than passive idleness—governing in harmony with natural patterns.',
      [[-571,'河南鹿邑','生于楚国苦县厉乡','Born in Ku County','春秋楚国苦县（今河南鹿邑）人，后入周室任守藏室史掌管王室典籍。','Born in Luyi, Henan, before becoming royal archivist in Luoyang.',['约春秋晚期 · 生卒年无确载','Late Spring & Autumn; traditional dates']],
       [-518,'洛阳','周室藏书室答孔子问礼','Meeting Confucius in Luoyang','孔子自鲁适周问礼，老子以“去子之骄气与多欲”相赠，孔子叹其犹龙。','Consulted on ritual by Confucius at the Zhou archives in Luoyang.',['约前518年 · 史记合读','c. 518 BCE; Shiji account']],
       [-485,'河南函谷关','西出函谷关著《道德经》','Daodejing at Hangu Pass','见周室日衰遂辞官西行，应关令尹喜之请著上下篇五千余言《道德经》。','Composed the Daodejing for gatekeeper Yin Xi before vanishing west.',['约前5世纪初 · 函谷关合读','Early 5th c. BCE; Hangu Pass']]],
      [-485,'文','道法自然与函谷五千言：中华辩证思维的源头','Five thousand characters at Hangu Pass','《道德经》短短五千言，不谈繁复礼仪，只以水、谷、婴儿与器皿作喻，直指宇宙运行与治国修身的底层法则。两千五百年来，它既是东方哲学的最高经典，也是被译介到世界各地最广的中文典籍之一。','In five thousand poetic words using water, valleys and empty vessels as metaphors, the Daodejing became one of the most translated philosophical classics on earth.',wiki('道德經')],
      ['约前571年','约前471年']);
    life('kongzi','孔子','Confucius','chunqiu',-551,-479,'名丘 · 字仲尼 · 鲁国陬邑人','Founder of Confucianism & First Teacher',['孔丘','孔仲尼'],
      ['《史记》卷四十七·孔子世家',wiki('史記/卷047')],wiki('論語'),print('孔子燕居像.png',140,160,340,648,800),
      '孔子名丘，字仲尼，春秋鲁国陬邑（今山东曲阜）人，儒家学派创始人。他打破西周以来“学在官府”的贵族垄断，首创私学、倡“有教无类”“因材施教”，弟子三千、贤者七十二。中年任鲁国大司寇行摄相事，后率弟子周游卫、宋、陈、蔡、楚诸国十四年推行仁政礼治；晚年归鲁整理《诗》《书》《礼》《乐》《易》《春秋》，其言行由弟子辑为《论语》，深刻塑造东亚文明两千五百年。',
      'Philosopher and educator from Qufu who opened learning to all classes, traveled across rival states for fourteen years advocating humane governance, and shaped East Asian civilization through the Analects.',
      '孔子周游列国十四年屡屡碰壁，为何仍坚持奔走？','这正是《论语》中“知其不可而为之”的儒家担当。虽然列国君主在兼并乱世中未采纳其仁政，但孔子在困厄陈蔡之间锤炼出的仁、义、礼、智、信价值体系，却成为中华文明跨越王朝兴替的精神纽带。','Though rulers ignored his humane politics amid warfare, his perseverance forged the enduring ethical core of Chinese civilization.',
      [[-551,'山东曲阜','生于鲁国曲阜创私学','Born in Qufu','开创私人讲学风气，倡“有教无类”，杏坛设教培育颜回、子路、子贡等贤才。','Born in Qufu and founded China’s first inclusive private academy.'],
       [-497,'洛阳','周游列国十四年弘仁政','Fourteen years of travel','离鲁先后奔走卫、郑、宋、陈、蔡、楚诸国宣扬仁政，虽困厄陈蔡而弦歌不辍。','Traveled fourteen years across the Central Plains advocating humane rule.',['前497—前484年 · 中原周游合读','497–484 BCE; travels across states']],
       [-479,'山东曲阜','归鲁删定六经卒于曲阜','Editing the Six Classics','前484年返鲁专心著述教学，整理六经，前479年卒于曲阜，年七十三。','Returned to Qufu to edit the Six Classics and died in 479 BCE aged 72.']],
      [-479,'文','有教无类与知其不可而为之：曲阜杏坛的千年回响','Teaching without class distinction in Qufu','在礼崩乐坏的春秋末年，孔子没有遁入山林，而是把原本只属于贵族的礼乐文献带给平民子弟。当他在曲阜杏坛说出“己所不欲，勿施于人”时，一种以人为本的伦理文明就此照亮东亚。','Bringing aristocratic classics to commoners in Qufu, Confucius anchored East Asian ethics in empathy, learning and civic duty.',wiki('論語')]);
    life('xunzi','荀子','Xunzi','zhanguo',-313,-238,'名况 · 赵人 · 稷下祭酒','Warring States Confucian rationalist',['荀况','荀卿'],
      ['《史记》卷七十四·孟子荀卿列传',wiki('史記/卷074')],wiki('荀子/勸學篇'),print('战国时楚兰陵令荀况.jpg',10,160,520,580,800),
      '荀子名况，尊称荀卿，战国赵国人。他曾游学齐国临淄，三任稷下学宫祭酒，后赴楚国任兰陵（今山东兰陵）令并终老于此。荀子集先秦诸子之大成，既坚持儒家礼义教化，又吸收道家自然观与法家制度意识，提出“明于天人之分”“制天命而用之”的唯物自然观与“性恶论”（主张“化性起伪”，以礼法与学习塑造人格），门下走出韩非、李斯，著《荀子》三十二篇。',
      'Three-time head of Qi’s Jixia Academy and late-Warring States Confucian rationalist who argued that nature obeys its own laws and that learning and ritual transform human character.',
      '荀子“性恶论”与孟子“性善论”真的水火不容吗？','两者出发点不同但目标一致：孟子强调扩充人的天然恻隐善端，荀子指出人的原始本能趋利好欲，故更强调后天“劝学”与礼法制度的塑造力量——“青，取之于蓝，而青于蓝”。','While Mencius nurtured innate empathy, Xunzi stressed that raw appetites require education and ritual—famously noting that indigo dye is bluer than the plant it comes from.',
      [[-265,'山东临淄','三为齐国稷下学宫祭酒','Head of Jixia Academy','游学齐国临淄，三次出任稷下学宫学术领袖，集先秦百家思想之大成。','Served three times as head scholar of Qi’s famed Jixia Academy.',['约前265年前后 · 齐国稷下','c. 265 BCE; Jixia Academy']],
       [-255,'山东兰陵','任楚兰陵令著《劝学》','Magistrate of Lanling','受楚春申君任为兰陵令，在山东兰陵授徒著述，教出韩非、李斯。','Appointed magistrate of Lanling in Chu, mentoring Han Fei and Li Si.',['约前255年 · 兰陵任官','c. 255 BCE; Lanling']],
       [-238,'山东兰陵','著《荀子》三十二篇终老','Completing the Xunzi','春申君遇害后家居兰陵潜心整理《荀子》三十二篇，卒葬兰陵。','Retired in Lanling to compile the 32-chapter Xunzi.',['约前238年前后 · 卒年合读','c. 238 BCE; death in Lanling']]],
      [-255,'文','制天命而用之与《劝学》：先秦理性精神的高峰','Harnessing nature and Exhortation to Learning','当世人还在畏惧星象灾异时，荀子在《天论》中掷地有声地指出“天行有常，不为尧存，不为桀亡”。他把目光从神秘天命拉回人间制度与终身学习，为大一统帝国准备了最务实的思想工具。','Declaring that Heaven moves by constant laws indifferent to sage kings or tyrants, Xunzi crowned pre-Qin rationalism with lifelong learning.',wiki('荀子/勸學篇')],
      ['约前313年','约前238年']);

    path('两汉经学与隋唐佛宗 · 经世与圆融','Han Confucianism & Tang Buddhist schools (134 BCE–713)','董仲舒在长安对《天人三策》确立太学经学，隋代智顗入天台山开创中国首个本土佛宗，唐代六祖慧能在曹溪以《六祖坛经》革新浪潮。','Dong Zhongshu’s Imperial Academy, Master Zhiyi’s Tiantai school, and Sixth Patriarch Huineng’s Chan revolution.');
    life('dongzhongshu','董仲舒','Dong Zhongshu','xihan',-179,-104,'西汉广川人 · 春秋公羊大师','Han Confucian architect of the Imperial Academy',['董子'],
      ['《汉书》卷五十六·董仲舒传',wiki('漢書/卷056')],wiki('春秋繁露'),print('歷代聖賢半身像_冊_董仲舒_(Dong_Zhongshu).png',105,345,195,700,800),
      '董仲舒是西汉广川（今河北景县、枣强一带）人，专治《春秋公羊传》，景帝时任博士，下帷讲学“三年不窥园”。汉武帝元光元年（前134年）举贤良对策，他呈上著名的《天人三策》，提出“诸不在六艺之科孔子之术者，皆绝其道，勿使并进”（罢黜百家，独尊儒术），并建议设立太学、推行察举制以选拔人才，后出任江都相、胶西相，晚年退居长安著《春秋繁露》。',
      'Han scholar of the Gongyang Commentary who advised Emperor Wu in 134 BCE to elevate the Confucian classics, establish the Imperial Academy, and build the civil recommendation system.',
      '董仲舒的“罢黜百家”是把其他学派全烧毁了吗？','并非焚书禁绝，而是指在国家官学与选官体系中不再设立诸子博士，独尊儒家五经博士；同时董仲舒本人已把阴阳五行、法家大一统与黄老治术融进了新汉儒体系中。','Rather than burning rival books, it reserved official Imperial Academy chairs for the Confucian Five Classics while absorbing Yin-Yang and Legalist statecraft.',
      [[-150,'长安','景帝朝任博士三年不窥园','Han erudite in Chang’an','任《春秋》博士，闭门潜修经学，传“三年不窥园”治学典故。','Served as an imperial erudite in Chang’an famed for relentless study.',['汉景帝间 · 长安治学','Mid-2nd c. BCE; Chang’an']],
       [-134,'长安','献《天人三策》倡立太学','Three Memorials to Emperor Wu','汉武帝元光元年对策，建议兴太学、置明师、表章六经，奠定汉代文教体制。','Presented his landmark memorials to Emperor Wu in 134 BCE.'],
       [-104,'长安','退居著《春秋繁露》终老','Luxuriant Dew of Spring & Autumn','曾任江都相、胶西相，晚年退居长安闭门著述，朝廷每有大议仍遣使就问。','Retired to Chang’an to write Chunqiu Fanlu, consulted by the court until his death.']],
      [-134,'政','天人三策与太学制度：重塑帝国的文教秩序','The 134 BCE memorials and Imperial Academy','面对汉武帝“大道之要，至论之极”的策问，董仲舒没有只谈法网刑名，而是提出以太学育才、以经学凝聚大一统帝国的精神共识，并借“天人感应”微妙地为至高皇权套上一道道德约束。','Answering Emperor Wu in 134 BCE, Dong proposed an Imperial Academy to train officials and used Heaven-human resonance to place moral limits on imperial power.',wiki('漢書/卷056')]);
    life('zhiyi','智顗','Master Zhiyi','sui',538,597,'俗姓陈 · 智者大师 · 天台宗祖','Founder of Tiantai Buddhism',['智者大师'],
      ['道宣《续高僧传》卷十七·智顗传',wurl('智顗')],wurl('天台宗'),print('Sramana_Zhiyi.jpeg',115,175,195,426,800),
      '智顗俗姓陈，字德安，荆州华容（今湖北潜江一带）人，隋代高僧，中国佛教天台宗实际创始人。早年师从慧思修习法华三昧，在陈朝建康瓦官寺弘法八年名震江南。太建七年（575年）入浙江天台山结庐修禅，晚年返荆州建玉泉寺并再归天台，受隋晋王杨广（隋炀帝）礼敬尊为“智者大师”。他创立“五时八教”判教体系与“一念三千”圆融哲理，开创中国化佛教首个独立宗派。',
      'Sui-dynasty master honored as Zhizhe who retired to Mount Tiantai in 575, harmonized Indian Buddhist scriptures into the “Five Periods and Eight Teachings”, and founded China’s first indigenous Buddhist school.',
      '智顗在佛教中国化历史上为何具有里程碑意义？','魏晋南北朝时大量印度佛经纷繁传入、彼此抵牾；智顗以《法华经》为归宿，把全部佛典梳理为严密的“五时八教”体系，并强调止（禅定）观（智慧）并重，彻底开启了中国本土佛教宗派时代。','He organized conflicting translated sutras into one coherent philosophical hierarchy centered on the Lotus Sutra, launching indigenous Chinese Buddhist schools.',
      [[567,'南京','建康瓦官寺讲《法华经》','Lecturing in Jiankang','在陈朝都城建康瓦官寺弘法八年，僧俗听者云集，声震江南。','Lectured on the Lotus Sutra for eight years in Nanjing.'],
       [575,'浙江天台山','入天台山开创天台宗','Founding Tiantai school','太建七年率弟子隐入浙江天台山华顶峰修禅著述，奠基天台宗与国清寺祖庭。','Entered Mount Tiantai in 575 to establish China’s first native Buddhist school.'],
       [597,'浙江天台山','圆寂天台山遗建国清寺','Passing at Mount Tiantai','开皇十七年（597年）在天台山石城寺弥勒像前圆寂，年六十；隋廷依其遗愿建成国清寺。','Passed away on Mount Tiantai in 597; Guoqing Temple was built by imperial decree.']],
      [575,'文','一念三千与天台祖庭：中国化佛学的奠基','Mount Tiantai and China’s first native Buddhist school','公元575年智顗告别繁华建康步入浙江天台山云海，用二十余年将印度传入的浩瀚佛典熔铸为圆融清澈的中华哲思。此后天台宗不仅盛极隋唐，更东渡海东成为日本与朝鲜半岛佛教重要源头。','Leaving Nanjing for the misty peaks of Mount Tiantai in 575, Zhiyi forged a distinctly Chinese Buddhist philosophy that later spread across Korea and Japan.',wurl('天台宗')]);
    life('huineng','慧能','Huineng','tang',638,713,'俗姓卢 · 岭南新州人 · 禅宗六祖','Sixth Patriarch of Chan Buddhism',['惠能','六祖'],
      ['《六祖坛经》与王维《能禅师碑》',wiki('六祖壇經')],wiki('六祖壇經'),print('Huineng.jpg',60,5,120,233,321),
      '慧能（亦作惠能）俗姓卢，唐代岭南新州（今广东新兴）人，禅宗六祖。幼年丧父靠砍柴养母，因闻人诵《金刚经》心开意解，北上湖北黄梅东山寺拜谒五祖弘忍，在碓房舂米八个月，以“菩提本无树，明镜亦非台。本来无一物，何处惹尘埃”一偈获传衣钵。南归后在广州光孝寺开山，驻锡韶关曹溪宝林寺（今南华寺）弘法三十七年，倡“顿悟成佛”，弟子法海辑其语录为《六祖坛经》，为唯一被尊为“经”的中国僧人著作。',
      'Illiterate woodcutter from Guangdong who won the Fifth Patriarch’s Dharma transmission at Huangmei with his verse on emptiness and taught for 37 years at Nanhua Temple, revolutionizing Chan Buddhism.',
      '为什么说慧能彻底改变了中国佛教的面貌？','此前佛学重繁琐注疏与坐禅苦修；慧能主张“佛法在世间，不离世间觉”，扫除阶级与识字门槛，提出顿悟本心、担水砍柴皆是修行，使禅宗成为影响唐宋以来中国文学、书画与哲学的核心力量。','By teaching that awakening happens in everyday life—carrying water and chopping wood—Huineng democratized Buddhism and reshaped Tang–Song art and poetry.',
      [[661,'湖北黄梅','黄梅东山寺作《菩提偈》','Verse at Huangmei','在湖北黄梅五祖寺碓房舂米八月，请人代书《菩提偈》获弘忍深夜传法。','Composed his famous Bodhi verse at Huangmei and received the Sixth Patriarch’s lineage.',['唐龙朔间 · 黄梅得法','c. 661; Huangmei transmission']],
       [676,'广州','广州光孝寺“风幡之辩”','Wind and banner in Guangzhou','于广州法性寺（今光孝寺）道出“不是风动，不是幡动，仁者心动”，正式落发弘法。','Revealed his identity at Guangzhou’s Guangxiao Temple in 676.'],
       [713,'广东韶关','曹溪南华寺弘法三十七载','Thirty-seven years at Caoxi','在韶关曹溪宝林寺说《坛经》弘顿悟禅法，先天二年（713年）圆寂，真身至今供奉南华寺。','Taught at Nanhua Temple in Shaoguan for 37 years until his passing in 713.']],
      [661,'诗','菩提偈','The Bodhi Verse','面对神秀“时时勤拂拭，勿使惹尘埃”的渐修偈，未曾读书的岭南樵夫以二十字直破执着：“本来无一物，何处惹尘埃。”这一记清越的顿悟之声，开启了唐宋禅宗“一花开五叶”的灿烂时代。','Answering gradualist effort with twenty luminous characters on fundamental emptiness, an unlettered woodcutter launched the golden age of Chan Buddhism.',wiki('六祖壇經')]);

    path('两宋理学与鹅湖之会 · 道学与心学双峰','Song Neo-Confucianism & Goose Lake (1060–1200)','周敦颐作《爱莲说》开宋代理学先河，张载立“横渠四句”挺起士人脊梁，朱熹与陆九渊在江西鹅湖寺展开中国哲学史上最著名的书院大辩论。','Zhou Dunyi’s On Loving the Lotus, Zhang Zai’s Four Sentences, and the 1175 Goose Lake debate between Zhu Xi and Lu Jiuyuan.');
    life('zhoudunyi','周敦颐','Zhou Dunyi','beisong',1017,1073,'字茂叔 · 号濂溪 · 道州营道人','Pioneer of Song Neo-Confucianism',['周濂溪'],
      ['《宋史》卷四百二十七·道学一',wiki('宋史/卷427')],wiki('愛蓮說'),print('宋提刑周敦颐.jpg',45,100,500,589,800),
      '周敦颐原名敦实，字茂叔，号濂溪，北宋道州营道（今湖南道县）人。历任分宁主簿、南安司理参军、虔州通判、广东转运判官，为官清正明决，曾拒上司枉杀囚犯而甘弃官印。他援道入儒、融通《易传》与《中庸》，著《太极图说》《通书》奠定理学宇宙论根基，程颢、程颐皆出其门下；在南康军（今江西九江庐山南麓）所作《爱莲说》以“出淤泥而不染”成千古君子写照。',
      'Upright Northern Song magistrate and founder of Neo-Confucian cosmology through Taijitu Shuo, mentor to the Cheng brothers, and author of the immortal prose essay On Loving the Lotus.',
      '周敦颐为什么被称为宋明理学的“开山鼻祖”？','黄庭坚赞其“人品甚高，胸怀洒落，如光风霁月”。他以《太极图说》为儒家伦理补上了宇宙生成论的哲学基石，并亲授二程，后经朱熹推尊而成为宋明道学第一人。','He gave Confucian ethics a cosmic metaphysical foundation in Taijitu Shuo and directly mentored Cheng Hao and Cheng Yi.',
      [[1046,'江西庐山','任南安司理参军授业二程','Mentoring the Cheng brothers','为官平反冤狱，程珦命二子程颢、程颐拜其为师，开启宋代理学师承。','Mentored young Cheng Hao and Cheng Yi while serving in Jiangxi.',['庆历至熙宁间 · 赣南与庐山','Mid-11th c.; Jiangxi postings']],
       [1063,'江西庐山','作《爱莲说》咏君子之志','On Loving the Lotus','在赣州与庐山南麓任上写下百余字名篇《爱莲说》，以莲花喻高洁独立人格。','Composed his celebrated essay On Loving the Lotus in Jiangxi.',['北宋嘉祐至熙宁间 · 名篇合读','c. 1063; essay composition']],
       [1073,'江西庐山','结庐庐山濂溪书堂终老','Retiring to Mount Lu','晚年筑濂溪书堂于庐山莲花峰下讲学著述，熙宁六年（1073年）卒，年五十七。','Retired to Lianxi Studio beneath Mount Lu, where he died in 1073.']],
      [1063,'文','爱莲说','On Loving the Lotus','全文仅一百一十九字，借陶渊明爱菊、唐人爱牡丹作衬，把莲花“出淤泥而不染，濯清涟而不妖，中通外直，不蔓不枝”的姿态化作中国士人最清澈的精神自画像。','In 119 crystalline characters contrasting chrysanthemum and peony, Zhou turned the unstained lotus into the defining portrait of Confucian integrity.',wiki('愛蓮說')]);
    life('zhangzai','张载','Zhang Zai','beisong',1020,1077,'字子厚 · 号横渠 · 凤翔郿县人','Founder of the Guanzhong school & author of the Four Sentences',['张横渠'],
      ['《宋史》卷四百二十七·张载传',wiki('宋史/卷427')],wiki('正蒙'),print('至聖先賢半身像_冊-115-張載.jpg',140,310,340,576,800),
      '张载字子厚，号横渠，北宋凤翔郿县（今陕西眉县）横渠镇人。少喜谈兵，年二十一上书范仲淹，得范公劝读《中庸》而折节治学。嘉祐二年与苏轼同榜进士，后辞官归隐横渠讲学，创立“关学”一派。他以“气一元论”著《正蒙》《西铭》，提出“民吾同胞，物吾与也”的宏阔仁爱观，并写下震撼千古的“横渠四句”——为天地立心，为生民立命，为往圣继绝学，为万世开太平。',
      'Northern Song philosopher from Meixian, Shaanxi, encouraged by Fan Zhongyan to study the Classics, who founded the Guanzhong school and penned the immortal Four Sentences of scholarly purpose.',
      '著名的“横渠四句”出自哪里？','出自张载《横渠语录》（亦收《近思录》）：“为天地立心，为生民立命，为往圣继绝学，为万世开太平。”这二十二字高度凝练了中国知识分子的终极精神抱负。','Recorded in his philosophical sayings, those twenty-two characters became the supreme motto of Chinese intellectual responsibility.',
      [[1057,'开封汴梁','嘉祐二年与苏轼同榜进士','Palace exam in Kaifeng','欧阳修主考嘉祐二年科举，张载与苏轼、程颢等群英同榜及第，曾在汴京坐虎皮讲《易》。','Passed the landmark 1057 imperial exam alongside Su Shi and Cheng Hao.'],
       [1070,'陕西眉县','归隐横渠书院著《正蒙》','Guanzhong school at Meixian','因与王安石政见不合辞官归乡，于眉县横渠镇专心讲学著《正蒙》《西铭》，立“横渠四句”。','Retired to Meixian to teach, write Zhengmeng, and articulate his Four Sentences.'],
       [1077,'洛阳','病逝临潼旅次归葬眉县','Final journey & death','熙宁十年辞太常礼院西归途中病逝于临潼，门人徒步护灵归葬横渠大振谷。','Died on his journey home from the capital in 1077.']],
      [1070,'文','横渠四句与《西铭》：中国士人的终极抱负','The Four Sentences and Western Inscription','从二十一岁欲建边功的关中热血青年，到眉县书院中写下“民吾同胞，物吾与也”的哲人，张载用“为天地立心，为生民立命，为往圣继绝学，为万世开太平”二十二字，为中华士人树立了永恒的精神标高。','From an ambitious young border strategist to a quiet teacher in Shaanxi, Zhang Zai’s Four Sentences set an enduring moral horizon for Chinese scholars.',wiki('正蒙')]);
    life('zhuxi','朱熹','Zhu Xi','nansong',1130,1200,'字元晦 · 号晦庵 · 徽州婺源人','Synthesizer of Neo-Confucianism',['朱子','朱文公'],
      ['《宋史》卷四百二十九·朱熹传',wiki('宋史/卷429')],wiki('觀書有感'),print('至聖先賢半身像_冊-117-朱熹.jpg',115,310,340,570,800),
      '朱熹祖籍徽州婺源、生于福建尤溪，十九岁中进士，一生为官仅九年，却讲学著述逾半世纪。他集周敦颐、张载、二程理学之大成，重构“理气论”与“格物致知”工夫，将《大学》《中庸》《论语》《孟子》合编作《四书章句集注》，成为元明清六百年科举定本与东亚共同经典。他重修江西庐山白鹿洞书院、营建武夷精舍与考亭书院，并作《观书有感》传诵至今。',
      'Southern Song philosopher who synthesized Neo-Confucianism, compiled the Four Books commentaries that shaped East Asian education for 600 years, and restored White Deer Grotto Academy.',
      '朱熹为什么在《观书有感》里把读书比作“方塘”？','他借半亩澄澈方塘映照天光云影，比喻人心唯有不断汲取新知、持续思辨（“源头活水”），才不会僵化浑浊——这也正是其“格物致知”治学精神的诗意写照。','The clear square pond mirrors sky and clouds only because fresh spring water flows into it—a vivid metaphor for continuous inquiry and self-renewal.',
      [[1175,'江西铅山鹅湖','与陆九渊展开“鹅湖之会”','Goose Lake Debate','与陆九渊兄弟在鹅湖寺围绕“道问学”与“尊德性”辩论数日，留思想史佳话。','Debated Lu Jiuyuan at Goose Lake Temple on textual study versus moral intuition.'],
       [1179,'江西庐山','重兴白鹿洞书院立教规','White Deer Grotto Academy','知南康军时修复白鹿洞书院，手订《白鹿洞书院揭示》，成中国书院制度典范。','Restored White Deer Grotto Academy at Mount Lu and authored its famed charter.'],
       [1190,'福建武夷山','居武夷考亭成《四书集注》','Four Books in Fujian','在福建武夷精舍与考亭书院讲学终老，完成《四书章句集注》，庆元六年（1200年）卒。','Completed his monumental Four Books commentaries in Fujian before dying in 1200.',['南宋淳熙至庆元间 · 诗文合读','Late 12th c.; Fujian scholarship']]],
      [1190,'诗','观书有感·其一','Reflections While Reading (I)','历代哲理诗常失之枯燥，朱熹这首二十八字绝句却全无说教气：以方塘、天光、云影与活水入画，在清澈意象里道出“问渠那得清如许？为有源头活水来”的永恒求知之道。','Free of dry didacticism, twenty-eight luminous words turn a sunlit pond and fresh spring water into China’s most beloved metaphor for lifelong learning.',wiki('觀書有感')]);
    life('lujiuyuan','陆九渊','Lu Jiuyuan','nansong',1139,1193,'字子静 · 号象山 · 抚州金溪人','Founder of the Neo-Confucian Mind School',['陆象山'],
      ['《宋史》卷四百三十四·陆九渊传',wiki('宋史/卷434')],wurl('陆九渊'),print('陸九淵.jpg',95,125,290,500,645),
      '陆九渊字子静，号象山，南宋抚州金溪（今江西金溪）人，心学奠基人，与明代王阳明并称“陆王心学”。少年读古书至“宇宙”二字豁然大悟，写下“宇宙便是吾心，吾心即是宇宙”“东海有圣人出焉，此心同也，此理同也”。淳熙二年（1175年）在江西鹅湖寺与朱熹展开著名的“鹅湖之会”辩论，后在贵溪应天山（象山）建精舍讲学，听者常逾数千人，晚年知荆门军政绩卓著。',
      'Southern Song thinker from Jiangxi who founded the Mind School (“the universe is my mind”), debated Zhu Xi at Goose Lake in 1175, and inspired Wang Yangming’s Ming-dynasty philosophy.',
      '陆九渊说“六经注我，我注六经”是什么意思？','他反对把读书变成死背章句的奴隶，主张先确立自身光明本心（“尊德性”），一旦内心明澈，古圣先贤的《六经》便自然成为印证吾心的注脚。','He urged scholars to awaken their own moral clarity first, so the Classics illuminate living conscience rather than turning readers into pedants.',
      [[1172,'杭州城','乾道八年中进士初显锋芒','Palace exam in Lin’an','乾道八年登进士第，主考官吕祖谦一眼认出其雄浑文章。','Passed the 1172 imperial examination in Hangzhou under examiner Lü Zuqian.'],
       [1175,'江西铅山鹅湖','鹅湖之会与朱熹论道','Goose Lake Debate','与兄陆九龄赴鹅湖寺与朱熹激辩，倡“易简工夫”与“先立乎其大者”。','Debated Zhu Xi at Goose Lake Temple in 1175 on direct moral intuition.'],
       [1187,'江西铅山鹅湖','象山精舍讲学与知荆门军','Xiangshan Academy & Jingmen','在江西象山讲学五载听者数千，晚年知湖北荆门军修城惠民，绍熙三年卒于任上。','Taught thousands at Xiangshan Academy before serving ably in Jingmen until 1193.',['淳熙末至绍熙初 · 象山讲学','Late 1180s; Xiangshan Academy']]],
      [1175,'文','宇宙便是吾心：1175年鹅湖之会的思想交锋','“The universe is my mind” at Goose Lake','1175年鹅湖寺的数日争鸣没有分出胜负，却撑开了中国哲学最壮阔的张力：朱熹向外格物穷理，陆九渊向内发明本心。两派彼此激荡八百年，滋养了宋明清无数读书人的独立思考。','Neither Zhu Xi nor Lu Jiuyuan yielded at Goose Lake in 1175, yet their debate created the fruitful tension between empirical inquiry and inner conscience that enriched Chinese thought for 800 years.',wiki('宋史/卷434')]);

    path('疾虚妄与明清批判哲思 · 独立之魂','Critical rationalists from Han to Qing (27–1777)','东汉王充闭门著《论衡》以“疾虚妄”痛斥迷信，晚明李贽倡“童心说”震撼世俗，清代戴震著《孟子字义疏证》批判“以理杀人”。','Wang Chong’s Eastern Han skepticism, Li Zhi’s late-Ming iconoclasm, and Dai Zhen’s Qing critique of dogmatic orthodoxy.');
    life('wangchong','王充','Wang Chong','donghan',27,97,'字仲任 · 会稽上虞人','Eastern Han rationalist & author of Lunheng',['王仲任'],
      ['《后汉书》卷四十九·王充传',wiki('後漢書/卷49')],wiki('論衡'),ai25(2),
      '王充字仲任，东汉会稽上虞（今浙江上虞）人。早年家贫无钱买书，常游洛阳市肆站在书摊前默诵百家典籍，过目不忘。归乡后仕途坎坷，遂闭门绝庆吊，在壁柱门窗间皆置笔砚，历时三十年写成八十五篇二十余万字的《论衡》。面对东汉盛行的谶纬神学、天人感应与厚葬鬼神之说，他以“疾虚妄”为宗旨，强调“事莫明于有效，论莫定于有证”，成为中国古代唯物实证精神的伟大旗手。',
      'Self-taught Eastern Han scholar who read at Luoyang bookstalls and spent thirty years writing Lunheng (Balanced Inquiries), systematically refuting superstition, omens and dogma through evidence.',
      '王充《论衡》在当时为何鲜为人知，后来如何传世？','因批判当时官方盛行的谶纬迷信，《论衡》初成时仅在江东流传；东汉末年蔡邕入吴得见此书惊为异宝、秘藏枕中，后王朗携归中原，才令这部批判哲思巨著得以广传天下。','Too radical for Han court orthodoxy, it remained obscure in Jiangnan until scholar Cai Yong discovered and treasured it, bringing it north.',
      [[50,'洛阳','游洛阳市肆默诵百家书','Reading in Luoyang stalls','早年赴京师洛阳受业太学，家贫买不起书，常在书市站读竟能博通众流。','Studied in Luoyang by reading books standing at market stalls.',['东汉建武末 · 洛阳求学','c. 50 CE; Luoyang youth']],
       [80,'浙江上虞','闭门三十载著《论衡》','Writing Lunheng in Shangyu','归隐会稽上虞，以“疾虚妄”批判天人感应与鬼神迷信，著《论衡》八十五篇。','Completed the 85-chapter Lunheng in Shangyu, challenging superstition with evidence.',['东汉章帝间 · 成书合读','c. 80 CE; Lunheng']],
       [97,'浙江上虞','穷困终老而哲思传千古','Legacy of rationalism','晚年屏居故里著《养性书》，约永元九年（97年）病卒于家，年七十余。','Died in poverty around 97 CE, leaving a lasting monument to Chinese skepticism.',['约永元九年 · 卒年合读','c. 97 CE; death']]],
      [80,'文','疾虚妄与效验实证：东汉《论衡》的科学勇气','“Hating falsehood” in Eastern Han Lunheng','在举国上下笃信灾异符瑞的东汉，王充独自在《论衡》中指出雷电是太阳热气与阴气相激、并非上天震怒，人死如火灭、并无鬼魂害人。这份“订其真伪，辨其实虚”的独立勇气，穿越近两千年依然令人肃然起敬。','In an age obsessed with omens, Wang Chong explained thunder naturally and insisted every claim be tested by observable proof.',wiki('論衡')],
      ['27年','约97年']);
    life('lizhi','李贽','Li Zhi','ming',1527,1602,'号卓吾 · 福建泉州人','Late-Ming iconoclastic thinker',['李卓吾'],
      ['李贽《焚书》与袁中道《李温陵传》',wurl('李贽')],wiki('焚書'),print('Li_Zhi.jpg',60,30,260,373,553),
      '李贽原名载贽，号卓吾，福建泉州晋江人。早年历任共城教谕、南京礼部司务与云南姚安知府，五十余岁毅然辞官落发，隐居湖北麻城龙湖芝佛院著书讲学。他著《焚书》《藏书》，提出“童心说”，反对假道学虚伪礼教，直言“咸以孔子之是非为是非，故未尝有是非耳”，公开肯定正当私欲、肯定《水浒传》《西厢记》文学价值并主张男女平等。万历三十年（1602年）以“敢倡乱道，惑世诬民”罪下北京诏狱，七十六岁以剃刀自刎明志。',
      'Quanzhou-born magistrate who resigned office in his fifties to write A Book to Burn in Hubei, challenging Neo-Confucian hypocrisy, defending vernacular novels and gender equality, and dying in a Beijing prison in 1602.',
      '李贽为什么把自己的文集取名为《焚书》？','他在自序中预言自己的言论触怒世俗礼教与伪道学，“逆人之耳，必将焚之”，干脆自题《焚书》。明清两朝果然屡次下令销毁其著作，却反而令《焚书》风行江南、深远影响了明末解放思潮。','Predicting orthodox scholars would want his fearless essays burned, he named the collection A Book to Burn himself—and despite repeated bans, it electrified late-Ming readers.',
      [[1552,'福建泉州','中举后历官南北与姚安','Early career from Quanzhou','生于泉州商贾之家，后历官河南、南京与云南姚安知府，深感官场虚伪。','Born to a Quanzhou merchant family before serving as magistrate in Yunnan.'],
       [1590,'湖北麻城','麻城刊行《焚书》倡童心说','Publishing A Book to Burn','辞官隐居湖北麻城芝佛院，刊《焚书》抨击假道学，提出“童心即真心”。','Published A Book to Burn in Macheng, championing authentic “childlike mind.”'],
       [1602,'北京','下诏狱自刎明志年七十六','Martyrdom in Beijing','万历三十年因遭弹劾被捕押入北京镇抚司狱，以剃刀自刎殉道，年七十六。','Arrested in 1602 for heresy, he took his own life in a Beijing prison aged 75.']],
      [1590,'文','童心说与《焚书》：晚明敢说真话的孤勇者','“Childlike Mind” and A Book to Burn','当八股程朱沦为升官敲门砖时，李贽在麻城山寺里大声疾呼“穿衣吃饭，即是人伦物理”。他宁可自题《焚书》、宁可七十六岁血溅诏狱，也不肯向虚伪低头，点亮了中国明清之际最早的人文启蒙星火。','Declaring that everyday life—“wearing clothes and eating food”—is the true moral law, Li Zhi’s fearless honesty sparked late-Ming humanist awakening.',wiki('焚書')]);
    life('daizhen','戴震','Dai Zhen','qing',1724,1777,'字东原 · 安徽休宁人 · 乾嘉哲人','Qing philosopher & evidential scholar',['戴东原'],
      ['《清史稿》卷四百八十一·戴震传',wiki('清史稿/卷481')],wiki('孟子字義疏證'),print('Dai_Zhen.png',225,30,175,545,800),
      '戴震字东原，安徽徽州休宁人，乾嘉皖派考据学宗师与清代最杰出的哲学家。他出身布衣，博通文字音韵、天文历算、水地考证与义理哲学；乾隆三十八年以举人特召入北京任《四库全书》纂修官，校勘《水经注》《九章算术》等古籍。晚年写就哲学名著《孟子字义疏证》，以严密语文学考证重构“理”与“欲”的关系，痛批宋明理学末流“酷吏以法杀人，后儒以理杀人”，被梁启超、胡适誉为中国近代启蒙先声。',
      'Anhui philologist and mathematician summoned to edit the Siku Quanshu in Beijing, whose Evidential Commentary on the Meanings of Terms in Mencius delivered a devastating critique of dogmatic Neo-Confucianism.',
      '戴震“以理杀人”的批判震动了什么？','他指出真正的“理”存于人之常情与正当欲求之中（“理也者，情之不爽失也”），而当权贵与长辈把僵化教条冒充“天理”压迫弱者时，被冤杀者连呼冤的余地都没有，比酷吏严刑更为残酷。','He argued that true principle lives inside human empathy and legitimate needs; when elites weaponized abstract “Heavenly Principle” to crush the powerless, victims could not even cry injustice.',
      [[1745,'安徽休宁','徽州潜心音韵算学考据','Scholarship in Huizhou','早年受学江永，于故乡休宁精研声韵、天文算学与经史考证，名重江南。','Mastered phonology, mathematics and textual criticism in his native Huizhou.',['乾隆初年 · 休宁治学','Mid-18th c.; Huizhou studies']],
       [1773,'北京','特召入京纂修《四库全书》','Editing the Siku Quanshu','乾隆三十八年以举人特诏入四库全书馆，校定《算经十书》《水经注》等要籍。','Summoned to Beijing in 1773 as a chief editor of the Siku Quanshu.'],
       [1777,'北京','成《孟子字义疏证》卒于京师','Critique of “killing with principle”','完成哲学代表作《孟子字义疏证》，痛批“以理杀人”，乾隆四十二年卒于北京，年五十四。','Completed his philosophical masterwork in Beijing shortly before his death in 1777.']],
      [1777,'文','以理杀人：乾嘉考据背后的人文哲思','“Killing with principle”: Qing humanism','人们常以为乾嘉学者只会埋首故纸堆，戴震却用最精密的汉学考据写出了最具锋芒的哲学批判。他为普通人的日常情感与生存欲求正名，把古典儒学重新拉回了体恤生民的温热人间。','Using rigorous philology to defend ordinary human feeling against dogmatic oppression, Dai Zhen brought classical philosophy back to living humanity.',wiki('孟子字義疏證')]);
  }

  // XXVI. Modern Chinese literature, painting, Peking Opera & music masters (478 figures).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,wenyi:true,
    title:['近现代文坛与艺术巨匠','Modern literature, painting, opera & music']});
  {
    const wref=(label,page)=>[label,'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page)];
    const wurl=page=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page);
    const life=(id,zh,en,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,chapter)=>{
      const [year,kind,title,titleEn,body,bodyEn,ref,site]=chapter;
      const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
      const [label,link]=vol;
      person(id,zh,en,'roc',[start,end],style,english,aliases,link,label,extra,
        biog,summary,q,answer,answerEn,portrait,events,[year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,ref,site]);
    };
    Object.assign(places,{
      湖南凤凰:['Fenghuang, Hunan',109.60,27.95],四川成都:['Chengdu, Sichuan',104.07,30.67],
      浙江乌镇:['Wuzhen, Zhejiang',120.49,30.75],湖南湘潭:['Xiangtan, Hunan',112.94,27.83],
      四川内江:['Neijiang, Sichuan',105.06,29.59],台北:['Taipei',121.56,25.09],
      陕西延安:['Yan’an, Shaanxi',109.49,36.59]
    });

    path('京味茶馆与湘西边城 · 现当代小说双璧','Beijing alleys, Xiangxi & Chengdu novels (1931–1986)','老舍以地道京味写就《骆驼祥子》与《茶馆》，沈从文在《边城》中定格湘西山水，巴金从成都《家》写到晚年《随想录》。','Lao She’s Beijing, Shen Congwen’s Border Town, and Ba Jin’s Family and Random Thoughts.');
    life('laoshe','老舍','Lao She',1899,1966,'原名舒庆春 · 字舍予 · 人民艺术家','Master of Beijing fiction & Teahouse',['舒庆春','舒舍予'],wref('老舍','老舍'),wurl('茶馆_(话剧)'),print('Standard_compressed_lao-she.jpg',40,10,480,557,800),
      '老舍原名舒庆春，字舍予，北京满族正红旗人。早年旅居伦敦任教并开始小说创作，归国后执教齐鲁大学与山东大学，1936年写就《骆驼祥子》；抗战爆发后在武汉、重庆主持中华全国文艺界抗敌协会并创作长篇《四世同堂》；新中国成立后创作《龙须沟》与巅峰话剧《茶馆》，1951年获“人民艺术家”称号，1966年8月24日于北京太平湖投水辞世。',
      'Beijing-born novelist and playwright whose Rickshaw Boy, Four Generations Under One Roof, and Teahouse captured half a century of ordinary Beijing life with unmatched humor and compassion.',
      '话剧《茶馆》为何被公认为中国现代戏剧巅峰？','全剧三幕仅设在北京裕泰茶馆一个空间里，却以七十余位三教九流人物串起戊戌变法后、民国初年与抗战胜利后半个世纪的社会沧桑，以小茶馆照见大时代。','Across three acts inside one Beijing teahouse, over seventy vivid characters mirror fifty years of modern Chinese history.',
      [[1936,'北京','创作《骆驼祥子》','Writing Rickshaw Boy','写就人力车夫祥子在北平底层挣扎沉沦的现实主义名作《骆驼祥子》。','Published his classic realist novel Rickshaw Boy set in old Beijing.'],
       [1938,'重庆府城','重庆主持文协写《四世同堂》','Wartime years in Chongqing','主持中华全国文艺界抗敌协会七年，在北碚动笔创作沦陷北平史诗《四世同堂》。','Led the wartime writers’ association in Chongqing and wrote Four Generations Under One Roof.'],
       [1957,'北京','发表巅峰话剧《茶馆》','Teahouse premiered','发表三幕话剧《茶馆》并由北京人艺首演，1966年辞世于北京太平湖。','Premiered his theatrical masterpiece Teahouse in Beijing before his tragic death in 1966.']],
      [1957,'文','裕泰茶馆三幕戏：老舍笔下的半世纪京城','Three acts in Yutai Teahouse','老舍一生最懂北京胡同里的普通人：祥子的车、小羊圈的院落、王利发的茶馆。他用最幽默地道的京白写尽市井小民的辛酸与体面，使《茶馆》成为中国话剧史上一座难以逾越的高峰。','With idiomatic Beijing speech and deep empathy for ordinary citizens, Lao She turned one teahouse into a timeless mirror of modern China.',wurl('茶馆_(话剧)')]);
    life('shencongwen','沈从文','Shen Congwen',1902,1988,'原名岳焕 · 湖南凤凰人','Lyrical novelist of Border Town & costume historian',['沈岳焕'],wref('沈从文','沈从文'),wurl('边城_(小说)'),print('Shencongwen001.jpg',100,20,175,400,599),
      '沈从文原名岳焕，湖南凤凰人。十四岁从军漂泊湘川黔边地，二十岁仅凭小学学历北漂京城自学写作，很快以清新隽永的乡土抒情小说震动文坛。1934年发表代表作《边城》；抗战期间执教昆明西南联大，培养汪曾祺等作家；1949年后转入中国历史博物馆潜心文物研究，历时数十年完成《中国古代服饰研究》填补学术空白，1988年卒于北京。',
      'Self-taught writer from Fenghuang in western Hunan who moved to Beijing at twenty to write the lyrical novella Border Town (1934), taught at Southwest Associated University, and later authored China’s landmark history of ancient costume.',
      '沈从文后半生为什么从文学转向文物与服饰研究？','1949年后他离开文坛进入历史博物馆，从铜镜、漆器、丝绸残片中重新发现中华民间之美，历尽艰辛著成《中国古代服饰研究》，展现了同样深情的文化守望。','Turning from fiction to museum curation after 1949, he devoted decades to silk, bronze and lacquerware, authoring China’s foundational costume history.',
      [[1922,'湖南凤凰','辞行伍北漂开启文学路','Leaving Fenghuang','成长于湘西凤凰沱江畔，早年行伍见闻成为其一生写作的灵泉。','Grew up along the Tuo River in Fenghuang before setting off for Beijing in 1922.'],
       [1934,'北京','在北平完成代表作《边城》','Writing Border Town','以湘西茶峒渡口、翠翠与老船夫写就中国现代文学最清澈的抒情诗篇。','Completed his lyrical novella Border Town in Beiping in 1934.'],
       [1981,'北京','出版《中国古代服饰研究》','Ancient Chinese Costume','历数十年田野与馆藏考证出版服饰史巨著，1988年卒于北京，骨灰归葬凤凰。','Published his monumental costume study in 1981; buried back in Fenghuang in 1988.']],
      [1934,'文','湘西茶峒的渡船与翠翠：《边城》里的乡土诗意','Ferryboat and lyricism in Border Town','“这个人也许永远不回来了，也许明天回来！”沈从文在《边城》里用淡淡水墨般的文字，在急剧动荡的近代中国保留了一座温厚、朴素而令人心碎的湘西桃源。','In gentle, watercolor prose, Shen preserved an unhurried, tender portrait of rural western Hunan amid a turbulent century.',wurl('边城_(小说)')]);
    life('bajin','巴金','Ba Jin',1904,2005,'原名李尧棠 · 字芾甘 · 成都人','Author of Family & Random Thoughts',['李尧棠','李芾甘'],wref('巴金','巴金'),wurl('随想录'),print('Ba_Jin,_Berlin_1956.jpg',20,25,530,571,800),
      '巴金原名李尧棠，字芾甘，四川成都人。早年留学法国开始创作，1931年在上海发表长篇小说《家》，继成《春》《秋》（合称“激流三部曲”），猛烈控诉封建大家庭对青年的吞噬，影响几代中国读者。同时长期主持文化生活出版社扶持新人。晚年历时八年写成五卷本《随想录》，呼吁“讲真话”、倡建文革博物馆，被誉为“中国文学的良心”，2005年卒于上海，享年百岁。',
      'Chengdu-born novelist whose anti-feudal trilogy Family, Spring and Autumn stirred generations of Chinese youth, and whose late-life essays Random Thoughts earned him acclaim as the conscience of modern Chinese literature.',
      '巴金晚年的《随想录》为何在当代思想史上地位极高？','1978至1986年间，年逾七旬的巴金以一字一句剖析自身与时代的惨痛记忆，大声疾呼“讲真话”“把心交给读者”，成为中国当代最具道德勇气的忏悔录。','Written between ages 74 and 82, Random Thoughts offered unflinching self-examination and a plea for honesty that resonated across modern China.',
      [[1923,'四川成都','离成都旧家求学沪法','Leaving Chengdu','走出成都封建大家庭，后赴上海与巴黎研习文学并开始小说创作。','Left his traditional Chengdu family compound in 1923 for Shanghai and Paris.'],
       [1931,'上海','发表《家》与主持文化生活社','Publishing Family','在上海刊行《家》震动青年界，并主持文化生活出版社出版大量现代名著。','Published Family in Shanghai in 1931 while running Cultural Life Press.'],
       [1986,'上海','完成五卷本《随想录》','Completing Random Thoughts','历时八年完成《随想录》全五卷，2005年逝世于上海，享年一百零一岁。','Completed Random Thoughts in 1986 and died in Shanghai in 2005 aged 100.']],
      [1986,'文','把心交给读者：从《家》到晚年《随想录》','From Family to Random Thoughts','二十七岁写《家》，巴金用炽热的青春火焰冲破旧礼教的高墙；八十二岁写完《随想录》，他又用颤抖而坚定的笔触守住了中国知识分子讲真话的底线。','Burning with youthful rebellion in Family at 27, Ba Jin spent his eighties defending truth and historical memory in Random Thoughts.',wurl('随想录')]);

    path('荷塘月色、围城与海上繁华 · 散文与世情','Prose, satire & urban tales (1927–1995)','茅盾以《子夜》解剖近代都市，朱自清以《荷塘月色》铸就白话散文典范，钱锺书写就《围城》与《管锥编》，张爱玲在沪港留下苍凉华美的现代传奇。','Mao Dun’s Midnight, Zhu Ziqing’s essays, Qian Zhongshu’s Fortress Besieged, and Eileen Chang’s Shanghai and Hong Kong tales.');
    life('maodun','茅盾','Mao Dun',1896,1981,'原名沈德鸿 · 字雁冰 · 乌镇人','Realist novelist of Midnight & literary editor',['沈雁冰','沈德鸿'],wref('茅盾','茅盾'),wurl('子夜'),print('茅盾沈雁冰.jpg',185,35,270,571,800),
      '茅盾原名沈德鸿，字雁冰，浙江桐乡乌镇人。早年革新《小说月报》推动“文学研究会”现实主义浪潮，1933年在上海出版长篇巨著《子夜》，以民族资本家吴荪甫在公债市场与工潮中的浮沉全景式剖析1930年代中国社会；另著《春蚕》《林家铺子》等农村乡镇名篇。新中国成立后任首任文化部部长与中国作协主席，临终捐出全部稿费设立“茅盾文学奖”。',
      'Wuzhen-born novelist and editor whose 1933 novel Midnight offered a panoramic realist portrait of 1930s Shanghai capitalism; he later served as China’s first Minister of Culture and endowed the Mao Dun Literature Prize.',
      '“茅盾文学奖”的奖金最初是从哪里来的？','1981年3月茅盾病重弥留之际，将毕生积蓄的二十五万元稿费全部捐给中国作家协会，嘱托设立奖励优秀长篇小说的基金，这就是延续至今的中国最高长篇小说奖“茅盾文学奖”。','On his deathbed in 1981, Mao Dun donated his entire life savings of 250,000 yuan in royalties to establish China’s premier award for novels.',
      [[1921,'浙江乌镇','出身乌镇革新《小说月报》','Wuzhen roots & editing','出身浙江桐乡乌镇书香世家，在上海商务印书馆接编《小说月报》引领新文学。','Born in Wuzhen, he transformed Short Story Magazine in Shanghai into a realist flagship.'],
       [1933,'上海','出版长篇巨著《子夜》','Publishing Midnight','以1930年上海金融与实业交锋为经纬，奠定中国现代长篇现实主义小说范式。','Published his landmark Shanghai novel Midnight in 1933.'],
       [1981,'北京','捐稿费设茅盾文学奖','Mao Dun Literature Prize','长期主持全国文联与作协工作，1981年临终捐资设立茅盾文学奖并卒于北京。','Endowed the Mao Dun Literature Prize shortly before his death in Beijing in 1981.']],
      [1933,'文','《子夜》与1930年代上海：全景社会剖析小说','Midnight and 1930s Shanghai','在短篇与抒情小品盛行的1930年代初，茅盾以惊人的经济史洞察力写就《子夜》，把证券交易所、丝厂车间、军阀混战与乡村破产织进同一张巨网，开创了中国现代长篇社会剖析小说的里程碑。','Weaving stock exchanges, silk mills, warlords and rural collapse into one canvas, Midnight established the modern Chinese realist novel.',wurl('子夜')]);
    life('zhuziqing','朱自清','Zhu Ziqing',1898,1948,'原名自华 · 字佩弦 · 散文家','Master of modern Chinese prose essays',['朱佩弦'],wref('朱自清','朱自清'),wurl('荷塘月色'),print('朱自清肖像.jpg',15,35,345,374,553),
      '朱自清原名自华，字佩弦，生于江苏东海、成长于扬州，毕业于北京大学哲学系。1925年应邀任教清华大学并长期主持中文系；抗战期间随校南迁昆明任教西南联大，1946年随清华复员北平。他以《背影》《荷塘月色》《匆匆》《桨声灯影里的秦淮河》奠定中国现代白话美文典范，1948年夏在贫病交加中签字拒绝领取美国救济面粉，同年8月卒于北平，年仅五十岁。',
      'Peking University graduate and longtime chair of Tsinghua’s Chinese department whose essays Back View and Moonlight Over the Lotus Pond defined modern Chinese lyric prose.',
      '《背影》和《荷塘月色》为什么入选中文课本近百年？','在白话文刚刚取代文言文的1920年代，朱自清证明了日常口语同样可以写出如古典诗词般清雅、克制而深情的文学质感，成为一代又一代人学习现代汉语的启蒙范本。','Written only a decade after the vernacular movement began, his essays proved everyday modern Chinese could rival classical poetry in beauty and restraint.',
      [[1925,'北京清华园','执教清华作《背影》','Joining Tsinghua & Back View','赴清华任教并发表怀父名篇《背影》，随后任清华大学中文系主任。','Joined Tsinghua University in 1925 and published his beloved essay Back View.'],
       [1927,'北京清华园','清华园作《荷塘月色》','Moonlight Over the Lotus Pond','1927年7月夜步清华荷塘写下传世散文《荷塘月色》。','Composed Moonlight Over the Lotus Pond beside Tsinghua’s lotus pond in July 1927.'],
       [1948,'昆明西南联大','西南联大八载与北平辞世','Kunming years & final stand','1938—1946年任教昆明西南联大，返京后于1948年8月贫病辞世，年五十。','Taught eight years at Southwest Associated University in Kunming before dying in Beijing in 1948.',['1938—1946年昆明 · 1948年北平卒','Kunming 1938–46; died in Beiping 1948']]],
      [1927,'文','荷塘月色：白话美文的清雅典范','Moonlight Over the Lotus Pond','“曲曲折折的荷塘上面，弥望的是田田的叶子。”1927年夏夜，时局动荡、内心颇不宁静的朱自清在清华荷塘边寻得片刻月色清凉，也用最精炼的通感与节奏，为现代汉语留下了永不褪色的散文名篇。','Seeking quiet solace during the turbulent summer of 1927, Zhu crafted a luminous nocturnal essay that remains the touchstone of modern Chinese prose.',wurl('荷塘月色')]);
    life('qianzhongshu','钱锺书','Qian Zhongshu',1910,1998,'字默存 · 号槐聚 · 江苏无锡人','Scholar-novelist of Fortress Besieged & Guanzhuibian',['钱默存'],wref('钱锺书','钱锺书'),wurl('围城'),print('钱钟书.jpg',40,15,430,500,719),
      '钱锺书字默存，江苏无锡人，清华大学外文系毕业，1935年考取庚款赴牛津大学与巴黎大学深造。抗战归国后历任西南联大、国立师范学院教授，抗战胜利后寓居上海，1947年出版长篇讽刺小说《围城》，以犀利幽默的比喻剖析知识分子精神困境。新中国成立后任教清华并入中科院文学所，与夫人杨绛相濡以沫，潜心写就《谈艺录》《宋诗选注》及融贯中西古今的百万言学术巨著《管锥编》。',
      'Oxford-educated polymath from Wuxi whose razor-sharp 1947 novel Fortress Besieged coined the famous metaphor of marriage and life, and whose Guanzhuibian stands as a monument of comparative scholarship.',
      '《围城》里最著名的一句话是什么？','“城外的人想冲进去，城里的人想逃出来。”钱锺书借法国谚语，不仅讽喻方鸿渐的婚姻与职场选择，更道破了现代人永远在围城内外徘徊的精神宿命。','“Those outside want to get in, and those inside want to get out”—a witty metaphor for marriage, ambition and the human condition.',
      [[1933,'北京清华园','清华外文系毕业赴英深造','Tsinghua & Oxford','以国文英文特优考入清华，与杨绛相识相恋，1935年同赴牛津留学。','Graduated from Tsinghua and sailed to Oxford with his wife Yang Jiang in 1935.'],
       [1947,'上海','在上海出版长篇小说《围城》','Fortress Besieged published','在孤岛上海历时两年写就《围城》，1947年由晨光出版公司初版风行全国。','Published his celebrated satirical novel Fortress Besieged in Shanghai in 1947.'],
       [1979,'北京','出版百万言巨著《管锥编》','Publishing Guanzhuibian','融会英法德意拉丁等多语典籍与中文经史子集，1998年卒于北京。','Published his monumental comparative work Guanzhuibian in 1979; died in Beijing in 1998.']],
      [1947,'文','围城内外与《管锥编》：学人之笔的机锋与深邃','Fortress Besieged and comparative erudition','在《围城》里，钱锺书几乎每页都闪耀着出人意表的绝妙比喻；而在《管锥编》里，他又以惊人的记忆打通《周易》《史记》与柏拉图、莎士比亚，成为二十世纪中国罕见的跨文化百科全书式学者。','Sparkling with wit in Fortress Besieged and spanning Chinese classics to European philosophy in Guanzhuibian, Qian exemplified 20th-century erudition.',wurl('围城')]);
    life('zhangailing','张爱玲','Eileen Chang',1920,1995,'原名张瑛 · 上海现代作家','Chronicler of modern Shanghai & Hong Kong',['张瑛'],wref('张爱玲','张爱玲'),wurl('倾城之恋'),print('1944年的张爱玲.jpg',50,120,500,600,800),
      '张爱玲原名张瑛，生于上海没落名门，早年入香港大学文学院读书，1941年底亲历太平洋战争香港战火后返回上海。1943至1945年间，年仅二十三四岁的她接连发表《沉香屑·第一炉香》《倾城之恋》《金锁记》《红玫瑰与白玫瑰》并结集《传奇》《流言》，以冷峻华丽、融合《红楼梦》意象与现代心理分析的笔法惊艳文坛；1952年离沪赴港，1955年移居美国潜心写作与《红楼梦》考据，1995年卒于洛杉矶。',
      'Shanghai-born prodigy who rose to fame at twenty-three with Love in a Fallen City and The Golden Cangue, blending Dream of the Red Chamber aesthetics with sharp modern urban psychology.',
      '张爱玲的小说为何在华语文学中独树一帜？','她绕开宏大口号，以冷眼旁观的“参差对照”写尽旧家族瓦解与现代都市男女的精明算计与苍凉孤寂；夏志清在《中国现代小说史》中盛赞《金锁记》是“中国从古以来最伟大的中篇小说”。','Bypassing ideological slogans, she dissected urban romance and decaying gentry families with piercing psychological acuity and dazzling imagery.',
      [[1941,'香港','香港大学求学亲历战火','Hong Kong University','1939年入港大读文学，1941年冬亲历香港陷落，成为《倾城之恋》灵感来源。','Studied at the University of Hong Kong and witnessed the December 1941 battle.'],
       [1944,'上海','沪上出版《传奇》与《流言》','Romances & Written on Water','二十四岁在上海接连推出《金锁记》《倾城之恋》与散文集《流言》，风靡一时。','Published her dazzling collections Romances and Written on Water in 1944 Shanghai.'],
       [1952,'香港','离沪赴港再移居海外著述','Leaving for Hong Kong & US','1952年赴港创作，1955年移居美国并著《红楼梦魇》，1995年辞世于洛杉矶。','Moved to Hong Kong in 1952 and later the US, dying in Los Angeles in 1995.',['1952年赴港 · 1955年后旅美','Hong Kong 1952; US from 1955']]],
      [1944,'文','倾城之恋与《传奇》：乱世都市里的苍凉华美','Love in a Fallen City in 1944 Shanghai','1944年沦陷上海的霓虹灯下，二十四岁的张爱玲用犀利如手术刀的笔触写下“生命是一袭华美的袍，爬满了蚤子”。从白流苏到曹七巧，她把现代都市男女的心事写进了华语文学最独特的一页。','At twenty-four in wartime Shanghai, Chang penned unforgettable portraits of urban longing and illusion that still captivate readers worldwide.',wurl('倾城之恋')]);

    path('虾趣奔马与泼彩万里 · 近现代丹青三绝','Modern masters of Chinese painting (1919–1983)','齐白石从湘潭木匠到京华“衰年变法”画出满纸生机，徐悲鸿以奔马与素描革新中国画坛，张大千面壁敦煌并开创晚年泼墨泼彩。','Qi Baishi’s ink shrimp, Xu Beihong’s galloping horses, and Zhang Daqian’s Dunhuang studies and splashed color.');
    life('qibaishi','齐白石','Qi Baishi',1864,1957,'原名纯芝 · 字萍生 · 湘潭人','Master of modern Chinese ink-and-wash painting',['齐璜','白石老人'],wref('齐白石','齐白石'),wurl('齐白石'),print('Qi_Baishi_(1956),_by_Zheng_Jingkang.jpg',45,45,455,543,800),
      '齐白石原名纯芝，后改名璜，字萍生，号白石，湖南湘潭人。早年为农家牧童与雕花木匠，二十七岁始拜胡沁园学诗画篆刻，四十岁起“五出五归”远游西安、北京、桂林、广州等地开阔眼界。五十七岁定居北京后毅然“衰年变法”，打破清代冷逸八大画风，创浓艳明快的“红花墨叶”大写意花鸟，笔下虾、蟹、蛙、雏鸡鲜活灵动，诗书画印四绝，1953年获“人民艺术家”称号，1957年卒于北京，享年九十三岁。',
      'Hunan carpenter who took up painting at twenty-seven, transformed his style in Beijing past age fifty-seven, and became China’s most beloved modern master of vivid ink shrimp, flowers and seals.',
      '齐白石的“衰年变法”变出了什么新境界？','此前他师法八大山人偏冷逸简淡，在京城一度画作滞销；在陈师曾劝说下他耗时十年自创“红花墨叶”大写意，把农家丝瓜、白菜、虾蟹与鲜红牡丹引入文人画，雅俗共赏、生机盎然。','Abandoning austere late-Ming idioms, he spent a decade crafting bold red-blossom, ink-leaf compositions that brought everyday rural life into literati painting.',
      [[1902,'湖南湘潭','湘潭木匠起步“五出五归”','Five journeys from Xiangtan','自雕花木匠转入诗画篆刻，四十岁起五次远游南北饱览真山真水。','Rose from Xiangtan carpenter to artist, making five extensive journeys across China.'],
       [1922,'北京','定居京华推进“衰年变法”','Late-life transformation','五十七岁定居北京，历经十年变法创红花墨叶派，画虾绝技炉火纯青。','Settled in Beijing and spent a decade forging his vibrant late-life brushwork.'],
       [1953,'北京','获人民艺术家称号终老京城','People’s Artist in Beijing','任中国美术家协会主席，1957年卒于北京，年九十四岁。','Chaired the China Artists Association before dying in Beijing in 1957 aged 93.']],
      [1922,'文','衰年变法与水墨生趣：从木匠斧凿到白石虾蟹','Late-life reinvention in Beijing','齐白石说过：“妙在似与不似之间，太似为媚俗，不似为欺世。”从湘潭农家的雕花刻刀到北京画室的一管羊毫，他用半透明的几笔浓淡墨色，让中国画里的小虾、蟋蟀与白菜拥有了永不枯萎的生命力。','“The wonder lies between likeness and unlikeness.” With a few translucent ink strokes, Qi gave humble shrimp and cabbages enduring vitality.',wurl('齐白石')]);
    life('xubeihong','徐悲鸿','Xu Beihong',1895,1953,'江苏宜兴人 · 现代美术教育奠基人','Pioneer of modern Chinese realist painting & art education',['徐寿康'],wref('徐悲鸿','徐悲鸿'),wurl('徐悲鸿'),print('XuBeihong.jpg',115,20,460,646,800),
      '徐悲鸿是江苏宜兴人，早年赴法国巴黎国立高等美术学院留学八年，精研西洋素描与油画。归国后历任南京中央大学艺术系教授、北平艺专校长与新中国首任中央美术学院院长。他主张“古法之佳者守之，垂绝者继之，不佳者改之，未足者增之，西方画之可采入者融之”，以《田横五百士》《徯我后》《愚公移山》与无数昂扬奔马鼓舞抗战民气，奠定中国现代美术教育体系。',
      'Paris-trained painter from Yixing who fused Western realism with Chinese ink wash, rallied wartime morale with his iconic galloping horses, and founded the Central Academy of Fine Arts.',
      '徐悲鸿画的奔马为什么总能让人感到力量？','他以精准的解剖透视把握马匹肌肉与飞奔瞬间的动态张力，再用中国写意毛笔的疾扫浓墨表现鬃尾飞扬，在抗战烽火中化作中华民族百折不挠的象征。','Combining anatomical mastery with sweeping ink brushwork, his wartime galloping horses became an unmistakable emblem of national resilience.',
      [[1928,'南京','执教中央大学作《田横五百士》','Teaching in Nanjing','留法归国任南京中央大学艺术系教授，倡导素描造型与写实革新。','Returned from Paris to teach at National Central University in Nanjing.'],
       [1940,'重庆府城','抗战绘《愚公移山》与奔马','Wartime Chongqing & horses','抗战期间赴南洋义卖画作筹款赈灾，在重庆磐溪创作大量奔马与《愚公移山》。','Painted galloping horses and raised wartime relief funds from Chongqing and Southeast Asia.'],
       [1950,'北京','出任中央美术学院首任院长','Central Academy of Fine Arts','1950年任中央美院首任院长并当选中国美协主席，1953年积劳病逝北京。','Served as founding president of the Central Academy of Fine Arts until his death in 1953.']],
      [1940,'史','奔马与《愚公移山》：画笔下的抗战脊梁','Galloping horses and wartime resolve','1940年抗战最艰难之时，徐悲鸿远赴南洋办展义卖，将所得尽数捐给前线伤兵与难民，笔下一匹匹昂首长嘶的瘦骨奔马，把西洋造型精度与中国笔墨气韵融成了时代的呐喊。','Donating exhibition proceeds to war refugees, Xu fused Western realism with Chinese ink into galloping horses that voiced an embattled nation’s courage.',wurl('徐悲鸿')]);
    life('zhangdaqian','张大千','Zhang Daqian',1899,1983,'原名正权 · 号大千 · 四川内江人','Master of Dunhuang murals & splashed-color landscapes',['张爰','大千居士'],wref('张大千','张大千'),wurl('张大千'),print('196710張大千.jpg',220,130,195,510,640),
      '张大千原名正权，后改名爰，号大千，四川内江人。早年东渡日本学染织并师从曾熙、李瑞清研习诗书画，遍临石涛、八大与唐宋名迹，与齐白石并称“南张北齐”。1941至1943年他自筹资金率弟子西赴敦煌莫高窟面壁临摹近三年，完成二百七十六幅精细摹本，推动敦煌艺术走向全国；后半生旅居海外并定居台北摩耶精舍，晚年目疾之下突破传统开创大气磅礴的“泼墨泼彩”山水，绝笔《庐山图》震撼画坛。',
      'Sichuan-born prodigy who spent nearly three years copying 276 murals at Dunhuang (1941–1943) before revolutionizing 20th-century Chinese landscape painting with his bold splashed-ink-and-color style.',
      '敦煌三年面壁对张大千画风产生了怎样的剧变？','此前他偏重明清文人水墨清雅一路；在莫高窟深入临摹北魏与盛唐重彩壁画后，其人物线条骤然高古雄浑、设色富丽堂皇，并为晚年泼墨泼彩的大胆用色埋下伏笔。','Copying Tang mineral-pigment murals at Dunhuang transformed his brushwork from delicate literati ink into monumental, richly colored grandeur.',
      [[1925,'四川内江','出身内江名震江南画坛','Origins in Neijiang','生于四川内江书画世家，青年时遍临明清唐宋名迹，与齐白石并称“南张北齐”。','Born in Neijiang, he rose to nationwide fame for his command of classical masters.'],
       [1941,'敦煌莫高窟','面壁敦煌临摹壁画近三载','Copying Dunhuang murals','1941—1943年举债赴莫高窟编号临摹壁画二百七十六幅，轰动渝蓉京沪。','Spent 1941–1943 copying 276 murals at Dunhuang, sparking nationwide appreciation.'],
       [1978,'台北','定居摩耶精舍创泼彩《庐山图》','Splashed color in Taipei','晚年开创泼墨泼彩山水新境，1983年卒于台北摩耶精舍，年八十五。','Pioneered splashed-color landscapes in Taipei before his death in 1983 aged 83.']],
      [1941,'史','敦煌面壁与泼墨泼彩：打通盛唐与现代的一支笔','From Dunhuang’s caves to modern splashed color','1941年战火漫天，张大千却抵押画作、借债雇佣藏族画工直奔荒凉敦煌，在昏暗洞窟里点起油灯临摹盛唐飞天与菩萨。正是这次向千年传统的深潜，赋予了他晚年泼墨泼彩惊艳世界的胆魄。','Borne on borrowed funds into wartime Dunhuang, Zhang’s deep immersion in Tang murals gave him the boldness to reinvent Chinese landscape painting in his seventies.',wurl('张大千')]);

    path('梅派梨园与抗战强音 · 戏曲与音乐丰碑','Peking Opera & anthems of resistance (1913–1961)','梅兰芳创立梅派京剧并在抗战中蓄须明志，二十三岁天才聂耳在上海谱写《义勇军进行曲》，冼星海在延安窑洞六天写成《黄河大合唱》。','Mei Lanfang’s Peking Opera, Nie Er’s national anthem, and Xian Xinghai’s Yellow River Cantata.');
    life('meilanfang','梅兰芳','Mei Lanfang',1894,1961,'名澜 · 字畹华 · 京剧大师','Supreme master of Peking Opera & Mei School',['梅畹华'],wref('梅兰芳','梅兰芳'),wurl('梅兰芳'),print('梅兰芳.png',80,15,450,555,800),
      '梅兰芳名澜，字畹华，祖籍江苏泰州、生于北京梨园世家。八岁学戏，十一岁登台，融青衣、花旦、刀马旦于一炉，创立雍容华贵、中正平和的“梅派”京剧艺术，居“四大名旦”之首，代表作《贵妃醉酒》《霸王别姬》《宇宙锋》《穆桂英挂帅》。1919至1935年率团出访日本、美国与苏联，使中国戏曲与斯坦尼斯拉夫斯基、布莱希特并列世界三大表演体系；抗战期间避居香港、上海蓄须明志，宁可变卖家产也绝不为日伪演出，1961年卒于北京。',
      'Beijing-born supreme master of Peking Opera who created the Mei School, toured Japan, the US and USSR to global acclaim, and grew a mustache during WWII to refuse performing for Japanese occupiers.',
      '梅兰芳在抗战中为什么“蓄须明志”？','京剧旦角必须面容光洁；日军占领香港与上海后屡次胁迫梅兰芳登台粉饰太平，他断然蓄起胡须、自注伤寒疫苗发烧拒演，长达八年告别舞台，以梨园风骨赢得举国敬仰。','Because female roles required a clean-shaven face, growing a mustache was an unmistakable public refusal to perform under occupation for eight long years.',
      [[1913,'上海','首赴上海演红《霸王别姬》','Breakthrough in Shanghai','首次南下上海演出一举轰动，此后排演《霸王别姬》《贵妃醉酒》确立梅派宗风。','Won national acclaim in Shanghai and premiered Farewell My Concubine.'],
       [1941,'香港','沦陷期间蓄须明志拒演','Wartime refusal in Hong Kong','日军攻占香港后断然蓄须罢演，后返上海深居简出，宁售书画绝不附逆。','Grew a mustache in occupied Hong Kong and Shanghai to refuse collaboration.'],
       [1955,'北京','出任中国京剧院首任院长','National Peking Opera Theater','抗战胜利后剃须复出，1955年任中国京剧院院长并排演《穆桂英挂帅》，1961年卒于北京。','Led the National Peking Opera Theater in Beijing until his death in 1961.']],
      [1941,'史','八年蓄须明志：舞台之上的家国气节','Eight years offstage in quiet defiance','1941年冬香港沦陷，四十七岁的京剧大师在人生艺术最鼎盛的年华亲手按下暂停键，蓄须闭门八载，直至1945年抗战胜利才重新抹粉登台。那一抹胡须，比任何唱词都更响亮地唱出了中国艺人的骨气。','At the peak of his artistry in 1941, Mei chose eight years of silence and poverty over performing for occupiers—returning only when victory arrived.',wurl('梅兰芳')]);
    life('nieer','聂耳','Nie Er',1912,1935,'原名守信 · 云南玉溪人 · 作曲家','Composer of China’s national anthem',['聂守信'],wref('聂耳','聂耳'),wurl('义勇军进行曲'),print('聂耳遗像_1935-7.jpg',30,25,280,336,524),
      '聂耳原名守信，祖籍云南玉溪、生于昆明。自幼极具音乐天赋，精通二胡、笛子与小提琴。1930年赴上海加入明月歌舞社，后投身左翼戏剧与电影音乐创作，短短数年写出《卖报歌》《大路歌》《毕业歌》《金蛇狂舞》等三十余首经典。1935年春为电影《风云儿女》主题曲（田汉作词）谱写《义勇军进行曲》，以铿锵号角般的旋律唤醒亿万国人；同年7月在日本藤泽鹄沼海滨游泳不幸溺水身亡，年仅二十三岁。1949年《义勇军进行曲》被定为中华人民共和国代国歌（后正式国歌）。',
      'Kunming-born musical prodigy who moved to Shanghai in 1930 and composed March of the Volunteers (lyrics by Tian Han) in spring 1935—now China’s national anthem—months before drowning in Japan at twenty-three.',
      '《义勇军进行曲》最初是为哪部作品创作的？','它是1935年上海电通影片公司抗日题材电影《风云儿女》的主题曲，由田汉作词、聂耳谱曲，一经放映即传唱大江南北，成为全民族抗战的集结号。','Composed as the theme song for the 1935 Shanghai film Children of Troubled Times (lyrics by Tian Han), it instantly became the rallying cry of wartime China.',
      [[1927,'昆明','昆明求学研习中西乐器','Musical youth in Kunming','在云南省立第一师范读书期间热衷民间音乐与小提琴演奏，立志以音乐救国。','Mastered both Chinese folk instruments and violin during his school years in Kunming.'],
       [1934,'上海','创作《卖报歌》《金蛇狂舞》','Prolific years in Shanghai','在上海电通公司与百代唱片创作三十余首脍炙人口的民众歌曲与民族器乐。','Composed over thirty beloved songs and folk-orchestra works in Shanghai.'],
       [1935,'上海','谱写《义勇军进行曲》 · 英年早逝','March of the Volunteers','1935年春在上海谱成《义勇军进行曲》，同年7月旅日溺逝，年仅二十三岁。','Composed China’s future national anthem in 1935 before drowning in Japan aged 23.']],
      [1935,'史','二十三岁的绝响：《义勇军进行曲》诞生于上海','A 23-year-old’s immortal anthem','1935年春天，年轻的聂耳拿到田汉在牢房外传出的两页歌词，几乎一夜未眠谱出那段如战鼓号角般的进行曲。三个月后他定格在二十三岁，但那句“起来！不愿做奴隶的人们”已永远回荡在中华大地。','Setting Tian Han’s urgent lyrics to a bugle-like march in spring 1935, Nie Er died three months later at 23—yet his melody became the voice of a nation.',wurl('义勇军进行曲')]);
    life('xianxinghai','冼星海','Xian Xinghai',1905,1945,'广东番禺人 · 人民音乐家','Composer of the Yellow River Cantata',['黄训'],wref('冼星海','冼星海'),wurl('黄河大合唱'),print('Xianxinghai.jpg',40,20,320,400,530),
      '冼星海祖籍广东番禺、生于澳门贫苦渔民家庭。早年考入岭南大学、北京大学音乐传习所与上海国立音专，1929年赴法国巴黎勤工俭学，成为首位考入巴黎音乐学院高级作曲班的中国学生。1935年归国投身上海与武汉抗日救亡歌咏运动；1938年奔赴延安任鲁迅艺术学院音乐系主任，1939年3月在延安窑洞中用六天六夜写成八乐章《黄河大合唱》（光未然词），以澎湃交响与民族音调谱写出抗战史诗；1945年病逝于莫斯科，年仅四十岁。',
      'Born to a Macau fishing family and trained at the Paris Conservatory, Xian Xinghai returned in 1935 and composed the eight-movement Yellow River Cantata in six days inside a Yan’an cave in 1939.',
      '《黄河大合唱》是在怎样的条件下创作出来的？','1939年春诗人光未然在延安病榻上朗诵完《黄河吟》长诗，冼星海激情澎湃，在窑洞微弱油灯下仅用六天六夜便写成全部八个乐章总谱，没有钢琴、全凭心中交响声部一气呵成。','Inspired by Guang Weiran’s recitation in Yan’an, Xian wrote all eight movements by oil lamp in six days without a piano, scoring the entire orchestra from memory.',
      [[1935,'上海','留法归国投身上海救亡歌咏','Returning from Paris','巴黎音乐学院深造归来，在上海与武汉组织工人学生歌咏队并创作《救国军歌》。','Returned from the Paris Conservatory in 1935 to lead wartime choirs in Shanghai and Wuhan.'],
       [1939,'陕西延安','延安窑洞六天谱成《黄河大合唱》','Yellow River Cantata in Yan’an','1939年3月在延安鲁艺窑洞中六天写成八乐章《黄河大合唱》，4月首演轰动全城。','Composed the eight-movement Yellow River Cantata in six days in Yan’an in March 1939.'],
       [1945,'陕西延安','远赴苏联配乐积劳病逝','Final years abroad','1940年奉派赴苏联为《延安与八路军》配乐，1945年病逝莫斯科（以延安鲁艺为国内背景）。','Sent to the USSR in 1940 for film scoring; died in Moscow in October 1945.',['1945年卒于莫斯科 · 延安鲁艺合读','Died in Moscow 1945; Yan’an context']]],
      [1939,'史','风在吼，马在叫：延安窑洞六昼夜的《黄河大合唱》','Six days in Yan’an: the Yellow River Cantata','没有交响乐团的华丽音乐厅，只有延安窑洞的土墙油灯与木桶、铁勺凑出的打击乐。1939年《黄河大合唱》首演之夜，从《黄河船夫曲》到《保卫黄河》，中华儿女的苦难与怒吼第一次以如此恢弘的现代交响响彻山河。','Without a concert hall or even a piano, Xian turned Yan’an’s cave walls into the birthplace of China’s greatest modern choral epic.',wurl('黄河大合唱')]);
  }

  // XXVII. Chinese Opera, Classical Novels & Garden Aesthetics (489 figures).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,xiqu:true,
    title:['中华戏曲、小说与园林戏台','Opera, classical novels & gardens']});
  {
    const ai27=(col,row)=>({sheet:27,crop:[512*col,512*row,512,1536,1024]});
    const wurl=page=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(page);
    const life=(id,zh,en,dyn,start,end,style,english,aliases,vol,extra,portrait,biog,summary,q,answer,answerEn,events,chapter,dates)=>{
      const [year,kind,title,titleEn,body,bodyEn,ref,site]=chapter;
      const stop=events.find(e=>year===e[0]&&(!site||site===e[1]));
      const [label,link]=vol;
      person(id,zh,en,dyn,[start,end],style,english,aliases,link,label,extra,
        biog,summary,q,answer,answerEn,portrait,events,[year,kind,title,titleEn,stop[2],stop[3],body,bodyEn,ref,site],dates);
    };
    Object.assign(places,{
      山西永济:['Yongji, Shanxi',110.45,34.86],江苏昆山:['Kunshan, Jiangsu',120.98,31.38],
      江西临川:['Linchuan, Jiangxi',116.36,27.95],浙江遂昌:['Suichang, Zhejiang',119.28,28.59],
      安徽潜山:['Qianshan, Anhui',116.58,30.63],江苏兴化:['Xinghua, Jiangsu',119.85,32.91],
      山西太原:['Taiyuan, Shanxi',112.55,37.87],江苏淮安:['Huai’an, Jiangsu',119.11,33.55],
      福建寿宁:['Shouning, Fujian',119.51,27.46],江苏吴江:['Wujiang, Jiangsu',120.64,31.14],
      浙江兰溪:['Lanxi, Zhejiang',119.46,29.21]
    });

    path('元明南戏与临川牡丹亭 · 水磨与至情','Yuan Zaju, Kunqu & The Peony Pavilion (1290–1616)','王实甫在大都写就《西厢记》长亭绝唱，魏良辅于昆山革新水磨调奠基昆曲，汤显祖在临川玉茗堂谱成《牡丹亭》。','Wang Shifu’s Western Chamber, Wei Liangfu’s Kunqu revolution, and Tang Xianzu’s Peony Pavilion.');
    life('wangshifu','王实甫','Wang Shifu','yuan',1260,1336,'名德信 · 元大都剧作家','Yuan dramatist of Romance of the Western Chamber',['王德信'],
      ['钟嗣成《录鬼簿》与《西厢记》',wiki('北西廂記/15')],wurl('王实甫'),ai27(0,0),
      '王实甫名德信，元代大都（今北京）人，与关汉卿同时代并齐名。他一生专力杂剧创作，所著《崔莺莺待月西厢记》打破元杂剧一本四折常规，扩为五本二十一折宏篇，以清丽俊逸的曲词写张生与崔莺莺冲破礼教阻隔的爱情，发出“愿普天下有情的都成了眷属”的时代强音，被后世誉为“杂剧之冠”。',
      'Yuan dynasty playwright from Dadu who expanded Romance of the Western Chamber into a five-part, 21-act lyrical masterpiece—celebrated as the crown of Yuan drama.',
      '《西厢记》为什么被称为“花间美人”？','明人朱权评价王实甫文词“如花间美人，铺叙委婉，深得骚人之趣”；其中第四本《长亭送别》“碧云天，黄花地，西风紧，北雁南飞”更是化用范仲淹词境而青出于蓝的千古绝唱。','Ming critics praised its graceful lyricism; its autumn farewell aria transformed classical poetic imagery into unforgettable dramatic verse.',
      [[1285,'大都','大都勾栏瓦舍写杂剧','Writing in Yuan Dadu','活跃于元代大都戏坛，与关汉卿等书会才人共创元杂剧黄金时代。','Active in Dadu’s thriving theater quarters alongside Guan Hanqing.',['元大德前 · 大都创作','Late 13th c.; Yuan Dadu']],
       [1295,'大都','成五本二十一折《西厢记》','Romance of the Western Chamber','打破一本四折旧制，写成《西厢记》，《长亭送别》成为千古名段。','Completed his 21-act Romance of the Western Chamber in Dadu.',['约元大德间 · 曲作合读','c. 1295; play composition']],
       [1310,'山西永济','蒲州普救寺故事传唱七百年','Legacy at Pujiu Temple','剧中故事发生地山西永济普救寺因《西厢记》流芳至今。','Pujiu Temple in Yongji, Shanxi became immortalized as the play’s setting.',['元代中后期 · 故事地合读','Early 14th c.; setting context']]],
      [1295,'诗','西厢记·长亭送别·端正好','Farewell at the Pavilion (Western Chamber)','短短二十五字，以碧云、黄花、西风、南雁四笔勾勒出清秋阔远的离别画卷，末句“晓来谁染霜林醉？总是离人泪”更把满山红叶点化为痴情血泪，堪称元曲抒情之巅。','In twenty-five words, autumn clouds, yellow chrysanthemums, west wind and south-bound geese converge into frosted maples dyed by parting tears.',wiki('北西廂記/15')],
      ['约1260年','约1336年']);
    life('weiliangfu','魏良辅','Wei Liangfu','ming',1489,1566,'字尚泉 · 号此斋 · 昆曲之祖','Reformer & founder of Kunqu Opera',['魏尚泉'],
      ['沈宠绥《度曲须知》与《南词引正》',wurl('魏良辅')],wurl('昆曲'),ai27(1,0),
      '魏良辅字尚泉，原籍江西新建，长期寓居江苏太仓、昆山一带，明代杰出戏曲音乐家。嘉靖年间，他面对平直质朴的旧昆山腔，闭门十年不下楼，联合张野塘、过云适等乐师博采海盐、弋阳诸腔与北曲之长，以笛、箫、笙、琵琶伴奏创制细腻清柔、字正腔圆的“水磨调”，使昆曲一跃成为风靡明清三百年的“百戏之祖”，并著曲论《南词引正》。',
      'Ming music theorist who spent ten years in Taicang and Kunshan refining local melodies with bamboo flute and pipa accompaniment into Kunqu’s silky “water-mill tune”, founding China’s classical opera standard.',
      '为什么昆曲唱腔被称为“水磨调”？','因为魏良辅对唱腔吐字归韵、转音顿挫反复打磨，如同用水磨细细研磨糯米粉一般光滑细腻、圆润婉转，彻底确立了昆曲典雅含蓄的声乐美学。','Like fine rice flour ground on a water-mill, his melodies polished diction and tonal transitions to liquid smoothness.',
      [[1522,'江苏昆山','寓居太仓昆山十年研音律','Ten years refining Kunqu','嘉靖初年潜心研究南北戏曲声腔，立志革新旧昆山腔。','Devoted a decade in Taicang and Kunshan to reforming regional opera singing.',['明嘉靖初 · 太仓昆山','c. 1522; Kunshan & Taicang']],
       [1540,'江苏昆山','创“水磨调”著《南词引正》','Creating the water-mill tune','融合竹笛琵琶丝竹伴奏创立水磨调，后经梁辰鱼《浣纱记》推上戏台轰动江南。','Created Kunqu’s signature style and authored his treatise on southern singing.',['明嘉靖中期 · 昆曲成型','c. 1540; Kunqu maturation']],
       [1566,'江苏苏州','水磨雅韵风靡姑苏与全国','Spread across Suzhou','昆曲自苏州迅速流传大江南北，成为明清雅部正宗并入选人类非物质文化遗产。','Spread from Suzhou nationwide, becoming China’s premier classical opera tradition.',['约嘉靖末 · 卒年合读','c. 1566; Suzhou legacy']]],
      [1540,'文','十年不下楼与“水磨调”：昆曲百戏之祖的诞生','Ten years refining the “water-mill tune”','在没有录音设备的十六世纪，魏良辅凭耳朵与一支竹笛反复推敲每一字的平仄收音，把江南地方小调锻造成可与西洋歌剧比肩的古典声乐体系，开启了中国戏曲最雅致的时代。','With only his ear and a bamboo flute, Wei elevated a local Jiangnan tune into a classical operatic art form that dominated Chinese theater for three centuries.',wurl('昆曲')],
      ['约1489年','约1566年']);
    life('tangxianzu','汤显祖','Tang Xianzu','ming',1550,1616,'字义仍 · 号若士 · 江西临川人','Ming playwright of The Peony Pavilion',['汤若士','汤临川'],
      ['《明史》卷二百八十七·文苑三',wiki('明史/卷287')],wiki('牡丹亭/驚夢'),print('湯顯祖.jpg',175,415,145,499,800),
      '汤显祖字义仍，号若士，江西抚州临川人，万历十一年进士。因直言弹劾权贵贬谪广东徐闻典史，后调任浙江遂昌知县，政声卓著。1598年辞官归隐临川玉茗堂，写就《紫钗记》《牡丹亭》《南柯记》《邯郸记》（合称“临川四梦”）。其中《牡丹亭》歌颂杜丽娘“情不知所起，一往而深，生者可以死，死可以生”的至情理想，冲破理学礼教枷锁。1616年卒于临川，与英国剧作家莎士比亚同年辞世。',
      'Jiangxi scholar-official who retired to Yuming Hall to write his Four Dreams—crowned by The Peony Pavilion (1598), a passionate ode to love conquering death—and died in 1616, the same year as Shakespeare.',
      '汤显祖与莎士比亚同年辞世，二人作品有何呼应？','两人皆逝于公元1616年，分处欧亚东西两端：莎士比亚写下《罗密欧与朱丽叶》，汤显祖写下《牡丹亭》，同样以青春至情对抗僵化门第与礼教束缚，堪称人类文艺复兴时代的双子星。','Both died in 1616; like Romeo and Juliet, The Peony Pavilion championed youthful passion against rigid social orthodoxy across Eurasia.',
      [[1583,'南京','中进士任南京太常博士与礼部','Early office in Nanjing','在南京任闲职期间结交李贽等名士，因上疏弹劾朝政遭贬岭南。','Served in Nanjing and befriended iconoclasts like Li Zhi before demotion.'],
       [1593,'浙江遂昌','任遂昌知县留“纵囚观灯”佳话','Magistrate of Suichang','任浙江遂昌知县五年，兴学劝农、纵囚回家过年观灯，深得民心。','Served five humane years as magistrate of Suichang in Zhejiang.'],
       [1598,'江西临川','归隐玉茗堂成《牡丹亭》','The Peony Pavilion in Linchuan','辞官归临川玉茗堂写就《牡丹亭》，1616年卒于故里。','Completed The Peony Pavilion at Yuming Hall in 1598 and died in 1616.']],
      [1598,'诗','牡丹亭·惊梦·皂罗袍','Interrupted Dream (The Peony Pavilion)','十六岁的杜丽娘步入荒废后花园，一句“原来姹紫嫣红开遍，似这般都付与断井颓垣”唱碎了千年闺阁的沉闷。四百年来，这支【皂罗袍】始终是昆曲舞台上最动人心魄的青春觉醒。','Stepping into a neglected garden, Du Liniang’s aria lamenting wasted spring blossoms became Kunqu’s most haunting hymn to youthful awakening.',wiki('牡丹亭/驚夢')]);

    path('长生殿与京剧徽班宗师 · 盛清戏坛','Qing chuanqi & founding Peking Opera (1688–1880)','洪昇十年磨一剑成《长生殿》与孔尚任并称“南洪北孔”，程长庚执掌北京三庆班融徽汉昆腔奠基京剧老生艺术。','Hong Sheng’s Palace of Eternal Life and Cheng Changgeng’s founding of Peking Opera.');
    life('hongsheng','洪昇','Hong Sheng','qing',1645,1704,'字昉思 · 号稗畦 · 浙江钱塘人','Qing playwright of The Palace of Eternal Life',['洪昉思'],
      ['《清史稿》卷四百八十四·文苑一',wiki('清史稿/卷484')],wiki('長生殿'),ai27(2,0),
      '洪昇字昉思，号稗畦，浙江钱塘（今杭州）人。早年入北京国子监，师从王士禛、施闰章学诗。康熙二十七年（1688年）历时十余年三易其稿写成五十出传奇《长生殿》，写唐玄宗与杨贵妃的爱情悲剧与安史之乱兴亡之叹，轰动京师，与孔尚任《桃花扇》并称“南洪北孔”。次年因在佟皇后国丧期间集宴观演《长生殿》遭弹劾革除国子监籍，遂南归杭州，1704年游吴兴醉后堕水而逝。',
      'Hangzhou dramatist who spent over a decade crafting The Palace of Eternal Life (1688)—the twin peak of Qing drama alongside Peach Blossom Fan—before a court mourning scandal forced his return south.',
      '《长生殿》为何会引发康熙朝著名的“文字/演剧风波”？','1689年八月佟皇后丧期未满，洪昇在京师查家设宴演《长生殿》，遭御史黄六鸿借机弹劾“大不敬”，连累赵执信等数十名士革职，洪昇亦被斥归故里，却反而使《长生殿》名扬天下。','Staging the play during imperial mourning in 1689 triggered impeachment that stripped dozens of scholars of office—yet made the drama even more celebrated.',
      [[1668,'杭州城','钱塘名门出身赴京入国子监','Youth in Hangzhou','出身杭州望族，早年工诗善曲，赴京入国子监交游名士。','Born to a Hangzhou gentry family before moving to Beijing’s Imperial Academy.'],
       [1688,'北京','三易其稿成《长生殿》轰动京师','Palace of Eternal Life in Beijing','历十年写成《长生殿》五十出，京师名班竞演，翌年因国丧观演案遭斥南归。','Completed The Palace of Eternal Life in 1688 before the 1689 court scandal.'],
       [1704,'吴兴','南归江南醉逝苕溪','Final years in Jiangnan','晚年往来杭州、南京与松江，康熙四十三年于浙江乌镇苕溪舟次醉后失足溺水卒。','Returned south to Hangzhou and died in a boating accident near Huzhou in 1704.']],
      [1688,'文','南洪北孔：十年三易其稿的《长生殿》','Ten years crafting The Palace of Eternal Life','白居易用一首《长恨歌》写了唐明皇与杨贵妃，九百年后洪昇用五十出《长生殿》既写“在天愿作比翼鸟”的痴情，又借安史之乱暗寄明清易代的苍茫慨叹，成就清代传奇音律与文辞双绝。','Reimagining Bai Juyi’s Tang romance in fifty intricate acts, Hong Sheng blended timeless devotion with a quiet elegy for dynastic fall.',wiki('長生殿')]);
    life('chengchanggeng','程长庚','Cheng Changgeng','qing',1811,1880,'名椿 · 字玉珊 · 安徽潜山人','Founder of Peking Opera & leader of Sanqing Troupe',['程玉珊','大老板'],
      ['《清史稿》卷五百五与梨园史料',wurl('程长庚')],wurl('京剧'),print('程长庚.jpg',115,35,315,550,800),
      '程长庚名椿，字玉珊，安徽潜山人，清代道光至光绪年间京剧奠基人，世尊“大老板”“徽班领袖”“京剧鼻祖”。他幼年随父习徽调，赴京后于1845年左右出任四大徽班之首“三庆班”班主长达三十余年，与余三胜、张二奎并称“老生三杰”。他兼收徽调、汉调、昆曲与京音韵白，完善皮黄唱腔与板式，又提携谭鑫培等后起之秀，亲手推动徽汉合流蜕变为成熟的国粹京剧。',
      'Anhui-born actor-manager who led Beijing’s premier Sanqing Troupe for over thirty years, synthesizing Hui, Han and Kunqu styles into mature Peking Opera and mentoring Tan Xinpei.',
      '梨园行为什么尊称程长庚为“大老板”与“京剧鼻祖”？','他不仅以《文昭关》《群英会》等老生戏唱绝京城，更以严整艺德整顿三庆班班规、出任精忠庙庙首调停全行业务，把四大徽班分散的地方声腔真正熔铸为京剧体系。','Beyond his commanding stage voice, his thirty-year leadership of Sanqing Troupe unified regional styles and professional ethics into Peking Opera.',
      [[1825,'安徽潜山','潜山习徽调随班北上','Hui opera roots in Anhui','幼年于安徽潜山习徽剧，青年时北上北京加入四大徽班。','Trained in Huiju opera in Qianshan, Anhui before moving north to Beijing.',['清道光初 · 潜山启蒙','c. 1825; Anhui roots']],
       [1845,'北京','执掌三庆班推动徽汉合流','Leading Sanqing Troupe','任北京三庆班班主三十余年，融徽调、汉调与昆曲创立京剧老生艺术。','Managed Beijing’s Sanqing Troupe for decades, forging Peking Opera’s core style.'],
       [1880,'北京','任精忠庙首卒于光绪六年','Patriarch of Peking Opera','晚年任梨园公会精忠庙庙首并提携谭鑫培，1880年病逝北京。','Headed Beijing’s actors’ guild and mentored Tan Xinpei until his death in 1880.']],
      [1845,'史','三庆班与徽汉合流：京剧国粹的诞生','Sanqing Troupe and the birth of Peking Opera','1790年四大徽班进京只是序幕，直到道光咸丰年间程长庚执掌三庆班，把安徽徽调、湖北汉调、江苏昆腔与北京语音熔于一炉，一门属于整个中国的国粹京剧才真正定型。','While the Four Hui Troupes reached Beijing in 1790, it was Cheng Changgeng’s synthesis at Sanqing Troupe after 1845 that truly forged Peking Opera.',wurl('京剧')]);

    path('水浒、三国与西游话本 · 经典章回小说','Masterpieces of classical Chinese fiction (1350–1646)','施耐庵在兴化写就《水浒传》，罗贯中开长篇历史演义《三国演义》，吴承恩于淮安铸就《西游记》，冯梦龙在姑苏编纂“三言”话本。','Shi Nai’an’s Water Margin, Luo Guanzhong’s Three Kingdoms, Wu Cheng’en’s Journey to the West, and Feng Menglong’s Sanyan.');
    life('shinaian','施耐庵','Shi Nai’an','yuan',1296,1370,'名彦端 · 元末明初小说家','Author of Water Margin',['施彦端'],
      ['胡应麟《少室山房笔丛》与兴化志料',wurl('施耐庵')],wurl('水浒传'),print('Statue_of_Shi_Naian_(cropped).jpg',55,15,90,201,411),
      '施耐庵（约1296—约1370），元末明初杰出小说家，传统文献多记其为钱塘或江苏兴化白驹场人。元末天下大乱，他淡泊仕进、隐居苏北水乡，博采两宋以来民间流传的宋江三十六人及梁山泊话本、元代水浒戏，加以艺术提炼与人物再造，写成百回英雄传奇巨著《水浒传》，以林冲风雪山神庙、鲁智深倒拔垂杨柳、武松景阳冈打虎等篇章，开创中国白话长篇英雄小说典范。',
      'Late-Yuan/early-Ming novelist associated with Xinghua, Jiangsu, who synthesized centuries of Song–Yuan outlaw tales into the epic vernacular novel Water Margin.',
      '《水浒传》里的梁山好汉全都是虚构的吗？','北宋末年《宋史》确有“淮南盗宋江等犯淮阳军”的三十六人起义记载；施耐庵在历史轮廓上融入两百年民间说书与元杂剧创造，把好汉群像扩展为一百单八将。','The Song History briefly records a real 36-leader rebellion under Song Jiang; Shi Nai’an expanded centuries of folk tales into the 108 heroes of Liangshan.',
      [[1331,'杭州城','早年游学江南体察元末世态','Early years in Jiangnan','相传曾于钱塘、苏州一带读书游历，亲历元末苛政与民变。','Lived through late-Yuan unrest across Hangzhou and Jiangnan.',['元代中后期 · 江南游历','Mid-14th c.; Jiangnan']],
       [1355,'江苏兴化','隐居兴化白驹场撰《水浒传》','Writing Water Margin','避乱隐居苏北兴化白驹场，汇集水浒话本写成英雄传奇巨著《水浒传》。','Compiled and wrote Water Margin while living quietly in Xinghua, Jiangsu.',['元末 · 兴化著书合读','Late Yuan; Xinghua']],
       [1370,'江苏淮安','晚年卒于淮安兴化一带','Passing in northern Jiangsu','明初洪武年间卒于江苏淮安、兴化一带，今兴化存施耐庵纪念馆与陵园。','Died in northern Jiangsu around 1370; remembered today at his Xinghua memorial.',['明初洪武间 · 卒年合读','c. 1370; northern Jiangsu']]],
      [1355,'文','风雪山神庙与梁山泊：中国白话英雄史诗的开端','Snowy temple and Mount Liang: China’s outlaw epic','在《水浒传》之前，英雄豪杰多活在说书人的惊堂木下；施耐庵用极其精准传神的白话动词与细节，把林冲的隐忍、鲁智深的豪爽与武松的刚烈定格在纸页间，写出了中国小说史上最鲜活的江湖。','Turning oral storytellers’ legends into razor-sharp vernacular prose, Water Margin created Chinese literature’s most vivid brotherhood of outlaws.',wurl('水浒传')],
      ['约1296年','约1370年']);
    life('luoguanzhong','罗贯中','Luo Guanzhong','ming',1330,1400,'名本 · 号湖海散人 · 太原人','Author of Romance of the Three Kingdoms',['罗本','湖海散人'],
      ['贾仲明《录鬼簿续编》',wurl('罗贯中')],wurl('三国演义'),print('罗贯中_01.jpg',275,45,105,600,800),
      '罗贯中名本，字贯中，号湖海散人，元末明初小说家与戏曲家，明初贾仲明《录鬼簿续编》记其为太原人（另有东原、钱塘诸说）。他亲历元末群雄逐鹿，深通史籍与兵法，以陈寿《三国志》及裴松之注为骨架，融合千年民间三国评话，写成《三国志通俗演义》（《三国演义》），以“七分实事、三分虚构”开创中国第一部长篇章回历史演义小说，诸葛亮、关羽、曹操形象由此深入东亚人心。',
      'Late-Yuan/early-Ming writer from Taiyuan who wove Chen Shou’s Records of the Three Kingdoms and centuries of folk lore into Romance of the Three Kingdoms, China’s first historical novel.',
      '《三国演义》和正史《三国志》是什么关系？','清代史学家章学诚精辟概括为“七实三虚”：赤壁、官渡、夷陵等大脉络依据正史，而桃园三结义、草船借箭、空城计等则是罗贯中融合民间艺术再创造的文学经典。','Qing scholar Zhang Xuecheng famously called it “seven parts history, three parts fiction”—blending real campaigns with unforgettable literary invention.',
      [[1356,'山西太原','出身太原游历天下称湖海散人','Origins in Taiyuan','自号“湖海散人”，元末游历南北，相传曾入张士诚幕府体察兵事。','Known as the “Wanderer of Lakes and Seas,” he witnessed late-Yuan warfare firsthand.',['元末 · 太原与江南','Mid-14th c.; Taiyuan & travels']],
       [1364,'杭州城','寓居杭州与施耐庵交游著述','Writing in Hangzhou','明初贾仲明记“至正甲辰（1364）复会”，罗贯中在江南完成《三国演义》初稿。','Met playwright Jia Zhongming in 1364 and drafted Romance of the Three Kingdoms in Jiangnan.',['元至正甲辰（1364）前后','c. 1364; Hangzhou']],
       [1390,'杭州城','开创长篇章回历史演义传统','Legacy of historical fiction','所著《三国演义》与《隋唐两朝志传》等奠定了明清历史演义小说范式。','His work established the template for Ming–Qing historical fiction across East Asia.',['明洪武间 · 卒年合读','Late 14th c.; Ming legacy']]],
      [1364,'文','滚滚长江东逝水：七实三虚的《三国演义》','Seven parts history, three parts fiction','从黄巾起义到三分归晋，罗贯中用一百二十回宏大叙事把近百年乱世写得波澜壮阔。无论是诸葛亮的鞠躬尽瘁还是赤壁的东风烈火，都已超越小说本身，成为整个东亚共有的历史想象。','Spanning a century from the Yellow Turbans to Jin reunification, Luo’s 120-chapter epic shaped how all of East Asia remembers the Three Kingdoms.',wurl('三国演义')],
      ['约1330年','约1400年']);
    life('wuchengen','吴承恩','Wu Cheng’en','ming',1500,1582,'字汝忠 · 号射阳山人 · 淮安人','Author of Journey to the West',['吴汝忠','射阳山人'],
      ['天启《淮安府志》与《射阳先生存稿》',wurl('吴承恩')],wurl('西游记'),print('20240811_Bust_of_Wu_Cheng’en.jpg',330,410,130,800,600),
      '吴承恩字汝忠，号射阳山人，明代南直隶淮安府山阳县（今江苏淮安）人。少年即以文才名重乡里，却屡试乡试不第，直至四十余岁方补岁贡生，曾短暂出任浙江长兴县丞，因不肯阿谀权贵愤然辞归。晚年闭门淮安故居“射阳簃”，把唐代玄奘西行取经史实与宋元民间猴子行者传说熔为一炉，写成百回神魔小说巅峰《西游记》，孙悟空、猪八戒等形象风靡世界。',
      'Huai’an scholar frustrated in imperial exams who turned Xuanzang’s Tang pilgrimage and centuries of Monkey King folklore into the 100-chapter fantasy masterpiece Journey to the West.',
      '《西游记》和真实历史上的玄奘西行有什么不同？','真实玄奘贞观三年孤身西行十七年赴天竺求法，靠坚韧毅力完成《大唐西域记》；吴承恩在此基础上创造出大闹天宫的孙悟空与幽默师徒四人，把取经路化作充满想象力的东方奇幻史诗。','While the historical Xuanzang trekked to India alone in 629, Wu added the rebellious Monkey King and three companions, turning pilgrimage into comic-heroic fantasy.',
      [[1544,'南京','赴南京应天乡试补岁贡生','Nanjing exams','屡试不第后于嘉靖二十三年补岁贡生，曾旅居南京卖文交游并搜罗野史志怪。','Became a senior tribute student and frequented Nanjing’s literary circles.'],
       [1566,'杭州城','任浙江长兴县丞辞官归里','Official stint in Zhejiang','短任浙江长兴县丞，深感官场污浊遂拂袖辞官，为《西游记》讽刺笔法积淀体验。','Resigned his Zhejiang county post in disgust at corruption, sharpening his satire.'],
       [1575,'江苏淮安','闭门射阳簃成《西游记》','Writing Journey to the West','晚年归隐淮安故居射阳簃著《西游记》，万历十年（1582年）病逝故里。','Completed Journey to the West at his Huai’an studio before dying in 1582.',['明隆庆至万历初 · 淮安著书','c. 1570s; Huai’an']]],
      [1575,'文','大闹天宫与八十一难：淮安射阳簃里的奇幻宇宙','The Monkey King and eighty-one trials','怀才不遇的淮安老书生，在晚年孤灯下造出了中国文学史上最自由叛逆的灵魂——孙悟空。从花果山到灵山，《西游记》既是瑰丽的神魔冒险，也是借天庭妖魔写透晚明世态人情的幽默寓言。','In his quiet Huai’an study, an overlooked scholar created China’s most irrepressible literary rebel—Sun Wukong—in a fantasy that still delights the world.',wurl('西游记')],
      ['约1500年','约1582年']);
    life('fengmenglong','冯梦龙','Feng Menglong','ming',1574,1646,'字犹龙 · 号墨憨斋 · 苏州人','Compiler of the Sanyan vernacular story collections',['冯犹龙','墨憨斋主人'],
      ['冯梦龙《喻世明言》叙与《寿宁待志》',wurl('冯梦龙')],wurl('三言'),ai27(0,1),
      '冯梦龙字犹龙，号墨憨斋主人，明末南直隶长洲（今江苏苏州）人。他深受晚明李贽解放思潮影响，一生致力于通俗文学的搜集、整理与再创作，于天启年间在苏州先后刊行《喻世明言》《警世通言》《醒世恒言》（合称“三言”），保存了一百二十篇宋元明话本与拟话本瑰宝；又编《情史》《笑府》《挂枝儿》民歌集。崇祯七年出任福建寿宁知县政声清廉，1646年忧愤明亡卒于故里。',
      'Suzhou literatus inspired by late-Ming humanism who compiled 120 vernacular stories into the Sanyan trilogy, preserving classic tales of urban life, love and justice.',
      '冯梦龙编的“三言”为什么在白话文学史上地位如此重要？','如果说《水浒》《三国》开创了长篇白话小说，冯梦龙的“三言”则第一次把短篇市井白话小说推上经典殿堂，留下了《杜十娘怒沉百宝箱》《卖油郎独占花魁》《白娘子永镇雷峰塔》等传世名篇。','His Sanyan trilogy elevated short vernacular stories about merchants, artisans and women into enduring literary classics.',
      [[1620,'江苏苏州','姑苏刊行《喻世明言》开“三言”','Publishing Sanyan in Suzhou','1620至1627年间在苏州陆续编刊《喻世明言》《警世通言》《醒世恒言》百二十篇。','Compiled and published his 120-story Sanyan trilogy in Suzhou (1620–1627).'],
       [1634,'福建寿宁','六十一岁出任寿宁知县','Magistrate of Shouning','崇祯七年赴福建偏远山区任寿宁知县，兴学减赋、禁溺女婴，著《寿宁待志》。','Served as an upright, reform-minded county magistrate in Shouning, Fujian at age 60.'],
       [1646,'江苏苏州','明亡忧愤卒于故里苏州','Passing in Suzhou','甲申之变后积极编印抗清纪实《甲申纪事》，1646年忧愤卒于苏州，年七十三。','Chronicle of the 1644 fall occupied his final years before his death in Suzhou in 1646.']],
      [1620,'文','“三言”百二十篇：让姑苏市井走入文学经典','Sanyan: bringing Suzhou’s citizens into literature','冯梦龙在《喻世明言》叙中直言，通俗小说感人之力远胜正史经传——“怯者勇，淫者贞，薄者敦，顽钝者汗下”。正因他的抢救与润色，晚明江南鲜活的市井声音得以穿越四百年直抵今天。','Declaring that vivid vernacular stories move human hearts more deeply than dry treatises, Feng preserved the living voice of late-Ming Suzhou.',wurl('三言')]);

    path('江南园林与闲情戏台 · 造园与生活美学','Garden architecture & aesthetics of living (1631–1680)','计成在吴江与仪征写就世界首部造园专著《园冶》，李渔在南京芥子园著《闲情偶寄》将戏曲、园林与日常起居化为东方生活美学。','Ji Cheng’s Craft of Gardens and Li Yu’s Mustard Seed Garden aesthetics.');
    life('jicheng','计成','Ji Cheng','ming',1582,1642,'字无否 · 江苏吴江人 · 造园大师','Master garden designer & author of Yuanye',['计无否'],
      ['计成《园冶》自序与阮大铖序',wiki('園冶')],wiki('園冶'),ai27(1,1),
      '计成字无否，明末江苏吴江（今苏州吴江）人。早年以善画山水闻名，仿荆浩、关仝笔意，壮年游历京华、两湖，中年定居润州（镇江），专力从事园林设计营造，先后为江南名士营建常州东第园、仪征影园与扬州寤园。崇祯四年（1631年）写成三卷《园冶》，系统总结相地、立基、屋宇、装折、借景、叠山理水之法，提出“虽由人作，宛自天开”，是世界最早的造园学理论专著。',
      'Late-Ming painter-turned-architect from Wujiang who designed famous Jiangnan gardens and authored Yuanye (1631)—the world’s earliest systematic treatise on landscape architecture.',
      '《园冶》中的“借景”和“虽由人作，宛自天开”是什么意思？','“借景”即通过漏窗、廊亭把园外远山、古塔、烟波引入视线，令咫尺小园生出千里气象；“虽由人作，宛自天开”则是江南园林追求自然天成的最高美学准则。','“Borrowed scenery” frames distant hills or pagodas through windows and pavilions so a small courtyard feels boundless, appearing shaped by nature itself.',
      [[1610,'江苏吴江','吴江习画后游历南北名胜','Painter in Wujiang','早年以画名重江南，壮游燕赵荆楚，将真山真水胸次融入后日造园构思。','Trained as a landscape painter in Wujiang before traveling widely across China.',['明万历间 · 吴江与壮游','Early 17th c.; Wujiang & travels']],
       [1631,'江苏吴江','撰成世界首部造园专著《园冶》','Completing Yuanye','崇祯四年写成《园冶》三卷，并在仪征营建影园，1634年正式刊行。','Completed the three-volume Craft of Gardens in 1631 and designed Yizheng’s Yingyuan.'],
       [1642,'镇江京口','定居润州传艺终老','Final years in Zhenjiang','晚年寓居润州（今镇江），其《园冶》后来远传日本并深刻影响世界园林史。','Lived his later years in Zhenjiang; Yuanye later shaped garden design across East Asia.',['约崇祯末 · 卒年合读','c. 1642; Zhenjiang']]],
      [1631,'文','虽由人作，宛自天开：《园冶》的江南空间哲学','“Appearing as if opened by heaven” in Yuanye','计成用画家的眼睛去造房子与庭院：一堵白墙、一扇冰裂纹花窗、几块太湖石与一池活水，便在闹市之中隔出一方山水宇宙。《园冶》不仅是中国古典园林的密码，也是现代建筑空间学的东方源头。','Seeing courtyards with a painter’s eye, Ji Cheng turned whitewashed walls, Taihu rocks and lattice windows into three-dimensional ink landscapes.',wiki('園冶')],
      ['1582年','约1642年']);
    life('liyu_qing','李渔','Li Yu','qing',1611,1680,'字谪凡 · 号笠翁 · 浙江兰溪人','Qing playwright, publisher & lifestyle theorist',['李笠翁','湖上笠翁'],
      ['《清史稿》与李渔《闲情偶寄》',wiki('閒情偶寄')],wiki('閒情偶寄'),print('Portrait_of_Li_Yu.png',115,220,175,558,800),
      '李渔字谪凡，号笠翁，祖籍浙江兰溪，生于江苏如皋。明末清初弃科举转入专业著述与出版，先后寓居杭州西湖与南京“芥子园”，自组家庭戏班巡演南北，著有《笠翁十种曲》（含《风筝误》）、白话小说《十二楼》及童蒙名著《笠翁对韵》。康熙十年（1671年）刊行《闲情偶寄》，纵论词曲结构、舞台导演、居室建筑、园林花卉与饮食养生，堪称中国古代最具现代意识的生活美学与戏曲理论大师。',
      'Multi-talented Qing playwright, novelist, and publisher of Nanjing’s Mustard Seed Garden whose 1671 Casual Expressions pioneered Chinese dramatic theory, interior design, and the art of living.',
      '李渔《闲情偶寄》为什么被现代读者称为“古代生活美学指南”？','他既在《词曲部》系统提出戏曲“立主脑、减头绪、密针线”的现代编剧法则，又在《居室》《饮馔》里发明“尺幅窗”“暖椅”并畅谈蟹、笋与茶道，把日常起居过成了艺术。','Combining sharp dramatic theory on plot unity with inventions like picture-frame windows and culinary essays, Li Yu turned everyday life into art.',
      [[1640,'浙江兰溪','兰溪故里初展诗文剧才','Early years in Lanxi','早年回浙江兰溪伊山别业读书，明清鼎革后绝意仕进，专事戏曲小说创作。','Lived in Lanxi, Zhejiang before devoting himself fully to writing after 1644.'],
       [1671,'南京','南京芥子园刊行《闲情偶寄》','Casual Expressions in Nanjing','寓居南京营建精巧芥子园，1671年刊《闲情偶寄》并推动《芥子园画传》问世。','Published Casual Expressions at his Mustard Seed Garden in Nanjing in 1671.'],
       [1680,'杭州城','晚年迁居西湖层园终老','Final years by West Lake','康熙十六年移居杭州西湖层园，1680年病逝杭州，年七十。','Moved to West Lake in Hangzhou, where he died in 1680 aged 68.']],
      [1671,'文','南京芥子园与《闲情偶寄》：把戏台与起居过成艺术','Mustard Seed Garden and the art of living','在清初文人或避世隐逸、或埋首考据之时，李渔却大大方方靠卖书、演戏与造园谋生。他提出“立主脑”的剧作理论领先时代，更用一双发现美的眼睛告诉世人：即使只有芥子般大的小园，也能装下整个江南的春风。','Unapologetically living by his pen and theater troupe, Li Yu proved that even a garden the size of a mustard seed can hold the whole spirit of Jiangnan.',wiki('閒情偶寄')]);
  }

  // XXVIII. 中华乐律、金石与藏书典籍 (11 figures -> 500-figure grand milestone; 100% verified historical portraits/photos).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,yuelv:true,
    title:['中华乐律、金石与藏书典籍','Music, epigraphy & classical libraries']});
  Object.assign(places,{
    江苏徐州:['Xuzhou, Jiangsu',117.18,34.26],河南漯河:['Luohe (Shaoling), Henan',114.08,33.58],
    浙江宁波:['Ningbo (Tianyi Pavilion), Zhejiang',121.54,29.87],江苏仪征:['Yizheng, Jiangsu',119.18,32.27],
    山东烟台:['Yantai (Fushan), Shandong',121.27,37.50],河南安阳:['Anyang (Yinxu), Henan',114.32,36.12],
    浙江海盐:['Haiyan, Zhejiang',120.95,30.53],浙江温州:['Wenzhou, Zhejiang',120.70,28.00],
    广东中山:['Zhongshan, Guangdong',113.38,22.52],江苏无锡:['Wuxi, Jiangsu',120.27,31.58],
    四川李庄:['Lizhuang, Yibin, Sichuan',104.80,28.80]
  });
  {
    const wurl=t=>'https://zh.wikipedia.org/wiki/'+encodeURI(t);
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('汉代目录与说文 · 典籍与汉字体系奠基','Han bibliography & character etymology (26 BCE–121 CE)','刘向在长安天禄阁校理天下遗书成《别录》开创目录学，许慎在洛阳与召陵撰《说文解字》以540部首奠定两千年汉字形音义体系。','Liu Xiang’s imperial bibliography at Chang’an and Xu Shen’s foundational character dictionary Shuowen Jiezi.');
    life('liuxiang','刘向','Liu Xiang','xihan',-77,-6,'子政 · 沛人 · 西汉目录学宗师','Western Han bibliographer & compiler of Bielu',['刘更生','刘子政'],
      ['《汉书·楚元王传附刘向》',wiki('漢書/卷036')],wiki('漢書/卷036'),print('Liu_Xiang_(Han_scholar).PNG',85,220,360,531,800),
      '刘向字子政，原名更生，汉高祖弟楚元王刘交四世孙，西汉经学家、目录学家与文学家。宣帝、元帝间因直言弹劾外戚宦官屡遭下狱罢免。汉成帝河平三年（前26年）奉诏在长安天禄阁领校国家中秘藏书，历时十九年逐部校勘、叙录源流，撰成中国历史上第一部图书分类目录《别录》，并整理编定《战国策》《楚辞》《说苑》《新序》《列女传》，其子刘歆继成《七略》，开启中华目录学两千年传统。',
      'Imperial kinsman and Western Han scholar who spent nineteen years collating the palace library at Chang’an’s Tianlu Pavilion, founding Chinese bibliography with Bielu and editing Stratagems of the Warring States.',
      '刘向的《别录》和“天禄阁校书”为什么对中华典籍至关重要？','秦火之后先秦古籍竹简散乱重出，刘向领衔广罗天下藏本，剔除伪篇、定名成书，每校完一部必写提要（叙录），我们今天读到的《战国策》《管子》《晏子春秋》皆经刘向之手定型。','After the Qin book burnings, Liu Xiang collated scattered bamboo manuscripts into coherent editions with critical abstracts, shaping the form of pre-Qin classics read today.',
      [[-77,'江苏徐州','楚元王后裔出身宗室','Imperial clan origins','生于西汉宗室楚元王一脉，少以通达经术与辞赋闻名长安。','Born into the Western Han imperial lineage descended from Prince Yuan of Chu.',['西汉元凤四年 · 出身合读','77 BCE; imperial lineage']],
       [-26,'长安','诏领天禄阁校理天下遗书','Collating at Tianlu Pavilion','河平三年奉成帝诏校勘中秘藏书，撰《别录》开创中国目录学，编定《战国策》《说苑》。','Commissioned in 26 BCE to collate the imperial library, producing Bielu and definitive editions of ancient texts.'],
       [-6,'长安','校书十九载卒于长安','Passing in Chang’an','建平元年（前6年）卒，年七十二；其子刘歆续成《七略》，载入《汉书·艺文志》。','Died in 6 BCE aged 71; his son Liu Xin completed the Seven Epitomes preserved in the Book of Han.']],
      [-26,'文','天禄阁灯火：《别录》如何为中华典籍立目录','Tianlu Pavilion: founding Chinese bibliography','没有目录与校勘，再浩瀚的竹简也只是散乱的木片。刘向在天禄阁一盏青藜灯下坐了十九年，把先秦诸子百家与史传整理出清晰脉络，让后世第一次有了按类索书的“中华书目总地图”。','For nineteen years in the Tianlu Pavilion, Liu Xiang transformed scattered bamboo strips into China’s first systematic map of knowledge.',wiki('漢書/卷036')],
      ['前77年','前6年']);
    life('xushen','许慎','Xu Shen','donghan',58,147,'叔重 · 汝南召陵人 · 字圣','Eastern Han philologist & author of Shuowen Jiezi',['许叔重','字圣'],
      ['《后汉书·儒林传·许慎》',wiki('後漢書/卷79下')],wiki('說文解字'),print('Xu_shen.jpg',60,40,440,561,800),
      '许慎字叔重，东汉汝南召陵（今河南漯河召陵）人，师从古文经学大师贾逵，博通五经，时人誉为“五经无双许叔重”。他深感当时隶书通行、俗儒穿凿字义之弊，自永元十二年（100年）起在洛阳与故里广采篆籀、壁中经与郡国鼎彝铭文，历时二十一载撰成中国第一部系统分析汉字字形与本义的字典《说文解字》，收字9353个，首创540部首编排法与“六书”系统解说，被尊为“字圣”。',
      'Eastern Han scholar praised as “Peerless in the Five Classics” who spent over twenty years compiling Shuowen Jiezi (121 CE)—China’s first systematic etymological dictionary organized under 540 radicals.',
      '为什么今天破译三千年前的甲骨文还要靠许慎《说文解字》？','《说文解字》完整保留了秦代小篆字形及部分战国古文、籀文，并逐字剖析象形、指事、会意、形声本义；近代罗振玉、王国维正是以《说文》为桥梁，才一步步识读出殷墟甲骨文字。','By preserving Qin seal script and analyzing character origins, Shuowen Jiezi provided the indispensable bridge allowing modern scholars to decipher Shang oracle bones.',
      [[80,'洛阳','师从贾逵博通五经','Studying in Luoyang','早年入洛阳师从古文经学大师贾逵，著《五经异义》，名震东汉太学。','Studied Old Text classics under Jia Kui in Luoyang, earning renown across the Imperial Academy.',['东汉建初间 · 洛阳求学','c. 80 CE; Luoyang']],
       [100,'洛阳','发愿撰作《说文解字》','Beginning Shuowen Jiezi','永元十二年作《说文解字叙》，以“盖文字者，经艺之本，王政之始”明志，收字九千余。','Wrote the preface to Shuowen Jiezi in 100 CE, systematizing over 9,300 characters under 540 radicals.'],
       [121,'河南漯河','召陵病中遣子许冲献书朝廷','Presenting the completed dictionary','建光元年卧病召陵故里，命子许冲诣洛阳阙下呈献《说文解字》十五卷，终成汉字学不朽丰碑。','From his sickbed in Shaoling in 121 CE, he sent his son to present the 15-chapter dictionary to the court.']],
      [121,'文','540部首的汉字密码：《说文解字》如何连通甲骨与今天','540 radicals: the key linking oracle bones to today','在汉字从篆书剧变为隶书的关口，许慎凭一己之力为九千多个汉字画下“基因图谱”。一千八百年后，当安阳甲骨重见天日，学者们翻开的第一部工具书依然是《说文解字》。','At the transition from seal to clerical script, Xu Shen mapped the structural DNA of over 9,300 characters—still the first reference opened when oracle bones were unearthed 1,800 years later.',wiki('說文解字')],
      ['约58年','约147年']);

    path('天一藏书与乾嘉金石 · 江南书香与南北经学','Tianyi Pavilion & High Qing epigraphy (1561–1849)','范钦在宁波筑天一阁守护古籍四百余年，阮元在杭州诂经精舍、广州学海堂校刻《十三经注疏》并著录钟鼎金石，树起明清藏书与学术双碑。','Fan Qin’s Tianyi Pavilion in Ningbo and Ruan Yuan’s academies, classics and bronze catalogues.');
    life('fanqin','范钦','Fan Qin','ming',1506,1585,'尧卿 · 号东明 · 宁波天一阁主人','Ming minister & founder of Tianyi Pavilion',['范尧卿','范东明'],
      ['《明史》与全祖望《天一阁藏书记》',wurl('范钦')],wurl('天一阁'),print('范欽.jpg',125,10,210,460,800),
      '范钦字尧卿，号东明，明代浙江鄞县（今宁波）人，嘉靖十一年进士。历任随州知州、袁州知府、福建巡抚及兵部右侍郎，所至以清直闻，每到一地必广搜地方志、登科录与名家诗文刻本。嘉靖四十年（1561年）致仕归里后，在宁波月湖之西营建“天一阁”，取《易经》“天一生水，地六成之”以水克火之意，藏书七万余卷，并立“代不分书，书不出阁”铁律，使天一阁成为中国现存最古老的私家藏书楼，乾隆修《四库全书》七阁均仿其建筑规制。',
      'Ming vice-minister of war from Ningbo who founded Tianyi Pavilion in 1561 to preserve over 70,000 juan—China’s oldest surviving private library and the architectural blueprint for Emperor Qianlong’s seven Siku Quanshu halls.',
      '宁波天一阁为什么能历经四百余年兵火水患而巍然独存？','一靠范钦的防火建筑智慧（砖木隔火、阁前挖天一池、通风防蠹），二靠“代不分书，书不出阁”及各房分掌钥匙的家族共管制度，使藏书免于分家散佚。','Its survival owed to fireproof brick-and-pond architecture combined with an ironclad family rule forbidding the division or removal of books, with keys split among lineage branches.',
      [[1532,'北京','嘉靖十一年登进士历仕南北','Ming jinshi & official career','登进士后历官湖广、江西、陕西、福建，每任一地皆精心访购方志与珍本古籍。','Earned the jinshi degree in 1532 and collected rare local gazetteers across every province he governed.'],
       [1561,'浙江宁波','宁波月湖西筑成天一阁','Building Tianyi Pavilion','致仕归里营建天一阁，藏书七万余卷，立“代不分书、书不出阁”家规，四百余年书香不绝。','Built Tianyi Pavilion in Ningbo in 1561, establishing China’s oldest surviving private library.'],
       [1585,'浙江宁波','晚年定分钥藏书之法卒于宁波','Legacy of book preservation','万历十三年卒于宁波，年八十；百余年后黄宗羲、全祖望登阁阅书，乾隆亦仿其制建四库七阁。','Died in Ningbo in 1585; Emperor Qianlong later modeled the imperial Siku Quanshu pavilions on his design.']],
      [1561,'文','天一生水：宁波天一阁如何以制度守住四百年书香','Tianyi Pavilion: four centuries of guarding books','中国历代私家藏书楼大多三代而散，唯独范钦在宁波建起的天一阁跨越明清直至今天。他用“各房分执钥匙、非齐集不得启门”的制度设计，给中华古籍筑起了一座比城墙更坚固的港湾。','While most private libraries dispersed within three generations, Fan Qin’s shared-key governance preserved Ningbo’s Tianyi Pavilion for over four hundred years.',wurl('天一阁')]);
    life('ruanyuan','阮元','Ruan Yuan','qing',1764,1849,'伯元 · 号芸台 · 江苏仪征人','High Qing scholar-statesman, epigrapher & educator',['阮伯元','阮芸台'],
      ['《清史稿·阮元传》',wiki('清史稿/卷364')],wurl('阮元'),print('Ruan_Yuan_Portrait.jpg',185,130,430,800,768),
      '阮元字伯元，号芸台，清代江苏仪征人，乾隆五十四年进士。历任浙江巡抚、湖广与两广总督、云贵总督及体仁阁大学士，被誉为清代“三朝阁老、九省疆臣、一代文宗”。他一生以兴学、刻书与金石考据为己任：在杭州孤山创办诂经精舍、在广州越秀山建学海堂，主持校刻《十三经注疏》（今称阮刻本）、《皇清经解》，撰金石巨著《积古斋钟鼎彝器款识》与算学传记《畴人传》，开启晚清实学与现代金石研究风气。',
      'Eminent Qing governor-general and “Grand Master of Letters” from Yizheng who founded Hangzhou’s Gujing Academy and Guangzhou’s Xuehaitang, published the authoritative Thirteen Classics, and catalogued ancient bronze inscriptions.',
      '今天古籍界常说的“阮刻本《十三经注疏》”为何如此权威？','阮元任江西巡抚时集结一流校勘学家，以宋代十行本为底本逐字校勘并附《校勘记》，精刻《十三经注疏》，至今仍是海内外研读儒家经典最通行的标准底本。','Collated by top Qing philologists from Song editions with exhaustive textual notes, Ruan’s edition remains the standard critical text of the Confucian Thirteen Classics.',
      [[1801,'杭州城','抚浙于西湖孤山创办诂经精舍','Founding Gujing Academy','任浙江巡抚时在西湖孤山建诂经精舍，不课八股而专研经史、金石、天文算学，并著《积古斋钟鼎彝器款识》。','Founded Gujing Academy by West Lake in 1801, emphasizing philology, epigraphy and astronomy over exam essays.'],
       [1820,'广州','督粤创学海堂刊《皇清经解》','Xuehaitang in Guangzhou','任两广总督期间于广州越秀山创办学海堂，汇刻乾嘉学术总集《皇清经解》一千四百余卷。','Established Guangzhou’s famed Xuehaitang Academy in 1820 and compiled the monumental Qing Classical Commentaries.'],
       [1849,'江苏仪征','归老仪征扬州卒谥文达','Final years in Yangzhou','道光十八年以体仁阁大学士致仕归扬州仪征，二十九年卒，年八十六，门生遍天下。','Retired as Grand Secretary to Yangzhou–Yizheng, where he died in 1849 aged 85.']],
      [1820,'文','从西湖诂经精舍到广州学海堂：一代文宗的刻书与金石','Gujing Academy and Xuehaitang: scholarship in print','阮元把做官的足迹变成了一条绵延南北的学术与出版长廊：在杭州建书院、在南昌刻《十三经注疏》、在广州印《皇清经解》，又以《积古斋》拓录三代钟鼎，为中国学术从传统考据迈向近代金石铺平道路。','Turning every provincial post into a center of publishing and learning, Ruan Yuan left a north–south corridor of academies, critical editions and bronze epigraphy.',wiki('清史稿/卷364')]);

    path('甲骨惊世与安阳殷墟 · 三千年商史重见天日','Oracle bones & Yinxu: recovering Shang history (1899–1945)','王懿荣在北京中药龙骨上首识殷商文字，罗振玉探明安阳小屯殷墟并刊行拓本，董作宾主持科学发掘与甲骨断代，让三千年商王朝从传说成为信史。','Wang Yirong’s 1899 discovery, Luo Zhenyu’s identification of Anyang, and Dong Zuobin’s scientific excavation at Yinxu.');
    life('wangyirong','王懿荣','Wang Yirong','qing',1845,1900,'正孺 · 号廉生 · 山东福山人','Discoverer of Shang oracle-bone script',['王廉生','甲骨文之父'],
      ['《清史稿·王懿荣传》',wiki('清史稿/卷468')],wurl('王懿荣'),print('Wang_Yirong2.jpg',160,75,190,502,800),
      '王懿荣字正孺，号廉生，山东福山（今烟台福山）人，光绪六年进士，三任国子监祭酒，精研金石文字与目录版本之学。光绪二十五年（1899年）秋，他在北京因疟疾购中药“龙骨”，敏锐辨认出龟甲兽骨上的刀刻符号实为失传三千年的殷商文字，当即高价收购千余片，被公认为“甲骨文之父”。翌年八国联军攻陷北京，临危受命任京师团练大臣的王懿荣写下“主忧臣辱，主辱臣死”绝命词，投锡拉胡同宅院古井殉国。',
      'Qing Imperial Academy chancellor and epigrapher from Fushan, Shandong who in 1899 identified Shang dynasty script on medicinal “dragon bones” in Beijing, launching oracle-bone studies before dying as a martyr in 1900.',
      '王懿荣识出甲骨文后，这批珍贵甲骨流向了何处？','王懿荣殉国后，其长子为清偿债务将千余片甲骨转让给金石挚友刘鹗；刘鹗于1903年拓印中国第一部甲骨文著录《铁云藏龟》，使甲骨学迅速走向世界。','After Wang’s death in 1900, his family transferred over a thousand pieces to friend Liu E, who published the first oracle-bone catalogue in 1903.',
      [[1880,'山东烟台','出身福山金石世家登进士','Shandong roots & jinshi','出身山东福山书香世家，精研钟鼎碑版，光绪六年成进士入翰林。','Born into a scholarly Shandong family; became a jinshi and Hanlin scholar in 1880.'],
       [1899,'北京','北京首识“龙骨”上的殷商甲骨文','Discovering oracle bones in Beijing','光绪二十五年秋于中药龙骨中首识三代契刻文字，购藏千余片，开创世界瞩目的甲骨学。','Recognized Shang dynasty inscriptions on medicinal “dragon bones” in Beijing in autumn 1899.'],
       [1900,'北京','庚子国变投井殉国','Martyrdom in 1900','1900年8月八国联军破京师，以京师团练大臣拒降，书绝命词投宅中井殉节，年五十六。','When Eight-Nation forces entered Beijing in August 1900, he refused surrender and died in his courtyard well.']],
      [1899,'史','一剂中药里的三千年商朝：王懿荣首识甲骨文','Three thousand years in a packet of medicine','无数古董商与药铺把河南安阳出土的龟甲兽骨碾成药粉，唯独深通《说文》与金石的王懿荣在药包里一眼认出了商王卜辞。那一瞬的惊鸿一瞥，把中国有文字可考的信史一下向前推进了一千年。','Where apothecaries saw powdered medicine, epigrapher Wang Yirong saw the lost script of the Shang kings—extending China’s verified written history by a millennium.',wiki('清史稿/卷468')]);
    life('luozhenyu','罗振玉','Luo Zhenyu','roc',1866,1940,'叔蕴 · 号雪堂 · 江苏淮安人','Oracle-bone pioneer & archivist ("Xuetang")',['罗叔蕴','罗雪堂'],
      ['罗振玉《殷虚书契考释》',wurl('罗振玉')],wurl('甲骨四堂'),print('Luo_Zhenyu.jpg',40,95,430,512,800),
      '罗振玉字叔蕴，号雪堂，生于江苏淮安（祖籍浙江上虞），与王国维、董作宾、郭沫若并称“甲骨四堂”。1908年他多方访查，终于探明甲骨真正出土地为河南安阳小屯村（殷墟），旋即大规模搜购并刊行《殷虚书契》《殷虚书契考释》，考定甲骨文字五百余字。他还抢救清内阁大库八千麻袋明清档案、整理居延敦煌汉晋木简（与王国维合撰《流沙坠简》）并刊布敦煌遗书，对中国近代四大学术新发现均有拓荒之功。',
      'Pioneering philologist (“Xuetang” of the Four Oracle-Bone Masters) who traced oracle bones to Anyang’s Xiaotun village, deciphered over 500 graphs, and rescued Ming–Qing cabinet archives, Han slips and Dunhuang manuscripts.',
      '除了甲骨文，罗振玉在近代史料抢救上还做过哪些大事？','1909年他从造纸厂“八千麻袋”中抢救出清代内阁大库明清红本档案，又远赴巴黎抄录伯希和劫走的敦煌卷子刊行《鸣沙石室佚书》，使四大新史料得以公诸学界。','In 1909 he rescued 8,000 sacks of Ming–Qing palace archives from being pulped and copied Dunhuang manuscripts in Paris for Chinese scholars.',
      [[1908,'河南安阳','探明甲骨出土地河南安阳小屯','Tracing bones to Anyang','多方访求古董商，终查明甲骨出自河南安阳小屯村殷商王都遗址，并亲赴访古。','Traced the secret provenance of oracle bones to Xiaotun village in Anyang, capital of the late Shang.'],
       [1913,'上海','刊行《殷虚书契》与《流沙坠简》','Publishing Yinxu Shuqi','1913至1914年陆续刊印《殷虚书契》《考释》，并与王国维合著《流沙坠简》，奠定甲骨与简牍学基石。','Published Yinxu Shuqi and co-authored Flowing-Sands Bamboo Slips with Wang Guowei (1913–1914).'],
       [1928,'北京','抢救内阁大库档案与敦煌遗书','Archival rescue legacy','早年抢救八千麻袋清内阁大库档案并在京津整理金石善本，晚年因政治抉择失节，学术功过为史家分评。','His early archival rescues remain foundational, though historians sharply separate his scholarly work from his later political collaboration.',['民国时期 · 学术与晚节分评','Republican era; archival legacy']]],
      [1913,'史','探明殷墟小屯与《殷虚书契》：打开上古史的四把钥匙','Tracing Xiaotun and unlocking four great archives','甲骨文、敦煌遗书、汉晋木简、明清内阁大库档案——二十世纪中国史学四大新发现，几乎每一项背后都有罗振玉奔走抢救与刊布的身影。史家虽严评其晚节，却无法绕开他为近代金石文献打下的地基。','Across oracle bones, Dunhuang scrolls, Han slips and imperial archives, Luo Zhenyu’s tireless publication work laid the empirical bedrock of modern Chinese historiography.',wurl('罗振玉')]);
    life('dongzuobin','董作宾','Dong Zuobin','roc',1895,1963,'彦堂 · 河南南阳人 · 殷墟科学发掘主持者','Archaeologist who led Yinxu excavations & oracle-bone dating',['董彦堂'],
      ['董作宾《甲骨文断代研究例》与《殷历谱》',wurl('董作宾')],wurl('殷墟'),print('董作賓.jpg',45,70,470,566,800),
      '董作宾字彦堂，河南南阳人，“甲骨四堂”之一，现代甲骨学与殷墟考古奠基人。1928年受中央研究院历史语言研究所委派，赴河南安阳小屯主持殷墟第一次科学考古发掘，随后亲历九次殷墟发掘，出土著名YH127甲骨坑（一万七千余片）。1933年发表《甲骨文断代研究例》，首创以“贞人”为核心的十项标准“五期断代法”；抗战期间在四川宜宾李庄板栗坳油灯下著成巨著《殷历谱》，重建三千年前商代历法体系。',
      'Archaeologist (“Yantang” of the Four Masters) who directed the 1928 inaugural scientific excavation at Anyang’s Yinxu, devised the five-period oracle-bone dating method, and reconstructed the Shang calendar in wartime Lizhuang.',
      '董作宾提出的“甲骨五期断代法”为什么具有革命性意义？','此前十余万片甲骨混作一团无法分清早晚；董作宾通过发掘中发现的“贞人”（占卜官）名字，结合世系、称谓、字形把二百七十余年晚商甲骨划分为五期，使甲骨文真正变成可编年的历史文献。','By identifying the names of royal diviners across strata, Dong sorted 270 years of late-Shang inscriptions into five chronological periods, turning fragments into dated history.',
      [[1928,'河南安阳','主持安阳殷墟第一次科学考古发掘','First scientific Yinxu dig','1928年10月率队赴安阳小屯展开中国首次现代田野考古发掘，揭开殷墟科学发掘序幕。','Directed China’s inaugural modern archaeological excavation at Anyang’s Yinxu in October 1928.'],
       [1933,'北京','发表《甲骨文断代研究例》立五期说','Five-period dating method','提出世系、称谓、贞人、坑位等十项断代标准，创立甲骨五期断代法，震动国际汉学界。','Published his landmark ten-criterion dating methodology dividing Shang oracle bones into five periods.'],
       [1945,'四川李庄','抗战李庄油灯下成《殷历谱》','Shang calendar in Lizhuang','抗战随史语所迁居四川宜宾李庄，在清苦油灯下历时数载写成《殷历谱》，1945年石印面世。','Completed his monumental reconstruction of the Shang calendar by oil lamp in wartime Lizhuang, Sichuan.']],
      [1928,'史','1928安阳小屯第一铲：从盗掘古董到现代田野考古','The first spade at Xiaotun: birth of Chinese field archaeology','1928年秋，董作宾带着皮尺与发掘日志走进安阳小屯农田。那一铲不仅挖出了中国现代考古学的起点，更用“贞人”断代法让沉睡三千年的十万片龟甲重新按朝代排好了队。','Walking into Xiaotun’s fields with measuring tape and field logs in 1928, Dong turned treasure hunting into modern Chinese archaeology and gave 100,000 oracle bones a timeline.',wurl('董作宾')]);

    path('涵芬护籍与现代国乐 · 孤岛抢救与丝竹新声','Wartime book rescue & modern Chinese music (1902–1958)','张元济与郑振铎在上海孤岛抢救善本古籍、影印《四部丛刊》与《百衲本二十四史》；萧友梅创办国立音乐院、阿炳在无锡留下《二泉映月》绝响。','Zhang Yuanji and Zheng Zhenduo rescuing rare books in Shanghai alongside Xiao Youmei’s conservatory and Abing’s immortal erhu.');
    life('zhangyuanji','张元济','Zhang Yuanji','roc',1867,1959,'筱斋 · 号菊生 · 浙江海盐人','Publisher of Commercial Press, Hanfenlou & Sibu Congkan',['张菊生'],
      ['张元济《涵芬楼烬余书录》与《百衲本二十四史》',wurl('张元济')],wurl('商务印书馆'),print('Zhang_Yuanji.jpg',45,40,460,557,800),
      '张元济字筱斋，号菊生，浙江海盐人，光绪十八年进士，戊戌变法期间任总理衙门章京，变法失败后毅然南下上海，1902年主持商务印书馆编译所，后任董事长。他以“昌明教育、保存古籍”为志，创办涵芬楼与东方图书馆，不惜重金向海内外访购宋元孤本，主持影印《四部丛刊》与耗时二十余年配齐宋元旧本的《百衲本二十四史》，以现代影印技术让昔日深锁密室的中华典籍化身千百、永传后世。',
      'Qing jinshi turned visionary leader of Shanghai’s Commercial Press who founded Hanfenlou and the Oriental Library, using modern photolithography to preserve classics in Sibu Congkan and the Twenty-Four Histories.',
      '1932年“一·二八”淞沪抗战中东方图书馆被炸毁后，张元济如何保住善本？','日军轰炸焚毁东方图书馆四十六万册藏书，张元济痛呼“我辈数年心血付之一炬”；幸而他在战前已将涵芬楼最珍贵的五千余册宋元善本抢先移存租界银行保险库，并咬牙在废墟上坚持完成了《百衲本二十四史》印行。','Though Japanese bombing destroyed 460,000 volumes of the Oriental Library in 1932, Zhang had locked 5,000 priceless Song–Yuan editions in bank vaults and pressed on to finish the Twenty-Four Histories.',
      [[1898,'北京','戊戌维新受贬南下投身出版','From reform to publishing','光绪十八年进士，戊戌变法期间建言维新并办通艺学堂，变法失败后决意以出版开启民智。','After the 1898 Hundred Days’ Reform failed, this Qing jinshi moved south to enlighten China through publishing.'],
       [1922,'上海','上海涵芬楼影印《四部丛刊》','Sibu Congkan in Shanghai','主持商务印书馆创办涵芬楼与东方图书馆，1919—1922年影印初编《四部丛刊》，又耗二十载成《百衲本二十四史》。','Built Hanfenlou and published the monumental Sibu Congkan (1919–1922) and the patchwork Twenty-Four Histories.'],
       [1959,'上海','晚年任商务印书馆董事长卒于上海','Passing in Shanghai','建国后任全国政协委员、上海文史馆馆长，1959年病逝上海，年九十三，被尊为“中国现代出版第一人”。','Died in Shanghai in 1959 aged 91, honored as the foremost pioneer of modern Chinese publishing.']],
      [1922,'文','化身千百：张元济如何用影印术续接中华古籍文脉','Multiplying rare books for the ages','古代藏书楼以“密藏”护书，却难防兵火一炬；张元济开创了以现代照相影印“化身千百”的护籍之道。纵使1932年战火烧毁了东方图书馆，他影印流布天下的《四部丛刊》与《百衲本二十四史》却再也烧不尽了。','Where ancient libraries guarded single copies behind locked doors, Zhang Yuanji used modern printing to multiply rare Song–Yuan editions so no fire could ever erase them.',wurl('张元济')]);
    life('zhengzhenduo','郑振铎','Zheng Zhenduo','roc',1898,1958,'西谛 · 浙江温州生 · 文献抢救功臣','Literary historian & wartime rare-book rescuer',['西谛'],
      ['郑振铎《劫中得书记》与《中国俗文学史》',wurl('郑振铎')],wurl('文献保存同志会'),print('Zheng_Zhenduo.jpg',75,55,390,537,800),
      '郑振铎字西谛，祖籍福建长乐，生于浙江温州，现代著名文学史家、文物考古学家与藏书家。早年参与创办文学研究会、主编《小说月报》，撰《中国俗文学史》《插图本中国文学史》发掘戏曲小说宝库。1940至1941年上海“孤岛”时期，面对日伪与外商大肆掠购江南散落古籍，郑振铎联合张元济、张寿镛等秘密组建“文献保存同志会”，在敌伪眼皮下冒死抢购善本古籍四千余部（含《脉望馆抄校本古今杂剧》等国宝）。新中国成立后任首任国家文物局局长。',
      'Literary historian and first Director of China’s State Administration of Cultural Heritage who risked his life in occupied Shanghai (1940–41) to rescue over 4,000 rare books from looting and authored History of Chinese Vernacular Literature.',
      '郑振铎抢救出的《脉望馆抄校本古今杂剧》有多珍贵？','这部明代赵琦美抄校的二百四十余种元明杂剧孤本在苏州发现时险些流落海外，郑振铎焦急筹款截留，使中国现存元杂剧剧目一下扩增近半，堪称戏曲文献史上的奇迹。','Rescuing the Ming Maiwangguan manuscript of 242 Yuan–Ming plays nearly doubled the known corpus of surviving Yuan drama.',
      [[1921,'上海','创办文学研究会主编《小说月报》','Literary pioneer in Shanghai','1921年与茅盾、叶圣陶等发起文学研究会，1923年主编《小说月报》，后撰《中国俗文学史》。','Co-founded the Literary Research Association in 1921 and authored the groundbreaking History of Chinese Vernacular Literature.'],
       [1940,'上海','上海孤岛组建“文献保存同志会”抢救善本','Wartime rare-book rescue','1940—1941年在日伪包围的上海孤岛秘密筹款抢购江南善本四千余部，著《劫中得书记》详述惊险历程。','Secretly led the Society for Preserving Rare Texts in occupied Shanghai, rescuing over 4,000 precious titles.'],
       [1958,'北京','任首任国家文物局局长护脉殉职','First Cultural Heritage Director','1949年后出任国家文物局局长兼文化部副部长，推动全国文物保护，1958年率文化代表团出访因空难殉职。','Directed national heritage preservation in Beijing until his death in a 1958 plane crash on a diplomatic mission.']],
      [1940,'史','《劫中得书记》：上海孤岛上的一场无声文献保卫战','Diary of books rescued in calamity','1940年的上海滩，枪声与书页翻动声交织。郑振铎化名奔走于旧书肆与典当行之间，与日伪收购者竞拍江南百年藏书家的家底。那些抢回来的孤本杂剧与宋元善本，最终完整归入国家图书馆。','Moving under aliases through occupied Shanghai bookshops in 1940, Zheng Zhenduo outbid looters to save centuries-old family libraries for the nation.',wurl('郑振铎')]);
    life('xiaoyoumei','萧友梅','Xiao Youmei','roc',1884,1940,'思鹤 · 广东香山人 · 中国现代音乐教育之父','Founder of China’s first modern music conservatory',['萧思鹤'],
      ['萧友梅《古今中西音阶概说》与国立音乐院史料',wurl('萧友梅')],wurl('上海音乐学院'),print('Xiao_Youmei.jpg',105,50,320,568,800),
      '萧友梅字思鹤，广东香山（今中山）人，中国现代专业音乐教育奠基人、乐律学家与作曲家。早年留学日本东京帝国大学，后赴德国莱比锡音乐学院与莱比锡大学深造，1916年以《十七世纪以前中国管弦乐队的历史研究》获博士学位，成为中国第一位音乐博士。1920年归国主持北大音乐传习所，1927年与蔡元培在上海创办中国第一所独立高等音乐学府——国立音乐院（今上海音乐学院），系统编写和声、乐理教材，培养出冼星海、贺绿汀等一代大师。',
      'China’s first PhD in music (Leipzig, 1916) who returned to lead Peking University’s Music Institute and co-founded China’s first independent conservatory in Shanghai with Cai Yuanpei in 1927.',
      '萧友梅为什么被称为“中国现代专业音乐教育之父”？','在他之前中国没有系统的现代高等音乐教育；萧友梅从招生、琴房、乐队到和声作曲教材白手起家，在经费匮乏与战火动荡中苦撑上海国立音专十三年，奠定了中国现代音乐学院体系。','Building faculty, orchestras and harmony textbooks from scratch amid chronic funding shortages and war, he sustained the Shanghai Conservatory for thirteen years.',
      [[1901,'广东中山','香山启蒙赴日德攻读音乐博士','From Zhongshan to Leipzig','早年在广东、澳门接触中西音乐，后留学日本与德国莱比锡，以中国古代乐队史论文获博士学位。','Trained in Tokyo and Leipzig, earning China’s first musicology doctorate in 1916 on ancient Chinese orchestras.',['清末民初 · 粤澳启蒙与留学','1901–1919; Zhongshan & study abroad']],
       [1920,'北京','主持北大音乐传习所建首个管弦乐队','PKU Music Institute','1920年应蔡元培之邀执教北京，创办北大音乐传习所并组建中国第一个现代交响乐队。','Invited by Cai Yuanpei to Beijing in 1920, where he established China’s first modern symphony orchestra.'],
       [1927,'上海','在上海创办国立音乐院','Founding Shanghai Conservatory','1927年11月与蔡元培在上海创办国立音乐院（后改国立音专），苦心经营十三载，1940年病逝上海。','Co-founded the National Conservatory of Music in Shanghai in 1927, leading it until his death in 1940.']],
      [1927,'文','从莱比锡博士到上海国立音专：为中华乐脉建起现代学院','From Leipzig to Shanghai: building China’s modern conservatory','清末民初，萧友梅在德国用一篇中国古乐队史论文赢得西方学界敬重；归国后，他在上海弄堂洋房里一架架添置钢琴、编写《普通乐学》，让中国音乐在古律与世界和声之间架起了第一座现代桥梁。','Having defended ancient Chinese orchestras in Leipzig, Xiao Youmei built Shanghai’s conservatory room by room, bridging classical Chinese tuning with modern harmony.',wurl('萧友梅')]);
    life('abing','阿炳','Abing (Hua Yanjun)','prc',1893,1950,'原名华彦钧 · 江苏无锡人 · 民间音乐大师','Blind erhu & pipa master of Erquan Yingyue',['华彦钧','瞎子阿炳'],
      ['杨荫浏《阿炳曲集》序与1950年无锡录音档案',wurl('阿炳')],wurl('二泉映月'),print('Abing.jpg',40,60,540,618,800),
      '阿炳原名华彦钧，江苏无锡人，中国近现代最负盛名的民间音乐家。少年随父在无锡崇安寺雷尊殿习道教吹打、鼓乐与琵琶、二胡，二十岁已名震锡城；中年家道中落并因眼疾双目失明，流落无锡街头拉琴卖艺二十余载，饱尝世态炎凉却风骨不屈。1950年9月，中央音乐学院教授杨荫浏、曹安和专程赴无锡，以钢丝录音机为重病的阿炳抢救录存《二泉映月》《听松》《寒春风曲》《大浪淘沙》《昭君出塞》《龙船》六首绝响；三个月后阿炳病逝，琴声从此传遍世界。',
      'Legendary blind street musician from Wuxi trained in Daoist temple ensembles whose six erhu and pipa masterpieces—above all Moon Reflected on Second Spring—were rescued on wire tape just three months before his death in 1950.',
      '《二泉映月》这个传世曲名是怎么定下来的？','阿炳拉了一辈子这首曲子原本没有固定曲名，只称“自来腔”；1950年录音完毕，杨荫浏请他起名，阿炳说常在无锡惠山“天下第二泉”边拉奏，二人遂共同定名为《二泉映月》。','Abing had never fixed a title for his signature melody; after the 1950 recording, he and musicologist Yang Yinliu named it after Wuxi’s famed Second Spring on Mount Hui.',
      [[1908,'江苏无锡','崇安寺雷尊殿尽得道乐丝竹真传','Temple music training in Wuxi','少年在无锡崇安寺雷尊殿随父华清和习琵琶、二胡、三弦与道教法事音乐，技艺冠绝江南。','Mastered erhu, pipa and Daoist ensemble music at Wuxi’s Leizun Hall under his father.'],
       [1928,'江苏无锡','双目失明后街头卖艺二十余载','Street musician in Wuxi','双目失明后沦为街头艺人，仍拒绝为日伪献艺，以二胡与琵琶倾吐乱世苍凉与坚韧。','After losing his sight, he played on Wuxi’s streets for over two decades, refusing to perform for Japanese occupiers.',['民国时期 · 无锡街头卖艺','1928–1949; Wuxi']],
       [1950,'江苏无锡','1950年抢救录存《二泉映月》等六曲绝响','1950 rescue recordings','1950年9月杨荫浏携钢丝录音机抢救录下《二泉映月》等六首器乐杰作，同年12月病逝无锡。','In September 1950 Yang Yinliu recorded six immortal pieces on wire tape; Abing passed away three months later.']],
      [1950,'文','1950年9月的钢丝录音带：惠山二泉边留住的千年丝竹绝响','September 1950 wire tape: saving Erquan Yingyue','假如杨荫浏晚来三个月，阿炳胸中三百多首古曲便将随他永远消逝。那盘在无锡旧屋里录下的《二泉映月》，弓弦低回处既有江南水乡的清冷月色，更有亿万普通中国人在苦难中挺直的脊梁。','Had the recording team arrived three months later, Abing’s art would have vanished forever; instead, that fragile wire tape preserved China’s most haunting erhu voice.',wurl('二泉映月')]);
  }

  // XXIX. 先秦春秋战国 · 霸业、变法与山水工程 (12 figures -> 512 figures; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,xianqin:true,
    title:['先秦春秋战国 · 霸业、变法与山水工程','Spring & Autumn to Warring States: hegemons & Dujiangyan']});
  Object.assign(places,{
    城濮:['Chengpu, Shandong',115.51,35.56],新郑:['Xinzheng, Henan',113.74,34.40],
    会稽:['Kuaiji (Shaoxing), Zhejiang',120.58,30.00],姑苏:['Gusu (Suzhou), Jiangsu',120.62,31.30],
    五湖:['Lake Tai (Five Lakes)',120.22,31.50],陶地:['Tao (Dingtao), Shandong',115.57,35.07],九原:['Jiuyuan (Baotou), Inner Mongolia',109.84,40.66],
    都江堰:['Dujiangyan, Sichuan',103.61,31.00],易水:['Yi River, Yixian, Hebei',115.50,39.35]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('春秋霸业 · 尊王攘夷与礼法史笔','Spring & Autumn hegemons, law & history (685–451 BCE)','齐桓公九合诸侯、晋文公退避三舍破楚城濮、楚庄王问鼎中原、郑子产铸刑书不毁乡校、左丘明传《左传》，构成春秋政治与史学脊梁。','Duke Huan of Qi, Duke Wen of Jin, King Zhuang of Chu, statesman Zichan and historian Zuo Qiuming.');
    life('qihuangong','齐桓公','Duke Huan of Qi','chunqiu',-716,-643,'姜小白 · 春秋五霸之首','First hegemon of the Spring & Autumn era',['姜小白'],
      ['《史记·齐太公世家》',wiki('史記/卷032')],wiki('春秋左氏傳/僖公'),print('NJlib-0026095-0001_東周列國志二十七卷一百八回圖二卷_(齊桓公).jpg',190,210,155,565,800),
      '齐桓公，姜姓吕氏，名小白，春秋时期齐国国君（前685—前643年在位），春秋五霸之首。即位之初听从鲍叔牙举荐，不计射钩之仇拜管仲为相，推行相地衰征、官山海与军政合一改革，使齐国迅速富强。他高举“尊王攘夷”旗帜，北救燕、存邢卫、南盟楚于召陵，前651年葵丘之盟受周天子赐胙，成就“九合诸侯，一匡天下”之业。晚年管仲去世后宠信易牙、竖刁，卒时诸子争位。',
      'Ruler of Qi (r. 685–643 BCE) and first hegemon of the Spring and Autumn period who forgave Guan Zhong, strengthened Qi’s economy, and united the feudal states at the 651 BCE Kuiqiu Covenant.',
      '齐桓公的“尊王攘夷”具体做了哪些事？','他一方面在葵丘等会盟中尊奉衰微的周王室，另一方面北击山戎救燕国、助邢卫复国以御狄人，使中原诸侯免于分散瓦解，孔子盛赞其“微管仲，吾其被发左衽矣”。','He upheld the nominal Zhou king while rallying northern states against steppe incursions, preserving Central Plains civilization.',
      [[-685,'临淄','即位拜管仲为相改革齐政','Appointing Guan Zhong','不计一箭之仇任用管仲，整顿内政发展渔盐，齐国迅速崛起。','Forgave Guan Zhong and launched sweeping fiscal and military reforms in Linzi.'],
       [-656,'召陵','率八国联军盟楚于召陵','Alliance at Shaoling','率诸侯之师南下压境，与楚大夫屈完订盟而还。','Led an eight-state coalition to negotiate an accord with Chu at Shaoling.'],
       [-651,'葵丘','葵丘会盟成春秋首霸','Kuiqiu Covenant','周襄王遣宰孔赐胙，诸侯订立葵丘五命，霸业登顶。','Presided over the Kuiqiu Covenant with Zhou royal recognition.']],
      [-651,'政','葵丘会盟：齐桓公与“九合诸侯，一匡天下”','The Kuiqiu Covenant: first hegemon of Spring & Autumn','葵丘之盟不仅是一次武力威慑，更制定了“毋障谷、毋遏籴、毋曲防”等诸侯公约。齐桓公把原本各自为战的列国秩序，第一次拧成了一张以礼法与盟约维系的政治网络。','Beyond military prestige, the Kuiqiu Covenant established inter-state rules on grain trade and river dikes across the feudal world.',wiki('史記/卷032')],
      ['前716年','前643年']);
    life('jinwengong','晋文公','Duke Wen of Jin','chunqiu',-697,-628,'姬重耳 · 城濮定霸','Exiled prince turned hegemon of Jin',['重耳','姬重耳'],
      ['《史记·晋世家》',wiki('史記/卷039')],wiki('春秋左氏傳/僖公'),print('NJlib-0026095-0001_東周列國志二十七卷一百八回圖二卷_(晉文公).jpg',215,185,145,568,800),
      '晋文公，姬姓，名重耳，春秋时期晋国国君（前636—前628年在位）。因骊姬之乱被迫流亡狄、卫、齐、曹、宋、郑、楚、秦诸国长达十九年，饱经忧患，身边凝聚狐偃、赵衰、先轸、介子推等贤臣。前636年借秦穆公之力返国即位，作三军、通商惠农，并平定周王室叔带之乱。前632年城濮之战兑现“退避三舍”之诺诱破楚军，继而践土会盟，奠定晋国百余年中原霸主地位。',
      'After nineteen years of exile across eight states, Prince Chong’er returned to rule Jin in 636 BCE, honoring his vow to retreat ninety li before defeating Chu at the 632 BCE Battle of Chengpu.',
      '“退避三舍”究竟退了多远？','古代行军三十里为一舍，“三舍”即九十里。重耳流亡楚国时曾许诺若日后晋楚交兵当退避三舍以报楚成王礼遇；城濮战前践诺后撤，既占得道义先机，又成功诱使楚将子玉轻进失阵。','One she equaled thirty li, so three she was ninety li—a retreat that both honored his debt to Chu and lured the enemy commander into a tactical trap.',
      [[-636,'新田','流亡十九年返晋即位','Return from 19-year exile','六十二岁返国即位，任狐偃、赵衰、先轸整顿军政，作三军。','Returned at age 62 after nineteen years in exile to reform Jin’s army and court.',['前636年 · 返晋即位（标晋地）','636 BCE; Jin']],
       [-632,'城濮','退避三舍大破楚军于城濮','Battle of Chengpu','先退九十里避其锋芒，旋即由先轸率晋军两翼夹击大破楚师。','Retreated ninety li as vowed before routing the Chu army at Chengpu.'],
       [-628,'新田','定霸中原卒于晋国','Passing in Jin','践土会盟后晋国雄踞中原百余年，前628年卒，谥文公。','Died in 628 BCE having secured Jin’s century-long dominance.',['前628年 · 卒于晋（标晋地）','628 BCE; Jin']]],
      [-632,'史','退避三舍的谋略与信义：城濮之战','Strategy and honor at the Battle of Chengpu','十九年流亡磨去了王公的骄气，也让重耳熟知天下山川与人心。城濮之战的“退避三舍”，把外交信义、士气激励与诱敌深入熔于一炉，成为先秦兵史最经典的以退为进。','Nineteen years of exile taught Chong’er both terrain and human nature; his ninety-li retreat at Chengpu united moral credibility with decisive strategy.',wiki('春秋左氏傳/僖公')],
      ['前697年','前628年']);
    life('chuzhuangwang','楚庄王','King Zhuang of Chu','chunqiu',-626,-591,'熊侣 · 一鸣惊人 · 问鼎中原','King of Chu & victor at the Battle of Bi',['熊侣'],
      ['《史记·楚世家》',wiki('史記/卷040')],wiki('春秋左氏傳/宣公'),print('NJlib-0026095-0001_東周列國志二十七卷一百八回圖二卷_(楚莊王).jpg',200,145,145,576,800),
      '楚庄王，芈姓熊氏，名侣，春秋时期楚国国君（前613—前591年在位）。即位初三年不颁政令以隐忍观察权贵动向，面对伍举、苏从进谏遂一举亲政，史称“三年不鸣，一鸣惊人”。他任用贤相孙叔敖修芍陂水利、平若敖氏之乱，前606年观兵周疆“问鼎中原”，前597年于邲之战大破晋军，迫使中原诸侯归附，将南方楚国推向春秋霸业巅峰。',
      'King of Chu (r. 613–591 BCE) who feigned indifference for three years before purging corrupt factions, hiring Sunshu Ao, inquiring of the Zhou royal tripods, and routing Jin at the 597 BCE Battle of Bi.',
      '“问鼎中原”里的“九鼎”象征什么？','相传夏禹铸九鼎象征九州王权，夏商周三代奉为传国重器。楚庄王陈兵周郊询问九鼎大小轻重，周使王孙满以“在德不在鼎”作答，既显楚国强盛，也折射春秋礼崩乐坏之际的王权博弈。','The legendary Nine Tripods symbolized legitimate royal authority; King Zhuang’s question signaled Chu’s arrival as a peer of the Central Plains powers.',
      [[-613,'郢','即位三年隐忍旋即一鸣惊人','Accession in Ying','初立三年不鸣不飞以察朝局，旋即任孙叔敖整饬内政、兴修芍陂。','Observed his court quietly for three years before launching reforms in Ying.'],
       [-606,'洛阳','观兵周郊问九鼎轻重','Inquiring of the Nine Tripods','伐陆浑之戎至洛水观兵，与周定王使者王孙满对答问鼎。','Paraded his army near Luoyang and famously asked the weight of the royal tripods.'],
       [-597,'新郑','邲之战大破晋军定霸中原','Battle of Bi','围郑迫降后于邲地（今河南荥阳一带）大败救郑晋军，楚霸业登顶。','Defeated the Jin relief army near Zheng at Bi, establishing Chu hegemony.']],
      [-597,'史','从“一鸣惊人”到邲之战：南方大国的北上','From quiet patience to victory at Bi','楚庄王在邲之战大胜后，没有用晋军尸骨筑“京观”炫耀武功，反而借《诗经》阐发“止戈为武”的和平理念。从江汉沼泽走向中原会盟，楚国由此真正融入华夏礼乐共同体。','After triumphing at Bi, King Zhuang refused to build a victory mound of enemy dead, famously declaring that true martial virtue exists to stop war.',wiki('史記/卷040')],
      ['约前626年','前591年']);
    life('zhengzichan','郑子产','Zheng Zichan','chunqiu',-580,-522,'公孙侨 · 铸刑书 · 不毁乡校','Reformer-statesman of Zheng',['公孙侨','子产'],
      ['《左传》与《史记·循吏列传》',wiki('史記/卷119')],wiki('春秋左氏傳/襄公'),print('Zi_Chan.jpg',120,225,290,525,800),
      '子产，姬姓公孙氏，名侨，字子产，春秋时期郑国执政大夫（前543—前522年当国）。郑国地处晋楚争霸夹缝，子产内行田制改革、封洫整赋，前536年首创将成文法铸于青铜鼎上公诸于世（“铸刑书”），打破贵族垄断司法的传统；面对国人在乡校议论朝政，他以“防民之口，甚于防川”之理坚持“不毁乡校”，善用辞令周旋晋楚之间，为孔子深加赞誉。',
      'Statesman of Zheng (in office 543–522 BCE) who cast China’s earliest published bronze legal code in 536 BCE and famously refused to close local schools where citizens criticized his policies.',
      '子产为什么坚决“不毁乡校”？','有人劝他关闭乡人议论执政得失的乡校，子产却说乡校正是执政者的镜子——“其所善者，吾则行之；其所恶者，吾则改之，是吾师也”，留下中国古代最可贵的纳谏名言。','When urged to shut down schools where citizens criticized officials, Zichan replied that public praise and blame were his teachers.',
      [[-543,'新郑','执政郑国改革田赋整顿朝纲','Taking office in Zheng','临危受命执掌郑政，推行封洫田制与丘赋，使小国郑国井然有序。','Reformed land tenure and taxation in Xinzheng, stabilizing a vulnerable state.'],
       [-536,'新郑','铸刑书于鼎开创成文法公布先河','Casting the bronze law code','将刑书铸于青铜鼎公之于众，回应晋国叔向质疑，坚持“吾以救世也”。','Cast Zheng’s legal statutes onto bronze tripods in 536 BCE—China’s first published law code.'],
       [-522,'新郑','卒于郑国，孔子闻讯流涕','Passing in Zheng','执政二十余年卒于郑，孔子闻之出涕曰：“古之遗爱也。”','Died in 522 BCE; Confucius wept and called him a legacy of ancient benevolence.']],
      [-536,'政','铸刑书与不毁乡校：春秋第一贤相的治理智慧','Bronze law codes and open schools in Zheng','在强邻环伺的小国执政二十余年，子产既敢于把法律刻在青铜鼎上让百姓有章可循，又敢于敞开乡校听取批评。这两项创举，在两千五百年前就勾勒出法治与公议的东方源头。','Publishing laws on bronze while keeping local schools open to civic critique, Zichan pioneered transparency and public accountability 2,500 years ago.',wiki('春秋左氏傳/襄公')],
      ['约前580年','前522年']);
    life('zuoqiuming','左丘明','Zuo Qiuming','chunqiu',-556,-451,'鲁太史 · 传《左传》《国语》','Lu historian traditionally credited with Zuo Zhuan',['左史倚相/左丘'],
      ['《史记·十二诸侯年表》',wiki('史記/卷014')],wiki('春秋左氏傳'),print('至聖先賢半身像_冊-087-左丘明.jpg',130,275,320,576,800),
      '左丘明，春秋末期鲁国史官，与孔子同时或稍晚，《论语》载孔子称“巧言、令色、足恭，左丘明耻之，丘亦耻之”。司马迁《史记》记“左丘失明，厥有《国语》”，传统将其尊为《春秋左氏传》（《左传》）与《国语》的作者或奠基者。《左传》以精炼生动的叙事补写《春秋》二百五十五年列国战事、外交辞令与人物悲欢，成为中国编年体史学与先秦散文的无上丰碑。',
      'Late Spring and Autumn historian of Lu praised by Confucius and traditionally credited with the Zuo Zhuan and Discourses of the States—foundational masterpieces of Chinese narrative historiography.',
      '《左传》和孔子编的《春秋》是什么关系？','《春秋》按年记事极为简略，常以寥寥数字寓褒贬；《左传》则铺展来龙去脉，将曹刿论战、退避三舍、烛之武退秦师等千古名篇栩栩如生地保存下来。','While the Spring and Autumn Annals gave terse one-line entries, Zuo Zhuan unfolded the full diplomacy, battles and speeches behind them.',
      [[-530,'鲁都','仕鲁为史官博览周室及列国史乘','Lu court historian','生于鲁国，得以遍阅鲁史与列国赴告档案，深受春秋礼乐熏陶。','Served as an archivist in Lu with access to Zhou and feudal court annals.',['春秋晚期 · 鲁国任史官','Late Spring & Autumn; Lu']],
       [-480,'鲁都','据《春秋》大义传述《左传》','Compiling the Zuo tradition','孔子卒前后整理列国史事，详叙礼法兴衰与战争谋略。','Preserved 255 years of interstate diplomacy and warfare in the Zuo tradition.',['春秋末期 · 鲁地著史合读','c. 480 BCE; Lu']],
       [-451,'鲁都','晚年失明犹著《国语》终老','Blindness & Discourses of the States','司马迁称“左丘失明，厥有《国语》”，开创中国史家发愤著书传统。','Remembered by Sima Qian for composing Discourses of the States despite losing his sight.',['约前451年 · 卒年合读','c. 451 BCE; Lu']]],
      [-480,'史','“左丘失明，厥有《国语》”：春秋史笔的诞生','Birth of narrative history in the Zuo Zhuan','没有《左传》，春秋两百余年便只剩干枯的编年提纲。左丘明一脉史家把战场阵法、外交机锋与人物风神写得历历在目，直接启迪了数百年后司马迁的《史记》。','Without the Zuo tradition, two and a half centuries of Spring and Autumn history would be bare outlines; its vivid portraiture directly inspired Sima Qian.',wiki('史記/卷014')],
      ['约前556年','约前451年']);

    path('吴越争霸与陶朱商圣 · 兴亡与退隐','Wu vs. Yue: triumph, hubris & Fan Li (494–473 BCE)','吴王夫差破越争霸终因拒谏亡国，越王勾践卧薪尝胆复国称霸，范蠡功成身退泛舟五湖成为后世商圣陶朱公。','King Fuchai’s hubris, King Goujian’s twenty-year endurance, and Fan Li’s wise retirement.');
    life('fuchai','吴王夫差','King Fuchai of Wu','chunqiu',-528,-473,'姬夫差 · 姑苏争霸','King of Wu who defeated Yue before falling at Gusu',['夫差'],
      ['《史记·吴太伯世家》',wiki('史記/卷031')],wiki('春秋左氏傳/哀公'),print('NJlib-0026095-0001_東周列國志二十七卷一百八回圖二卷_(夫差).jpg',240,165,145,573,800),
      '夫差，姬姓，春秋末期吴国末代君主（前495—前473年在位），阖闾之子。父死后立志报仇，前494年夫椒之战大破越军，迫使勾践栖于会稽请降。然而夫差听信伯嚭谗言赦免勾践，不顾伍子胥屡次死谏，大兴土木修筑姑苏台与邗沟，北上伐齐并于前482年黄池会盟争当盟主，致使吴国兵疲民困。前473年越军破姑苏，夫差悔恨无颜见伍子胥，掩面自刎。',
      'Last king of Wu (r. 495–473 BCE) who avenged his father by crushing Yue in 494 BCE, dug the Han Canal to vie for northern hegemony, rejected Wu Zixu’s warnings, and died when Yue captured Gusu.',
      '夫差开凿的“邗沟”在中国地理史上有什么意义？','前486年夫差为北上争霸运粮，在今扬州至淮安间开凿邗沟，首次人工沟通长江与淮河两大水系，成为后来京杭大运河最古老的一段河道。','Dug in 486 BCE to supply Wu’s northern campaigns, the Han Canal first linked the Yangtze and Huai rivers—becoming the oldest section of the Grand Canal.',
      [[-494,'会稽','夫椒大破越军困勾践于会稽','Victory over Yue','即位次年破越军于夫椒，却未纳伍子胥彻底灭越之议。','Routed Yue at Fujiao and besieged Goujian at Kuaiji, but spared his rival.'],
       [-482,'姑苏','筑邗沟北上黄池争霸','Northern ambition','北上黄池与晋争霸之际，越军已乘虚突袭吴都姑苏。','While vying with Jin in the north, Yue raided his undefended capital.',['前482年 · 北争黄池（标吴都）','482 BCE; Wu']],
       [-473,'姑苏','姑苏城破掩面自刎','Fall of Wu','越军围困姑苏三年城破，夫差叹无面目见伍子胥于地下，自刎而亡。','Surrounded for three years, Fuchai took his life in 473 BCE regretting his dismissal of Wu Zixu.']],
      [-473,'史','从夫椒大捷到姑苏城破：傲慢如何吞噬霸业','From triumph at Fujiao to ruin at Gusu','夫差曾手握春秋末期最精锐的吴国舟师，并开凿出沟通江淮的邗沟；但赦越、杀忠臣、连年北征三步错棋，让他在二十一年间从巅峰跌入覆灭，与勾践构成最惊心的兴亡对照。','Commanding China’s finest fleet and digging the proto-Grand Canal, Fuchai squandered every advantage through hubris and the execution of Wu Zixu.',wiki('史記/卷031')],
      ['约前528年','前473年']);
    life('goujian','越王勾践','King Goujian of Yue','chunqiu',-520,-464,'姒勾践 · 卧薪尝胆','King of Yue famous for enduring defeat to conquer Wu',['勾践','越王'],
      ['《史记·越王勾践世家》',wiki('史記/卷041')],wiki('國語/越語上'),print('NJlib-0026095-0001_東周列國志二十七卷一百八回圖二卷_(勾踐).jpg',180,140,145,585,800),
      '勾践，姒姓，春秋末期越国君主（前496—前464年在位）。前494年兵败夫椒被困会稽，采范蠡、文种计卑辞请和，亲入吴国为夫差执役三年。归越后悬苦胆于坐卧之处，“十年生聚，十年教训”，身亲耕作、奖农励战。前473年终破姑苏灭吴，北上徐州会盟诸侯称霸东南。然功成之后猜忌功臣，赐死文种、逼走范蠡，显出“可共患难、难共安乐”的帝王心术。',
      'King of Yue (r. 496–464 BCE) who endured captivity in Wu after defeat at Kuaiji, rebuilt Yue over twenty years of famous austerity, conquered Wu in 473 BCE, and became the last Spring and Autumn hegemon.',
      '“卧薪尝胆”里的“尝胆”与“卧薪”都出自《史记》吗？','《史记·越王勾践世家》确记勾践“置胆于坐，坐卧即仰胆，饮食亦尝胆也”；而“卧薪”一语则始见于宋代苏轼《拟孙权答曹操书》等后世诗文，合流为经典成语。','The Shiji explicitly records Goujian tasting bitter gall before every meal; “sleeping on brushwood” entered the idiom later in Song literature.',
      [[-494,'会稽','兵败会稽忍辱入吴','Defeat at Kuaiji','夫椒战败仅余甲楯五千栖于会稽，遣文种行成并亲入吴为臣。','Besieged with 5,000 men at Kuaiji, he submitted to Wu to save Yue.'],
       [-485,'会稽','归国尝胆十年生聚十年教训','Twenty years of rebuilding','归越后亲耕励农、减赋育民、苦练水师，积蓄灭吴实力。','Rebuilt Yue’s population, treasury and army through two decades of austerity.',['前490—前475年间 · 会稽励精图治','c. 485 BCE; Kuaiji']],
       [-473,'姑苏','攻破姑苏灭吴称霸','Conquering Wu','乘吴北征疲惫围破姑苏，灭吴国并北上徐州会盟诸侯。','Captured Gusu in 473 BCE, annexing Wu and claiming hegemony.']],
      [-473,'史','二十年尝胆：忍辱复国与功成忌贤','Twenty years of gall: endurance and suspicion','“苦心人，天不负，卧薪尝胆，三千越甲可吞吴。”勾践以常人难及的克制完成绝境翻盘，却在称霸后容不下与自己共患难的文种与范蠡，让吴越故事留下双重的历史警醒。','Goujian’s twenty-year patience turned catastrophe into triumph, yet his post-victory purge of loyal advisers left an equally enduring warning.',wiki('史記/卷041')],
      ['约前520年','前464年']);
    life('fanli','范蠡','Fan Li','chunqiu',-536,-448,'少伯 · 陶朱公 · 商圣','Strategist of Yue who retired to become patron of commerce',['陶朱公','鸱夷子皮'],
      ['《史记·货殖列传》',wiki('史記/卷129')],wiki('史記/卷041'),print('Fanli.jpg',140,230,340,627,800),
      '范蠡字少伯，楚国宛地（今河南南阳）人，春秋末期著名政治家、军事家与商业思想家。早年入越辅佐勾践，会稽战败后陪勾践入吴忍辱三年，归国后运筹灭吴方略，终助越国破吴称霸。功成之日他深察勾践“长颈鸟喙，可与共患难，不可与共乐”，毅然辞去上将军印泛舟五湖，转赴齐、陶（今山东定陶）经商，按“旱则资舟、水则资车”之理三致千金而三散于贫交，世尊“商圣陶朱公”。',
      'Chief strategist who guided King Goujian through captivity to conquer Wu, then foresaw the king’s suspicion, resigned at the peak of fame, and prospered as China’s legendary merchant-sage Tao Zhugong.',
      '范蠡为什么被称为“商圣”？','司马迁在《史记·货殖列传》首推范蠡（陶朱公）：他总结出“旱则资舟、水则资车”“贵出如粪土，贱取如珠玉”的逆周期经商法则，且富而好行其德，三度散财济世。','Sima Qian placed Fan Li at the head of his Merchant Biographies for pioneering counter-cyclical trading and donating fortunes to the needy.',
      [[-494,'会稽','随勾践入吴谋划复越','Exile & strategy for Yue','会稽危机中献策卑辞请和，亲随勾践赴吴为质三年。','Accompanied Goujian into three years of captivity in Wu to preserve Yue.'],
       [-473,'五湖','灭吴功成毅然泛舟五湖','Retiring to Lake Tai','助越灭吴后遗书警醒文种，自乘轻舟浮于五湖，绝尘而去。','Resigned immediately after Wu fell, sailing away into Lake Tai before purges began.'],
       [-460,'陶地','定居陶邑经商号陶朱公','Tao Zhugong the merchant-sage','辗转齐地后定居天下之中陶邑（今山东定陶），十九年间三致千金，卒年八十余。','Settled at the commercial hub of Tao, accumulating and giving away three fortunes.',['春秋末 · 定居陶邑经商','c. 460 BCE; Tao']]],
      [-473,'文','泛舟五湖与三致千金：中国士人的“功成身退”典范','Sailing into Lake Tai: knowing when to step away','历史上能建大功者众，能在巅峰急流勇退者寥寥。范蠡前半生助弱越灭强吴，后半生以“陶朱公”之名创立中华商业智慧，把政治清醒与经济远见合于一身。','Many can win power; few know when to leave it. Fan Li united statecraft and counter-cyclical commerce into a timeless model of wisdom.',wiki('史記/卷129')],
      ['约前536年','约前448年']);

    path('战国革新与山水工程 · 骑射、都江堰与燕赵悲歌','Warring States innovation & tragedy (307–227 BCE)','赵武灵王胡服骑射改写战争形态，李冰筑都江堰造就两千年天府之国，信陵君窃符救赵与荆轲易水悲歌奏响战国终章。','King Wuling’s cavalry, Li Bing’s Dujiangyan, Lord Xinling’s rescue of Handan and Jing Ke’s farewell.');
    life('zhaowulingwang','赵武灵王','King Wuling of Zhao','zhanguo',-340,-295,'赵雍 · 胡服骑射','King of Zhao who introduced cavalry warfare',['赵雍','赵主父'],
      ['《史记·赵世家》',wiki('史記/卷043')],wiki('戰國策/趙策二'),print('趙武靈王.jpg',215,75,165,632,800),
      '赵武灵王，嬴姓赵氏，名雍（前325—前299年在位）。面对中原强秦与北方林胡、楼烦骑兵的双重夹击，他于前307年力排贵族守旧非议，果断推行“胡服骑射”军事改革，改宽袍大袖为窄袖短衣，变笨重战车为机动骑兵，使赵国一举攻灭中山、北辟云中九原并筑赵长城，跃升东方第一军事强国。晚年自号“主父”传位少子惠文王，前295年因沙丘宫之乱被围困饿死。',
      'Visionary king of Zhao (r. 325–299 BCE) who overcame conservative resistance in 307 BCE to adopt nomadic trousers and mounted archery, transforming Zhao into Qin’s fiercest rival.',
      '“胡服骑射”仅仅是换了一套衣服吗？','绝非服饰之争，而是中国军事史从“车战时代”迈向“骑兵时代”的分水岭。宽袍大袖无法在疾驰马背上拉弓射箭，改穿胡服是赵武灵王打破华夷成见、向草原学习先进战法的制度突破。','Far more than clothing, it marked China’s transition from chariots to mobile cavalry—breaking cultural prejudice to adopt superior steppe tactics.',
      [[-307,'邯郸','力排众议推行“胡服骑射”','Adopting mounted archery','在邯郸说服叔父公子成率先改穿胡服，组建战国最精锐的骑兵劲旅。','Persuaded Zhao’s nobles in Handan to adopt steppe dress and cavalry tactics.'],
       [-300,'九原','破林胡楼烦辟云中九原','Expanding to Jiuyuan','率骑兵北逐林胡、楼烦，直抵阴山九原，并修筑北境长城。','Pushed north to the Yellow River bend at Jiuyuan and built the northern Zhao wall.'],
       [-295,'邯郸','沙丘宫之乱围困而终','Shaqiu Palace tragedy','因废长立幼引发公子章作乱，被围于沙丘宫三个月饿死，壮志未酬。','Died besieged in Shaqiu Palace during a succession crisis among his sons.']],
      [-307,'政','打破衣冠成见：一场改变中国军事史的“胡服骑射”','Breaking sartorial dogma to forge China’s first great cavalry','在礼法森严的战国中期，赵武灵王敢于当众向守旧宗室发问：“圣人利民，岂必同俗？”一场胡服骑射不仅强了赵国，更把游牧骑兵技术永久融入了中华军事基因。','Asking his conservative elders why wise rulers must cling to outdated dress, King Wuling permanently grafted steppe cavalry into Chinese warfare.',wiki('史記/卷043')],
      ['前340年','前295年']);
    life('libing','李冰','Li Bing','zhanguo',-300,-240,'秦蜀郡守 · 都江堰总设计师','Qin governor & engineer of Dujiangyan',['李冰父子'],
      ['《华阳国志·蜀志》与《史记·河渠书》',wiki('史記/卷029')],wiki('華陽國志/卷三'),print('Li_Bing_Statue.JPG',135,95,330,600,800),
      '李冰，战国晚期秦国著名水利专家，秦昭襄王末年（约前256年）出任蜀郡守。面对岷江出山后频发洪涝与成都平原东旱西涝的顽疾，李冰亲赴勘察水势，率领蜀地百姓采用“火烧水浇”法凿开玉垒山宝瓶口（离堆），在江心筑鱼嘴分水堤与飞沙堰溢洪道，建成无坝引水的伟大工程**都江堰**。其“深淘滩，低作堰”治水法则历经两千二百余年至今仍在灌溉千万亩良田，造就“天府之国”。',
      'Qin governor of Shu (c. 256 BCE) who engineered the dam-free Dujiangyan irrigation system on the Min River—still watering the Chengdu Plain after 2,200 years and creating China’s “Land of Abundance.”',
      '为什么都江堰两千多年不垮，还不用拦河大坝？','都江堰顺应岷江自然弯道：鱼嘴自动按枯水/洪水“四六分水”，飞沙堰利用弯道环流将八成泥沙排回外江，宝瓶口精准控制入灌水量，是世界水利史上“因势利导”的生态奇迹。','Using river curvature instead of a blocking dam, Fish Mouth splits seasonal flows 40/60 while Flying Sand Weir flushes out 80% of silt naturally.',
      [[-256,'都江堰','出任秦蜀郡守踏勘岷江水患','Surveying the Min River','受秦昭襄王委派入蜀治水，实地测量岷江出山口地形与水文。','Appointed governor of Shu to solve the Min River’s chronic floods and droughts.',['约前256年 · 秦昭襄王末','c. 256 BCE; Dujiangyan']],
       [-251,'都江堰','凿宝瓶口筑鱼嘴建成都江堰','Completing Dujiangyan','凿穿玉垒山成离堆宝瓶口，筑鱼嘴、飞沙堰，引岷江水灌溉成都平原。','Cut Baopingkou and built the Fish Mouth levee, irrigating the Chengdu Plain.',['约前251年 · 都江堰告成','c. 251 BCE; Dujiangyan']],
       [-245,'都江堰','凿盐井造七桥泽被天府之国','Legacy of Shu’s abundance','又在蜀中兴盐井、架成都七桥；1974年岷江河床出土东汉建宁元年（168年）李冰石像。','Also developed Shu salt wells; his 168 CE stone statue was unearthed from the Min River in 1974.',['战国末 · 蜀郡政绩合读','c. 245 BCE; Sichuan']]],
      [-251,'科','无坝引水的两千年奇迹：李冰与都江堰','Two millennia without a dam: Li Bing’s Dujiangyan','比起硬生生截断江河的高坝，李冰选择了与江水对话：竹笼卵石、鱼嘴分水、弯道排沙。两千两百多年过去，秦朝早已湮灭，都江堰的岷江清流依然每天流进成都平原的稻田。','Rather than fighting the Min River with a wall, Li Bing guided its currents with bamboo-and-cobble levees—an ecological masterpiece still flowing today.',wiki('史記/卷029')],
      ['约前300年','约前240年']);
    life('xinlingjun','信陵君','Lord Xinling','zhanguo',-300,-243,'魏无忌 · 战国四公子之首','Prince of Wei who saved Handan and led five-state coalition',['魏无忌','魏公子'],
      ['《史记·魏公子列传》',wiki('史記/卷077')],wiki('史記/卷044'),print('NJlib-0026095-0001_東周列國志二十七卷一百八回圖二卷_(信陵君).jpg',190,105,145,594,800),
      '信陵君，姬姓魏氏，名无忌，魏昭王少子、魏安釐王异母弟，与孟尝君、平原君、春申君并称“战国四公子”，以仁而下士著称，食客达三千人。前257年秦军围攻赵都邯郸，魏王畏秦止军，信陵君采夷门老者侯嬴之计窃取兵符、夺晋鄙军北上大破秦军解邯郸之围，此后留赵十年。前247年秦再攻魏，他受命返国率五国联军于河外大败蒙骜，惜遭秦反间见疑于魏王，饮醇酒郁郁而终。',
      'Prince Wei Wuji, foremost of the Four Lords of the Warring States, who stole the Wei military tally in 257 BCE to relieve besieged Handan and led a five-state victory over Qin in 247 BCE.',
      '为什么司马迁对信陵君推崇备至？','《史记》写四公子，唯独信陵君不靠权谋私利而真正“仁而下士”——大梁城门老者侯嬴、屠夫朱亥、博徒毛公皆为他赴死，李白亦赞“救赵挥金槌，邯郸先震惊”。','Unlike peers who collected retainers for status, Lord Xinling genuinely honored humble commoners like gatekeeper Hou Ying and butcher Zhu Hai.',
      [[-260,'大梁','大梁礼贤下士虚左迎侯嬴','Honoring Hou Ying in Daliang','在大梁广交天下寒士，亲自驾车虚左迎大梁夷门监者侯嬴。','Personally drove his chariot with the seat of honor empty to welcome elderly gatekeeper Hou Ying.'],
       [-257,'邯郸','窃符救赵大破秦军解邯郸之围','Relieving besieged Handan','采侯嬴计窃虎符、携朱亥夺晋鄙军，大破围城秦军救赵国于危亡。','Stole the Wei military tally to lead troops north and break the Qin siege of Handan.'],
       [-247,'大梁','率五国联军河外破秦','Five-state coalition victory','返魏挂上将军印，率魏赵韩楚燕五国联军大败秦将蒙骜，前243年郁郁卒于大梁。','Returned to command five allied states against Qin in 247 BCE before dying under suspicion in 243 BCE.']],
      [-257,'史','窃符救赵：一卷兵符与战国最后的侠义光辉','Stealing the tally to save Handan','在各国互相算计、坐山观虎斗的战国末世，信陵君冒死窃符救赵，展现的不仅是解邯郸之围的胆略，更是一份超越一国私利的唇齿担当。他去世后，东方六国再无能凝聚合纵之人。','In an age of cynical statecraft, Lord Xinling risked execution to save neighboring Zhao—the final heroic flash of Warring States chivalry.',wiki('史記/卷077')],
      ['约前300年','前243年']);
    life('jingke','荆轲','Jing Ke','zhanguo',-260,-227,'卫人 · 易水悲歌 · 刺秦王','Assassin from Wey famed for his 227 BCE attempt on Qin Shi Huang',['荆卿'],
      ['《史记·刺客列传》',wiki('史記/卷086')],wiki('戰國策/燕策三'),print('NJlib-0026095-0001_東周列國志二十七卷一百八回圖二卷_(荊軻).jpg',260,185,145,571,800),
      '荆轲，战国末期卫国人，好读书击剑，游历燕国与屠狗者高渐离饮酒高歌。前228年秦灭赵逼近燕境，燕太子丹尊荆轲为上卿，托以刺杀秦王政、挽燕国危亡之重任。前227年，荆轲携秦叛将樊於期首级与燕督亢地图西行，太子丹白衣冠送于易水之上，高渐离击筑，荆轲作《易水歌》：“风萧萧兮易水寒，壮士一去兮不复还！”入咸阳宫献图之际“图穷而匕首见”，击秦王不中，身被八创倚柱而笑从容赴死。',
      'Swordsman from Wey who sang his immortal farewell beside the Yi River in 227 BCE before entering Xianyang Palace with a dagger hidden inside a rolled map to strike at the King of Qin.',
      '“图穷匕见”这个成语就出自荆轲刺秦吗？','正是！《战国策》与《史记·刺客列传》写秦王政展看燕督亢地图，“图穷而匕首见”，荆轲左手把秦王袖、右手持淬毒匕首刺之，这一惊心动魄的瞬间定格为中国历史最著名的成语之一。','Yes—“when the map unrolled to its end, the dagger appeared” comes verbatim from the classic account of Jing Ke’s audience in Xianyang.',
      [[-230,'蓟','游燕交高渐离受太子丹礼遇','Arriving in Yan','自卫游燕，与筑手高渐离日饮燕市，后受燕太子丹尊为上卿。','Befriended lutist Gao Jianli in Yan and was recruited by Crown Prince Dan.',['前230年前后 · 燕都蓟城','c. 230 BCE; Ji']],
       [-227,'易水','易水白衣饯别高歌《易水歌》','Farewell at the Yi River','高渐离击筑为变徵之声，荆轲高歌“风萧萧兮易水寒，壮士一去兮不复还”，登车不顾。','Sang his immortal Song of the Yi River as white-clad mourners watched him depart.'],
       [-227,'咸阳','咸阳宫图穷匕见刺秦殉命','Xianyang Palace attempt','献督亢图之际匕首骤现，追击秦王政绕柱不中，身中八创倚柱大笑而逝。','Revealed the concealed dagger in Xianyang Palace and died laughing defiantly after failing.']],
      [-227,'诗','易水歌','Song of the Yi River','两千两百年来，只要提起慷慨赴死的悲壮，中国人脑海里响起的第一句总是“风萧萧兮易水寒，壮士一去兮不复还”。荆轲明知大势难逆仍坦然西行，把战国游侠之气凝成了一曲绝唱。','In just sixteen characters beside the cold Yi River, Jing Ke crystallized the tragic courage of Warring States knights-errant for two millennia.',wiki('史記/卷086')],
      ['约前260年','前227年']);
  }

  // XXX. 两汉辞赋、经学与建安风骨 (12 figures -> 524 figures; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,lianghan:true,
    title:['两汉辞赋、经学与建安风骨','Han fu poetry, classical learning & Jian’an spirit']});
  Object.assign(places,{
    临邛:['Linqiong (Qionglai), Sichuan',103.46,30.41],富春:['Fuchun (Tonglu), Zhejiang',119.68,29.79],
    扶风:['Fufeng, Shaanxi',107.90,34.38],高密:['Gaomi, Shandong',119.76,36.38],
    谯县:['Qiao (Bozhou), Anhui',115.78,33.85],北海:['Beihai (Weifang), Shandong',118.84,36.70],
    济南:['Jinan, Shandong',117.00,36.67],许昌:['Xuchang, Henan',113.85,34.04],
    彭城:['Pengcheng (Xuzhou), Jiangsu',117.19,34.27],长沙:['Changsha, Hunan',112.94,28.23],
    曲阜:['Qufu, Shandong',116.99,35.60],成都:['Chengdu, Sichuan',104.07,30.67]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('西汉辞赋与政论名家','Western Han fu poetry & political essays (179 BCE–18 CE)','从贾谊《过秦论》、东方朔《答客难》、卓文君临邛当垆到扬雄《方言》《太玄》，看西汉文采与思想气象。','Jia Yi’s statecraft, Dongfang Shuo’s wit, Zhuo Wenjun’s independence and Yang Xiong’s philology.');
    life('jiayi','贾谊','Jia Yi','xihan',-200,-168,'贾太傅 · 《过秦论》作者','Western Han statesman, essayist and fu poet',['贾太傅','贾生'],
      ['《史记·屈原贾生列传》',wiki('史記/卷084')],wiki('漢書/卷048'),print('Jia_Yi.png',155,245,220,524,800),
      '贾谊，洛阳人，西汉初年杰出政论家与辞赋家。年十八以诵诗书闻郡中，二十余岁受汉文帝召为博士，旋迁太中大夫。他洞悉汉初诸侯尾大不掉与匈奴边患，上《治安策》提出“众建诸侯而少其力”（后来汉武帝推恩令先声），又作《过秦论》深刻总结秦速亡之因。因遭周勃、灌婴等旧臣排挤，贬为长沙王太傅，渡湘水作《吊屈原赋》《鵩鸟赋》。前168年英年早逝，年仅三十三岁。',
      'Brilliant young Western Han statesman and fu poet (200–168 BCE) whose Faults of Qin and Memorial on Peace and Order foresaw Emperor Wu’s reforms before his early exile to Changsha.',
      '李商隐诗“可怜夜半虚前席，不问苍生问鬼神”写的就是贾谊吗？','正是！汉文帝曾召贾谊入未央宫宣室殿，彻夜问鬼神之本直至半夜前席，却未重用其治国大策；后世遂以“宣室求贤”“贾生才调”寄托怀才不遇之慨。','Yes—Emperor Wen leaned forward late into the night asking Jia Yi about spirits rather than statecraft, inspiring Li Shangyin’s famous lament.',
      [[-179,'长安','弱冠任博士上《过秦论》《治安策》','Appointed Erudite in Chang’an','二十余岁获汉文帝赏识，提出削藩、重农、改制等远见策论。','At age twenty-one rose to court erudite and authored foundational essays on Han governance.'],
       [-176,'长沙','贬任长沙王太傅作《吊屈原赋》','Exile to Changsha','因旧臣忌惮外放长沙，渡湘水凭吊屈原，作《吊屈原赋》《鵩鸟赋》。','Exiled to Changsha, where he composed Lament for Qu Yuan and The Owl.'],
       [-168,'洛阳','梁怀王坠马死忧伤早逝','Early death','改任梁怀王太傅，怀王坠马薨后自伤失职，哭泣岁余卒，年仅三十三。','Died at thirty-three in grief after his young royal charge fell from a horse.',['前168年 · 卒年仅三十三（标故里洛阳）','168 BCE; aged 33']]],
      [-176,'文','《过秦论》与《吊屈原赋》：三十三岁的西汉政论绝唱','The Faults of Qin & Lament for Qu Yuan','贾谊以“仁义不施而攻守之势异也”一句定调两千年秦史反思，又以《治安策》提前半世纪设计出削藩蓝图。司马迁把屈原与贾谊合为一传，正是看见了两位相隔百年的理想主义者在湘水上的灵魂共振。','Jia Yi diagnosed Qin’s collapse in a single unforgettable epigram and sketched the blueprint for curbing feudal princes decades ahead of his time.',wiki('史記/卷084')],
      ['前200年','前168年']);
    life('dongfangshuo','东方朔','Dongfang Shuo','xihan',-154,-93,'曼倩 · 金马门滑稽讽谏','Western Han court wit, satirist and writer',['东方曼倩'],
      ['《汉书·东方朔传》',wiki('漢書/卷065')],wiki('史記/卷126'),print('歷代聖賢半身像_冊_東方朔_(Dongfang_Shuo).png',140,390,235,700,800),
      '东方朔，字曼倩，平原厌次（今山东惠民）人，西汉武帝朝著名文学家与讽谏名士。建元初上书三千奏牍自荐，获待诏金马门，累官太中大夫。他表面滑稽诙谐、善作隐语，实则深通经史民生，敢于借笑谈直谏汉武帝扩建上林苑与崇尚奢靡，自称“陆沉于俗，避世金马门”。所作《答客难》开创汉代“设论体”散文先河，启发扬雄《解嘲》、韩愈《进学解》。',
      'Famed court wit and essayist under Emperor Wu of Han (154–93 BCE) who used humor to check imperial extravagance and pioneered the rhetorical dialogue in Answer to a Guest’s Objections.',
      '东方朔真的是个只会讲笑话的“弄臣”吗？','恰恰相反！班固在《汉书》中专列一传，盛赞其“诙达多端，不名一行”——当汉武帝大建上林苑侵占民田时，敢于当面以农桑生计婉言直谏的正是东方朔。','Far from a mere jester, Dongfang Shuo used humor as armor to oppose Emperor Wu’s confiscation of farmland for the Shanglin hunting park.',
      [[-138,'长安','三千奏牍自荐待诏金马门','Three thousand bamboo slips','上书三千片竹简自陈才略，获汉武帝赏识待诏公车、金马门。','Submitted a three-thousand-slip self-recommendation and entered Emperor Wu’s court.'],
       [-130,'长安','谏止大扩上林苑作《答客难》','Remonstrance & Answer to a Guest','上疏谏阻大肆扩建上林苑，并撰《答客难》抒发大隐于朝之志。','Argued against expanding imperial parks and penned Answer to a Guest’s Objections.'],
       [-93,'长安','卒于长安享年六十二','Death in Chang’an','临终仍进谏“诗云营营青蝇，止于藩，愿陛下远巧佞”，卒于长安。','Quoted the Book of Songs against flatterers on his deathbed in Chang’an.']],
      [-130,'文','《答客难》：金马门里的“大隐于朝”','Answer to a Guest’s Objections: hiding in plain sight at court','在威严莫测的汉武帝身侧，东方朔选择用笑声消解杀机，用《答客难》自嘲怀才不遇。从他开始，“设客问、主答”成为中国古代文人倾吐心志的经典文体。','Standing beside an autocratic emperor, Dongfang Shuo turned wit into moral critique and invented a prose form imitated from Yang Xiong to Han Yu.',wiki('漢書/卷065')],
      ['前154年','前93年']);
    life('zhuowenjun','卓文君','Zhuo Wenjun','xihan',-175,-121,'临邛才女 · 当垆卖酒','Western Han poetess and icon of romantic independence',['文君'],
      ['《史记·司马相如列传》',wiki('史記/卷117')],wiki('西京雜記/卷二'),print('畫麗珠萃秀_Gathering_Gems_of_Beauty_(漢卓文君)_2.jpg',275,260,155,653,800),
      '卓文君，蜀郡临邛（今四川邛崃）巨富卓王孙之女，西汉著名才女，精音律、善辞章。青年寡居在家时，司马相如作客卓府以琴曲《凤求凰》相挑，文君夜奔相如归成都，面对家徒四壁毫无怨悔，与相如重返临邛变卖车骑买酒舍，“文君当垆、相如涤器”，终于感动卓王孙分财相助。后随相如赴长安，相传以《白头吟》挽回相如变心，“愿得一心人，白头不相离”传唱两千年。',
      'Western Han woman of letters from Linqiong who famously eloped with poet Sima Xiangru after his lute song, ran a wine shop with him, and became linked to the immortal ballad Song of White Hair.',
      '《白头吟》一定是卓文君亲笔所作吗？','《西京杂记》载司马相如欲聘茂陵女为妾，文君作《白头吟》自绝，但学界也指出今传《白头吟》为汉乐府古辞经后人附会于文君名下；无论如何，她当垆卖酒、自主婚恋的勇气在《史记》中有确凿记载。','While Song of White Hair may be a Han yuefu ballad later attributed to her, her courageous elopement and wine-shop partnership are solidly recorded in the Shiji.',
      [[-141,'临邛','琴挑夜奔归成都家徒四壁','Elopement from Linqiong','闻司马相如鼓琴心仪，夜亡奔相如归成都，不嫌家贫。','Eloped with Sima Xiangru after hearing him play the qin at her father’s banquet.',['约前141年 · 临邛夜奔','c. 141 BCE; Linqiong']],
       [-140,'临邛','当垆卖酒迫父分财','Running the wine shop','与相如返临邛开酒舍，亲自当垆卖酒，终得卓王孙厚赠。','Returned to Linqiong to tend a wine shop in public until her father relented.',['约前140年 · 临邛当垆','c. 140 BCE; Linqiong']],
       [-135,'长安','随司马相如居茂陵长安','Years in Chang’an','随相如入仕长安居茂陵，留下“愿得一心人，白头不相离”千古佳话。','Accompanied Sima Xiangru to the capital region near Maoling.',['约前135年 · 长安茂陵','c. 135 BCE; Chang’an']]],
      [-140,'史','文君当垆：西汉女子突破礼教的独立气魄','Zhuo Wenjun at the wine counter: Han independence','在门第森严的汉代，巨富之女不慕权贵、夜奔寒士，更亲自系裙当垆卖酒，把人生主动权握在自己手里。今天邛崃的“文君井”依然在讲述这段两千年前的双向奔赴。','In an age of strict family hierarchy, a wealthy daughter chose love over status and stood proudly behind a wine counter to forge her own fate.',wiki('史記/卷117')],
      ['约前175年','约前121年']);
    life('yangxiong','扬雄','Yang Xiong','xihan',-53,18,'子云 · 《方言》《太玄》作者','Western Han philosopher, linguist and fu master',['扬子云'],
      ['《汉书·扬雄传》',wiki('漢書/卷087上')],wiki('方言'),print('至聖先賢半身像_冊-098-楊雄.jpg',175,250,275,582,800),
      '扬雄，字子云，蜀郡成都人，西汉后期杰出思想家、语言学家与辞赋大家。早年以《甘泉赋》《羽猎赋》闻名京师，晚年认为辞赋乃“雕虫篆刻，壮夫不为”，转向哲学与小学研究。他在长安校书天禄阁，历二十七年向各地上计孝廉采录殊语异言，编成中国第一部方言学专著《輶轩使者绝代语释别国方言》（简称《方言》），并仿《易》作《太玄》、仿《论语》作《法言》，深得后世张衡、韩愈推重。',
      'Western Han philosopher, lexicographer and fu poet from Chengdu (53 BCE–18 CE) who spent twenty-seven years interviewing travelers in Chang’an to compile Fangyan, China’s first dialect dictionary.',
      '扬雄是怎么在两千年前做“方言田野调查”的？','他没有亲自走遍全国，而是巧妙利用汉代“上计”制度——每年各地郡国官吏与孝廉齐聚长安时，扬雄便带着三寸弱翰与四尺油素逐一访谈记录各地土话，坚持二十七年写成《方言》！','He interviewed provincial delegates arriving in Chang’an every year with a brush and silk strips, building China’s first comparative dialect survey over twenty-seven years.',
      [[-13,'成都','自成都入京献《甘泉》《羽猎》赋','From Chengdu to Chang’an','年四十由蜀入长安，受王音推荐待诏承明庭，以大赋名震京师。','Traveled from Chengdu to Chang’an and won acclaim for his grand imperial rhapsodies.'],
       [-11,'长安','校书天禄阁二十七年采录《方言》','Compiling Fangyan & Taixuan','淡泊仕途，在天禄阁长期校书，潜心撰成《太玄》《法言》与《方言》。','Devoted decades at the Tianlu Pavilion to philosophy and recording regional dialects.'],
       [18,'长安','老死清贫惟余著述传世','Passing in Chang’an','历西汉末与新莽动荡，家无担石之储，天凤五年卒于长安，侯芭为起坟守丧。','Died in poverty in 18 CE, leaving enduring linguistic and philosophical classics.']],
      [-11,'文','《方言》与《太玄》：天禄阁里的孤寂思想家','Fangyan and Taixuan: the solitary scholar of Tianlu Pavilion','当世人追逐名利之际，扬雄在天禄阁安静地记录着齐鲁、燕赵、楚蜀的每一声乡音。刘禹锡《陋室铭》写“西蜀子云亭”，正是向这位清贫却无比丰盈的成都学者致敬。','While others chased rank, Yang Xiong quietly preserved the living dialects of every Han province—a quiet brilliance later celebrated in Liu Yuxi’s Humble Room.',wiki('漢書/卷087上')],
      ['前53年','18年']);

    path('两汉经学与清流隐逸','Han classical scholarship & principled reclusion (178 BCE–166 CE)','伏生九十授《尚书》、孔安国破译鲁壁古文、严光富春垂钓不仕、马融扶风设绛帐，勾勒两汉士风与经学薪火。','Fu Sheng’s oral transmission, Kong Anguo’s archaic texts, Yan Guang’s fishing terrace and Ma Rong’s academy.');
    life('fusheng','伏生','Fu Sheng','xihan',-260,-161,'伏胜 · 秦博士 · 壁藏《尚书》','Qin erudite who saved the Classic of Documents for Han',['伏胜'],
      ['《史记·儒林列传》',wiki('史記/卷121')],wiki('尚書'),print('Wang_Wei_001.jpg',280,25,225,800,733),
      '伏生，名胜，济南人，原为秦朝博士。秦始皇焚书时，伏生冒死将珍藏的《尚书》简册藏于自家墙壁夹层中；秦末兵乱流亡归来，仅余二十九篇残简，遂于齐鲁之间秘密讲授。汉文帝听闻天下唯伏生能治《尚书》，遣太常掌故晁错前往济南受业。时伏生已年逾九十，口齿微涩，由其女传言口授，终使《今文尚书》流传至今。唐代画家王维所绘《伏生授经图》使其形象千古不朽。',
      'Former Qin court erudite from Jinan (c. 260–161 BCE) who hid the Classic of Documents inside his house wall during the book burning and transmitted twenty-nine surviving chapters in his nineties.',
      '唐代王维画的《伏生授经图》现藏于何处？','传为唐王维所绘的《伏生授经图》绢本设色长卷现藏于日本大阪市立美术馆，画面中九十老儒瘦骨嶙峋、展卷指点的神态极具震撼力，正是本图人物头像出处。','The celebrated Tang silk painting attributed to Wang Wei is housed in the Osaka City Museum of Fine Arts, capturing the frail ninety-year-old scholar pointing at his scroll.',
      [[-213,'咸阳','秦廷为博士逢焚书壁藏《尚书》','Hiding the Documents from Qin fires','秦廷下焚书令之际，潜藏《尚书》于家壁，避过秦火浩劫。','Concealed the Classic of Documents inside his wall when Qin ordered books burned.',['前213年 · 秦火壁藏','213 BCE; Qin book burning']],
       [-178,'济南','年逾九十口授《尚书》于晁错','Transmitting the text to Chao Cuo','汉文帝遣晁错赴济南求学，伏生年九十余口授二十九篇，奠基今文经学。','Dictated twenty-nine surviving chapters to imperial envoy Chao Cuo in Jinan.'],
       [-161,'济南','齐鲁传经卒于故里','Passing in Jinan','门下张生、欧阳生相继传学，汉代《尚书》之学皆出伏生一脉。','Passed away in Shandong after founding the entire Han lineage of Document studies.',['约前161年 · 济南传经终老','c. 161 BCE; Jinan']]],
      [-178,'史','九十老儒与一壁残简：伏生授经','A ninety-year-old scholar and a wall of bamboo slips','假如没有伏生冒死藏书于壁，又在九十高龄逐字口授给晁错，华夏三代《尧典》《禹贡》《牧誓》的历史记忆或许便会断绝。一介书生以残年之躯，为文明接续了最脆弱的火种。','Without Fu Sheng’s courage in hiding the bamboo slips and reciting them past ninety, China’s earliest royal records might have perished forever.',wiki('史記/卷121')],
      ['约前260年','约前161年']);
    life('konganguo','孔安国','Kong Anguo','xihan',-156,-74,'子国 · 鲁壁古文《尚书》','Descendant of Confucius & pioneer of Old Text classics',['孔子国'],
      ['《史记·孔子世家》与《汉书·艺文志》',wiki('漢書/卷030')],wiki('史記/卷047'),print('至聖先賢半身像_冊-097-孔安國.jpg',140,260,295,579,800),
      '孔安国，字子国，鲁国曲阜人，孔子十一代孙，西汉武帝朝著名古文经学家。汉武帝时任博士、谏大夫、临淮太守。鲁恭王扩建宫室拆毁孔子旧宅时，于墙壁中发现大批先秦蝌蚪文写成的古文《尚书》《礼记》《论语》《孝经》。孔安国以今文《尚书》对读破译，比伏生本多出十六篇，遂成“古文经学”开山之祖；司马迁撰《史记》时亦曾向孔安国请益古文《尚书》。',
      'Eleventh-generation descendant of Confucius (c. 156–74 BCE) who deciphered archaic-script classics discovered in the walls of Confucius’s ancestral home, founding Old Text scholarship.',
      '今天流传的《古文尚书》全都是孔安国发现的吗？','不是！西汉孔安国所得真古文《尚书》在永嘉之乱中散佚；东晋梅赜献上的《古文尚书》经清代阎若璩考证为后人伪作，但孔安国当年破译壁中书、并传授司马迁的史实确凿无疑。','The original wall texts were lost during the 4th-century invasions and later replaced by a forged edition, though Kong Anguo’s Han-era decipherment—and his influence on Sima Qian—is historical.',
      [[-135,'曲阜','破译孔子旧宅鲁壁古文经','Deciphering the Qufu wall texts','鲁恭王拆孔宅得蝌蚪文古经，孔安国以今文对读考释，多得十六篇。','Deciphered archaic pre-Qin bamboo classics unearthed from Confucius’s ancestral wall.',['约前135年 · 曲阜鲁壁','c. 135 BCE; Qufu']],
       [-125,'长安','入长安任博士与司马迁论《尚书》','Erudite in Chang’an','入朝任博士、谏大夫，司马迁修《史记》时多采其古文《尚书》说。','Served as imperial erudite in Chang’an and advised Sima Qian on archaic historical texts.',['约前125年 · 长安博士','c. 125 BCE; Chang’an']],
       [-90,'长安','献古文《尚书》卒于晚年','Submitting the Old Text','巫蛊之祸平息前后，孔家所藏古文经传于都尉朝等学者，薪火绵延。','Passed his Old Text scholarship to disciples before his death.',['约前90年 · 传学终老','c. 90 BCE']]],
      [-135,'史','鲁壁藏书与今古文之争的起点','The Qufu wall discovery and Old Text scholarship','同样是在墙壁中躲过秦火的竹简，伏生用汉代通行隶书传授，孔安国则破译先秦蝌蚪古文。两座墙壁之间的文字差异，竟催生了贯穿两千年中国学术史的“今古文经学”大辩论。','Two walls hiding pre-Qin texts—one transmitted in Han clerical script, one in archaic characters—sparked a two-thousand-year debate over how to read antiquity.',wiki('漢書/卷030')],
      ['约前156年','约前74年']);
    life('yanguang','严光','Yan Guang','donghan',-39,41,'子陵 · 富春江垂钓高士','Eastern Han recluse & friend of Emperor Guangwu',['严子陵','庄光'],
      ['《后汉书·逸民列传》',wiki('後漢書/卷83')],wiki('嚴先生祠堂記'),print('Yan_Zi_Ling,_WuShuangPu_(1694,_1996).jpg',225,365,175,600,800),
      '严光，本姓庄（避汉明帝讳改姓严），字子陵，会稽余姚人，东汉初年著名高士。少时曾与光武帝刘秀同游太学。刘秀称帝后屡次遣使以画影图形访求，严光披羊裘钓泽中，三聘始入洛阳。相见之际，严光不改布衣本色，竟与皇帝同榻而卧、以足加帝腹；次日太史奏客星犯帝座，光武笑曰“朕故人严子陵共卧耳”。他坚辞谏议大夫，归隐富春山耕钓终老，范仲淹赞其“云山苍苍，江水泱泱，先生之风，山高水长”。',
      'Eastern Han recluse (39 BCE–41 CE) and college friend of Emperor Guangwu who famously refused high office, rested his foot on the emperor’s belly while sharing a bed, and retired to fish on the Fuchun River.',
      '“客星犯帝座”和范仲淹名句都与严光有关吗？','正是！严光与光武帝同榻抵足而眠的典故出自《后汉书》，北宋范仲淹出守睦州重建严先生祠堂时，写下《严先生祠堂记》“云山苍苍，江水泱泱，先生之风，山高水长”，成为千古名篇。','Yes—both the humorous “guest star encroaching on the imperial throne” anecdote and Fan Zhongyan’s immortal tribute celebrate Yan Guang’s quiet independence.',
      [[25,'长安','少年游学长安与刘秀同窗','Student days with Liu Xiu','曾与刘秀同游京师学舍，刘秀称帝后即变名隐身不仕。','Studied alongside future Emperor Guangwu before vanishing when his friend took the throne.',['约25年前 · 同游太学','Before 25 CE; Chang’an']],
       [29,'洛阳','三聘入洛阳足加帝腹辞官不就','Audience with Emperor Guangwu','光武帝三聘入宫，与帝同榻而卧，坚辞谏议大夫之职。','Summoned thrice to Luoyang, slept beside the emperor, and declined all imperial office.'],
       [41,'富春','隐居富春山垂钓终老','Fishing on the Fuchun River','归隐浙江富春江畔耕钓以终，后世筑严子陵钓台纪念。','Lived out his days farming and fishing along the scenic Fuchun River.']],
      [29,'史','足加帝腹与“山高水长”：富春江畔的布衣尊严','Dignity in sheepskin: Yan Guang and Emperor Guangwu','严光拒绝的不是故人情谊，而是权力对独立的吞噬；光武帝也以宽容成全了老友的志节。富春江畔的钓台之所以动人，正因它记录了中国历史上罕见的“君敬布衣、士守本心”。','Yan Guang declined power without rejecting friendship, and Emperor Guangwu respected his choice—making the Fuchun fishing terrace a monument to scholarly independence.',wiki('後漢書/卷83')],
      ['前39年','41年']);
    life('marong','马融','Ma Rong','donghan',79,166,'季长 · 扶风绛帐经师','Eastern Han classical polymath & teacher of Zheng Xuan',['马季长'],
      ['《后汉书·马融传》',wiki('後漢書/卷60上')],wiki('後漢書/卷35'),print('至聖先賢半身像_冊-102-馬融.jpg',150,275,295,575,800),
      '马融，字季长，右扶风茂陵（今陕西兴平）人，东汉名将马援从孙，东汉中期最负盛名的经学家与文学家。早年入东观校书十年，博通《易》《诗》《书》《三礼》《论语》《孝经》及《老子》《淮南子》，打破西汉以来“一经师法”的僵硬格局。他在扶风高堂设绛纱帐授徒，前授生徒、后列女乐，门下常逾千人，培养出郑玄、卢植等一代宗师，“绛帐春风”遂成尊师佳典。',
      'Eastern Han classical polymath from Fufeng (79–166 CE) who broke rigid school boundaries, annotated nearly every classic, and taught over a thousand disciples—including Zheng Xuan—behind his famous crimson curtains.',
      '“绛帐”为什么成为后世老师的代称？','《后汉书·马融传》载马融讲学“常坐高堂，施绛纱帐，前授生徒，后列女乐”，洒脱不拘泥于迂腐礼法，后世遂以“绛帐”“设帐”尊称名师讲学。','His custom of lecturing from a high hall hung with crimson gauze curtains made “crimson curtains” (jiangzhang) a timeless Chinese metaphor for a great teacher’s classroom.',
      [[110,'洛阳','入东观校书十年博通群经','Ten years at the Eastern Pavilion','应大将军邓骘召入洛阳东观校勘秘籍十年，作《广成颂》。','Collated imperial manuscripts for a decade in Luoyang’s Eastern Pavilion.'],
       [145,'扶风','设绛纱帐讲学生徒逾千','Teaching behind crimson curtains','历任武都、南郡太守后归居扶风，设绛帐授徒，郑玄、卢植皆出其门。','Taught over a thousand students in Fufeng, mentoring Zheng Xuan and Lu Zhi.',['约145年 · 扶风绛帐','c. 145 CE; Fufeng']],
       [166,'扶风','遍注群经卒于家享年八十八','Passing at eighty-eight','开创以古文兼采今文遍注群经之风，延熹九年卒于家。','Died at eighty-eight having transformed Han classical commentary.']],
      [145,'文','绛帐春风：打破门户的东汉通儒','Crimson curtains: breaking the narrow walls of Han learning','西汉经师往往皓首穷一经，马融却以博大胸襟遍注群经、兼及诸子与音乐，把经学从死板章句中解放出来，为弟子郑玄的集大成铺平了道路。','Where earlier scholars spent whole lives on a single classic, Ma Rong mastered the entire canon and music alike, clearing the path for his great pupil Zheng Xuan.',wiki('後漢書/卷60上')],
      ['79年','166年']);

    path('东汉经宗、神医与建安风骨','Late Han masters, Hua Tuo & Jian’an spirit (158–208 CE)','郑玄遍注群经、蔡邕刊立熹平石经、华佗创麻沸散五禽戏、孔融居建安七子之首，照亮汉末动荡岁月的文明微光。','Zheng Xuan’s commentaries, Cai Yong’s stone classics, Hua Tuo’s surgery and Kong Rong’s Jian’an wit.');
    life('zhengxuan','郑玄','Zheng Xuan','donghan',127,200,'康成 · 汉代经学集大成者','Supreme synthesizer of Han classical scholarship',['郑康成','郑司农'],
      ['《后汉书·郑玄传》',wiki('後漢書/卷35')],wiki('毛詩正義'),print('至聖先賢半身像_冊-100-鄭玄.jpg',140,295,295,575,800),
      '郑玄，字康成，北海高密（今山东高密）人，东汉末年最伟大的经学家。少游太学，西入关中拜马融为师，潜心三年尽得其传，临别马融叹曰“郑生今去，吾道东矣”。归乡后遭党锢禁仕十四年，遂闭门著述，以古文经学为主兼采今文诸家之长，遍注《周易》《尚书》《毛诗》《仪礼》《礼记》《周礼》《论语》《孝经》，史称“郑学”。汉末大乱时连黄巾军皆相约不犯高密，范晔赞其“括囊大典，网罗众家”。',
      'The supreme synthesizer of Han classical learning (127–200 CE) who studied under Ma Rong, spent fourteen years of political banishment annotating the entire canon, and united Old and New Text traditions.',
      '为什么说郑玄终结了持续三百年的今古文经学之争？','西汉以来今文、古文两派各执一词、互相攻讦。郑玄不拘家法，择善而从，写出体系严密的“郑注”覆盖几乎全部儒家经典，唐代修《五经正义》便以郑注《诗》《礼》为正宗。','By selecting the strongest readings from both Old and New Text schools across nearly every classic, Zheng Xuan forged a unified commentary tradition adopted for centuries.',
      [[158,'扶风','西游扶风从马融受业三年','Studying under Ma Rong','经师卢植引荐入马融门下，算浑天、校礼经，马融叹“吾道东矣”。','Studied three years under Ma Rong in Fufeng until his master declared the Way had moved east.'],
       [175,'高密','党锢闭门遍注群经成“郑学”','Annotating the canon in Gaomi','禁锢期间杜门著书，注《毛诗》《三礼》等百万余言，门徒数千。','Wrote over a million words of commentary during political banishment in Gaomi.',['169—184年 · 党锢著述','169–184; Gaomi']],
       [200,'高密','官渡前夕病逝享年七十四','Passing on the eve of Guandu','袁绍强召随军，病笃卒于元城（标高密故乡归葬），海内士人赴葬者千余。','Died in 200 CE at seventy-four; over a thousand scholars attended his funeral.']],
      [175,'文','郑学归宗：十四年禁锢写就的经学丰碑','Zheng Xuan’s synthesis: fourteen years of quiet mastery','仕途被党锢锁死的十四年，反倒成了郑玄最辉煌的岁月。他在高密青灯下把破碎三百年的汉代经学熔铸为一炉，证明乱世之中，思想的秩序比刀剑更长久。','Fourteen years of forced exile from office became Zheng Xuan’s golden age, forging a textual order that outlasted the collapsing empire.',wiki('後漢書/卷35')],
      ['127年','200年']);
    life('caiyong','蔡邕','Cai Yong','donghan',132,192,'伯喈 · 熹平石经 · 焦尾琴','Late Han polymath, calligrapher and musician',['蔡伯喈','蔡中郎'],
      ['《后汉书·蔡邕传》',wiki('後漢書/卷60下')],wiki('獨斷'),print('蔡中郎像（古聖賢像傳畧）.jpg',175,310,165,549,800),
      '蔡邕，字伯喈，陈留圉（今河南杞县）人，东汉末年著名文学家、书法家、音律家与史学家，才女蔡文姬之父。他精通天文、音律与隶书，创“飞白书”，在吴地闻桐木爆裂声知为良材，抢救制成名琴“焦尾”。熹平四年（175年），蔡邕奏请正定六经文字，亲以标准隶书丹书刻石四十六碑立于洛阳太学门外，史称“熹平石经”，成为中国官方刻经定本之始。后因董卓案牵连，司徒王允拒其“续成汉史”之请，遂冤死狱中。',
      'Late Han polymath, calligrapher, musician and father of Cai Yan (132–192 CE) who crafted the famed Burnt-Tail qin and inscribed the 175 CE Xiping Stone Classics outside Luoyang’s Imperial Academy.',
      '“熹平石经”在印刷术发明前有多重要？','东汉没有雕版印刷，经书全靠手抄讹误百出。蔡邕主持刻立的四十六通巨碑相当于一座公开的“国家标准数据库”，当时洛阳太学门外每日慕名抄摹的车乘达千余辆！','Before woodblock printing existed, Cai Yong’s forty-six carved steles served as a public national reference edition—drawing over a thousand carriages of copyists each day.',
      [[175,'洛阳','主持丹书刊立《熹平石经》','Inscribing the Xiping Stone Classics','奏准正定六经文字，亲书隶书刻碑立于太学门外，观摹者日千余辆。','Wrote out the Six Classics in clerical script to be carved on forty-six steles in Luoyang.'],
       [178,'富春','直言获罪亡命吴会制焦尾琴','Exile in Jiangnan & Burnt-Tail qin','因上封事得罪宦官流放朔方，遇赦后避祸吴地十二年，救焦桐成名琴。','Fled court persecution to Jiangnan, where he rescued scorching paulownia wood to craft the Burnt-Tail qin.',['178—189年 · 避祸吴会（标富春江）','178–189; Jiangnan']],
       [192,'长安','董卓伏诛受牵连冤死狱中','Death in Chang’an prison','董卓被诛后因闻讯一叹被王允下狱，恳求黥首刖足以续成《汉史》不获准，卒于狱。','Imprisoned by Wang Yun after Dong Zhuo’s fall; his plea to live long enough to finish his Han history was denied.']],
      [175,'文','熹平石经与焦尾琴：乱世文脉的守护者','The Xiping Stone Classics and the Burnt-Tail Qin','临死前蔡邕不求保命，只求“黥首刖足，继成汉史”。虽然王允的固执断送了他的生命，但太学门外的残碑石经、江南灶火中救出的焦尾琴，以及女儿蔡文姬默写出的四百篇藏书，终究替他留住了文明。','Facing execution, Cai Yong begged only to survive long enough to finish his Han history; though denied, his stone steles, famous qin and daughter’s memory kept his legacy alive.',wiki('後漢書/卷60下')],
      ['132年','192年']);
    life('huatuo','华佗','Hua Tuo','donghan',145,208,'元化 · 麻沸散 · 五禽戏','Eastern Han surgeon, anesthetist and physician',['华元化'],
      ['《三国志·方技传》与《后汉书》',wiki('三國志/卷29')],wiki('後漢書/卷82下'),print('汉名医华佗.jpg',100,115,420,583,800),
      '华佗，字元化，沛国谯（今安徽亳州）人，东汉末年卓越医学家，与董奉、张仲景并称“建安三神医”。他游学徐土，兼通数经，却拒辟孝廉与公府征召，终身悬壶民间。华佗精内、外、妇、儿、针灸各科，尤擅外科手术——首创以酒服“麻沸散”令病人麻醉无痛，实施剖腹割除病灶并缝合敷药，领先世界外科麻醉史千余年；又仿虎、鹿、熊、猿、鸟动作创编“五禽戏”养生导引。晚年因辞归不愿专侍曹操而被杀于许昌狱中。',
      'Celebrated late Han physician and surgeon (c. 145–208 CE) who pioneered herbal anesthesia (mafeisan) for abdominal surgery and created the Five-Animal health exercises before his execution under Cao Cao.',
      '华佗真的给关羽“刮骨疗毒”了吗？','那是《三国演义》的艺术嫁接！按《三国志》纪年，华佗约于建安十三年（208年）遇害，而关羽中箭刮骨在建安二十四年（219年）樊城之战，前后相隔十一年，但华佗精擅麻醉外科手术确系正史明载。','That famous scene is a Romance of the Three Kingdoms invention—Hua Tuo died around 208 CE, eleven years before Guan Yu’s 219 CE arrow wound—yet his surgical anesthesia is solidly attested in the official histories.',
      [[185,'彭城','游学徐土悬壶济世创五禽戏','Practicing in Xuzhou & Five-Animal Frolics','游学彭城、广陵一带，拒辟公府，编创“五禽戏”传授弟子吴普、樊阿。','Practiced across Xuzhou and Pengcheng, teaching his Five-Animal exercises to disciples.',['约185年 · 游医徐土','c. 185; Pengcheng']],
       [200,'谯县','施麻沸散外科手术名动江淮','Mafeisan surgical anesthesia','以麻沸散醉病者施行剖腹手术，并传青囊医术于乡里。','Used herbal anesthesia for abdominal operations around his native Qiao.',['约200年 · 谯县行医','c. 200; Qiao']],
       [208,'许昌','辞归触怒曹操遇害狱中','Execution in Xuchang','曹操召其常侍治头风，华佗托妻病辞归，曹操大怒收杀之，临终焚书未传。','Refused to remain Cao Cao’s personal doctor and was executed in Xuchang.',['约208年 · 卒于许昌狱','c. 208; Xuchang']]],
      [200,'史','麻沸散与五禽戏：两千年前的中国外科奇迹','Mafeisan and Five-Animal Frolics: Han surgical pioneer','《三国志》白纸黑字记下了华佗“若疾发结于内，针药所不能及者，乃令先以酒服麻沸散，既醉无所觉，因刳破腹背”。当他把“流水不腐，户枢不蠹”的养生智慧化作五禽戏时，中国医学已同时触摸到外科手术与预防医学的双重高度。','Official histories record Hua Tuo’s anesthetized abdominal surgeries alongside his preventive Five-Animal exercises—a remarkable twin peak of Han medicine.',wiki('三國志/卷29')],
      ['约145年','约208年']);
    life('kongrong','孔融','Kong Rong','donghan',153,208,'文举 · 北海相 · 建安七子之首','Leader of the Seven Masters of Jian’an & descendant of Confucius',['孔文举','孔北海'],
      ['《后汉书·孔融传》',wiki('後漢書/卷70')],wiki('典論/論文'),print('Kong_Rong_Qing_Portrait.jpg',75,165,170,608,800),
      '孔融，字文举，鲁国曲阜人，孔子二十世孙，东汉末年著名文学家、名士，位列“建安七子”之首。四岁让梨传为美谈，少时以机敏辩才闻名洛阳。汉末出任北海相六年，礼贤下士、兴办学校，特立“郑公乡”敬重经师郑玄，在战乱中力保一郡文教。归许都后常叹“座上客常满，樽中酒不空”，文风犀利豪放，曹丕《典论·论文》赞其“体气高妙，有过人者”。因屡以尖锐言辞讽刺曹操专权与禁酒令，建安十三年（208年）遭罗织罪名遇害。',
      'Twentieth-generation descendant of Confucius (153–208 CE), Governor of Beihai, and foremost of the Seven Masters of Jian’an, celebrated for razor-sharp prose and fearless criticism of Cao Cao.',
      '除了“孔融让梨”，孔融在文学史上有什么地位？','曹丕在《典论·论文》中把孔融列为“建安七子”之首，赞其散文辞气高妙、笔锋如剑，尤其《荐祢衡表》《论盛孝章书》声情并茂，是汉末魏初散文由经学走向文学自觉的标志。','Cao Pi ranked Kong Rong first among the Seven Masters of Jian’an, praising the electric rhetorical power of his letters and memorials.',
      [[190,'北海','出任北海相兴学礼贤立郑公乡','Chancellor of Beihai','战乱中出镇北海六年，修城兴学、特立“郑公乡”尊崇经师郑玄。','Governed Beihai for six years, founding schools and honoring scholar Zheng Xuan.'],
       [196,'许昌','入许都宾客满座领建安七子','Leading the Jian’an circle in Xuchang','归汉廷任太中大夫，广纳名士、上《荐祢衡表》，居建安七子之首。','Hosted bustling salons in Xuchang and headed the Seven Masters of Jian’an.'],
       [208,'许昌','屡讽曹操禁酒专权遇害许昌','Execution in Xuchang','因多次以尖刻书信讽刺曹操政令，建安十三年以莫须有罪名下狱弃市。','Executed in 208 CE after repeatedly mocking Cao Cao’s decrees and growing autocracy.']],
      [196,'文','“座上客常满，樽中酒不空”：建安七子之首的傲骨','Full seats, brimming cups: the fearless voice of Jian’an','从“四岁让梨”的谦逊孩童，到北海兴学的儒雅太守，再到许都面对权臣绝不低头的犀利文士，孔融用一生诠释了汉末名士的清高与傲骨。他的文字像一柄利剑，划开了建安风骨的序幕。','From the polite child of the pear story to the defiant satirist of Xuchang, Kong Rong embodied the proud, uncompromising spirit that opened Jian’an literature.',wiki('後漢書/卷70')],
      ['153年','208年']);
  }

  // XXXI. 两晋文心、淝水气吞与大隋一统 (12 figures -> 536 figures; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,liuchaosui:true,
    title:['两晋文心、淝水气吞与大隋一统','Jin literature, Battle of Feishui & Sui reunification']});
  Object.assign(places,{
    华亭:['Huating (Songjiang), Shanghai',121.23,31.03],晋阳:['Jinyang (Taiyuan), Shanxi',112.55,37.87],
    淝水:['Feishui (Shouxian), Anhui',116.79,32.58],余姚:['Yuyao, Zhejiang',121.15,30.05]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('西晋太康文坛 · 博物、文赋与潘江陆海','Western Jin Taikang letters (279–303 CE)','张华撰《博物志》力主伐吴、陆机作《文赋》开启系统文论、陆云尚清省、潘岳写《悼亡诗》，构成西晋最璀璨也最悲剧的文人群星。','Zhang Hua, Lu Ji, Lu Yun and Pan Yue—the brilliant yet tragic circle of Western Jin letters.');
    life('zhanghua','张华','Zhang Hua','xijin',232,300,'茂先 · 《博物志》作者','Western Jin statesman, poet and author of Bowuzhi',['张茂先'],
      ['《晋书·张华传》',wiki('晉書/卷036')],wiki('博物志'),print('Zhang_Hua.jpg',95,90,340,560,800),
      '张华，字茂先，范阳方城（今河北固安）人，西晋杰出政治家、文学家与博物学家。少贫牧羊而勤学，作《鹪鹩赋》获阮籍盛赞“王佐之才”。晋武帝朝力排众议支持羊祜、杜预伐吴一统，官至司空、中书监。他博闻强记、藏书三十乘，编纂中国首部博物类笔记《博物志》，并倾心奖掖陆机、陆云、左思等后进，被奉为太康文坛盟主。300年八王之乱中遭赵王司马伦杀害。',
      'Western Jin statesman and encyclopedist (232–300 CE) who championed the 280 CE conquest of Wu, compiled the Bowuzhi natural miscellany, and mentored the Taikang literary circle before dying in the Eight Princes turmoil.',
      '张华的《博物志》写了哪些奇闻知识？','全书十卷涵盖地理山川、珍禽异兽、草木药石、奇技方术乃至“石油”（石漆）与地震气象，是中国古代最早以“博物”命名的百科杂记。','His ten-juan Bowuzhi recorded geography, flora, fauna, medicine, curiosities, and early accounts of petroleum—the first Chinese work titled “Natural History.”',
      [[279,'洛阳','力赞羊祜杜预伐吴完成一统','Backing the conquest of Wu','力排朝议支持伐吴大计，平吴后因功封广武县侯。','Backed the decisive campaign against Eastern Wu, earning a marquisate.'],
       [290,'洛阳','著《博物志》领太康文坛','Compiling Bowuzhi','官至司空，藏书三十乘，著《博物志》并奖掖陆机、左思等文士。','Compiled Bowuzhi and mentored Lu Ji, Zuo Si and Pan Yue in Luoyang.',['约290年 · 洛阳著书','c. 290; Luoyang']],
       [300,'洛阳','八王之乱中遭赵王伦所害','Killed in the Eight Princes turmoil','赵王司马伦篡政，张华拒附被害，西晋文坛顿失砥柱。','Executed during Prince Sima Lun’s coup in 300 CE.']],
      [290,'文','《博物志》与三十乘藏书：西晋的百科全书之梦','Bowuzhi and thirty carts of books: Western Jin curiosity','在门阀浮华渐起的洛阳，张华用一卷《博物志》保持着对山川草木与人间奇技的旺盛好奇，也用宽厚胸襟提携了整个太康文坛的星光。','Amid aristocratic intrigue in Luoyang, Zhang Hua preserved an exuberant curiosity for nature and sheltered an entire generation of writers.',wiki('晉書/卷036')],
      ['232年','300年']);
    life('panyue','潘岳','Pan Yue','xijin',247,300,'安仁 · 潘江陆海 · 悼亡诗祖','Western Jin poet famed for elegies & legendary good looks',['潘安','潘安仁'],
      ['《晋书·潘岳传》',wiki('晉書/卷055')],wiki('昭明文選/卷23'),print('Eine_Dame_wirft_Pan_An_Früchte_zu_(Pan_An_Zhi_Guo_潘安掷果)_Blatt_der_Folge_Bilder_von_zehn_Schönheiten.jpg',175,345,145,800,716),
      '潘岳，字安仁，荥阳中牟（今河南中牟）人，世称“潘安”，西晋太康时期最负盛名的文学家，与陆机并称“潘江陆海”。他仪容俊美，少时出游洛阳，妇人争相向车中投掷果子，史称“掷果盈车”。其诗文长于哀诔抒情，《悼亡诗》三首以真挚深沉的夫妻追忆开创中国古典“悼亡诗”正宗，《秋兴赋》《闲居赋》词采清丽。后因依附贾谧二十四友，于300年八王之乱中遭孙秀诬陷夷族。',
      'Celebrated Western Jin poet (247–300 CE), nicknamed Pan An for his fabled beauty, whose three Poems Mourning My Wife inaugurated the classic Chinese elegiac genre.',
      '世人只知“貌比潘安”，他在文学史上最著名的贡献是什么？','正是《悼亡诗》三首！在潘岳之前，诗歌罕见正面深情写亡妻日常起居；他以“如彼翰林鸟，双栖一朝只”写尽床前帷帐、衣箱旧物，开启了元稹、苏轼、纳兰性德千余年悼亡诗传统。','He founded the Chinese “mourning-wife” poetic tradition, turning everyday household objects left behind after his wife’s death into unforgettable grief.',
      [[278,'洛阳','作《秋兴赋》名动太康文坛','Composing Autumn Feelings','以三十二岁见二毛作《秋兴赋》，辞藻清朗传诵一时。','Won literary fame in Luoyang with his lyrical Rhapsody on Autumn Feelings.'],
       [298,'洛阳','悼亡妻杨氏作《悼亡诗》三首','Three Poems Mourning My Wife','结发妻子杨氏病逝，潘岳写下《悼亡诗》三首，开千古悼亡诗正宗。','Wrote three deeply moving elegies following the death of his wife Yang.'],
       [300,'洛阳','八王之乱遭孙秀诬害','Executed in Luoyang','赵王伦专权时遭旧怨孙秀诬陷谋反，与石崇等同日遇害洛阳东市。','Framed by political enemy Sun Xiu and executed in Luoyang in 300 CE.']],
      [298,'文','《悼亡诗》与“潘江陆海”：超越容貌的千古深情','Elegies for a lost wife: beyond the legend of Pan An','“潘安”成了两千年美男子的代名词，但真正让他在文学史站稳脚跟的，是妻子去世后对着空帷遗物写下的《悼亡诗》。繁华散尽时，唯有深情穿透了纸背。','History remembers Pan An’s handsome face, yet it was his raw, tender grief over his late wife’s empty bedcurtains that reshaped Chinese poetry.',wiki('晉書/卷055')],
      ['247年','300年']);
    life('luji','陆机','Lu Ji','xijin',261,303,'士衡 · 《文赋》作者 · 华亭鹤唳','Western Jin literary theorist, poet and calligrapher',['陆士衡','陆平原'],
      ['《晋书·陆机传》',wiki('晉書/卷054')],wiki('文賦'),print('佚名_陆机、陆云二像页_(陆机).jpg',475,55,145,800,602),
      '陆机，字士衡，吴郡华亭（今上海松江）人，东吴名将陆逊之孙、陆抗之子，西晋太康文坛领袖。吴亡后退居华亭故里闭门苦读十年，太康末与弟陆云同赴洛阳，张华赞为“伐吴之役，利获二俊”。他所撰《文赋》是中国文学批评史上第一篇系统探讨创作灵感、构思与文体特征的理论杰作，提出“诗缘情而绮靡”；传世墨迹《平复帖》乃现存最早的名人书法真迹。303年受成都王司马颖委以重兵，兵败遭谗遇害，临刑叹“华亭鹤唳，岂可复闻乎”。',
      'Grandson of Wu general Lu Xun (261–303 CE), Western Jin’s leading poet and author of the Rhapsody on Literature (Wen Fu) and the Pingfu Tie—China’s oldest surviving signed calligraphic work.',
      '北京故宫博物院镇馆之宝《平复帖》就是陆机写的吗？','正是！陆机亲笔草隶书写的九行八十六字《平复帖》历经一千七百余年流传至今，被誉为“法帖之祖”，也是现存最早有确切作者的中国名人墨迹真迹。','Yes—Lu Ji’s nine-line letter Pingfu Tie in Beijing’s Palace Museum is the oldest surviving authentic calligraphy by a named Chinese master.',
      [[280,'华亭','吴亡归华亭闭门苦读十年','Ten years of study in Huating','东吴灭亡后退居松江故里勤读十年，积蓄深厚辞章底蕴。','Retreated to his family estate in Songjiang for a decade of intense study after Wu fell.'],
       [289,'洛阳','与弟入洛作《文赋》冠绝太康','Entering Luoyang & Wen Fu','与陆云同入洛阳获张华盛赞，撰《文赋》奠定中国文论基石。','Entered Luoyang with Lu Yun and composed his epoch-making Rhapsody on Literature.'],
       [303,'洛阳','河桥兵败临刑叹“华亭鹤唳”','Tragic execution near Luoyang','卷入八王之乱兵败遭孟玖诬害，临终仰叹“华亭鹤唳，岂可复闻乎”。','Falsely accused after a battlefield defeat and executed, famously sighing for the cranes of Huating.']],
      [289,'文','《文赋》与《平复帖》：江南才俊的文学自觉','Wen Fu and Pingfu Tie: awakening of literary art','陆机在《文赋》中第一次把“精骛八极，心游万仞”的创作心理写得丝丝入扣。当他临终怀念起故乡华亭的鹤鸣时，那一声叹息也成了乱世文人最苍凉的绝响。','In Wen Fu Lu Ji mapped the inner flight of creative imagination for the first time; his dying memory of Huating’s cranes remains one of China’s saddest farewells.',wiki('晉書/卷054')],
      ['261年','303年']);
    life('luyun','陆云','Lu Yun','xijin',262,303,'士龙 · 陆清河 · 二陆之一','Western Jin essayist & literary critic, brother of Lu Ji',['陆士龙','陆清河'],
      ['《晋书·陆云传》',wiki('晉書/卷054')],wiki('陸士龍文集'),print('佚名_陆机、陆云二像页_(陆云).jpg',495,85,155,800,623),
      '陆云，字士龙，吴郡华亭人，陆机之弟，与兄并称“二陆”。少时聪颖善辩，与荀隐初次相见即留下“日下荀鸣鹤，云间陆士龙”千古巧对。曾任浚仪令，断案如神、政绩卓著，后迁清河内史。陆云在文学批评上独具慧眼，现存《与兄平原书》三十余通，一改兄长陆机繁缛华丽之风，力倡文章贵在“清省”“自然”，是中国古代书信体文学批评的珍贵文献。303年与兄陆机同罹八王之乱遇害。',
      'Younger brother of Lu Ji (262–303 CE), famed magistrate and critic whose thirty-five surviving letters to his brother championed clarity and naturalness over ornate rhetoric.',
      '“云间”成为上海松江的雅称就和陆云有关吗？','正是！陆云字士龙，在洛阳与荀隐（字鸣鹤）对答“云间陆士龙”，此后“云间”便成了陆氏故里松江华亭流传至今的文化别称。','Yes—his famous repartee “Lu Shilong from amid the clouds (Yunjian)” gave Shanghai’s Songjiang district its enduring poetic name.',
      [[289,'洛阳','与兄入洛留“云间陆士龙”佳对','Arrival in Luoyang','与陆机同赴洛阳，获张华推重，以机敏辩才名动京师。','Accompanied Lu Ji to Luoyang, dazzling the capital with his wit and clarity.'],
       [295,'洛阳','撰《与兄平原书》倡文贵清省','Letters on literary clarity','多次致书陆机探讨写作之道，主张“清省”“意胜”，独树文论新风。','Wrote over thirty critical letters to Lu Ji advocating lucid, restrained prose.',['约295年 · 与兄论书','c. 295; Luoyang']],
       [303,'洛阳','与兄同罹八王之乱遇害','Shared tragedy in 303','陆机遭谗被害，陆云亦受牵连下狱遇害，年仅四十二岁。','Implicated in the conspiracy against Lu Ji and executed alongside him at age forty-two.']],
      [295,'文','《与兄平原书》：崇尚“清省”的文学知音','Letters to Brother Lu Ji: praising clarity over ornament','在追求辞藻堆砌的西晋文坛，陆云敢于坦率给名满天下的兄长提意见，反复强调“文章当贵清省”。这批兄弟通信，是中国最早也最真诚的“写作工作坊”实录。','While Western Jin writers chased ornate diction, Lu Yun candidly urged his famous brother toward clarity and restraint—China’s earliest surviving literary workshop in letters.',wiki('晉書/卷054')],
      ['262年','303年']);

    path('南朝丹青与隋唐经学书脉 · 张僧繇、陆德明、孔颖达与虞世南','Six Dynasties art & Sui–Tang classics (505–648 CE)','张僧繇建康画龙点睛、陆德明著《经典释文》、孔颖达主编《五经正义》、虞世南以六朝书艺入唐成“五绝”，完成南北文脉大合流。','Zhang Sengyou’s dragons, Lu Deming’s philology, Kong Yingda’s Five Classics and Yu Shinan’s calligraphy.');
    life('zhangsengyou','张僧繇','Zhang Sengyou','nanbei',479,547,'梁代画圣 · 画龙点睛 · 凹凸花','Liang dynasty master painter famed for “dotting the dragon’s eyes”',['张画圣'],
      ['《历代名画记》与《续画品》',wiki('歷代名畫記/卷第七')],wiki('梁書'),print('Zhang_Sengyao_(Long_Corridor).JPG',315,25,115,800,350),
      '张僧繇，吴郡吴县（今江苏苏州）人，南朝梁武帝时期最负盛名的宫廷画家，与顾恺之、陆探微、吴道子并称“画家四祖”。曾任武陵王国侍郎、右军将军、吴兴太守。他既吸收西域天竺晕染技法在建康一乘寺绘“凹凸花”产生立体错觉，又创“疏体”笔法以简驭繁，直接启发唐代画圣吴道子。相传他在建康安乐寺壁画四龙不点瞳仁，众人请点之，才点二龙便雷电破壁腾空飞去，“画龙点睛”遂成中华文化最脍炙人口的艺术典故。',
      'Supreme Liang dynasty painter (c. 479–547 CE) who blended Indian shading into Chinese murals, pioneered spare expressive brushwork influencing Wu Daozi, and inspired the idiom “dotting the dragon’s eyes.”',
      '张僧繇的“凹凸花”是什么样的绘画黑科技？','他在建康一乘寺门上用朱砂与青绿作晕染明暗法，远看花纹如同凸起雕饰，走近一摸却是平整墙壁！这种融合西域光影的画法在南北朝丝路交流史上极为珍贵。','At Yicheng Temple in Jiankang, he used red-and-green color shading borrowed via the Silk Road to create flowers that looked three-dimensional from afar yet felt flat to the touch.',
      [[505,'建康','入梁武帝朝绘一乘寺“凹凸花”','3D-shaded flowers in Jiankang','任武陵王国侍郎、直秘阁知画事，融合西域晕染法绘一乘寺凹凸花。','Served Emperor Wu of Liang, astounding viewers with illusionistic shaded murals at Yicheng Temple.',['约505年 · 建康绘壁','c. 505; Jiankang']],
       [520,'建康','安乐寺壁画四龙留“画龙点睛”典故','Dotting the dragon’s eyes','于建康安乐寺壁画龙点睛破壁飞去，开创疏体画风启发吴道子。','Created his legendary dragon murals at Anle Temple, inspiring the idiom of the finishing touch.',['约520年 · 建康安乐寺','c. 520; Anle Temple']],
       [535,'永嘉','出守吴兴等地丹青传世','Later years in Jiangnan','官至吴兴太守、右军将军，所创疏体简笔为唐宋绘画开启新境。','Served as Governor of Wuxing while his streamlined brushwork reshaped later Chinese painting.',['约535年 · 任吴兴太守（标浙地）','c. 535; Zhejiang']]],
      [520,'文','画龙点睛与凹凸花：南北朝的视觉革命','Dotting the dragon’s eyes: a Six Dynasties visual revolution','当佛经与西域画法沿着丝路与海路传入建康，张僧繇既能用明暗晕染造出“远望凹凸、近视乃平”的视觉奇观，又能以极简几笔点出神韵，成为串联顾恺之与吴道子的关键桥梁。','Synthesizing Silk Road shading with spare, electrifying brushwork, Zhang Sengyou bridged Gu Kaizhi and Tang master Wu Daozi.',wiki('歷代名畫記/卷第七')],
      ['约479年','约547年']);
    life('ludeming','陆德明','Lu Deming','tang',550,630,'元朗 · 《经典释文》作者','Sui–Tang philologist who compiled the Jingdian Shiwen',['陆元朗'],
      ['《旧唐书·儒学传》',wiki('舊唐書/卷189上')],wiki('經典釋文'),print('陸德明.jpg',115,245,280,534,800),
      '陆德明，名元朗，以字行，吴县（今江苏苏州）人，历经陈、隋、唐三朝的著名经学家、音韵训诂大师。陈至德元年（583年）起在建康撰写《经典释文》三十卷，博采汉魏六朝二百三十余家古音与异文，系统考释《周易》《尚书》《毛诗》《三礼》《春秋三传》及《老子》《庄子》《尔雅》等十四部典籍。入唐后任秦王府文学馆学士、国子博士，以一书保存了六朝以前濒临失传的语音与经注宝库。',
      'Philologist bridging Chen, Sui and Tang (c. 550–630 CE) whose monumental 30-juan Jingdian Shiwen preserved pre-Tang pronunciations and variant readings from over 230 classical scholars.',
      '为什么研究古汉语语音和古籍校勘都离不开《经典释文》？','汉魏六朝的古注多已亡佚，唯有陆德明在《经典释文》里用反切逐字记下了两百多位前代学者的读音与异本，让后世能精准复原中古汉语与先秦两汉经文原貌。','Because hundreds of Han–Six Dynasties commentaries vanished, Lu Deming’s fanqie pronunciations and textual variants remain the indispensable key to Middle Chinese and early classical editions.',
      [[583,'建康','陈至德年间起草《经典释文》','Drafting Jingdian Shiwen','在建康开始编纂三十卷《经典释文》，汇聚汉魏六朝二百余家音义。','Began compiling his 30-juan philological encyclopedia in Jiankang.'],
       [608,'长安','入隋任国子助教与鲁达辩经','Debating classics in Sui Chang’an','隋炀帝诏集天下名儒辩难，陆德明折服群儒，声名震动关中。','Out-debated rival scholars summoned by Emperor Yang of Sui in Chang’an.',['约608年 · 长安辩经','c. 608; Chang’an']],
       [626,'长安','入秦王府文学馆任国子博士','Tang Imperial Academy','入唐为李世民文学馆学士、国子博士，约630年卒于长安。','Served in Li Shimin’s literary academy and the Tang Imperial Academy before passing around 630.']],
      [583,'文','《经典释文》：替两百位失传学者留住声音的“古音博物馆”','Jingdian Shiwen: a museum of vanished classical voices','王朝更迭之际，简牍与抄本最易化为灰烬。陆德明在陈隋易代的动荡里静心写下三十卷《经典释文》，把两百多位汉魏六朝学者的读音和批注，完整打包送进了盛唐书库。','Amid dynastic upheaval, Lu Deming patiently recorded the readings of over 230 earlier scholars, handing Tang China an irreplaceable archive of antiquity.',wiki('舊唐書/卷189上')],
      ['约550年','约630年']);
    life('kongyingda','孔颖达','Kong Yingda','tang',574,648,'仲达 · 《五经正义》主编','Tang chief editor of the Five Classics Zhengyi & Confucius descendant',['孔仲达'],
      ['《旧唐书·孔颖达传》',wiki('舊唐書/卷73')],wiki('五經正義'),print('Kong_Yingda.jpg',135,235,310,577,800),
      '孔颖达，字仲达，冀州衡水（今河北衡水）人，孔子三十二世孙，隋唐之际最伟大的经学家。少聪敏，八岁日诵千言，隋大业初明经高第。入唐后任秦王府文学馆学士、国子祭酒，直言敢谏。唐太宗为结束魏晋南北朝以来南北经学分裂局面，诏命孔颖达主持编修《五经正义》（涵盖《周易》《尚书》《毛诗》《礼记》《左传》），融合南学清通与北学朴实，颁行天下作为科举取士官方标准，影响中国学术与科举制度逾千年。',
      'Thirty-second-generation descendant of Confucius (574–648 CE) who directed Emperor Taizong’s monumental Five Classics Zhengyi, unifying northern and southern classical traditions for a millennium of civil exams.',
      '《五经正义》是如何统一南北朝分裂三百年的学术的？','南北朝时期“南人约简、北学深芜”，各地经注互不统一。孔颖达率颜师古等学者博采众长定为官方“疏”本，既统一了科举标准，也完成了大唐文化上的真正一统。','Northern and southern commentaries had diverged for three centuries; Kong Yingda’s official sub-commentaries harmonized both traditions as the standard curriculum for Tang–Song examinations.',
      [[605,'洛阳','隋大业初明经高第名动洛阳','Passing Sui examinations','隋炀帝大业初举明经高第，与天下老儒辩经屡占上风。','Passed the Sui classical exams with distinction and impressed senior scholars in Luoyang.'],
       [638,'长安','奉诏主持编修《五经正义》','Directing the Five Classics Zhengyi','唐太宗命孔颖达总领诸儒撰成《五经正义》一百八十卷，颁行天下。','Led Tang scholars in compiling the 180-juan official commentary on the Five Classics.'],
       [648,'长安','官至国子祭酒病逝陪葬昭陵','Passing & burial at Zhaoling','贞观二十二年卒，年七十五，太宗赐陪葬昭陵，图绘凌烟阁。','Died at seventy-five in 648 and was honored with burial beside Emperor Taizong’s Zhaoling mausoleum.']],
      [638,'政','《五经正义》：大唐文化一统的基石','The Five Classics Zhengyi: cultural unification of the Tang','武力统一山河只需要一次渡江，统一思想与学术却需要一代大儒的定力。孔颖达主编的《五经正义》，把分裂三百年的南学与北学融为一体，铸就了科举时代千年的经典底本。','Military conquest could reunite the map in a season, but Kong Yingda’s Five Classics Zhengyi reunited China’s intellectual world for a thousand years.',wiki('舊唐書/卷73')],
      ['574年','648年']);
    life('yushinan','虞世南','Yu Shinan','tang',558,638,'伯施 · 初唐四大书家 · 凌烟阁功臣','Calligrapher, scholar & Tang statesman bridging Six Dynasties and Tang',['虞伯施','虞永兴'],
      ['《旧唐书·虞世南传》',wiki('舊唐書/卷72')],wiki('北堂書鈔'),print("Chinese_-_The_Twenty-Four_Ministers_of_the_Tang_-T'ang-_Dynasty_Emperor_Taizong_-T'ai-Tsung-_-_Walters_3557_-_Yu_Shinan.jpg",200,65,160,533,800),
      '虞世南，字伯施，越州余姚（今浙江余姚）人，历经陈、隋、唐三朝的杰出书法家、文学家与政治家。早年师从王羲之七世孙智永禅师学书，尽得“二王”笔法神韵；隋代任秘书郎编纂著名类书《北堂书钞》。入唐后深得唐太宗礼重，任弘文馆学士、秘书监，屡以忠直进谏，太宗赞其兼具德行、忠直、博学、文辞、书翰“五绝”。其楷书《孔子庙堂碑》外柔内刚、温润典雅，与欧阳询、褚遂良、薛稷并称“初唐四大书家”，图绘凌烟阁。',
      'Scholar, statesman and one of the Four Great Calligraphers of Early Tang (558–638 CE) who studied Wang Xizhi’s script under monk Zhiyong, compiled the Beitang Shuchao, and served Emperor Taizong.',
      '唐太宗称赞虞世南的“五绝”是指哪五项？','《旧唐书》载唐太宗亲口说：“虞世南一人，遂兼五绝：一曰德行，二曰忠直，三曰博学，四曰文辞，五曰书翰。”去世后太宗叹息“钟子期死，伯牙不复鼓琴”。','Emperor Taizong praised him for five supreme virtues: moral integrity, loyal candor, broad learning, literary prose, and calligraphy.',
      [[589,'建康','江南师承智永陈亡后北上入隋','From Jiangnan to Sui','早年于江南随智永习王羲之书艺，陈亡后随兄虞世基北上入隋。','Mastered Wang Xizhi’s calligraphy under monk Zhiyong in the south before entering Sui service.'],
       [608,'长安','隋秘书郎任内编成《北堂书钞》','Compiling Beitang Shuchao','在长安秘书省十年不迁，潜心抄录古籍编成现存最早大型类书之一《北堂书钞》。','Spent a quiet decade in the Sui imperial library compiling the encyclopedia Beitang Shuchao.',['约608年 · 长安编类书','c. 608; Chang’an']],
       [630,'长安','书《孔子庙堂碑》辅政贞观','Temple of Confucius Stele & Tang court','贞观间书《孔子庙堂碑》成楷书典范，638年卒，配享凌烟阁。','Brushed his iconic Temple of Confucius Stele in Tang Chang’an and was honored in Lingyan Pavilion.']],
      [630,'文','《孔子庙堂碑》与“五绝”：把六朝风雅带入盛唐的人','The Temple of Confucius Stele: carrying Six Dynasties grace into Tang','在虞世南柔润而骨力内含的楷书里，我们看见的不仅是王羲之一脉的笔法传承，更是一位历经陈、隋、唐三朝的江南老臣，把三百年六朝文雅平稳渡入大唐盛世的历史身影。','In Yu Shinan’s poised, luminous regular script, three centuries of Six Dynasties elegance flowed seamlessly into the golden age of the Tang.',wiki('舊唐書/卷72')],
      ['558年','638年']);

    path('大隋一统与凌烟阁开国名将 · 韩擒虎、秦琼、尉迟恭与李勣','Sui unification & Tang Lingyan Pavilion generals (589–668 CE)','韩擒虎夜渡长江平陈一统，秦琼、尉迟恭血战建唐成千古门神，李勣两代平突厥灭高句丽，共筑隋唐雄浑武功。','Han Qinhu’s 589 unification alongside Tang founding heroes Qin Qiong, Yuchi Gong and Li Ji.');
    life('hanqinhu','韩擒虎','Han Qinhu','sui',538,592,'子通 · 隋平陈先锋大将','Sui vanguard general who captured Jiankang in 589',['韩擒','韩子通'],
      ['《隋书·韩擒虎传》',wiki('隋書/卷52')],wiki('北史/卷068'),print('明人画韩擒虎像图轴.png',215,175,260,691,800),
      '韩擒虎，原名擒豹，字子通，河南东垣（今河南新安）人，北周至隋朝开国名将，亦是唐初战神李靖之舅父。容貌魁岸、胆略过人，隋文帝杨坚筹划灭陈时委以庐州总管重任。开皇九年（589年）正月，韩擒虎与贺若弼分道渡江，亲率五百精骑夜袭采石矶、直抵建康朱雀门，陈军望风披靡，遂率先入城俘获陈后主，一举终结自西晋永嘉以来近三百年的南北分裂。以功进位上柱国，592年病逝，后世民间崇为“阎罗王”。',
      'Vanguard Sui general and uncle of Tang strategist Li Jing (538–592 CE) who led five hundred horsemen across the Yangtze in 589 CE to capture Jiankang and end three centuries of Chinese division.',
      '唐朝“军神”李靖竟然是韩擒虎的外甥？','正是！《隋书》与《旧唐书》均载韩擒虎每与少年外甥李靖论兵，便抚掌赞叹“可与论孙、吴之术者，惟斯人矣”，一门舅甥串联起隋唐两代军事巅峰。','Yes—Han Qinhu mentored his young nephew Li Jing in military strategy, declaring him the only man worthy of discussing Sunzi and Wu Qi.',
      [[581,'寿春','出任庐州总管筹划渡江平陈','Commanding the Huai frontier','隋文帝委以庐州总管镇守江淮，整军备船谋划灭陈。','Appointed commander along the Huai River to prepare the crossing of the Yangtze.'],
       [589,'建康','夜渡采石矶攻入建康俘陈后主','Capturing Jiankang & reunifying China','正月率五百精骑夜袭采石，直破建康朱雀门俘陈后主，南北终归于一统。','Led 500 elite cavalry across Caishi to seize Jiankang, ending nearly 300 years of division.'],
       [592,'长安','位列上柱国论兵教甥病逝长安','Honored in Chang’an','进位上柱国，常与外甥李靖切磋孙吴兵法，开皇十二年卒于长安。','Honored in Chang’an, where he mentored nephew Li Jing before passing in 592.']],
      [589,'史','五百精骑入朱雀门：终结三百年南北分裂的一夜','Five hundred riders at Vermilion Bird Gate: ending three centuries of division','从311年永嘉南渡到589年韩擒虎勒马建康朱雀门，华夏大地整整分裂了二百七十八年。这一场干净利落的渡江奇袭，不仅没有焚毁六朝名城，更替即将到来的大唐铺好了统一山河的基石。','After 278 years of north–south division, Han Qinhu’s swift night crossing took Jiankang almost bloodlessly, laying the unified foundation for the Tang dynasty.',wiki('隋書/卷52')],
      ['538年','592年']);
    life('qinqiong','秦琼','Qin Qiong','tang',571,638,'叔宝 · 翼国公 · 凌烟阁功臣','Tang founding general & folk door god famed for courage',['秦叔宝'],
      ['《旧唐书·秦叔宝传》',wiki('舊唐書/卷68')],wiki('新唐書/卷089'),print("Chinese_-_The_Twenty-Four_Ministers_of_the_Tang_-T'ang-_Dynasty_Emperor_Taizong_-T'ai-Tsung-_-_Walters_3557_-_Qin_Shubao.jpg",130,175,165,464,800),
      '秦琼，字叔宝，齐州历城（今山东济南）人，隋末唐初著名骁将，凌烟阁二十四功臣之一。原为隋将张须陀部下，后归李密瓦岗军，武德二年（619年）与程咬金等归唐入秦王李世民麾下。他每战必冲锋陷阵，在美良川破尉迟敬德、虎牢关大破窦建德与王世充，常于万众之中取敌将首级，全身伤痕累累，曾自叹“吾少长戎马，所经二百余阵，屡中重疮，计吾前后出血亦数斛矣”。封胡国公，死后陪葬昭陵，与尉迟恭并尊为中华门神。',
      'Fearless Tang founding general from Jinan (c. 571–638 CE) who fought over two hundred battles under Li Shimin, earned a portrait in Lingyan Pavilion, and became one of China’s twin Door Gods.',
      '秦琼和尉迟恭为什么会成为中国人家门上的“门神”？','《西游记》与民间传说称唐太宗晚年夜梦鬼魅，秦琼与尉迟恭披甲执鞭守于宫门，太宗遂命画工绘二人戎装像贴于朱门；这一民俗背后，正是百姓对两位开国猛将忠勇护国的敬仰。','Folklore says the two generals stood guard outside Emperor Taizong’s palace door to ward off nightmares, inspiring the enduring New Year custom of pasting their portraits on household gates.',
      [[619,'洛阳','脱离王世充归唐从李世民征战','Joining Li Shimin','在洛阳阵前与程咬金策马归唐，成为李世民最信赖的锋矢大将。','Defected to Li Shimin near Luoyang and became his premier vanguard commander.'],
       [621,'洛阳','虎牢关破窦建德平定洛阳','Victory at Hulao Pass','随李世民在洛阳、虎牢关连破王世充与窦建德，奠定大唐统一大局。','Helped crush Dou Jiande and Wang Shichong at Hulao Pass to secure Tang dominance.'],
       [638,'长安','身经二百余阵病逝陪葬昭陵','Passing in Chang’an','贞观十二年因旧伤复发卒，太宗命于昭陵前琢石人马以旌战功。','Died in 638 from battle wounds and was honored with stone statues at Zhaoling.']],
      [621,'史','二百余阵与数斛热血：从历城捕快到中华门神','Two hundred battles: from Jinan constable to China’s Door God','史书里的秦琼没有评书里的神化光环，却比传说更令人动容：他每次受命“夺敌骁将”，便单骑直冲敌阵。千百年来贴在万家门扉上的门神画，护佑的正是那份一诺千金的忠勇。','The real Qin Qiong needed no legend—riding alone into enemy ranks across two hundred battles, he earned his eternal place guarding Chinese doorways.',wiki('舊唐書/卷68')],
      ['约571年','638年']);
    life('yuchigong','尉迟恭','Yuchi Gong','tang',585,658,'敬德 · 鄂国公 · 凌烟阁功臣','Tang general who saved Li Shimin & co-guardian Door God',['尉迟敬德'],
      ['《旧唐书·尉迟敬德传》',wiki('舊唐書/卷68')],wiki('新唐書/卷089'),print('清殿藏本尉迟敬德像.jpg',95,125,430,565,800),
      '尉迟恭，字敬德，朔州善阳（今山西朔州）人，唐朝开国名将，位列凌烟阁二十四功臣第七。早年为打铁匠出身，骁勇绝伦、善避长槊兼能反夺敌槊。武德三年（620年）降唐归李世民，在洛阳榆窠单骑救李世民于单雄信枪下，虎牢关之战大放异彩。武德九年（626年）玄武门之变中射杀李元吉、入宫护卫高祖，立下定鼎首功。封鄂国公，晚年清静自守、不交权贵，享寿七十四岁善终，与秦琼并称中华门神。',
      'Blacksmith-turned-cavalry hero from Shuozhou (585–658 CE) who rescued Li Shimin in battle, played a decisive role at Xuanwu Gate, and retired peacefully as Duke of E.',
      '历史上的尉迟敬德真的能空手夺敌人的长矛吗？','《旧唐书》明文记载他“善解避槊，每单骑入贼阵，贼槊攒刺，终不能伤，又能夺取贼槊，还以刺之”——这种近乎传奇的马战绝技，竟是正史实录！','The Old Book of Tang explicitly records that he could dodge incoming lances on horseback, snatch them from enemy hands, and strike back with their own weapons.',
      [[620,'晋阳','介休降唐归入秦王李世民麾下','Joining Li Shimin in Shanxi','原属刘武周部，兵败降唐后获李世民推心置腹重用，从此誓死效忠。','Surrendered in Shanxi and earned Li Shimin’s absolute trust.',['620年 · 介休降唐（标并州）','620; Shanxi']],
       [626,'长安','玄武门定鼎立首功封吴国公','Xuanwu Gate incident','武德九年玄武门之变中果断射杀李元吉、奏报高祖，助李世民即位。','Played the decisive role at Xuanwu Gate securing Li Shimin’s succession.'],
       [658,'长安','晚年闭门谢客七十四岁善终','Peaceful passing at 74','晚年笃信清静、十六年不与外人交通，显庆三年善终陪葬昭陵。','Lived quietly in retirement for sixteen years and passed peacefully at seventy-four.']],
      [626,'史','单骑夺槊与晚年知退：尉迟敬德的勇与智','Snatching lances and knowing when to step back','沙场上他是万夫莫当的铁骑猛将，功成名就后却懂得闭门谢客、不结朋党，在功臣多难善终的帝王家得以享年七十四岁高寿，这份知进退的智慧丝毫不逊于他的武勇。','Unstoppable on horseback yet wise enough to retire from court politics for sixteen quiet years, Yuchi Gong showed prudence equal to his valor.',wiki('舊唐書/卷68')],
      ['585年','658年']);
    life('liji','李勣','Li Ji','tang',594,669,'懋功 · 英国公 · 凌烟阁名将','Tang military commander who defeated Eastern Turks & Goguryeo',['徐世勣','徐懋功'],
      ['《旧唐书·李勣传》',wiki('舊唐書/卷67')],wiki('新唐書/卷093'),print('李勣.png',115,175,415,577,800),
      '李勣，原名徐世勣，字懋功，曹州离狐（今山东东明）人，唐初杰出军事家，与李靖并称大唐开国双璧。少年投身瓦岗军，归唐时坚持先以旧主李密名义献地，获唐高祖赞为“纯臣”，赐姓李氏。他镇守并州十六年令突厥不敢南牧，629年与李靖分道北伐灭东突厥，641年破薛延陀。唐高宗总章元年（668年），年逾七旬的李勣作为辽东道行军大总管统军攻克平壤、灭高句丽，将大唐东北疆域推向顶峰，次年病逝陪葬昭陵。',
      'Master Tang strategist (594–669 CE), originally Xu Shiji, honored as a “pure minister” by Emperor Gaozu, who co-destroyed the Eastern Turkic Khaganate in 630 and conquered Goguryeo at age seventy-four.',
      '评书《说唐》里足智多谋的“徐茂公”原型就是李勣吗？','正是！史书上的李勣既能运筹帷幄、以德服人，又能亲披铠甲七十四岁远征平壤，而且一生战功赫赫却从不居功自傲，唐太宗盛赞他镇守并州胜过长城。','Yes—the famous folk strategist “Xu Maogong” is based on Li Ji, whose sixteen-year defense of Taiyuan Emperor Taizong praised as stronger than the Great Wall.',
      [[619,'洛阳','以李密名义献地归唐获赐国姓','Loyal submission to Tang','不趁旧主李密之危邀功，令使者以李密名义献十郡，唐高祖大喜赐姓李。','Submitted ten commanderies in his former lord’s name, earning the imperial surname Li.'],
       [630,'晋阳','镇守并州十六年协李靖灭东突厥','Guarding Taiyuan & defeating Eastern Turks','与李靖分道北伐大破东突厥，长期镇守并州十六年令边塞安宁。','Co-led the victory over the Eastern Turks and guarded Shanxi for sixteen years.'],
       [668,'长安','七十四岁统军平高句丽次年病逝','Conquering Goguryeo & passing','总章元年攻克平壤平定高句丽，凯旋长安献俘太庙，次年卒陪葬昭陵。','Captured Pyongyang at seventy-four in 668 and returned in triumph to Chang’an before passing in 669.']],
      [630,'史','胜过长城的十六年镇守：大唐双璧李勣','Sixteen years stronger than the Great Wall: Li Ji','从十七岁投身瓦岗到七十四岁攻克平壤，李勣横跨高祖、太宗、高宗三朝，五十余年军旅生涯鲜有败绩。他把兵法、仁义与克制融为一体，撑起了初唐最辽阔的疆域。','Across fifty years of campaigns under three emperors, Li Ji combined strategic brilliance with loyalty and restraint, expanding the Tang to its northeastern zenith.',wiki('舊唐書/卷67')],
      ['594年','669年']);
  }

  // XXXII. 大唐诗星与盛世艺海补遗 (13 figures -> 549 figures; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,tangshi:true,
    title:['大唐诗星与盛世艺海补遗','Tang poets, astronomers, calligraphy & Jianzhen']});
  Object.assign(places,{
    南昌:['Nanchang (Hongzhou), Jiangxi',115.88,28.68],扬州:['Yangzhou, Jiangsu',119.43,32.40],
    幽州:['Youzhou (Beijing)',116.40,39.90],龙标:['Longbiao (Hongjiang), Hunan',109.83,27.21],
    苏州:['Suzhou, Jiangsu',120.62,31.30],江宁:['Jiangning (Nanjing), Jiangsu',118.80,32.06]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('初唐四杰与诗风革新 · 王勃、卢照邻、骆宾王与陈子昂','Early Tang Four Paragons & Chen Zi’ang (666–696 CE)','王勃洪州挥毫《滕王阁序》、卢照邻《长安古意》、骆宾王讨武檄文、陈子昂登幽州台高歌，共同拉开盛唐诗歌序幕。','Wang Bo, Lu Zhaolin, Luo Binwang and Chen Zi’ang—the trailblazers of Tang poetry.');
    life('wangbo','王勃','Wang Bo','tang',650,676,'子安 · 初唐四杰之首 · 《滕王阁序》','Foremost of the Four Paragons of Early Tang & author of Tengwang Pavilion Preface',['王子安'],
      ['《旧唐书·文苑传》',wiki('舊唐書/卷190上')],wiki('滕王閣序'),print('Wang_Bo.jpg',210,35,165,533,800),
      '王勃，字子安，绛州龙门（今山西河津）人，隋末大儒王通之孙，位列“初唐四杰”之首。六岁善文辞，十六岁应幽素科及第，早年作《送杜少府之任蜀州》写下“海内存知己，天涯若比邻”，一扫离别悲戚。后因《檄英王鸡》触怒唐高宗被逐出长安，远游蜀中。上元二年（675年）南下交趾省父，途经洪州滕王阁重阳宴会，即席一挥而就千古骈文绝唱《滕王阁序》，“落霞与孤鹜齐飞，秋水共长天一色”惊艳四座。次年渡海溺水惊悸而卒，年仅二十七岁。',
      'Prodigy and foremost of the Four Paragons of Early Tang (650–676 CE), immortalized for his 675 CE Preface to Tengwang Pavilion and the timeless farewell line “A true friend makes the ends of the earth feel near.”',
      '《滕王阁序》真是王勃在宴会上当场写出来的吗？','《唐摭言》记载洪州都督阎伯屿本想让女婿炫耀宿构之作，礼节性递纸笔给宾客，不料二十六岁的王勃欣然接笔，写到“落霞与孤鹜齐飞，秋水共长天一色”时阎公拍案惊呼“此真天才，当垂不朽”。','According to Tang accounts, Governor Yan planned to showcase his son-in-law’s prepared essay until young Wang Bo accepted the brush and improvised lines so breathtaking the host hailed him as an immortal genius.',
      [[666,'长安','少年及第作《送杜少府之任蜀州》','Early fame in Chang’an','弱冠登第居长安，以“海内存知己，天涯若比邻”开启初唐清朗新风。','Won early distinction in Chang’an and revolutionized farewell poetry with luminous optimism.'],
       [675,'南昌','洪州滕王阁即席写就《滕王阁序》','Preface to Tengwang Pavilion','省父南下途经洪州，重阳宴上挥毫成《滕王阁序》，名震千古。','Improvised his immortal Preface to Tengwang Pavilion during a Double Ninth banquet in Nanchang.'],
       [676,'广州','渡海省父溺水惊悸早逝','Tragic early death at sea','南赴交趾省父途经南海溺水惊悸而逝，年仅二十七岁（标广州南海道）。','Drowned en route across the South China Sea to visit his father, aged just twenty-six.',['676年 · 渡海早逝（标南海道广州）','676; South China Sea route']]],
      [675,'文','《滕王阁序》：二十六岁的盛唐先声','Preface to Tengwang Pavilion: prelude to the High Tang','二十七岁的短暂一生，却留下了“海内存知己，天涯若比邻”“落霞与孤鹜齐飞，秋水共长天一色”“老当益壮，宁移白首之心”等无数照亮千年的金句。王勃用流星般的才情，替大唐推开了盛世之门。','In just twenty-six years, Wang Bo left more immortal lines than most poets in a lifetime, throwing open the doors to the High Tang.',wiki('滕王閣序')],
      ['650年','676年']);
    life('luzhaolin','卢照邻','Lu Zhaolin','tang',636,689,'升之 · 幽忧子 · 初唐四杰','Early Tang poet famed for grand seven-character ballads',['卢升之','幽忧子'],
      ['《旧唐书·文苑传》',wiki('舊唐書/卷190上')],wiki('長安古意'),print('Lu_Chaolin.jpg',275,15,175,608,800),
      '卢照邻，字升之，自号幽忧子，幽州范阳（今河北涿州）人，“初唐四杰”之一。少从曹宪、王义方受学，博通典籍。曾任邓王府典签、益州新都尉，作七言长篇歌行《长安古意》，以“得成比目何辞死，愿作鸳鸯不羡仙”写尽长安繁华与沧桑，把初唐七言歌行推向成熟。中年染严重风疾，手足挛废，虽师从药王孙思邈求医仍久治不愈，作《释疾文》《五悲文》抒发苦痛，最终在洛阳具茨山下自投颍水而死。',
      'One of the Four Paragons of Early Tang (c. 636–689 CE) whose sweeping ballad Ancient Airs of Chang’an perfected Tang heptasyllabic song verse before debilitating illness ended his life.',
      '“只羡鸳鸯不羡仙”的源头就是卢照邻吗？','正是！他名篇《长安古意》里的“得成比目何辞死，愿作鸳鸯不羡仙”，不仅词采流丽，更在繁华帝都的浮沉里写出了普通人的真挚深情。','Yes—his famous couplet preferring love as mandarin ducks over immortality comes directly from Ancient Airs of Chang’an.',
      [[666,'长安','作《长安古意》奠基七言歌行','Ancient Airs of Chang’an','以瑰丽长篇七言歌行描绘帝都繁华与世态炎凉，震动初唐诗坛。','Wrote Ancient Airs of Chang’an, bringing seven-character song ballads to full maturity.',['约666年 · 长安作歌行','c. 666; Chang’an']],
       [670,'成都','出任益州新都尉游历巴蜀','Magistrate in Sichuan','入蜀任新都尉，留下大量写景抒怀名篇，后因风疾辞官。','Served as magistrate in Xindu near Chengdu before chronic illness forced his retirement.',['约670年 · 蜀中新都','c. 670; Sichuan']],
       [689,'洛阳','久病难愈自投颍水辞世','Final years near Luoyang','归卧洛阳具茨山下，曾求医于药王孙思邈未愈，终投颍水而逝。','Sought treatment from Sun Simiao before ending his suffering in the Ying River near Luoyang.',['约689年 · 卒于颍水（标洛阳）','c. 689; near Luoyang']]],
      [666,'文','《长安古意》：初唐七言歌行的华美破晓','Ancient Airs of Chang’an: dawn of the Tang ballad','在律诗尚未完全定型的初唐，卢照邻用一气呵成的《长安古意》撑起了七言歌行的宏大格局。尽管后半生饱受病痛折磨，他的诗句却始终闪烁着盛唐前夜最炽热的青春光彩。','Before regulated verse matured, Lu Zhaolin’s sweeping ballad captured the dazzling pulse and pathos of imperial Chang’an.',wiki('舊唐書/卷190上')],
      ['约636年','约689年']);
    life('luobinwang','骆宾王','Luo Binwang','tang',626,684,'观光 · 初唐四杰 · 《咏鹅》与讨武檄文','Early Tang poet famed for Ode to the Goose & his anti-Wu manifesto',['骆临海'],
      ['《旧唐书·文苑传》',wiki('舊唐書/卷190上')],wiki('代李敬業傳檄天下文'),print('Luo_Binwang.jpg',80,5,165,402,800),
      '骆宾王，字观光，婺州义乌（今浙江义乌）人，“初唐四杰”之一。七岁能赋《咏鹅》，“白毛浮绿水，红掌拨清波”成为中国人启蒙第一诗。他早年从军西域边塞，写下慷慨雄浑的边塞诗，后因直言讽政屡遭贬谪，下狱作《在狱咏蝉》以高洁自喻。光宅元年（684年）徐敬业在扬州起兵讨伐武则天，骆宾王任府属草拟《代李敬业传檄天下文》，声情激越、字字珠玑，连武则天读后也叹息“宰相安得失此人”。兵败后不知所终，相传削发隐于杭州灵隐寺。',
      'One of the Four Paragons of Early Tang (c. 626–684 CE), author of the childhood classic Ode to the Goose and the electrifying 684 manifesto against Empress Wu Zetian.',
      '七岁写《咏鹅》的顽童，后来竟然写出了震动武则天的讨伐檄文？','正是同一个人！武则天读到“一抔之土未干，六尺之孤何托”时悚然动容，斥责宰相居然让这样的奇才流落民间。','Yes—the seven-year-old prodigy who wrote Ode to the Goose grew into the fiery stylist whose anti-Wu manifesto made Empress Wu rebuke her ministers for letting such genius slip away.',
      [[678,'长安','直言下狱作《在狱咏蝉》','Imprisoned in Chang’an','任长安主簿、侍御史，因上疏言事遭诬下狱，作《在狱咏蝉》自明清白。','Imprisoned after outspoken memorials in Chang’an, where he wrote Singing of a Cicada in Prison.'],
       [683,'永嘉','贬任临海丞弃官南游','Exile to Linhai','由长安贬为临海丞，郁郁辞官漫游江浙（标浙东）。','Demoted to Zhejiang’s Linhai before resigning in disillusionment.',['683年 · 临海丞（标浙东）','683; Zhejiang']],
       [684,'扬州','扬州草《讨武曌檄》兵败不知所终','Yangzhou manifesto & disappearance','辅徐敬业扬州起兵，草拟传世檄文惊动朝野，兵败后下落成谜。','Penned his immortal manifesto in Yangzhou and vanished after the rebellion’s defeat.']],
      [684,'文','从七岁《咏鹅》到扬州讨武檄：初唐最锋利的笔','From Ode to the Goose to the Yangzhou manifesto','一边是童真清澈的“鹅、鹅、鹅”，一边是雷霆万钧的“试看今日之域中，竟是谁家之天下”。骆宾王把初唐骈文的声律力量发挥到极致，也用一生写出了寒门才子的孤傲与担当。','From playful childhood verse to thunderous political rhetoric, Luo Binwang pushed early Tang prose to electric heights.',wiki('舊唐書/卷190上')],
      ['约626年','约684年']);
    life('chenziang','陈子昂','Chen Zi’ang','tang',661,702,'伯玉 · 诗骨 · 《登幽州台歌》','Early Tang poetic reformer & author of Song on Ascending Youzhou Terrace',['陈伯玉','陈拾遗'],
      ['《旧唐书·文苑传》',wiki('舊唐書/卷190上')],wiki('登幽州臺歌'),print("Tang_dynasty_poet_Chen_Zi'ang.jpg",265,445,140,567,800),
      '陈子昂，字伯玉，梓州射洪（今四川射洪）人，初唐诗歌革新的旗帜人物。少时豪侠任气，后折节读书，在长安以千金买胡琴当众碎之赠诗文，一日名震京师。武则天朝任麟台正字、右拾遗，屡上直言政疏。他猛烈批判齐梁以来彩丽竞繁、兴寄都绝的靡丽诗风，在《修竹篇序》中倡导“汉魏风骨”，所作《感遇》三十八首气象高古。万岁通天元年（696年）随军北征契丹，建言不被采纳，遂登幽州台赋《登幽州台歌》，二十二字震古烁今。后归乡遭县令段简诬害冤死狱中。',
      'Champion of early Tang poetic renewal (661–702 CE) who rejected courtly ornament for Han–Wei vigor and wrote the twenty-two-character masterpiece Song on Ascending Youzhou Terrace.',
      '陈子昂“碎琴扬名”的营销奇招是真的吗？','《独异志》记载他初到长安无人识其诗文，遂出百万钱买下胡琴邀名流共赏，当众摔琴分赠诗卷，瞬间轰动京城；而他真正赢得杜甫、韩愈千古敬仰的，还是横扫浮华的“汉魏风骨”。','Tang anecdotes tell how he smashed a costly lute in Chang’an to draw attention to his poems, yet his lasting fame rests on sweeping away courtly fluff to ignite High Tang poetry.',
      [[684,'长安','登进士第任右拾遗倡“汉魏风骨”','Advocating Han–Wei vigor','上书论政获武则天赏识，作《感遇》三十八首推动唐诗革新。','Won Empress Wu’s notice in Chang’an and championed plainspoken Han–Wei poetic vigor.'],
       [696,'幽州','北征契丹登幽州台作《登幽州台歌》','Song on Ascending Youzhou Terrace','随武攸宜出征契丹，策谋不用，登古蓟北燕昭王黄金台写下千古绝唱。','On the northern campaign, climbed Youzhou Terrace and composed his immortal twenty-two-character lament.'],
       [702,'成都','归乡射洪遭县令诬害冤死狱中','Tragic death in Sichuan','辞官归梓州射洪，遭贪官段简构陷下狱惨死，年仅四十二（标蜀地）。','Framed and killed in prison in Sichuan at age forty-two.',['702年 · 卒于射洪狱（标蜀地）','702; Sichuan']]],
      [696,'文','《登幽州台歌》：二十二字撑开盛唐宇宙感','Ascending Youzhou Terrace: twenty-two characters of cosmic solitude','“前不见古人，后不见来者。念天地之悠悠，独怆然而涕下。”陈子昂站在荒凉的幽州古台上，第一次把个体孤独直接放进了苍茫无限的时空宇宙之中，盛唐诗歌从此有了气象万千的灵魂。','In twenty-two unadorned characters atop Youzhou Terrace, Chen Zi’ang placed lone human grief against infinite time and space, awakening the soul of High Tang verse.',wiki('舊唐書/卷190上')],
      ['661年','702年']);

    path('盛唐诗星与天文学僧 · 贺知章、孟浩然、王昌龄与一行','High Tang poets & astronomer monk Yixing (724–748 CE)','贺知章金龟换酒识李白、孟浩然鹿门写春晓、王昌龄芙蓉楼冰心玉壶、高僧一行首次实测地球子午线，尽显开元盛世的诗心与格致。','He Zhizhang, Meng Haoran, Wang Changling and astronomer Yixing—the poetic and scientific brilliance of High Tang.');
    life('hezhizhang','贺知章','He Zhizhang','tang',659,744,'季真 · 四明狂客 · 《回乡偶书》','High Tang poet, calligrapher & discoverer of Li Bai',['贺季真','四明狂客'],
      ['《旧唐书·文苑传》',wiki('舊唐書/卷190中')],wiki('回鄉偶書'),print('四明人鑑·唐祕書監禮部尚書賀公知章.png',240,275,180,562,800),
      '贺知章，字季真，晚号四明狂客，越州永兴（今浙江杭州萧山）人，盛唐著名诗人、书法家，也是杜甫笔下“饮中八仙”之首。证圣元年（695年）状元及第，官至礼部侍郎、秘书监。他性格旷达豪放、善草书，在长安初见李白《蜀道难》便拍案惊叹为“谪仙人”，解下官佩金龟换酒共饮。天宝三载（744年）八十六岁高龄辞官归越州镜湖，唐玄宗亲赋诗饯行、百官祖道；归乡后写下妇孺皆诵的《回乡偶书》与《咏柳》，不久仙逝。',
      'Joyous High Tang poet, calligrapher and top exam laureate (659–744 CE) who hailed Li Bai as a “banished immortal,” traded his golden badge for wine, and wrote Coming Home at eighty-six.',
      '“儿童相见不相识，笑问客从何处来”是贺知章多少岁写的？','天宝三载（744年），八十六岁的贺知章告别长安官场回到阔别五十余年的故乡越州镜湖，满头白发却乡音未改，写下《回乡偶书》二首，成为中国人最温柔的乡愁记忆。','He wrote Coming Home at age eighty-six upon returning to Shaoxing after more than fifty years in the capital.',
      [[695,'长安','证圣元年进士状元步入仕途','Top exam laureate','年三十七登进士第，历任太常博士、礼部侍郎、秘书监，善草隶。','Topped the imperial examinations and rose to Director of the Palace Library in Chang’an.'],
       [742,'长安','初见李白呼“谪仙人”金龟换酒','Discovering Li Bai','读李白《蜀道难》惊为天人，解金龟换酒共饮，促成李白供奉翰林。','Hailed young Li Bai as a “banished immortal” and traded his golden turtle insignia for wine.'],
       [744,'会稽','八十六岁辞官归镜湖作《回乡偶书》','Returning home at 86','玄宗赐镜湖一曲归老，作《回乡偶书》“少小离家老大回”，同年卒。','Retired to Shaoxing’s Mirror Lake with imperial honors and wrote Coming Home before passing that year.']],
      [744,'文','《回乡偶书》与金龟换酒：盛唐最可爱的老顽童','Coming Home & golden-turtle wine: the joyous elder of High Tang','官至秘书监却自号“四明狂客”，八十四岁仍能为后辈李白拍案叫绝、解龟换酒。贺知章用《咏柳》的鲜活与《回乡偶书》的淡然，为开元盛世留下了最温暖的笑容。','High-ranking yet playfully dubbed the “Madman of Siming,” He Zhizhang gifted High Tang both its warmest mentorship of Li Bai and its tenderest homecoming poem.',wiki('舊唐書/卷190中')],
      ['659年','744年']);
    life('menghaoran','孟浩然','Meng Haoran','tang',689,740,'浩然 · 孟襄阳 · 山水田园诗宗','High Tang master of landscape and pastoral poetry',['孟襄阳'],
      ['《新唐书·文艺传》',wiki('新唐書/卷203')],wiki('春曉'),print('Meng_Haoran.jpg',135,415,185,599,800),
      '孟浩然，名浩，字浩然，襄州襄阳（今湖北襄阳）人，盛唐山水田园诗派奠基人，与王维并称“王孟”。早年隐居鹿门山读书赋诗，四十岁始赴长安应进士不第，却以“微云淡河汉，疏雨滴梧桐”惊动京师诗坛，更赢得李白“吾爱孟夫子，风流天下闻”与王维深情敬重。他虽终生布衣未仕，却把襄阳山水、吴越烟雨化作《春晓》《过故人庄》《望洞庭湖赠张丞相》等清淡自然、韵味无穷的名篇，开盛唐山水诗清朗之境。',
      'Founder of High Tang pastoral and landscape poetry alongside Wang Wei (689–740 CE), who lived as a lifelong commoner near Xiangyang yet inspired admiration from both Li Bai and Wang Wei.',
      '孟浩然真的是因为一句“不才明主弃”错失了当官的机会吗？','《新唐书》记载他在王维官署偶遇唐玄宗，受命诵近作，脱口吟出“不才明主弃，多病故人疏”，玄宗笑道“卿不求仕，而朕未尝弃卿，奈何诬我！”虽属仕途遗憾，却成全了纯正的山水布衣诗魂。','Histories tell how he accidentally recited “Untalented, cast aside by a wise ruler” before Emperor Xuanzong himself—losing a court post but preserving his pure, unvarnished poetic spirit.',
      [[728,'长安','四十赴京应试以诗惊动王维李白','Arrival in Chang’an','四十岁入长安应进士不第，以“微云淡河汉，疏雨滴梧桐”震动诗坛。','Failed the capital exam at forty yet stunned Chang’an poets with his crystalline imagery.'],
       [730,'扬州','漫游吴越与李白黄鹤楼扬州唱和','Wandering Jiangnan','失意南游吴越，李白在黄鹤楼为他写下“故人西辞黄鹤楼，烟花三月下扬州”。','Wandered the lower Yangtze, inspiring Li Bai’s immortal farewell at Yellow Crane Tower.'],
       [740,'襄阳','归隐鹿门山作《春晓》《过故人庄》终老','Pastoral years in Xiangyang','归居襄阳山水之间，开元二十八年与王昌龄相聚畅饮后背疽复发而逝。','Retired to Mount Lumen near Xiangyang, passing in 740 after a joyful reunion with Wang Changling.']],
      [740,'文','《春晓》与《过故人庄》：布衣诗人的盛唐清风','Spring Dawn & Visiting an Old Friend: pure High Tang clarity','没有惊天动地的典故，只有春眠鸟啼、绿树青山与把酒话桑麻。孟浩然把日常光景写得像泉水一样澄澈，让李白甘心仰慕，也让千年后每个孩童开口便念起“春眠不觉晓”。','With no heavy allusions—only birds at dawn, green hills and wine among mulberry trees—Meng Haoran gave Tang poetry its purest, most effortless breath.',wiki('新唐書/卷203')],
      ['689年','740年']);
    life('wangchangling','王昌龄','Wang Changling','tang',698,756,'少伯 · 诗家天子 · 七绝圣手','High Tang “Emperor of Quatrains” famed for frontier & farewell verse',['王江宁','王龙标'],
      ['《新唐书·文艺传》',wiki('新唐書/卷203')],wiki('出塞_(王昌齡)'),print('Tang_dynasty_poet_Wang_Changling.jpg',215,455,145,530,800),
      '王昌龄，字少伯，京兆万年（今陕西西安）人，盛唐最负盛名的七言绝句大师，被尊为“诗家天子”“七绝圣手”。开元十五年（727年）进士及第，曾出游河西边塞，写下《出塞》（“秦时明月汉时关”）与《从军行》（“黄沙百战穿金甲，不破楼兰终不还”）等气壮山河的边塞绝唱。后历任江宁丞、龙标尉，在润州芙蓉楼留下“洛阳亲友如相问，一片冰心在玉壶”的清亮风骨。安史之乱爆发后，于756年返乡途中惨遭亳州刺史闾丘晓妒杀。',
      'Master of the seven-character quatrain (698–756 CE), hailed as the “Emperor of Poets,” whose frontier songs and “heart of ice in a jade pot” set the gold standard of High Tang verse.',
      '“旗亭画壁”故事里，王昌龄和谁比赛谁的诗最受欢迎？','唐人笔记《集异记》记载王昌龄与高适、王之涣在长安酒楼听梨园伶人唱诗，暗自画壁记分，结果王昌龄连中三首，最后压轴的则是王之涣的《凉州词》“黄河远上白云间”，成为盛唐诗坛最浪漫的传说。','Tang lore tells how Wang Changling, Gao Shi and Wang Zhihuan tallied songs sung by tavern musicians—Wang Changling scored three hits before Wang Zhihuan’s Song of Liangzhou crowned the night.',
      [[727,'长安','进士及第游边塞作《出塞》《从军行》','Exam success & frontier ballads','登第前后游历西北边塞，以“秦时明月汉时关”铸就唐人七绝压卷之作。','Passed the exam and composed the supreme frontier quatrains of the Tang dynasty.'],
       [741,'江宁','任江宁丞作《芙蓉楼送辛渐》','Hibiscus Tower farewell','任江宁丞期间往来润州、襄阳，与孟浩然交游，留下“一片冰心在玉壶”。','Served near Nanjing and composed his luminous farewell at Hibiscus Tower.',['约741年 · 江宁·润州','c. 741; Jiangning & Runzhou']],
       [748,'龙标','贬任龙标尉安史之乱中遇害','Exile to Longbiao & tragedy','再贬湖南龙标尉，李白遥寄明月诗慰之；756年返乡途经亳州遇害。','Exiled to remote Longbiao, consoled by Li Bai’s poem, before being murdered during the An Lushan turmoil in 756.']],
      [741,'文','“秦时明月汉时关”与“一片冰心在玉壶”：七绝圣手','Moon of Qin and Heart of Ice: the Emperor of Quatrains','短短二十八个字，王昌龄既能写尽千年边塞的苍茫铁血，也能写透深闺怨思与仕途清操。明代王世贞评《出塞》为唐人七绝第一，至今仍是汉语凝练之美的巅峰。','In just twenty-eight syllables, Wang Changling captured both millennial frontier grandeur and crystal-clear personal integrity.',wiki('新唐書/卷203')],
      ['698年','756年']);
    life('yixing','一行','Yixing','tang',683,727,'张遂 · 实测子午线 · 《大衍历》','Tang astronomer-monk who measured the Earth’s meridian & built escapement clocks',['僧一行','张遂'],
      ['《旧唐书·方伎传》',wiki('舊唐書/卷191')],wiki('新唐書/卷027上'),print('Eight_Patriarchs_of_the_Shingon_Sect_of_Buddhism,_I_Hsing_(Nara_National_Museum).jpg',195,145,190,567,800),
      '一行，俗姓张，名遂，魏州昌乐（今河南南乐）人，唐代最杰出的天文学家、数学家与高僧。早年为避武三思权势出家潜心佛学与历算，开元五年（717年）应唐玄宗召入长安主持天文历法革新。他与机械家梁令瓒合作制成水运浑天仪，首次发明类似机械钟表擒纵器的自动报时机构；724年派遣南宫说等人在全国十三处观测点实测北极高度与日影，完成了人类历史上第一次地球子午线长度实地测量，并编成精度冠绝唐代的《大衍历》。年仅四十五岁积劳圆寂。',
      'Brilliant Tang astronomer, mathematician and Buddhist monk (683–727 CE) who directed humanity’s first meridian arc measurement in 724, designed a water-driven escapement armillary sphere, and compiled the Dayan Calendar.',
      '一行在公元724年测出的地球子午线一度有多准？','一行组织全国从铁勒到交州十三处同步观测，测得北极高度差一度对应南北地面距离351.27唐里（约合131公里，现代值约111公里）；这是人类历史上首次真正通过大规模实测推算地球子午线弧长，比欧洲早八百年！','His nationwide network of thirteen stations measured one degree of latitude at 351.27 Tang li—humanity’s first large-scale empirical meridian survey, eight centuries ahead of Europe.',
      [[717,'长安','奉唐玄宗诏入京主持天文革新','Summoned to Chang’an','入长安光太殿翻译密典并受命研制新历，与梁令瓒造水运浑天仪。','Summoned by Emperor Xuanzong to reform the calendar and build a water-powered armillary sphere.'],
       [724,'洛阳','组织十三处天文实测地球子午线','First meridian arc survey','以洛阳河南平原为核心组织全国大规模大地测量，开创人类子午线实测先河。','Directed thirteen stations centered on Henan to carry out humanity’s first meridian measurement.'],
       [727,'长安','完成《大衍历》草稿积劳圆寂','Completing the Dayan Calendar','撰成《大衍历》五十二卷草稿，开元十五年圆寂于华严寺，玄宗亲题碑额。','Completed the groundbreaking Dayan Calendar shortly before dying from exhaustion at age forty-four.']],
      [724,'史','公元724年的子午线实测：开元盛世的科学丰碑','The 724 CE meridian survey: High Tang’s scientific monument','人们谈起开元盛世常想起李白与霓裳羽衣，却常忽略同一片长安星空下，高僧一行正用实测数据打破“王畿千里、影差一寸”的千年旧说，把中国古代天文学推向世界之巅。','Beneath the same High Tang sky celebrated by Li Bai, monk Yixing overturned a thousand-year-old cosmological dogma through nationwide empirical measurement.',wiki('舊唐書/卷191')],
      ['683年','727年']);

    path('东渡弘法与中晚唐诗书绝响 · 鉴真、刘长卿、柳公权、李贺与温庭筠','Jianzhen & Mid–Late Tang masters (753–858 CE)','鉴真双目失明六次东渡日本、刘长卿称五言长城、柳公权以“心正则笔正”立颜筋柳骨、李贺奇崛成诗鬼、温庭筠开万世花间词风。','Jianzhen’s six voyages, Liu Changqing, Liu Gongquan’s calligraphy, Li He and Wen Tingyun.');
    life('jianzhen','鉴真','Jianzhen','tang',688,763,'淳于氏 · 过海大师 · 唐招提寺开山','Tang Buddhist master who sailed six times to Japan & founded Toshodai-ji',['鉴真和尚','过海大师'],
      ['《唐大和上东征传》',wiki('唐大和上東征傳')],wiki('日本國唐招提寺'),print('Ganjin_Toshodai-ji.jpg',215,60,265,640,800),
      '鉴真，俗姓淳于，扬州江阳县人，唐代律宗高僧、中日文化交流最伟大的使者。早年在长安、洛阳研习佛法，归扬州大明寺授戒讲律逾四十年，被尊“江淮化主”。天宝元年（742年），五十五岁的鉴真应日本僧人荣睿、普照之请决心东渡传戒，十二年间历经官府阻挠、触礁漂流海南、弟子病逝与双目失明等五次惨败，矢志不移；终于在753年第六次自苏州黄泗浦启航抵达日本。他在奈良建唐招提寺，传入唐代建筑、雕塑、书法与汉方医药，763年安详圆寂，干漆坐像永为国宝。',
      'Tang Buddhist patriarch from Yangzhou (688–763 CE) who endured five failed voyages and blindness over twelve years before reaching Japan in 753, founding Nara’s Toshodai-ji and transmitting Tang arts and medicine.',
      '鉴真双目失明后，是如何把医药和建筑传到日本的？','他凭着惊人的嗅觉与味觉亲口辨别药材真伪，被日本尊为“汉方医药始祖”；同时他率领随行的唐代建筑工匠、画师与书家一起设计营造了奈良唐招提寺金堂，至今仍是现存最完整的唐风木构建筑之一。','After losing his sight, he identified herbs by smell and taste—earning reverence as Japan’s father of traditional medicine—while his Tang artisans built Nara’s iconic Toshodai-ji Golden Hall.',
      [[742,'扬州','扬州大明寺发愿东渡弘法','Vowing to sail from Yangzhou','五十五岁应日僧之请誓言“是为法事也，何惜身命”，开启十二年六次东渡。','At fifty-five vowed at Daming Temple to risk his life to bring monastic ordination to Japan.'],
       [753,'苏州','双目失明自黄泗浦第六次启航成功','Sixth voyage succeeds from Suzhou','历经五败与双目失明，天宝十二载乘遣唐使船自苏州黄泗浦终抵九州。','Blind after five disasters, sailed from Suzhou’s Huangsi Estuary and finally reached Japan in 753.'],
       [763,'扬州','奈良筑唐招提寺圆寂留干漆坐像','Toshodai-ji & legacy','在奈良主持建成唐招提寺传律授医，763年面西坐化（标故里扬州大明寺）。','Founded Toshodai-ji in Nara and passed in 763, honored by his famous dry-lacquer statue.',['763年 · 圆寂于日本奈良（标故里扬州）','763; Nara (home pin: Yangzhou)']]],
      [753,'旅','十二年六渡沧海：双目失明仍照亮东亚的孤帆','Twelve years and six crossings: the blind master who lit East Asia','五次失败、漂流海南、双目失明，换作常人早已止步，六十六岁的鉴真却依然踏上了第六艘渡海之舟。奈良唐招提寺里那尊闭目微笑的干漆坐像，凝固了盛唐文明最深沉的慈悲与毅力。','Five failures and blindness could not turn back sixty-six-year-old Jianzhen; his serene dry-lacquer statue in Nara remains an enduring monument to Tang civilization.',wiki('唐大和上東征傳')],
      ['688年','763年']);
    life('liuchangqing','刘长卿','Liu Changqing','tang',726,786,'文房 · 五言长城 · 《逢雪宿芙蓉山主人》','Mid-Tang master of five-character verse',['刘文房','刘随州'],
      ['《新唐书·艺文志》与《唐才子传》',wiki('唐才子傳/卷02')],wiki('逢雪宿芙蓉山主人'),print('Liu_Changching.jpg',145,25,185,446,800),
      '刘长卿，字文房，河间（今河北河间）人，中唐最负盛名的诗人，以五言律诗与五言绝句冠绝一时，权德舆赞其为“五言长城”。天宝年间进士及第，历任长洲尉、转运使判官、随州刺史，因性情刚直两度遭诬贬谪，转徙于吴越、潇湘之间。他的诗清空淡远、善写寒林暮雪与孤舟斜阳，《逢雪宿芙蓉山主人》“柴门闻犬吠，风雪夜归人”与《新年作》《长沙过贾谊宅》皆为中唐传世名作。',
      'Mid-Tang poet (c. 726–786 CE) hailed as the “Great Wall of Five-Character Verse,” famed for quiet winter landscapes and poignant exile poems like Snowbound at Hibiscus Mountain.',
      '“柴门闻犬吠，风雪夜归人”描绘的是诗人自己归家吗？','历来有两种美妙读法：一说是投宿的诗人自己冒风雪叩门，另一说是夜半惊犬的正是这户寒山农家外出归来的主人——短短二十字，把冬夜的清冷与人间灯火的暖意写得余韵无穷。','Whether the returning figure in the snow is the traveler or the cottage’s own master, twenty crisp characters turn a freezing night into an unforgettable vignette of shelter.',
      [[758,'苏州','任长洲尉遭诬入狱南谪','Magistrate in Suzhou & exile','安史之乱之际任职江南，因刚直忤权贵被贬，诗风渐趋清冷深沉。','Served in Suzhou during the post-rebellion years before upright candor brought exile.',['约758年 · 苏州长洲','c. 758; Suzhou']],
       [770,'长沙','南贬途经长沙作《长沙过贾谊宅》','Passing Jia Yi’s home in Changsha','再贬南巴尉途经长沙，凭吊贾谊故宅写下中唐七律名篇。','Paused at Jia Yi’s old residence in Changsha to write one of mid-Tang’s finest laments.',['约770年 · 长沙凭吊','c. 770; Changsha']],
       [781,'襄阳','官终随州刺史世称“刘随州”','Prefect of Suizhou','晚年任随州刺史，约786年卒，集名《刘随州集》（标鄂北襄阳邻境）。','Served his final term as Prefect of Suizhou in northern Hubei.',['约781年 · 随州刺史（标鄂北襄阳）','c. 781; northern Hubei']]],
      [770,'文','“五言长城”：风雪夜归里的中唐清韵','Great Wall of Five-Character Verse: quiet snow and exile','盛唐的喧嚣在安史之乱后悄然退潮，刘长卿在江南寒山与潇湘秋草之间，用二十字的《逢雪宿芙蓉山主人》留住了中国诗歌史上最静谧的一场风雪。','As High Tang’s roar faded after the rebellion, Liu Changqing captured the quietest, most haunting winter dusk in Chinese poetry.',wiki('唐才子傳/卷02')],
      ['约726年','约786年']);
    life('liugongquan','柳公权','Liu Gongquan','tang',778,865,'诚悬 · 颜筋柳骨 · 《玄秘塔碑》','Master Tang calligrapher famed for “Liu-bone” script & moral candor',['柳诚悬'],
      ['《旧唐书·柳公权传》',wiki('舊唐書/卷165')],wiki('玄秘塔碑'),print('柳公权.jpg',95,145,425,566,800),
      '柳公权，字诚悬，京兆华原（今陕西铜川耀州）人，中晚唐杰出书法家、政治家，与颜真卿并称“颜筋柳骨”，同列“楷书四大家”。元和三年（808年）进士及第，历仕宪、穆、敬、文、武、宣、懿七朝，官至太子少师。唐穆宗曾问其用笔之法，柳公权直言“用笔在心，心正则笔正”，借书艺讽谏君王修身正政，史称“笔谏”。其代表作《玄秘塔碑》《神策军碑》结构严密、瘦硬通神、骨力洞达，享年八十八岁。',
      'Supreme late-Tang calligrapher and seven-reign official (778–865 CE) paired with Yan Zhenqing as “Yan’s sinew and Liu’s bone,” famed for his Xuanmi Pagoda Stele and the maxim “An upright heart makes an upright brush.”',
      '“颜筋柳骨”具体指颜真卿和柳公权楷书的什么区别？','颜真卿楷书丰腴浑厚、筋脉饱满如盛唐雄浑气象；柳公权在颜楷基础上削去丰腴、突出顿挫转折与森严骨架，呈现出瘦硬挺拔、清刚峻朗的“柳骨”之美。','Where Yan Zhenqing’s script is broad, muscular and full-bodied, Liu Gongquan pared strokes to crisp, taut architectural bone and incisive turns.',
      [[808,'长安','元和三年进士及第步入仕途','Exam laureate in Chang’an','三十一岁登进士第，后以书艺与直节受穆宗、文宗重用，留“笔谏”美谈。','Passed the exams in 808 and earned lasting fame for advising Emperor Muzong with his “brush remonstrance.”'],
       [841,'长安','六十四岁书楷书巅峰《玄秘塔碑》','Xuanmi Pagoda Stele','会昌元年书《玄秘塔碑》，骨力遒劲、法度森严，成千年学书典范。','Brushed his masterpiece Xuanmi Pagoda Stele at sixty-four, setting an enduring model for regular script.'],
       [865,'长安','历仕七朝八十八岁善终长安','Passing at 88','一生廉洁直谏、书名满天下，咸通六年卒于长安，年八十八。','Died at eighty-eight in Chang’an after serving seven Tang emperors with unblemished integrity.']],
      [841,'文','“心正则笔正”：《玄秘塔碑》里的盛世余骨','An upright heart makes an upright brush: the Xuanmi Stele','在晚唐宦官专权、朝局日颓的岁月里，柳公权用八十八年的人生和一通挺拔峻朗的《玄秘塔碑》证明：哪怕大厦将倾，笔墨与风骨依然可以笔直如剑。','In an era of palace intrigue and imperial decline, Liu Gongquan kept both his conscience and every stroke of his brush razor-straight for eighty-eight years.',wiki('舊唐書/卷165')],
      ['778年','865年']);
    life('lihe','李贺','Li He','tang',790,816,'长吉 · 诗鬼 · 《雁门太守行》','Mid-Tang visionary poet nicknamed the “Poetic Ghost”',['李长吉','李昌谷'],
      ['《旧唐书·李贺传》',wiki('舊唐書/卷137')],wiki('雁門太守行'),print('Drawing_of_the_Chinese_poet_Li_He.jpg',110,20,175,378,800),
      '李贺，字长吉，河南福昌昌谷（今河南宜阳）人，唐宗室郑王后裔，中唐最具想象力的浪漫主义天才诗人，与李白“诗仙”、杜甫“诗圣”并称“诗鬼”。七岁能辞章，常骑弱马背古锦囊出游，得奇句即投入囊中，暮归成诗。因父名“晋肃”，忌者以“晋”“进”同音诬其不得应进士举，虽得韩愈作《讳辩》力挺仍仕途绝望，仅任九品奉礼郎三年即郁愤病逝，年仅二十七岁。所作《雁门太守行》《李凭箜篌引》《马诗》色彩斑斓瑰丽，“天若有情天亦老”“雄鸡一声天下白”千古独步。',
      'Dazzling mid-Tang visionary poet (790–816 CE) dubbed the “Poetic Ghost,” barred from civil exams by a naming taboo and dead at twenty-seven yet leaving incandescent lines of mythic color and cosmic intensity.',
      '李贺的诗为什么被称为“长吉体”或“诗鬼”？','他打破常规比喻，把声音、色彩与神话熔于一炉——写音乐是“女娲炼石补天处，石破天惊逗秋雨”，写战火是“黑云压城城欲摧，甲光向日金鳞开”，瑰丽奇诡、空前绝后。','He fused sound, jewel-like color and myth into surreal images—“shattering heaven’s stones to summon autumn rain” and “black clouds pressing on the city”—unlike anyone before or after.',
      [[807,'洛阳','少年携《雁门太守行》谒见韩愈','Meeting Han Yu in Luoyang','十八岁持《雁门太守行》拜访韩愈，韩愈倒履相迎，名动东都。','At seventeen astonished Han Yu in Luoyang with Song of the Governor of Yanmen.'],
       [811,'长安','因避父讳落举任九品奉礼郎','Barred from exams in Chang’an','遭谗不得应进士举，在长安任微末奉礼郎三年，写下《马诗》《梦天》等奇篇。','Denied the exam by a naming taboo, spent three frustrated years in a minor Chang’an post writing dazzling verse.'],
       [816,'洛阳','辞官归昌谷病逝年仅二十七','Early death in Changgu','贫病交加归河南昌谷故里，元和十一年病逝，临终将诗稿托付挚友沈子明。','Died in poverty at his Luoyang-area home at twenty-seven, entrusting his manuscripts to a friend.']],
      [807,'文','“黑云压城城欲摧”：二十七岁燃尽的诗鬼星火','Black clouds pressing on the city: the brief incandescence of Li He','“天若有情天亦老”“我有迷魂招不得，雄鸡一声天下白”——仕途的大门向他紧闭，他便用锦囊里的奇思在纸上炸出一整个瑰丽宇宙。二十七岁的短促生命，竟照亮了后世千年浪漫诗脉。','Shut out of officialdom, Li He poured his short twenty-seven years into a brocade pouch of mythic lightning that still electrifies Chinese poetry.',wiki('舊唐書/卷137')],
      ['790年','816年']);
    life('wentingyun','温庭筠','Wen Tingyun','tang',812,866,'飞卿 · 花间词祖 · 《商山早行》','Late Tang poet and founding master of literary ci lyrics',['温飞卿','温八叉'],
      ['《旧唐书·温庭筠传》',wiki('舊唐書/卷190下')],wiki('商山早行'),print('Wen_Tingyun.jpg',205,40,185,510,800),
      '温庭筠，本名岐，字飞卿，太原祁（今山西祁县）人，晚唐杰出诗人、词人，与李商隐并称“温李”，更被公认为中国文人词的开山宗师、“花间词派”鼻祖。他才思敏捷，科场“八叉手而成八韵”，时称“温八叉”，却因不拘小节、讥讽权贵屡试不第，一生仅任方城尉、国子助教等微官。他首次大规模专注填写长短句词作，将民间小调升华为词采秾丽、意境深微的《菩萨蛮》《更漏子》，奠定五代两宋词坛基础；其五律《商山早行》“鸡声茅店月，人迹板桥霜”更是千古意象绝唱。',
      'Late Tang poet and founding father of literary ci song-lyrics (c. 812–866 CE), paired with Li Shangyin in poetry and revered as patriarch of the Huajian ci tradition.',
      '为什么说温庭筠是中国“文人词”的真正开山鼻祖？','在温庭筠之前，词多是歌楼酒席间随口传唱的民间曲子词；温庭筠第一次以大诗人的笔力专门精雕细琢出六十余首词作，确立了词体精微秾丽的艺术品格，直接开启了韦庄、李煜与两宋词史。','Before him, ci were mostly casual banquet songs; Wen Tingyun was the first major poet to craft over sixty refined lyrics as high art, launching the entire Five Dynasties and Song ci tradition.',
      [[845,'长安','才思敏捷称“温八叉”屡试不第','Famed wit in Chang’an','在长安科场八叉手成八韵，却因疏狂傲物屡遭主考排抑，终身沉沦下僚。','Dazzled Chang’an with lightning-fast versification yet repeatedly failed the exams due to his irreverent wit.',['约845年 · 长安科场','c. 845; Chang’an']],
       [858,'襄阳','贬赴隋县方城途中作《商山早行》','Early Departure at Mount Shang','由长安南赴方城尉途经商山、襄阳一线，写下“鸡声茅店月，人迹板桥霜”。','Wrote his famous dawn montage poem while traveling south toward Xiangyang and Fangcheng.',['约858年 · 商山襄阳道','c. 858; en route to Xiangyang']],
       [866,'长安','晚年任国子助教卒于贫病','Final years as academy instructor','晚年短暂任国子助教，约866年贫病而逝，词作冠《花间集》之首。','Passed away in poverty around 866; his lyrics later opened the celebrated Huajian Anthology.',['约866年 · 卒于晚唐','c. 866']]],
      [858,'文','“鸡声茅店月，人迹板桥霜”与花间词祖','Rooster crow, thatched inn, moon and frost: father of ci lyrics','一联十个字，全是名词没有一个动词，却让千年后的读者瞬间听见寒村鸡鸣、踏上霜冻木桥。温庭筠在大唐余晖里写下最冷清的旅途，也亲手推开了宋词繁花似锦的大门。','Ten nouns and not a single verb—yet readers still hear the dawn rooster and feel the frost on the wooden bridge. In the Tang twilight, Wen Tingyun unlocked the golden age of Song ci.',wiki('舊唐書/卷190下')],
      ['约812年','约866年']);
  }

  // XXXIII. 两宋八大家拼图、书画四家与浙东学脉 (13 figures -> 562 figures; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,songci:true,
    title:['两宋八大家拼图、书画四家与浙东学脉','Completing the Eight Masters, Song Four & Zhedong thought']});
  Object.assign(places,{
    杭州:['Hangzhou, Zhejiang',120.15,30.25],开封:['Kaifeng (Bianjing), Henan',114.35,34.80],
    眉山:['Meishan, Sichuan',103.85,30.08],南丰:['Nanfeng, Jiangxi',116.53,27.21],
    昆仑关:['Kunlun Pass (Nanning), Guangxi',108.37,22.82],泉州:['Quanzhou, Fujian',118.68,24.96],
    镇江:['Zhenjiang (Runzhou), Jiangsu',119.45,32.20],郴州:['Chenzhou, Hunan',113.01,25.77],
    金华:['Jinhua, Zhejiang',119.65,29.08],永康:['Yongkang, Zhejiang',120.05,28.89],
    温州:['Wenzhou, Zhejiang',120.65,28.02]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('北宋诗文革新与唐宋八大家拼图 · 林逋、梅尧臣、苏洵与曾巩','Northern Song renewal & completing the Eight Masters (1012–1083)','林逋孤山咏梅、梅尧臣开宋诗之祖、苏洵携二子入汴京、曾巩成八大家最后拼图，自此“唐宋八大家”8/8全部齐聚青衫舆图。','Lin Bu, Mei Yaochen, Su Xun and Zeng Gong—completing all Eight Great Prose Masters in the atlas.');
    life('linbu','林逋','Lin Bu','beisong',967,1028,'君复 · 和靖先生 · 梅妻鹤子','Northern Song hermit poet of West Lake famed for plum blossoms & cranes',['林和靖','林君复'],
      ['《宋史·隐逸传》',wiki('宋史/卷457')],wiki('山園小梅'),print('四明人鑑·宋和靖處士林先生逋.png',230,435,140,562,800),
      '林逋，字君复，杭州钱塘（今浙江杭州）人，北宋初年著名隐逸诗人。早年漫游江淮，后归隐杭州西湖孤山结庐，二十年足不入城市。他终身不仕不娶，唯在孤山植梅三百余株、畜仙鹤两只，有客至则童子放鹤凌空召其泛舟归来，世称“梅妻鹤子”。其《山园小梅》“疏影横斜水清浅，暗香浮动月黄昏”被誉为咏梅千古绝唱。天圣六年（1028年）卒，宋仁宗赐谥“和靖先生”。',
      'Northern Song recluse poet of Hangzhou’s West Lake (967–1028) who lived twenty years on Solitary Hill with plum trees as his “wife” and cranes as his “sons,” penning China’s most celebrated plum-blossom couplet.',
      '林逋真的靠放白鹤通知自己家里来客人了吗？','《宋史》记载他常泛小舟游西湖诸寺，嘱咐童子若有客来便开笼放鹤，林逋在湖上望见白鹤盘旋即摇橹归来；这份散淡雅致成了宋代文人审美的精神图腾。','The History of Song records that his boy released his trained cranes whenever guests arrived on Solitary Hill, signaling Lin Bu to row back across West Lake.',
      [[1005,'杭州','结庐西湖孤山植梅蓄鹤','Hermitage on Solitary Hill','结束江淮漫游归隐杭州西湖孤山，二十年不入城市，自得其乐。','Settled on West Lake’s Solitary Hill for twenty peaceful years away from the city.',['约1005年 · 西湖孤山','c. 1005; West Lake']],
       [1012,'杭州','作《山园小梅》成咏梅千古绝唱','Small Plum Tree in a Hill Garden','写下“疏影横斜水清浅，暗香浮动月黄昏”，欧阳修叹为前无古人。','Composed his immortal plum-blossom couplet admired by Ouyang Xiu.',['约1012年 · 咏梅孤山','c. 1012; West Lake']],
       [1028,'杭州','卒于孤山仁宗赐谥“和靖先生”','Passing on Solitary Hill','年六十二卒于孤山，葬于庐侧，后世筑放鹤亭纪念。','Died at sixty-two on Solitary Hill, honored posthumously as Master Hejing.']],
      [1012,'文','“疏影横斜水清浅”：孤山二十年的宋式清雅','Sparse shadows slant across clear water: Lin Bu’s West Lake','当世人忙着科举奔走时，林逋用二十年光阴静静守着西湖一山的梅花与两只白鹤。短短十四个字写尽梅花风骨，也替两宋文人定下了清雅孤高的审美底色。','While others chased office, Lin Bu spent twenty years tending plum blossoms and cranes, setting the understated aesthetic tone of Song literati culture.',wiki('宋史/卷457')],
      ['967年','1028年']);
    life('meiyaochen','梅尧臣','Mei Yaochen','beisong',1002,1060,'圣俞 · 宛陵先生 · 宋诗开山祖师','Pioneer of Northern Song poetry & close friend of Ouyang Xiu',['梅圣俞','梅宛陵'],
      ['《宋史·文苑传》',wiki('宋史/卷443')],wiki('宛陵集'),print('Song_dynasty_poet_Mei_Yaochen.jpg',225,435,155,529,800),
      '梅尧臣，字圣俞，宣州宣城（今安徽宣城）人，世称宛陵先生，北宋诗文革新运动核心人物，被誉为“宋诗开山祖师”。他一生仕途坎坷、历任县令等微官，却与欧阳修结为生死诗友，坚决反对宋初华丽空洞的“西昆体”，主张写诗当求“平淡”“意新语工”。其《陶者》《汝坟贫女》直面民生疾苦，1057年与欧阳修同主嘉祐二年礼部贡举，亲手拔擢苏轼、苏辙、曾巩。欧阳修曾叹其“诗穷而后工”。',
      'Pioneer of Northern Song poetry (1002–1060) and lifelong friend of Ouyang Xiu who rejected ornate court style for lucid everyday realism and helped select Su Shi on the famed 1057 exam.',
      '欧阳修名言“诗穷而后工”就是写给梅尧臣的吗？','正是！欧阳修为挚友《梅圣俞诗集》作序时痛惜其才高命蹇，提出“非诗之能穷人，殆穷者而后工也”，成为中国文学批评史上影响深远的经典论断。','Yes—Ouyang Xiu coined the famous maxim “poetry flourishes after adversity” in his preface to Mei Yaochen’s collected poems.',
      [[1031,'洛阳','洛阳结交欧阳修共倡诗风革新','Befriending Ouyang Xiu in Luoyang','在洛阳与欧阳修切磋诗艺，力破西昆浮艳，确立宋诗平淡写实新风。','Partnered with Ouyang Xiu in Luoyang to launch Northern Song’s poetic renewal.'],
       [1057,'开封','任嘉祐二年同考官拔擢苏轼曾巩','1057 imperial exam board','任国子监直讲、礼部同考官，与欧阳修联手录取苏轼兄弟与曾巩。','Served on the historic 1057 exam board that discovered Su Shi, Su Zhe and Zeng Gong.'],
       [1060,'开封','参修《新唐书》书成未奏而卒','New Book of Tang & passing','参与编修《新唐书》，嘉祐五年卒于汴京，年五十九。','Helped compile the New Book of Tang before passing in Kaifeng at fifty-eight.']],
      [1057,'文','“诗穷而后工”与宋诗开山：梅尧臣的平淡力量','Poetry refined by adversity: pioneer of Song verse','唐诗像盛夏烈酒，宋诗则如深秋清茶。梅尧臣把烧窑工、农妇、蚯蚓与日常柴米都写进诗里，亲手为两宋三百年诗歌推开了“平淡而有味”的新世界。','Trading Tang grandeur for quiet everyday truth, Mei Yaochen brought potters, villagers and daily life into verse, founding three centuries of Song poetry.',wiki('宋史/卷443')],
      ['1002年','1060年']);
    life('suxun','苏洵','Su Xun','beisong',1009,1066,'明允 · 老泉 · 唐宋八大家','Northern Song prose master, father of Su Shi & Su Zhe',['苏老泉','老苏'],
      ['《宋史·苏洵传》',wiki('宋史/卷443')],wiki('六國論'),print('宋太常编校苏洵.jpg',80,105,465,585,800),
      '苏洵，字明允，自号老泉，眉州眉山（今四川眉山）人，北宋杰出散文家，与长子苏轼、次子苏辙并称“三苏”，同列“唐宋八大家”。《三字经》传颂“苏老泉，二十七，始发愤，读书籍”——他早年游荡不羁，二十七岁幡然醒悟闭门苦读，焚毁旧稿深研经史与战国纵横之术。嘉祐元年（1056年）携二子出蜀入汴京，向欧阳修献《权书》《衡论》《几策》二十二篇，其中《六国论》以“弊在赂秦”借古讽今、振聋发聩，一时名动京师，任秘书省校书郎。',
      'Late-blooming Northern Song prose master from Meishan (1009–1066), father of Su Shi and Su Zhe, who began serious study at twenty-seven and shook Kaifeng with his incisive essay The Six States.',
      '苏洵写《六国论》真的是在议论战国历史吗？','表面评战国六国割地赂秦而亡，实则借古讽今，痛切针砭北宋朝廷岁输“岁币”向辽、西夏买和平的积弱国策，全文气势磅礴、逻辑如刀。','Beneath its analysis of Warring States appeasement of Qin, The Six States was a blistering critique of Northern Song’s tribute payments to the Liao and Western Xia.',
      [[1036,'眉山','二十七岁发愤苦读教子成才','Awakening at 27 in Meishan','焚毁少作闭门深读经史百家，于眉山纱縠行悉心培育苏轼、苏辙。','Burned his early drafts at twenty-seven to study intensely while mentoring Su Shi and Su Zhe.'],
       [1056,'开封','携二子入汴京献《六国论》轰动朝野','Dazzling Kaifeng with The Six States','率苏轼、苏辙赴汴京拜谒欧阳修，献《六国论》等二十二篇，京师争相传抄。','Presented twenty-two essays including The Six States to Ouyang Xiu, sparking a sensation in Kaifeng.'],
       [1066,'开封','修《太常因革礼》书成病逝汴京','Passing in Kaifeng','受命编修《太常因革礼》一百卷，书成旋即病逝，苏轼兄弟扶柩归葬眉山。','Completed a 100-juan ritual code in Kaifeng before passing at fifty-seven.']],
      [1056,'文','《六国论》与“二十七始发愤”：三苏家风的起点','The Six States & starting at twenty-seven: patriarch of the Three Sus','二十七岁重启人生永不嫌晚。苏洵用凌厉如刀的史论《六国论》震撼汴京，更用言传身教撑起了“一门父子三词客，千古文章八大家”的中国文坛奇迹。','Proving twenty-seven is never too late to begin, Su Xun stunned Kaifeng with razor-sharp political prose and founded China’s most celebrated literary family.',wiki('宋史/卷443')],
      ['1009年','1066年']);
    life('zenggong','曾巩','Zeng Gong','beisong',1019,1083,'子固 · 南丰先生 · 唐宋八大家','Northern Song prose master & model governor completing the Eight Masters',['曾南丰','曾子固'],
      ['《宋史·曾巩传》',wiki('宋史/卷319')],wiki('墨池記'),print('Zeng_Gong.jpg',165,20,175,500,800),
      '曾巩，字子固，建昌南丰（今江西南丰）人，世称南丰先生，北宋著名散文家、史学家与循吏，“唐宋八大家”之一。早年即以古文深获欧阳修赏识，并慷慨将同乡好友王安石举荐给欧阳修。嘉祐二年（1057年）进士及第，历任齐州（济南）、襄州、洪州、福州、明州、亳州知州，所到之处兴修水利、严惩豪强、救荒安民，在济南筑百花堤至今犹存。其散文《墨池记》《越州赵公救灾记》古雅平正、委婉醇厚，清代桐城派奉为楷模。',
      'Northern Song prose master and beloved local governor (1019–1083) who completed the Eight Great Prose Masters, recommended Wang Anshi to Ouyang Xiu, and left enduring public works across six prefectures.',
      '为什么说曾巩是八大家里最“实干”的模范地方官？','他在济南治盗修堤、在福州疏浚西湖、在越州写下中国最早的系统救灾行政报告《越州赵公救灾记》，把古文写进了实实在在的民生治理里。','Across six prefectures he built flood dikes, curbed bullies, and even turned famine-relief administration into a literary classic.',
      [[1057,'开封','嘉祐二年进士及第补齐八大家','1057 exam laureate','年三十九登嘉祐二年进士第，与苏轼兄弟同榜，为欧阳修最重门生。','Passed the famed 1057 exam alongside Su Shi and Su Zhe as Ouyang Xiu’s prized disciple.'],
       [1071,'济南','出知齐州筑百花堤政声卓著','Model governor of Jinan','知齐州期间整顿治安、兴修大明湖百花堤，留《墨池记》等名文。','Governed Jinan with distinction, building dikes around Daming Lake and winning public love.'],
       [1083,'江宁','官至中书舍人病逝江宁','Passing in Nanjing','元丰五年召入汴京修史、任中书舍人，次年丁母忧南归卒于江宁。','Served as Palace Drafter in Kaifeng before passing in Nanjing in 1083.']],
      [1071,'文','《墨池记》与循吏文章：补齐“唐宋八大家”最后一块拼图','Record of the Ink Pond: completing the Eight Great Prose Masters','曾巩的文字没有苏轼的奔放奇崛，却如秋水般平正澄澈、润物无声；更难得的是，他走过六州皆留惠政。随着曾巩入图，韩、柳、欧、三苏、王、曾八大家终在青衫舆图全员聚首！','Calm, lucid and deeply humane, Zeng Gong paired timeless prose with exemplary local governance—and his arrival completes all Eight Great Prose Masters in the atlas.',wiki('宋史/卷319')],
      ['1019年','1083年']);

    path('北宋书画四家与昆仑名将 · 狄青、蔡襄、米芾与李公麟','Song military & artistic masters (1053–1106)','狄青夜袭昆仑关平岭南、蔡襄筑泉州洛阳桥、米芾创米氏云山补齐宋四家、李公麟以《五马图》立白描之宗。','General Di Qing, bridge-builder Cai Xiang, calligrapher Mi Fu and painter Li Gonglin.');
    life('diqing','狄青','Di Qing','beisong',1008,1057,'汉臣 · 面涅将军 · 夜袭昆仑关','Northern Song general who rose from common soldier & won Kunlun Pass',['狄汉臣','面涅将军'],
      ['《宋史·狄青传》',wiki('宋史/卷290')],wiki('續資治通鑑長編'),print('Ti_Ching.jpg',120,25,155,438,800),
      '狄青，字汉臣，汾州西河（今山西汾阳）人，北宋最负盛名的军事家。少年替兄顶罪刺面充军，因骁勇善战在宋夏前线屡立奇功，作战时常披发戴铜面具冲锋陷阵，敌军望风披靡。范仲淹奇其才授以《左氏春秋》，使其成长为文武兼备的统帅；宋仁宗劝其用药去面涅，狄青辞曰“陛下以功擢臣，不问门地，留此以劝军中”。皇祐五年（1053年）元宵夜雪中奇袭广西昆仑关大破侬智高，官至枢密使，却终因朝廷文臣猜忌外贬陈州郁郁病逝。',
      'Northern Song general (1008–1057) who rose from a face-tattooed common soldier mentored by Fan Zhongyan to crush the southern rebellion at Kunlun Pass in 1053 before court jealousy cut short his career.',
      '狄青为什么拒绝皇帝帮他洗掉脸上的刺字？','北宋士卒刺面本是贱籍烙印，狄青却坦然保留：“留此以劝军中”——让天下底层士兵看见，只要拼死报国，一样可以凭战功做到最高军事长官！','He refused Emperor Renzong’s offer to remove his soldier’s facial tattoo so common troops could see that valor, not pedigree, could carry a man to the highest military office.',
      [[1041,'洛阳','西夏前线骁勇善战受范仲淹授史','Western frontier & Fan Zhongyan','宋夏战争中二十五战屡破敌军，得范仲淹赠《左氏春秋》研习兵略。','Fought twenty-five battles on the Western Xia front and studied history under Fan Zhongyan.',['约1041年 · 宋夏前线（标西路洛阳）','c. 1041; Western front']],
       [1053,'昆仑关','元宵夜奇袭昆仑关大破侬智高','Night assault on Kunlun Pass','佯装元宵宴饮麻痹敌军，连夜冒风雪奇袭广西昆仑关，一战平定岭南。','Feigned a Lantern Festival banquet before storming Kunlun Pass in darkness to end the southern revolt.'],
       [1057,'开封','升枢密使遭文臣猜忌外贬卒','Court distrust & early death','官至枢密使仍谦恭自守，却遭文官屡劾外贬陈州，嘉祐二年忧愤卒（标汴京朝局）。','Demoted from Military Commissioner amid civilian distrust and died at forty-nine.',['1057年 · 遭忌郁卒（标汴京）','1057; Kaifeng court']]],
      [1053,'史','面涅将军与元宵奇袭：北宋少见的布衣战神','The scarred general at Kunlun Pass: Song’s rare soldier-hero','从脸上刺字的普通骑兵到执掌枢密院的军事统帅，狄青是北宋“重文轻武”格局里最耀眼的一道铁血闪电。他的昆仑关奇袭与晚年遭忌，恰是整个北宋国防悲剧的缩影。','Rising from tattooed private to top commander, Di Qing’s triumph at Kunlun Pass and subsequent demotion capture both the brilliance and the tragic flaw of Northern Song.',wiki('宋史/卷290')],
      ['1008年','1057年']);
    life('caixiang','蔡襄','Cai Xiang','beisong',1012,1067,'君谟 · 宋四家 · 泉州洛阳桥','Song Four calligrapher, tea connoisseur & builder of Luoyang Bridge',['蔡君谟','蔡忠惠'],
      ['《宋史·蔡襄传》',wiki('宋史/卷320')],wiki('茶錄'),print('Cai_Xiang-001.JPG',190,295,285,581,800),
      '蔡襄，字君谟，兴化仙游（今福建仙游）人，北宋杰出书法家、政治家、桥梁工程组织者与农学茶学大家，与苏轼、黄庭坚、米芾并称“宋四家”。天圣八年（1030年）进士，曾与欧阳修等作《四贤一不肖诗》声援范仲淹改革。任泉州知州期间（1053—1059年），主持修建中国现存最早的跨海梁式大石桥——洛阳桥（万安桥），首创“筏型基础”与“种蛎固基法”，将生物工程奇迹般用于海潮建桥。并著《茶录》《荔枝谱》，亲书《万安桥记》楷书碑刻传世。',
      'One of the Four Great Calligraphers of Song (1012–1067), author of classic treatises on tea and lychees, who engineered Quanzhou’s iconic Luoyang Bridge using raft foundations and live oysters to cement the piers.',
      '蔡襄建泉州洛阳桥的“种蛎固基法”是怎么运作的？','面对汹涌海潮无法稳固桥墩，蔡襄率工匠抛石筑水下长堤后，在石缝间大量养殖牡蛎——牡蛎分泌的钙质像天然钢筋水泥一样把巨石死死胶结成整体，让石桥屹立近千年不倒！','After dumping a submerged stone foundation across the tidal estuary, he cultivated oysters on the stones—their calcified shells fused the blocks into a living, tide-proof monolith.',
      [[1036,'开封','作《四贤一不肖诗》声援范仲淹','Supporting Fan Zhongyan','在汴京直笔声援范仲淹、欧阳修改革，名重士林，后任谏官直言敢谏。','Defended Fan Zhongyan’s reform faction in Kaifeng and served as a fearless remonstrator.'],
       [1059,'泉州','历六年首创种蛎固基建成洛阳桥','Completing Luoyang Bridge','知泉州六年主持建成跨海石桥洛阳桥，亲书《万安桥记》刻石立碑。','Completed Quanzhou’s pioneering sea-crossing Luoyang Bridge and brushed its monumental stele.'],
       [1065,'杭州','出知杭州治政清简著《茶录》','Governor of Hangzhou & Tea Record','晚年知杭州体恤民生，所著《茶录》《荔枝谱》与书法并垂千古，1067年卒。','Governed Hangzhou benevolently while his Tea Record and calligraphy set Song standards.']],
      [1059,'史','种蛎固基洛阳桥：当书法宗师遇上海洋工程','Oyster-cemented piers: a calligrapher’s marine engineering marvel','很少有人既能写出苏轼盛赞“本朝第一”的端庄楷书，又能设计出让牡蛎替人类加固海桥的生物工程奇迹，还顺手写下中国最早的《荔枝谱》与《茶录》。蔡襄正是北宋全能士大夫的完美化身。','Few figures in history could rival Song’s finest calligraphy, write classics on tea and lychees, and enlist living oysters to anchor a sea bridge for nearly a millennium.',wiki('宋史/卷320')],
      ['1012年','1067年']);
    life('mifu','米芾','Mi Fu','beisong',1051,1107,'元章 · 襄阳漫士 · 宋四家 · 米氏云山','Eccentric Song Four calligrapher, painter & connoisseur',['米元章','米南宫','米颠'],
      ['《宋史·米芾传》',wiki('宋史/卷444')],wiki('書史'),print('米芾.jpg',285,180,210,755,800),
      '米芾，初名黻，字元章，号襄阳漫士、海岳外史，祖籍太原、迁居襄阳，晚年定居润州（今江苏镇江），北宋杰出书法家、画家、书画鉴藏家，“宋四家”之一。他生性痴爱奇石与古帖，见巨石具袍笏下拜呼为“石丈”，人称“米颠”。书法集晋唐诸家大成而自出机杼，“刷字”痛快沉着，《蜀素帖》《苕溪诗帖》《研山铭》皆为传世国宝；绘画与子米友仁共创水墨点染的“米氏云山”，开文人写意山水新境。官至书画学博士、礼部员外郎。',
      'Flamboyant Song Four calligrapher, art critic and painter (1051–1107), nicknamed “Crazy Mi” for bowing to scholar rocks, who pioneered misty “Mi-dot” ink landscapes and brushed the immortal Shusu Tie.',
      '“米颠拜石”是真的，还是后人编的笑话？','《宋史》明载他任无为军知州时见衙署巨石奇秀，大喜穿戴官服朝笏下拜称“石丈”！正是这份对天地灵秀与笔墨艺术的极致痴迷，成就了独步宋代的“米字”与“米氏云山”。','The History of Song records him putting on full court robes to bow before a striking boulder he called “Elder Brother Stone”—an obsession that fueled his electric brushwork.',
      [[1088,'苏州','游吴越书《蜀素帖》《苕溪诗帖》','Brushing Shusu Tie in Jiangnan','漫游苏州、湖州一带，在珍贵蜀素丝卷上挥毫《蜀素帖》，行书“中华第一美帖”问世。','Brushed his dazzling Shusu Tie on Sichuan silk in Suzhou, crowning Song running script.'],
       [1105,'开封','任书画学博士深得徽宗赏识','Imperial Doctor of Painting & Calligraphy','召入汴京任书画学博士、礼部员外郎，与蔡京、徽宗论鉴古今法帖。','Appointed Imperial Doctor of Calligraphy and Painting in Kaifeng under Emperor Huizong.'],
       [1107,'镇江','晚居镇江海岳庵创“米氏云山”卒','Mi-dot landscapes in Zhenjiang','定居润州海岳庵，以江南烟雨创水墨点染“米氏云山”，大观元年卒。','Settled in Zhenjiang, inventing wet-ink “Mi-dot” cloudy hills before passing in 1107.']],
      [1088,'文','《蜀素帖》与“米氏云山”：补齐宋四家的绝世奇才','Shusu Tie & Mi-dot clouds: completing the Four Song Calligraphers','苏轼赞他“风樯阵马，沉着痛快”。随着米芾与蔡襄同步入图，“苏、黄、米、蔡”北宋书法四大家已在青衫舆图全部齐聚，每一笔都跃动着大宋尚意美学的自由灵魂。','Praised by Su Shi as swift as wind-driven sails and battle steeds, Mi Fu’s arrival alongside Cai Xiang completes all Four Song Calligraphers in the atlas.',wiki('宋史/卷444')],
      ['1051年','1107年']);
    life('ligonglin','李公麟','Li Gonglin','beisong',1049,1106,'伯时 · 龙眠居士 · 宋画第一白描','Supreme Northern Song master of baimiao ink-line painting',['李伯时','李龙眠'],
      ['《宋史·文苑传》',wiki('宋史/卷444')],wiki('宣和畫譜'),print('李公麟.jpg',220,290,185,563,800),
      '李公麟，字伯时，号龙眠居士，舒州（今安徽桐城、舒城）人，北宋最伟大的文人画家、古器物鉴藏家，被苏轼、黄庭坚推为“宋画第一”。熙宁三年（1070年）进士，为官清正淡泊，晚年因痹疾退隐龙眠山庄。他摒弃浓艳设色，纯以简练灵动的墨线勾勒人物、鞍马与山水，将中国画“白描”技法推向绝顶，传世名作《五马图》《维摩演教图》《临韦偃牧放图》气韵高古，又编纂《考古图》影响宋代金石学。',
      'Supreme Northern Song literati painter and antiquarian (1049–1106), hailed by Su Shi as “First among Song Painters,” who elevated pure monochrome ink-line (baimiao) drawing to perfection in Five Horses.',
      '李公麟的《五马图》为什么堪称中国画史上的白描绝顶？','整卷只用极简淡墨勾线，不施重彩，却把西域进贡的五匹骏马与牵马胡人的神态、肌肉与衣褶画得呼之欲出；黄庭坚写题跋赞其笔力直追唐代韩干。','Using nothing but crisp monochrome ink lines, Five Horses captures the anatomy, spirit and ethnic attire of five tribute steeds and their Central Asian grooms with breathtaking economy.',
      [[1070,'开封','熙宁进士入京与苏轼黄庭坚雅集','Kaifeng literati circle','登进士第，与苏轼、黄庭坚、米芾、秦观雅集西园，以画名倾动汴京。','Entered Kaifeng’s inner artistic circle alongside Su Shi, Huang Tingjian and Mi Fu.'],
       [1090,'开封','绘白描绝品《五马图》名震画坛','Painting Five Horses','在御马监写生绘《五马图》，纯以墨线白描传神写照，成宋画最高典范。','Sketched imperial tribute steeds in Kaifeng to create the baimiao masterpiece Five Horses.',['约1090年 · 汴京绘《五马图》','c. 1090; Kaifeng']],
       [1106,'镇江','晚隐龙眠山庄卒于崇宁五年','Retiring to Longmian','因病致仕退隐舒州龙眠山庄，绘《山庄图》自娱，1106年卒（标江淮）。','Retired to his Longmian mountain estate in Anhui before passing in 1106.',['1106年 · 归隐龙眠山（标江淮）','1106; Jianghuai']]],
      [1090,'文','《五马图》与白描之宗：一管淡墨抵过万千丹青','Five Horses: monochrome ink outshining ten thousand pigments','在徽宗朝盛行浓丽院体花鸟之际，李公麟却化繁为简，只靠一根充满弹性与书卷气的墨线就撑起了整个文人画世界，真正实现了“画中有诗、以书入画”。','Amid lavish court color, Li Gonglin proved that a single calligraphic ink line could carry the full weight and poetry of literati painting.',wiki('宋史/卷444')],
      ['1049年','1106年']);

    path('苏门婉约词宗与两宋思想星辰 · 秦观、邵雍、吕祖谦、陈亮与叶适','Qin Guan & Song philosophical schools (1060–1223)','秦观以《鹊桥仙》冠绝婉约词坛、邵雍居洛阳成北宋五子、吕祖谦主持鹅湖之会、陈亮与叶适树起南宋浙东事功之学大旗。','Lyricist Qin Guan, cosmologist Shao Yong, and Zhedong pragmatic thinkers Lü Zuqian, Chen Liang and Ye Shi.');
    life('qinguan','秦观','Qin Guan','beisong',1049,1100,'少游 · 淮海居士 · 苏门四学士','Northern Song master of delicate ci lyrics & Four Scholars of Su Shi',['秦少游','秦淮海'],
      ['《宋史·文苑传》',wiki('宋史/卷444')],wiki('鵲橋仙_(纖雲弄巧)'),print('宋太史秦观.jpg',45,220,445,590,800),
      '秦观，字少游，一字太虚，号淮海居士，扬州高邮（今江苏高邮）人，北宋最负盛名的婉约派词宗，与黄庭坚、张耒、晁补之并称“苏门四学士”。元丰八年（1085年）进士，任太学博士、国史院编修。他的词情韵兼胜、清丽深婉，一曲《鹊桥仙》“两情若是久长时，又岂在朝朝暮暮”升华千年牛郎织女传说。元祐党争起后屡遭贬谪，远徙郴州、横州、雷州，在郴州旅舍作《踏莎行》“雾失楼台，月迷津渡”，苏轼痛惜其“山抹微云秦学士”。1100年遇赦北归卒于藤州。',
      'Foremost lyrical master of the Northern Song delicate (wanyue) ci tradition (1049–1100) and one of the Four Scholars of Su Shi, immortalized by Magpie Bridge Immortal and haunting exile lyrics.',
      '“两情若是久长时，又岂在朝朝暮暮”为何被称作七夕词绝唱？','历代七夕词多叹牛郎织女一年一会之苦，唯有秦观翻转陈意：只要真情长久，又何必计较朝夕相守！格局瞬间超越儿女私情，传唱九百年不衰。','Instead of lamenting the annual separation of Cowherd and Weaver Girl, Qin Guan elevated devotion above physical distance in two of China’s most beloved lines.',
      [[1085,'开封','登进士第入苏门任国史院编修','Entering Kaifeng & Su’s circle','受苏轼极力提携登进士第，居汴京写下《鹊桥仙》《满庭芳》等婉约名篇。','Rose in Kaifeng under Su Shi’s mentorship, composing his most luminous ci lyrics.'],
       [1096,'郴州','党争南贬郴州作《踏莎行》','Exile to Chenzhou','因元祐党籍连贬处州、郴州，于郴州旅舍写下“郴江幸自绕郴山，为谁流下潇湘去”。','Exiled to Chenzhou during factional purges, writing his haunting “Mist hides the towers” lyric.'],
       [1100,'昆仑关','远谪雷州遇赦北归卒于藤州','Final return north','再贬横州、雷州，徽宗初遇赦北返，行至广西藤州饮水而逝，年五十二（标桂境）。','Pardoned in 1100 after exile to the far south, he passed away on the journey home in Guangxi.',['1100年 · 卒于广西藤州（标桂境）','1100; Guangxi']]],
      [1096,'文','“雾失楼台”与“两情久长”：婉约词坛的至情绝响','Mist-veiled towers & enduring love: the voice of Qin Guan','王国维赞秦观“境最为凄婉”。从汴京春风里的《鹊桥仙》，到郴州孤馆里的《踏莎行》，秦观把一生跌宕都化作了宋词里最晶莹、最深情的泪光。','From bright Kaifeng springtimes to mist-shrouded southern exile, Qin Guan turned personal heartbreak into the purest music of Song ci.',wiki('宋史/卷444')],
      ['1049年','1100年']);
    life('shaoyong','邵雍','Shao Yong','beisong',1011,1077,'尧夫 · 康节先生 · 北宋五子','Northern Song philosopher & cosmologist of the Five Masters',['邵康节','邵尧夫'],
      ['《宋史·道学传》',wiki('宋史/卷427')],wiki('皇極經世書'),print('宋著作郎邵雍.jpg',115,245,420,586,800),
      '邵雍，字尧夫，自号安乐先生，范阳人（后徙共城、洛阳），北宋著名哲学家、易学家与诗人，与周敦颐、张载、程颢、程颐并称“北宋五子”。早年刻苦游学，三十年居洛阳天津桥南“安乐窝”，终身隐居不仕，却与司马光、富弼、吕公著、二程结为挚友，司马光称其“内圣外王之学”。他著《皇极经世书》以“元会运世”构建宏大宇宙历史周期模型，又绘先天八卦次序图（后世经白晋传至欧洲启发莱布尼茨二进制研究！），所作《伊川击壤集》通俗明快，谥“康节”。',
      'One of the Five Masters of Northern Song philosophy (1011–1077) who lived in Luoyang’s “Nest of Peace,” authored the cosmological Book of Supreme World-Ordering Principles, and drew hexagram diagrams that later inspired Leibniz’s binary arithmetic.',
      '邵雍的《先天八卦图》真的和现代计算机二进制有关吗？','1701年法国传教士白晋将邵雍所传《伏羲六十四卦方位图》寄给数学家莱布尼茨，莱布尼茨惊叹其阴阳爻排列与自己发明的0/1二进制完全吻合，并在1703年法国科学院论文中盛赞中华先贤！','Yes—when Jesuit Joachim Bouvet sent Shao Yong’s 64-hexagram diagram to Leibniz in 1701, Leibniz marveled that its yin–yang sequence matched his own binary notation 0–63.',
      [[1049,'洛阳','定居洛阳天津桥南筑“安乐窝”','Settling in Luoyang’s Nest of Peace','移居洛阳讲学著书，司马光、富弼为之集资购园，号“安乐窝”。','Moved to Luoyang, where admirers like Sima Guang gifted him a garden retreat named the Nest of Peace.'],
       [1065,'洛阳','撰成《皇极经世书》与先天易图','Book of Supreme World-Ordering','系统构建象数哲学与宇宙周期理论，提出以物观物的哲思方法。','Completed his cosmological treatise and hexagram diagrams in Luoyang.',['约1065年 · 洛阳著《皇极经世》','c. 1065; Luoyang']],
       [1077,'洛阳','安详卒于洛阳赐谥“康节”','Passing in Luoyang','与司马光、二程诀别后安然离世，年六十七，程颐亲撰墓志铭。','Died peacefully at sixty-six in Luoyang with Sima Guang and the Cheng brothers at his bedside.']],
      [1065,'文','洛阳安乐窝与先天易图：跨越六百年对话莱布尼茨','The Nest of Peace: a Song diagram that astounded Leibniz','在洛阳天津桥畔的小院里，邵雍不追官爵、只观天道，用阴阳六十四卦推演宇宙节律。六百多年后，他画下的那张易图漂洋过海，竟在莱布尼茨书桌上与现代二进制完成了惊人握手。','In a quiet Luoyang courtyard, Shao Yong mapped cosmic patterns into hexagram arrays that six centuries later struck Leibniz as an ancient mirror of binary math.',wiki('宋史/卷427')],
      ['1011年','1077年']);
    life('lvzuqian','吕祖谦','Lü Zuqian','nansong',1137,1181,'伯恭 · 东莱先生 · 主持鹅湖之会','Southern Song historian, educator & convener of the Goose Lake debate',['吕东莱','吕伯恭'],
      ['《宋史·儒林传》',wiki('宋史/卷434')],wiki('東萊博議'),print('宋太史吕祖谦.jpg',85,190,460,589,800),
      '吕祖谦，字伯恭，世称东莱先生，婺州（今浙江金华）人，南宋杰出思想家、史学家与教育家，与朱熹、张栻并称“东南三贤”，亦是金华学派（婺学）奠基人。他在金华创办丽泽书院，倡导博学务实、经史并重，反对门户之见。淳熙二年（1175年），他先与朱熹在寒泉精舍合编理学经典《近思录》，旋即亲自主持江西铅山“鹅湖之会”，搭建朱熹与陆九渊世纪学术大辩论的舞台。所著《东莱博议》《大事记》史识卓绝，影响深远。',
      'Southern Song historian, educator and founder of the Jinhua school (1137–1181) who co-edited Reflections on Things at Hand with Zhu Xi and convened the landmark 1175 Goose Lake philosophical debate.',
      '为什么说没有吕祖谦，就没有中国思想史上著名的“鹅湖之会”？','朱熹偏重“道问学”，陆九渊偏重“尊德性”，两派分歧尖锐。正是胸襟宽广、与双方皆为挚友的吕祖谦主动发函牵线并亲赴江西鹅湖寺主持会讲，才促成了这场中国古代最文明的学术辩论！','Bridging the rival camps of Zhu Xi and Lu Jiuyuan, the broad-minded Lü Zuqian personally organized and moderated the 1175 Goose Lake meeting, creating China’s classic model of civil scholarly debate.',
      [[1166,'金华','创办丽泽书院奠基婺学','Founding Lize Academy in Jinhua','在金华建丽泽书院讲学，订立书院规约，门生云集四方。','Founded Lize Academy in Jinhua, uniting classical learning with practical historical study.'],
       [1175,'金华','编《近思录》并主持“鹅湖之会”','Goose Lake debate & Reflections','与朱熹合编《近思录》，随后主持江西鹅湖之会调和朱陆异同（标金华婺学基地）。','Co-compiled Reflections on Things at Hand and convened the historic Goose Lake debate.',['1175年 · 主持鹅湖之会（标金华）','1175; Goose Lake / Jinhua']],
       [1181,'金华','奉诏编《皇朝文鉴》病逝年四十五','Passing at 45','编纂《皇朝文鉴》一百五十卷保存北宋文献，淳熙八年积劳早逝。','Compiled a 150-juan anthology of Northern Song prose before dying from overwork at forty-four.']],
      [1175,'文','丽泽书院与鹅湖之会：宽容理性的学术桥梁','Lize Academy and Goose Lake: the bridge-builder of Song thought','历史上最珍贵的学者，往往不是嗓门最大的辩手，而是能让不同学派坐下来平等对话的搭桥人。吕祖谦用“讲实理、育实材、求实用”的婺学精神，撑起了南宋最开放的书院气象。','The rarest thinkers are bridge-builders: by bringing Zhu Xi and Lu Jiuyuan to the same table, Lü Zuqian modeled open-minded scholarship for generations.',wiki('宋史/卷434')],
      ['1137年','1181年']);
    life('chenliang','陈亮','Chen Liang','nansong',1143,1194,'同甫 · 龙川先生 · 永康学派','Southern Song pragmatic thinker, patriot & close friend of Xin Qiji',['陈同甫','陈龙川'],
      ['《宋史·陈亮传》',wiki('宋史/卷436')],wiki('龍川文集'),print('陳亮.jpg',135,150,275,564,800),
      '陈亮，字同甫，号龙川，婺州永康（今浙江永康）人，南宋杰出唯物主义思想家、政论家与豪放词人，永康学派创始人。他一生力主抗金北伐，多次上《中兴五论》痛斥偏安苟且；与理学大师朱熹展开著名“王霸义利之辨”，主张“功到成处，便是有德；事到济处，便是有理”，旗帜鲜明捍卫事功实用。淳熙十五年（1188年）冬赴铅山鹅湖与挚友辛弃疾抵足夜谈十日，留下《破阵子》等千古唱和。绍熙四年（1193年）五十一岁始中状元，次年病逝。',
      'Founder of the Yongkang pragmatic school (1143–1194), fearless advocate of northern recovery, philosophical debater against Zhu Xi, and bosom friend of patriot-lyricist Xin Qiji.',
      '陈亮和朱熹吵得最凶的“义利之辨”在争什么？','朱熹强调先正心诚意、严分“天理人欲”；陈亮则尖锐指出如果只谈空洞心性却救不了江山百姓，那才是假道学——“汉唐英雄也有功于生民”，把现实功利与民生救国理直气壮地摆上了台面！','Against Zhu Xi’s strict separation of pure moral principle from practical results, Chen Liang argued that real achievements protecting the people are themselves moral virtue.',
      [[1178,'杭州','诣临安上《中兴五论》力主北伐','Memorials for northern recovery','多次赴南宋行在临安上书孝宗痛陈北伐大计，辞气激烈震动朝野。','Traveled to Hangzhou to submit fiery memorials urging Emperor Xiaozong to reclaim the north.'],
       [1188,'永康','鹅湖与辛弃疾抵足夜谈十日','Ten days with Xin Qiji','与辛弃疾在鹅湖盘桓十日纵论天下与抗金，又与朱熹书信激辩义利（标故里永康）。','Spent ten unforgettable days debating national recovery with Xin Qiji and exchanging letters with Zhu Xi.',['1188年 · 鹅湖夜话与义利之辨（标永康）','1188; Goose Lake / Yongkang']],
       [1193,'杭州','五十一岁状元及第次年病逝','Top exam laureate at 51','屡遭诬陷下狱仍百折不挠，绍熙四年光宗亲擢状元，未及赴任次年卒。','After repeated imprisonments, placed first in the 1193 palace exam before passing the next year.']],
      [1188,'文','义利之辨与鹅湖夜话：永康铁汉的事功呐喊','Principle vs. results: the pragmatic thunder of Chen Liang','在空谈心性渐成风气的南宋，陈亮像一团不肯熄灭的烈火，一边与朱熹笔战“王霸义利”，一边和辛弃疾醉里挑灯看剑。他证明中国儒学从来不只是书斋静坐，更有经世济民的滚烫担当。','Debating Zhu Xi by letter and drinking with Xin Qiji by candlelight, Chen Liang kept alive the fiery, practical conscience of Chinese Confucianism.',wiki('宋史/卷436')],
      ['1143年','1194年']);
    life('yeshi','叶适','Ye Shi','nansong',1150,1223,'正则 · 水心先生 · 永嘉学派集大成','Southern Song pragmatic philosopher & champion of commerce and statecraft',['叶水心','叶正则'],
      ['《宋史·叶适传》',wiki('宋史/卷434')],wiki('水心文集'),print('Ye_Shi_wzm.jpg',285,15,215,800,600),
      '叶适，字正则，号水心居士，温州永嘉（今浙江温州）人，南宋杰出思想家、文学家与政治家，永嘉学派集大成者。淳熙五年（1178年）进士第二名，历任兵部侍郎、知建康府兼沿江制置使，开禧北伐之际镇守建康、组织民兵保境安民。他在思想史上极具前瞻性：尖锐批评传统“重农抑商”观念，提出“四民交致其用”“通商惠工”的工商并重学说，又以“道在物中”反对空谈玄理。晚年退居温州水心村讲学十六年，著《习学记言序目》，影响后世浙东实学数百年。',
      'Synthesizer of the Yongjia school of Southern Song pragmatism (1150–1223) who defended Jiankang during wartime, challenged ancient anti-merchant dogma, and argued that commerce and crafts enrich the nation.',
      '为什么现代温州商业文化常把叶适尊为思想先驱？','早在八百年前的南宋，叶适就公开反驳“抑末厚本”，指出“夫四民交致其用，而后治化兴，抑末厚本，非正论也”——肯定商人与工匠对社会财富和国家兴盛的正当贡献！','Eight hundred years ago, Ye Shi publicly refuted anti-commercial orthodoxy, arguing that farmers, artisans, scholars and merchants must all flourish together for a prosperous society.',
      [[1178,'杭州','淳熙五年进士榜眼步入仕途','Second-place exam laureate','二十九岁登进士第二名，旋即以务实政论名动南宋士林。','Placed second in the 1178 imperial examinations and rose rapidly as a reform-minded thinker.'],
       [1206,'江宁','开禧年间知建康府筹划江防','Defending Jiankang','出任知建康府兼沿江制置使，修堡坞、练民兵，在战火中稳住长江防线。','Governed Nanjing and fortified the Yangtze frontier during the Kaixi war.'],
       [1223,'温州','退居温州水心村讲学十六年卒','Sixteen years teaching in Wenzhou','晚年归居温州水心村著《习学记言序目》，倡“通商惠工”，嘉定十六年卒。','Taught sixteen years in Wenzhou, leaving a pioneering philosophy of commerce and empirical inquiry.']],
      [1223,'文','“四民交致其用”：八百年前的永嘉工商实学','All four classes flourishing together: Yongjia pragmatism','当同时代多数儒者还在羞于言利时，叶适在温州水心村冷静地写下了“抑末厚本，非正论也”。这份尊重工商与实证的思想火种，穿越八百年依然在东南沿海熠熠生辉。','While most Confucians looked down on trade, Ye Shi argued calmly from Wenzhou that suppressing merchants weakens the realm—an insight that still resonates eight centuries later.',wiki('宋史/卷434')],
      ['1150年','1223年']);
  }

  // XXXIV. 明清吴门性灵与近现代史学群星 (13 figures -> 575 figures; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,shixue:true,
    title:['明清吴门性灵与近现代史学群星','Ming Wumen arts & modern Chinese historiography']});
  Object.assign(places,{
    昆山:['Kunshan, Jiangsu',120.98,31.39],公安:['Gong’an, Hubei',112.23,30.06],
    松江:['Songjiang (Huating), Shanghai',121.23,31.03],北京:['Beijing',116.40,39.90],
    上海:['Shanghai',121.47,31.23],昆明:['Kunming, Yunnan',102.71,25.04],
    香港:['Hong Kong',114.17,22.32],吴江:['Wujiang (Kaixiangong), Jiangsu',120.64,31.14],
    台北:['Taipei, Taiwan',121.56,25.03]
  });
  {
    const wurl=x=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(x);
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('明代吴门画派与散文巨匠 · 沈周、文徵明、徐渭与归有光','Ming Wumen masters & prose (1467–1593)','沈周开吴门画派、文徵明诗书画四绝、徐渭青藤书屋创大写意、归有光以《项脊轩志》动人千古，绘就明代江南最温润又最炽热的文人画卷。','Shen Zhou, Wen Zhengming, Xu Wei and Gui Youguang—the artistic and literary soul of Ming Jiangnan.');
    life('shenzhou','沈周','Shen Zhou','ming',1427,1509,'启南 · 石田先生 · 吴门画派鼻祖','Founder of the Ming Wumen painting school & foremost of the Four Masters',['沈石田','白石翁'],
      ['《明史·隐逸传》',wiki('明史/卷298')],wurl('沈周'),print('Shen_Zhou_at_age_80.Palace_Museum_Beijing.jpg',115,315,270,566,800),
      '沈周，字启南，号石田，晚号白石翁，长洲（今江苏苏州）人，明代杰出画家、诗人，“明四家”（沈周、文徵明、唐寅、仇英）之首，吴门画派创始人。他出身江南书画世家，终身隐居不仕、侍母尽孝，筑“有竹居”吟诗作画。其山水上追董巨与元四家，融合黄公望的苍润与倪瓒的简远，《庐山高图》《沧州趣图》雄浑浑厚，又首创文人写意花鸟《卧游图》。门下文徵明、唐寅皆成一代宗师，80岁自题肖像藏北京故宫博物院。',
      'Founder of the Wumen school and leader of the Four Masters of Ming (1427–1509) who declined office in Suzhou, synthesized Yuan masters in Majestic Mount Lu, and mentored Wen Zhengming and Tang Yin.',
      '沈周画的《庐山高图》是给谁祝寿的？','成化三年（1467年）沈周为老师陈宽七十寿辰精心绘制《庐山高图》，以巍峨高山比喻师恩崇高，今藏台北故宫博物院，被公认为吴门画派的开山丰碑。','He painted Majestic Mount Lu in 1467 to honor his teacher Chen Kuan’s seventieth birthday—now a centerpiece of the National Palace Museum in Taipei.',
      [[1467,'苏州','四十岁绘《庐山高图》为师祝寿','Painting Majestic Mount Lu','为恩师陈宽七十大寿绘《庐山高图》，奠定吴门画派雄浑温润之宗。','Painted Majestic Mount Lu for his teacher’s birthday, inaugurating the Wumen school.'],
       [1495,'苏州','筑有竹居传授文徵明唐寅画艺','Mentoring Wen Zhengming & Tang Yin','终身不仕，在苏州相城有竹居讲艺论诗，培育文徵明等一代画坛巨匠。','Taught Wen Zhengming and Tang Yin from his Bamboo Residence in Suzhou.',['约1495年 · 苏州有竹居','c. 1495; Suzhou']],
       [1506,'苏州','八十岁留自题肖像正德四年卒','Portrait at 80 & passing','八十岁作自题像诗坦然面对生死，1509年卒于苏州，年八十三。','Inscribed his famous 80-year-old portrait (Beijing Palace Museum) before passing at eighty-two.']],
      [1467,'文','《庐山高图》与有竹居：吴门画派的温厚开山','Majestic Mount Lu: gentle founder of the Wumen school','沈周一生不求官爵、只守江南烟水与师友温情，八十岁对着肖像笑题“人谓眼差小，又说颧太窄，我自不能知，亦不知其失”。这份从容宽厚，正是吴门画派最迷人的底色。','Declining office for friendship and Jiangnan hills, Shen Zhou inscribed his own 80-year-old portrait with gentle humor—capturing the warm soul of Wumen art.',wiki('明史/卷298')],
      ['1427年','1509年']);
    life('wenzhengming','文徵明','Wen Zhengming','ming',1470,1559,'徵仲 · 衡山居士 · 吴门四才子','Polymath of Ming Suzhou excelling in poetry, prose, calligraphy & painting',['文壁','文衡山'],
      ['《明史·文苑传》',wiki('明史/卷287')],wurl('文徵明'),print('Portrait_of_Wen_Zhengming.jpg',270,310,205,761,800),
      '文徵明，初名壁，字徵明，更字徵仲，号衡山居士，长洲（今江苏苏州）人，明代杰出书画家、文学家，与唐寅、祝允明、徐祯卿并称“吴门四才子”，与沈周、唐寅、仇英并称“明四家”。他早年九次乡试落第仍笃志不倦，学画于沈周、学书于李应祯、学文于吴宽，五十四岁始以岁贡入京任翰林院待诏，三年即辞官归苏州主持吴门艺坛三十余年。其小楷《离骚经》、行书《赤壁赋》与青绿细笔《拙政园图》清雅绝伦，九十岁伏案书墓志铭掷笔而逝。',
      'Suzhou polymath (1470–1559), one of both the Four Talents and Four Masters of Ming, who persevered through nine failed exams to lead Jiangnan poetry, calligraphy and painting until dying brush-in-hand at ninety.',
      '文徵明九次乡试落榜，是怎么成为晚明文坛盟主的？','他从不因科场失意自暴自弃，反而每天清晨临写《千字文》十本、深耕诗文书画，连九十岁高龄去世当天都还在替人书写墓志铭——用七十年的“笨功夫”熬出了最清雅的传奇！','Unbroken by nine exam failures, he copied the Thousand Character Classic ten times every morning and brushed his final inscription on the very day he died at ninety.',
      [[1500,'苏州','师承沈周跻身吴门四才子','Wumen Four Talents','在苏州随沈周学画，与唐寅、祝允明诗酒唱和，声誉渐隆。','Trained under Shen Zhou and joined Tang Yin and Zhu Yunming as Suzhou’s celebrated Four Talents.',['约1500年 · 苏州吴门','c. 1500; Suzhou']],
       [1523,'北京','五十四岁入京任翰林院待诏','Hanlin Academy in Beijing','以岁贡推荐入北京任翰林待诏参修《武宗实录》，厌倦官场三年后乞归。','Served three years at the Hanlin Academy in Beijing before happily retiring home.'],
       [1551,'苏州','主持吴门艺坛绘《拙政园图》至九十岁','Leading Suzhou arts to age 90','归隐玉磬山房三十余年，绘《拙政园图》《真赏斋图》，1559年九十岁掷笔而逝。','Led Suzhou’s cultural world for over three decades, passing brush-in-hand at ninety in 1559.']],
      [1551,'文','九试不第到九十掷笔：文徵明的“衡山清风”','From nine failed exams to dying brush-in-hand at ninety','唐寅靠天才惊艳，文徵明却靠七十年的清正与坚持成为吴门灵魂。他定下的“不与藩王、宦官、外夷作画”三不戒律，让江南文人画有了挺直的骨气。','Where Tang Yin dazzled with flash, Wen Zhengming anchored Ming art through seventy years of discipline and fierce personal integrity.',wiki('明史/卷287')],
      ['1470年','1559年']);
    life('xuwei','徐渭','Xu Wei','ming',1521,1593,'文长 · 青藤道士 · 大写意鼻祖','Ming visionary painter, dramatist & strategist of Shaoxing',['徐文长','青藤道士','天池生'],
      ['《明史·文苑传》',wiki('明史/卷288')],wurl('徐渭'),print('Xu_Wei_portrait.jpg',85,175,365,525,800),
      '徐渭，字文长，号青藤道士、天池生，山阴（今浙江绍兴）人，明代最具狂放天才气质的画家、书法家、戏曲家与军事幕僚。少聪颖却八次乡试不第，曾入浙直总督胡宗宪幕府参与东南抗倭谋划，代写《献白鹿表》名动朝野。胡宗宪获罪下狱后徐渭忧惧发狂，入狱七年获友人张元忭营救出狱。他以淋漓泼墨创立中国大写意花鸟画，《墨葡萄图》《杂花图卷》打破工细束缚；撰杂剧《四声猿》与首部南戏理论《南词叙录》。齐白石自叹“恨不生三百年前，为青藤磨墨理纸”。',
      'Fierce Ming genius of Shaoxing (1521–1593), anti-pirate strategist, playwright of Four Cries of the Gibbon, and founder of bold splashing-ink xieyi flower painting admired by Bada Shanren and Qi Baishi.',
      '为什么齐白石和郑板桥都自称是“青藤门下走狗”？','在徐渭之前，花鸟画多讲求工整秀雅；徐渭把满腔悲愤化作奔腾不羁的泼墨狂草，在《墨葡萄图》上题“半生落魄已成翁，独立书斋啸晚风”，彻底解放了中国写意画的灵魂！','Xu Wei shattered polite, tidy flower painting with tempestuous splashing ink and raw personal emotion—liberating expressive Chinese brushwork for the next four centuries.',
      [[1558,'杭州','入胡宗宪幕府筹划东南抗倭','Advisor to Hu Zongxian','受浙直总督胡宗宪礼聘入幕，出谋划策抗击倭寇并草拟《献白鹿表》。','Advised Supreme Commander Hu Zongxian in Hangzhou during coastal anti-pirate campaigns.'],
       [1573,'绍兴','出狱后居青藤书屋创大写意画','Green Vine Study & ink revolution','历经七年牢狱重获自由，居绍兴青藤书屋泼墨作《墨葡萄图》与《四声猿》。','Released after seven years in prison, forged splashing-ink xieyi painting in Shaoxing’s Green Vine Study.'],
       [1593,'绍兴','贫病交加卒于绍兴留青藤墨魂','Passing in Shaoxing','晚年穷困卖画为生，万历二十一年病逝绍兴，袁宏道为作传令其名震海内。','Died in poverty in 1593 before Yuan Hongdao’s biography propelled his art to eternal fame.']],
      [1573,'文','《墨葡萄图》与青藤书屋：泼墨炸开的大写意革命','Ink Grapes in Green Vine Study: the splashing-ink revolution','“笔底明珠无处卖，闲抛闲掷野藤中。”一生坎坷疯癫的徐渭，把所有的不平与孤傲都倾泻进一池浓墨里，成就了明清写意花鸟最惊雷般的一声呐喊。','“Nowhere to sell the bright pearls beneath my brush—toss them freely among wild vines.” Xu Wei poured a shattered life into thunderous ink that transformed Chinese art.',wiki('明史/卷288')],
      ['1521年','1593年']);
    life('guiyouguang','归有光','Gui Youguang','ming',1507,1571,'熙甫 · 震川先生 · 《项脊轩志》','Ming prose master & author of Record of Xiangji Studio',['归震川','归熙甫'],
      ['《明史·文苑传》',wiki('明史/卷287')],wiki('項脊軒志'),print('Gui_Youguang.jpg',115,380,175,393,800),
      '归有光，字熙甫，号震川，昆山（今江苏昆山）人，明代中后期最伟大的散文家，“唐宋派”核心代表。他九岁能文，却八次会试落第，在嘉定安亭江边讲学二十年，直至六十岁（1565年）才考中进士，官终南京太仆寺丞。面对当时“文必秦汉”的拟古风气，归有光力主回归唐宋古文自然真挚传统，尤擅以极其平实的家常琐事抒写深沉骨肉之情——十八岁所作《项脊轩志》及后来补记的“庭有枇杷树，吾妻死之年所手植也，今已亭亭如盖矣”，成为中国古代抒情散文千古绝唱。',
      'Great Ming prose master of Kunshan (1507–1571) who resisted sterile archaism, passed the metropolitan exam at age sixty, and moved generations with the quiet domestic grief of Record of Xiangji Studio.',
      '《项脊轩志》最后那句枇杷树，为什么能让千年读者瞬间落泪？','全文没有一句嚎啕大哭，只是在写完老屋与亲人记忆十余年后，轻轻补了一句“庭有枇杷树，吾妻死之年所手植也，今已亭亭如盖矣”——树越长越茂盛，人却永不归来，克制到了极致反而最痛彻心扉。','Without a single dramatic outcry, a brief postscript noting how the loquat tree planted the year his wife died now stands tall as a canopy turns quiet restraint into unbearable tenderness.',
      [[1524,'昆山','十八岁在昆山老屋作《项脊轩志》','Writing Record of Xiangji Studio','修葺百年老屋南阁子并作《项脊轩志》，后补记亡妻手植枇杷树成千古绝唱。','Renovated his tiny Kunshan study at eighteen and later added his immortal postscript on the loquat tree.'],
       [1542,'上海','徙居嘉定安亭江讲学二十年','Twenty years teaching at Anting','八次会试不第，在安亭江畔设馆授徒，弟子数百人，被尊“震川先生”（标上海嘉定）。','Taught hundreds of students along the Anting River near Shanghai through decades of exam setbacks.',['1542—1565年 · 安亭讲学（标上海嘉定）','1542–1565; Jiading, Shanghai']],
       [1565,'北京','六十岁登进士第后任南京太仆寺丞','Exam success at 60 & passing','嘉靖四十四年六十岁终登进士第，任长兴知县、南京太仆寺丞，1571年卒。','Finally passed the jinshi exam at sixty in 1565 and served until his death in 1571.']],
      [1524,'文','《项脊轩志》：一棵枇杷树撑起的明代真情散文','Record of Xiangji Studio: a loquat tree and Ming prose renewal','当满朝文人都在模仿秦汉古奥字句时，归有光低头看见了漏雨的小阁楼、祖母轻掩的门扉、亡妻手植的枇杷树。他证明了最伟大的文章，永远长在最真诚的人间烟火里。','While court writers imitated ancient bronze inscriptions, Gui Youguang looked at a leaky attic and a growing loquat tree—proving great prose grows from honest human love.',wiki('明史/卷287')],
      ['1507年','1571年']);

    path('晚明性灵、南北宗论与“史学二陈” · 袁宏道、董其昌、陈垣与陈寅恪','Late Ming spirit & the Two Chens of modern history (1595–1969)','袁宏道倡“独抒性灵”、董其昌立南北宗画论、陈垣精研校勘宗教史、陈寅恪以“独立之精神，自由之思想”照亮现代中国学术。','Yuan Hongdao, Dong Qichang, and modern China’s twin historiographical titans Chen Yuan and Chen Yinke.');
    life('yuanhongdao','袁宏道','Yuan Hongdao','ming',1568,1610,'中郎 · 石公 · 公安派领袖','Leader of the late Ming Gong’an school championing personal authenticity',['袁中郎','袁石公'],
      ['《明史·文苑传》',wiki('明史/卷288')],wiki('滿井遊記'),print('袁宏道.jpg',380,65,245,744,800),
      '袁宏道，字中郎，号石公，湖广公安（今湖北公安）人，晚明文学革新“公安派”核心领袖，与兄袁宗道、弟袁中道并称“三袁”。万历二十年（1592年）进士，任吴县（今苏州）知县政声卓著，却因厌倦官场繁文缛节辞官漫游西湖、绍兴。他受思想家李贽启发，旗帜鲜明提出“独抒性灵，不拘格套”，反对复古抄袭，极力推崇《水浒传》《金瓶梅》与民间山歌的真情实感。其游记小品《满井游记》《晚游六桥待月记》清新灵动，并慧眼发掘徐渭传世画名。',
      'Leader of the late Ming Gong’an literary school (1568–1610) who championed “expressing one’s innate spirit without rigid formulas,” wrote sparkling travel vignettes, and rescued Xu Wei from obscurity.',
      '袁宏道对明清白话小说有什么惊人的前瞻评价？','在士大夫把小说视为“小道”的明代，袁宏道公开把《水浒传》与《史记》、把《西厢记》与《离骚》并列，认为真性情的白话文学远胜虚伪的复古诗文！','At a time when scholars dismissed fiction, Yuan Hongdao ranked Water Margin alongside the Shiji, declaring heartfelt vernacular writing superior to stiff archaic imitation.',
      [[1595,'苏州','任吴县令漫游江南倡“独抒性灵”','Magistrate of Suzhou & Xingling','任吴县知县廉明高效，旋即弃官游西湖、绍兴，发掘徐渭并确立公安派纲领。','Governed Suzhou with acclaim before resigning to roam Jiangnan, championing Xingling authenticity and discovering Xu Wei.'],
       [1599,'北京','任顺天府教授作《满井游记》','Spring Outing at Manjing','复出任顺天府儒学教授，春游北京郊外写就清新名篇《满井游记》。','Wrote his beloved spring vignette Excursion to Manjing outside Beijing.'],
       [1610,'公安','官至稽勋郎中归乡公安病逝','Return to Gong’an & passing','辞官归湖北公安营建柳浪馆，万历三十八年卒，年仅四十三岁。','Retired home to Gong’an in Hubei, where he passed at forty-two in 1610.']],
      [1595,'文','“独抒性灵，不拘格套”：晚明小品文的清风','Expressing innate spirit: the fresh breeze of late Ming essays','无论是西湖月色下的游人如织，还是北京早春柳条将舒未舒的生机，在袁宏道笔下都鲜活如昨。他替晚明文坛打开了一扇透气的大窗，也让“性灵”成了中国散文最灵动的基因。','Whether describing moonlit crowds at West Lake or Beijing’s earliest spring thaw, Yuan Hongdao threw open the windows of Ming prose to fresh air and genuine feeling.',wiki('明史/卷288')],
      ['1568年','1610年']);
    life('dongqichang','董其昌','Dong Qichang','ming',1555,1636,'玄宰 · 思白 · 南北宗画论宗师','Late Ming painter, calligrapher & theorist of the Northern/Southern schools',['董玄宰','董思白','香光居士'],
      ['《明史·文苑传》',wiki('明史/卷288')],wurl('董其昌'),print('董其昌.jpg',365,95,165,800,744),
      '董其昌，字玄宰，号思白、香光居士，松江华亭（今上海松江）人，晚明最具影响力的书画家、鉴藏家与美术理论家。万历十七年（1589年）进士，官至南京礼部尚书。他总结历代山水画史，提出著名的“南北宗论”——借禅宗南北分派，将重水墨渲染与文人意趣的王维、董巨、元四家尊为“南宗”正脉，深刻左右了此后三百年清代画坛与康熙、乾隆宫廷审美。其行草书飘逸秀润，《秋兴八景图》空灵疏秀，并创“松江画派”。',
      'Preeminent late Ming painter, calligrapher and art theorist from Songjiang (1555–1636) whose Northern and Southern Schools theory canonized literati ink painting for three centuries.',
      '董其昌的“南北宗论”是按地理南北划分的吗？','不是！他借禅宗“南顿北渐”比喻艺术风格：北宗指李思训、马远、夏圭等工整刚健的青绿院体画，南宗指王维、董源、黄公望等注重笔墨写意与顿悟意趣的文人水墨画。','Not geographic—borrowing Chan Buddhism’s Sudden/Gradual split, he contrasted crisp academic court painting (“Northern”) with expressive literati ink landscapes (“Southern”).',
      [[1589,'北京','万历进士入翰林兼擅书画鉴藏','Hanlin scholar in Beijing','登进士第授翰林编修，广泛观摩京师及江南名迹，酝酿书画理论体系。','Entered the Hanlin Academy and studied masterworks across northern and southern collections.'],
       [1620,'松江','绘《秋兴八景图》立“南北宗论”','Eight Autumn Scenes & art theory','在华亭画禅室著《画旨》《画眼》，绘《秋兴八景图》，确立文人画理论正统。','Painted Eight Autumn Scenes and crystallized his Northern/Southern Schools theory in Songjiang.'],
       [1636,'松江','官至礼部尚书卒于华亭年八十二','Passing in Songjiang','崇祯间官至南京礼部尚书，1636年卒于故里，谥文敏。','Served as Minister of Rites in Nanjing before passing in Songjiang at eighty-one.']],
      [1620,'文','《画禅室随笔》与南北宗论：重塑三百年中国画史的理论家','Notes from the Painting-Chan Studio: reshaping Chinese art history','无论后人如何评说董其昌的画史偏爱，他把山水画从“模仿山川外貌”彻底推向“笔墨抽象结构与文人意境”，开启了清代四王、八大与石涛共同对话的广阔美学空间。','By elevating ink brushwork and inner spirit over literal scenery, Dong Qichang framed the aesthetic conversation of Qing painting from the Four Wangs to Shitao.',wiki('明史/卷288')],
      ['1555年','1636年']);
    life('chenyuan','陈垣','Chen Yuan','roc',1880,1971,'援庵 · 史学四大家 · 辅仁北师大校长','Modern Chinese historian of religion & textual criticism, one of the Four Great Historians',['陈援庵'],
      ['维基百科 · 陈垣与《史讳举例》',wurl('陈垣')],wurl('史讳举例'),print('Chen_Yuan.jpg',165,80,295,607,800),
      '陈垣，字援庵，广东新会人，中国近现代杰出历史学家、教育家，与陈寅恪、吕思勉、钱穆并称现代“史学四大家”，又与陈寅恪并誉“史学二陈”。早年自学成才，精研中国宗教史（景教、摩尼教、伊斯兰教、佛教与基督教入华史）、元史、年代学与校勘学，所著《元西域人华化考》《史讳举例》《校勘学释例》《中西回史日历》皆为开山典范，毛泽东称其为“国宝”。1926年起长期担任辅仁大学校长，抗战北平沦陷期间坚持气节写就“抗战史学”名著，新中国成立后任北京师范大学校长至逝世。',
      'Self-taught titan of modern Chinese historiography (1880–1971), paired with Chen Yinke as the “Two Chens,” who pioneered Chinese religious history, chronology and textual criticism while leading Fu Jen and Beijing Normal University.',
      '陈垣在日伪占领下的北平写了哪些“以史明志”的著作？','七七事变后北平沦陷，陈垣坚守辅仁大学不向日伪低头，接连写出《明季滇黔佛教考》《清初僧诤记》《通鉴胡注表微》，借明末清初遗民高僧的气节激励国人，史称“有意义之史学”！','During the Japanese occupation of Beijing, he remained at Fu Jen University and wrote histories of late-Ming loyalist monks and Hu Sanxing’s Song-collapse commentary to quietly sustain national resolve.',
      [[1923,'北京','撰《元西域人华化考》奠基宗教史学','Western Regions Scholars in Yuan','任北京大学研究所国学门导师，以精密考据开创中国多元宗教史与历史年代学。','Pioneered the study of religious exchange and historical chronology in Beijing.'],
       [1926,'北京','执掌辅仁大学抗战坚守北平气节','President of Fu Jen University','任辅仁大学校长二十余年，北平沦陷期间著《通鉴胡注表微》明志抗敌。','Led Fu Jen University for over two decades, maintaining moral defiance throughout the wartime occupation.'],
       [1952,'北京','任北京师范大学校长桃李满天下','President of Beijing Normal University','1952年起任北京师范大学校长兼中科院历史二所所长，1971年病逝北京，年九十二。','Served as President of Beijing Normal University until his passing at ninety-one in 1971.']],
      [1926,'史','“史学二陈”与有意义之史学：从自学奇才到北平国宝','The Two Chens & meaningful history: Beijing’s scholarly bedrock','没有留洋学位，全凭苦读与严谨实证成为世界公认的宗教史与校勘学泰斗。在北平最黑暗的沦陷岁月里，陈垣用《通鉴胡注表微》证明了考据之学同样能挺起民族的脊梁。','Self-taught yet globally revered, Chen Yuan proved during occupied Beijing’s darkest winters that rigorous textual scholarship can also be an act of quiet patriotism.',wurl('陈垣')],
      ['1880年','1971年']);
    life('chenyinke','陈寅恪','Chen Yinke','roc',1890,1969,'鹤寿 · 教授的教授 · 独立之精神','Polyglot modern historian of Sui–Tang China & Qinghua mentor',['陈恪'],
      ['维基百科 · 陈寅恪与《隋唐制度渊源略论稿》',wurl('陈寅恪')],wurl('柳如是别传'),print('陈寅恪.jpg',60,115,430,541,800),
      '陈寅恪，江西义宁（今修水）人，生于长沙，中国现代最具传奇色彩的历史学家与古典文学研究大家，位列“史学四大家”。青年游学日本、德国、瑞士、法国与美国十六年，通晓梵文、巴利文、藏文、满文、蒙文、突厥文等二十余种古今文字，1925年应聘清华大学国学研究院四大导师，被梁启超赞为“教授的教授”。1929年为王国维撰碑铭“独立之精神，自由之思想”传诵天下。抗战流亡昆明著《隋唐制度渊源略论稿》《唐代政治史述论稿》；晚年在广州中山大学双目失明仍口述完成八十五万字《柳如是别传》。',
      'Legendary polyglot historian (1890–1969) fluent in over twenty languages, “professor of professors” at Tsinghua, author of foundational Sui–Tang institutional studies, and blind author of the monumental Biography of Liu Rushi.',
      '陈寅恪晚年双目失明，是怎么写完八十五万字《柳如是别传》的？','他靠惊人的记忆力背诵浩如烟海的明清诗集与史料，在广州康乐园请助手黄萱逐字查核古籍、由他口述成章，历时十年写成这部“以诗证史”的巅峰巨著！','Relying on an astonishing memory of Ming–Qing poetry and archives, he dictated 850,000 characters over a decade in Guangzhou with his assistant Huang Xuan checking every citation.',
      [[1925,'北京','任清华大学国学研究院四大导师','Tsinghua Institute of Chinese Learning','与王国维、梁启超、赵元任同任清华导师，1929年撰《王观堂先生纪念碑铭》。','Joined Tsinghua’s four great mentors and penned the immortal Wang Guowei memorial inscription in 1929.'],
       [1940,'昆明','西南联大著隋唐史双璧名著','Sui–Tang masterpieces in Kunming','抗战南迁任教西南联大，著《隋唐制度渊源略论稿》《唐代政治史述论稿》奠基现代唐史研究。','Authored his revolutionary Sui–Tang institutional and political histories during wartime exile in Kunming.'],
       [1964,'广州','康乐园盲目口述成《柳如是别传》','Biography of Liu Rushi in Guangzhou','任教广州中山大学，双目失明膑足卧榻仍坚持十年口述完成八十五万字巨著，1969年卒。','Despite total blindness at Sun Yat-sen University, completed his 850,000-character Biography of Liu Rushi before passing in 1969.']],
      [1925,'文','“独立之精神，自由之思想”：清华园到康乐园的不灭灯火','Independent spirit, free thought: from Tsinghua to Guangzhou','从清华园石碑上的十二个字，到广州康乐园盲目口述十年写就的《柳如是别传》，陈寅恪用一生守护着学术尊严与文化薪火，至今仍是无数读书人心中的精神坐标。','From twelve immortal words carved at Tsinghua to ten years of blind dictation in Guangzhou, Chen Yinke remains the enduring north star of Chinese scholarly integrity.',wurl('陈寅恪')],
      ['1890年','1969年']);

    path('现代通史、古史辨、社会学与历史地图泰斗 · 吕思勉、钱穆、顾颉刚、费孝通与谭其骧','Modern general history, sociology & historical geography (1923–1987)','吕思勉开白话通史先河、钱穆《国史大纲》倡温情敬意、顾颉刚创古史辨与《禹贡》、费孝通写《乡土中国》、谭其骧主编《中国历史地图集》压轴致敬青衫舆图！','Lü Simian, Qian Mu, Gu Jiegang, Fei Xiaotong and Tan Qixiang—the architects of modern Chinese historiography and historical cartography.');
    life('lvsimian','吕思勉','Lü Simian','roc',1884,1957,'诚之 · 史学四大家 · 《白话本国史》','Modern Chinese historian who read the Twenty-Four Histories multiple times',['吕诚之'],
      ['维基百科 · 吕思勉与《白话本国史》',wurl('吕思勉')],wurl('白话本国史'),print('Lü_Simian.jpg',45,65,485,578,800),
      '吕思勉，字诚之，江苏常州人，中国现代最具功力的通史大家，与陈垣、陈寅恪、钱穆并称“史学四大家”。他早年自学成才，曾两度通读整部《二十四史》并做海量札记，1923年出版中国第一部用白话文写成的通史巨著《白话本国史》，以严谨社会经济视角颠覆旧式帝王家谱史观。自1926年起长期在上海光华大学（今华东师范大学前身）任教，培养了钱穆（中学时代弟子）、严耕望、谭其骧等大批史学名家，著有《中国通史》《先秦史》《秦汉史》《两晋南北朝史》《隋唐五代史》等千万言巨著。',
      'One of modern China’s Four Great Historians (1884–1957), who read the entire Twenty-Four Histories multiple times, authored China’s first vernacular general history, and mentored Qian Mu and Tan Qixiang.',
      '吕思勉的中学学生里居然走出过另一位“史学四大家”？','正是钱穆！吕思勉在常州府中学堂教历史时，就曾破格赏识并启发少年钱穆，后来在上海又指导青年谭其骧，堪称现代中国史学的“超级导师”！','Yes—he taught young Qian Mu in Changzhou middle school and later guided Tan Qixiang in Shanghai, nurturing an entire generation of modern historians.',
      [[1923,'上海','出版中国首部《白话本国史》','China’s first vernacular history','在上海商务印书馆出版《白话本国史》，首开现代白话通史与社会史先河。','Published China’s first vernacular general history with Commercial Press in Shanghai.'],
       [1940,'上海','上海孤岛闭门著成《中国通史》','General History of China in wartime','抗战期间坚守上海光华大学，闭门潜心撰成《中国通史》与多部断代史巨著。','Wrote his classic General History of China and multi-volume dynastic histories in wartime Shanghai.'],
       [1957,'上海','执教华东师大病逝留千万言史稿','Passing at East China Normal Univ.','新中国成立后任华东师范大学历史系教授，1957年病逝上海，遗泽深远。','Taught at East China Normal University until his passing in Shanghai in 1957.']],
      [1923,'史','通读二十四史两遍：《白话本国史》的厚重底气','Reading the Twenty-Four Histories twice: Lü Simian’s depth','在浮躁与标签盛行的年代，吕思勉一辈子只做了一件事：把中国两千年正史与笔记扎扎实实读透，再用最平易的白话讲给普通人听。他写出的不仅是通史，更是普通中国人看清自己来路的灯盏。','By reading the entire official historical canon twice over and writing in clear vernacular, Lü Simian handed ordinary readers a steady lantern into China’s past.',wurl('吕思勉')],
      ['1884年','1957年']);
    life('qianmu','钱穆','Qian Mu','roc',1895,1990,'宾四 · 史学四大家 · 《国史大纲》','Modern Chinese historian & founder of Hong Kong’s New Asia College',['钱宾四'],
      ['维基百科 · 钱穆与《国史大纲》',wurl('钱穆')],wurl('国史大纲'),print('錢穆.jpg',65,75,425,550,800),
      '钱穆，字宾四，江苏无锡人，中国现代杰出历史学家、思想家、教育家，“史学四大家”之一。他以中学辍学之身苦读成才，从乡村小学教师起步，1930年凭《刘向歆父子年谱》获顾颉刚破格推荐入燕京大学、北京大学执教，旋即成为北平最受欢迎的中国通史名师。抗战期间在昆明西南联大与宜良岩泉寺著成传世巨著《国史大纲》，提出对本国历史当怀“温情与敬意”。1949年南赴香港白手起家创办新亚书院（今香港中文大学核心书院之一），1967年迁居台北素书楼讲学至九十六岁辞世。',
      'Self-taught historian and educator (1895–1990), one of the Four Great Historians, who wrote Outline of National History in wartime Yunnan urging “warmth and reverence” for China’s past and founded New Asia College in Hong Kong.',
      '钱穆《国史大纲》扉页上那段最著名的话写了什么？','“凡读本书请先具下列诸信念：一、当信任何一国之国民……对其本国已往历史略有所知；二、所谓对其本国已往历史略有所知者，尤必附随一种对其本国已往历史之温情与敬意。”','On its opening page he urged every reader to know their nation’s past—and above all to approach it with “warmth and reverence.”',
      [[1931,'北京','自乡村教师跃登北大史学讲台','From village teacher to Peking Univ.','由顾颉刚力荐入燕京、北大主讲中国通史，堂堂爆满，著《中国近三百年学术史》。','Recommended by Gu Jiegang from a rural school to Peking University, packing every lecture hall.'],
       [1940,'昆明','抗战烽火中完成《国史大纲》','Writing Outline of National History','在西南联大与云南宜良岩泉寺历时一年半写成《国史大纲》，激励抗战人心。','Completed Outline of National History in wartime Yunnan, uplifting national morale.'],
       [1949,'香港','白手起家创办香港新亚书院','Founding New Asia College','在香港深水埗桂林街艰难创办新亚书院，1967年后居台北素书楼著书至1990年卒。','Founded New Asia College in Hong Kong before spending his final decades lecturing at Sushulou in Taipei.']],
      [1940,'文','“温情与敬意”：战火中写就的《国史大纲》','Warmth and reverence: Outline of National History in wartime','1938年的西南山寺里，日军战机掠过天空，钱穆在油灯下疾书《国史大纲》。他知道一个民族在最危难的时刻，唯有看见自己数千年文明生生不息的脉络，才能挺起不屈的胸膛。','By oil lamp under wartime skies in Yunnan, Qian Mu wrote to remind a beleaguered nation of the deep, resilient roots of its civilization.',wurl('钱穆')],
      ['1895年','1990年']);
    life('gujiegang','顾颉刚','Gu Jiegang','prc',1893,1980,'铭坚 · 古史辨派 · 《禹贡》学会','Founder of the Doubting Antiquity school & co-founder of historical geography',['顾铭坚'],
      ['维基百科 · 顾颉刚与《古史辨》',wurl('顾颉刚')],wurl('古史辨'),print('顾颉刚院士.png',140,60,260,587,800),
      '顾颉刚，江苏苏州人，中国现代最具革命性的历史学家、民俗学家与历史地理学奠基人，古史辨学派创始人。1920年毕业于北京大学，1923年提出震撼学界的“层累地造成的中国古史”假说，主编七册《古史辨》，彻底打破数千年盲从三皇五帝传说的旧观念，以实证眼光重审先秦典籍。1934年他与青年弟子谭其骧在北平共同创立《禹贡》学会并创办《禹贡》半月刊，将传统沿革地理推升为现代历史地理学；晚年又主持标点《资治通鉴》与《二十四史》，嘉惠亿万读者。',
      'Revolutionary modern historian from Suzhou (1893–1980) who founded the Doubting Antiquity (Gushibian) school, co-founded the Yugong Society for historical geography with Tan Qixiang, and led the modern punctuation of the Twenty-Four Histories.',
      '顾颉刚提出的“层累地造成的中国古史”是什么意思？','他发现时代越晚，古书里出现的上古帝王反而越早、越神圣（周代只说禹，春秋有尧舜，战国才有黄帝，汉代再加盘古）——就像滚雪球一样层层累加，这一洞见彻底革新了中国古史研究方法！','He demonstrated that the later a text was written, the earlier and grander its mythical emperors became—like layers of a snowball—revolutionizing modern textual archaeology.',
      [[1923,'北京','提出“层累古史说”主编《古史辨》','Doubting Antiquity movement','在《读书杂志》发表古史讨论引发学界震动，开启现代实证古史研究。','Published his landmark “layered antiquity” thesis, sparking modern critical historiography.'],
       [1934,'北京','与谭其骧共创《禹贡》学会','Founding the Yugong Society','在北平燕京大学与谭其骧共同发起《禹贡》学会，奠基中国现代历史地理学。','Co-founded the Yugong Society with Tan Qixiang, launching modern Chinese historical geography.'],
       [1958,'北京','主持标点《二十四史》惠泽后世','Punctuating the Twenty-Four Histories','在北京主持组织全国史家完成《资治通鉴》与《二十四史》现代标点校勘，1980年卒。','Directed the monumental modern punctuated edition of the Twenty-Four Histories before passing in 1980.']],
      [1934,'史','从《古史辨》到《禹贡》：推倒神坛，丈量山河','From Gushibian to Yugong: questioning myth and mapping rivers','顾颉刚一手推倒了层层附会的上古神坛，一手与谭其骧创办《禹贡》学会，把中国史学从书斋空谈带回真实的山川地理与民俗田野，更为今天我们阅读标点本《二十四史》铺平了道路。','With one hand Gu Jiegang dismantled accumulated myths; with the other he launched historical geography and modern punctuated classics.',wurl('顾颉刚')],
      ['1893年','1980年']);
    life('feixiaotong','费孝通','Fei Xiaotong','prc',1910,2005,'乡土中国 · 江村经济 · 社会学泰斗','Founder of modern Chinese sociology & anthropology, author of From the Soil',['费老'],
      ['维基百科 · 费孝通与《乡土中国》',wurl('费孝通')],wurl('乡土中国'),print('Xiaotong.jpg',210,55,295,600,800),
      '费孝通，江苏吴江人，中国现代社会学与人类学最伟大的奠基人。1936年在姐姐费达生协助下深入家乡吴江开弦弓村开展田野调查，赴伦敦政治经济学院师从马林诺夫斯基写成英文名著《江村经济》，被誉人类学发展里程碑。抗战期间在昆明西南联大主持魁阁社会学工作站，1947年出版传世经典《乡土中国》，以“差序格局”“熟人社会”精准剖解中国传统社会肌理。晚年提出“中华民族多元一体格局”与“各美其美，美人之美，美美与共，天下大同”十六字箴言，享年九十五岁。',
      'Founding titan of Chinese sociology and anthropology (1910–2005), author of Peasant Life in China and From the Soil, who coined the concept of China’s “pluralistic unity” and the maxim “Appreciate each beauty, share beauty in common.”',
      '费孝通《乡土中国》里的“差序格局”是什么比喻？','他把中国传统人际关系比作把一块石头丢进水面泛起的一圈圈波纹：以自己为中心，由亲及疏一圈圈往外推开，伸缩自如——这个比喻至今仍是理解中国社会最精准的钥匙！','He compared Chinese social ties to concentric ripples spreading from a stone dropped in water—expanding outward from the self in flexible rings of kinship and trust.',
      [[1936,'吴江','深入开弦弓村调研写就《江村经济》','Fieldwork in Kaixiangong village','在江苏吴江开弦弓村完成系统田野调查，后于伦敦写成《江村经济》震动世界学界。','Conducted groundbreaking village fieldwork in Wujiang that became Peasant Life in China.'],
       [1947,'昆明','昆明魁阁耕耘出版《乡土中国》','From the Soil & wartime research','基于抗战昆明西南联大与魁阁长期农村调研讲稿，整理出版经典名著《乡土中国》。','Synthesized his wartime Yunnan fieldwork and lectures into the immortal classic From the Soil.',['1940—1947年 · 昆明魁阁与《乡土中国》','1940–1947; Kunming & From the Soil']],
       [1988,'北京','提出“中华民族多元一体格局”','Pluralistic unity of the Chinese nation','晚年奔走边疆与苏南温州调研乡镇企业，提出“多元一体”理论与“美美与共”箴言，2005年卒。','Articulated China’s “pluralistic unity” theory and championed rural development before passing at ninety-four in 2005.']],
      [1947,'文','《乡土中国》与“美美与共”：用双脚丈量中国的学者','From the Soil: the scholar who walked across China to understand it','从1936年吴江江村的桑基鱼塘，到晚年九十岁仍在奔走的苏南、温州与西部边疆，费孝通把学问真正写在了中国大地上。“各美其美，美美与共”，是他留给世界最温柔的文明智慧。','From Wujiang’s mulberry ponds in 1936 to remote frontiers in his eighties, Fei Xiaotong walked China to understand it—leaving the timeless call to honor every culture’s beauty.',wurl('费孝通')],
      ['1910年','2005年']);
    life('tanqixiang','谭其骧','Tan Qixiang','prc',1911,1992,'季龙 · 《中国历史地图集》主编','Founder of Chinese historical geography & chief editor of the Historical Atlas of China',['谭季龙'],
      ['维基百科 · 谭其骧与《中国历史地图集》',wurl('谭其骧')],wurl('中国历史地图集'),print('谭其骧院士.jpg',80,85,445,600,800),
      '谭其骧，字季龙，浙江嘉善人，生于沈阳，中国现代历史地理学最伟大的奠基人、中国科学院院士，复旦大学历史地理研究所创始人。1930年毕业于暨南大学，旋入燕京大学师从顾颉刚，1934年共同创办《禹贡》学会。自1955年起，谭其骧以国家之托领衔全国百余位学者，历经三十年寒暑、跨越动荡岁月，亲自主编完成八卷本划时代巨著《中国历史地图集》，系统考定从原始社会至清末长达数千年的疆域变迁、政区沿革、黄河河道变迁与七万余古地名，被誉为“二十世纪中国历史地理学最高丰碑”——亦是今日“青衫舆图”致敬的学术灯塔！',
      'Architect of modern Chinese historical geography (1911–1992) and chief editor of the monumental eight-volume Historical Atlas of China—spending thirty years mapping millennia of borders, rivers and 70,000 ancient place names.',
      '为什么说谭其骧先生是“青衫舆图”必须压轴致敬的灯塔？','今天我们能在屏幕上滑动时间轴、看见历代疆域政区与黄河改道变迁，背后正离不开谭其骧先生领衔百余位学者历时三十年考订出的八卷本《中国历史地图集》！将其作为第575位人物压轴收录，正是向中国历史地理学致以最高敬意。','Every time we slide a timeline across ancient borders, prefectures and shifting Yellow River courses, we stand on the shoulders of Tan Qixiang’s thirty-year Historical Atlas of China—making him the fitting 575th figure in Qingshan Atlas.',
      [[1934,'北京','与恩师顾颉刚在北平共创《禹贡》学会','Co-founding the Yugong Society','在北平主编《禹贡》半月刊并发表《中国内地移民史》等开拓性论文。','Co-founded the Yugong Society in Beijing and pioneered Chinese historical migration and river studies.'],
       [1955,'上海','复旦领衔启动《中国历史地图集》编绘','Launching the Historical Atlas of China','在复旦大学挑起编纂重任，率全国学者逐朝逐代考证七万余古地名与水系变迁。','Took the helm at Fudan University to lead a nationwide team mapping 70,000 historical place names.'],
       [1987,'上海','历三十年八卷《中国历史地图集》全帙告成','Completing all eight volumes','历经三十二年寒暑，八卷本《中国历史地图集》全部出版问世，1992年病逝上海。','Completed all eight volumes of the Historical Atlas of China in 1987 before passing in Shanghai in 1992.']],
      [1987,'史','三十年绘就八卷《中国历史地图集》：致敬中国历史地理灯塔','Thirty years for eight volumes: honoring the beacon of historical cartography','三十年光阴，七万多个古地名，从春秋列国到清末州府，从黄河东流到沧海桑田。谭其骧先生用毕生心血替中华文明画下了最精确的时空坐标，让后世每一个热爱历史的人，都能在地图上读懂山河。','Thirty years, eight volumes, and over 70,000 ancient place names—Tan Qixiang gave Chinese civilization its definitive spatial-temporal compass so future generations could read history right on the map.',wurl('谭其骧')],
      ['1911年','1992年']);
  }

  // XXXV. 商周礼乐、春秋五霸与孔门百工 (12 figures -> 587 figures; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,shangzhou:true,
    title:['商周礼乐、春秋五霸与孔门百工','Shang–Zhou founders, Five Hegemons & Confucian disciples']});
  Object.assign(places,{
    鸣条:['Mingtiao (Yuncheng), Shanxi',111.01,35.03],商丘:['Shangqiu (Bo), Henan',115.65,34.41],
    殷墟:['Yinxu (Anyang), Henan',114.32,36.12],宝鸡:['Baoji (Wei River), Shaanxi',107.14,34.36],
    牧野:['Muye (Xinxiang), Henan',113.92,35.30],雍城:['Yongcheng (Fengxiang), Shaanxi',107.39,34.52],
    泓水:['Hong River (Zhecheng), Henan',115.31,34.07],诸暨:['Zhuji (Zhuluo), Zhejiang',120.24,29.71],
    汉阳:['Hanyang (Wuhan), Hubei',114.26,30.55]
  });
  {
    const wurl=x=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(x);
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('商周奠基与礼乐开山 · 伊尹、妇好、姜子牙与周公旦','Shang & Western Zhou foundations (c. 1600–1032 BCE)','伊尹辅汤鸣条灭夏、妇好殷墟统兵主祭、姜子牙牧野兴周封齐、周公旦营建洛邑制礼作乐，补齐青衫舆图商周源头。','Yi Yin, Lady Fu Hao, Jiang Ziya and the Duke of Zhou—the pillars of early Shang and Zhou civilization.');
    life('yiyin','伊尹','Yi Yin','chunqiu',-1649,-1549,'阿衡 · 商朝开国贤相 · 厨圣','Founding minister of the Shang dynasty & sage of governance',['伊挚','阿衡'],
      ['《史记·殷本纪》与《尚书·伊训》',wiki('史記/卷003')],wiki('尚書/伊訓'),print('歷代聖賢半身像_冊_伊尹_(Yi_Yin).png',175,415,210,700,800),
      '伊尹，名挚，商朝开国贤相，甲骨卜辞尊称“伊”或“黄尹”。据《史记·殷本纪》与《孟子》，早年耕于有莘之野，受商汤三聘出仕，以烹调五味之道喻治国之理，辅佐商汤于鸣条之战灭夏桀、建商朝，定都亳邑。商汤崩后，伊尹历辅外丙、仲壬、太甲、沃丁四王；太甲即位初暴虐不明，伊尹放之桐宫三年悔过自新，复迎归政，作《伊训》等篇，成为中国历史上辅佐幼主、以道事君的宰辅典范，亦被后世尊为中华烹调与汤液鼻祖。',
      'Founding prime minister of the Shang dynasty (c. 1600 BCE) who helped King Tang overthrow Xia, compared statecraft to culinary balance, and famously exiled young King Taijia to reform him before restoring the throne.',
      '甲骨文里真的有“伊尹”的记载吗？','有！安阳殷墟出土的商代甲骨卜辞中多次出现祭祀“伊”“伊尹”的记录，享受与商王同等的隆重祭礼，证实伊尹确系商朝开国核心元勋，并非后世虚构。','Yes—Shang oracle-bone inscriptions from Anyang repeatedly record royal sacrifices to “Yi” and “Yi Yin,” confirming his historical stature at the founding of the Shang dynasty.',
      [[-1605,'商丘','耕于有莘之野受商汤三聘出仕','Recruited by King Tang','在有莘（今豫东鲁西南一带）受商汤礼聘，以滋味之道论治国安邦（标亳都商丘）。','Recruited by King Tang after three invitations, using culinary harmony to explain governance.',['约前1605年 · 商汤三聘（标亳地）','c. 1605 BCE; Bo']],
       [-1600,'鸣条','辅商汤鸣条之战灭夏建商','Battle of Mingtiao','协助商汤于鸣条（今山西运城夏县一带）大破夏桀，建立六百年商王朝。','Guided King Tang to decisive victory over the Xia dynasty at Mingtiao.',['约前1600年 · 鸣条之战','c. 1600 BCE; Mingtiao']],
       [-1560,'商丘','放太甲于桐宫三年悔过复归','Mentoring King Taijia','太甲不明法度，伊尹暂摄国政放之桐宫三年，待其悔悟即还政，辅商五世而终。','Temporarily exiled wayward King Taijia for three years until he reformed, then peacefully returned power.',['约前1560年 · 亳都辅政','c. 1560 BCE; Bo']]],
      [-1600,'史','鸣条灭夏与桐宫归政：中华首位贤相伊尹','Mingtiao & Taijia’s reform: China’s first great chancellor','在甲骨卜辞仍以高规格祭祀的伊尹身上，中国政治文明第一次留下了“贤相辅君、天下为公”的范式：大权在握三年而毫无私心，还政太甲后功成身退，成为后世三千年宰辅的最高标尺。','Venerated in Shang oracle bones themselves, Yi Yin set China’s enduring ideal of the principled chancellor—holding supreme power only to restore lawful rule.',wiki('史記/卷003')],
      ['商初 · 约前1600年前后','Early Shang, c. 1600 BCE']);
    life('fuhao','妇好','Fu Hao','chunqiu',-1250,-1200,'商王武丁王后 · 殷墟女战神','Shang dynasty queen, high priestess & China’s earliest attested female general',['母辛','司母辛'],
      ['安阳殷墟甲骨卜辞与妇好墓考古报告',wurl('妇好')],wurl('妇好墓'),print('Fu_Hao.jpg',245,175,130,600,800),
      '妇好，商王武丁（约前1250—前1192年在位）王后，庙号“辛”，是中国历史上第一位同时拥有确凿甲骨文字记载与完整地下考古实证的女性军事统帅与大祭司。安阳殷墟出土的二百余片甲骨卜辞清晰记载，妇好多次主持商王室重要祭祀，并亲自率军出征羌方、土方、巴方、夷方，其中一次统兵多达一万三千人，创下武丁朝单次出兵最高纪录。1976年发掘的殷墟妇好墓是迄今唯一未被盗掘的商王室成员墓葬，出土青铜器468件（含两件重逾八公斤的军权象征大铜钺与妇好鸮尊）及玉器755件。',
      'Queen of Shang King Wu Ding (c. 1250–1200 BCE) and China’s earliest historically and archaeologically verified female military commander, attested by over 200 oracle bones and her intact 1976 tomb at Anyang.',
      '我们怎么确定妇好真的亲自领兵打仗？','殷墟甲骨卜辞白纸黑字刻着“辛巳卜，争贞：今者王共人呼妇好伐土方，受有佑？”以及“登妇好三千，登旅万，呼伐羌”；再加上她墓中出土的两件重达8.5公斤与9公斤的“妇好”铭文青铜大钺，文字与实物双重铁证！','Over 200 Anyang oracle bones explicitly name Fu Hao leading up to 13,000 soldiers against the Qiang and Tufang, corroborated by two massive inscribed bronze battle-axes buried in her intact tomb.',
      [[-1230,'殷墟','入嫁商王武丁主王室大祭','Queen & high priestess at Yinxu','成为商王武丁王后，拥有独立封邑，频频受命主持祭祀祖先与神灵大典。','Served as King Wu Ding’s consort with her own estates and presided over major royal rituals.',['约前1230年 · 殷墟大祭','c. 1230 BCE; Yinxu']],
       [-1215,'殷墟','率一万三千商军西征羌方大捷','Commanding 13,000 troops','甲骨卜辞载其率“妇好三千、旅万”征伐羌方，并配合沚戛设伏大破巴方。','Commanded 13,000 troops against the Qiang and orchestrated an ambush against the Bafang.',['约前1215年 · 殷墟出师征羌','c. 1215 BCE; Yinxu']],
       [-1200,'殷墟','早逝葬殷墟宫殿区留完整大墓','Intact royal tomb at Yinxu','三十余岁病逝，武丁悲痛异常将其安葬于王宫宗庙区内，1976年重见天日震撼世界。','Died in her thirties and was buried inside the palace precinct; her intact tomb stunned archaeologists in 1976.',['约前1200年 · 殷墟妇好墓','c. 1200 BCE; Yinxu']]],
      [-1215,'史','甲骨与青铜大钺：三千二百年前的中国首位女统帅','Oracle bones and bronze axes: China’s first attested female general','在很多古代女性只留姓氏甚至无名无姓的历史里，三千二百年前的妇好却以两百多片甲骨卜辞、两柄沉甸甸的青铜大钺和精美绝伦的鸮尊，向世界宣告了中华文明源头处女性的威仪与胆魄。','Through 200 oracle-bone inscriptions and heavy bronze battle-axes from her intact tomb, Fu Hao stands as an unmistakable, flesh-and-blood commander at the dawn of Chinese history.',wurl('妇好')],
      ['商代武丁时期 · 约前1250—前1200','Shang dynasty, c. 1250–1200 BCE']);
    life('jiangziya','姜子牙','Jiang Ziya','chunqiu',-1156,-1017,'姜尚 · 太公望 · 兴周灭商谋主','Chief strategist of Zhou’s 1046 BCE conquest & founder of Qi',['姜尚','姜太公','吕尚','太公望'],
      ['《史记·齐太公世家》',wiki('史記/卷032')],wiki('六韜'),print('Portrait_of_Jiang_Ziya.jpg',95,155,425,582,800),
      '姜子牙，姜姓吕氏，名尚，字子牙，周文王尊称“太公望”，西周开国元勋、齐国始祖，历代兵家尊为鼻祖。据《史记·齐太公世家》，他早年穷困潦倒，年逾七十在渭水之滨（今陕西宝鸡磻溪）遇出猎的周文王，二人畅谈治国安邦大计，文王大喜拜为太师。约前1046年，姜子牙辅佐周武王会盟孟津、誓师牧野，一战击溃商纣王建立西周。武王封其于齐国营丘（今山东临淄），他推行“因其俗，简其礼，通商工之业，便鱼盐之利”，使齐国迅速成为东方富强大国。',
      'Chief military strategist of the Zhou conquest (c. 1046 BCE) and founder of the state of Qi, who met King Wen beside the Wei River in old age, led the vanguard at Muye, and built Qi’s wealth on commerce and coastal salt.',
      '历史上的姜子牙和《封神演义》里的区别大吗？','《封神演义》的法术封神是明代神魔小说创作；正史《史记》里的姜子牙是一位深谙政治、经济与兵法的实战大师——他在齐国“通商工、便鱼盐”的务实治理，比法术神话更加震撼人心！','While the Ming novel Investiture of the Gods gave him magic powers, the Shiji reveals a far more impressive real-life statesman and strategist who built Qi’s enduring economic powerhouse.',
      [[-1056,'宝鸡','渭水磻溪遇周文王拜为太师','Meeting King Wen on the Wei River','年逾古稀于渭水之滨遇周文王，文王喜曰“吾太公望子久矣”，载与俱归拜太师。','Met King Wen beside the Wei River in Shaanxi and became chief strategist of Zhou.',['约前1056年 · 渭水遇文王','c. 1056 BCE; Wei River']],
       [-1046,'牧野','辅周武王牧野之战击溃商纣','Victory at the Battle of Muye','率周军先锋誓师牧野，一举破商灭纣，辅佐建立八百年周朝基业。','Led the Zhou vanguard at Muye to overthrow the Shang dynasty.',['约前1046年 · 牧野之战','c. 1046 BCE; Muye']],
       [-1040,'临淄','封齐国营丘通商工便鱼盐','Founding Qi at Yingqiu','就国齐地仅五月便平定莱夷、政通人和，以工商鱼盐立国，传世数百年。','Established Qi in Shandong, swiftly stabilizing the east through trade, fishing and salt.',['约前1040年 · 营丘建齐','c. 1040 BCE; Linzi']]],
      [-1046,'史','牧野兴周与营丘通商：跨越三千年的“太公兵略”','Muye and Yingqiu: the real strategy of Jiang Ziya','比起神话里的打神鞭，真实历史中姜子牙在齐国只用五个月就“因其俗，简其礼，通商工之业，便鱼盐之利”的治理智慧，以及周公问政时那句“尊贤而尚功”，才是齐国称霸春秋、繁盛八百年的真正密码。','More enduring than any myth, Jiang Ziya’s pragmatic policy of honoring talent and fostering coastal commerce launched eight centuries of Qi prosperity.',wiki('史記/卷032')],
      ['商末周初 · 约前1046年前后','Late Shang–Early Zhou, c. 1046 BCE']);
    life('zhougong','周公旦','Duke of Zhou','chunqiu',-1100,-1032,'姬旦 · 制礼作乐 · 营建洛邑','Regent of early Western Zhou, builder of Luoyang & architect of Zhou ritual',['周公','姬旦','周文公'],
      ['《史记·鲁周公世家》与《尚书·洛诰》',wiki('史記/卷033')],wiki('尚書/金縢'),print('Zhou_gong.jpg',150,245,250,513,800),
      '周公旦，姬姓，名旦，周文王第四子、周武王之弟，西周初年最伟大的政治家、思想家与礼乐制度奠基人。武王克商不久即病逝，成王年幼，周公毅然摄政当国，面对管叔、蔡叔勾结商纣子武庚发动的“三监之乱”，他率军东征三年彻底平定叛乱，扩大西周疆域至东海。随后他推行分封制、营建东都成周洛邑（今洛阳），并系统“制礼作乐”，确立宗法礼制与“以德配天”思想，摄政七年后坦然还政成王。史称其礼贤下士“一沐三捉发，一饭三吐哺”，孔子毕生尊其为最高圣王典范。',
      'Brother of King Wu and regent for young King Cheng (c. 1100–1032 BCE), who crushed the Three Guards rebellion, built eastern capital Luoyang, codified Zhou ritual and music, and peacefully returned power after seven years.',
      '曹操《短歌行》里“周公吐哺，天下归心”典故从何而来？','出自《史记·鲁周公世家》：周公告诫儿子伯禽，自己洗一次头要三次握住湿发停下来见贤士，吃一顿饭要三次吐出口中食物去接待来客，唯恐错失天下人才！','Recorded in the Shiji, the Duke of Zhou told his son that he interrupted a single bath or meal three times rather than keep visiting talent waiting—later immortalized in Cao Cao’s Short Song.',
      [[-1042,'长安','武王崩毅然摄政东征平三监之乱','Regency & eastern campaign','周武王崩后摄政辅成王，率师东征三年平定武庚与管蔡叛乱（标镐京长安）。','Assumed regency at Haojing and led a three-year eastern expedition to crush the Three Guards revolt.',['约前1042年 · 镐京摄政东征','c. 1042 BCE; Haojing']],
       [-1039,'洛阳','营建东都成周洛邑制礼作乐','Building Luoyang & Zhou rites','于伊洛平原营建东都成周，铭文“宅兹中国”见于何尊，系统制礼作乐确立周制。','Built eastern capital Chengzhou at Luoyang—echoing “dwelling in the Central Realm” on the He Zun bronze—and codified Zhou rites.',['约前1039年 · 营建洛邑','c. 1039 BCE; Luoyang']],
       [-1035,'曲阜','摄政七年还政成王长子伯禽就鲁','Returning power & founding Lu','还政成王后安度晚年，其子伯禽就封鲁国曲阜，承续周礼正脉。','Returned full power to King Cheng after seven years while his son Boqin preserved Zhou rites in Lu.',['约前1035年 · 封鲁还政（标曲阜）','c. 1035 BCE; Qufu']]],
      [-1039,'政','营建洛邑与制礼作乐：奠基华夏三千年文明底色','Building Luoyang & Zhou rites: the blueprint of Chinese civilization','从青铜器何尊铭文“宅兹中国”，到“以德配天、敬天保民”的政治伦理，再到摄政七年坦然还政的胸襟，周公旦用制度与礼乐把部落联盟真正塑造成了一个绵延三千年的文明共同体。','From “dwelling in the Central Realm” on the He Zun bronze to peacefully relinquishing regency power, the Duke of Zhou transformed conquest into three millennia of ethical civilization.',wiki('史記/卷033')],
      ['西周初年 · 约前1100—前1032','Early Western Zhou, c. 1100–1032 BCE']);

    path('春秋五霸补全与吴越知音 · 秦穆公、宋襄公、西施与伯牙','Completing the Five Hegemons, Xishi & Boya (638–473 BCE)','秦穆公霸西戎、宋襄公泓水守古礼补齐春秋五霸全部五位；西施苎萝浣纱与伯牙古琴台高山流水留千古人文绝唱。','Duke Mu of Qin and Duke Xiang of Song complete the Five Hegemons alongside Xishi and master musician Boya.');
    life('qinmugong','秦穆公','Duke Mu of Qin','chunqiu',-683,-621,'嬴任好 · 春秋五霸 · 独霸西戎','Ruler of Qin (r. 659–621 BCE) & hegemon of the western frontier',['嬴任好','秦缪公'],
      ['《史记·秦本纪》与《左传》',wiki('史記/卷005')],wiki('春秋左氏傳/文公'),print('秦穆公_繡像東周列國全志.jpg',185,55,175,587,800),
      '秦穆公，嬴姓赵氏，名任好，春秋时期秦国国君（前659—前621年在位），春秋五霸之一。即位后广纳异国奇才，以五张黑羊皮自楚赎回百里奚，又重用蹇叔、丕豹、由余等客卿，奠定秦国数百年“重用客卿”传统。前636年他派兵护送重耳返晋即位（晋文公），成就“秦晋之好”。前627年东进袭郑在崤山遭晋军全歼，穆公不诿过于将领、自责作《秦誓》，前624年“济河焚舟”大破晋军雪耻，旋即向西开拓“益国十二，开地千里”，获周襄王赐金鼓称霸西戎。',
      'Ruler of Qin (r. 659–621 BCE) and one of the Five Hegemons who ransomed advisor Baili Xi for five ramskins, pioneered Qin’s recruitment of foreign talent, and expanded Qin a thousand li across the western frontier.',
      '“秦晋之好”和“五羖大夫”都与秦穆公有关吗？','正是！秦穆公娶晋献公女，又助晋文公重耳归国并多次联姻，衍生出“秦晋之好”；而他用五张黑羊皮赎出沦为奴隶的百里奚并拜为上卿，便是千古爱才佳话“五羖大夫”。','Yes—his marriage alliances with Jin coined “the bond of Qin and Jin,” while buying enslaved statesman Baili Xi for five black ramskins launched Qin’s tradition of welcoming foreign talent.',
      [[-655,'雍城','五张黑羊皮赎百里奚广纳客卿','Ransoming Baili Xi in Yongcheng','自楚赎回百里奚委以国政，兼任蹇叔、由余，秦国自此由西陲小邦迅速强盛。','Ransomed Baili Xi and recruited talented outsiders to strengthen Qin from its capital Yongcheng.'],
       [-627,'洛阳','崤之战大败于晋作《秦誓》自责','Defeat at Xiao & Oath of Qin','袭郑返师途中在崤山（今河南三门峡东）遭晋军全歼，穆公素服郊迎败将自省（标豫西洛阳邻境）。','After a devastating ambush at Mount Xiao, he wore mourning robes to welcome his defeated generals and accepted blame.',['前627年 · 崤之战（标豫西）','627 BCE; Mount Xiao']],
       [-624,'雍城','济河焚舟雪耻遂霸西戎千里','Burning boats & western hegemony','渡黄河焚毁战船破釜沉舟击退晋军，继而西拓开地千里，周天子赐金鼓贺其霸西戎。','Burned his boats after crossing the Yellow River to avenge Xiao, then expanded a thousand li westward.']],
      [-624,'史','济河焚舟与《秦誓》：从西陲牧马到称霸西戎','Burning the boats & Oath of Qin: rising from the western frontier','崤山惨败后，秦穆公没有推罪给孟明视，反而素服郊迎、检讨自己未听老臣蹇叔之谏。这份纳谏自省与不拘一格重用客卿的格局，早在商鞅变法前三百年，就为大秦埋下了统一天下的种子。','Rather than executing his defeated generals after Mount Xiao, Duke Mu apologized for ignoring his elders—planting the meritocratic seed that three centuries later unified China.',wiki('史記/卷005')],
      ['前683年','前621年']);
    life('songxianggong','宋襄公','Duke Xiang of Song','chunqiu',-675,-637,'子兹甫 · 春秋五霸 · 泓水之战','Ruler of Song (r. 650–637 BCE) famed for archaic chivalry at the Battle of Hong',['兹甫'],
      ['《左传·僖公二十二年》与《史记·宋微子世家》',wiki('春秋左氏傳/僖公')],wiki('史記/卷038'),print('宋襄公.jpg',270,150,155,652,800),
      '宋襄公，子姓，名兹甫，商王室后裔，春秋时期宋国国君（前650—前637年在位），部分先秦文献列为春秋五霸之一。齐桓公晚年内乱去世后，宋襄公企图以仁义礼法继立霸业，曾率军平定齐乱。前638年宋楚两军对峙于泓水（今河南柘城北），楚军强渡泓水尚未列阵，公子目夷两次请击，宋襄公皆以“君子不重伤，不禽二毛……寡人虽亡国之余，不鼓不成列”拒绝；待楚军渡河布阵完毕猛攻，宋军大败、襄公股部中箭，次年伤重而逝。',
      'Ruler of Song (r. 650–637 BCE), descendant of Shang royalty, whose refusal to strike the Chu army while crossing the Hong River in 638 BCE became the classic symbol of fading aristocratic chivalry.',
      '如何客观评价历史上的“宋襄之仁”？','在春秋早期贵族车战时代，“不鼓不成列”原本是诸侯共同遵守的古老骑士礼仪；但到了楚国崛起、争霸日趋残酷的公元前638年，宋襄公仍固守旧礼而不知变通，结果成了礼乐战法让位于诡道兵法（孙子兵法）的历史分水岭。','Refusing to ambush an unformed enemy had once been aristocratic battle etiquette; by 638 BCE it had grown obsolete, making the Battle of Hong the historic watershed between chivalric ritual and pragmatic strategy.',
      [[-643,'商丘','平定齐国内乱欲继齐桓霸业','Intervening in Qi succession','齐桓公卒后诸子争位，宋襄公率诸侯护送齐孝公返齐即位，声望一时大振。','Restored order in Qi after Duke Huan’s death, hoping to inherit leadership of the Central Plains.'],
       [-638,'泓水','泓水之战坚持“不鼓不成列”惨败','Battle of the Hong River','与楚军决战于泓水，拒趁楚军半渡击之，待敌列阵反遭大败并身中箭伤。','Refused to attack Chu troops mid-crossing at the Hong River, suffering a crippling defeat and leg wound.'],
       [-637,'商丘','伤重卒于宋国留古礼战法余响','Passing in Song','前637年因泓水箭伤恶化去世，随着其入图，春秋五霸（齐桓晋文楚庄秦穆宋襄）全部集齐。','Died from his battle wound in 637 BCE; his entry completes all Five Hegemons in the atlas.']],
      [-638,'史','前638年泓水之战：贵族礼战时代的最后一幕','638 BCE Battle of Hong: twilight of chivalric warfare','泓水岸边的一声不鸣鼓，既是“宋襄之仁”的军事教训，也是三代贵族战争礼仪的谢幕礼。从此之后，中国战争史彻底告别了温文尔雅的礼战，大步迈向《孙子兵法》“兵者，诡道也”的铁血时代。','On the banks of the Hong River, archaic battlefield chivalry took its final bow before giving way to the hard realism of Sunzi’s Art of War.',wiki('春秋左氏傳/僖公')],
      ['约前675年','前637年']);
    life('xishi','西施','Xishi','chunqiu',-506,-470,'施夷光 · 沉鱼之美 · 苎萝浣纱','Legendary beauty of Yue linked in Han texts to the fall of Wu',['施夷光','西子'],
      ['《越绝书》与《吴越春秋》（先秦《庄子》《孟子》载美名）',wiki('越絕書')],wiki('吳越春秋'),print('宋元集册第二本-周文矩西子浣纱图页.png',315,150,155,800,730),
      '西施，相传本名施夷光，春秋末期越国苎萝（今浙江诸暨）浣纱女子，位列中国古代“四大美人”之首（“沉鱼”）。早于战国时期的《孟子》《庄子》已盛赞其绝代容姿（如“东施效颦”出自《庄子·天运》）；东汉《越绝书》《吴越春秋》进一步记述越王勾践卧薪尝胆之际，由范蠡自苎萝溪寻得西施献于吴王夫差，夫差筑馆娃宫、响屧廊沉迷享乐，终致吴国败亡。灭吴后其归宿众说纷纭，既有“随范蠡泛舟五湖”之佳话，亦有沉江等异说。',
      'Famed beauty from Zhuluo in Yue (early 5th c. BCE), praised in Mencius and Zhuangzi and linked in Eastern Han chronicles to King Goujian and Fan Li’s strategy against King Fuchai of Wu.',
      '正史《左传》《史记》里记载了西施献吴吗？','须严谨区分史料层次：《左传》《国语》《史记》均未记西施入吴，最早见于战国《孟子》《庄子》称其绝美；“范蠡寻西施献夫差、灭吴后泛五湖”则出自东汉《越绝书》《吴越春秋》，成为两千年诗词丹青最经典的吴越文化意象。','While pre-Qin texts like Mencius and Zhuangzi celebrate her unmatched beauty, the famous tale of her mission to Wu and sailing off with Fan Li first appears in Eastern Han texts—an essential distinction between chronicle and legend.',
      [[-490,'诸暨','越国苎萝溪畔浣纱留绝代美名','Washing silk in Zhuluo','相传生于越国诸暨苎萝村，溪边浣纱传“沉鱼”之典（据《越绝书》）。','Remembered for washing silk by the stream in Zhuluo, Zhuji, inspiring the phrase “sinking fish.”',['约前490年 · 诸暨苎萝（传说地）','c. 490 BCE; Zhuji (tradition)']],
       [-485,'姑苏','东汉文献记入吴馆娃宫','Palace of Wu in Gusu','《越绝书》《吴越春秋》载越国献美于吴王夫差，居姑苏馆娃宫。','Eastern Han chronicles place her in King Fuchai’s palace in Suzhou.',['约前485年 · 姑苏馆娃宫（东汉记述）','c. 485 BCE; Gusu (Han account)']],
       [-473,'五湖','吴亡后传随范蠡泛舟五湖','Legend of Lake Tai','前473年越灭吴后史载各异，《越绝书》记“西施复归范蠡，同泛五湖而去”。','After Wu fell in 473 BCE, Yue Jueshu claims she departed across Lake Tai with Fan Li.',['前473年后 · 泛舟五湖（传说）','After 473 BCE; Lake Tai (legend)']]],
      [-490,'文','从《庄子》到《越绝书》：浣纱溪边的千年吴越意象','From Zhuangzi to Yue Jueshu: the enduring image of Xishi','苏轼写西湖“欲把西湖比西子，淡妆浓抹总相宜”，五代画师周文矩绘《西子浣纱图》。剥开后世“红颜祸水”的偏见，西施在江南山水间承载的，实则是人们对绝美与家国兴亡交织的无尽诗意叹息。','Celebrated by Su Shi in comparing West Lake to Xishi and painted by Zhou Wenju, her story fuses Jiangnan beauty with the tragic drama of Wu and Yue.',wiki('越絕書')],
      ['春秋末期 · 约前506—前470','Late Spring & Autumn, c. 506–470 BCE']);
    life('boya','伯牙','Boya','chunqiu',-550,-480,'春秋琴圣 · 高山流水 · 破琴绝弦','Spring & Autumn master qin player & emblem of true friendship',['俞伯牙'],
      ['《吕氏春秋·本味》与《列子·汤问》',wiki('呂氏春秋/卷十四')],wiki('列子/湯問'),print('Boya.JPG',365,120,105,800,323),
      '伯牙，春秋时期著名古琴演奏家，相传为晋国大夫（先秦文献《荀子》《吕氏春秋》均直称“伯牙”，“俞伯牙”之姓氏系明代冯梦龙《警世通言》所增）。他精于琴艺，《吕氏春秋·本味》记载：伯牙鼓琴，心念高山，钟子期即赞“善哉乎鼓琴，巍巍乎若太山”；片刻心念流水，钟子期复赞“汤汤乎若流水”。钟子期去世后，伯牙认为世间再无能听懂琴心之人，遂破琴绝弦、终身不复鼓琴。湖北武汉汉阳古琴台至今纪念这段“高山流水觅知音”千古佳话。',
      'Spring and Autumn master of the guqin (c. 6th–5th c. BCE) who smashed his instrument upon the death of his sole soulmate Zhong Ziqi, giving Chinese culture the eternal ideal of “zhiyin” (one who knows the tone).',
      '为什么先秦古书里叫“伯牙”，后来大家习惯叫“俞伯牙”？','《荀子·劝学》《吕氏春秋·本味》《列子·汤问》中都只写“伯牙”而无姓氏；直到明末冯梦龙写白话小说《俞伯牙摔琴谢知音》，才为他加上“俞”姓，并把故事定格在汉阳江边。','Pre-Qin classics like Xunzi and Master Lü’s Annals call him simply “Boya”; the surname “Yu” was added two millennia later by Ming writer Feng Menglong.',
      [[-520,'新田','仕晋精研古琴名重春秋','Master qin player in Jin','《荀子》载“伯牙鼓琴而六马仰秣”，琴艺出神入化，仕于晋国（标晋都新田）。','Celebrated in Xunzi as a qin master whose melodies made six horses pause to listen.',['春秋时期 · 晋国琴师','Spring & Autumn; Jin']],
       [-510,'汉阳','汉阳江畔鼓琴遇知音钟子期','Meeting Zhong Ziqi at Hanyang','鼓《高山》《流水》之曲，唯樵夫钟子期听出心中太山流水之志，结为生死知音。','Played High Mountains and Flowing Water beside the Han River, instantly understood by Zhong Ziqi.',['春秋时期 · 汉阳古琴台','Spring & Autumn; Hanyang']],
       [-500,'汉阳','子期病逝破琴绝弦终身不复鼓','Breaking the qin in grief','闻钟子期去世，叹“世无足复为鼓琴者”，遂破琴绝弦，铸就中华“知音”典范。','Smashed his qin after Ziqi’s death, vowing never to play again without his one true listener.',['春秋时期 · 破琴绝弦','Spring & Autumn; Hanyang']]],
      [-510,'文','《高山流水》与破琴绝弦：两千五百年的“知音”绝唱','High Mountains and Flowing Water: the eternal ideal of zhiyin','1977年美国“旅行者号”探测器驶向太阳系外时，镀金唱片里代表中国音乐飞向宇宙深空的，正是古琴名曲《流水》。两千五百年前伯牙与钟子期在江畔听懂彼此的那一刻，至今仍在星际回响。','In 1977, when NASA launched the Voyager Golden Record into interstellar space, the Chinese melody chosen to speak to the cosmos was Flowing Water—still echoing Boya’s search for a kindred spirit.',wiki('呂氏春秋/卷十四')],
      ['春秋时期 · 约前6—前5世纪','Spring & Autumn, c. 6th–5th c. BCE']);

    path('孔门贤哲与中华百工 · 颜回、曾子、子贡与鲁班','Confucian disciples & master craftsman Lu Ban (500–445 BCE)','颜回安贫乐道尊复圣、曾子三省吾身传宗圣、子贡纵横四国守墓六年、鲁班巧艺千秋与墨子楚宫九攻九拒。','Yan Hui, Zengzi, Zigong and master artisan Lu Ban—virtue, diplomacy and ingenuity of the Spring & Autumn age.');
    life('yanhui','颜回','Yan Hui','chunqiu',-521,-481,'子渊 · 复圣 · 孔门德行第一','Confucius’s foremost disciple famed for quiet joy in poverty',['颜渊','颜子渊','复圣'],
      ['《论语》与《史记·仲尼弟子列传》',wiki('史記/卷067')],wiki('論語/雍也第六'),print('Half_Portraits_of_the_Great_Sage_and_Virtuous_Men_of_Old_-_Yan_Hui_Ziyuan_(顏回_子淵).jpg',175,260,280,591,800),
      '颜回，字子渊，鲁国人，孔子最得意的弟子，位列孔门七十二贤之首，后世尊称“复圣”。他敏而好学、闻一知十，能做到“不迁怒，不贰过”，终身甘守清贫，居鲁国陋巷之中，一箪食、一瓢饮，人不堪其忧，回也不改其乐。曾随孔子周游列国，在陈蔡绝粮危难中坚定践行仁道。惜年未及不惑即发白早逝（卒年一说三十二岁、一说四十岁），孔子痛哭“噫！天丧予！天丧予！”。',
      'Confucius’s most cherished disciple (521–481 BCE), honored as the “Restoring Sage,” celebrated in the Analects for never venting anger or repeating a mistake and keeping serene joy in a humble alley.',
      '为什么颜回没有留下个人专著，却稳居孔门“复圣”第一席？','在孔子眼中，儒学首先不是纸面辩论，而是“克己复礼”的生命实践。颜回虽无著作传世，却用“不迁怒，不贰过”和陋巷安贫的清澈灵魂，把仁道活成了最动人的榜样。','Though he left no books, Yan Hui embodied Confucian ethics in daily life—never misdirecting anger, never repeating a fault, and radiating calm joy amid poverty.',
      [[-500,'曲阜','师从孔子居陋巷不改其乐','Studying in Qufu’s humble alley','少于孔子三十岁，在曲阜随师习礼，安贫乐道获孔子盛赞“贤哉回也”。','Studied under Confucius in Qufu, earning immortal praise for his quiet joy in poverty.',['约前500年 · 曲阜陋巷','c. 500 BCE; Qufu']],
       [-489,'陈县','随师周游陈蔡绝粮坚守仁道','Famine between Chen and Cai','随孔子周游列国困于陈蔡之间，面对绝粮困境仍从容答师“夫道之不修也，是吾丑也”。','Endured starvation alongside Confucius between Chen and Cai without wavering in principle.'],
       [-481,'曲阜','英年早逝孔子痛哭“天丧予”','Early passing in Qufu','返鲁后早逝，孔子恸哭失声，后世配享孔庙尊为“复圣”。','Died prematurely back in Lu, leaving Confucius heartbroken; later venerated as the Restoring Sage.']],
      [-500,'文','一箪食，一瓢饮：颜回与孔门最清澈的灵魂','A bamboo bowl of rice: the purest soul of Confucius’s school','“回也，其心三月不违仁。”在礼崩乐坏、人人竞逐权势的春秋末世，颜回在曲阜一条逼仄陋巷里守住了内心的安宁与丰盈，成为两千五百年中国读书人精神定力的源头。','In a turbulent age chasing wealth and rank, Yan Hui guarded inner peace inside a narrow Qufu lane—setting the spiritual compass for Chinese scholars for 2,500 years.',wiki('史記/卷067')],
      ['前521年','前481年（卒年有异说）']);
    life('zengzi','曾子','Zengzi','chunqiu',-505,-435,'子舆 · 宗圣 · 吾日三省吾身','Confucian “Ancestral Sage” linking Confucius to Zisi and Mencius',['曾参','曾子舆','宗圣'],
      ['《论语》与《史记·仲尼弟子列传》',wiki('史記/卷067')],wiki('大學'),print('Half_Portraits_of_the_Great_Sage_and_Virtuous_Men_of_Old_-_Zeng_Shen_Ziyu_(曾參_子輿).jpg',165,265,285,591,800),
      '曾参，字子舆，鲁国南武城（今山东平邑一带）人，世称曾子，孔子晚年最核心的传道弟子，后世尊称“宗圣”。他虽自承鲁钝，却以极度笃实的自省功夫悟得孔子“一以贯之”的“忠恕”之道，留下“吾日三省吾身”“士不可以不弘毅，任重而道远”千古名言。相传他述作《大学》《孝经》，并培育孔子之孙子思，子思再传孟子，构建起贯穿宋明理学的“孔—曾—思—孟”道统谱系。',
      'Core late disciple of Confucius (505–435 BCE), revered as the “Ancestral Sage,” famed for “I examine myself thrice daily” and transmitting the Great Learning to Zisi and Mencius.',
      '“曾子杀猪”的诚信故事出自哪部古籍？','出自《韩非子·外储说左上》：曾子妻子随口哄哭闹的孩子“回来杀猪给你吃”，曾子归家果然磨刀杀猪，正色说父母绝不可欺骗孩子——以身作则的家庭教育传颂两千余年！','Recorded in Han Feizi, Zengzi actually slaughtered the family pig after his wife casually promised the crying child a pork meal—refusing to teach a child dishonesty.',
      [[-484,'曲阜','拜入孔子门下悟“忠恕”一贯之道','Comprehending loyalty & empathy','少于孔子四十六岁，勤笃自省，唯一当场领悟孔子“吾道一以贯之”之旨。','Grasped Confucius’s unifying thread of loyalty and empathy (zhongshu) in Qufu.',['约前484年 · 曲阜受业','c. 484 BCE; Qufu']],
       [-465,'曲阜','南武城讲学倡“吾日三省吾身”','Teaching self-reflection in Lu','孔子逝世后在鲁国聚徒讲学，教导子思与乐正子春，传《大学》《孝经》脉络。','Taught in Lu after Confucius’s death, mentoring Zisi and shaping the Great Learning tradition.',['约前465年 · 鲁国讲学','c. 465 BCE; Lu']],
       [-435,'曲阜','临终易箦守礼卒于鲁国','Passing in Lu at 70','病笃之际发现所卧席子逾礼，坚持更换合礼之席后方安然辞世，享年七十一。','Even on his deathbed insisted on changing a mat that exceeded his rank, passing peacefully at seventy.']],
      [-465,'文','“任重而道远”与“三省吾身”：儒家道统的承上启下者','Heavy burden, long road: the bridge of Confucian lineage','孔子赞颜回聪明，却把沉甸甸的道统交到了看似“鲁钝”却无比坚毅的曾子手里。正是“士不可以不弘毅，任重而道远”的担当，把曲阜杏坛的微光传递给了子思与孟子。','Confucius admired Yan Hui’s brilliance, yet it was steadfast Zengzi’s “broad mind and resolute will” that carried the Confucian torch onward to Zisi and Mencius.',wiki('史記/卷067')],
      ['前505年','前435年']);
    life('zigong','子贡','Zigong','chunqiu',-520,-456,'端木赐 · 儒商鼻祖 · 存鲁乱齐','Confucian diplomat, entrepreneur & devoted disciple who mourned six years',['端木赐','端木子贡'],
      ['《史记·仲尼弟子列传》与《史记·货殖列传》',wiki('史記/卷067')],wiki('史記/卷129'),print('Half_Portraits_of_the_Great_Sage_and_Virtuous_Men_of_Old_-_Duanmu_Ci_Zigong_(端木賜_子貢).jpg',175,295,280,591,800),
      '端木赐，字子贡，卫国人，孔门十哲言语科杰出代表，既是春秋顶级外交家，也是中国历史上最早的“儒商鼻祖”。他口才绝佳、洞察商机，在曹鲁之间经商致富而资助孔子周游列国，司马迁专在《货殖列传》记其“结驷连骑，束帛之币以聘享诸侯，所至国君无不分庭与之抗礼”。前484年齐国田常欲伐鲁，子贡奉孔子命出使齐、吴、越、晋四国，一举“存鲁、乱齐、破吴、强晋而霸越”。孔子卒后，子贡在曲阜孔墓旁独守六年，终生捍卫师道。',
      'Brilliant diplomat, wealthy entrepreneur and devoted disciple of Confucius (520–456 BCE) who funded his master’s travels, saved Lu through four-state diplomacy, and mourned six years beside Confucius’s grave.',
      '子贡“存鲁、乱齐、破吴、强晋而霸越”的外交传奇是怎么做到的？','《史记》记载他先劝齐国田常改攻强吴，再赴吴国说服夫差北上救鲁争霸，复赴越国劝勾践助吴以待其弊，最后赴晋国预警吴军——十年之间列国格局竟皆如其所料，堪称先秦纵横外交先驱！','Shuttling between Qi, Wu, Yue and Jin, he redirected Qi’s invasion toward Wu and set in motion a decade-long chain reaction that saved Lu and reshaped eastern China.',
      [[-484,'临淄','出使齐吴越晋“存鲁乱齐”','Four-state diplomacy','齐田常欲伐鲁，子贡游说齐、吴、越、晋四国，成功保全鲁国并搅动吴越霸局。','Traveled to Qi, Wu, Yue and Jin to divert Qi’s attack away from Lu.'],
       [-479,'曲阜','孔子卒后独筑室庐墓六年','Six years mourning at Qufu','诸弟子守丧三年诀别后，唯子贡在曲阜孔墓旁筑室独守六年，以“日月不可逾”护卫师名。','After other disciples departed at year three, Zigong built a hut and guarded Confucius’s tomb for six full years.'],
       [-460,'临淄','相鲁卫行商终老于齐','Statesman-merchant & passing in Qi','历任鲁卫之相，以儒道经商“富而好礼”，后卒于齐国，被尊中华儒商鼻祖。','Served as minister in Lu and Wey while modeling ethical commerce before passing in Qi.',['约前460年 · 终老齐国','c. 460 BCE; Qi']]],
      [-479,'史','庐墓六年与儒商鼻祖：最有温度的外交奇才','Six years by the grave: the warm-hearted diplomat and merchant','他富可敌国却从不炫耀，只问老师“贫而无谄，富而无骄，何如”；他能凭三寸不烂之舌搅动五国风云，却在老师去世后安安静静在曲阜坟头守了整整六年。子贡让世人看见：世俗才干与赤子深情，原本可以完美合一。','Wealthy enough to be received as an equal by kings, Zigong still spent six quiet years beside his teacher’s grave—uniting worldly brilliance with deep devotion.',wiki('史記/卷067')],
      ['前520年','前456年']);
    life('luban','鲁班','Lu Ban','chunqiu',-507,-444,'公输盘 · 中华百工祖师','Spring & Autumn master carpenter, inventor & patron of Chinese artisans',['公输盘','公输般','公输子'],
      ['《墨子·公输》与《礼记·檀弓》',wiki('墨子/卷十三')],wiki('禮記/檀弓下'),print('Luban_sculpture_weifang_2010_06_06.jpg',305,215,115,533,800),
      '鲁班，姬姓公输氏，名般（又作盘），春秋末期鲁国（今山东滕州一带）人，中国古代最负盛名的土木建筑家、机械发明家，被后世木工、石工、建筑百工奉为行业祖师。先秦典籍《礼记》《墨子》《孟子》均盛赞其巧思绝伦，相传他受丝茅草齿叶启发发明锯子，并创制曲尺、墨斗、刨子、石磨、木鸢与水战钩拒、攻城云梯。约前445年，鲁班为楚国造云梯欲攻宋国，墨子赶赴郢都与其在楚王面前解带为城、以牒为械九攻九拒，鲁班终为墨子“非攻”大义所折服。',
      'Legendary master carpenter and mechanical inventor of Lu (c. 507–444 BCE), revered as patron saint of Chinese builders, famed for tools, siege ladders and his nine-round tabletop duel against Mozi in Chu.',
      '“班门弄斧”和“鲁班锁”都源自这位春秋工匠吗？','正是！唐宋文人以“鲁班门前弄大斧”自谦献丑，而民间广为流传的榫卯益智“鲁班锁”与中国建筑最高奖“鲁班奖”，都是向这位两千四百年前的工匠祖师致敬。','Yes—both the idiom “wielding an axe before Lu Ban’s gate” and China’s famed interlocking wooden mortise-and-tenon puzzles honor his legendary ingenuity.',
      [[-475,'曲阜','鲁国钻研木工机械创曲尺墨斗','Crafting tools in Lu','早年在鲁国从事土木营造与农具器械改良，创制曲尺、墨斗、锯刨等百工利器。','Perfected woodworking tools and mechanical devices in his native state of Lu.',['约前475年 · 鲁国百工','c. 475 BCE; Lu']],
       [-445,'郢','造云梯欲攻宋与墨子楚宫九攻九拒','Nine-round duel with Mozi in Ying','在楚都郢城造云梯助楚攻宋，与墨子沙盘推演九攻九拒终罢兵止战。','Built siege ladders in Chu’s capital Ying before Mozi defeated all nine of his tactics in a tabletop simulation.',['约前445年 · 郢都沙盘攻防','c. 445 BCE; Ying']],
       [-444,'曲阜','技艺传世尊中华土木百工祖师','Legacy of Chinese craftsmanship','晚年归鲁传艺，其榫卯木构与精密机械精神影响中华营造两千余年。','Passed his craft down in Lu, inspiring over two millennia of Chinese timber architecture and engineering.',['约前444年 · 传艺终老','c. 444 BCE; Lu']]],
      [-445,'史','楚宫九攻九拒：百工巧艺与“非攻”大义的世纪对话','Nine attacks, nine defenses: ingenuity meets the ethics of peace','在楚王宫那场著名的沙盘推演里，鲁班代表了先秦机械工程的最高峰，墨子则代表了和平防御的道德高度。当鲁班最终放下云梯，中国科技史便留下了最动人的一课：技艺越精巧，越需要仁心掌舵。','In Chu’s palace, Lu Ban embodied peak engineering and Mozi embodied defensive ethics—leaving a timeless lesson that technology needs conscience at the helm.',wiki('墨子/卷十三')],
      ['约前507年','约前444年']);
  }

  // XXXVI. 西周双圣、战国四公子与百家补遗 (13 figures -> 600-figure grand milestone; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,zhanguobaijia:true,
    title:['西周双圣、战国四公子与百家补遗','Zhou founders, Four Lords of Warring States & School of Names (600 milestone)']});
  Object.assign(places,{
    岐山:['Qishan (Zhouyuan), Shaanxi',107.62,34.44],羑里:['Youli (Tangyin), Henan',114.36,35.87],
    安邑:['Anyi (Xiaxian), Shanxi',111.22,35.14],薛城:['Xue (Tengzhou), Shandong',117.16,35.09],
    即墨:['Jimo (Pingdu), Shandong',120.23,36.68],登封:['Dengfeng (Guigu), Henan',113.05,34.45],
    濠梁:['Haoliang (Fengyang), Anhui',117.56,32.87]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('西周双圣与战国变法死义 · 周文王、周武王、李悝与豫让','Zhou founders, Li Kui’s law & Yu Rang (c. 1060–395 BCE)','周文王羑里演《周易》、周武王牧野克商、豫让晋阳死义、李悝著《法经》开启战国变法第一声春雷。','King Wen, King Wu, assassin Yu Rang and legal reformer Li Kui.');
    life('zhouwenwang','周文王','King Wen of Zhou','chunqiu',-1152,-1056,'姬昌 · 西伯 · 羑里演《周易》','Sage-ruler of early Zhou who laid the moral foundation of the dynasty',['姬昌','西伯昌'],
      ['《史记·周本纪》与《尚书·无逸》',wiki('史記/卷004')],wiki('周易'),print('King_Wen_of_Zhou_(cropped).jpg',205,180,355,745,800),
      '周文王，姬姓，名昌，商末周族领袖（西伯）。他在位五十年治理岐山周原，敬老慈幼、礼贤下士，遇虞芮争田而感化自息，天下诸侯归心者三分有二。商纣王忌其贤德，将其囚于羑里（今河南汤阴）七年，司马迁《报任安书》记“文王拘而演《周易》”，相传推演六十四卦卦辞。获释后献洛西之地请除炮烙之刑，渭水礼聘姜子牙为太师，迁都丰邑，为儿子周武王灭商建周奠定决定性根基。',
      'Leader of the Zhou state (c. 1152–1056 BCE) who won two-thirds of the realm through humane governance at Qishan, expanded the Book of Changes during imprisonment at Youli, and recruited Jiang Ziya.',
      '“文王拘而演《周易》”是怎么一回事？','《史记》载周文王被商纣王囚禁在河南汤阴羑里七年，在逆境中把伏羲八卦重演为六十四卦并作卦辞；司马迁在《报任安书》里把它列为“圣贤发愤著书”的千古第一例。','Imprisoned by King Zhou of Shang at Youli for seven years, King Wen expanded the eight trigrams into the 64 hexagrams of the Book of Changes—Sima Qian’s supreme model of turning adversity into wisdom.',
      [[-1080,'岐山','治理周原礼贤下士感化虞芮','Humane rule at Qishan','在岐山周原推行仁政，虞芮二国争田入周境见耕者让畔惭愧自解。','Governed Qishan so humanely that neighboring states settled disputes out of shame upon seeing Zhou customs.',['约前1080年 · 岐山周原','c. 1080 BCE; Qishan']],
       [-1060,'羑里','囚于羑里七年推演《周易》','Book of Changes at Youli','遭崇侯虎谗言被商纣囚禁羑里，于逆境中研易演卦，后获散宜生营救归周。','Imprisoned at Youli, where tradition holds he composed the hexagram judgments of the Book of Changes.',['约前1060年 · 羑里演易','c. 1060 BCE; Youli']],
       [-1056,'长安','渭水得姜子牙迁丰邑奠灭商基业','Recruiting Jiang Ziya & Feng','礼聘姜子牙、伐崇侯虎营建丰邑，病逝前嘱太子姬发继志兴周（标长安丰镐）。','Recruited Jiang Ziya and built Feng near Xi’an before passing the Zhou mission to King Wu.',['约前1056年 · 丰邑病逝（标长安）','c. 1056 BCE; Feng']]],
      [-1060,'文','羑里演《周易》：中华人文理性的第一座灯塔','Youli and the Book of Changes: beacon of Chinese humanism','七年囚禁没有磨灭姬昌的仁心，反倒淬炼出《周易》“天行健，君子以自强不息”的民族脊梁。孔子感叹“文王既没，文不在兹乎”，正因周文王把德政与人文刻进了华夏基因。','Seven years of captivity forged the resilient wisdom of the Book of Changes—a moral anchor revered by Confucius and every later dynasty.',wiki('史記/卷004')],
      ['商末 · 约前1152—前1056','Late Shang, c. 1152–1056 BCE']);
    life('zhouwuwang','周武王','King Wu of Zhou','chunqiu',-1087,-1043,'姬发 · 牧野克商 · 西周开国之君','Founder of the Western Zhou dynasty & victor at the Battle of Muye',['姬发'],
      ['《史记·周本纪》与《尚书·牧誓》',wiki('史記/卷004')],wiki('尚書/牧誓'),print('King_Wu_of_Zhou.jpg',130,260,120,362,800),
      '周武王，姬姓，名发，周文王次子，西周王朝开国君主。即位后定都镐京（今西安长安区），尊姜子牙为师尚父、任周公旦辅政。观兵孟津后，约前1046年（夏商周断代工程定年）率庸、蜀、羌、髳、微、卢、彭、濮等八国联军东进，于牧野（今河南新乡）誓师作《牧誓》，一战击溃商纣王，建立延续近八百年的周朝。克商后他散鹿台之财、发巨桥之粟赈济百姓，推行分封制安抚天下，克商后不久病逝，托孤于周公旦。',
      'Founder of the Western Zhou dynasty (r. c. 1046–1043 BCE) who united western allies at the Battle of Muye to overthrow Shang, redistributed royal granaries, and established the Zhou feudal order.',
      '出土青铜器“利簋”怎么证实了武王伐纣的具体时间？','1976年陕西临潼出土的西周早期青铜器“利簋”底部铸有33字铭文：“武王征商，唯甲子朝，岁鼎，克昏夙有商”——与《尚书·牧誓》“时甲子昧爽”完全吻合，成为夏商周断代工程定年前1046年的关键铁证！','Unearthed in 1976, the Li Gui bronze vessel carries a 33-character inscription recording King Wu’s victory on a jiazi dawn—matching the Classic of Documents verbatim and anchoring 1046 BCE.',
      [[-1050,'长安','定都镐京尊姜尚周公整军备战','Preparing at Haojing','继周文王遗志营建镐京，以姜子牙为师尚父、周公旦为辅，蓄势待发。','Established Haojing near Xi’an and rallied Jiang Ziya and the Duke of Zhou.',['约前1050年 · 镐京蓄势','c. 1050 BCE; Haojing']],
       [-1046,'牧野','甲子昧爽牧野誓师克商建周','Battle of Muye (c. 1046 BCE)','率诸侯联军于牧野大破商军，铭文见利簋“武王征商，唯甲子朝”，西周建立。','Defeated Shang at Muye on a jiazi dawn—corroborated by the Li Gui bronze—founding the Zhou dynasty.',['约前1046年 · 牧野之战','c. 1046 BCE; Muye']],
       [-1043,'长安','分封诸侯定鼎中原病逝镐京','Enfeoffment & passing','克商后分封齐鲁燕卫宋等国、放马华山，克商后不久病逝镐京，周公摄政。','Enfeoffed Qi, Lu and other states before dying in Haojing and entrusting young King Cheng to the Duke of Zhou.',['约前1043年 · 镐京病逝','c. 1043 BCE; Haojing']]],
      [-1046,'史','利簋铭文与《牧誓》：公元前1046年的甲子黎明','The Li Gui bronze and Muye: dawn of the Zhou dynasty','三千多年前那个甲子日的黎明，牧野战场上的战车尘烟不仅终结了残酷的人祭商代，更开启了礼乐文明与“天命靡常、唯德是辅”的八百年周代纪元。','On that jiazi morning in c. 1046 BCE, victory at Muye ended Shang human sacrifice and inaugurated eight centuries of Zhou ritual civilization.',wiki('史記/卷004')],
      ['商末周初 · 约前1087—前1043','Early Western Zhou, c. 1087–1043 BCE']);
    life('yurang','豫让','Yu Rang','chunqiu',-490,-448,'晋国义士 · 士为知己者死','Early Warring States assassin famed for “A true knight dies for one who knows him”',['晋豫让'],
      ['《史记·刺客列传》与《战国策·赵策一》',wiki('史記/卷086')],wiki('戰國策/趙策一'),print('Yu_Rang_cuts_the_robe,_ascribed_Nobukazu.jpg',150,255,155,800,590),
      '豫让，春秋战国之交晋国人，司马迁《史记·刺客列传》五大刺客之一。早年曾事范氏、中行氏而默默无闻，后归智伯瑶，深得智伯“以国士遇我”之礼重。前453年晋阳之战，赵襄子联合韩、魏两家灭智伯并漆其头为饮器，成为“三家分晋”开端。豫让遁入山中立誓：“嗟乎！士为知己者死，女为悦己者容！”他先化名刑徒入厕行刺未遂，被赵襄子义释；继而漆身为厉、吞炭为哑令妻子亦不相识，伏于桥下再刺仍败，临死请击赵襄子衣三跃以报智伯，随后伏剑自刎。',
      'Famed knight-errant of Jin (5th c. BCE) who scarred his skin with lacquer and swallowed hot charcoal to disguise himself in his quest to avenge patron Zhi Bo, declaring “A knight dies for one who truly knows him.”',
      '“士为知己者死”这句话为什么穿越两千四百年依然震撼人心？','豫让曾解释：范氏、中行氏待我如普通众人，故以众人报之；智伯待我如国士，故必以国士报之！这无关盲从愚忠，而是先秦“士”阶层把人格尊严与知遇之恩看得重于生命的极致体现。','He explained that he repaid ordinary masters ordinarily, but repaid Zhi Bo—who treated him as a peerless statesman—with his life, crystallizing pre-Qin personal honor.',
      [[-453,'晋阳','晋阳之战智伯败亡立誓报恩','Fall of Zhi Bo at Jinyang','赵韩魏三家水灌晋阳灭智伯，豫让遁山誓言“士为知己者死”。','After Zhi Bo fell in the 453 BCE flood siege of Jinyang, Yu Rang vowed to avenge his patron.'],
       [-450,'晋阳','漆身为厉吞炭为哑伏桥刺赵襄子','Lacquer & charcoal disguise','不惜毁容变声伏于赤桥下再刺赵襄子，马惊败露被擒。','Disfigured his face with lacquer and ruined his voice with charcoal before his ambush beneath the bridge failed.',['约前450年 · 晋阳赤桥','c. 450 BCE; Jinyang']],
       [-448,'晋阳','三击襄子衣报智伯伏剑自刎','Striking the robe & suicide','赵襄子感其义气脱衣与之，豫让拔剑三跃击衣曰“吾可以下报智伯矣”，遂自刎。','Granted Zhao Xiangzi’s robe out of respect, he struck it thrice in fulfillment of his vow and fell on his sword.',['约前448年 · 击衣自刎','c. 448 BCE; Jinyang']]],
      [-453,'史','漆身吞炭与击衣三跃：三家分晋阴影下的国士之风','Lacquer, charcoal and three strikes: honor amid Jin’s partition','三家分晋拉开了战国兼并的血腥序幕，豫让却用“拔剑三跃击衣”为那个尚重信义的时代留下了最悲壮的一笔——连他的死敌赵襄子也由衷赞叹其为“义士”。','As the partition of Jin ushered in ruthless Warring States politics, Yu Rang’s fierce fidelity moved even his intended target to honor him as a righteous knight.',wiki('史記/卷086')],
      ['春秋战国之交 · 约前490—前448','Jin transition, c. 490–448 BCE']);
    life('likui','李悝','Li Kui','zhanguo',-455,-395,'战国变法鼻祖 · 《法经》作者','Pioneer of Warring States reform & author of China’s first systematic legal code',['李克'],
      ['《汉书·食货志》与《晋书·刑法志》',wiki('漢書/卷024上')],wiki('晉書/卷030'),print('Li_Kui.jpg',165,30,195,526,800),
      '李悝，战国初期魏国著名政治家、法家先驱，曾任魏文侯相（前422年前后起主持变法），比商鞅变法早约六十年，被公认为“战国变法第一人”。他在魏国废除旧贵族世卿世禄、推行“食有劳而禄有功”；创行“尽地力之教”精耕细作与“平籴法”——丰年官府平价收购余粮、荒年平价抛售，既护农民又稳粮价；更汇集列国刑律编撰中国历史上第一部系统成文法典《法经》六篇（盗、贼、囚、捕、杂、具），后来商鞅正是携带《法经》入秦变法，直接奠定秦汉律令体系。',
      'Chief minister of Marquis Wen of Wei (455–395 BCE) and pioneer of Warring States reform sixty years before Shang Yang, who invented state grain-price stabilization and authored the six-chapter Canon of Laws.',
      '李悝的“平籴法”在两千四百年前有多超前？','他精准算过五口之家耕百亩的收支账，发现粮价太贱伤农、太贵伤民，于是设计国家粮仓按大熟、中熟、小熟分级收储，遇荒年按原价投放——堪称世界最早的现代宏观农产品平准基金！','Calculating a five-person farm’s exact annual budget, he built state granaries that bought surplus in bumper years and sold at par in famines—one of the world’s earliest macroeconomic price-stabilization systems.',
      [[-403,'安邑','辅魏文侯推行尽地力与平籴法','Reforms under Marquis Wen','在魏都安邑推行废世禄、尽地力、平籴法，使魏国成为战国初年第一强国。','Enacted meritocratic appointments, intensive farming and grain stabilization in Wei’s capital Anyi.',['前403年前后 · 魏都安邑变法','c. 403 BCE; Anyi']],
       [-400,'安邑','集列国刑律撰成首部法典《法经》','Compiling the Canon of Laws','总结各国律令编成《法经》六篇，为商鞅入秦改法为律提供蓝本。','Synthesized interstate statutes into China’s first systematic legal code, the six-part Canon of Laws.',['约前400年 · 撰成《法经》','c. 400 BCE; Anyi']],
       [-395,'安邑','魏国首霸中原卒于安邑','Wei’s early hegemony & passing','魏国在李悝、吴起文武协同下称雄战国初年，约前395年卒。','Left Wei as the premier power of the early Warring States before passing around 395 BCE.',['约前395年 · 卒于魏','c. 395 BCE; Wei']]],
      [-400,'政','《法经》与平籴法：比商鞅早六十年的战国第一变法','The Canon of Laws & grain stabilization: China’s first Warring States reform','后来商鞅入秦变法，行囊里揣着的正是李悝写的《法经》。从废除血缘特权到用平籴法稳住五口之家的米缸，李悝在安邑点燃了改变战国走向的第一把制度之火。','Sixty years before Shang Yang carried the Canon of Laws into Qin, Li Kui ignited the institutional revolution that transformed Warring States China.',wiki('漢書/卷024上')],
      ['前455年','前395年']);

    path('战国四公子全员与强秦复齐 · 孟尝君、平原君、春申君、燕昭王、田单与秦昭襄王','Four Lords, Yan–Qi wars & King Zhaoxiang (284–238 BCE)','孟尝君、平原君、春申君补齐战国四公子全部四人；燕昭王黄金台破齐、田单火牛阵复齐、秦昭襄王五十六年奠一统大局。','Completing all Four Lords alongside King Zhao of Yan, Tian Dan’s fire-oxen and King Zhaoxiang of Qin.');
    life('mengchangjun','孟尝君','Lord Mengchang','zhanguo',-330,-279,'田文 · 战国四公子 · 鸡鸣狗盗','Lord of Xue & one of the Four Lords of the Warring States',['田文'],
      ['《史记·孟尝君列传》与《战国策·齐策》',wiki('史記/卷075')],wiki('戰國策/齊策四'),print('孟尝君.png',295,215,140,536,800),
      '孟尝君，姓田名文，齐威王之孙、靖郭君田婴之子，战国四公子之一。他在封邑薛（今山东滕州）不问贵贱广纳天下宾客，食客常达三千人。前299年应秦昭襄王之邀入秦为相，旋即遭谗软禁将杀，靠门客装狗盗狐白裘献秦王宠姬、效鸡鸣骗开函谷关才惊险逃脱，史称“鸡鸣狗盗”。归齐后力促齐韩魏三国合纵攻破函谷关。其门客冯谖更在薛地替他焚毁债券为民“市义”，经营“狡兔三窟”，使孟尝君终生稳立乱世。',
      'Tian Wen of Qi (d. 279 BCE), one of the Four Lords of the Warring States, who hosted 3,000 retainers at Xue, escaped Qin through Hangu Pass via “cock-crow and dog-theft,” and earned public loyalty through Feng Xuan’s debt-burning.',
      '“狡兔三窟”里，冯谖帮孟尝君营造了哪三窟？','第一窟是赴薛城替孟尝君当众烧毁债契收买民心（市义）；第二窟是游说梁惠王高聘孟尝君逼齐王复相；第三窟是请立齐国先王宗庙于薛城，确保薛地永固无忧！','First, burning debt tallies in Xue to win popular devotion; second, leveraging a rival job offer from Wei to restore his Qi ministry; third, housing Qi’s royal ancestral temple in Xue to guarantee its safety.',
      [[-299,'咸阳','入秦为相靠“鸡鸣狗盗”脱险函谷关','Escape from Qin via Hangu Pass','应秦昭王聘入秦为相，遭忌被囚，赖门客盗白裘、学鸡鸣出函谷关归齐。','Imprisoned while serving as Qin chancellor, escaped Hangu Pass thanks to retainers skilled in stealth and rooster mimicry.'],
       [-296,'临淄','合纵齐韩魏攻入函谷关迫秦割地','Three-state coalition against Qin','归齐为相，合纵韩魏三国联军攻入函谷关，一度迫使强秦屈服。','Returned as Qi chancellor and led a Qi–Han–Wei coalition through Hangu Pass against Qin.'],
       [-279,'薛城','薛地养士三千冯谖市义终老','Retainers & debt-burning at Xue','封于薛城养士三千，得冯谖烧券市义经营三窟，前279年卒于薛。','Maintained 3,000 retainers at Xue until his death in 279 BCE, remembered for Feng Xuan’s debt-burning.']],
      [-299,'史','鸡鸣狗盗与烧券市义：不拘一格的战国养士风云','Cock-crow, dog-theft & burning debts: the art of hosting talent','世人常轻视“鸡鸣狗盗”乃雕虫小技，却忘了孟尝君在咸阳险境中救命的正是这些被名门看不起的小人物；而冯谖替他烧掉的那些债契，更道破了乱世最稳固的城墙永远是人心。','Mocked as petty tricks, the humble talents of his retainers saved his life at Hangu Pass—while burning peasants’ debts proved popular goodwill is the strongest fortress.',wiki('史記/卷075')],
      ['约前330年','前279年']);
    life('pingyuanjun','平原君','Lord Pingyuan','zhanguo',-308,-251,'赵胜 · 战国四公子 · 毛遂自荐','Prince Zhao Sheng of Zhao & one of the Four Lords of the Warring States',['赵胜'],
      ['《史记·平原君虞卿列传》',wiki('史記/卷076')],wiki('戰國策/趙策三'),print('NJlib-0026095-0001_東周列國志二十七卷一百八回圖二卷_(平原君).jpg',275,165,140,577,800),
      '平原君，嬴姓赵氏，名胜，赵武灵王之子、赵惠文王之弟，战国四公子之一。他喜宾客、三任赵相，门下食客数千人，礼待公孙龙等名士，甚至曾应门客之谏斩杀嘲笑跛足贤士的爱妾以示诚意。前257年长平惨败后秦军兵临邯郸，赵国危在旦夕，平原君挑选二十位门客赴楚求救，下客毛遂挺身“毛遂自荐”，在楚廷按剑促成合纵救赵；同时平原君倾尽家财犒军、散家仆入行伍，又致书姻亲魏信陵君终迎救兵解邯郸之围。',
      'Prince Zhao Sheng of Zhao (c. 308–251 BCE), one of the Four Lords, who took volunteer retainer Mao Sui to forge a rescue alliance with Chu and rallied Handan’s citizens during the desperate 257 BCE Qin siege.',
      '成语“脱颖而出”和“毛遂自荐”就发生在平原君府上吗？','正是！平原君说贤士如锥处囊中，其末立见；毛遂朗声回答：“臣乃今日请处囊中耳，使遂蚤得处囊中，乃颖脱而出，非特其末见而已！”随后果然在楚王殿上按剑促成楚赵合纵！','Yes—when Lord Pingyuan said real talent pokes through a bag like an awl’s tip, Mao Sui replied that once placed in the bag he would burst out hilt and all—then proved it at the Chu court.',
      [[-298,'邯郸','三任赵相邯郸广招天下食客','Three-time Chancellor in Handan','受封平原君，在邯郸喜宾客、礼遇公孙龙与虞卿，食客常达数千。','Served thrice as Zhao chancellor in Handan, hosting thousands of retainers and philosophers.'],
       [-257,'寿春','携“毛遂自荐”赴楚定合纵救赵','Forging the Chu alliance with Mao Sui','秦围邯郸之际率毛遂等二十人赴楚，毛遂按剑说服楚考烈王发兵救赵（标楚地）。','Led Mao Sui to the Chu court, securing vital military aid for besieged Handan.',['前257年 · 携毛遂使楚（标楚地）','257 BCE; Chu court']],
       [-257,'邯郸','倾尽家财守邯郸迎信陵春申解围','Defending Handan to victory','听李同之计散家财编妻妾入卒伍死守邯郸，终迎魏楚联军大破秦师，前251年卒。','Emptied his treasury to rally Handan’s defenders until Wei and Chu armies broke the Qin siege.']],
      [-257,'史','毛遂自荐与倾家守邯郸：长平劫后的绝境自救','Mao Sui & the defense of Handan: survival after Changping','长平之战赵国痛失四十万壮丁，换作常人早已绝望降秦；平原君却在邯郸绝境中既能听进毛遂的自荐、又能散尽家财与百姓共守危城，硬生生替赵国续命近三十年。','After Changping cost Zhao 400,000 men, Lord Pingyuan listened to an overlooked retainer and emptied his own estate to save Handan, extending Zhao’s life by three decades.',wiki('史記/卷076')],
      ['约前308年','前251年']);
    life('chunshenjun','春申君','Lord Chunshen','zhanguo',-314,-238,'黄歇 · 战国四公子 · 上海“申城”由来','Chu Chancellor Huang Xie, last of the Four Lords & namesake of Shanghai',['黄歇'],
      ['《史记·春申君列传》',wiki('史記/卷078')],wiki('戰國策/楚策四'),print('春申君.png',200,190,145,538,800),
      '春申君，黄姓，名歇，楚国江夏人，战国四公子之一，楚考烈王时期执政二十余年的楚相。前263年他陪同楚太子完入秦为质，闻楚顷襄王病笃，冒死设计让太子乔装逃归楚国即位，自己独留咸阳面对秦昭王震怒，终以忠勇感化秦王安全返楚。出任楚相后封淮北十二县，后自请改封江东吴地（今苏州、上海一带），大兴水利、疏浚黄歇浦（今黄浦江），上海简称“申”与“申城”即由此而来。前257年发兵救赵、前241年统五国合纵最后一次攻秦。前238年遭李园伏杀于寿春棘门。',
      'Chu’s long-serving chancellor Huang Xie (314–238 BCE), completing the Four Lords, who risked death in Qin to return his prince home, led the last five-state coalition against Qin, and dredged waterways that gave Shanghai its nickname “Shen.”',
      '上海的简称“申”和黄浦江真的都来自春申君黄歇吗？','正是！史载春申君受封江东吴地时大力整治太湖下游水患，开凿疏浚的大河被百姓纪念为“黄歇浦”“春申江”（即今日黄浦江），上海至今保留简称“申”及“申城”美誉。','Yes—his flood-control dredging in his Jiangnan fief earned the Huangpu River the name “Huang Xie’s Creek” and gave modern Shanghai its enduring abbreviation “Shen.”',
      [[-263,'咸阳','冒死遣楚太子完逃归独留咸阳','Risking life in Xianyang','质秦期间设计助楚太子完逃归继位，自留咸阳坦然面对秦王，以忠义获释归楚。','Helped the Chu heir escape captivity in Xianyang while staying behind to face King Zhaoxiang’s wrath.'],
       [-248,'上海','改封江东兴修水利留“黄歇浦”','Dredging waterways in Jiangnan','自请改封江东吴地，筑城治水惠泽江南，黄浦江与上海简称“申”由此传世。','Resettled his fief in Jiangnan, building floodworks that gave Shanghai its name “Shen.”'],
       [-238,'寿春','主持末次五国合纵后遇害寿春','Last coalition & ambush in Shouchun','前241年率楚赵魏韩卫五国最后合纵攻秦，前238年楚考烈王崩时遭李园伏杀于寿春。','Led the final five-state coalition against Qin in 241 BCE before falling to a palace ambush in Shouchun.']],
      [-248,'史','从江东黄歇浦到五国末次合纵：战国四公子全员齐聚','From Shanghai’s Huangpu to the last coalition: completing the Four Lords','随着春申君、孟尝君、平原君齐聚青衫舆图，战国四公子（齐孟尝、赵平原、魏信陵、楚春申）已全员入列。当今日黄浦江潮水拍岸，两千二百年前黄歇治水江东的回响依然清晰。','With Lord Chunshen, Lord Mengchang and Lord Pingyuan joining Lord Xinling, all Four Lords now stand together in the atlas—their legacy still flowing through Shanghai’s Huangpu River.',wiki('史記/卷078')],
      ['前314年','前238年']);
    life('yanzhaowang','燕昭王','King Zhao of Yan','zhanguo',-335,-279,'姬职 · 黄金台千金市骨 · 任乐毅破齐','King of Yan (r. 311–279 BCE) who built the Golden Terrace & humbled Qi',['姬职'],
      ['《史记·燕召公世家》与《战国策·燕策一》',wiki('史記/卷034')],wiki('戰國策/燕策一'),print('King_Zhao_of_Yan.jpg',170,70,175,423,800),
      '燕昭王，姬姓，名职，战国时期燕国最具雄才大略的君主（前311—前279年在位）。前314年齐宣王趁燕国“子之之乱”攻破燕都，燕国几近亡国。燕昭王于残破之际即位，卑身厚币求贤雪耻，听从郭隗“千金买千里马骨”之喻，“请自隗始”筑黄金台礼敬贤才，引得乐毅自魏、邹衍自齐、剧辛自赵纷至沓来。苦心经营二十八年后，前284年拜乐毅为上将军统领燕秦韩赵魏五国联军攻入齐都临淄，连下七十余城，将燕国推向历史最盛巅峰。',
      'Visionary King of Yan (r. 311–279 BCE) who rebuilt a shattered kingdom after Qi’s invasion, erected the Golden Terrace on Guo Wei’s “buy horse bones for a thousand gold” advice, and sent Yue Yi to conquer seventy Qi cities.',
      '李白诗里常写的“黄金台”就是燕昭王建的吗？','正是！燕昭王为郭隗筑宫师事之（后世称黄金台，在今北京一带），陈子昂《登幽州台歌》、李贺《雁门太守行》“报君黄金台上意”皆用此典，成为中国历史上礼贤下士的最高象征。','Yes—from Chen Zi’ang’s Youzhou Terrace to Li He’s “repaying the lord’s grace atop Golden Terrace,” King Zhao’s pavilion became China’s timeless emblem of honoring talent.',
      [[-311,'蓟','破国之际即位筑黄金台“千金市骨”','Building the Golden Terrace','子之乱后于残破燕都即位，听郭隗计筑黄金台求贤，乐毅、邹衍、剧辛云集。','Took a ruined throne in Ji and erected the Golden Terrace, drawing Yue Yi and Zou Yan to Yan.'],
       [-284,'临淄','拜乐毅合五国之师破齐七十余城','Conquering seventy Qi cities','隐忍蓄力二十八年，遣乐毅统五国联军攻克齐都临淄，连下七十余城雪耻。','After twenty-eight years of preparation, sent Yue Yi and five allies to capture Linzi and seventy Qi cities.'],
       [-279,'蓟','推燕国至极盛前279年薨','Zenith of Yan & passing','又任秦开北破东胡拓地千里、置上谷至辽东五郡，前279年薨于燕。','Expanded Yan a thousand li northeast before passing at the height of Yan’s power in 279 BCE.']],
      [-311,'政','“请自隗始”与黄金台：弱国逆袭二十八年的用人之道','Start with Guo Wei: twenty-eight years from ruin to triumph','几乎亡国的弱燕之所以能一举击溃东方霸主齐国，秘诀全在燕昭王二十八年如一日的隐忍、尊贤与信任——他把兵权毫无保留地交给外来客卿乐毅，换来了燕国历史上最耀眼的高光时刻。','Rising from near extinction to humble mighty Qi took twenty-eight years of patience and absolute trust in outsider talent like Yue Yi.',wiki('史記/卷034')],
      ['约前335年','前279年']);
    life('tiandan','田单','Tian Dan','zhanguo',-315,-250,'安平君 · 即墨火牛阵 · 复齐七十城','Qi commander who used a thousand fire-oxen at Jimo to recover seventy cities',['安平君'],
      ['《史记·田单列传》',wiki('史記/卷082')],wiki('戰國策/齊策六'),print('田单彩像（清人绘）.jpg',185,205,395,729,800),
      '田单，战国中后期齐国杰出军事家，原为临淄负责市场管理的小吏（市掾）。前284年燕将乐毅攻破临淄、连下齐七十余城，唯余莒与即墨（今山东平度东南）两座孤城，田单被即墨军民推为统帅坚守五年。前279年燕昭王死、燕惠王立，田单巧施反间计诱使燕王临阵以骑劫取代乐毅，又借“神师”与掘墓之计激怒齐军斗志，遂于深夜驱千余头披五彩龙纹、角绑利刃、尾缚油脂苇束的“火牛阵”猛冲燕营，大破燕军、阵斩骑劫，数月间尽复齐国七十余城，封安平君。',
      'Low-ranking Qi market clerk turned brilliant general who held besieged Jimo for five years, tricked Yan into dismissing Yue Yi, and unleashed a night stampede of 1,000 fire-oxen in 279 BCE to recover all seventy Qi cities.',
      '田单复齐的“火牛阵”只是靠动物冲锋吗？','绝非蛮干！火牛阵只是最后临门一脚：之前他先用反间计除掉劲敌乐毅，再用假降麻痹燕将骑劫，又故意引燕军割齐降卒鼻子、掘齐人祖坟彻底激起全城死战怒火，一套心理战组合拳无懈可击！','The fire-oxen were only the climax of a masterclass in psychological warfare—first removing Yue Yi by rumor, then lulling the new commander with fake surrender talks while stoking fierce resolve inside Jimo.',
      [[-284,'临淄','燕破临淄率族人截车轴铁笼脱险','Escaping Linzi with iron-capped axles','乐毅破齐都时命族人锯短车轴包铁护轮，率众安然突围退守即墨。','Foresaw axle collisions during the panicked flight from Linzi, safeguarding his clan to reach Jimo.'],
       [-279,'即墨','反间去乐毅夜纵火牛阵大破燕军','Battle of Jimo & fire-oxen','坚守即墨五年后施反间计去乐毅，夜纵千头火牛率五千壮士大破燕军、斩骑劫。','Used counterintelligence to oust Yue Yi, then shattered the Yan camp with a night fire-oxen charge.'],
       [-278,'临淄','尽复齐国七十余城迎齐襄王返都','Recovering all seventy Qi cities','乘胜追击数月尽复失地七十余城，迎齐襄王还临淄，封安平君，后曾相赵。','Reclaimed every lost city within months, restoring King Xiang to Linzi as Lord Anping.']],
      [-279,'史','孤城五年与即墨火牛阵：绝境反杀的战争心理学','Five years besieged & fire-oxen at Jimo: mastery of wartime psychology','从临淄菜市场小官到挽狂澜于既倒的复国名将，田单在即墨孤城里把反间计、激将法、佯降术与火牛奇兵环环相扣，写下了中国战争史上最荡气回肠的绝地反击。','From minor market clerk to national savior, Tian Dan wove counterintelligence, morale and shock tactics into China’s most dramatic wartime comeback.',wiki('史記/卷082')],
      ['约前315年','约前250年']);
    life('qinzhaoxiangwang','秦昭襄王','King Zhaoxiang of Qin','zhanguo',-325,-251,'嬴稷 · 在位五十六年 · 奠秦一统基业','Longest-reigning King of Qin (r. 306–251 BCE) who broke the six states’ power',['嬴稷','秦昭王'],
      ['《史记·秦本纪》',wiki('史記/卷005')],wiki('戰國策/秦策三'),print('Heshibi_完璧归赵武氏祠_金石索3.jpg',245,105,165,800,753),
      '秦昭襄王，嬴姓赵氏，名稷，秦惠文王之子、秦始皇曾祖父，在位长达五十六年（前306—前251年），是秦国历史上在位最久、对统一六国奠基最深的国君。早年由宣太后与穰侯魏冉辅政，前266年听从客卿范雎“远交近攻”与“强干弱枝”之策，收归王权并确立逐个蚕食韩魏赵的大战略；在军事上重用战神白起于伊阙、鄢郢、长平大破强敌，前256年攻灭西周公、迁周室九鼎入咸阳，前251年卒时东方六国已再无力与秦匹敌。',
      'Longest-reigning ruler of Qin (r. 306–251 BCE) and great-grandfather of Qin Shi Huang, who adopted Fan Ju’s “befriend the distant, attack the near” grand strategy, unleashed Bai Qi, and ended the royal Zhou domain.',
      '为什么说秦统一六国的真正决胜期是在秦昭襄王时代？','昭襄王在位五十六年间，秦军在白起指挥下先后重创韩魏（伊阙）、攻破楚都郢（鄢郢）、歼灭赵军主力（长平），又灭西周公迁九鼎——等曾孙嬴政即位时，天下统一的大势其实已经不可逆转。','Over fifty-six years his armies broke Han and Wei at Yique, took Chu’s capital Ying, shattered Zhao at Changping, and extinguished Zhou—making his great-grandson’s final conquest virtually inevitable.',
      [[-293,'咸阳','重用白起伊阙大破韩魏联军','Unleashing Bai Qi against Han & Wei','在位中期启用白起于伊阙斩首二十四万，彻底打破东方三晋对关中的封锁。','Backed Bai Qi’s crushing victory at Yique, breaking the eastern states’ containment of Qin.'],
       [-266,'咸阳','拜范雎为相确立“远交近攻”战略','Adopting Fan Ju’s grand strategy','采纳范雎“远交近攻”方略并收回宣太后与四贵大权，稳步蚕食中原核心。','Appointed Fan Ju as chancellor, reclaiming royal power and launching Qin’s systematic eastward advance.'],
       [-256,'洛阳','长平破赵后灭西周公迁九鼎入秦','Ending Zhou & seizing the Nine Tripods','长平之战重创赵国后，前256年遣军攻灭西周公、迁象征王权的九鼎入秦，前251年卒。','Following Changping, extinguished the last Zhou royal enclave at Luoyang and carried the Nine Tripods to Qin.']],
      [-266,'政','五十六年大布局：“远交近攻”如何锁死六国命运','Fifty-six years of grand strategy: locking in Qin’s unification','秦始皇横扫六国只用了十年，背后却是曾祖父秦昭襄王整整五十六年的战略耐力。配合刚上线的卫星地形图看函谷关与中原平原，便能一眼看穿“远交近攻”如何步步把关中天险变成吞并天下的跳板。','Qin Shi Huang conquered six states in ten years only because his great-grandfather spent fifty-six years turning Guanzhong’s mountain passes into an unstoppable springboard.',wiki('史記/卷005')],
      ['前325年','前251年']);

    path('战国诸子补遗 · 鬼谷纵横与名家逻辑 · 鬼谷子、惠施与公孙龙','Warring States strategists & School of Names (c. 350–250 BCE)','鬼谷子开纵横捭阖之宗、惠施濠梁观鱼辩无穷、公孙龙“白马非马”精析名实，以第 600 位人物圆满收官先秦百家拼图！','Guiguzi’s diplomacy, Hui Shi’s paradoxes and Gongsun Long’s logic—completing our 600-figure milestone.');
    life('guiguzi','鬼谷子','Guiguzi','zhanguo',-400,-320,'王诩 · 纵横家宗师 · 捭阖权谋','Legendary Warring States master of diplomacy & persuasion',['王诩','王禅','鬼谷先生'],
      ['《史记·苏秦列传》与《鬼谷子》',wiki('史記/卷069')],wiki('鬼谷子'),print('仙佛奇蹤_卷一_鬼谷子.png',225,250,150,563,800),
      '鬼谷子，相传姓王名诩（一说王禅），战国时期著名思想家、纵横家尊奉的开山宗师。《史记·苏秦列传》《张仪列传》明确记载苏秦、张仪“东事师于齐，而习之于鬼谷先生”。相传他隐居阳城鬼谷（今河南登封或淇县云梦山一带，历代地望有异说），精研国际政治心理、游说辩术与权谋韬略。传世《鬼谷子》十二篇系统总结“捭阖”“反应”“内揵”“飞箝”“揣摩”等游说方法，是中国古代最早专门探讨信息博弈与说服心理学的奇书。',
      'Enigmatic Warring States master of diplomacy (4th c. BCE) named in the Shiji as teacher of Su Qin and Zhang Yi, linked to the treatise Guiguzi on persuasion, intelligence and strategic psychology.',
      '传世《鬼谷子》一定是战国鬼谷子本人亲笔写的吗？','学界历来严谨辨析：唐代柳宗元曾疑其伪，清代及现代学者多认为该书核心思想源于战国纵横家（苏秦张仪一派）的实用游说秘术，经战国末至汉魏整理成篇，在古代谈判与博弈心理学史上地位独特。','Scholars debate its exact authorship—most view the surviving text as a compilation of genuine Warring States diplomatic techniques edited between late Warring States and Han–Wei times.',
      [[-360,'登封','隐居鬼谷研习纵横捭阖之术','Secluded study in Ghost Valley','相传隐于河南阳城鬼谷山林，潜心洞察列国合纵连横与人心博弈（标登封示意）。','Tradition places his mountain retreat in Henan’s Ghost Valley, analyzing interstate rivalry and human psychology.',['战国中期 · 阳城鬼谷（传统地望）','Mid-Warring States; Ghost Valley']],
       [-345,'登封','授徒苏秦张仪开纵横家一脉','Mentoring Su Qin & Zhang Yi','《史记》载苏秦、张仪曾从鬼谷先生受业，后分执合纵连横搅动战国风云。','The Shiji records Su Qin and Zhang Yi studying under Master Guigu before reshaping Warring States politics.',['约前345年 · 授徒纵横','c. 345 BCE; Ghost Valley']],
       [-330,'洛阳','捭阖揣摩之术流传列国辩坛','Spread of persuasion arts','“捭阖”“揣摩”等游说心法随纵横家传遍中原列国，成《鬼谷子》思想源头。','His methods of probing and opening minds spread across Warring States courts via traveling diplomats.',['约前330年 · 纵横流传（标洛阳）','c. 330 BCE; Luoyang']]],
      [-345,'文','《鬼谷子》与捭阖之术：两千年前的博弈与说服心理学','Guiguzi and opening/closing: ancient psychology of persuasion','在没有枪炮却步步杀机的战国宫廷里，一席游说就能改变百万人生死。《鬼谷子》把倾听、试探、捕捉对手软肋与顺势引导提炼为“捭阖”“揣摩”，至今仍是东方谈判智慧的奇峰。','In Warring States courts where a single speech could avert or ignite war, Guiguzi distilled listening, probing and persuasion into an enduring classic of strategic psychology.',wiki('史記/卷069')],
      ['战国中期 · 约前4世纪','Mid-Warring States, c. 4th c. BCE']);
    life('huishi','惠施','Hui Shi','zhanguo',-370,-310,'惠子 · 魏相 · 名家 · 濠梁知音','Warring States logician, Wei chancellor & closest friend of Zhuangzi',['惠子'],
      ['《庄子·天下》与《庄子·秋水》',wiki('莊子/天下')],wiki('莊子/秋水'),print('Confucius_and_His_Disciples_Yanzi_and_Huizi_at_the_Apricot_Altar_(Huizi).jpeg',175,285,145,556,800),
      '惠施，世称惠子，宋国人，战国中期杰出哲学家、政治家，名家“合同异”派核心代表，亦是庄子一生唯一势均力敌的知音。他曾长期担任魏惠王相国，制定魏国法律、主张齐魏“徐州相王”并联合楚齐抗秦。在思想史上，惠施学富五车（“惠施多方，其书五车”），提出著名的“历物十事”——如“至大无外，谓之大一；至小无内，谓之小一”“日方中方睨，物方生方死”“泛爱万物，天地一体也”，揭示了时空相对性与宇宙整体观。他与庄子在安徽濠梁上关于“鱼之乐”的对话，成为中国哲学最迷人的名场面。',
      'Chancellor of Wei and leading logician of the School of Names (c. 370–310 BCE), famed for his “five cartloads of books,” Ten Theses on relativity and infinity, and the immortal “joy of fish” dialogue with Zhuangzi.',
      '成语“学富五车”最初形容的就是惠施吗？','正是！《庄子·天下》开篇写“惠施多方，其书五车”——当时竹简笨重，能装满五辆马车的藏书与见识堪称战国百科全书式学者；而他与庄子的辩论更成就了中国哲学最温暖的友谊。','Yes—Zhuangzi wrote that Hui Shi’s learning filled “five cartloads of bamboo slips,” coining China’s favorite idiom for vast erudition.',
      [[-334,'大梁','出任魏惠王相主持齐魏合纵','Chancellor of Wei in Daliang','在大梁辅佐魏惠王变通外交、促成齐魏相王，试图以合纵抗衡强秦。','Served King Hui of Wei in Daliang, drafting laws and building coalitions to check Qin.'],
       [-330,'濠梁','与庄子濠梁观鱼辩“子非鱼”','Joy of fish debate at Haoliang','与挚友庄子漫步濠水石桥，展开“子非鱼，安知鱼之乐”千古哲学思辨。','Walked the bridge over the Hao River with Zhuangzi in China’s most beloved philosophical dialogue.',['约前330年 · 濠梁观鱼','c. 330 BCE; Haoliang']],
       [-315,'大梁','倡“历物十事”与天地一体观','Ten Theses on cosmos & relativity','以“至大无外、至小无内”“泛爱万物，天地一体也”奠定先秦名家与自然哲学高峰。','Articulated his Ten Theses on infinity, relativity and cosmic unity before passing around 310 BCE.',['约前315年 · 著书论辩','c. 315 BCE; Daliang']]],
      [-330,'文','“学富五车”与濠梁观鱼：庄子一生唯一的哲学对手','Five cartloads of books & Haoliang: Zhuangzi’s sole philosophical peer','惠施去世后，庄子路过他的坟墓，讲了“郢人运斤成风”的故事，轻叹“自夫子之死也，吾无以为质矣”。没有惠施锋利缜密的逻辑追问，庄子汪洋恣肆的哲思便少了一半光彩。','After Hui Shi died, Zhuangzi sighed beside his grave that he had lost the only partner sharp enough to test his mind—proving great philosophy thrives on spirited friendship.',wiki('莊子/天下')],
      ['约前370年','约前310年']);
    life('gongsunlong','公孙龙','Gongsun Long','zhanguo',-320,-250,'子秉 · 名家 · “白马非马”','Warring States logician of Zhao famed for “A white horse is not a horse”',['公孙子','龙子石'],
      ['《史记·孟子荀卿列传》与《公孙龙子》',wiki('公孫龍子')],wiki('史記/卷074'),print('至聖先賢半身像_冊-039-公孫龍.jpg',155,305,295,568,800),
      '公孙龙，字子秉，战国中后期赵国人，名家“离坚白”派代表人物，中国古代逻辑学与语言哲学的先驱。他长期客居赵国平原君门下，倡导“偃兵”（反对侵略战争），曾亲自游说燕昭王与赵惠文王止战息民。其代表作《公孙龙子》现存《白马论》《坚白论》《指物论》等六篇，以石破天惊的“白马非马”命题，敏锐区分了“颜色（白）”与“形体（马）”、概念外延与内涵、个别与一般之间的逻辑界限，开启中国先秦纯粹逻辑分析的先河。',
      'Zhao logician and guest of Lord Pingyuan (c. 320–250 BCE) who advocated disarmament and pioneered formal conceptual analysis in China with his famous paradox “A white horse is not a horse.”',
      '“白马非马”真的是无理取闹的诡辩吗？','恰恰相反！公孙龙指出：“马”指形体，“白”指颜色；你要“马”时黄马黑马都行，你要“白马”时黄马黑马就不行——可见“白马”与“马”的外延并不等同！在两千三百年前就触及集合论与概念逻辑，堪称惊人的思想超前。','Not sophistry at all: he showed that “horse” denotes shape while “white” denotes color, so the concept “white horse” has a narrower logical extension than “horse”—a remarkably early insight into formal logic.',
      [[-295,'邯郸','客居平原君门下提“白马非马”','White Horse discourse in Handan','在赵都邯郸受平原君礼遇，撰《白马论》《坚白论》精析名实概念。','Hosted by Lord Pingyuan in Handan, where he formulated his landmark logical essays.',['约前295年 · 邯郸论辩','c. 295 BCE; Handan']],
       [-284,'蓟','游说燕昭王与赵惠文王倡“偃兵”','Advocating peace in Yan & Zhao','奔走燕赵之间力主“偃兵”息战，希望以逻辑与道义遏制战国杀伐。','Traveled to Yan and Zhao urging rulers to lay down arms and spare common lives.',['约前284年 · 游说偃兵','c. 284 BCE; Ji']],
       [-260,'邯郸','名家逻辑传世迎来600人里程碑','Legacy of the School of Names','《公孙龙子》六篇流传至今，作为第600位入图人物为先秦百家争鸣画上圆满句点。','His six surviving treatises anchor China’s earliest logical tradition—marking the atlas’s 600th figure!',['约前260年 · 邯郸著述','c. 260 BCE; Handan']]],
      [-295,'文','“白马非马”与先秦逻辑之光：青衫舆图 600 人里程碑','A white horse is not a horse: pre-Qin logic & our 600-figure milestone','如果说战国是一场两千年前的思想大爆炸，儒、道、墨、法、兵、农、阴阳、纵横与名家便是交相辉映的九大星系。随着惠施、公孙龙与鬼谷子入图，青衫舆图正式跨越 600 位历史人物大关！','With Hui Shi, Gongsun Long and Guiguzi joining the pre-Qin constellation, every major school of the Hundred Schools shines on the map—crowning Qingshan Atlas’s 600-figure milestone.',wiki('公孫龍子')],
      ['约前320年','约前250年']);
  }

  // XXXVII. 两汉名臣、绝域孤忠与魏晋玄学 (12 figures -> 612 figures; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,hanjin:true,
    title:['两汉名臣、绝域孤忠与魏晋玄学','Han statesmen, frontier loyalty & Wei–Jin thought']});
  Object.assign(places,{
    长安:['Xi’an (Chang’an), Shaanxi',108.94,34.26],洛阳:['Luoyang, Henan',112.45,34.62],
    临淄:['Zibo (Linzi), Shandong',118.31,36.82],番禺:['Guangzhou (Panyu), Guangdong',113.26,23.13],
    徐州:['Xuzhou (Xiayi front), Jiangsu',117.18,34.26],荥阳:['Xingyang, Henan',113.38,34.79],
    淮阳:['Zhoukou (Huaiyang), Henan',114.88,33.73],疏勒城:['Qitai (Shule Garrison), Xinjiang',89.59,44.02],
    玉门关:['Dunhuang (Yumen Pass), Gansu',93.86,40.35],涿州:['Zhuozhou, Hebei',115.97,39.49],
    广宗:['Weixian (Guangzong), Hebei',115.26,36.98],淄川:['Zibo (Zixiang), Shandong',117.97,36.64],
    闻喜:['Wenxi, Shanxi',111.22,35.36],建康:['Nanjing (Jiankang), Jiangsu',118.80,32.06]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('汉初定国与中兴名臣 · 曹参、陆贾、周亚夫与霍光','Han founders, generals & regents (196–68 BCE)','曹参萧规曹随、陆贾两使南越定岭南、周亚夫细柳军威平七国、霍光托孤启昭宣中兴，勾勒西汉制度与盛世骨架。','Cao Shen’s continuity, Lu Jia’s Nanyue diplomacy, Zhou Yafu’s Xiliu discipline and Huo Guang’s Zhao–Xuan revival.');
    life('caoshen','曹参','Cao Shen','xihan',-250,-190,'敬伯 · 平阳侯 · 萧规曹随','Han chancellor famed for Huang-Lao restraint & “Xiao’s rules, Cao’s continuity”',['曹相国','平阳侯'],
      ['《史记·曹相国世家》',wiki('史記/卷054')],wiki('漢書/卷039'),print('Cao_Shen.jpg',100,195,280,518,800),
      '曹参，字敬伯，沛县（今江苏沛县）人，西汉开国功臣、第二任汉相国。早年随刘邦起兵反秦，身被七十创，攻城略地战功仅次于韩信，封平阳侯。汉初任齐相九年，延请胶西隐士盖公推行黄老“清静无为”之术，使饱经战乱的齐地七十城迅速恢复生机。惠帝二年（前193年）萧何病逝，曹参入长安代任相国，完全承袭萧何所定律令而不妄加更张，日夜饮醇酒止息官员烦扰百姓，史称“萧规曹随”，为文景之治奠定了休养生息的政治基础。',
      'Han founding general and second chancellor (d. 190 BCE) who pacified Qi with Huang-Lao restraint and preserved Xiao He’s legal framework intact in Chang’an, coining “Xiao’s rules, Cao’s continuity.”',
      '曹参当汉相国时天天喝酒不理事，真是偷懒吗？','绝非偷懒！秦末楚汉连年大战，百姓最怕官府朝令夕改折腾生计；曹参见萧何已定下清晰法度，故意以“无为”压住下属好大喜功的折腾冲动，让天下休养生息，反倒赢得万民歌颂“载其清净，民以宁一”！','Far from laziness, his deliberate “non-action” prevented overzealous officials from disrupting war-weary farmers, earning popular praise for bringing peace and stability.',
      [[-201,'临淄','相齐九年师从盖公行黄老治术','Nine years governing Qi in Linzi','任齐相礼聘盖公，以“治道贵清静而民自定”安抚齐地七十余城，齐国大治。','Adopted Huang-Lao non-interference in Linzi, restoring peace across seventy cities of Qi.'],
       [-193,'长安','代萧何为汉相国留“萧规曹随”','Succeeding Xiao He in Chang’an','萧何临终举荐曹参自代，曹参入长安举事无所变更，终成“萧规曹随”千古佳话。','Succeeded Xiao He as chancellor and kept his statutes unchanged to ensure imperial stability.'],
       [-190,'长安','卒于相国任上谥懿侯启文景休养','Passing & legacy of restraint','任相三年百姓歌颂“载其清净，民以宁一”，前190年卒，奠基汉初休养生息国策。','Passed in 190 BCE, having anchored the early Han policy of recovery that led to the Wen–Jing golden age.']],
      [-193,'政','“萧规曹随”：大乱之后最高明的治国智慧','Xiao’s rules, Cao’s continuity: the wisdom of restraint after war','历史上最难的往往不是标新立异，而是在前人已经筑好稳固制度时克制住自我表现的冲动。曹参用九年治齐与三年相汉的清静无为，替饱经战火的大汉换来了第一口喘息之机。','Sometimes the hardest statesmanship is resisting the urge to meddle. Cao Shen’s restraint gave war-torn Han China the quiet breathing room it desperately needed.',wiki('史記/卷054')],
      ['约前250年','前190年']);
    life('lujia','陆贾','Lu Jia','xihan',-240,-170,'汉大中大夫 · 《新语》 · 两使南越','Han diplomat & thinker who won over Nanyue peacefully and authored Xinyu',['陆大夫'],
      ['《史记·郦生陆贾列传》',wiki('史記/卷097')],wiki('新語'),print('陸賈.jpg',150,205,290,568,800),
      '陆贾，楚人，西汉初年著名政治家、外交家与思想家。刘邦常轻视儒生，斥曰“乃公居马上而得之，安事《诗》《书》”，陆贾当面回敬“居马上得之，宁可以马上治之乎”，并应命撰写《新语》十二篇总结秦亡汉兴教训，每奏一篇刘邦辄称善。高祖十一年（前196年）与文帝元年（前179年），陆贾两度奉使出使南越番禺，以坦荡气度与历史大势说服南越王赵佗去帝号、称臣奉贡，不费一兵一卒稳固岭南疆土；晚年还促成陈平、周勃将相和以平定诸吕。',
      'Early Han statesman, philosopher and envoy (c. 240–170 BCE) who reminded Liu Bang that an empire won on horseback cannot be ruled on horseback, authored Xinyu, and twice persuaded Nanyue’s Zhao Tuo to submit peacefully.',
      '陆贾两度出使南越，靠什么让割据岭南的赵佗甘心称臣？','赵佗初见陆贾时故意箕踞傲慢试探，陆贾却从容指出：汉朝已定中原，若与天子为敌，南越数万人难敌汉军十万；不如去帝称臣、保全岭南百姓与子孙富贵。一番利害分析令赵佗立即起座谢罪，相与畅饮数月！','Rather than trading threats, Lu Jia calmly weighed Nanyue’s isolation against Han’s might, persuading Zhao Tuo that peaceful submission best protected Lingnan’s prosperity.',
      [[-196,'番禺','初使南越番禺说服赵佗称臣归汉','First embassy to Nanyue in Panyu','奉刘邦命南下番禺，以从容辞令折服南越王赵佗受汉印绶，兵不血刃定岭南。','Traveled to Panyu under Liu Bang and persuaded Zhao Tuo to accept a Han royal seal without war.'],
       [-195,'长安','直言“马上治天下”著《新语》十二篇','Presenting Xinyu in Chang’an','向高祖力陈仁义治国之道，著《新语》十二篇阐发秦亡汉兴之理，开启汉初文治。','Authored the twelve chapters of Xinyu in Chang’an, steering early Han away from Qin harshness.'],
       [-179,'番禺','文帝时再使南越止岭南兵戈','Second peaceful embassy to Panyu','汉文帝即位后再遣陆贾南使，致书诚挚宽厚，赵佗遂去黄屋左纛永奉汉藩。','Returned to Panyu under Emperor Wen, persuading Zhao Tuo to renounce his imperial title once more.']],
      [-196,'政','“居马上得之，宁可以马上治之乎”：从马上到文治的转折','Won on horseback, but can it be ruled on horseback?','大汉刚建国时，天下还带着秦末的铁血与草莽气。陆贾既敢当面顶回开国皇帝对诗书的轻蔑，又能单车南下番禺用外交化干戈为玉帛，堪称西汉从武功转向文治的第一功臣。','Daring to challenge an emperor’s disdain for learning while disarming a southern kingdom with words alone, Lu Jia guided Han from conquest to civilization.',wiki('史記/卷097')],
      ['约前240年','约前170年']);
    life('zhouyafu','周亚夫','Zhou Yafu','xihan',-199,-143,'绛侯 · 细柳营“真将军” · 平七国之乱','Han general famed for Xiliu Camp discipline & crushing the Seven States Rebellion',['条侯','周太尉'],
      ['《史记·绛侯周勃世家》',wiki('史記/卷057')],wiki('漢書/卷040'),print('細柳式車.jpg',245,320,195,552,800),
      '周亚夫，沛县人，西汉开国太尉周勃次子，汉文、景两朝最杰出的军事家。文帝后元六年（前158年）匈奴大举入边，周亚夫屯军长安西郊细柳营，军令森严：连汉文帝车驾亲临劳军亦须听将军令按辔徐行，周亚夫更以甲胄军礼长揖不拜，文帝感叹“嗟乎，此真将军矣”。景帝三年（前154年）吴楚七国之乱爆发，周亚夫任太尉率军坚壁昌邑、委梁国牵制叛军主力，同时遣轻骑奇袭截断吴楚粮道，仅用三个月便彻底平定叛乱。后升任丞相，终因刚直谏阻废太子与封降王忤怒汉景帝，前143年遭罗织下廷尉，绝食吐血而死。',
      'Brilliant Western Han commander (199–143 BCE) hailed by Emperor Wen as a “true general” for Xiliu Camp’s iron discipline, who crushed the 154 BCE Seven States Rebellion in three months before dying on a hunger strike under Emperor Jing.',
      '周亚夫平定七国之乱，为什么硬着心肠不立刻救梁王？','吴楚联军锋芒正盛且最缺后勤粮草；周亚夫看准叛军强攻梁国必成消耗战，果断以梁国为诱饵牵制吴楚主力，自己暗派轻骑绕后烧毁淮泗粮道——叛军断粮自溃，三个月即全线崩盘，堪称冷酷精准的战略大师。','Recognizing the rebels’ fatal supply weakness, he let Liang absorb their main assault while light cavalry cut their grain lines—collapsing the entire revolt in ninety days.',
      [[-158,'长安','屯军细柳营获汉文帝赞“真将军”','Xiliu Camp discipline outside Chang’an','匈奴入边时驻守细柳营，治军严整不阿皇权，汉文帝劳军叹为“真将军”。','Held Xiliu Camp with unyielding discipline even during Emperor Wen’s imperial inspection.'],
       [-154,'徐州','任太尉绝吴楚粮道三月平七国之乱','Crushing the Seven States Rebellion','率汉军赴昌邑、下邑一线坚壁不出、断吴楚粮道，三个月全歼七国叛军（标徐州前线）。','Cut rebel supply lines across the Xuzhou–Xiayi front, ending the Seven States crisis in three months.',['前154年 · 平定七国之乱（标徐州前线）','154 BCE; Xuzhou–Xiayi front']],
       [-143,'长安','直谏忤景帝遭诬下狱绝食而卒','Hunger strike in Chang’an','因秉直反对废栗太子及封匈奴降王被景帝猜忌，遭买甲盾案牵连下狱，呕血绝食而死。','Imprisoned on trumped-up treason charges after clashing with Emperor Jing, dying in defiance by hunger strike.']],
      [-158,'史','细柳营的军令与绝食的背影：真将军的悲剧风骨','Xiliu Camp’s iron order & a proud general’s tragic end','文帝称赞他“真将军”，景帝却说他“鞅鞅非少主臣”。同一份不肯弯腰的刚直，在危难时能替帝国力挽狂澜，在太平后却成了君王最忌惮的锋芒。','The same unbending integrity that saved the empire during invasion and civil war became intolerable to an insecure throne in peacetime.',wiki('史記/卷057')],
      ['前199年','前143年']);
    life('huoguang','霍光','Huo Guang','xihan',-135,-68,'子孟 · 博陆侯 · 麒麟阁首功','Western Han regent behind the Zhao–Xuan Revival & First Hero of Qilin Pavilion',['霍子孟','博陆侯'],
      ['《汉书·霍光金日磾传》',wiki('漢書/卷068')],wiki('漢書/卷054'),print('Huo_guang.jpg',90,170,290,478,800),
      '霍光，字子孟，河东平阳（今山西临汾）人，名将霍去病异母弟，西汉昭、宣两朝执政二十年的托孤重臣。侍奉汉武帝二十余年谨慎周密、从未有过失，前87年武帝临终赐《周公负成王朝诸侯图》，命其以大司马大将军辅佐八岁汉昭帝。执政期间力矫武帝晚年穷兵黩武之弊，召开盐铁会议、减免租赋、与民休息。前74年昭帝早逝、新君昌邑王刘贺即位二十七日荒淫失道，霍光果断奏请太后废之，迎立流落民间的武帝曾孙刘询（汉宣帝），开启“昭宣中兴”。甘露三年汉宣帝绘麒麟阁十一功臣像，独尊霍光居首且敬而不名。',
      'Western Han regent (d. 68 BCE) and half-brother of Huo Qubing who steered the empire for twenty years after Emperor Wu, deposed the reckless Liu He in 74 BCE, enthroned Emperor Xuan, and ranked first in Qilin Pavilion.',
      '汉宣帝为什么既把霍光排在麒麟阁第一，又灭了霍氏满门？','霍光生前权势熏天、不学无术，未能约束妻族专横（霍显竟毒杀许皇后），死后霍氏谋反事发才被宣帝彻底铲除；但宣帝仍公允肯定霍光稳固社稷、开启中兴的不世之功，所以麒麟阁画像特尊“大司马大将军博陆侯姓霍氏”而不直呼其名！','Although Emperor Xuan later crushed a coup by Huo Guang’s arrogant clan after his death, he still honored Huo Guang himself as First Hero of Qilin Pavilion—omitting his personal name out of reverence.',
      [[-87,'长安','受汉武帝遗诏大司马辅佐昭帝','Entrusted with Emperor Zhao’s regency','武帝赐《周公负成王图》托孤，霍光总领朝政、轻徭薄赋，稳住武帝晚年危局。','Assumed regency under Emperor Wu’s will, easing taxes and stabilizing an exhausted empire.'],
       [-74,'长安','废昌邑王迎立汉宣帝启昭宣中兴','Deposing Liu He & enthroning Emperor Xuan','行伊尹故事废荒唐昌邑王刘贺，迎立民间皇曾孙刘询为帝，开启西汉中兴盛世。','Deposed the erratic Liu He after twenty-seven days and placed Emperor Xuan on the throne.'],
       [-68,'长安','执政二十年卒谥宣成侯冠麒麟阁','Passing & Qilin Pavilion honor','地节二年病逝，宣帝以天子仪仗厚葬；后绘麒麟阁十一功臣像，位列第一。','Died in 68 BCE after two decades of stewardship, later honored first among the Eleven Heroes of Qilin Pavilion.']],
      [-74,'政','废立之间与麒麟阁第一：霍光撑起的昭宣中兴','Making an emperor: Huo Guang and the Zhao–Xuan Revival','汉武帝留下的是一个疆域空前辽阔、却也户口减半的疲惫帝国。霍光以二十年如履薄冰的稳健执政、加上一次惊心动魄的果断废立，硬生生把西汉从衰落边缘拉进了“昭宣中兴”的黄金时代。','Inheriting a vast yet exhausted empire from Emperor Wu, Huo Guang’s twenty-year stewardship and bold dynastic intervention steered Western Han into its second golden age.',wiki('漢書/卷068')],
      ['约前135年','前68年']);

    path('汉武风骨与东汉边塞孤忠 · 汲黯、桑弘羊、耿弇与耿恭','Han candor, statecraft & frontier valor (135 BCE–76 CE)','汲黯矫诏赈灾成社稷之臣、桑弘羊盐铁论辩充实汉武国库、耿弇齐地建功获赞有志者事竟成、耿恭疏勒拜泉十三将士归玉门。','Ji An’s fearless candor, Sang Hongyang’s fiscal statecraft, Geng Yan’s victory in Qi and Geng Gong’s thirteen survivors at Yumen.');
    life('jian','汲黯','Ji An','xihan',-160,-112,'长孺 · 社稷之臣 · 矫诏发仓','Fearless Western Han censor famed for candidly rebuking Emperor Wu',['汲长孺','汲直'],
      ['《史记·汲郑列传》',wiki('史記/卷120')],wiki('漢書/卷050'),print('Ji_An.png',125,230,260,517,800),
      '汲黯，字长孺，濮阳（今河南濮阳）人，汉武帝时期最负盛名的直谏名臣。早年奉使巡视河南火灾，见沿途饥民流离、父子相食，毅然不等朝廷批复便“以便宜持节发河南仓粟以振贫民”，归朝缴还符节自请矫诏之罪，武帝反称其贤而赦之。任主爵都尉期间好黄老之术、不阿权贵，敢当面斥汉武帝“陛下内多欲而外施仁义，奈何欲效唐虞之治乎”，又在张汤、公孙弘面前直指酷吏深文周纳。连刚烈的汉武帝也叹服称其为“社稷之臣”，不戴冠不敢见之。晚年出任淮阳太守卧治清静，前112年卒于官。',
      'Outspoken Western Han statesman (d. 112 BCE) who forged an imperial decree to open granaries for famine victims, rebuked Emperor Wu to his face, and earned the emperor’s reluctant praise as a “pillar of the state.”',
      '汉武帝向来严酷，为什么偏偏容得下当面顶撞他的汲黯？','因为汲黯既不结党、也不贪私利，连严厉著称的武帝都清楚他句句出自公心，甚至私下感慨：“甚矣，汲黯之戆也！然古有社稷之臣，至如黯，近之矣！”','Because Ji An sought neither faction nor personal gain—even autocratic Emperor Wu admitted he was a rare, incorruptible “pillar of the state.”',
      [[-135,'荥阳','巡视河南饥荒毅然矫诏开仓赈民','Opening Henan granaries without orders','奉使视察河内失火，见河南贫民饥困遂便宜持节开仓放粮，返京请罪获武帝赞许。','Witnessed famine across Henan and opened imperial granaries on his own authority to save starving families.',['约前135年 · 矫诏发河南仓（标荥阳）','c. 135 BCE; Henan']],
       [-125,'长安','直谏武帝“内多欲”获称社稷之臣','Candid rebukes in Chang’an','任主爵都尉敢于面折汉武帝与酷吏张汤，武帝敬其刚正，不冠不见。','Rebuked Emperor Wu and harsh legalists in Chang’an, earning grudging imperial respect.',['约前125年 · 长安直谏','c. 125 BCE; Chang’an']],
       [-112,'淮阳','贬守淮阳清静卧治十年卒于官','Quiet governance in Huaiyang','虽被外放淮阳太守仍不忘忧国进言，治郡政清民安，元鼎五年卒于任。','Governed Huaiyang with calm integrity until his death in office in 112 BCE.']],
      [-125,'政','“社稷之臣”汲黯：在铁腕雄主面前挺直脊梁','Pillar of the state: standing straight before Emperor Wu','一个时代是否真正气象宏大，不仅看它有多少开疆拓土的名将，更看它容不容得下一个敢当面说真话的汲黯。从矫诏开仓到面斥君王，汲黯替两汉士大夫立下了“道高于势”的精神标尺。','An empire’s true greatness is measured not only by its conquerors, but by whether it can tolerate a Ji An who speaks truth to supreme power.',wiki('史記/卷120')],
      ['约前160年','前112年']);
    life('sanghongyang','桑弘羊','Sang Hongyang','xihan',-152,-80,'汉武财政大管家 · 均输平准 · 《盐铁论》','Western Han fiscal architect of salt-iron monopolies & the Salt-Iron Debates',['桑大夫'],
      ['《史记·平准书》与《汉书·食货志》',wiki('漢書/卷024下')],wiki('鹽鐵論'),print('Sang_Hongyang.jpg',295,215,370,705,800),
      '桑弘羊，洛阳商人之子，西汉最具开创性的理财家与政治经济学家。十三岁因惊人的心算能力入宫侍中，汉武帝征伐匈奴、通西域致财政告急时，桑弘羊出任治粟都尉、大司农，系统推行盐铁官营、酒类专卖、均输（官府统筹各地贡物调运）与平准（京师平抑物价），在“民不益赋而天下用饶”的情况下撑起大汉万里边防。汉昭帝始元六年（前81年），已任御史大夫的桑弘羊在长安盐铁会议上以一人之力舌战六十余位儒家贤良文学，针锋相对辩论国家干预与自由放任，这场辩论后来由桓宽整理为世界经济思想史奇书《盐铁论》。前80年卷入燕王旦案遇害。',
      'Merchant’s son turned Western Han fiscal mastermind (152–80 BCE) who built state salt-iron monopolies and price-stabilization bureaus to fund Emperor Wu’s campaigns, and defended state economics in the classic 81 BCE Salt and Iron Debates.',
      '两千年前的《盐铁论》辩论，为什么今天读起来依然像现代经济学交锋？','桑弘羊站在国家安全与财政统筹立场，主张由政府掌握盐铁等关键资源以抗匈奴、抑豪强兼并；儒生们则抨击官营铁器质次价高、“与民争利”。国家干预还是市场自由？这场前81年的长安辩论整整领先世界经济思想史两千年！','The 81 BCE debate pitted Sang Hongyang’s defense of state monopolies for national defense against Confucian critiques of inefficient bureaucracy—anticipating modern state-vs-market economics by two millennia.',
      [[-110,'长安','任治粟都尉推行均输平准与盐铁官营','Launching salt-iron monopolies & price bureaus','在长安统筹全国盐铁官营与均输平准，既充实边防军费又平抑物价、打击豪商囤积。','Rolled out nationwide salt-iron monopolies and state price-stabilization bureaus from Chang’an.'],
       [-81,'长安','盐铁会议舌战六十余儒生成《盐铁论》','The 81 BCE Salt and Iron Debates','以御史大夫身份在长安盐铁会议独辩群儒，留下中国最早的系统经济政策辩论实录。','Defended Han fiscal statecraft against over sixty scholars in Chang’an’s famous Salt and Iron Debates.'],
       [-80,'长安','卷入燕王旦上官桀政变案遇害','Fall in the 80 BCE palace crisis','因与霍光政见不合卷入上官桀、燕王旦密谋，元凤元年事败遇害。','Executed in 80 BCE after clashing with regent Huo Guang during a court conspiracy.']],
      [-81,'政','两千年前的宏观经济大辩论：桑弘羊与《盐铁论》','A macroeconomic debate 2,100 years ago: Sang Hongyang','卫青、霍去病在漠北驰骋的背后，是桑弘羊在长安算盘上筹措的亿万粮饷。前81年的长安盐铁会议，第一次把“政府与市场的边界”摆上帝国殿堂公开辩论，回声直抵今天。','Behind Wei Qing and Huo Qubing’s steppe victories stood Sang Hongyang’s fiscal machinery—and his 81 BCE Chang’an debate still echoes in modern economics.',wiki('漢書/卷024下')],
      ['前152年','前80年']);
    life('gengyan','耿弇','Geng Yan','donghan',3,58,'伯昭 · 云台二十八将 · 有志者事竟成','Eastern Han general who pacified Qi & inspired “Where there is a will, there is a way”',['耿伯昭','好畤侯'],
      ['《后汉书·耿弇列传》',wiki('後漢書/卷19')],wiki('後漢書/卷22'),print('耿弇（東漢演義評）.jpg',185,205,175,544,800),
      '耿弇，字伯昭，扶风茂陵（今陕西兴平）人，东汉开国名将，位列“云台二十八将”第四。二十一岁时在河北毅然投奔尚处困境的刘秀，力主征发渔阳、上谷精锐突骑奠定东汉平定河北的根基，并提前提出平定东方齐地的宏伟方略。建武五年（29年）奉命东征割据齐地的张步，他先声东击西智取祝阿、临淄，继而在临淄城下身中流矢仍挥刀斩断箭杆带伤死战，以少胜多大破张步二十万大军。刘秀亲赴劳军，感叹“将军前在南阳建此大策，常以为落落难合，有志者事竟成也”！一生平定四十六郡、三百余城，未尝一挫，永平元年（58年）善终。',
      'Brilliant Eastern Han commander (3–58 CE), ranked fourth among the Twenty-Eight Generals of Cloud Terrace, who pacified Qi while wounded at Linzi and inspired Emperor Guangwu’s immortal saying “Where there is a will, there is a way.”',
      '成语“有志者事竟成”真的是汉光武帝夸奖耿弇的话吗？','千真万确！《后汉书·耿弇列传》明载：二十出头的耿弇早在南阳就向刘秀规划了平定北方的蓝图，当时众人觉得好高骛远；五年后耿弇果真以奇谋大破张步平定齐地，刘秀当众盛赞“有志者事竟成也”！','Yes—the Book of Later Han records Emperor Guangwu coining the exact phrase in 29 CE when Geng Yan fulfilled the bold strategic blueprint he had proposed years earlier.',
      [[24,'涿州','河北投奔刘秀征发渔阳上谷突骑','Joining Liu Xiu & rallying northern cavalry','二十一岁追随刘秀奔走幽冀，促成上谷、渔阳突骑归附，扭转刘秀河北危局（标涿州）。','Joined Liu Xiu in Hebei and helped mobilize elite northern cavalry to secure his base.',['24年 · 幽冀投刘秀（标涿州）','24 CE; Hebei']],
       [29,'临淄','声东击西负伤破张步获赞“有志者事竟成”','Pacifying Qi at Linzi','攻祝阿、袭临淄，大腿中箭仍断矢督战大破张步二十万大军，光武帝赞“有志者事竟成”。','Outmaneuvered Zhang Bu at Linzi and fought on after snapping an arrow in his thigh, pacifying Qi.'],
       [58,'洛阳','功成退让封好畤侯永平元年善终','Honored retirement in Luoyang','一生平四十六郡未尝一败，功成主动辞去大将军印绶以朝请奉朝，年五十六卒。','Retired gracefully after conquering 46 commanderies without defeat, dying peacefully in 58 CE.']],
      [29,'史','“有志者事竟成”：临淄城下的断箭名将','Where there is a will, there is a way: the wounded victor of Linzi','二十一岁画下平定天下的大略，二十六岁中箭断矢横扫齐地，功成后又主动交还兵权安然善终。耿弇不仅给中文世界留下了“有志者事竟成”的千古名言，更写就了东汉云台名将最完美的智勇答卷。','Drafting a grand campaign at twenty-one, winning wounded at twenty-six, and retiring unscathed—Geng Yan left both a timeless proverb and a flawless military record.',wiki('後漢書/卷19')],
      ['3年','58年']);
    life('genggong','耿恭','Geng Gong','donghan',32,100,'伯宗 · 疏勒拜井 · 十三将士归玉门','Eastern Han frontier hero of the Shule siege & the Thirteen Returning to Yumen',['耿伯宗','戊己校尉'],
      ['《后汉书·耿弇列传（附耿恭）》',wiki('後漢書/卷19')],wiki('後漢書/卷88'),print('疏勒拜泉.jpg',95,380,355,555,800),
      '耿恭，字伯宗，扶风茂陵人，云台名将耿弇之侄，东汉西域边塞史上最悲壮的铁血英雄。永平十七年（74年）任戊己校尉率数百汉军屯驻西域车师后部金蒲城。次年北匈奴大举反扑，杀西域都护陈睦并率两万骑兵重围耿恭于天山北麓的疏勒城（今新疆奇台一带）。匈奴绝其水源，城中穿井十五丈不得水，耿恭整衣向井再拜祈祷，俄而飞泉奔涌，全军大呼万岁；随后粮尽援绝、明帝驾崩，耿恭率将士煮铠甲弓弩、食其筋革，宁死不降，斩匈奴劝降使者于城上。建初元年（76年）范羌率援军冒雪接应，耿恭率残部边战边退，三个月后抵玉门关时仅余十三人，衣屦穿决、形容枯槁，史称“十三将士归玉门”。',
      'Eastern Han frontier commander (c. 32–100 CE) who held Shule Garrison north of the Tianshan against 20,000 Xiongnu troops—praying over a dry well until water gushed and boiling armor leather for food—before leading thirteen ragged survivors back to Yumen Pass in 76 CE.',
      '耿恭死守的“疏勒城”，是今天南疆喀什的疏勒县吗？','很多读者容易混淆！据《后汉书》与史地考证，耿恭驻守的是天山北麓车师后部的“疏勒城”（以傍疏勒水得名，在今新疆奇台县一带），而班超同期镇守的才是南疆喀什古疏勒国——一北一南，共同守住了东汉西域天山防线！','A crucial geographic distinction: Geng Gong’s Shule Garrison stood north of the Tianshan in modern Qitai (named after a local stream), while Ban Chao operated south of the mountains near Kashgar.',
      [[75,'疏勒城','孤军死守车师后部疏勒城拜井出泉','Holding Shule Garrison & the miracle well','以数百汉兵抗击北匈奴两万大军，穿井十五丈整衣拜泉得水，煮铠弩食筋革绝不投降。','Defied 20,000 besiegers in northern Xinjiang, finding water in a 15-zhang well and refusing surrender even while boiling armor leather.'],
       [76,'玉门关','冒雪血战突围“十三将士归玉门”','Thirteen survivors reach Yumen Pass','与援军范羌会合后冒大雪血战归汉，抵玉门关时仅存十三人，中郎将郑众亲为沐浴易衣。','Fought through blizzards with relief troops until thirteen gaunt survivors reached Yumen Pass in 76 CE.'],
       [83,'洛阳','归汉封骑都尉晚年卒于家','Return to Luoyang & quiet passing','朝廷嘉其节操比之苏武，拜骑都尉、长水校尉，后因直性遭免归乡，约100年卒于家（标洛阳）。','Honored alongside Su Wu as a model of loyalty before passing quietly around 100 CE.',['约83年 · 归朝受封（标洛阳）','c. 83 CE; Luoyang']]],
      [76,'史','十三将士归玉门：天山风雪里最滚烫的大汉孤忠','Thirteen warriors at Yumen Pass: loyalty forged in Tianshan snow','当衣衫褴褛、形容枯槁的十三位幸存者跌跌撞撞走出风雪、踏入玉门关的那一刻，连身经百战的护关将士都失声痛哭。在青衫舆图打开卫星地形看天山北麓的苍茫戈壁，便更懂这份绝境不屈的千钧重量。','When thirteen frostbitten survivors stumbled through the snow into Yumen Pass, hardened garrison officers wept—their defiance against the Tianshan wastes remains unforgettable.',wiki('後漢書/卷19')],
      ['约32年','约100年']);

    path('建安大儒、曹魏算学与魏晋玄风 · 卢植、刘徽、王弼与郭璞','Han–Wei–Jin scholars, math & Xuanxue (175–324 CE)','卢植涿郡授徒刘备并孤身斥董卓、刘徽注《九章》创割圆术求徽率、王弼二十四岁开正始玄风、郭璞注经江东斥王敦就义。','Scholar-general Lu Zhi, mathematician Liu Hui’s circle-cutting method, Xuanxue prodigy Wang Bi and commentator-poet Guo Pu.');
    life('luzhi','卢植','Lu Zhi','donghan',139,192,'子干 · 尚书 · 刘备之师 · 斥董卓','Eastern Han Confucian master, general & teacher of Liu Bei who defied Dong Zhuo',['卢子干','卢尚书'],
      ['《后汉书·卢植列传》',wiki('後漢書/卷64')],wiki('三國志/卷32'),print('至聖先賢半身像_冊-103-盧植.jpg',140,235,295,574,800),
      '卢植，字子干，涿郡涿县（今河北涿州）人，东汉末年著名经学家、军事家与名臣，“海内大儒”。早年与郑玄同师大儒马融，性格刚毅豪迈、能饮酒一石，虽身在马融绛帐却目不斜视。返乡涿郡讲学时，少年刘备与公孙瓒皆拜入其门下。中平元年（184年）黄巾起义爆发，卢植任北中郎将连破张角主力、围之于广宗，正欲攻克之际，因不肯行贿前来视察的小黄门左丰遭诬陷免官下狱。189年董卓入洛阳大会百官欲废少帝，满座慑于刀斧噤若寒蝉，唯有尚书卢植独起抗辩，几遭杀身之祸。后辞官隐居上谷军都山，初平三年（192年）卒，曹操北征乌桓过涿郡曾专门遣使祭墓赞其“名著海内，学为儒宗，士之楷模，国之桢干”。',
      'Renowned Eastern Han scholar-general (139–192 CE) who studied beside Zheng Xuan, taught young Liu Bei in Zhuozhou, was framed for refusing to bribe a eunuch during the Yellow Turban campaign, and stood alone in court to defy Dong Zhuo’s deposition of the emperor.',
      '曹操后来为什么专门派人去祭拜政见不同的卢植墓？','卢植虽曾直斥董卓、又是刘备恩师，但一生清正刚直、学通古今，死时嘱咐儿子用粗布薄葬于土穴不置棺椁；连枭雄曹操也由衷敬重他“士之楷模，国之桢干”的风骨，特命涿郡官府修墓致祭。','Even Cao Cao—rival of Lu Zhi’s pupil Liu Bei—ordered honors at Lu Zhi’s austere grave, praising him as “the pillar of the state and model of all scholars.”',
      [[175,'涿州','师从马融归涿郡设馆授徒刘备','Teaching classics to young Liu Bei','与郑玄同出马融门下，返涿郡讲经传道，少年刘备、公孙瓒皆执弟子礼。','Returned from Ma Rong’s academy to teach classics in Zhuozhou, mentoring young Liu Bei.',['约175年 · 涿郡讲学','c. 175 CE; Zhuozhou']],
       [184,'广宗','围张角于广宗拒贿宦官遭诬下狱','Siege of Guangzong & eunuch framing','率军连破黄巾围张角于广宗，因拒贿小黄门左丰反遭谗言槛车征还。','Cornered Yellow Turban leader Zhang Jue at Guangzong before being framed for refusing a eunuch’s bribe.'],
       [189,'洛阳','董卓议废少帝满朝噤声独起抗辩','Defying Dong Zhuo alone in Luoyang','百官慑于董卓兵威不敢出声，唯有卢植慷慨引经据典力斥废帝，后隐居上谷至192年卒。','Stood alone in Luoyang’s court to oppose Dong Zhuo’s coup before retiring to the mountains until his death in 192.']],
      [189,'史','孤身抗董卓与涿郡授徒：东汉最后一位经世大儒','Standing alone against Dong Zhuo: Eastern Han’s last great Confucian','既能执经讲学教出刘备，又能披甲破黄巾，更敢在董卓的刀锋下独自站起来说“不”。卢植身上浓缩了东汉士林最令人敬仰的“文武兼资、临大节而不可夺”的气节。','Scholar, teacher of Liu Bei, victorious general, and the sole voice to defy Dong Zhuo’s blades—Lu Zhi embodied the finest spirit of Eastern Han.',wiki('後漢書/卷64')],
      ['139年','192年']);
    life('liuhui','刘徽','Liu Hui','sanguo',225,295,'魏晋算圣 · 《九章算术注》 · 割圆术','Supreme Cao Wei mathematician who proved the Nine Chapters & invented circle-cutting for pi',['刘子徽','徽率'],
      ['《晋书·律历志》与《九章算术注》',wiki('晉書/卷016')],wiki('九章算術'),print('Liu_hui.jpg',95,40,490,675,800),
      '刘徽，三国曹魏末年至西晋初年最伟大的数学家，籍贯传统多考为齐鲁淄乡（今山东邹平、临淄一带）。曹魏景元四年（263年），刘徽完成划时代巨著《九章算术注》九卷及《重差》（后单行名《海岛算经》）。他打破中国古代数学偏重实用算法的传统，首次引入严密的演绎推理与极限思想：独创“割圆术”从圆内接正六边形逐次倍增至正192边形与正3072边形，算得圆周率近似值 `3.1416`（世称“徽率”），提出“割之弥细，所失弥少，割之又割，以至于不可割，则与圆周合体而无所失矣”的微积分萌芽思想，并为两百年后祖冲之算至七位小数铺平道路。',
      'Greatest mathematician of Wei–Jin China (c. 225–295 CE) whose 263 CE commentary on The Nine Chapters on the Mathematical Art introduced rigorous geometric proof and the infinite-limit “circle-cutting” method, computing pi to 3.1416.',
      '刘徽的“割圆术”和两百年后祖冲之的圆周率是什么关系？','祖冲之把圆周率精确到小数点后七位（3.1415926—3.1415927），所用的核心数学方法正是刘徽在263年发明的“割圆术”与不等式夹逼原理——刘徽是真正搭建起中国古典数学理论大厦的奠基人！','Zu Chongzhi’s famed seven-digit pi two centuries later was computed directly using Liu Hui’s 263 CE circle-cutting limit method and inequality bounds.',
      [[255,'淄川','潜心研习《九章算术》探求几何证明','Studying the Nine Chapters in Shandong','自幼研读《九章算术》，不满于只给公式不给证明，立志以“析理以辞，解体用图”补全数学推理（标淄川）。','Dedicated himself to supplying rigorous geometric proofs for China’s classical mathematical canon.',['约255年 · 齐鲁研算（标淄川）','c. 255 CE; Shandong']],
       [263,'洛阳','景元四年成《九章算术注》创割圆术','Completing the 263 CE commentary','曹魏景元四年撰成《九章算术注》，首创割圆术算得徽率3.1416，并证阳马、鳖臑体积原理。','Completed his epochal commentary in 263 CE, pioneering limits via circle-cutting and 3D volume dissection.'],
       [275,'洛阳','撰《海岛算经》完善重差测量几何','Sea Island Mathematical Manual','将《重差》独立成《海岛算经》，以两次、三次测望推算远山海岛高远，惠及历代测绘。','Systematized double-difference surveying in his Sea Island Manual, advancing Chinese cartography and engineering.',['约275年 · 成《海岛算经》（标洛阳）','c. 275 CE; Luoyang']]],
      [263,'科','“割之弥细，所失弥少”：263年的微积分极限曙光','Cutting ever finer until nothing is lost: 263 CE’s dawn of limits','公元263年正是司马昭伐蜀、三国风云剧变的一年；就在战火纷飞的同一时刻，刘徽在案头用正多边形无限逼近圆周，用“割之又割，以至于不可割”写下了人类数学史上最早的极限思想华章之一。','In the very year Wei armies marched on Shu, Liu Hui sat quietly inscribing finer and finer polygons—capturing the mathematical concept of limits with breathtaking clarity.',wiki('晉書/卷016')],
      ['约225年','约295年']);
    life('wangbi','王弼','Wang Bi','sanguo',226,249,'辅嗣 · 正始玄学宗师 · 得意忘象','Brilliant Wei–Jin philosopher (226–249) who founded Xuanxue before dying at 24',['王辅嗣'],
      ['《三国志·钟会传》裴注引何劭《王弼传》',wiki('三國志/卷28')],wiki('周易略例'),print('至聖先賢半身像_冊-107-王弼.jpg',115,260,305,566,800),
      '王弼，字辅嗣，山阳高平（今山东邹城、微山一带）人，三国曹魏正始年间最耀眼的哲学天才，魏晋玄学（“贵无”派）主要奠基人。十余岁即好《老子》，通辩能言；弱冠之年赴洛阳拜见吏部尚书何晏，何晏惊叹“仲尼称后生可畏，若斯人者，可与言天人之际乎”，遂罢免自己旧稿、专推王弼《老子注》。王弼以短短二十四载人生，写下划时代的《老子注》《周易注》《周易略例》与《论语释疑》，扫除汉代繁琐谶纬象数，提出“以无为本”“得象忘言，得意忘象”的哲思方法，被唐代《五经正义》采为《周易》官方标准注本，影响中国哲学与美学逾千年。正始十年（249年）秋因疠疾英年早逝。',
      'Dazzling Cao Wei philosophical prodigy (226–249 CE) who revolutionized Chinese metaphysics before age twenty-four through his commentaries on the Laozi and Book of Changes, founding Wei–Jin Xuanxue.',
      '只活了二十四岁的王弼，为什么能成为唐代官方《周易》标准注家？','两汉学者解《易经》常陷入琐碎占卜与神秘灾异；二十来岁的王弼一举扫除迷雾，用“言—象—意”三层哲学结构（得意忘象）把《周易》和《老子》提升到纯粹本体论与美学高度，连几百年后的唐太宗修《五经正义》都公认无出其右！','Sweeping away centuries of arcane Han omen-lore, twenty-something Wang Bi reframed the Book of Changes as pure ontology and philosophy of meaning—so lucidly that Tang emperors made his commentary the official imperial standard.',
      [[244,'洛阳','弱冠诣洛阳见何晏论《老子》惊四座','Astounding He Yan in Luoyang','十余岁即精研老庄，入洛阳与何晏论道，何晏叹为“可与言天人之际”，名动正始朝堂。','Wowed senior minister He Yan in Luoyang in his late teens with his luminous grasp of the Laozi.',['约244年 · 洛阳见何晏','c. 244 CE; Luoyang']],
       [247,'洛阳','著《老子注》《周易注》倡“得意忘象”','Commentaries on Laozi & Book of Changes','以“以无为本”“得意忘象”完成《周易注》《老子注》，奠定魏晋玄学哲学巅峰。','Authored his landmark commentaries on the Book of Changes and Laozi, inaugurating Wei–Jin Xuanxue.',['约247年 · 著《周易注》《老子注》','c. 247 CE; Luoyang']],
       [249,'洛阳','正始十年高平陵之变同年秋染疾早逝','Early death at age 24','高平陵政变后何晏遇害，王弼被免官，同年秋染疠疾卒于洛阳，年仅二十四岁。','Died of epidemic illness in Luoyang in autumn 249 CE at just twenty-four, leaving an immortal philosophical legacy.']],
      [247,'文','二十四岁的哲学流星：王弼与“得意忘象”','A philosophical meteor at twenty-four: Wang Bi & forgetting the image','在短暂的二十四年生命里，王弼完成了无数白发经师穷尽一生未能完成的思想跃迁。从“得意忘象”到“圣人有情而无累”，他不仅开启了魏晋风度的精神觉醒，更深刻塑造了中国山水诗画“意在言外”的千年美学。','In twenty-four brief years, Wang Bi unlocked the intellectual liberation of Wei–Jin thought and shaped a millennium of Chinese aesthetics built on meaning beyond words.',wiki('三國志/卷28')],
      ['226年','249年']);
    life('guopu','郭璞','Guo Pu','dongjin',276,324,'景纯 · 《尔雅注》《山海经注》 · 游仙诗','Eastern Jin scholar, commentator on the Classic of Mountains and Seas & poet',['郭景纯','郭弘农'],
      ['《晋书·郭璞传》',wiki('晉書/卷072')],wiki('山海經'),print('Guo_Pu.jpg',240,45,200,600,800),
      '郭璞，字景纯，河东闻喜（今山西闻喜）人，两晋之交最博学的训诂学家、文学家与方术名士。西晋末年洞察乱兆，携亲友数十家南渡长江，在东晋初年深得王导、晋元帝器重，任著作佐郎、尚书郎。他博通古文奇字与地理博物，撰成《尔雅注》《山海经注》《方言注》《穆天子传注》，几乎凭一己之力让《山海经》等先秦奇书得以可读可传；文学上作雄浑壮阔的《江赋》与十四首《游仙诗》，被钟嵘《诗品》列为中兴第一。太宁二年（324年）权臣王敦企图谋反，命郭璞占卜，郭璞明知必死仍直言“无成”“公若起事，祸将不久”，怒斥叛逆后从容就义于建康南冈，年四十九。',
      'Brilliant Eastern Jin philologist and poet (276–324 CE) whose commentaries preserved the Erya and Classic of Mountains and Seas, famed for his Rhapsody on the Yangtze and Wandering Immortals poems before defying rebel warlord Wang Dun to his death.',
      '如果没有郭璞做注，今天的《山海经》会是什么样子？','《山海经》成书于先秦，遍布上古怪字、绝迹地名与奇禽异兽；正是郭璞在东晋初年逐条考证山川物产、古今异名，写下流传至今最权威的《山海经注》，才让后世得以读懂这部中华上古神话与地理百科！','Packed with archaic characters and forgotten place names, the Classic of Mountains and Seas remained intelligible to later centuries largely thanks to Guo Pu’s exhaustive annotations.',
      [[307,'闻喜','洞察永嘉之乱前兆率亲友南渡江东','Fleeing northern chaos from Wenxi','西晋末预见中原将乱，果断携亲友数十家自河东闻喜南下渡江，保全士族文脉。','Foresaw the impending collapse of Western Jin and led dozens of kin safely south across the Yangtze.',['约307年 · 自闻喜南渡','c. 307 CE; Wenxi']],
       [318,'建康','寓建康成《山海经注》《尔雅注》《江赋》','Master commentaries & verse in Jiankang','在建康佐晋元帝与王导，完成《尔雅注》《山海经注》并作《江赋》《游仙诗》，文名冠江左。','Completed his landmark commentaries and celebrated Rhapsody on the Yangtze in Eastern Jin’s capital Jiankang.',['约318年 · 建康著述赋诗','c. 318 CE; Jiankang']],
       [324,'建康','直言斥王敦谋逆从容就义于南冈','Martyrdom defying Wang Dun','王敦起兵叛乱命其占卜，郭璞正言答“无成”，并坦然受刑于建康南冈，王敦平后追赠弘农太守。','Refused to flatter rebel Wang Dun with a favorable omen, calmly accepting execution in Jiankang in 324 CE.']],
      [324,'文','注《山海经》与斥王敦：游仙诗人背后的铮铮铁骨','Annotating ancient myths & defying a warlord: Guo Pu’s iron spine','世人读郭璞《游仙诗》常以为他只爱神仙方术与山水隐逸，殊不知在权臣王敦的屠刀面前，正是这位貌似飘逸的文士毫不退缩地喊出“祸将不久”，用四十九岁的鲜血守护了东晋士人的最后尊严。','Far from an escapist dreamer of immortals, Guo Pu looked warlord Wang Dun in the eye and spoke fatal truth—matching encyclopedic erudition with steel courage.',wiki('晉書/卷072')],
      ['276年','324年']);
  }

  // XXXVIII. 三国蜀魏吴名臣名将补遗 (12 figures -> 624 figures; 100% verified historical depictions).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,sanguojiang:true,
    title:['三国蜀魏吴名臣名将补遗','Three Kingdoms strategists & generals of Wei, Shu & Wu']});
  Object.assign(places,{
    官渡:['Zhongmu (Guandu), Henan',114.02,34.72],许昌:['Xuchang, Henan',113.85,34.03],
    潼关:['Tongguan, Shaanxi',110.25,34.55],襄阳:['Xiangyang, Hubei',112.14,32.04],
    广汉:['Guanghan (Luocheng), Sichuan',104.28,30.98],成都:['Chengdu, Sichuan',104.07,30.67],
    汉中:['Hanzhong (Mt. Dingjun), Shaanxi',106.67,33.12],潍坊:['Weifang (Beihai), Shandong',119.10,36.71],
    镇江:['Zhenjiang (Shenting), Jiangsu',119.45,32.00],赤壁:['Chibi, Hubei',113.90,29.87],
    濡须口:['Wuwei (Ruxu Estuary), Anhui',117.91,31.42],合肥:['Hefei (Xiaoyao Ford), Anhui',117.28,31.86],
    白狼山:['Kazuo (Mt. Bailang), Liaoning',119.74,41.12],江陵:['Jingzhou (Jiangling), Hubei',112.20,30.35],
    建业:['Nanjing (Jianye), Jiangsu',118.80,32.06]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('曹魏谋主与五子良将 · 荀攸、贾诩、张辽与徐晃','Cao Wei strategists & elite generals (200–227 CE)','荀攸十二奇策定官渡、贾诩离间破马超、张辽合肥逍遥津八百破十万、徐晃长驱解樊城获赞有周亚夫之风。','Xun You’s twelve stratagems, Jia Xu’s foresight, Zhang Liao at Xiaoyao Ford and Xu Huang relieving Fancheng.');
    life('xunyou','荀攸','Xun You','sanguo',157,214,'公达 · 曹魏谋主 · 十二奇策','Cao Cao’s chief battlefield strategist famed for his Twelve Stratagems',['荀公达'],
      ['《三国志·魏书·荀攸传》',wiki('三國志/卷10')],wiki('三國志/卷01'),print('荀攸_(cropped).jpg',240,105,205,562,800),
      '荀攸，字公达，颍川颍阴（今河南许昌）人，荀彧之侄（年长于荀彧），曹操帐下最重要的随军“谋主”。早年曾密谋刺杀董卓未果下狱，出狱后归曹操任军师。征张绣、水淹下邳擒吕布、官渡之战声东击西斩颜良、饵敌斩文丑、力主迎降许攸夜袭乌巢、计降张郃，几乎每场改变北方战局的大战皆出其奇谋。曹操盛赞其“外愚内智，外怯内勇，外弱内强，不伐善，无施劳”，推为“吾之谋主”。建安十九年（214年）随曹操征孙权途中病逝，魏文帝曹丕追叹其“十二奇策”唯钟繇知之。',
      'Cao Cao’s chief military strategist (157–214 CE) and nephew of Xun Yu who orchestrated victories over Lü Bu and Yuan Shao at Guandu through twelve celebrated stratagems while remaining legendarily modest.',
      '荀攸明明是荀彧的侄子，为什么比叔叔还大六岁？','因为汉末颍川荀氏家族庞大、辈分交叉，荀攸（157年生）确实比叔父荀彧（163年生）年长六岁！叔侄二人一内一外：荀彧坐镇许昌管战略后勤，荀攸随曹操行军定临阵奇谋，堪称三国最强搭档。','In the sprawling Xun clan of Yingchuan, nephew Xun You was six years older than his uncle Xun Yu—together forming Cao Cao’s unmatched pairing of grand strategy and tactical brilliance.',
      [[198,'许昌','献策水淹下邳助曹操生擒吕布','Capturing Lü Bu & serving at Xuchang','劝阻曹操退兵，与郭嘉合力决沂泗二水灌下邳城，生擒吕布平定徐州（标许昌）。','Advised flooding Xiapi to capture Lü Bu and stabilize Cao Cao’s eastern flank.',['198年 · 献策平吕布（标许昌）','198 CE; Xuchang']],
       [200,'官渡','官渡声东击西斩颜良力主袭乌巢','Mastermind of the Battle of Guandu','官渡之战连出奇谋破颜良、文丑，并在许攸来降时力主曹操亲率轻骑夜袭乌巢大胜袁绍。','Devised the decisive ambushes and championed the midnight raid on Wuchao that won Guandu.'],
       [214,'许昌','升魏国尚书令随军南征病逝','Wei Secretariat Director & passing','建安十八年任魏国首任尚书令，次年随征孙权道卒，曹操每念辄流涕（标许昌）。','Appointed Wei’s first Secretariat Director before dying on campaign in 214 CE.']],
      [200,'史','“外愚内智”的曹魏谋主：十二奇策定官渡','Outwardly modest, inwardly razor-sharp: Xun You at Guandu','在谋士云集的曹魏阵营里，郭嘉以决断闻名，荀彧以王佐著称，而真正陪伴曹操走过下邳、官渡、冀州、赤壁几乎每一场恶战、却深藏功与名的，正是被曹操亲封为“谋主”的荀攸。','Quietly standing beside Cao Cao through almost every major campaign from Xiapi to Guandu, Xun You won the highest title Cao Cao ever gave an advisor: “my master of strategy.”',wiki('三國志/卷10')],
      ['157年','214年']);
    life('jiaxu','贾诩','Jia Xu','sanguo',147,223,'文和 · 算无遗策 · 曹魏太尉','Master strategist of Late Han & Cao Wei famed for unerring foresight',['贾文和','太尉'],
      ['《三国志·魏书·贾诩传》',wiki('三國志/卷10')],wiki('後漢書/卷72'),print('Jia_Xu2.jpg',215,100,195,520,800),
      '贾诩，字文和，凉州姑臧（今甘肃武威）人，三国时期洞察人心最深邃的战略家，官至曹魏太尉、封魏寿乡侯。他深谙乱世自保与决胜之道：官渡之战前力排众议劝张绣舍袁绍而归曹操，一语道破“夫挟天子以令天下者一也，绍强盛我以少众从之必不以我为重二也”；建安十六年（211年）渭南潼关之战中献“离间计”，以涂改书信瞬间瓦解马超、韩遂十万关中联军；又在曹操犹豫立储时以“思袁本初、刘景升父子也”一句定曹丕太子之位。晚年闭门自守、不结私交，享年七十七岁善终，陈寿将其与荀彧、荀攸合传。',
      'Famed strategist from Liangzhou (147–223 CE) who guided Zhang Xiu to join Cao Cao, shattered Ma Chao’s coalition at Tongguan via a forged-letter ruse, settled Cao Pi’s succession with one sentence, and retired unscathed as Grand Commandant.',
      '曹操问该立曹丕还是曹植为太子，贾诩为什么只说了一句话就一锤定音？','曹操屏退左右问立储，贾诩默然不答，曹操追问在想什么，贾诩淡淡说：“思袁本初（袁绍）、刘景升（刘表）父子也！”曹操大笑——袁绍、刘表皆因废长立幼而家破国亡，一句话胜过千言万语！','Asked privately whom to name heir, Jia Xu simply said he was thinking of Yuan Shao and Liu Biao—both ruined by passing over their eldest sons. Cao Cao laughed and immediately confirmed Cao Pi.',
      [[199,'许昌','力劝张绣归降曹操官渡坚主迎战','Joining Cao Cao before Guandu','洞察袁绍不能容人、曹操志在天下，力劝张绣归曹，曹操握其手曰“使我信重于天下者，子也”。','Guided Zhang Xiu to surrender to Cao Cao on the eve of Guandu, earning Cao Cao’s lasting trust.'],
       [211,'潼关','渭南潼关献离间计破马超韩遂','Dividing Ma Chao & Han Sui at Tongguan','建安十六年关中大战僵持之际，献离间计令马超与韩遂互相猜忌，一战平定关中。','Engineered the forged-letter stratagem at Tongguan that split Ma Chao and Han Sui and won the northwest.'],
       [220,'洛阳','定策立曹丕为嗣官至曹魏太尉','Grand Commandant of Cao Wei','曹丕即位拜太尉、封魏寿乡侯，虽曾谏阻伐吴未纳而仍全终始，223年卒年七十七（标洛阳）。','Elevated to Grand Commandant under Cao Pi and died peacefully at seventy-seven in 223 CE.']],
      [211,'史','一纸涂改书信定关中：算无遗策的乱世明哲','One altered letter wins the northwest: Jia Xu’s unerring foresight','史家常争论贾诩的“奇谋”近于冷峻功利，但没人能否认他对人性与时势的恐怖精准——从劝降张绣、潼关离间到一语定储，他把乱世博弈的每一步都算到了尽头。','Whether dividing rival warlords at Tongguan or settling an imperial succession in ten words, Jia Xu read human nature with chilling precision.',wiki('三國志/卷10')],
      ['147年','223年']);
    life('zhangliao','张辽','Zhang Liao','sanguo',169,222,'文远 · 五子良将之首 · 逍遥津威震江东','Foremost of Cao Wei’s Five Elite Generals, hero of Mt. Bailang & Xiaoyao Ford',['张文远','晋阳侯'],
      ['《三国志·魏书·张辽传》',wiki('三國志/卷17')],wiki('三國志/卷47'),print('Zhang_Liao_Portrait.jpg',75,115,235,574,800),
      '张辽，字文远，雁门马邑（今山西朔州）人，三国曹魏最负盛名的军事家，“五子良将”之首。早年从吕布，下邳城破归降曹操，迅速以智勇双全脱颖而出：207年白狼山之战力劝曹操果断登高突击，亲率先锋阵斩乌桓单于蹋顿；215年孙权亲率十万大军猛攻合肥，守军仅七千余人，张辽遵曹操密信连夜招募八百死士，次日平明披甲持戟冲入吴军大营连斩二将、直逼孙权麾下，撤兵时更于逍遥津追击险些生擒孙权！此战后“张辽止啼”威震江东。222年抱病赴江都抵御吕范，孙权闻其病仍戒诸将“张辽虽病，不可当也”，同年病逝。',
      'Foremost of Cao Wei’s Five Elite Generals (169–222 CE) who slew Wuhuan chieftain Tadun at Mt. Bailang and led 800 volunteers at Hefei in 215 to rout Sun Quan’s 100,000-man army at Xiaoyao Ford.',
      '“八百破十万”的合肥逍遥津之战，是《三国演义》夸张还是正史真事？','千真万确载于陈寿《三国志·张辽传》！当时合肥守军仅七千人，张辽果断趁吴军初至立足未稳，率八百死士平明突击“折其盛势，以安众心”，大挫十万吴军锐气，又于吴军撤退过逍遥津桥时绝杀反击，堪称中国古代以弱胜强教科书！','Fully documented in the official Records of the Three Kingdoms: facing 100,000 Wu troops with only 7,000 men, Zhang Liao launched a dawn strike with 800 volunteers to shatter Wu morale and nearly captured Sun Quan at Xiaoyao Ford.',
      [[207,'白狼山','白狼山奇袭大破乌桓阵斩蹋顿','Victory & slaying Tadun at Mt. Bailang','随曹操北征乌桓，遇敌主力主张抢占先机，身先士卒冲破胡骑、斩单于蹋顿。','Urged an immediate uphill charge at Mt. Bailang, smashing the Wuhuan and slaying chieftain Tadun.'],
       [215,'合肥','逍遥津八百死士破孙权十万大军','800 against 100,000 at Xiaoyao Ford','募八百壮士平明破吴营，复于逍遥津断桥追击险擒孙权，自此“张辽止啼”威震江东。','Led 800 volunteers into Sun Quan’s camp at dawn and ambushed his retreat at Xiaoyao Ford.'],
       [222,'合肥','抱病江都慑服孙权同年病逝','Final campaign & passing','黄初三年抱病仍率军抵御吴将吕范，孙权叹“张辽虽病不可当也”，同年卒于江都（标江淮合肥）。','Even gravely ill in 222 CE, his mere presence deterred Sun Quan before he passed away.',['222年 · 抱病临阵卒于江都（标合肥）','222 CE; Huainan']]],
      [215,'史','逍遥津的八百死士：威震江东的“张辽止啼”','800 volunteers at Xiaoyao Ford: the name that stopped crying children','面对十倍于己的强敌，死守孤城往往坐以待毙；张辽却在黎明前用八百把长戟狠狠撕开十万大军的阵线，打出了冷兵器时代最酣畅淋漓的战术闪电战。','Rather than waiting behind walls against ten-to-one odds, Zhang Liao tore through an army of 100,000 at dawn with 800 volunteers—a timeless masterpiece of shock tactics.',wiki('三國志/卷17')],
      ['169年','222年']);
    life('xuhuang','徐晃','Xu Huang','sanguo',169,227,'公明 · 五子良将 · 长驱解樊城','Cao Wei Five Elite General praised by Cao Cao as rivaling Zhou Yafu',['徐公明','阳平侯'],
      ['《三国志·魏书·徐晃传》',wiki('三國志/卷17')],wiki('三國志/卷36'),print('Xu_Huang_Portrait.jpg',245,20,200,537,800),
      '徐晃，字公明，河东杨县（今山西洪洞）人，曹魏“五子良将”之一，以治军严明、善用奇兵著称。初从杨奉，后归曹操，官渡之战奇袭焚烧袁绍运粮车数千乘，又在潼关之战冒险抢渡蒲阪津为曹操打开关中通道。建安二十四年（219年）关羽水淹七军、生擒于禁、围困樊城，中原震动；徐晃率多为新兵的援军抵前线后先稳扎稳打，继而扬言攻围头却暗袭四冢，趁势长驱直入连破关羽十重鹿角，一举解樊城之围！曹操亲自出迎，见徐晃营垒军阵纹丝不动，盛赞“徐将军可谓有周亚夫之风矣”。太和元年（227年）卒，谥壮侯。',
      'Disciplined Cao Wei general (d. 227 CE), one of the Five Elite Generals, who burned Yuan Shao’s supply wagons at Guandu, seized the Puban crossing at Tongguan, and broke Guan Yu’s siege of Fancheng in 219 CE.',
      '徐晃跟关羽原本是老乡好友，樊城阵前真的喊话了吗？','《三国志·徐晃传》裴注引《蜀记》明确记载：徐晃与关羽旧日相善，阵前遥相叙旧唯谈平生不及军事，话音刚落徐晃随即下令“得关云长头，赏金千斤”——私交归私交、军令如山，正是名将本色！','Records note they chatted warmly as old friends across the lines—until Xu Huang instantly proclaimed a bounty of a thousand gold for Guan Yu’s head, placing duty cleanly above friendship.',
      [[200,'官渡','官渡焚袁绍数千粮车立大功','Burning Yuan Shao’s supply train at Guandu','与史涣奇袭故市，一把火烧毁袁绍军粮车数千乘，动摇袁军补给根基。','Raided Yuan Shao’s supply convoy during Guandu, torching thousands of grain wagons.'],
       [211,'潼关','抢渡蒲阪津为曹操打开关中通道','Seizing Puban Crossing near Tongguan','率四千步骑率先北渡黄河据守蒲阪津，助曹操主力顺利西渡击破关中联军。','Led 4,000 troops across the Yellow River at Puban to establish Cao Cao’s western bridgehead.'],
       [219,'襄阳','长驱直入破十重鹿角解樊城之围','Relieving Fancheng against Guan Yu','以声东击西计长驱攻入关羽围城十重鹿角，解樊城之围，曹操赞“有周亚夫之风”。','Shattered Guan Yu’s ten-layered siege lines at Fancheng, earning Cao Cao’s highest praise for military discipline.']],
      [219,'史','“有周亚夫之风”：长驱直入解樊城的铁纪名将','The spirit of Zhou Yafu: breaking the siege of Fancheng','在关羽水淹七军、连曹操都动了迁都念头的至暗时刻，徐晃带着一支新募之师步步为营、一战解樊。打完胜仗连庆功时全军都纹丝不动，无怪曹操脱口赞出“周亚夫之风”！','When Guan Yu’s victories had Cao Cao mulling evacuation, Xu Huang turned raw recruits into an iron wedge that broke the siege of Fancheng.',wiki('三國志/卷17')],
      ['约169年','227年']);

    path('蜀汉卧龙凤雏与五虎全员 · 庞统、法正、马超与黄忠','Completing Shu’s strategists & Five Tiger Generals (211–222 CE)','庞统献策取西川、法正奇谋定汉中、马超威震西凉迫成都降、黄忠定军山斩夏侯渊——自此“卧龙凤雏”与“五虎上将”全部集齐青衫舆图！','Pang Tong, Fa Zheng, Ma Chao and Huang Zhong—completing all Five Tiger Generals and both Dragon & Phoenix in the atlas.');
    life('pangtong','庞统','Pang Tong','sanguo',179,214,'士元 · 凤雏 · 蜀汉军师中郎将','Shu Han master strategist hailed alongside Zhuge Liang as “Fledgling Phoenix”',['庞士元','凤雏'],
      ['《三国志·蜀书·庞统传》',wiki('三國志/卷37')],wiki('三國志/卷32'),print('PangTong.jpg',100,10,180,470,800),
      '庞统，字士元，襄阳（今湖北襄阳）人，东汉末年著名谋士，司马徽赞其为南州士之冠冕，与诸葛亮并称“卧龙、凤雏”。赤壁战后初任周瑜功曹，后归刘备，虽初仅授耒阳县令却半日理清百日积案，经鲁肃与诸葛亮力荐受任治中从事、军师中郎将，与诸葛亮同为刘备左右股肱。建安十六年（211年）随刘备入益州，力陈取蜀上中下三策，刘备采其中策进据涪城；建安十九年（214年）进围广汉雒城时，庞统身先士卒督战，不幸中流矢殉国，年仅三十六岁。刘备痛惜不已，每言及辄流涕，追谥靖侯。',
      'Famed Xiangyang strategist (179–214 CE) paired with Zhuge Liang as “Fledgling Phoenix,” who mapped Liu Bei’s conquest of Sichuan before falling to a stray arrow during the 214 CE siege of Luocheng at age thirty-five.',
      '正史里庞统真的死在“落凤坡”吗？','《三国志·庞统传》记载庞统是“进围雒县（今四川广汉），统率众攻城，为流矢所中，卒，时年三十六”，并无“落凤坡”之名——今日德阳罗江白马关的落凤坡系后世结合《三国演义》纪念凤雏的风景名胜，正史与演义正好互参！','The official Records state he died of a stray arrow while directing the siege of Luocheng (modern Guanghan); “Fallen Phoenix Slope” is a later commemorative tradition popularized by the novel.',
      [[209,'襄阳','襄阳名士齐名卧龙凤雏归附刘备','Fledgling Phoenix of Xiangyang','早年受水镜先生司马徽与庞德公盛赞，得鲁肃、诸葛亮力荐出任刘备军师中郎将。','Hailed alongside Zhuge Liang in Xiangyang before joining Liu Bei as top field advisor.'],
       [211,'成都','随刘备入蜀献上中下三策谋益州','Three-tier plan for Yi Province','随刘备西入益州，精准献出袭成都（上策）、取白水关（中策）方略奠定蜀汉基业（标成都）。','Mapped the three-tier strategy for seizing Sichuan to give Liu Bei a permanent base.',['211年 · 随刘备入蜀定策（标成都）','211 CE; Sichuan']],
       [214,'广汉','进围雒城亲冒矢石中流矢殉国','Falling at the siege of Luocheng','建安十九年率军攻打雒城时亲临前线督战，中流矢壮烈殉国，年仅三十六岁。','Struck by a stray arrow while directing the assault on Luocheng in 214 CE at age thirty-five.']],
      [214,'史','三十六岁陨落雒城：若凤雏不死，三国何如？','Fallen at Luocheng at thirty-five: what if the Phoenix had lived?','诸葛亮长于治国安邦与长远规划，庞统长于临阵奇谋与果断决胜。一龙一凤刚要携手撑起蜀汉江山，凤雏却在雒城箭雨中骤然折翼，成了三国史上最令人扼腕的叹息之一。','Where Zhuge Liang excelled in statecraft, Pang Tong mastered daring field coups—his sudden death at Luocheng remained one of the Three Kingdoms’ greatest “what ifs.”',wiki('三國志/卷37')],
      ['179年','214年']);
    life('fazheng','法正','Fa Zheng','sanguo',176,220,'孝直 · 蜀汉第一谋主 · 定军山奇谋','Liu Bei’s foremost tactical advisor & architect of the Hanzhong victory',['法孝直','翼侯'],
      ['《三国志·蜀书·法正传》',wiki('三國志/卷37')],wiki('三國志/卷32'),print('FaZheng.jpg',55,10,180,379,800),
      '法正，字孝直，右扶风郿县（今陕西眉县）人，蜀汉建国时期最受刘备倚重的首席战略谋主，陈寿评价其奇谋可比魏之程昱、郭嘉。早年仕刘璋不得志，遂与张松密谋迎刘备入蜀，内外呼应助刘备平定益州，受任蜀郡太守、扬武将军。建安二十二年（217年）力劝刘备北争汉中，并于建安二十四年（219年）亲自随军献策抢占定军山高地，趁夏侯渊分兵补鹿角之机举旗示警，助黄忠阵斩夏侯渊、大破曹操，成就刘备一生最辉煌的军事胜利！次年（220年）病逝，年仅四十五岁，谥翼侯。夷陵兵败后，诸葛亮痛叹“法孝直若在，则能制主上，令不东行”。',
      'Liu Bei’s brilliant chief strategist (176–220 CE), compared by Chen Shou to Guo Jia, who helped bring Liu Bei into Sichuan and engineered the landmark 219 CE victory at Mt. Dingjun before dying at forty-four.',
      '诸葛亮为什么说只有法正能拦住刘备发动夷陵之战？','法正虽性格睚眦必报，却深通军事且最得刘备信任与听从——刘备拿下汉中全靠法正临阵决胜。220年法正早逝后，朝中再无人在军略上敢并能说动刘备，诸葛亮才在夷陵惨败后发出千古痛叹！','Deeply trusted by Liu Bei for delivering both Sichuan and Hanzhong, Fa Zheng was the one voice who could have swayed Liu Bei against the disastrous 222 CE campaign at Yiling.',
      [[214,'成都','里应外合助刘备平定益州任蜀郡太守','Securing Chengdu & Yi Province','先与张松密迎刘备入蜀，后致书刘璋陈说利害促其投降，平定益州后外统都畿、内为谋主。','Helped guide Liu Bei into Sichuan and persuaded Liu Zhang to surrender Chengdu.'],
       [219,'汉中','定军山献奇谋助黄忠斩夏侯渊','Architect of victory at Mt. Dingjun','亲随刘备北伐汉中，于定军山精准捕捉战机举旗指挥，一战斩夏侯渊夺取汉中重镇。','Directed the tactical ambush at Mt. Dingjun that slew Xiahou Yuan and won Hanzhong.'],
       [220,'成都','拜尚书令护军将军病逝谥翼侯','Secretariat Director & early death','刘备进位汉中王后任尚书令，建安二十五年病逝，年四十五，刘备为之流涕连日。','Named Secretariat Director upon Liu Bei’s ascension as King of Hanzhong before passing in 220 CE.']],
      [219,'史','定军山一旗定汉中与“法孝直若在”的千古长叹','One signal flag wins Hanzhong: Zhuge Liang’s lament for Fa Zheng','公元219年是蜀汉国运最耀眼的顶点：法正的冷峻奇谋配上黄忠的雷霆冲锋，在定军山从曹操手里硬生生夺下汉中。只可惜天不假年，次年法正病逝，蜀汉从此再也无人能替刘备踩住夷陵东征的刹车。','In 219 CE Fa Zheng’s razor-sharp tactics paired with Huang Zhong’s charge to wrest Hanzhong from Cao Cao—making his death a year later an irreparable blow to Shu.',wiki('三國志/卷37')],
      ['176年','220年']);
    life('machao','马超','Ma Chao','sanguo',176,222,'孟起 · 锦马超 · 蜀汉五虎上将','Famed northwestern cavalry general & Shu Han Five Tiger General',['马孟起','斄乡侯'],
      ['《三国志·蜀书·马超传》',wiki('三國志/卷36')],wiki('三國志/卷01'),print('MaChao.jpg',150,40,175,479,800),
      '马超，字孟起，右扶风茂陵（今陕西兴平）人，东汉名将马援后裔、军阀马腾长子，蜀汉“五虎上将”之一。少年勇冠西凉，深得羌胡诸部敬服。建安十六年（211年）联合韩遂等关中诸将率十万大军于潼关、渭南抗击曹操，亲率精骑突袭几乎生擒曹操，曹操叹曰“马儿不死，吾无葬地也”，终靠贾诩离间计方破关中联军。后马超辗转陇右、汉中，建安十九年（214年）率部归附刘备并进兵成都城下，益州牧刘璋震恐不出十日即开城投降！刘备称帝后拜骠骑将军、领凉州牧、封斄乡侯，章武二年（222年）病逝，年四十七。',
      'Famed cavalry commander from northwestern China (176–222 CE) and Shu Han Five Tiger General who nearly captured Cao Cao at Tongguan in 211 CE and triggered Chengdu’s surrender upon joining Liu Bei in 214 CE.',
      '马超归附刘备时，为什么还没开打就把成都吓投降了？','当时益州已激战三年、成都城中仍有精兵三万与一年粮草；但马超威震西凉羌胡的赫赫凶名一到城下，刘璋与益州士民彻底心理崩盘，不到十天便开城出降——堪称三国最著名的“不战而屈人之兵”！','Chengdu still held 30,000 troops and a year’s grain, yet Ma Chao’s fearsome northwestern reputation shattered morale on sight—forcing Liu Zhang’s surrender within ten days.',
      [[211,'潼关','潼关渭南率西凉铁骑几乎生擒曹操','Nearly capturing Cao Cao at Tongguan','联合韩遂起兵关中，渭南之战以精锐步骑猛袭曹营，逼得曹操叹“马儿不死，吾无葬地”。','Led northwestern cavalry at Tongguan and the Wei River, coming within inches of capturing Cao Cao.'],
       [214,'成都','归附刘备兵临成都迫刘璋十日开城','Forcing Chengdu’s surrender','密书归附刘备，率军直抵成都城北，益州震恐，刘璋不战开城出降。','Joined Liu Bei and marched to Chengdu’s gates, terrifying Liu Zhang into immediate capitulation.'],
       [222,'成都','封骠骑将军斄乡侯临终托孤从弟马岱','General of Agile Cavalry & passing','蜀汉建国后拜骠骑将军、领凉州牧，章武二年病逝，临终上疏以从弟马岱托付刘备。','Named General of Agile Cavalry before passing in 222 CE, entrusting his cousin Ma Dai to Liu Bei.']],
      [211,'史','渭南铁骑与城下威名：补齐蜀汉“五虎上将”','Iron cavalry at the Wei River: completing the Five Tiger Generals','从潼关渭南杀得一代枭雄曹操心惊胆战，到成都城下凭赫赫威名十日定益州，马超一生充满西凉铁骑的苍凉与锋芒。随着马超与黄忠入图，关、张、赵、马、黄“五虎上将”终于在青衫舆图全部聚首！','From terrifying Cao Cao along the Wei River to winning Chengdu by reputation alone, Ma Chao’s arrival alongside Huang Zhong completes all Five Tiger Generals in the atlas.',wiki('三國志/卷36')],
      ['176年','222年']);
    life('huangzhong','黄忠','Huang Zhong','sanguo',145,220,'汉升 · 老当益壮 · 定军山斩夏侯渊','Veteran Shu Han Five Tiger General who slew Xiahou Yuan at Mt. Dingjun',['黄汉升','刚侯'],
      ['《三国志·蜀书·黄忠传》',wiki('三國志/卷36')],wiki('三國志/卷32'),print('Huang_Zhong_Portrait.jpg',105,65,190,464,800),
      '黄忠，字汉升，南阳（今河南南阳）人，蜀汉“五虎上将”之一，中国历史上“老当益壮”最家喻户晓的化身。早年任刘表部下中郎将镇守长沙攸县，赤壁战后随长沙太守韩玄归附刘备。随刘备入蜀作战时“常先登陷阵，勇毅冠三军”，平定益州后拜讨虏将军。建安二十四年（219年）汉中决战之际，年逾花甲的黄忠在定军山奉法正信号，居高临下鼓噪雷动、推锋必进，一举阵斩曹魏征西将军夏侯渊，大破曹军主力，直接奠定刘备进位汉中王的决定性胜利！刘备特迁其为后将军，与关羽、张飞、马超同列，次年（220年）病逝，追谥刚侯。',
      'Legendary veteran commander (d. 220 CE) and Shu Han Five Tiger General who led assaults into Sichuan and charged down Mt. Dingjun in 219 CE to slay Wei commander Xiahou Yuan, securing Hanzhong for Liu Bei.',
      '关羽听说黄忠和自己并列后将军，真的说过“大丈夫终不与老兵同列”吗？','《三国志·费诗传》明载：关羽起初确实不服，脱口怒言“大丈夫终不与老兵同列”，直到费诗举汉高祖拜韩信、萧何曹参不争高下之例劝解，关羽才幡然感悟拜受印绶——这恰恰反衬出黄忠凭实打实的定军山首功赢得了最高军阶！','Yes—the Records note Guan Yu initially bristled at sharing rank with “an old soldier,” until envoy Fei Shi reminded him that loyalty outweighs seniority, highlighting just how monumental Huang Zhong’s triumph at Mt. Dingjun was.',
      [[209,'长沙','长沙归附刘备老当益壮勇冠三军','Joining Liu Bei in Changsha','原镇守长沙攸县，赤壁战后归附刘备，虽年事已高仍保持惊人武勇（标长沙）。','Entered Liu Bei’s service in Changsha after Red Cliffs, famed for undimmed vigor in advanced years.',['209年 · 长沙归刘备','209 CE; Changsha']],
       [214,'成都','随刘备入蜀常先登陷阵平定益州','Leading assaults in Sichuan','随军攻取益州葭萌、涪城、绵竹诸城，每战皆身先士卒冲锋陷阵，封讨虏将军（标成都）。','Spearheaded frontline assaults throughout the Sichuan campaign to help secure Chengdu.',['214年 · 入蜀先登（标成都）','214 CE; Chengdu']],
       [219,'汉中','定军山推锋必进阵斩夏侯渊','Slaying Xiahou Yuan at Mt. Dingjun','建安二十四年于定军山乘高鼓噪冲破曹阵，阵斩夏侯渊定鼎汉中，迁后将军，次年卒。','Charged down Mt. Dingjun in 219 CE to slay Xiahou Yuan, winning Hanzhong and promotion to General of the Rear.']],
      [219,'史','定军山的一声雷霆：把“老当益壮”写进正史的名将','Thunder at Mt. Dingjun: turning old age into immortal glory','许多名将功成于少年意气，黄忠却在头发花白之际才迎来人生最炽热的一战。公元219年定军山那场居高临下的雷霆冲锋，证明了只要胸中壮志未冷，任何年纪都可以成为传奇。','While most heroes peak in youth, gray-haired Huang Zhong waited until Mt. Dingjun in 219 CE to deliver his thunderous masterpiece.',wiki('三國志/卷36')],
      ['约145年','220年']);

    path('江东虎臣与赤壁白衣 · 黄盖、太史慈、吕蒙与甘宁','Eastern Wu legends: Chibi, Shenting, Ruxu & Jiangling (193–220 CE)','黄盖赤壁献火攻破曹、太史慈神亭酣战孙策、甘宁百骑劫曹营足敌张辽、吕蒙刮目相待白衣渡江取荆州。','Huang Gai’s fire-ships at Red Cliffs, Taishi Ci’s honor, Gan Ning’s midnight raid and Lü Meng’s white-robed capture of Jiangling.');
    life('huanggai','黄盖','Huang Gai','sanguo',154,215,'公覆 · 东吴三世老臣 · 赤壁火攻首功','Three-generation Eastern Wu veteran & mastermind of the fire-ship attack at Red Cliffs',['黄公覆'],
      ['《三国志·吴书·黄盖传》',wiki('三國志/卷55')],wiki('三國志/卷54'),print('HuangGai.jpg',115,25,180,378,800),
      '黄盖，字公覆，零陵泉陵（今湖南永州）人，历经孙坚、孙策、孙权三世的东吴元老名将，性情刚毅严明、治郡有方，“当官决断，事无留滞”。建安十三年（208年）曹操大军南下压境赤壁，黄盖敏锐看出曹军将战船首尾相连的致命弱点，主动向周瑜献上火攻之计，并亲写诈降书麻痹曹操。决战之日，黄盖准备十艘蒙冲斗舰，内装干荻枯柴、灌满膏油，外蒙赤幔伪装运粮降船，尾系轻捷走舸；趁东南风大起扬帆疾驶曹军水寨，临近二里同时发火，火烈风猛延烧北岸曹营，一举奠定赤壁大捷！战中黄盖中流矢落水，险些遇难幸被救起。后任武陵太守平定蛮夷，卒于官。',
      'Veteran Eastern Wu general (d. c. 215 CE) who served three generations of the Sun clan and conceived and led the decisive fire-ship attack that shattered Cao Cao’s chained fleet at Red Cliffs in 208 CE.',
      '历史上的赤壁之战，真的有“周瑜打黄盖——苦肉计”吗？','《三国志·黄盖传》记载了黄盖献火攻计、写诈降书、亲率十艘火船冲阵的完整英勇史实，但正史里并没有周瑜杖打黄盖的“苦肉计”——那是宋元说书人与《三国演义》为增强戏剧张力添上的经典演绎！','The official Records confirm Huang Gai’s fire-ship stratagem and fake surrender letter, but the famous “flogging ruse” was a later theatrical invention popularized by Romance of the Three Kingdoms.',
      [[195,'建业','追随孙坚孙策平定江东治理难县','Serving three Sun lords in Jiangdong','早年从孙坚起兵，孙策、孙权时屡任难治山越县令，严明果断令盗贼绝迹（标建业）。','Served Sun Jian and Sun Ce across Jiangdong, restoring order to unruly counties.',['约195年 · 辅佐孙氏定江东（标建业）','c. 195 CE; Jiangdong']],
       [208,'赤壁','献火攻计亲率十艘火船大破曹军','Fire-ship assault at Red Cliffs','建安十三年赤壁决战，亲率满载膏油枯柴的十艘战船诈降纵火，烈焰烧尽曹军连船。','Led ten oil-soaked fire-ships under a southeast wind straight into Cao Cao’s chained fleet at Red Cliffs.'],
       [212,'长沙','任武陵太守平定巴醴蛮夷卒于官','Governor of Wuling & passing','赤壁功成后加偏将军、领武陵太守，五百守兵大破蛮夷叛军，晚年卒于任上（标湘地长沙）。','Pacified Wuling commandery with just 500 garrison troops before dying in office.',['约212年 · 治武陵平蛮（标湖南）','c. 212 CE; Hunan']]],
      [208,'史','十艘火船照亮长江：正史里的赤壁首功老将','Ten fire-ships lighting the Yangtze: the true hero of Red Cliffs','不需要演义里的苦肉计衬托，五十多岁的黄盖亲身站在装满膏油与枯柴的火船船头、迎着漫天箭雨冲向曹操数十万大军的铁索战舰，本身就是三国战争史上最滚烫的胆魄。','Even without the novel’s flogging scene, gray-haired Huang Gai standing atop an oil-soaked fire-ship charging into Cao Cao’s fleet remains pure, unforgettable courage.',wiki('三國志/卷55')],
      ['约154年','约215年']);
    life('taishici','太史慈','Taishi Ci','sanguo',166,206,'子义 · 东莱信义名将 · 神亭岭战孙策','Eastern Wu archer-general famed for filial loyalty & dueling Sun Ce at Shenting',['太史子义'],
      ['《三国志·吴书·太史慈传》',wiki('三國志/卷49')],wiki('三國志/卷46'),print('Taishi_Ci_Qing_illustration.jpg',215,85,195,591,800),
      '太史慈，字子义，东莱黄县（今山东龙口）人，东汉末年至东吴著名武将，以猿臂善射、重信守义名垂青史。早年受北海相孔融厚待其老母，黄巾围北海之际，太史慈单骑突围射杀敌骑，日夜兼程赴平原向刘备请来三千援兵解北海之围。后南下投刘繇，在曲阿神亭岭单枪匹马与孙策酣战，互夺兜鍪手戟不分胜负；归降孙策后自请往抚刘繇散卒，众人皆疑其一去不返，唯有孙策深信不疑，太史慈果然如期率众归来！建安十一年（206年）早逝，年仅四十一岁，临终长叹“丈夫生世，当带七尺之剑，以升天子之阶，今所志未从，奈何而死乎”。',
      'Renowned archer and Eastern Wu general (166–206 CE) who broke through a siege at Beihai to repay Kong Rong, dueled Sun Ce to a draw at Shenting Ridge, and honored Sun Ce’s trust by returning with surrendered troops.',
      '太史慈“一诺千金”归降孙策后，为什么所有人都不信他会回来？','太史慈刚从敌营被俘不久就主动请缨去招抚旧主刘繇残部，诸将都觉得这是放虎归山；但孙策看穿太史慈“青州名士、以信义为先”的本色，亲自送别相约六十日，结果太史慈真的如期率兵而归，成为乱世君臣互信佳话！','Everyone warned Sun Ce not to let a newly captured enemy ride off to rally his old comrades—yet Sun Ce trusted Taishi Ci’s legendary honor, and he returned right on the sixtieth day as promised.',
      [[193,'潍坊','北海单骑突围请刘备援兵救孔融','Breaking the siege of Beihai for Kong Rong','为报孔融赡养其母之恩，于黄巾重围中单骑杀出北海，请得刘备援军解围（标潍坊）。','Rode alone through Yellow Turban lines at Beihai to fetch Liu Bei’s relief force for Kong Rong.'],
       [195,'镇江','曲阿神亭岭单挑孙策棋逢对手','Dueling Sun Ce at Shenting Ridge','随刘繇侦察遇孙策，二人于神亭岭纵马单挑互夺兜鍪手戟，英雄相惜终归东吴。','Matched Sun Ce blow for blow in a legendary duel at Shenting Ridge before entering Wu service.'],
       [206,'建业','镇抚南疆如期履约早逝年四十一','Loyalty & untimely death at 41','历任建昌都尉拒刘磐、曹操亲书赠当归欲招之而不动，建安十一年病逝于江东（标建业）。','Rejected Cao Cao’s overtures and held Wu’s southern frontier before dying at forty-one in 206 CE.',['206年 · 卒于江东（标建业）','206 CE; Jiangdong']]],
      [195,'史','神亭岭的英雄相惜与“当带七尺之剑”的壮志','Hero meets hero at Shenting Ridge: Taishi Ci’s honor','在尔虞我诈、朝秦暮楚的三国乱世里，太史慈像一道清冽的剑光：救孔融是报恩，战孙策是豪气，如期归营是信义。纵使四十一岁英年早逝，那句“带七尺之剑，以升天子之阶”仍激荡千年。','In an age of shifting loyalties, Taishi Ci shone with rare clarity—repaying kindness at Beihai, honoring his word to Sun Ce, and leaving a timeless rallying cry of heroic ambition.',wiki('三國志/卷49')],
      ['166年','206年']);
    life('lvmeng','吕蒙','Lü Meng','sanguo',178,219,'子明 · 刮目相待 · 白衣渡江取荆州','Eastern Wu Grand Commander famed for self-education & the White-Robe capture of Jiangling',['吕子明','吴下阿蒙'],
      ['《三国志·吴书·吕蒙传》',wiki('三國志/卷54')],wiki('資治通鑑/卷068'),print('Lu_Meng.jpg',140,45,190,591,800),
      '吕蒙，字子明，汝南富陂（今安徽阜南）人，继周瑜、鲁肃之后东吴第三任大都督。少年贫苦从军，虽勇猛过人却未曾读书；孙权劝其涉猎史书后，吕蒙发愤苦读《孙子》《左传》《史记》《汉书》，学识竟令儒将鲁肃惊叹“非复吴下阿蒙”，吕蒙笑答“士别三日，即更刮目相待”！建安二十四年（219年）关羽北伐襄樊之际，吕蒙巧妙装病回建业令年轻的陆逊接任以麻痹关羽，随即率精兵穿白衣摇橹伪装商船潜渡长江，一夜袭取荆州公安、江陵！入城后秋毫无犯、优抚关羽将士家眷，令关羽大军不战瓦解。未及受封即病逝，年仅四十二岁。',
      'Eastern Wu’s third Grand Commander (178–219 CE) who transformed from an unlettered fighter into a scholar-general (“look with new eyes after three days apart”) and seized Jing Province via his 219 CE White-Robe Crossing.',
      '“吴下阿蒙”和“士别三日，即更刮目相待”最初是吕蒙和谁的对话？','正是吕蒙与鲁肃！鲁肃原本把吕蒙当成一介武夫，过寻阳拜访时与吕蒙纵论荆州战略，吕蒙随口提出五条奇策，惊得鲁肃拍着他的背大叹“非复吴下阿蒙”，吕蒙便回敬了这句激励千年的学习名言！','It was a conversation with Lu Su—astonished when the formerly unlettered Lü Meng rattled off five masterstrokes for Jing Province, Lu Su exclaimed he was no longer “the old A-Meng of Wu.”',
      [[210,'建业','听孙权劝学发愤苦读令鲁肃刮目','Scholarly transformation praised by Lu Su','虚心接受孙权劝学，博览经史兵书，鲁肃过寻阳论政惊叹“非复吴下阿蒙”（标建业）。','Studied classics and military history relentlessly at Sun Quan’s urging, astounding Lu Su.',['约210年 · 发愤劝学（标建业）','c. 210 CE; Jiangdong']],
       [214,'濡须口','力筑濡须坞助孙权屡拒曹操大军','Building Ruxu Fortress against Cao Cao','力排众议抢筑濡须坞水寨，助孙权屡次稳守江防、抵挡曹操数十万大军南下。','Built the fortified naval base at Ruxu Estuary that repeatedly blunted Cao Cao’s southern invasions.'],
       [219,'江陵','伪病麻痹关羽白衣渡江袭取荆州','White-Robe Crossing & taking Jiangling','与陆逊配合麻痹关羽，率精兵白衣摇橹夜袭江陵、严纪安民全取荆州，同年冬病逝。','Disguised troops as white-robed merchants to capture Jiangling bloodlessly before dying of illness at forty-two.']],
      [219,'史','从“吴下阿蒙”到白衣渡江：一场逆袭改写三国版图','From unlettered fighter to White-Robe Crossing: rewriting the map','吕蒙用一生证明了“读书改变格局”的极致力量：不仅从冲锋陷阵的勇将蜕变为统揽全局的大都督，更用一场几乎不流血的心理战与白衣奇袭，替东吴拿下了决定后半段国运的荆州。','Lü Meng proved how self-education can transform a warrior into a grand strategist—winning strategic Jing Province with minimal bloodshed through deception and iron discipline.',wiki('三國志/卷54')],
      ['178年','219年']);
    life('ganning','甘宁','Gan Ning','sanguo',175,220,'兴霸 · 锦帆贼 · 百骑劫曹营','Dashing Eastern Wu raider hailed by Sun Quan as equal to Zhang Liao',['甘兴霸','锦帆游侠'],
      ['《三国志·吴书·甘宁传》',wiki('三國志/卷55')],wiki('三國志/卷54'),print('GanNing.jpg',130,35,180,416,800),
      '甘宁，字兴霸，巴郡临江（今重庆忠县）人，东吴最具传奇色彩的猛将。少年任侠好游，常率轻侠腰悬铜铃、以锦绣为船帆横行长江，人称“锦帆贼”；二十余岁幡然折节读书，经周瑜、吕蒙力荐归附孙权，一见即献“先取黄祖、再图巴蜀”的宏阔战略！建安十三年破黄祖、赤壁追击曹操、南郡先登夷陵力守孤城；建安十八年（213年）曹操号称四十万大军压境濡须口，甘宁受孙权赐酒米，精选百余死士半夜衔枚潜入曹营斩首数十级，不损一兵一卒鼓吹而还！孙权抚掌盛赞“孟德有张辽，孤有甘兴霸，足相敌也”。约建安二十五年（220年）卒。',
      'Charismatic Sichuan-born Eastern Wu commander (d. c. 220 CE), once the flamboyant “Brocade-Sail Raider,” who led a hundred-man midnight raid into Cao Cao’s Ruxu camp without a single casualty.',
      '“百骑劫曹营”之后，孙权为什么拿甘宁跟张辽作对比？','当时曹操阵营最令江东头疼的王牌突击将领就是张辽，而甘宁用一百名死士在四十万曹军大营里来去自如、零伤亡满载而归，证明东吴同样拥有敢死突袭的顶尖战神！','Because Zhang Liao was Cao Cao’s feared shock commander—and Gan Ning’s casualty-free hundred-man raid into a 400,000-strong Wei camp proved Eastern Wu had an equally daring strike general.',
      [[208,'赤壁','归附孙权破黄祖随周瑜赤壁破曹','Joining Sun Quan & fighting at Red Cliffs','得周瑜、吕蒙举荐归东吴，先破夏口黄祖、继随周瑜大破曹操于赤壁并急袭夷陵。','Joined Sun Quan via Zhou Yu and Lü Meng, helping win Xiakou, Red Cliffs and Yiling.'],
       [213,'濡须口','百骑夜劫曹营不损一人孙权盛赞','Hundred-man midnight raid at Ruxu','率百余死士夜袭濡须口曹军大营斩首数十且全员生还，孙权赞“足敌张辽”。','Led 100 raiders into Cao Cao’s Ruxu camp at midnight and returned without losing a single man.'],
       [215,'合肥','合肥之战断后护孙权转危为安','Holding the rear at Hefei','逍遥津危急之际力战断后，令军士引弓发矢保孙权脱险，官至折冲将军，约220年卒。','Fought a valiant rearguard action during the Hefei crisis to shield Sun Quan’s retreat.',['215年 · 合肥断后护主','215 CE; Hefei']]],
      [213,'史','锦帆游侠与百骑劫曹营：江东最炽烈的锋芒','Brocade-Sail Raider & the hundred-man raid: Wu’s sharpest blade','从长江上系铃挂锦的少年游侠，到折节读书、献策取荆蜀、百骑夜闯曹营的折冲将军，甘宁把江湖豪气与名将韬略熔成一炉，活成了东吴阵营最耀眼的一团烈火。','From flamboyant river rover to disciplined strike commander, Gan Ning fused frontier daring with strategic vision to become Eastern Wu’s brightest blade.',wiki('三國志/卷55')],
      ['约175年','约220年']);
  }

  // XXXIX. 唐宋明清文人补遗 · 初唐四杰、三言二拍与清代文坛 (12 figures -> 636 figures; 100% verified historical portraits).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,wenren:true,
    title:['唐宋明清文人补遗 · 初唐四杰、三言二拍与清代文坛','Tang–Ming–Qing literati: Early Tang Four, late-Ming essays & Qing poetics']});
  Object.assign(places,{
    长安:['Xi’an (Chang’an), Shaanxi',108.94,34.26],洛阳:['Luoyang, Henan',112.45,34.62],
    衢州:['Quzhou (Yingchuan), Zhejiang',118.87,28.97],北京:['Beijing',116.40,39.90],
    成都:['Chengdu (Xindu), Sichuan',104.07,30.67],保山:['Baoshan (Yongchang), Yunnan',99.16,25.11],
    太仓:['Taicang, Jiangsu',121.13,31.46],湖州:['Huzhou (Wuxing), Zhejiang',120.09,30.89],
    徐州:['Xuzhou, Jiangsu',117.18,34.26],杭州:['Hangzhou (West Lake), Zhejiang',120.15,30.25],
    绍兴:['Shaoxing, Zhejiang',120.58,30.00],南京:['Nanjing, Jiangsu',118.80,32.06],
    扬州:['Yangzhou, Jiangsu',119.41,32.39],嘉兴:['Jiaxing, Zhejiang',120.75,30.75],
    淄博:['Zibo (Xincheng), Shandong',118.05,36.81],桐城:['Tongcheng, Anhui',116.95,31.05],
    泰安:['Tai’an (Mt. Tai), Shandong',117.10,36.26],济南:['Jinan (Daming Lake), Shandong',117.02,36.67],
    乌鲁木齐:['Ürümqi (Dihua), Xinjiang',87.62,43.82]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('初唐四杰全员与大明才子 · 杨炯、鱼玄机、杨慎与王世贞','Early Tang Four, Yu Xuanji & Ming literary leaders (675–1590)','杨炯补齐初唐四杰全部四人、鱼玄机晚唐孤咏、杨慎大礼议谪戍云南赋《滚滚长江东逝水》、王世贞太仓主盟明代文坛二十年。','Yang Jiong completing the Early Tang Four, Yu Xuanji, Yang Shen’s immortal lyric and Wang Shizhen’s literary leadership.');
    life('yangjiong','杨炯','Yang Jiong','tang',650,693,'杨盈川 · 初唐四杰 · 《从军行》','Early Tang poet completing the Four Paragons & pioneer of Tang frontier verse',['杨盈川'],
      ['《旧唐书·文苑传》',wiki('舊唐書/卷190上')],wiki('從軍行_(楊炯)'),print('Yang_Chiung.jpg',175,15,185,754,800),
      '杨炯，弘农华阴（今陕西华阴）人，初唐著名诗人、文学家，与王勃、卢照邻、骆宾王并称“初唐四杰”。十一岁举神童科授校书郎，以才名冠长安，自云“愧在卢前，耻居王后”。其五言律诗雄浑激昂，名作《从军行》“烽火照西京，心中自不平……宁为百夫长，胜作一书生”一扫六朝绮靡柔弱之风，直接开启盛唐边塞诗派先声。晚年出任盈川令（今浙江衢州），为政严谨、卒于官，世称“杨盈川”。自此“初唐四杰”全员齐聚青衫舆图！',
      'Early Tang prodigy and poet (650–693 CE) who completes the Four Paragons of Early Tang in the atlas, famed for his spirited Marching Song that broke with Six Dynasties delicacy to herald High Tang frontier verse.',
      '杨炯说“愧在卢前，耻居王后”，他对“初唐四杰”的排名怎么看？','世人习惯排“王杨卢骆”，杨炯却谦虚又傲气地说：让我排在卢照邻前面我感到惭愧，但让我排在王勃后面我又不服气！足见初唐四杰之间既惺惺相惜又意气风发的少年才气。','Ranked second in “Wang, Yang, Lu, Luo,” he quipped he felt ashamed to precede Lu Zhaolin yet too proud to trail Wang Bo—capturing the spirited camaraderie of Early Tang’s young geniuses.',
      [[661,'长安','十一岁举神童授校书郎名动长安','Child prodigy in Chang’an','显庆六年以十一岁神童登科待制弘文馆，与王勃、卢照邻、骆宾王齐名“初唐四杰”。','Passed the child-prodigy exam at eleven in Chang’an, joining the Four Paragons of Early Tang.'],
       [681,'洛阳','作《从军行》开启盛唐边塞豪情','Marching Song & frontier spirit','任崇文馆学士，写下“宁为百夫长，胜作一书生”，将边塞建功气象带入五言律诗（标洛阳）。','Composed his celebrated Marching Song, infusing regulated verse with frontier heroism.',['约681年 · 作《从军行》（标洛阳）','c. 681 CE; Luoyang']],
       [692,'衢州','出任盈川令为政严谨卒于任上','Magistrate of Yingchuan','天授年间出任浙江盈川令，严明勤政，次年卒于官，世称“杨盈川”（标衢州）。','Served rigorously as magistrate of Yingchuan in Zhejiang until his death in 693 CE.']],
      [681,'文','“宁为百夫长，胜作一书生”：补齐初唐四杰最后一块拼图','Better a commander of a hundred than a mere bookman: completing the Early Tang Four','随着杨炯入图，王勃、杨炯、卢照邻、骆宾王四位初唐奇才已在青衫舆图全员聚首。正是他们用清刚健朗的五律与歌行，替后来的盛唐星河推开了第一扇大门。','With Yang Jiong joining Wang Bo, Lu Zhaolin and Luo Binwang, all Four Paragons of Early Tang now unite in the atlas—having flung open the gates to the High Tang golden age.',wiki('舊唐書/卷190上')],
      ['650年','693年']);
    life('yuxuanji','鱼玄机','Yu Xuanji','tang',844,868,'幼微 · 蕙兰 · 晚唐女诗人 · 咸宜观','Famed late-Tang woman poet of Chang’an’s Xianyi Daoist Abbey',['鱼幼微','鱼蕙兰'],
      ['《唐才子传·鱼玄机》',wiki('唐才子傳/卷08')],wiki('贈鄰女'),print('魚玄機.jpg',145,45,215,598,800),
      '鱼玄机，字幼微，一字蕙兰，长安人，晚唐最富传奇色彩的杰出女诗人，与薛涛、李冶、刘采春并称“唐代四大女诗人”。早年受晚唐名士温庭筠赏识指点诗艺，曾嫁补阙李亿为妾，遭正妻排挤流落长安咸宜观出家为女道士。她才华横溢、不甘沦落，曾在崇真观题诗叹“自恨罗衣掩诗句，举头空羡榜中名”，其《赠邻女》“易求无价宝，难得有心郎”成为千古名句。咸通九年（868年）因笞杀侍女绿翘案获罪遇害，年仅二十余岁，留《鱼玄机诗》一卷传世。',
      'Brilliant, fiercely independent late-Tang poetess of Chang’an (c. 844–868 CE), mentored by Wen Tingyun, whose Daoist-abbey verses lamented women’s exclusion from imperial exams and coined “A priceless jewel is easy to find; a true heart is hard.”',
      '鱼玄机“自恨罗衣掩诗句，举头空羡榜中名”表达了什么？','这是她游长安崇真观看见新科进士题名墙时写下的千古呐喊：若不是身为女儿身被罗衣束缚、不得参加科举，凭我的诗才又岂会输给金榜题名的男子！','Standing before the wall of newly minted jinshi scholars in Chang’an, she voiced a blazing protest against a world that barred women of equal brilliance from the civil exams.',
      [[859,'长安','受温庭筠指点诗艺初露锋芒','Mentored by Wen Tingyun','少年聪慧好学，在长安得晚唐大诗人温庭筠赏识切磋，诗才渐显。','Studied poetry in Chang’an with the encouragement of late-Tang master Wen Tingyun.',['约859年 · 长安问诗','c. 859 CE; Chang’an']],
       [865,'长安','入咸宜观为女冠作《赠邻女》','Xianyi Abbey & timeless lyrics','遭李亿遗弃后入长安咸宜观为女道士，写下“易求无价宝，难得有心郎”等名篇。','Entered Xianyi Daoist Abbey and wrote her most piercing lyrics of longing and independence.',['约865年 · 咸宜观赋诗','c. 865 CE; Chang’an']],
       [868,'长安','因绿翘案获罪遇害年仅二十余岁','Tragic end in Chang’an','咸通九年因侍女绿翘案下狱遇害，留存诗作五十首，成为晚唐女性诗声绝响。','Executed in 868 CE in her mid-twenties, leaving fifty vivid poems that endure to this day.']],
      [865,'文','“易求无价宝，难得有心郎”：晚唐女冠的孤傲诗声','Easy to find a priceless jewel, hard to find a true heart: Yu Xuanji','在礼教森严的晚唐长安，鱼玄机把才华、爱恨与不甘全都坦率地写进了诗行。她望着进士题名壁发出的那声叹息，跨越一千一百多年依然直击人心。','In late-Tang Chang’an, Yu Xuanji poured ambition, grief and defiance straight onto silk—her longing before the exam laureates’ wall still resonates eleven centuries later.',wiki('唐才子傳/卷08')],
      ['约844年','约868年']);
    life('yangshen','杨慎','Yang Shen','ming',1488,1559,'用修 · 升庵 · 明代三才子之首 · 《临江仙》','Ming top exam laureate exiled 35 years to Yunnan & author of the Romance of the Three Kingdoms opening lyric',['杨升庵','杨用修'],
      ['《明史·杨慎传》',wiki('明史/卷192')],wiki('臨江仙_(楊慎)'),print('楊慎.jpg',160,155,225,585,800),
      '杨慎，字用修，号升庵，四川新都（今成都新都）人，明代第一学者型文学家，与解缙、徐渭并称“明代三才子”，正德六年（1511年）殿试状元。嘉靖三年（1524年）“大礼议”之争中，杨慎率二百余名朝臣撼左顺门痛哭直谏，两度惨遭廷杖几乎毙命，被永久谪戍云南永昌卫（今云南保山）。他在滇南流放长达三十五年，读书著述四百余种，遍及经史、音韵、金石、地理与诗词曲赋。他所作《廿一史弹词》第三段开篇词《临江仙》“滚滚长江东逝水，浪花淘尽英雄……古今多少事，都付笑谈中”，后被毛宗岗评本置于《三国演义》卷首，成为家喻户晓的千古绝唱！',
      'Top 1511 exam laureate and foremost of the Three Ming Talents (1488–1559), brutally flogged and exiled to Yunnan for thirty-five years during the Great Rites Controversy, where he wrote over 400 works including “The Yangtze rolls ever eastward.”',
      '“滚滚长江东逝水”不是罗贯中写的，而是杨慎写的吗？','千真万确！罗贯中写《三国演义》时并没有这首词；它是明代状元杨慎流放云南时为《廿一史弹词》写的一首《临江仙》，一百多年后清初毛纶、毛宗岗父子评改《三国演义》时慧眼识珠把它放在全书第一回开头，从此传唱天下！','Yes—it was not written by Luo Guanzhong, but by exiled Ming laureate Yang Shen in Yunnan; a century later, Qing editors Mao Lun and Mao Zonggang placed it at the opening of Romance of the Three Kingdoms.',
      [[1511,'北京','二十四岁殿试状元入翰林院','Top imperial exam laureate in Beijing','正德六年殿试第一授翰林院修撰，才学冠绝京师，为首辅杨廷和之子。','Ranked first in the 1511 palace examination at twenty-three and entered the Hanlin Academy.'],
       [1524,'北京','大礼议撼门哭谏受廷杖谪戍云南','Great Rites protest & exile','嘉靖三年因“大礼议”率百官跪哭左顺门，两受廷杖死而复苏，长戍云南永昌卫。','Survived two brutal court floggings during the Great Rites Controversy before permanent exile to Yunnan.'],
       [1559,'保山','谪戍滇南三十五年著书四百种卒','35 years in Baoshan & passing','寓居云南保山、昆明三十五载，写下《临江仙》与四百余部著作，终老戍所年七十二。','Spent thirty-five prolific years in Baoshan and Yunnan before dying in exile at seventy-one.']],
      [1524,'文','“滚滚长江东逝水”：三十五年滇南流放炼出的千古开篇','The Yangtze rolls ever eastward: forged in 35 years of Yunnan exile','二十四岁高中状元，三十七岁险死廷杖，此后三十五年再没能回到故乡。唯有经历过从云端跌落边荒的漫长孤寂，杨慎才能在云南的晚风里写下那句看透兴亡的“古今多少事，都付笑谈中”。','Falling from top palace laureate to thirty-five years of frontier exile gave Yang Shen the cosmic calm to pen China’s most famous meditation on rising and falling empires.',wiki('明史/卷192')],
      ['1488年','1559年']);
    life('wangshizhen','王世贞','Wang Shizhen','ming',1526,1590,'元美 · 凤洲 · 弇州山人 · 后七子盟主','Leader of the Ming Later Seven Masters & towering literary arbiter for 20 years',['王元美','王弇州'],
      ['《明史·文苑传》',wiki('明史/卷287')],wiki('藝苑卮言'),print('Wang_Shizhen.jpg',130,115,355,621,800),
      '王世贞，字元美，号凤洲，又号弇州山人，南直隶太仓（今江苏太仓）人，明代嘉靖至万历年间最负盛名的文学家、史学家与书画鉴藏家，“后七子”核心领袖。嘉靖二十六年（1547年）进士，任刑部主事时冒死营救弹劾严嵩的忠臣杨继盛并亲为收殓治丧，后因父王忬遭严嵩构陷冤死而辞官归乡十年。严嵩倒台后复出，官至南京刑部尚书。李攀龙卒后，王世贞独主明代文坛盟主长达二十年，海内士人求其诗文碑版者络绎不绝；著《艺苑卮言》《弇州山人四部稿》《史乘考误》，更营建太仓名园弇山园，晚岁诗文返璞归真，颇推苏轼。',
      'Towering Ming literary leader, historian and connoisseur (1526–1590), head of the Later Seven Masters who risked death to bury martyr Yang Jisheng and guided China’s literary world from his Taicang garden for twenty years.',
      '民间传说《金瓶梅》是王世贞为了替父亲报仇写来毒杀严世蕃的，真的吗？','那是流传甚广的明清野史趣谈！王世贞之父王忬确实遭严嵩父子陷害致死，他与严氏有杀父之仇；但学界据语言方言与文献考证，《金瓶梅》作者（兰陵笑笑生）另有其人，并非王世贞。','A famous folklore legend tied to his real blood feud with the Yan faction who framed his father, though modern scholarship confirms Jin Ping Mei was written by another hand.',
      [[1555,'北京','冒死救杨继盛并收殓与后七子唱和','Defying Yan Song in Beijing','在京师与李攀龙等倡复古诗文称“后七子”，杨继盛遭严嵩杀害时挺身营救并经纪其丧。','Led the Later Seven Masters in Beijing and courageously handled martyr Yang Jisheng’s funeral.'],
       [1575,'太仓','筑弇山园主盟明代文坛二十年','Presiding over Ming letters in Taicang','在故乡太仓经营弇山园，著《艺苑卮言》《四部稿》，海内文人奉为宗主二十年。','From Taicang’s Yanshan Garden, presided as China’s foremost literary arbiter for two decades.',['约1575年 · 太仓弇山园主盟文坛','c. 1575; Taicang']],
       [1590,'南京','官至南京刑部尚书晚岁推重苏轼','Minister of Justice in Nanjing','万历间官至南京刑部尚书，晚年反思拟古流弊、手不释卷读苏轼集，万历十八年卒。','Served as Minister of Justice in Nanjing and embraced natural clarity before passing in 1590.']],
      [1575,'文','太仓弇山园与二十年文坛盟主：大明文士的侠气与博雅','Yanshan Garden & twenty years at the helm of Ming letters','王世贞一生最动人的不止是执掌文坛牛耳二十年的显赫，更是年轻时冒着满门抄斩的风险替忠臣杨继盛收尸的血性，以及晚年敢于自我否定、回归苏轼自然本色的胸襟。','More enduring than his twenty-year literary reign was his youthful courage in burying a persecuted martyr and his late-life humility in turning back toward Su Shi’s naturalness.',wiki('明史/卷287')],
      ['1526年','1590年']);

    path('三言二拍、陶庵梦忆与清初诗史 · 凌濛初、张岱、吴伟业与王士祯','Late-Ming tales, West Lake essays & Qing poetics (1627–1711)','凌濛初《二拍》补齐三言二拍、张岱《湖心亭看雪》成晚明小品绝唱、吴伟业《圆圆曲》写易代沧桑、王士祯倡神韵说主盟清代诗坛。','Ling Mengchu completing “Three Words & Two Slaps,” Zhang Dai’s West Lake snow, Wu Weiye’s Song of Yuanyuan and Wang Shizhen.');
    life('lingmengchu','凌濛初','Ling Mengchu','ming',1580,1644,'玄房 · 初成 · 即空观主人 · 《二拍》','Late-Ming vernacular fiction master who authored the twin Amazement collections (“Two Slaps”)',['凌初成','即空观主人'],
      ['《初刻拍案惊奇》与明末吴兴志',wiki('初刻拍案驚奇')],wiki('二刻拍案驚奇'),print('凌濛初.jpg',80,125,405,565,800),
      '凌濛初，字玄房，号初成，别号即空观主人，浙江乌程（今浙江湖州）人，明末杰出通俗小说家、戏曲家与刻书家。出身雕版印书世家，早年屡试不第而专心著述刻书。见好友冯梦龙《喻世明言》《警世通言》《醒世恒言》（“三言”）风行海内，遂于天启、崇祯年间独立创作并刊行《初刻拍案惊奇》与《二刻拍案惊奇》（合称“二拍”），共八十卷，与冯梦龙并称“三言二拍”，将中国古代白话短篇小说推向巅峰。崇祯年间出任上海县丞、徐州判官，1644年明亡之际在房村守城抗敌、忧愤呕血而卒。',
      'Late-Ming master of vernacular short fiction and book publishing from Huzhou (1580–1644), whose twin Amazement collections (“Two Slaps”) paired with Feng Menglong’s “Three Words” to crown Chinese short storytelling.',
      '凌濛初的“二拍”和冯梦龙的“三言”有什么不一样？','冯梦龙“三言”重在搜集整理宋元明民间旧话本；凌濛初“二拍”则是文人**独立创作**的拟话本巅峰，他笔下《转运汉遇巧洞庭红》写苏州商人在海外奇遇发家，把晚明海上贸易与市民追求幸福的活气写得淋漓尽致！','Where Feng Menglong compiled and edited earlier folk tales, Ling Mengchu wrote original stories brimming with late-Ming maritime merchants, courtroom twists and vibrant urban ambition.',
      [[1627,'湖州','刊行《初刻拍案惊奇》开“二拍”之峰','Publishing First Collection of Amazement','在湖州乌程与苏杭书坊间完成并刊行《初刻拍案惊奇》，一时风行天下。','Published his First Collection of Slapping the Table in Amazement, captivating late-Ming readers.'],
       [1632,'杭州','续成《二刻拍案惊奇》齐名“三言二拍”','Completing Second Collection in Hangzhou','于杭州尚友堂刊行《二刻拍案惊奇》，与冯梦龙“三言”并称明代白话短篇双绝。','Completed his Second Collection in Hangzhou, cementing the immortal “Three Words and Two Slaps.”'],
       [1644,'徐州','任徐州判官守御房村忧愤呕血卒','Dying at his post in Xuzhou (1644)','崇祯十五年任徐州判官署房村防务，崇祯十七年乱军压境时誓死坚守、呕血卒于任。','Defended his Xuzhou post during the turbulent 1644 collapse until dying of exhaustion and grief.']],
      [1627,'文','从《转运汉》到徐州孤城：“三言二拍”终在青衫舆图齐聚','From lucky merchants to Xuzhou’s last stand: completing Three Words & Two Slaps','凌濛初既能用妙趣横生的白话写透大明市井的烟火气与航海梦，又能在崇祯十七年的乱世烽火里死守徐州房村绝不退缩——这正是晚明文人最让人动容的双重底色。','Equally at home painting lively late-Ming marketplaces and holding a doomed garrison in 1644, Ling Mengchu completes “Three Words and Two Slaps” in the atlas.',wiki('初刻拍案驚奇')],
      ['1580年','1644年']);
    life('zhangdai','张岱','Zhang Dai','ming',1597,1689,'宗子 · 陶庵 · 《陶庵梦忆》《湖心亭看雪》','Supreme late-Ming essayist of West Lake snow & chronicler of a vanished world',['张宗子','张陶庵'],
      ['《陶庵梦忆》与《清史稿·文苑传》',wiki('陶庵夢憶')],wiki('湖心亭看雪'),print('張岱小像.jpg',130,270,295,566,800),
      '张岱，字宗子，又字石公，号陶庵、蝶庵居士，浙江山阴（今浙江绍兴）人，明末清初中国散文史最耀眼的大家。早年出身显赫世家，精于品茶、赏雪、听戏、评画与游山玩水，尝自谓“少为纨绔子弟，极爱繁华”。崇祯五年（1632年）冬在杭州西湖写下百余字的散文绝唱《湖心亭看雪》，“雾凇沆砀，天与云与山与水，上下一白”，独步千古。1644年明亡后家破人散，他披发入山隐居绍兴，忍饥挨饿潜心撰写明史巨著《石匮书》，并用追忆笔法写下《陶庵梦忆》《西湖梦寻》，把大明最后一段人间烟火凝成永恒琥珀。享年约九十余岁。',
      'Supreme essayist of the Ming–Qing transition (1597–c. 1689) who traded youthful splendor for austere mountain exile in Shaoxing, immortalizing late-Ming culture in Dream Reminiscences of Tao’an and Snow at Mid-Lake Pavilion.',
      '《湖心亭看雪》全文只有一百六十多字，为什么被公认中国小品文第一？','全篇不发一句空洞议论，只用“大雪三日”“独往湖心亭”“上下一白”“湖上影子，惟长堤一痕、湖心亭一点、与余舟一芥、舟中人两三粒而已”几笔白描，就把天地的苍茫、古人的痴情与明亡后的故国追思全融进了西湖漫天大雪里！','In just 160 characters of crystalline brushwork—a streak of dike, a dot of pavilion, a mustard-seed boat—he captured both cosmic stillness and poignant nostalgia for a vanished dynasty.',
      [[1632,'杭州','崇祯五年冬独往西湖写《湖心亭看雪》','Snow at West Lake’s Mid-Lake Pavilion','大雪三日后独拥毳衣炉火泛舟西湖，留下中国古代写景小品文最高峰。','Rowed through three days of snow on West Lake to write China’s most beloved short lyric essay.'],
       [1646,'绍兴','明亡后披发入山隐居绍兴著《石匮书》','Mountain exile & Ming history in Shaoxing','国变后散尽家财避居绍兴山中，寒灯粗食仍坚持编纂明史巨著《石匮书》。','Refused Qing service and lived in austere Shaoxing exile to compile his monumental Ming history.'],
       [1665,'绍兴','撰成《陶庵梦忆》《西湖梦寻》自铭墓志','Completing Dream Reminiscences of Tao’an','以如梦初醒的深情写下晚明风物与人物剪影，约九十余岁卒于山阴故里。','Preserved the sights, theaters and tea-houses of vanished Ming China before passing around age ninety.',['约1665年 · 著《陶庵梦忆》','c. 1665; Shaoxing']]],
      [1632,'文','“天与云与山与水，上下一白”：把整个大明梦装进西湖大雪','Sky, clouds, hills and water all one white: Zhang Dai’s Ming dream','繁华落尽之后，别人留下的多是怨怼，张岱留下的却是一盏清茶、一场西湖大雪和一部温柔克制的《陶庵梦忆》——他用文字替逝去的时代保留了最体面的告别。','When his world vanished, Zhang Dai left not bitterness but snow on West Lake and a tender, luminous portrait of Ming everyday life.',wiki('陶庵夢憶')],
      ['1597年','约1689年']);
    life('wuweiye','吴伟业','Wu Weiye','qing',1609,1672,'骏公 · 梅村 · 江左三大家 · 《圆圆曲》','Foremost early-Qing narrative poet famed for Song of Yuanyuan',['吴梅村','吴骏公'],
      ['《清史稿·文苑传》',wiki('清史稿/卷484')],wiki('圓圓曲'),print('Wu_Weiye.jpg',170,25,185,521,800),
      '吴伟业，字骏公，号梅村，江苏太仓人，明末清初杰出诗人、剧作家，与钱谦益、龚鼎孳并称“江左三大家”，开“梅村体”七言歌行一代诗风。崇祯四年（1631年）会元、殿试榜眼，曾任东宫讲官。1644年明亡后隐居太仓梅村，作传世长诗《圆圆曲》，“恸哭六军俱缟素，冲冠一怒为红颜”，将吴三桂开关与明清易代的巨变写得波澜壮阔、哀婉苍凉。顺治十年（1653年）迫于清廷严命出仕任国子监祭酒，旋即辞归，终身自责失节，病逝前遗命墓碑不书清官衔，仅题“诗人吴梅村之墓”。',
      'Brilliant Ming–Qing transition poet from Taicang (1609–1672), ranked second in the 1631 palace exam, who chronicled the dynasty’s fall in his famous ballad Song of Yuanyuan and asked his grave to record only “Poet Wu Meicun.”',
      '吴三桂当年真的曾派人重金求吴伟业删掉《圆圆曲》吗？','清人笔记多载吴三桂镇守云南时曾遣使携重金请删《圆圆曲》中“冲冠一怒为红颜”等句，吴伟业坚决拒绝！这首以白居易《长恨歌》笔法写成的七言歌行，也成了记录甲申巨变最著名的诗史名篇。','Qing anecdotes record Wu Sangui offering hefty sums to have Song of Yuanyuan suppressed—an offer Wu Weiye firmly refused, ensuring the ballad became the defining poem of 1644.',
      [[1631,'北京','二十三岁中崇祯辛未科会元榜眼','Second in the 1631 Ming palace exam','崇祯四年殿试榜眼授翰林院编修，年少得意，深得崇祯帝器重。','Ranked first in the metropolitan exam and second in the palace exam at twenty-two.'],
       [1651,'太仓','隐居太仓梅村写就千古诗史《圆圆曲》','Writing Song of Yuanyuan in Taicang','国变后退隐太仓梅村，作《圆圆曲》《永和宫词》抒发家国兴亡之痛。','Composed Song of Yuanyuan in Taicang seclusion, immortalizing the fall of Ming in sweeping verse.',['约1651年 · 太仓作《圆圆曲》','c. 1651; Taicang']],
       [1671,'太仓','遗命墓碑唯题“诗人吴梅村之墓”','Final testament as “Poet Wu Meicun”','自悔顺治间被迫出仕，临终叮嘱敛以僧装、碑题“诗人吴梅村之墓”，次年初卒。','Haunted by brief reluctant Qing service, requested burial simply as “Poet Wu Meicun.”']],
      [1651,'文','“冲冠一怒为红颜”与“诗人吴梅村之墓”','Rage bristling his cap for a beauty: Wu Weiye’s poetic history','吴伟业没有史可法赴死的刚烈，却把一代江南士人在易代夹缝中的挣扎、愧痛与深情毫不掩饰地写进了“梅村体”歌行里，让后人读懂了历史转折处最真实的人性重量。','Without hiding his own anguish at surviving the Ming’s fall, Wu Weiye turned personal remorse into the most haunting narrative poetry of early Qing.',wiki('清史稿/卷484')],
      ['1609年','1672年']);
    life('wangyuyang','王士祯','Wang Shizhen (Yuyang)','qing',1634,1711,'子真 · 阮亭 · 渔洋山人 · 神韵说','Leading early-Qing poet & critic who founded the “Spiritual Resonance” school',['王士禛','王渔洋','王阮亭'],
      ['《清史稿·王士禛传》',wiki('清史稿/卷266')],wiki('池北偶談'),print('王士禎.jpg',155,50,305,603,800),
      '王士祯（后因避雍正帝讳改称王士禛，乾隆时改回士祯），字子真，号阮亭，自号渔洋山人，山东新城（今山东淄博桓台）人，康熙年间清代诗坛绝对宗主，与朱彝尊并称“南朱北王”。顺治十五年（1658年）进士，初任扬州推官五年，清慎决狱并广结江南名士，于扬州红桥修禊唱和、赋《秋柳》四首轰动诗坛。后历官至刑部尚书。他提倡诗歌“神韵说”，主张不着一字、尽得风流的清空含蓄之美，主盟清代诗坛长达五十余年，著《带经堂集》《池北偶谈》《渔洋诗话》。',
      'Supreme poet and critic of Kangxi’s reign (1634–1711), paired with Zhu Yizun as “Southern Zhu and Northern Wang,” who pioneered “Spiritual Resonance” poetics and rose from Yangzhou judge to Minister of Justice.',
      '为什么王士祯的名字有时写成“王士禛”？','因为雍正皇帝名胤禛，雍正即位后为避帝讳把王士祯改写作“王士正”，乾隆年间又特诏赐改“王士禛”——读清代诗集见到王士祯、王士禛、王渔洋，其实都是同一位康熙诗坛盟主！','Imperial naming taboos under the Yongzheng emperor altered his given name to Shizheng and later an alternate character for Shizhen—all referring to the same Kangxi poetic arbiter.',
      [[1660,'扬州','任扬州推官红桥修禊诗名满江南','Yangzhou judge & Red Bridge gatherings','顺治十七年赴任扬州推官，五年平反冤狱、与江南名士红桥唱和，《秋柳》诗倾动海内。','Served five years in Yangzhou, combining fair justice with dazzling literary gatherings at Red Bridge.'],
       [1699,'北京','官至刑部尚书主盟清代诗坛五十年','Minister of Justice & poetic arbiter','历任左都御史、刑部尚书，以“神韵说”与《唐贤三昧集》引领康熙诗风半个世纪。','Rose to Minister of Justice in Beijing while shaping Qing poetry for fifty years with “Spiritual Resonance.”'],
       [1711,'淄博','晚归山东新城故里著《池北偶谈》卒','Retiring to Shandong & passing','康熙四十三年罢归新城故里，著《池北偶谈》等笔记传世，康熙五十年卒，谥文简。','Retired to his Shandong homeland to complete his famous literary miscellanies before passing in 1711.']],
      [1660,'文','扬州红桥与“神韵说”：康熙盛世的清雅诗风','Yangzhou’s Red Bridge & Spiritual Resonance: Kangxi’s poetic voice','当明清易代的硝烟渐渐散去，二十七岁的王士祯在扬州红桥烟柳间推开了清诗温润含蓄、意在言外的“神韵”新境，撑起康熙诗坛半壁江山。','As dynastic turmoil settled, young Wang Shizhen ushered in a serene, evocative Qing aesthetic of “spiritual resonance” from Yangzhou’s willow-lined canals.',wiki('清史稿/卷266')],
      ['1634年','1711年']);

    path('浙西词派、扬州八怪、桐城古文与晚清奇才 · 朱彝尊、金农、姚鼐与刘鹗','Qing ci, Yangzhou Eccentrics, Tongcheng prose & Lao Can (1679–1909)','朱彝尊嘉兴曝书亭开浙西词派、金农漆书领衔扬州八怪、姚鼐《登泰山记》集桐城派大成、刘鹗写《老残游记》并首印甲骨文《铁云藏龟》。','Zhu Yizun’s Western Zhejiang ci, Jin Nong leading the Yangzhou Eight, Yao Nai’s Tongcheng prose and Liu E’s Lao Can & oracle-bone pioneering.');
    life('zhuyizun','朱彝尊','Zhu Yizun','qing',1629,1709,'锡鬯 · 竹垞 · 浙西词派开山 · 曝书亭','Founder of the Western Zhejiang ci school, Kangxi scholar & Beijing historian',['朱竹垞','朱锡鬯'],
      ['《清史稿·文苑传》',wiki('清史稿/卷484')],wiki('詞綜'),print('朱彝尊1.jpg',165,115,180,526,800),
      '朱彝尊，字锡鬯，号竹垞，又号小长芦钓鱼师，浙江秀水（今浙江嘉兴）人，清代杰出词人、诗人、经学家与藏书家，“浙西词派”开山宗师，与王士祯并称“南朱北王”。早年不求科举、漫游南北考察金石古迹，康熙十八年（1679年）以布衣召试博学鸿词科入选，授翰林院检讨、入直南书房，参与纂修《明史》。他在词学上尊崇南宋姜夔、张炎的清空醇雅，编纂《词综》三十六卷影响清代词坛二百年；又撰《日下旧闻》四十二卷详考北京历史地理，晚归嘉兴筑“曝书亭”藏书八万卷，著《经义考》《曝书亭集》。',
      'Leading Qing lyricist, historian and bibliophile from Jiaxing (1629–1709) who entered the Hanlin Academy via the 1679 special exam, founded the Western Zhejiang ci school, and built the famed 80,000-volume Book-Airing Pavilion.',
      '朱彝尊的《日下旧闻》写的是哪座城市的历史？','写的就是**北京**！“日下”指帝都京师；朱彝尊在京任职期间博览千余种古籍并实地踏访京郊古迹，写成《日下旧闻》四十二卷（乾隆时扩修为《日下旧闻考》），至今仍是研究北京历史地理最权威的经典！','Beijing! Drawing on over a thousand texts and personal field surveys around the capital, his Old Matters Heard Under the Sun remains the foundational reference on Beijing’s historical geography.',
      [[1679,'北京','以布衣中博学鸿词科入翰林修《明史》','Special 1679 exam & Ming History','康熙十八年以布衣身份中博学鸿词科授检讨，参与修《明史》，并编撰《日下旧闻》。','Passed the prestigious 1679 special exam as a commoner to help compile the History of Ming in Beijing.'],
       [1690,'嘉兴','归乡筑曝书亭藏书八万卷开浙西词派','Book-Airing Pavilion in Jiaxing','归隐嘉兴王店筑“曝书亭”藏书八万卷，以《词综》与《江湖载酒集》确立浙西词派宗风。','Built his 80,000-volume Book-Airing Pavilion in Jiaxing and anchored the Western Zhejiang ci school.',['约1690年 · 嘉兴曝书亭','c. 1690; Jiaxing']],
       [1709,'嘉兴','完成《经义考》卒于康熙四十八年','Completing Jingyi Kao & passing','晚年潜心完成考据巨著《经义考》三百卷，年八十一卒于嘉兴。','Completed his monumental 300-juan bibliography of classical exegesis before passing at eighty in 1709.']],
      [1679,'文','嘉兴曝书亭与“南朱北王”：词综与考据的双料宗师','Book-Airing Pavilion: master of both ci lyrics and scholarship','一介布衣凭借真才实学直入南书房，归乡后又守着八万卷藏书把词学、经学与北京史地都做到极致。朱彝尊正是清代“以学入词、诗学兼通”的典范。','Rising from commoner to imperial scholar before retiring among 80,000 books in Jiaxing, Zhu Yizun united poetic grace with encyclopedic historical rigor.',wiki('清史稿/卷484')],
      ['1629年','1709年']);
    life('jinnong','金农','Jin Nong','qing',1687,1763,'寿门 · 冬心先生 · 扬州八怪之首 · 漆书','Leader of the Eight Eccentrics of Yangzhou, inventor of lacquer script & ink-plum master',['金冬心','金寿门'],
      ['《清史稿·艺术传》',wiki('清史稿/卷504')],wiki('冬心先生集'),print('PortraitOfMrDongxinByLuoPingCa1762to1763.jpg',115,190,190,417,800),
      '金农，字寿门，号冬心先生，又号稽留山民、曲江外史，浙江仁和（今浙江杭州）人，清代杰出书画家、诗人、金石鉴藏家，“扬州八怪”之首。他一生布衣未仕，乾隆元年（1736年）荐举博学鸿词科不第后彻底绝意科场，晚年长期寓居繁华的扬州卖画鬻字为生。金农学养深厚、性情孤傲，五十余岁始涉丹青便独辟蹊径，所画墨梅、墨竹、佛像古拙奇逸；书法融汉隶与北碑独创横粗竖细、乌黑发亮的“漆书”，题画诗文尤见奇趣。高足罗聘为其所绘《冬心先生像》堪称清代人物肖像画绝品。乾隆二十八年（1763年）卒于扬州。',
      'Leader of the Eight Eccentrics of Yangzhou (1687–1763), lifelong commoner who began painting past fifty, invented bold flat-brush “lacquer calligraphy,” and inspired Luo Ping’s celebrated portrait.',
      '金农五十多岁才开始学画，怎么一跃成了“扬州八怪”之首？','他前半生走遍大江南北搜集了上千通汉魏金石碑拓、读破万卷诗书，审美眼界早已站在顶峰——五十岁拿起画笔时摒弃一切匠气陈规，直接用写金石碑刻的笔法画梅画竹，反而一举开宗立派！','After fifty years of collecting ancient stone rubbings and mastering poetry, he brought epigraphic boldness straight to ink plum blossoms, bypassing academic clichés altogether.',
      [[1736,'北京','赴京应博学鸿词科不第绝意仕途','Declining officialdom after 1736 exam','乾隆元年应荐赴京试博学鸿词不第，归而游历南北，专以金石书画自娱。','Failed the 1736 special Beijing exam and turned permanently away from officialdom toward art.'],
       [1750,'扬州','寓居扬州创“漆书”领衔扬州八怪','Lacquer script & Yangzhou Eight','定居扬州卖画鬻字，以独创“漆书”与清奇墨梅位列“扬州八怪”之首，广交郑板桥等名士。','Settled in Yangzhou, pioneering “lacquer calligraphy” and leading the Eight Eccentrics alongside Zheng Banqiao.',['约1750年 · 扬州鬻画创漆书','c. 1750; Yangzhou']],
       [1763,'扬州','罗聘绘《冬心先生像》同年卒于扬州','Luo Ping’s portrait & passing','乾隆二十七至二十八年弟子罗聘为绘《冬心先生像》，同年秋卒于扬州三祝庵，年七十七。','Immortalized by disciple Luo Ping’s famous portrait shortly before passing in Yangzhou at seventy-six.']],
      [1750,'文','五十岁学画成宗师：冬心漆书与扬州八怪的自由风神','Starting painting past fifty: Jin Nong & the Yangzhou Eight','在乾隆盛世商业繁荣的扬州城里，金农、郑板桥这批“扬州八怪”第一次堂堂正正靠独立卖画立身，用古拙奇崛的漆书与墨梅打破了清初正统画坛的沉闷。','In prosperous Qing Yangzhou, Jin Nong and the Eight Eccentrics forged an independent artistic livelihood, jolting orthodox painting awake with lacquer-black ink and fearless originality.',wiki('清史稿/卷504')],
      ['1687年','1763年']);
    life('yaonai','姚鼐','Yao Nai','qing',1731,1815,'姬传 · 惜抱先生 · 桐城派集大成 · 《登泰山记》','Culminating master of the Tongcheng prose school & author of Ascending Mount Tai',['姚姬传','姚惜抱'],
      ['《清史稿·文苑传》',wiki('清史稿/卷485')],wiki('登泰山記'),print('姚鼐.jpg',195,55,170,550,800),
      '姚鼐，字姬传，号梦谷，世称惜抱先生，安徽桐城人，清代最负盛名的散文家与文学理论家，上承方苞、刘大櫆，为“桐城派”古文集大成者。乾隆二十八年（1763年）进士，选庶吉士，曾任《四库全书》纂修官，乾隆三十九年（1774年）辞官南归途经山东，冒大雪登泰山写下传世游记名篇《登泰山记》，“苍山负雪，明烛天南”气韵高洁。此后主讲扬州梅花书院、南京钟山书院等江南名院四十余年，提出学问当求“义理、考据、辞章”三者兼备，编选《古文辞类纂》七十五卷，使桐城派成为统治清代中后期二百年的正统散文大宗。',
      'Culminating master of the Tongcheng prose school (1731–1815), former Siku Quanshu editor who penned the luminous winter travelogue A Record of Ascending Mount Tai and directed Nanjing’s Zhongshan Academy for over forty years.',
      '姚鼐《登泰山记》里“苍山负雪，明烛天南”写的是什么景象？','那是乾隆三十九年腊月除夕前，姚鼐与好友朱孝纯冒着冰雪登上泰山日观峰后看到的奇观：青黑色的群山披着皑皑白雪，雪光映照得南面半边天空都一片明亮！寥寥八字写活了中国冬日山河的壮丽！','From Mt. Tai’s Sun-Viewing Peak in deep winter 1774, he watched snow-mantled dark peaks reflect light across the entire southern sky—distilled into eight unforgettable characters.',
      [[1773,'北京','任《四库全书》纂修官翌年辞官南归','Siku Quanshu editor in Beijing','以刑部郎中充《四库全书》纂修官，因志在古文辞章，翌年毅然乞养辞官。','Served as an editor on the imperial Siku Quanshu before resigning to devote himself to teaching and prose.'],
       [1774,'泰安','冬日冒雪登泰山写就名篇《登泰山记》','Climbing snowy Mt. Tai','南归途中与泰安知府朱孝纯踏雪登泰山观日出，成清代山水游记第一名篇《登泰山记》。','Climbed snowbound Mt. Tai in winter 1774 to compose Qing China’s most celebrated mountain essay.'],
       [1815,'南京','主讲钟山书院四十余年编《古文辞类纂》','40 years at Zhongshan Academy & passing','于南京钟山书院、桐城故里讲学四十余载，编成《古文辞类纂》，嘉庆二十年卒于钟山书院，年八十五。','Directed Nanjing’s Zhongshan Academy for four decades and compiled the Tongcheng anthology before passing at eighty-four.']],
      [1774,'文','“苍山负雪，明烛天南”：桐城派宗师的泰山冰雪之约','Dark peaks bearing snow, brightening the southern sky: Yao Nai on Mt. Tai','辞去京官的姚鼐没有急着回家，而是冒着寒冬大雪爬上了泰山之巅。那场日出不仅照亮了《登泰山记》的字句，也照亮了他随后在钟山书院坚守四十余年的清雅文脉。','Resigning from Beijing, Yao Nai climbed icy Mt. Tai at year’s end—capturing a sunrise whose clarity guided his forty-year stewardship of Tongcheng prose.',wiki('清史稿/卷485')],
      ['1731年','1815年']);
    life('liue','刘鹗','Liu E','qing',1857,1909,'铁云 · 洪都百炼生 · 《老残游记》 · 《铁云藏龟》','Late-Qing novelist of The Travels of Lao Can & publisher of the first oracle-bone book',['刘铁云','洪都百炼生'],
      ['《老残游记》与《铁云藏龟》',wiki('老殘遊記')],wiki('鐵雲藏龜'),print('老殘游記的作者劉鉄雲先生.jpg',115,115,365,599,800),
      '刘鹗，字铁云，笔名洪都百炼生，江苏丹徒（今江苏镇江）人，久居淮安，晚清最具跨界奇才的作家、水利实业家与甲骨文拓荒先驱。他通算学、医道、水利与实业，光绪十四年（1888年）郑州黄河决口时身着短衣亲赴前线参与堵口立功，后绘制《历代黄河变迁图考》。1903年倾资收购王懿荣遗藏及各地殷墟甲骨五千余片，石印出版中国历史上第一部甲骨文著录《铁云藏龟》，首次使三千年前商代文字公之于世！同年起连载长篇小说《老残游记》，写济南大明湖听书、黄河冰封与“清官之害甚于赃官”，被鲁迅列为晚清四大谴责小说。因庚子年私购太仓粮赈济京城饥民遭政敌诬陷，1908年流放新疆迪化（今乌鲁木齐），次年病逝。',
      'Extraordinary late-Qing polymath (1857–1909): Yellow River engineer, novelist of The Travels of Lao Can, and publisher of China’s very first book of Shang oracle-bone inscriptions (Tieyun’s Tortoise Shells, 1903) before dying in Xinjiang exile.',
      '写《老残游记》的刘鹗，怎么同时又是甲骨文出版第一人？','刘鹗是晚清罕见的百科全书式奇才！1900年庚子之变中甲骨文发现者王懿荣殉国，1903年刘鹗慧眼倾资收齐其五千余片甲骨，并请罗振玉作序石印出版《铁云藏龟》——没有他的抢救与出版，甲骨学研究不知要推迟多少年！','When oracle-bone discoverer Wang Yirong died in 1900, polymath Liu E bought over 5,000 fragments and published Tieyun’s Tortoise Shells in 1903—making Shang script accessible to scholars worldwide.',
      [[1888,'济南','参与黄河治水绘河图寓居济南大明湖','Yellow River flood control & Jinan','投身郑州与山东黄河治水立功，长期往来济南大明湖，为《老残游记》积累鲜活素材。','Helped stem Yellow River floods and spent years around Jinan’s Daming Lake, inspiring Lao Can.'],
       [1903,'北京','出版首部甲骨文专著《铁云藏龟》与《老残游记》','First oracle-bone book & Lao Can','光绪二十九年石印中国首部甲骨文著录《铁云藏龟》，同年起连载名著《老残游记》。','Published China’s first oracle-bone anthology in 1903—the same year he began serializing The Travels of Lao Can.'],
       [1909,'乌鲁木齐','因庚子买粮赈饥遭诬流放迪化病逝','Exile & death in Ürümqi','因1900年向俄军购太仓米平价救济京民遭政敌罗织流放新疆迪化，宣统元年卒于边塞。','Exiled to Ürümqi on fabricated charges after feeding starving Beijingers in 1900, dying there in 1909.']],
      [1903,'文','1903年的双重奇迹：一手《老残游记》，一手《铁云藏龟》','1903’s twin miracle: The Travels of Lao Can & first oracle bones','同一位晚清奇士，在1903年既用绝美文字写活了济南大明湖的白妞说书与时代沉痛，又亲手把三千年前商代甲骨文第一次印成书册推向世界——刘鹗的人生本身，就是一部比小说更跌宕的晚清史诗。','In the single year 1903, Liu E brought Jinan’s willow-shaded springs to literary life and published humanity’s first book of 3,000-year-old Shang oracle bones—a true late-Qing renaissance mind.',wiki('老殘遊記')],
      ['1857年','1909年']);
  }

  // XL. 历代边塞名将与晚清诗界革命 · 50 幅交互专题里程碑 (12 figures -> 648 figures; 100% verified historical portraits).
  v.parts.push({route:v.paths.length,portrait:v.bios.length,mingjiang:true,
    title:['历代边塞名将与诗界革命（50 幅专题里程碑）','Frontier generals across dynasties & the Poetic Revolution (50-map milestone)']});
  Object.assign(places,{
    天山:['Tianshan Frontier, Xinjiang',88.12,43.80],辽阳:['Liaoyang, Liaoning',123.17,41.27],
    长安:['Xi’an (Chang’an), Shaanxi',108.94,34.26],太原:['Taiyuan, Shanxi',112.55,37.87],
    孟州:['Mengzhou (Heyang), Henan',112.79,34.91],徐州:['Xuzhou, Jiangsu',117.18,34.26],
    雁门关:['Yanmen Pass (Daixian), Shanxi',112.87,39.19],朔州:['Shuozhou (Chenjiagu), Shanxi',112.43,39.33],
    凤阳:['Fengyang, Anhui',117.56,32.87],宁波:['Ningbo, Zhejiang',121.55,29.87],
    昆明:['Kunming, Yunnan',102.71,25.04],巨鹿:['Julu (Hebei)',115.04,37.22],
    西宁:['Xining, Qinghai',101.78,36.62],拉萨:['Lhasa, Tibet',91.11,29.65],
    成都:['Chengdu, Sichuan',104.07,30.67],莎车:['Yarkand (Shache), Xinjiang',77.25,38.41],
    伊犁:['Yining (Ili), Xinjiang',81.32,43.92],北京:['Beijing',116.40,39.90],
    阿坝:['Jinchuan (Aba), Sichuan',102.06,31.48],钦州:['Qinzhou, Guangxi',108.62,21.98],
    台南:['Tainan, Taiwan',120.21,22.99],梅州:['Meizhou, Guangdong',116.12,24.29],
    长沙:['Changsha, Hunan',112.94,28.23]
  });
  {
    const life=(key,zh,en,dynastyKey,birth,death,courtesyZh,courtesyEn,aliases,leadPair,extraUrl,portrait,bio,bioEn,q,note,noteEn,stops,chapter,dates)=>{
      const [lead,url]=leadPair;
      const [cy,kind,ct,ce,body,bodyEn,src]=chapter;
      const st=stops.find(s=>s[0]===cy);
      const ctx=st[6]&&Array.isArray(st[6])?st[6]:[(cy<0?'前'+Math.abs(cy):cy)+'年 · '+st[1],(cy<0?Math.abs(cy)+' BCE':cy)+' · '+places[st[1]][0]];
      person(key,zh,en,dynastyKey,[birth,death],courtesyZh,courtesyEn,aliases,url,lead,extraUrl,bio,bioEn,q,note,noteEn,portrait,stops,[cy,kind,ct,ce,ctx[0],ctx[1],body,bodyEn,src],dates);
    };

    path('大唐天山三箭、中兴双柱与北宋杨无敌 · 薛仁贵、李光弼、杨业与沐英','Tang–Song–Ming frontier legends (662–1392)','薛仁贵三箭定天山、李光弼地道守太原并称李郭、杨业雁门关大捷成杨家将原型、沐英平云南世镇西南二百年。','Xue Rengui’s three arrows at Tianshan, Li Guangbi at Taiyuan, Yang Ye at Yanmen Pass and Mu Ying in Yunnan.');
    life('xuerengui','薛仁贵','Xue Rengui','tang',614,683,'礼 · 三箭定天山 · 安东都护','Legendary Tang frontier general famed for “Three Arrows Pacifying Tianshan”',['薛礼'],
      ['《旧唐书·薛仁贵传》',wiki('舊唐書/卷83')],wiki('新唐書/卷111'),print('天山三箭.jpg',215,185,260,560,800),
      '薛仁贵，名礼，字仁贵，绛州龙门（今山西河津）人，唐太宗、唐高宗两朝最富传奇色彩的名将。早年贫寒务农，贞观末应募征辽东，于安市城下身穿白袍手持方天画戟冲锋陷阵，令唐太宗大惊召见拔擢。龙朔二年（662年）率军赴天山讨伐九姓铁勒十余万众，阵前连发三箭射杀三员骁将，铁勒慑服下马请降，军中欢歌“将军三箭定天山，壮士长歌入汉关”！后又平高句丽任安东都护、永淳元年（682年）年近七旬仍出镇云州，脱盔示面便令突厥军惊溃大败。次年病逝，年七十。',
      'Famed Tang general (614–683 CE) who rose from poor farmer to white-armored shock hero in Liaodong, won bloodless surrender at Tianshan with three arrows in 662, governed Goguryeo as Andong Protector, and routed Turks at age sixty-eight.',
      '“将军三箭定天山”是正史记载还是小说演绎？','实打实载于《旧唐书·薛仁贵传》与《新唐书》！龙朔二年天山之战，铁勒派出数十名骁骑挑战，薛仁贵连发三箭连毙三人，其余敌军震慑下马投降，连这句军歌都是唐代正史原话！','Recorded verbatim in the Old Book of Tang: his three consecutive arrow kills stunned over 100,000 Tiele riders into immediate surrender, inspiring the army’s famous couplet.',
      [[645,'辽阳','贞观征辽白衣持戟冲阵惊动唐太宗','White-armored charge in Liaodong','安市城之战白衣持戟单骑陷阵所向披靡，太宗望见召为游击将军（标辽阳）。','Charged enemy lines in white armor during Taizong’s Liaodong campaign, winning instant imperial promotion.'],
       [662,'天山','天山连发三箭射杀敌将平定九姓铁勒','Three Arrows Pacifying Tianshan','奉诏讨铁勒于天山，三箭连毙三骁将，敌军下马请降，传唱“三箭定天山”。','Felled three enemy champions with three arrows at Tianshan, winning a bloodless surrender.'],
       [682,'朔州','云州脱盔示面大破突厥翌年卒','Routing the Turks in Shanxi','年近七旬出任瓜州长史复镇云州，对阵突厥脱盔示面敌军惊溃，683年卒（标朔州云州）。','Removed his helmet at age sixty-eight to stun and rout invading Turks before passing in 683.',['682年 · 云州破突厥（标朔州）','682 CE; northern Shanxi']]],
      [662,'史','“将军三箭定天山”：盛唐最意气风发的白衣战神','Three arrows pacifying Tianshan: Tang’s white-armored legend','从山西河津的贫寒农夫到令天山、辽东、云州诸部闻风丧胆的一代名将，薛仁贵用三支羽箭把盛唐开疆拓土的豪迈射进了千年传唱的军歌里。','Rising from humble Shanxi farmer to frontier legend, Xue Rengui shot Tang confidence straight into immortality with three arrows at Tianshan.',wiki('舊唐書/卷83')],
      ['614年','683年']);
    life('liguangbi','李光弼','Li Guangbi','tang',708,764,'临淮郡王 · 中兴第一战将 · 李郭','Tang military genius paired with Guo Ziyi who saved Tang during the An Lushan Rebellion',['李临淮'],
      ['《旧唐书·李光弼传》',wiki('舊唐書/卷110')],wiki('新唐書/卷136'),print('唐临淮郡王李光弼.jpg',155,265,310,597,800),
      '李光弼，契丹族（祖籍营州柳城），唐代中兴最杰出的军事家，与郭子仪齐名“李郭”，《新唐书》赞其战功推为“中兴第一”。安史之乱爆发后，经挚友郭子仪力荐出任河东节度使。至德二载（757年）史思明率十万叛军猛攻太原，李光弼以不足万人坚守五十余日，巧挖地道直通敌营塌陷敌阵、造巨型抛石机砸碎攻城器械，斩首数万大破史思明！乾元二年（759年）相州兵败后，他果断移守战略咽喉河阳三城（今河南孟州），以靴中藏刀的决绝死志与精妙战阵再破史思明精锐。晚年因遭宦官程元振、鱼朝恩谗害忧愤郁卒于徐州，年五十七。',
      'Brilliant Khitan-born Tang strategist (708–764 CE) paired with Guo Ziyi, praised as “First in Tang’s Restoration” for breaking Shi Siming’s 100,000-man siege of Taiyuan with tunnels and winning the decisive Battle of Heyang.',
      '郭子仪和李光弼原本关系不和，为什么郭子仪却极力推荐他？','安史之乱前两人虽素有嫌隙，但国难当头郭子仪深知唯独李光弼能独当河北一面，坦然向肃宗举荐；李光弼上任前曾忧虑郭子仪公报私仇，郭子仪却握着他的手泣言“今国乱主迁，非公不能东伐，岂怀私忿时耶！”成为唐史最动人的将相和。','Despite earlier friction, Guo Ziyi set aside all personal rivalry to recommend Li Guangbi as the sole commander capable of saving eastern Tang—a moving triumph of duty over ego.',
      [[757,'太原','以不足万人地道战大破史思明十万','Tunnel warfare defense of Taiyuan','坚守太原五十余日，巧掘地道陷杀叛军、发抛石机摧毁攻城具，扭转安史战局。','Held Taiyuan for fifty days with fewer than 10,000 men, using tunnels and trebuchets to shatter Shi Siming’s 100,000 troops.'],
       [759,'孟州','扼守河阳三城靴中藏刀再破史思明','Victory at Heyang’s Three Forts','相州兵败后力排众议退守河阳三城，以奇阵大破史思明精锐，保住洛阳与关中门户。','Fortified Heyang along the Yellow River and crushed Shi Siming’s elite cavalry to save Tang’s heartland.'],
       [764,'徐州','遭宦官程元振鱼朝恩谗害郁卒徐州','Court slander & passing in Xuzhou','出镇临淮、徐州屡平江南叛乱，因宦官构陷不敢入朝，广德二年忧愤病逝于徐州。','Hounded by court eunuchs despite saving the dynasty, died in Xuzhou in 764 CE at fifty-six.']],
      [757,'史','太原地道的烽火与“李郭”情谊：大唐中兴第一战将','Taiyuan’s tunnels & Tang’s greatest battlefield tactician','如果说郭子仪以宽厚气度维系了大唐半壁人心，那么李光弼则以冷峻如刀的军纪与太原、河阳两场奇迹般的以少胜多，在安史之乱最黑暗的时刻硬生生挡住了帝国崩塌的狂澜。','While Guo Ziyi rallied loyalty through magnanimity, Li Guangbi’s iron discipline and tactical miracles at Taiyuan and Heyang kept Tang from collapse.',wiki('舊唐書/卷110')],
      ['708年','764年']);
    life('yangye','杨业','Yang Ye','beisong',932,986,'杨继业 · 杨无敌 · 雁门大捷 · 陈家谷殉国','Northern Song frontier hero “Invincible Yang” & historical prototype of the Yang Family Generals',['杨继业','杨令公','杨无敌'],
      ['《宋史·杨业传》',wiki('宋史/卷272')],wiki('續資治通鑑長編'),print('Yangye_1892.jpg',210,70,195,607,800),
      '杨业，本名重贵，又名刘继业，麟州（今陕西神木）人，北宋初年最负盛名的抗辽名将，家喻户晓“杨家将”故事的真实历史原型。原仕北汉，太平兴国四年（979年）归宋后得宋太宗器重任代州刺史。次年（980年）辽军十万南侵雁门关，杨业率数千骑自小径绕出关北夹击辽军，大获全胜，从此辽军望见“杨”字旌旗即遁走，震慑称其为“杨无敌”。雍熙三年（986年）北伐失利，杨业提出稳健撤民之策反遭监军王侁嘲讽“君侯素号无敌，今见敌逗挠不战，得非有他志乎”！杨业悲愤明志孤军出战，约好潘美、王侁于朔州陈家谷口设伏接应；结果王侁擅自撤军，杨业血战至谷口不见一人，拊膺大恸，力竭身被数十创被俘，绝食三日殉国！',
      'Famed Northern Song frontier general (d. 986), historical model for the Yang Family Generals, who routed 100,000 Liao riders at Yanmen Pass in 980 before being abandoned at Chenjiagu in 986 and starving himself to death in captivity.',
      '正史里的“杨家将”真的像评书里那样一门孤忠吗？','《宋史·杨业传》记载：杨业战死陈家谷时，儿子杨延玉同时殉国，麾下百余将士无一生降；其子杨延昭（评书中的杨六郎）镇守河北边防二十余年令辽军不敢南下，孙杨文广亦为北宋名将——祖孙三代守边报国，正史比评书更加震撼！','The official History of Song confirms his son Yang Yanyu died beside him, his son Yang Yanzhao guarded the northern border for twenty years, and grandson Yang Wenguang continued the legacy—three real generations of frontier devotion.',
      [[980,'雁门关','以数千骑绕出雁门北口大破十万辽军','Great victory at Yanmen Pass','太平兴国五年率精骑奇袭雁门关北口夹击辽军十万，杀辽驸马萧咄李，威名“杨无敌”。','Flanked 100,000 Liao invaders outside Yanmen Pass with a few thousand horsemen, earning the title “Invincible Yang.”'],
       [986,'朔州','雍熙北伐陈家谷口血战被俘绝食殉国','Last stand at Chenjiagu (Shuozhou)','遭监军王侁逼迫孤军深入，血战至陈家谷口援兵尽撤，身被数十创被俘绝食三日殉国。','Abandoned by relief commanders at Chenjiagu, fought until wounded dozens of times and starved himself to death in captivity.'],
       [986,'太原','宋太宗痛悼削王侁官追赠太尉大同节度使','Imperial mourning & Yang legacy','宋太宗闻讯震怒追赠太尉，录用其子杨延昭等五人，杨家将忠烈永垂青史（标晋北太原）。','Emperor Taizong punished the negligent officials and elevated his sons, cementing the Yang legacy.',['986年 · 朝廷追赠录用子孙（标晋北）','986; northern Shanxi']]],
      [986,'史','陈家谷口的绝望与三日绝食：正史里比演义更悲壮的杨令公','Chenjiagu’s betrayal & three days without food: the true Yang Ye','当满身血污的杨业杀出重围赶到约定的陈家谷口，看到的却是空无一人的荒谷。他没有投降，也没有责骂逃兵，只是擦干血泪回头再战，用三日绝食把“杨无敌”三个字刻进了燕云风雪。','Reaching the rendezvous at Chenjiagu only to find his allies gone, Yang Ye turned back into the storm and chose starvation over surrender—making “Invincible Yang” eternal.',wiki('宋史/卷272')],
      ['约932年','986年']);
    life('muying','沐英','Mu Ying','ming',1344,1392,'文英 · 黔宁王 · 平云南世镇西南','Adopted son of Zhu Yuanzhang who pacified Yunnan & founded two centuries of Mu stewardship',['沐文英','黔宁王'],
      ['《明史·沐英传》',wiki('明史/卷126')],wiki('明史/卷002'),print('沐英.jpg',190,155,175,530,800),
      '沐英，字文英，濠州定远（今安徽定远）人，明太祖朱元璋义子，明初最杰出的西南开边名将与治理大家。八岁丧母流离被朱元璋夫妇收为义子，自幼熟读兵书、性格沉毅宽厚。洪武十四年（1381年）任征南右副将军随傅友德、蓝玉率三十万大军平定元梁王把匝剌瓦尔密据守的云南，战后受命留镇昆明。他在云南推行军民屯田百万亩、疏浚滇池水利、兴办学校劝课农桑、善待西南土司各族，使云南彻底融入中原版图。洪武二十五年（1392年）闻太子朱标病逝哀痛成疾卒于昆明，年仅四十八，追封黔宁王。此后沐氏子孙世镇云南长达二百六十余年，直至明亡！',
      'Adopted son of Ming founder Zhu Yuanzhang (1344–1392) who helped conquer Yunnan in 1381 and stayed in Kunming to build irrigation, schools and military farms—founding 260 years of hereditary Mu family stewardship over China’s southwest.',
      '沐氏家族为什么能世袭镇守云南整整两百六十多年？','因为沐英留镇云南后不仅平叛得力，更坚持屯田自给、兴修滇池水利、礼敬当地各族土司并推广文教，把云南治理得安稳富庶；直到南明永历末年，最后一代黔国公沐天波仍护送永历帝至缅甸殉国，真正与大明相终始！','Mu Ying’s blend of military farming, waterworks, schools and respectful relations with local chieftains anchored Yunnan so well that his descendants guarded it until the very last days of the Ming dynasty.',
      [[1377,'西宁','西征吐蕃拓边数千里封西平侯','Western campaign & Marquis of Xiping','洪武十年任征西副将军大破吐蕃诸部、拓地数千里，受封西平侯（标青甘西宁）。','Led a sweeping western expedition across the Tibetan plateau, earning the title Marquis of Xiping.',['1377年 · 征西拓边（标西宁）','1377; Qinghai frontier']],
       [1381,'昆明','随傅友德平定云南留镇昆明兴屯田','Pacifying & governing Yunnan','洪武十四年大破元梁王平定云南，旋即留镇昆明大兴屯田水利与文教，惠泽西南。','Helped conquer Yunnan in 1381 and remained in Kunming to build farms, canals and schools.'],
       [1392,'昆明','哀痛太子朱标卒于昆明追封黔宁王','Passing in Kunming & lasting legacy','闻皇太子朱标薨恸哭吐血，同年卒于云南任所，年四十八，追封黔宁王，子孙世镇云南。','Died in Kunming at forty-eight, honored as Prince of Qianning as his family guarded Yunnan for 260 years.']],
      [1381,'史','世镇云南二百六十年：大明西南边疆的奠基之功','260 years guarding Yunnan: anchoring Ming China’s southwest','明初开国功臣多陷党狱，沐英却以忠厚沉毅远镇彩云之南，用屯田、水利与书院把边疆变成了安宁家园——从洪武初年的沐英到南明末年的沐天波，沐氏一家竟陪伴大明走完了全部二百七十六年！','While court purges claimed many founders, Mu Ying turned Yunnan into a thriving homeland—his lineage faithfully serving the Ming from its dawn to its final twilight.',wiki('明史/卷126')],
      ['1344年','1392年']);

    path('大明海防、辽东督师与巨鹿血战 · 汤和、熊廷弼、卢象升与岳钟琪','Ming coastal forts, late-Ming martyrs & Yue Zhongqi (1387–1749)','汤和筑五十九座海防卫所城、熊廷弼三方布置守辽阳、卢象升巨鹿血战殉国、岳钟琪平藏定青海威震川西。','Tang He’s coastal forts, Xiong Tingbi at Liaoyang, Lu Xiangsheng’s last stand at Julu and Yue Zhongqi in Tibet & Qinghai.');
    life('tanghe','汤和','Tang He','ming',1326,1395,'鼎臣 · 信国公 · 东瓯王 · 明初海防奠基人','Ming founding general who retired gracefully & built 59 coastal anti-pirate forts',['汤鼎臣','东瓯王'],
      ['《明史·汤和传》',wiki('明史/卷126')],wiki('明史/卷003'),print('汤和.jpg',130,180,205,537,800),
      '汤和，字鼎臣，濠州钟离（今安徽凤阳）人，明朝开国六公爵之一（信国公），朱元璋同乡发小，更是最早劝朱元璋投身郭子兴红巾军的引路人。他随朱元璋南征北战，平定张士诚、方国珍与四川明夏政权，战功赫赫却始终谦抑谨慎。当朱元璋流露猜忌宿将之意时，汤和最先主动上书乞骸骨交还兵权，成为明初功臣中极少数得以善终的智者！洪武二十年（1387年）六十二岁的汤和仍奉命巡视浙江、福建沿海，规划修建了五十九座海防卫所城，组建沿海防倭水陆体系，为后来戚继光平倭打下坚实根基。洪武二十八年（1395年）病逝凤阳，追封东瓯王。',
      'Childhood friend and founding general of Zhu Yuanzhang (1326–1395) who wisely retired early to escape imperial purges and engineered fifty-nine coastal anti-pirate fortresses across Zhejiang and Fujian in 1387.',
      '汤和和朱元璋从小一起长大，为什么偏偏只有他能安然善终？','汤和比朱元璋还大两岁，却从不居功自傲；洪武十八年他敏锐觉察皇帝猜忌武将，率先主动请辞兵权回家养老——朱元璋大喜，特在凤阳为他修大宅。一份懂得急流勇退的大智慧，既保全了全家，又让他晚年得以建成大明沿海五十九城！','Reading Zhu Yuanzhang’s growing suspicion of old generals early, Tang He voluntarily surrendered his military command—preserving his family and enabling his final service fortifying China’s coast.',
      [[1352,'凤阳','邀发小朱元璋投红巾军开启大明霸业','Summoning Zhu Yuanzhang in Fengyang','早年从郭子兴起兵，写信劝诱同乡朱元璋投军，开启明朝开国伟业。','Recruited his childhood friend Zhu Yuanzhang into the Red Turban rebellion, setting Ming history in motion.'],
       [1387,'宁波','巡视浙闽沿海修筑五十九座防倭卫城','Building 59 coastal forts in Zhejiang','六十二岁奉诏巡海，于浙江宁波至温台一带选址筑城五十九座、抽丁戍守，奠定明代海防。','Surveyed the Zhejiang–Fujian coast at sixty-one to construct 59 fortified anti-pirate garrisons.'],
       [1395,'凤阳','主动解甲善终凤阳追封东瓯王','Graceful retirement & passing','晚年退居凤阳故里绝口不谈朝政，洪武二十八年善终，年七十，追封东瓯王。','Retired quietly to Fengyang away from court politics and died peacefully at sixty-nine in 1395.']],
      [1387,'史','急流勇退与五十九座海防城：开国老将的双重智慧','Stepping back in time & 59 coastal forts: Tang He’s wisdom','在明初功臣纷纷殒命胡蓝之狱的血雨腥风里，汤和既用谦退保全了性命，更在花甲之年沿着东海海岸线垒起五十九座石城，替大明守住了二百年海疆。','Escaping Ming’s bloody founder purges through quiet humility, Tang He spent his sixties fortifying China’s eastern shoreline for two centuries to come.',wiki('明史/卷126')],
      ['1326年','1395年']);
    life('xiongtingbi','熊廷弼','Xiong Tingbi','ming',1569,1625,'飞百 · 芝冈 · 辽东经略 · 三方布置策','Brilliant late-Ming Liaodong commander framed & executed by the Wei Zhongxian faction',['熊飞百','熊经略'],
      ['《明史·熊廷弼传》',wiki('明史/卷259')],wiki('明史/卷022'),print('Xiong_Tingbi.jpg',200,135,185,555,800),
      '熊廷弼，字飞百，号芝冈，湖广江夏（今湖北武汉）人，万历二十六年（1598年）进士，明末最负盛名的军事战略家，“辽东三杰”之一。1619年萨尔浒惨败、辽东崩溃之际，熊廷弼临危受命出任辽东经略，冒雪巡视前线、严明军纪、深沟高垒修筑辽阳防御体系，竟使乘胜而来的努尔哈赤一年有余不敢轻犯辽阳！后因朝中党争遭排挤去职，辽阳、沈阳旋即沦陷；明熹宗急起复其再任经略，熊廷弼提出著名的“三方布置策”（广宁陆兵、登莱天津水师、山海关重兵三路牵制），却遭巡抚王化贞掣肘致广宁兵败。天启五年（1625年）遭魏忠贤阉党罗织罪名冤杀，传首九边，举朝痛惜。',
      'Formidable late-Ming strategist (1569–1625) who stabilized Liaoyang after the 1619 Sarhu disaster and proposed the Three-Front Containment Strategy before being framed and executed by eunuch Wei Zhongxian’s faction.',
      '熊廷弼提出的“三方布置策”高明在哪里？','他看穿后金骑兵野战强、缺水师且畏两面受敌的软肋，主张以广宁步骑正面固守、登莱与天津水师渡海袭扰后金腹地、山海关重兵策应，把后金死死锁在辽东——只可惜党争内耗毁掉了这份晚明最清醒的战略蓝图！','He spotted the Jurchens’ lack of a navy and vulnerability to multi-front pressure—proposing coordinated land and maritime forces from Guangning, Shandong/Tianjin and Shanhai Pass before court factionalism ruined it.',
      [[1619,'辽阳','萨尔浒惨败后临危受命稳守辽阳','Stabilizing Liaoyang after Sarhu','出任辽东经略严军法、修濠堑、造火器，使努尔哈赤一年余不敢进犯辽阳。','Rebuilt discipline and fortifications at Liaoyang after Sarhu, halting Nurhaci’s advance for over a year.'],
       [1621,'北京','辽沈沦陷后再起献“三方布置策”','Three-Front Containment Strategy','起复再任辽东经略，提出陆守广宁、海袭辽南、重镇山海关的“三方布置策”（标京师奏议）。','Returned to propose his visionary Three-Front land-and-sea containment strategy for the northeast.'],
       [1625,'北京','遭魏忠贤阉党构陷冤杀传首九边','Framed & executed in Beijing','广宁兵败后遭魏忠贤党羽罗织“封疆失事”罪名斩于西市，传首九边，崇祯初方得昭雪。','Framed by Wei Zhongxian’s faction and executed in 1625; posthumously exonerated under Chongzhen.']],
      [1619,'史','“三方布置策”与传首九边：被党争折断的晚明长城','Three-Front Strategy & tragic execution: late Ming’s broken shield','外敌本不可怕，可怕的是前方主帅用命稳住战线，后方朝堂却忙着党同伐异。熊廷弼之死不仅折断了辽东柱石，更敲响了晚明自毁长城的警钟。','Xiong Tingbi proved Nurhaci could be held—his execution at the hands of palace factionalism marked the tragedy of a dynasty dismantling its own defenders.',wiki('明史/卷259')],
      ['1569年','1625年']);
    life('luxiangsheng','卢象升','Lu Xiangsheng','ming',1600,1639,'建斗 · 忠肃 · 天雄军 · 巨鹿殉国','Scholar-general who forged the elite Tianxiong Army & died fighting at Julu in 1639',['卢建斗','卢忠肃'],
      ['《明史·卢象升传》',wiki('明史/卷261')],wiki('明史/卷023'),print('盧象昇.jpg',100,210,315,523,800),
      '卢象升，字建斗，南直隶宜兴（今江苏宜兴）人，天启二年（1622年）进士，明末最令人敬仰的文人名将。他虽出身翰林文士，却天生神力、善射能骑，任大名知府时招募壮士练成纪律严明、所向披靡的精锐“天雄军”，与将士同食粗粝、共卧冰雪，军民爱戴。崇祯十一年（1638年）清军大举入塞逼近京畿，卢象升督天下援兵力主死战，却遭主和派杨嗣昌与总监太监高起潜处处掣肘克扣粮草兵马。崇祯十一年腊月（1639年1月），卢象升率仅存五千疲卒在河北巨鹿贾庄遭数万清军重围，身披麻衣孝服（丁父忧未除）亲挥长刀血战半日，矢尽炮竭、身中四箭三刃壮烈殉国，年仅三十九岁！',
      'Heroic late-Ming scholar-general (1600–1639) who trained the elite Tianxiong Army, shared every hardship with his soldiers, and died fighting to his last breath with 5,000 starving men against tens of thousands at Julu.',
      '卢象升在巨鹿贾庄殉国前，为什么穿着白色麻衣上阵？','当时卢象升刚逢父亲去世正在守丧，因清军压境被朝廷夺情起复督师；他身披白色孝服骑白马冲阵，既是明志“移孝作忠”，更是向全军宣告自己已抱必死决心——战后百姓找到他的遗体时，手中还紧握着卷刃的战刀！','Mourning his father when recalled to fight the invasion, he rode a white horse in white mourning hemp to signal his resolve to die in battle—villagers found his body still clutching his notched blade.',
      [[1633,'巨鹿','任大名知府组建精锐“天雄军”','Training the elite Tianxiong Army','在河北大名、巨鹿一带练就纪律严明的“天雄军”，与士兵同甘共苦，屡破流寇。','Built the disciplined Tianxiong Army in southern Hebei, sharing rations and snow with his men.'],
       [1638,'北京','清军入塞力主死战遭杨嗣昌掣肘','Defying appeasers in Beijing','崇祯十一年冬奉诏勤王，力斥主和之议，却遭兵部尚书杨嗣昌夺去精兵、绝其粮饷。','Urged resolute defense against the 1638 Qing incursion while court rivals stripped away his troops and supplies.'],
       [1639,'巨鹿','巨鹿贾庄五千残兵血战清军殉国','Heroic last stand at Julu','1639年1月于巨鹿贾庄遭清军数万重围，身被四箭三刃战死沙场，全军覆没无一降者。','Surrounded at Julu with 5,000 exhausted soldiers, fought until felled by four arrows and three blade wounds.']],
      [1639,'史','白衣白马贾庄血战：明末文人督师的铁血绝唱','White mourning robes at Julu: late Ming’s fiercest scholar-general','三十九岁的江南文士，在粮绝援断、寒冬腊月的河北巨鹿荒原上，穿着孝服挥刀冲向数倍于己的八旗铁骑，打光了明末最后一支不屈野战精锐的精气神。','On a frozen Hebei plain in January 1639, thirty-eight-year-old scholar Lu Xiangsheng led his starving men in mourning robes into immortality.',wiki('明史/卷261')],
      ['1600年','1639年']);
    life('yuezhongqi','岳钟琪','Yue Zhongqi','qing',1686,1754,'东美 · 容斋 · 岳飞二十一世孙 · 宁远大将军','Foremost Han general of Qing China & 21st-generation descendant of Yue Fei',['岳东美','威信公'],
      ['《清史稿·岳钟琪传》',wiki('清史稿/卷296')],wiki('清史稿/卷009'),print('岳钟琪像_清叶衍兰绘.png',200,25,165,579,800),
      '岳钟琪，字东美，号容斋，四川成都人（祖籍甘肃临洮），南宋名将岳飞二十一世孙，康熙、雍正、乾隆三朝威名赫赫的汉人名将。康熙五十九年（1720年）任先锋率军入藏驱逐准噶尔、安抚藏地；雍正二年（1724年）与年羹尧协同平定青海罗卜藏丹津之乱，他仅率五千精骑昼夜奔袭千里，十五日即荡平青海，封三等威信公，官至川陕总督、宁远大将军，成为清代少见位极人臣的汉族统帅。后虽遭冤狱下狱十年，乾隆十三年（1748年）六十三岁复出提督四川，轻骑单车深入大金川受降，乾隆十九年（1754年）抱病平叛卒于重庆，谥襄勤。',
      '21st-generation descendant of Yue Fei (1686–1754) and Qing China’s highest-ranking Han field commander, who marched into Lhasa in 1720, crushed the 1724 Qinghai revolt in fifteen days, and secured Jinchuan’s surrender at age sixty-two.',
      '岳钟琪作为岳飞后人，在清朝当大将军是不是很受猜忌？','确实极不容易！当年反清志士曾静甚至派人送信劝他“替先祖岳飞报仇”，岳钟琪立刻上报雍正才化险为夷；即便如此，他仍因功高遭忌被囚禁十年，却在六十三岁复出平金川时毫不计较前嫌，展现大将胸襟。','Navigating intense court sensitivity as Yue Fei’s descendant—even enduring ten years of imprisonment—he still returned at sixty-two to pacify Jinchuan without bitterness.',
      [[1720,'拉萨','康熙五十九年率先锋入藏驱逐准噶尔','Marching into Lhasa','任四川永宁协副将随军入藏，巧施招抚平定藏东、驱逐准噶尔，稳定西藏局势。','Spearheaded the 1720 expedition into Tibet, expelling Zunghar forces and stabilizing Lhasa.'],
       [1724,'西宁','五千精骑十五日平定青海罗卜藏丹津','15-day lightning campaign in Qinghai','雍正二年率五千精兵冒雪奔袭青海湖西，十五日大破叛军十余万，封威信公。','Led 5,000 cavalry through winter snow to end the Qinghai uprising in just fifteen days.'],
       [1748,'阿坝','六十三岁复出轻骑入大金川受降','Accepting Jinchuan’s surrender at 62','蒙冤出狱后受乾隆起复，仅携十三骑直入大金川营寨折服莎罗奔受降，1754年卒（标阿坝金川）。','Rode with just thirteen attendants into Jinchuan to accept surrender by sheer moral authority.']],
      [1724,'史','十五日平青海：岳飞后裔的高原奔袭传奇','Fifteen days across Qinghai: Yue Fei’s descendant in the highlands','从青藏高原的寒风到川西大金川的险碉，岳钟琪把五千精骑用出了闪电般的穿透力，更用一生起落证明了名将真正的底气在于胸中韬略与坦荡担当。','From the Tibetan plateau to Jinchuan’s mountain forts, Yue Zhongqi paired lightning cavalry maneuvers with unshakable dignity.',wiki('清史稿/卷296')],
      ['1686年','1754年']);

    path('紫光阁平疆、黑旗保台与晚清诗界革命 · 兆惠、阿桂、刘永福与黄遵宪','Qing frontier unity, Black Flags & Poetic Revolution (1758–1905)','兆惠黑水营血战平定天山南北、阿桂伊犁屯田位冠紫光阁、刘永福黑旗军抗法守台南、黄遵宪倡“我手写我口”开启诗界革命——圆满达成 50 幅交互专题里程碑！','Zhaohui at Heishui Camp, Agui in Ili & Jinchuan, Liu Yongfu’s Black Flag Army and Huang Zunxian’s Poetic Revolution—crowning our 50-map milestone!');
    life('zhaohui','兆惠','Zhaohui','qing',1708,1764,'和甫 · 一等武毅谋勇公 · 黑水营','Qing general who held Heishui Camp & unified Xinjiang under Emperor Qianlong',['乌雅兆惠','武毅谋勇公'],
      ['《清史稿·兆惠传》',wiki('清史稿/卷313')],wiki('清史稿/卷012'),print('Jaohui.jpg',155,120,170,800,796),
      '兆惠，乌雅氏，字和甫，满洲正黄旗人，清朝乾隆年间平定西北边疆的第一功臣，紫光阁功臣像前列元勋。乾隆二十至二十四年（1755—1759年）先后奉命出征平定准噶尔与大小和卓之乱。乾隆二十三年冬，兆惠仅率三千清军深入南疆叶尔羌（今新疆莎车）城外黑水（喀喇乌苏）畔，突遭敌军数万围困，断粮之际掘井得水、斩敌取铅弹反击，竟以三千孤军筑垒血战坚守整整三个月，直至次年春富德援军赶到内外夹击大破敌军，史称“黑水营之战”！随后一举平定喀什噶尔、叶尔羌，促成天山南北归入清朝版图并设伊犁将军。乾隆二十九年（1764年）卒，谥文襄。',
      'Foremost Qing frontier commander of the Xinjiang campaigns (1708–1764) who held besieged Heishui Camp near Yarkand with 3,000 troops for three winter months before uniting northern and southern Xinjiang.',
      '兆惠的“黑水营之战”为什么被乾隆帝亲笔题赞排在紫光阁功臣最前列？','三千清兵孤悬塔克拉玛干沙漠西缘、面对十倍敌军围困整整三个寒冬月，没有崩盘反而越战越勇——等援军一到便反杀平定全疆！这份绝境稳军心、定全局的胆略，堪称清代西北战史奇迹。','Cut off on the edge of the Taklamakan Desert with 3,000 men against tenfold odds for three winter months, Zhaohui kept morale unbroken until relief broke the siege and sealed Xinjiang’s unification.',
      [[1756,'伊犁','率偏师北疆突围平定准噶尔残部','Campaigns across northern Xinjiang','自伊犁血战突围、重整北疆清军，彻底平定准噶尔叛乱，稳固北疆门户。','Fought out of encirclement in Ili and pacified the Zunghar frontier in northern Xinjiang.'],
       [1758,'莎车','叶尔羌黑水营三千孤军血战坚守三月','Three-month siege of Heishui Camp','深入南疆莎车叶尔羌，以三千孤军坚守黑水营百日待援破围，平定大小和卓。','Held besieged Heishui Camp near Yarkand for three months with 3,000 men before routing enemy forces.'],
       [1760,'北京','凯旋京师乾隆亲迎绘像紫光阁前列','Ziguangge triumph in Beijing','天山南北平定后凯旋北京，乾隆亲赴郊劳并赐一等武毅谋勇公、绘像紫光阁，1764年卒。','Welcomed triumphantly in Beijing by Emperor Qianlong and honored at the head of Ziguangge Hall.']],
      [1758,'史','塔克拉玛干西缘的黑水营：奠定天山南北一统的百日血战','Heishui Camp on the desert rim: 100 days that unified Xinjiang','打开卫星地形看新疆莎车绿洲与苍茫昆仑雪山，便能真切感受当年兆惠三千孤军在万里之外坚守百日的险绝。此战奠定了此后两百六十余年天山南北一统的格局。','Viewing Yarkand oasis against the Kunlun peaks on satellite terrain reveals the stark isolation of Zhaohui’s 100-day stand that shaped modern Xinjiang.',wiki('清史稿/卷313')],
      ['1708年','1764年']);
    life('agui','阿桂','Agui','qing',1717,1797,'广庭 · 诚谋英勇公 · 紫阁元勋','Supreme Qing general & Grand Councilor who built Ili military farms and subdued Jinchuan',['章佳阿桂','紫阁元勋'],
      ['《清史稿·阿桂传》',wiki('清史稿/卷318')],wiki('清史稿/卷014'),print('Agui.jpg',175,95,180,524,800),
      '阿桂，章佳氏，字广庭，满洲正蓝旗人，乾隆朝最具战略眼光与综合才能的“出将入相”第一名臣，位列紫光阁诸次功臣像之首（“紫阁元勋”）。乾隆二十五年（1760年）平定新疆后，阿桂率先赴伊犁统筹大规模军垦屯田，彻底解决了万里西北驻军的粮饷难题，为设立伊犁将军府打下物质根基。乾隆三十八至四十一年（1773—1776年）临危受命任定西将军，面对川西大小金川险峻绝壁与坚固石碉，稳扎稳打、巧用火炮与穿插迂回，历时三年终克勒乌围与刮耳崖。回朝后入值军机处二十余年、位居首席军机大臣，极力抵制和珅擅权，嘉庆二年（1797年）善终，年八十一，谥文成。',
      'Supreme soldier-statesman of Qianlong’s reign (1717–1797), “First Hero of Ziguangge,” who organized Ili’s frontier military farms, conquered Jinchuan’s mountain fortresses, and led the Grand Council for twenty years while resisting Heshen.',
      '阿桂为什么既是乾隆朝第一战将，又是朝堂上唯一敢压制和珅的大臣？','阿桂平定新疆屯田、攻克大小金川、又多次亲赴河南黄河治理决口，军功与实干无人能及；他晚年身为首席军机大臣兼武英殿大学士，从不与和珅同流合污，连乾隆都敬重三分，堪称乾隆盛世最后的压舱石！','With unmatched victories in Xinjiang and Jinchuan plus Yellow River flood-control triumphs, Chief Grand Councilor Agui stood as the sole court pillar able to check Heshen’s corruption.',
      [[1760,'伊犁','赴伊犁兴办军垦屯田稳固新疆后勤','Pioneering Ili military farming','平疆后主持伊犁大规模屯田筑城，解决西北万里驻军粮饷难题，奠定新疆长治久安。','Directed large-scale military farming and town-building in Ili to anchor Qing rule in Xinjiang.'],
       [1776,'阿坝','任定西将军历三年攻克大小金川','Conquering Jinchuan’s mountain forts','面对川西险碉稳扎稳打，历时三年攻克勒乌围、刮耳崖，封一等诚谋英勇公（标阿坝金川）。','Overcame Sichuan’s formidable stone fortresses in 1773–1776 to earn the title First-Class Duke.'],
       [1797,'北京','领军机处二十余年抵制和珅善终','Chief Grand Councilor in Beijing','入阁领首席军机大臣逾二十年，治黄河、抑和珅，享年八十一卒，谥文成。','Led the Grand Council for over two decades, checking Heshen and managing Yellow River works until passing at eighty.']],
      [1760,'政','伊犁屯田与紫阁元勋：出将入相的盛清压舱石','Ili military farms & First Hero of Ziguangge: Qing’s steady anchor','打下疆土靠勇气，守住疆土靠制度与粮仓。阿桂在伊犁河谷开出的万顷良田，与他在金川绝壁上的坚韧、在军机处里对和珅的冷峻抵制一样，构成了一个帝国最稀缺的实干脊梁。','Winning a frontier takes courage; holding it takes grain and governance. Agui’s farms in the Ili Valley matched his battlefield grit and integrity at court.',wiki('清史稿/卷318')],
      ['1717年','1797年']);
    life('liuyongfu','刘永福','Liu Yongfu','qing',1837,1917,'渊亭 · 黑旗军统帅 · 纸桥大捷 · 誓守台南','Commander of the Black Flag Army, victor against France & defender of Tainan in 1895',['刘渊亭','黑旗将军'],
      ['《清史稿·刘永福传》',wiki('清史稿/卷463')],wiki('黑旗軍'),print('劉永福.jpg',240,305,125,518,800),
      '刘永福，原名义，字渊亭，广西钦州人（祖籍博白），清末著名反侵略民族英雄、黑旗军创始人与统帅。早年率天地会义军转战中越边境，因军旗绣北斗七星黑底而称“黑旗军”。1873年与1883年，黑旗军两度在越南河内城西纸桥设伏大破法军，先后击毙法军统帅安邺与李威利，震撼欧洲，中法战争中获清廷授记名提督，与冯子材镇南关大捷遥相呼应。1895年甲午战败、《马关条约》割让台湾之际，驻守台南的刘永福拒绝内渡，率黑旗军与台湾义民誓死抗击日军数月，粮尽弹绝方含泪离台。辛亥革命后曾任广东民团总长，1917年病逝钦州，年八十。',
      'Famed anti-colonial hero and Black Flag Army commander from Guangxi (1837–1917) who defeated French forces twice at Paper Bridge (1873, 1883) and led the desperate 1895 defense of Tainan against Japanese occupation.',
      '1895年《马关条约》割台后，刘永福在台南坚守了多久？','在清廷断绝一切接济、日军海陆夹击的绝境下，近六十岁的刘永福率黑旗军与台湾乡勇依托八卦山、嘉义、台南顽强苦战整整四个多月，直到弹尽粮绝、台南城破前夕才被迫离台——至今台南仍保留纪念他的“黑旗军”史迹！','Cut off from mainland aid, nearly sixty-year-old Liu and Taiwanese volunteers fought invading Japanese forces for over four months across central and southern Taiwan until ammunition and food ran dry.',
      [[1883,'钦州','统黑旗军纸桥大捷斩法将李威利','Paper Bridge victory over France','自广西钦州起兵转战中越边疆，1883年纸桥设伏大破法军、阵斩主帅李威利（标钦州故里）。','Led the Black Flag Army from Guangxi to crush French troops at Paper Bridge in 1883.',['1883年 · 纸桥破法（标钦州）','1883; Guangxi–Vietnam border']],
       [1895,'台南','甲午割台拒不内渡率黑旗军血守台南','Defending Tainan in 1895','《马关条约》后驻守台南誓与台湾共存亡，粮尽援绝仍孤军抗击日军四个多月。','Refused to abandon Taiwan in 1895, leading Black Flag troops and local militia in four months of fierce resistance.'],
       [1917,'钦州','辛亥保境安民八十高龄病逝钦州','Final years in Qinzhou','晚年居钦州三宣堂仍心系国难，民国六年病逝，年八十。','Passed away at eighty in his Qinzhou residence in 1917, revered across China and Taiwan.']],
      [1895,'史','从纸桥斩法将到孤守台南：黑旗军不屈的近代脊梁','From Paper Bridge to Tainan: the unyielding Black Flag Army','一杆黑底七星旗，既在1883年的越南纸桥打碎了法军不可战胜的神话，又在1895年的台南城下守住了中华民族宁折不弯的尊严。','A single black seven-star banner shattered colonial arrogance at Paper Bridge in 1883 and upheld national dignity in besieged Tainan in 1895.',wiki('清史稿/卷463')],
      ['1837年','1917年']);
    life('huangzunxian','黄遵宪','Huang Zunxian','qing',1848,1905,'公度 · 人境庐主人 · 诗界革命旗手','Late-Qing diplomat, reformer & pioneer of the “Poetic Revolution”',['黄公度','人境庐'],
      ['《清史稿·文苑传》',wiki('清史稿/卷464')],wiki('日本國志'),print('Huang_Zun_Xian.jpg',220,25,305,670,800),
      '黄遵宪，字公度，广东嘉应州（今广东梅州）人，晚清最富世界眼光的杰出诗人、外交家与维新政治家，被梁启超推为“诗界革命”第一旗手。少年即提出振聋发聩的“我手写我口，古岂能拘牵”，打破传统旧诗束缚，将轮船、电报、议院、甲午海战与海外见闻尽数写入雄浑诗篇。历任清廷驻日本参赞、驻美国旧金山总领事（力争保护华工权益）、驻英国参赞、驻新加坡总领事，潜心十年撰成四十卷《日本国志》，成为戊戌变法最重要的制度参考书！1897年署湖南按察使，在长沙大力推行新政、创办时务学堂与保卫局。戊戌政变后归隐梅州“人境庐”，1905年卒，留《人境庐诗草》传世。',
      'Visionary late-Qing diplomat, reformer and pioneer of China’s Poetic Revolution (1848–1905), who served in Tokyo, San Francisco, London and Singapore, wrote the influential Treatises on Japan, and declared “My hand writes what my mouth speaks.”',
      '黄遵宪的“我手写我口”怎样改变了中国诗歌？','过去旧诗动辄只许用唐宋典故，连“火车”“电报”“总统”都不敢入诗；黄遵宪却用古典诗体大胆书写美国总统选举、樱花盛开、甲午平壤悲歌与海外华工血泪，直接开启了从古典诗词迈向现代新文学的桥梁！','Defying centuries of archaic diction, he boldly wrote classical verse about steamships, telegraphs, U.S. elections and overseas Chinese laborers—bridging classical poetry and modern Chinese literature.',
      [[1877,'梅州','出使日本十年著《日本国志》启维新','Diplomacy in Tokyo & Treatises on Japan','随何如璋出使日本任参赞，历十年成《日本国志》四十卷，后驻旧金山力护华工（标故里梅州）。','Served as diplomat in Tokyo and San Francisco, authoring the landmark 40-juan Treatises on Japan.',['1877年 · 梅州出使启维新','1877; from Meizhou']],
       [1897,'长沙','署湖南按察使在长沙办时务学堂新政','Hunan New Policies in Changsha','与陈宝箴、谭嗣同、梁启超在长沙共推湖南新政，设时务学堂、南学会与近代警政保卫局。','Co-led Hunan’s bold 1897 reforms in Changsha alongside Tan Sitong and Liang Qichao.'],
       [1905,'梅州','归隐梅州人境庐传《人境庐诗草》','Final years at Renjinglu in Meizhou','戊戌政变后放归梅州“人境庐”，与梁启超论诗倡新声，1905年卒，圆满收官青衫舆图50幅专题大关！','Retired to his Meizhou studio to refine his revolutionary verse before passing in 1905.']],
      [1897,'文','“我手写我口”与《日本国志》：50 幅专题里程碑的近代新声','My hand writes what my mouth speaks: crowning our 50-map milestone','从两千年前周文王羑里演易、薛仁贵三箭定天山，到晚清黄遵宪放眼全球写下“我手写我口”，青衫舆图在 648 位青史人物与整整 50 幅交互专题舆图里，完整串联起了中华文明的万里山河与不息文脉！','From King Wen and Xue Rengui to Huang Zunxian’s global vision, Qingshan Atlas now spans 648 lives and 50 interactive special maps across China’s living landscape!',wiki('清史稿/卷464')],
      ['1848年','1905年']);
  }


  const chapterYear=id=>Number(id.slice(id.indexOf('-')+1));
  for(const path of v.paths){
    path.keys.sort((a,b)=>chapterYear(a)-chapterYear(b));
    const pair=[path.keys[0],path.keys.at(-1)].map(key=>{
      const r=v.readings.find(item=>item.person+'-'+item.year===key);
      const p=window.ATLAS_LORE_DATA.PERSON_PROFILES.find(item=>item.key===r.person);
      return {key,caption:p.zh+' · '+r.siteHint,captionEn:p.en+' · '+(r.period?.[1]||(r.year<0?-r.year+' BCE':r.year)),summary:r.body,summaryEn:r.bodyEn,url:r.url};
    });
    v.parallels.push({title:path.title,en:path.en,notes:pair});
  }
})();
