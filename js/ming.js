// Volume 06. Year keys are unique within this volume. A pin may mark a
// jurisdiction or a return port, so keep its qualifier with the chapter.
(() => {
  const wiki=page=>'https://zh.wikisource.org/wiki/'+page;
  const history=n=>wiki('明史/卷'+n);
  const diary=page=>wiki('徐霞客遊記/'+page);
  const stele='https://data.fjdsfzw.org.cn/upload/Annals/2011/%E7%A6%8F%E5%B7%9E%E5%B8%82%E5%BF%97%28%E7%AC%AC8%E5%86%8C%29/epub/ops/657.htm';
  const annals=wiki('王文成公全書_(四部叢刊本)/卷第三十二');
  const port='https://www.fuzhou.gov.cn/zgfzzt/lswhmcgwh/zwgk/ztzl/bhqy/202009/t20200910_3494490.htm';
  const voyage='https://www.cinnet.cn/zh-hans/node/119';
  const qian=wiki('徐霞客傳');
  const verse='https://www.ccdi.gov.cn/lswh/wenhua/wenyuan/202111/t20211102_253609_m.html';
  const zhu='zhuyuanzhang',di='zhudi',he='zhenghe',yu='yuqian',wang='wangyangming',zhang='zhangjuzheng',xu='xuxiake';
  const v=window.ATLAS_MING={
    comparisonHeading:['两份材料怎么读','Comparing sources'],
    volumeNote:['图中标明各站所指。任区、归港和归葬地各有含义，年份按史籍纪年标示。','Pins distinguish jurisdictions, return ports and burial places. Years follow the historical chronology.'],
    bios:[],paths:[],parallels:[],contexts:{},eras:{},comparisons:{}
  };
  function bio(person,lead,url,bio,bioEn,question,note,noteEn,extraUrl,dates){
    v.bios.push({person,lead,url,bio,bioEn,question,note,noteEn,extraUrl,dates});
  }
  bio(zhu,'《明史·太祖本纪》',history(1),
    '朱元璋，濠州钟离人。投郭子兴军后渡江，占集庆，改为应天府。他在这里延揽文士、筹措粮饷，西向与陈友谅争夺长江中游，东向与张士诚争夺江南。洪武元年在应天即帝位，十二年后又把中书省的政务分归六部。',
    'Zhu Yuanzhang made Jiqing his base, competed with Chen Youliang and Zhang Shicheng along the Yangtze, and founded the Ming there in 1368. In 1380 he divided the central secretariat’s business among six ministries.',
    '开国那天还有丞相吗？','即位时李善长、徐达分任左右丞相。读到洪武十三年废相，才能看出开国制度也在变。','Li Shanchang and Xu Da were chancellors at the accession. The office survived until 1380.',history(2));
  bio(di,'《明史·成祖本纪》',history(5),
    '朱棣，明太祖第四子，受封燕王，驻守北平。建文朝削藩，他以靖难为名起兵，攻入南京后即帝位。永乐年间，他派遣郑和等出海，又多次北征。晚年迁都北京，昔日的藩邸所在遂成为朝廷处理全国政务的中心。',
    'Zhu Di, fourth son of the Ming founder, was Prince of Yan at Beiping. He seized Nanjing, sponsored maritime expeditions, campaigned in the north and made Beijing his capital.',
    '登基和改元隔了多久？','朱棣在1402年即位，诏以次年为永乐元年。图中沿用建文四年标出政权交替。','He took the throne in 1402. The Yongle era began in 1403.',history(5));
  bio(he,'《明史·郑和传》',history(304),
    '郑和，云南人，早年在燕王府供职。永乐、宣德间，他与王景弘等统领舟师，先后七次奉使海外。使团携带诏书和赏赐，船队往返于东南沿海和印度洋诸港。他们在长乐留下的石碑还记下海上行程中常被略去的一段时间，即停船等风。',
    'Zheng He served the Prince of Yan and led seven maritime missions with colleagues including Wang Jinghong. Their inscription at Changle records the wait for the winds that carried them into overseas waters.',
    '船队返航能确定郑和的卒地吗？','《明史》本传没有交代确切卒地。古里病逝为一种说法，1433年的南京标记只指船队。','The biography does not name his place of death. Calicut is one account. The 1433 pin refers to the fleet.',voyage,['约1371—约1433','c. 1371–c. 1433']);
  bio(yu,'《明史·于谦传》',history(170),
    '于谦，字廷益，钱塘人。任巡抚时往来河南、山西，访父老、查仓储，提出青黄不接时借粮、秋后偿还的办法。土木之变后，他以兵部尚书主持京师防务。英宗复位后被杀，成化年间恢复官职，朝廷遣官祭告。',
    'Yu Qian of Qiantang inspected grain stores in Henan and Shanxi and proposed spring loans repayable after harvest. He directed the defence of Beijing in 1449 and was executed after Yingzong returned to power.',
    '谁可以不偿还春粮？','传中所录正统六年奏疏特别提到年老患病及贫困无力偿还者。免还条件是读懂这项提议的关键。','The 1441 proposal allowed relief for the old and ill and for those too poor to repay.',history(170));
  bio(wang,'《明史·王守仁传》',history(195),
    '王守仁，字伯安，余姚人，学者称阳明先生。因上疏营救言官被贬龙场，在贵州讲学，后任庐陵知县。巡抚南赣期间遇宁王朱宸濠起兵，与伍文定等收复南昌。晚年在越地授徒，围绕致良知展开讲学。',
    'Wang Shouren, known as Yangming, taught in Guizhou after his demotion, governed Luling and helped retake Nanchang during the Prince of Ning’s revolt. He later taught in the Shaoxing region.',
    '年谱和本传各留下了什么？','年谱侧重师友问答和为学次第，本传详记官职和事功。对照两者，能看到同一年被怎样取舍。','The chronology follows his intellectual development, while the official biography foregrounds service and appointments.',annals);
  bio(zhang,'《明史·张居正传》',history(213),
    '张居正，字叔大，湖广江陵人。隆庆年间入阁，神宗即位后任首辅。他从公文的办理期限入手整顿官场，支持丈量田亩，推动各地归并赋役。身后朝廷追究其用权与家产，江陵的亲属也卷入清算。',
    'Zhang Juzheng of Jiangling led the Grand Secretariat under the young Wanli emperor. He enforced deadlines and promoted land surveys and consolidated levies. His family faced an inquiry after his death.',
    '清丈与一条鞭法有何区别？','前者要弄清田地数目，后者改变税役怎样归并、分摊和征收。两项工作相互关联，州县执行又各有差异。','A survey measured land. The Single Whip changed how obligations were grouped, apportioned and collected.',history(78));
  bio(xu,'钱谦益《徐霞客传》',qian,
    '徐弘祖，号霞客，江阴人。他以日记记录行途，写过天台山的天气、黄山的石罅和腾越的泉眼。沿途问路、雇伴、折返也都写进日记。晚年远游西南，病后返乡。今天循着这些记录，还能分辨哪些路是他亲自走过，哪些消息得自当地人。',
    'Xu Hongzu, known as Xiake, was born in Jiangyin. His diaries record weather, rock fissures, springs, false turns and conversations with guides. His last long journey took him to southwest China.',
    '天台山是这天的出发地吗？','开篇把出发地点写得很清楚，徐霞客从宁海西门出城，天台山是此行目的地。','The opening entry starts at Ninghai’s west gate. Mount Tiantai was the destination.',diary('遊天台山日記'));

  const byYear=new Map();
  function register(r,era,siteHint,context){
    const {person,year}=r;
    r.siteHint=siteHint;
    const key=person+'-'+year;
    byYear.set(year,key);
    v.contexts[key]=context;
    v.eras[year]=era;
  }
  function chapter(person,year,era,siteHint,context,kind,title,en,body,bodyEn,lead,url){
    const r={person,year,kind,title,en,body,bodyEn,lead,url};
    window.ATLAS_READINGS.push(r);
    register(r,era,siteHint,context);
  }
  function existing(person,year,era,siteHint,context,lead,url){
    const r=window.ATLAS_READINGS.find(r=>r.person===person&&r.year===year);
    if(url)Object.assign(r,{lead,url});
    register(r,era,siteHint,context);
  }
  chapter(zhu,1356,'元至正十六年','集庆',['城名更替','Renamed city'],'史','集庆城里的第一批新官','A new administration at Jiqing',
    '占领集庆后，朱元璋改集庆路为应天府。紧接着，本纪列出夏煜、孙炎、杨宪等被延揽者，又记安葬守城殉职的元臣福寿。把招人办事和旌表旧臣放在一起读，可以看出新主如何向城中士民表明对官员的期待。',
    'After renaming Jiqing, Zhu recruited local talent and honoured Fushou, who died defending the city for the Yuan. Together these acts sent a signal about service and loyalty.','《明史》卷一',history(1));
  chapter(zhu,1363,'元至正二十三年','鄱阳湖',['战区示意','Battle area'],'史','从洪都之围读鄱阳湖','Why the fleet entered Lake Poyang',
    '陈友谅围攻洪都，朱元璋从下游赶来增援。顺着赣江向北看，洪都的水路经鄱阳湖通往长江。两军在康郎山一带相遇，后来又争夺出湖通道。陈友谅死于突围之际，地图上的一个点只能代表战局中的一段。',
    'Chen Youliang besieged Hongdu. Zhu came upstream to relieve it. The fleets met near Kanglang, then contested the lake outlet. Chen died during the breakout.','《明史》卷一',history(1));
  chapter(zhu,1368,'洪武元年','应天',['即位地','Accession'],'政','新王朝的第一份任命','Appointments at the founding',
    '正月，朱元璋在应天南郊祭天地，即皇帝位，定国号为明，建元洪武。当天的记载接着写立皇后、立皇太子、任左右丞相。朝代更替落到这份名单上，一边安排皇位继承，一边把日常政务交给具体的人。',
    'At Yingtian Zhu proclaimed the Ming and the Hongwu era. The annals immediately name an empress, an heir and two chancellors, setting out both succession and government.','《明史》卷二',history(2));
  existing(zhu,1380,'洪武十三年','应天',['中央政制','Central government'],'《明史·职官志一》',history(72));
  chapter(di,1399,'建文元年','北平',['起兵地','Rising'],'史','谁把起兵称为靖难','Who named the campaign?',
    '建文朝陆续削夺诸王权力，燕王朱棣在北平起兵，以清除朝中奸臣为号召。本纪写到他自行设置官属，给军队取名靖难。这个名称表达了燕王一方对行动的解释，读史时还要看朝廷为何削藩。',
    'As the court curtailed princely power, Zhu Di rose at Beiping. He appointed officers and named the campaign Jingnan, framing his challenge as a rescue of the dynasty.','《明史》卷五',history(5));
  chapter(di,1402,'建文四年','应天',['入城与即位','Accession'],'史','金川门开，年号怎样写','A gate opens and a calendar changes',
    '谷王与李景隆等开金川门迎燕军，朱棣随后即位。他下诏把当年改记为洪武三十五年，明年才是永乐元年。同一件事若在书里遇到建文四年、洪武三十五年两种纪年，都可以回到地图的1402年。',
    'After the gates opened, Zhu Di took the throne. His decree redesignated Jianwen 4 as Hongwu 35. Both refer to 1402. Yongle 1 followed in 1403.','《明史》卷五',history(5));
  existing(di,1421,'永乐十九年','京师',['诏令生效','Change takes effect'],'《明史·成祖本纪三》',history(7));
  existing(he,1405,'永乐三年','刘家港',['首航集结港','First voyage'],'《明史·郑和传》',history(304));
  chapter(he,1431,'宣德六年','长乐',['驻泊立碑','Inscription site'],'旅','船停在长乐，等什么风','Waiting at Changle',
    '在长乐南山，郑和、王景弘等人留下了一张写在石头上的航程表。前六次出使已经有了结果，写到第七次，笔锋停在了等候北风出海的当下。奉命、到港、开洋，分属旅途的不同阶段，也解释了为什么史书和石碑的年份有时相差一年。',
    'The Changle inscription recounts six completed missions. Its seventh entry pauses in the present, waiting for northerly winds. An order, arrival at port and departure could fall in different years.','《天妃之神灵应记》',stele);
  chapter(he,1433,'宣德八年','南京',['船队归程','Fleet return'],'旅','最后一航，谁回到了南京','The fleet and the admiral',
    '宣德八年，第七次远航的船队归国。沿航线回到南京，可以追问两个问题。船队何时回来，郑和本人又在哪里去世？《明史》本传把七次出使合在一起回顾，未详载卒地。古里病逝见于后来的年表，图上不据此绘制个人最后一程。',
    'The fleet returned in 1433. The official biography surveys seven voyages without specifying where Zheng He died. A later chronology names Calicut. This pin marks the fleet alone.','中国航海学会郑和年表',voyage);
  chapter(yu,1430,'宣德五年','开封',['巡抚任区，诗年未定','Posting, poem undated'],'诗','入京','To the capital',
    '宣德五年，于谦出任河南、山西巡抚。诗里先列出绢帕、蘑菇和线香，这些寻常物产一旦成了进京送礼的负担，百姓就要受累。后两句忽然把视线移到衣袖，袖中只带清风。结尾写闾阎，想的仍是留在地方上的人。此处以任职年串读，诗的确切写年和落笔处待考。',
    'Yu took up his provincial post in 1430. Silk, mushrooms and incense become burdens when exacted as gifts. The empty sleeves turn the reader back to ordinary households. The poem’s date and place are uncertain.','于谦《入京》',verse);
  existing(yu,1449,'正统十四年','北京',['留京决策','Council in Beijing'],'《明史·于谦传》',history(170));
  chapter(yu,1457,'天顺元年','北京',['复辟后遇害','After the restoration'],'史','复位之后的两道记录','Two records of the restoration',
    '英宗复位后，于谦、王文被下狱，随后被杀并籍没家产。本纪把姓名和处置写在一行，列传却把叙述停在皇帝犹豫的那一刻，记下徐有贞怎样劝说。前者帮助排定先后，后者提供史家对这次清算的解释。',
    'After Yingzong’s restoration, Yu Qian and Wang Wen were imprisoned and executed. The annals give the sequence. Yu’s biography adds the emperor’s hesitation and an account of Xu Youzhen’s intervention.','《明史·英宗后纪》',history(12));
  existing(wang,1508,'正德三年','龙场',['年谱系年','Chronology'],'《王文成公全书》年谱',annals);
  chapter(wang,1510,'正德五年','庐陵',['知县任所','County office'],'政','新知县先问什么','A magistrate’s first questions',
    '从龙场到庐陵，年谱里的问答换了对象。王守仁到任先询问里役，了解各乡贫富和负担。面对积压的诉讼，他选里正、三老到申明亭劝解。年谱着力写劝导的成效，却没有留下逐案的判牍，不能据此算出结案数。',
    'At Luling Wang asked about village labour burdens and selected local elders to mediate disputes. His chronology praises the results but gives no docket from which to count cases.','《王文成公全书》年谱',annals);
  chapter(wang,1519,'正德十四年','南昌',['收复城池','City retaken'],'史','三十五日里的两处战场','Two places in thirty-five days',
    '宁王朱宸濠从南昌出兵，下游安庆告急。王守仁与吉安知府伍文定等先收复南昌。宁王折返，双方又在湖区交战，朱宸濠被俘。本传所谓三十五日概括了前后战事。若只看南昌城的图钉，就会漏掉安庆与湖面的距离。',
    'As the Prince of Ning moved towards Anqing, Wang and Wu Wending recovered Nanchang. The prince turned back and was captured after fighting on the lake. The biography’s thirty-five days cover the wider campaign.','《明史·王守仁传》',history(195));
  existing(zhang,1573,'万历元年','北京',['考核政令','Review of orders']);
  existing(zhang,1581,'万历九年','北京',['推广年','Wider adoption'],'《明史·食货志》',history(78));
  chapter(zhang,1582,'万历十年','江陵',['归葬地','Burial place'],'史','从京城的辍朝到江陵的家产','From honours to confiscation',
    '张居正去世，朝廷为之辍朝，赐祭。把地图移回故乡江陵，接下来要读的是家属的遭际。两年后朝廷派人查抄张家。身后的荣典和清算先后落在同一家族身上，也提醒我们将对个人权力的评价与赋役制度的沿革分开查证。',
    'The court suspended audiences in mourning. Two years later investigators descended on the Zhang household. Jiangling marks the family and burial place. The fortunes of the family and the history of taxation require different evidence.','《明史·张居正传》',history(213));
  existing(xu,1613,'万历四十一年','天台山',['目的地，起自宁海','From Ninghai'],'《游天台山日记》',diary('遊天台山日記'));
  chapter(xu,1618,'万历四十六年','黄山',['重游','Return visit'],'旅','天都与莲花，山路听谁的','Whose path up Huangshan?',
    '庵僧说天都近却无路，莲花可登却路远。徐霞客偏要去天都。接下来的日记先写脚下流石，又写同行的澄源侧身寻路。等走到莲花峰一带，梯子又成了关键。山峰在远处看似并肩，翻过一页，才知道人怎样靠同伴和工具走到高处。',
    'A monk described Tiandu as near but pathless and Lotus as accessible but distant. Xu chose Tiandu. Loose stones, his companion Chengyuan and later a ladder make distance a matter of footing and help.','《后游黄山日记》',diary('後遊黃山日記'));
  existing(xu,1639,'崇祯十二年','腾越',['腾越一带','Tengyue area'],'《滇游日记九》',diary('滇遊日記九'));
  Object.assign(window.ATLAS_READINGS.find(r=>r.person===xu&&r.year===1639),{
    body:'到打鹰山，徐霞客先看颜色，再掂轻重，又把石头表面的小孔比作蜂房。读到热水塘，他改用水流辨方位，分清冷泉从哪里来，热水又在哪里冒出。今天可从火山地貌和地热活动理解这些现象，日记本身保存的是手、眼可以检验的细节。',
    bodyEn:'At Daying Mountain Xu noted colour, weight and honeycomb cavities. At the springs he traced cold streams and hot outlets. Volcanism and geothermal heat are modern interpretations of his observations.'
  });

  const key=y=>byYear.get(y);
  function route(title,en,body,bodyEn,years,topic,topicEn,pair,comment,commentEn){
    v.paths.push({title,en,body,bodyEn,keys:years.map(key)});
    const quotes=pair.map(([y,caption,quote,url])=>({key:key(y),caption,quote,url}));
    v.parallels.push({title:topic,en:topicEn,quotes,body:comment,bodyEn:commentEn});
  }
  route('应天开国','Founding the Ming','从集庆到应天，沿江看一座城怎样成为都城，再看朝廷怎样分配政务。','Follow a renamed city into the capital and its new administration.',[1356,1363,1368,1380],
    '丞相的任与罢','Appointing and abolishing chancellors',[
      [1368,'《明史》卷二','以李善长、徐达为左、右丞相。',history(2)],
      [1380,'《明史》卷七十二','自洪武十三年罢丞相不设，析中书省之政归六部。',history(72)]],
    '第一段点出两个人的名字，第二段列出六个衙门。把两段相隔的十二年标在同一座城里，就能看清权力交接。','The first record names two men. Twelve years later the second names six ministries in the same city.');
  route('南北两京','Two capitals','从北平南下南京，再循迁都诏回望北京。留意同一座城在不同年份的称呼。','Travel south from Beiping, then back north to Beijing. Watch the names change.',[1399,1402,1421],
    '两次写到明年','Two decisions for the next year',[
      [1402,'《明史》卷五','今年以洪武三十五年为纪，明年为永乐元年。',history(5)],
      [1421,'《明史》卷七','诏自明年改京师为南京，北京为京师。',history(7)]],
    '前一份诏令决定如何记年，后一份决定如何称呼两京。迁都诏颁于永乐十八年，地图取次年生效的时间。','One decree sets the calendar, the other names the capitals. The 1420 decree took effect in 1421.');
  route('海上候风','Winds and voyages','从刘家港读首次远航，再转到第七次的长乐与南京。三站跨越二十八年，不能连作一次航程。','From the first departure to the last return, these stops span 28 years and several voyages.',[1405,1431,1433],
    '出海前的停顿','The pause before sailing',[
      [1405,'《明史·郑和传》','自苏州刘家河泛海至福建，复自福建五虎门扬帆，首达占城。',history(304)],
      [1431,'长乐《天妃之神灵应记》','驻泊兹港，等候朔风开洋。',stele]],
    '传记用地名串起水路。碑文从停船者的角度补上等风的时间。两段所记航次不同。','The biography lists places. The inscription captures time spent waiting on a later expedition.');
  route('于谦守京','Yu Qian and Beijing','从河南山西的地方政务，读到京师守御与英宗复位。','Follow Yu from provincial administration to the defence of Beijing and the restoration.',[1430,1449,1457],
    '清风与仓粮','Empty sleeves and granaries',[
      [1430,'于谦 · 《入京》','绢帕蘑菇与线香，本资民用反为殃。清风两袖朝天去，免得闾阎话短长。',verse],
      [1430,'《明史·于谦传》载正统六年疏','俟秋成偿官，而免其老疾及贫不能偿者。',history(170)]],
    '诗从百姓要送出的东西写起，奏疏则问谁还不起粮。两篇串读巡抚任内的民生问题，奏疏作于1441年。','The poem asks what households give up. The 1441 memorial asks who can afford repayment.');
  route('县衙与内阁','County and court','由龙场、庐陵、南昌到北京与江陵。沿着王守仁和张居正两代人的仕途，追问政令如何落到地方。','Read local government and central orders across the careers of Wang and Zhang.',[1508,1510,1519,1573,1581,1582],
    '一县的负担怎样算','Counting obligations',[
      [1510,'《王文成公全书》年谱','莅任初，首询里役，察各乡贫富奸良之实而低昂之。',annals],
      [1581,'《明史·食货志》','一条鞭法者，总括一州县之赋役，量地计丁，丁粮毕输于官。',history(78)]],
    '年谱从一个新任知县的询问写起，食货志从一州县的赋役总额写起。两者相隔七十一年，反映了不同层次的治理。','Seventy-one years separate a magistrate’s questions from a description of county-wide assessment.');
  route('霞客问路','Xu on foot','天台、黄山、腾越，三段日记各取一个观察角度，依次看天气、山路与石头。','Read the weather, a mountain path and a rock in three separate diaries.',[1613,1618,1639],
    '从抬头到俯身','From skyline to stone',[
      [1613,'《游天台山日记》','自宁海出西门。云散日朗，人意山光，俱有喜态。',diary('遊天台山日記')],
      [1639,'《滇游日记九》','山顶之石色赭赤而质轻浮，状如蜂房。',diary('滇遊日記九')]],
    '先把人的心情和整座山写在一起，二十六年后又把目光缩到一块石头的孔隙。日记中两种尺度可以并存。','One entry takes in a whole mountain. Twenty-six years later another focuses on the pores of a stone.');

  function compare(year,title,en,...layers){
    v.comparisons[key(year)]={title,en,layers:layers.map(([label,labelEn,url,body,bodyEn])=>({label,labelEn,url,body,bodyEn}))};
  }
  compare(1380,'开国就没有丞相吗？','Was the office always absent?',
    ['《明史》卷二','Ming History 2',history(2),'洪武元年即位条可查左右丞相的姓名。','The accession entry names both chancellors.'],
    ['《明史》卷七十二','Ming History 72',history(72),'职官志交代废相之后，六部尚书负责政务，殿阁大学士起初承担顾问之职。','The institutional history distinguishes ministers from the early advisory grand secretaries.']);
  compare(1421,'皇帝在哪里登基？','Where did Zhu Di become emperor?',
    ['《明史》卷五','Ming History 5',history(5),'金川门、奉天殿连读，1402年的即位发生在南京。','The Jinchuan Gate and the throne hall locate the 1402 accession in Nanjing.'],
    ['《明史》卷七','Ming History 7',history(7),'迁都诏里的明年指1421年。把即位与迁都分列，便能看出两者相隔十九年。','The relocation took effect in 1421, nineteen years after the accession.']);
  compare(1431,'第七航从哪年算起？','When did the seventh mission begin?',
    ['《明史》卷三〇四','Ming History 304',history(304),'宣德五年六月，朝廷再次命郑和、王景弘出使。','The court renewed its orders in the sixth month of 1430.'],
    ['长乐碑及福州文物资料','Fuzhou heritage record',port,'宣德六年立碑，记录奉命后驻舟长乐的阶段。','The 1431 inscription records a later stage at Changle.']);
  compare(1457,'处决与平反','Execution and rehabilitation',
    ['《明史》卷十二','Ming History 12',history(12),'天顺元年正月丁亥条记处死于谦、王文，籍没家产。','The annals date the executions and confiscations to the first month of Tianshun.'],
    ['《明史》卷一七〇','Ming History 170',history(170),'列传继续追叙其子申冤和朝廷复官赐祭，时间延伸到成化年间。','The biography follows the son’s petition and restoration of honours under Chenghua.']);
  compare(1510,'一行官历能装下什么？','What fits in a résumé?',
    ['《明史》卷一九五','Ming History 195',history(195),'本传从龙场写到升任庐陵知县，很快又转入京官履历。','The official account moves quickly from Luling to metropolitan posts.'],
    ['《王文成公全书》年谱','Chronology of Wang',annals,'年谱留下里役、诉讼和申明亭等细节，说明知县怎样借助乡里长者调解。','The chronology describes elders mediating disputes at a village pavilion.']);
  compare(1581,'考成与征税怎样区分？','Who was being assessed?',
    ['《明史》卷二一三','Ming History 213',history(213),'考成法追问官员何时办完一件事。','Administrative review concerned officials and their deadlines.'],
    ['《明史》卷七十八','Ming History 78',history(78),'一条鞭法讨论百姓承担的赋役。食货志还记嘉靖年间曾反复推行和停办。','The Single Whip concerned taxpayers. Earlier trials had repeatedly started and stopped.']);
  compare(1618,'谁在山里指路？','Who helped on the mountain?',
    ['《后游黄山日记》','Second Huangshan diary',diary('後遊黃山日記'),'山路难行处，日记反复写到澄源寻找落脚点、扶助同行。','Xu names Chengyuan as a companion who sought footholds and helped him climb.'],
    ['钱谦益《徐霞客传》','Biography by Qian Qianyi',qian,'传记从一生远游刻画霞客，日记还能让我们看见某一天身边的具体人物。','The biography spans a lifetime. The diary preserves the people present on one day.']);
  window.ATLAS_CONNECTIONS.push({
    who:[di,he],year:1405,kind:'奉使',title:'永乐三年遣使西洋',
    body:'朱棣命郑和、王景弘等出使。刘家港标示船队出发，皇帝并未随船远航。',
    en:'Zhu Di commissioned Zheng He and Wang Jinghong. Liujiagang marks the fleet’s departure. The emperor did not sail with it.',url:history(304)
  });
})();
