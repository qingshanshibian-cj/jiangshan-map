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
    const stops=events.map(([year,place,titleZh,titleEn,descZh,descEn])=>{
      const [ancientEn,lon,lat]=places[place];
      const eventOnly=(key==='jikang'&&year===255)||(key==='simayan'&&year===280)||(key==='fanye'&&year===420);
      const skipInbound=key==='faxian'&&year===412;
      return {year,eventOnly,skipInbound,ancientZh:place,ancientEn,coord:[lon,lat],titleZh,titleEn,descZh,descEn};
    });
    window.ATLAS_LORE_DATA.PERSON_PROFILES.push({key,zh,en,dynastyKey,span,courtesyZh,courtesyEn,aliases,tokens:[zh],stops});
    v.bios.push({person:key,lead,url,extraUrl,bio,bioEn,question,note,noteEn,dates});
    v.portraits[key]=portrait;
    const [year,kind,title,english,context,contextEn,body,bodyEn,workSource]=chapter;
    const siteHint=stops.find(s=>s.year===year).ancientZh;
    v.readings.push({person:key,year,kind,title,en:english,body,bodyEn,lead,siteHint,reference:true,url:workSource?wiki(workSource):url,extraUrl:workSource?url:extraUrl});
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

  for(const path of v.paths){
    path.keys.sort((a,b)=>Number(a.split('-')[1])-Number(b.split('-')[1]));
    const pair=[path.keys[0],path.keys.at(-1)].map(key=>{
      const r=v.readings.find(item=>item.person+'-'+item.year===key);
      const p=window.ATLAS_LORE_DATA.PERSON_PROFILES.find(item=>item.key===r.person);
      return {key,caption:p.zh+' · '+r.siteHint,captionEn:p.en+' · '+r.year,summary:r.body,summaryEn:r.bodyEn,url:r.url};
    });
    v.parallels.push({title:path.title,en:path.en,notes:pair});
  }
})();
