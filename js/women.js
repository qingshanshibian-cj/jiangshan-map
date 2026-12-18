// VIII. Dates in the map index can mark transmission, an office or a family event.
// Keep those distinctions visible in both the route and the standalone reader.
(() => {
  const v=window.ATLAS_WOMEN={
    bios:[],paths:[],parallels:[],contexts:{},comparisons:{},
    comparisonHeading:['从原文看史料','Reading the evidence'],
    volumeNote:['古人画像为后世想象，秋瑾为照片。地标也指向家世、官署或作品传诵地，连线仅示阅读顺序。','Earlier portraits are later renditions. Qiu Jin appears in a photograph. Pins include family events, offices and reception. Lines indicate reading order.']
  };
  const wiki=title=>'https://zh.wikisource.org/wiki/'+title;
  const han=wiki('後漢書/卷84'), brother=wiki('後漢書/卷47'), east=wiki('東征賦_(班昭)');
  const cai='https://www.zgqx.gov.cn/qx/c00350/pc/content/content_1900780841802219520.html';
  const lament=wiki('悲憤詩_(蔡琰)'), tang=wiki('新唐書/卷076'), stone=wiki('大唐故昭容上官氏銘');
  const court=wiki('全唐詩/卷005'), shu=wiki('全唐詩/卷803'), xue='https://www.aisixiang.com/data/84966.html';
  const li=wiki('金石錄後序_(李清照)'), zhu=wiki('斷腸詞'), study='https://journal.scu.edu.cn/info/1109/14831.htm';
  const preface='https://www.shidianguji.com/mid-page/7566753199740583986';
  const lake=wiki('柳如是集'), changshu='https://www.changshu.gov.cn/zgcs/c100289/201404/df438a4d9a5549aaa174f91705a17a70.shtml';
  const qiu='https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/4808793.html', journal=wiki('中國女報發刊詞');
  const capital=wiki('滿江紅_(秋瑾)'), sea=wiki('黃海舟中日人索句並見日俄戰爭地圖');
  function bio(person,lead,url,bio,bioEn,question,note,noteEn,extraUrl,dates){
    v.bios.push({person,lead,url,bio,bioEn,question,note,noteEn,extraUrl,dates});
  }
  bio('banzhao','《后汉书》卷八十四',han,
    '班昭字惠班，扶风安陵人。兄长班固去世时，《汉书》还有表、志未竟。和帝令她到东观续修，后来宫中尊她为曹大家。她也为远在西域的班超写过奏疏。到晚年随儿子东行，她把路上所见的城郭、农田和旧迹一一写进赋里。',
    'Ban Zhao continued the Han history after Ban Gu died, taught at court and petitioned for Ban Chao’s return. Her eastern journey brings fields and ruins into a family tradition of historical writing.',
    '永初七年从何而来？','《东征赋》开篇自署年次。出行有明文，生卒年各家推算有别。','The rhapsody dates the journey itself. Estimates of her lifespan vary.',east,['东汉 · 生卒年有异说','Eastern Han · dates disputed']);
  bio('caiyan','《后汉书》董祀妻传',han,
    '蔡琰字文姬，陈留圉人，父亲蔡邕以文章、书法闻名。她通音律，早年嫁卫仲道，夫亡归家，汉末战乱中被掳，在南匈奴生下两个孩子。曹操遣使赎回她，后嫁董祀。史传还记下了她凭记忆重写散失的家藏典籍的经历。',
    'Cai Yan, known as Wenji, was a musician and poet. Taken captive in the late Han wars, she had two children before being ransomed. Her biography also describes the recovery of family books from memory.',
    '能复原归汉路线吗？','本传说兴平中被掳、在胡中十二年。地方资料系归期于207年，途经何处仍难确定。','The biography gives a reign period and twelve years away. A local account suggests 207. The path remains uncertain.',cai,['东汉末 · 生卒失考','Late Eastern Han · dates unknown']);
  bio('shangguanwaner','《新唐书》上官昭容传',tang,
    '上官婉儿是上官仪的孙女，幼年随母入掖廷。武周时掌诏命，唐中宗时为昭容。宫宴上，她既要代不同身份的人作诗，又要评定群臣诗作的高下。唐隆政变中遇害，葬于咸阳。传世诗和出土墓志，让我们得以从正史之外读她。',
    'Shangguan Wan’er drafted edicts under Wu Zetian. At Zhongzong’s court she composed poems for others and ranked submissions. She died in the coup of 710 and was buried at Xianyang.',
    '两种史料如何写她？','墓志表彰墓主，史传追论得失。两者可以互校，尤其要留意叙述者替谁说话。','Compare the commemorative aims of an epitaph with the later historical account.',stone);
  bio('xuetao','《全唐诗》卷八百三',shu,
    '薛涛字洪度，随父入蜀，曾在西川幕府宴席上赋诗，有女校书之称。她送朋友远行，也把自己的旧诗写在红笺上寄给诗友。晚年居浣花溪，制小笺。读她的诗，视野可以从一夜寒霜，转到筹边楼八扇窗外的西川。',
    'Xue Tao wrote in Sichuan’s provincial circles and later lived by Huanhua Creek. Her poems move from private exchanges on coloured paper to military affairs seen from a tower.',
    '寄诗能证实会面吗？','诗题能说明投赠对象。关于薛涛的年龄以及她与元稹的交游，研究者意见不一。','The title identifies the recipient. Her dates and the circumstances of their acquaintance remain debated.',xue,['中唐 · 生卒年有异说','Mid-Tang · dates disputed']);
  v.bios.push(window.ATLAS_NANSONG.bios.find(b=>b.person==='liqingzhao'));
  bio('zhushuzhen','《断肠词》',zhu,
    '朱淑真，宋代诗人、词人，籍贯有钱塘、海宁等说。她写春光将尽，常从人的一个小动作落笔，倚遍阑干，放下帘子，直到深夜挑灯。魏仲恭在序里说，旅店中有人传诵她的作品。这些陌生读者，也进入了她的文学史。',
    'Song poet Zhu Shuzhen traced passing seasons in gestures at a railing, curtain or lamp. A preface recalls her work circulating among travellers in Wulin. Her origins and dates remain uncertain.',
    '为什么只有一个地标？','按魏仲恭序的通行系年标1182年。武林是序中传诵地，不能借此确定她当年在世、到访或写词。','1182 dates the preface in the chronology used here. Wulin marks reception only.',study,['宋代 · 生卒失考','Song · dates unknown']);
  bio('liurushi','常熟市地方人物志',changshu,
    '柳如是名隐，亦名是，人称河东君。她在杭州写《湖上草》，以柳隐如是署名。庚辰冬，她到常熟半野堂拜访钱谦益，赠诗后引来一组唱和。两人后来结为夫妇。南京易手，她又经历了明清之际江南士人的离散与抉择。',
    'Liu Rushi signed her lake poems Liu Yin Rushi. A winter visit to Qian Qianyi in Changshu prompted an exchange of verse. They later married and experienced the fall of Ming Nanjing.',
    '哪一次到访可以定年？','赠诗题中有庚辰仲冬和半野堂，可据此把这次来访系于1640年。','Her dedicatory poem names the hall and the winter of the gengchen year, 1640.',lake);
  bio('qiujin','新华社 · 秋瑾',qiu,
    '秋瑾字竞雄，号鉴湖女侠，浙江绍兴人。居北京时，她在词中写下对自身处境的追问。1904年东渡日本求学，投身革命。回国后在上海创办《中国女报》，又在绍兴主持大通学堂。1907年七月，她在绍兴轩亭口就义。',
    'Qiu Jin left for Japan in 1904, joined the revolutionary movement and later founded a journal in Shanghai. She headed the Datong School in Shaoxing, where she was executed in 1907.',
    '她想让谁读报？','发刊词把读者直接称作同胞。诗词中寻求的知音，到报纸上成为可以彼此发声的读者。','The editorial addresses fellow women directly, turning the search for a confidant into an appeal to readers.',journal);

  let route;
  function path(title,en,body,bodyEn){
    route={title,en,body,bodyEn,keys:[]};
    v.paths.push(route);
  }
  function stop(person,year,siteHint,context,kind,title,en,body,bodyEn,lead,url,extraUrl){
    const key=person+'-'+year;
    window.ATLAS_READINGS.push({person,year,siteHint,kind,title,en,body,bodyEn,lead,url,extraUrl,reference:true});
    route.keys.push(key);
    v.contexts[key]=context.split('|');
    return key;
  }
  function pair(title,en,body,bodyEn,...quotes){
    v.parallels.push({title,en,body,bodyEn,quotes:quotes.map(([key,caption,quote,url])=>({key,caption,quote,url}))});
  }
  function compare(key,title,en,...rows){
    v.comparisons[key]={title,en,layers:rows.map(([label,labelEn,url,body,bodyEn])=>({label,labelEn,url,body,bodyEn}))};
  }

  path('班昭 · 东行','Ban Zhao','从洛阳出发。先看一部没写完的史书和一个还没回家的人，再随班昭的车走到长垣。','Leave Luoyang with an unfinished history and a missing brother in mind. Follow Ban Zhao east to Changyuan.');
  stop('banzhao',92,'洛阳','班固卒年|Death of Ban Gu','史','东观里未完的八表','Unfinished tables',
    '读纪传时，我们跟着一个人走。翻到表，同一年并列着许多人的官职和封爵。班固死后，班昭奉命到东观接续这项工作。把散在各传里的事放回同一行，本身就是一种历史判断。92年标记班固去世，续书另有过程。',
    'A table sets many careers beside one another. Ban Zhao continued this unfinished work at the Eastern Pavilion. The date marks her brother’s death, not completion.','《后汉书》曹世叔妻传',han);
  const petition=stop('banzhao',102,'洛阳','班超归年|Return of Ban Chao','政','一封请求换防的家书','A case for recall',
    '班昭请朝廷召还兄长，先说头发、手脚、听力，再写边地一旦有变，老将的气力能否应付。她把亲人的担心写成了朝廷必须回答的用人问题。永元十四年八月班超抵洛阳，九月去世。此处以归年收束这段请归经过。',
    'Ban Zhao describes her brother’s failing senses before asking how he could meet a crisis. He arrived in the eighth lunar month and died in the ninth.','《后汉书》班超传',brother);
  const eastward=stop('banzhao',113,'长垣','永初七年|Yongchu 7','文','东征赋','Rhapsody on travelling east',
    '把赋中的动词圈出来，先是宿、过、食，到了长垣却变成察、睹、问。眼前只有荆棘，居民仍在谈论子路。班昭问一个地方怎样记住故人，答案藏在一座已经看不出模样的城里。地图取长垣一站，沿路诸地可在全文里找。',
    'Lodging, passing and eating give way to looking and asking. Among thorns at Changyuan, local memory restores Zilu to a vanished town.','《文选》卷九',east);
  pair('谁在路上','Who travels?','一封疏数离别，一篇赋记启程。距离在家人之间有了两种量法。','One text counts years apart, the other marks departure.',
    [petition,'班昭 · 请兄归疏','骨肉生离，不复相识。',brother],[eastward,'班昭 · 《东征赋》','乃举趾而升舆兮，夕予宿乎偃师。',east]);
  compare(eastward,'给旅程定年','Dating the journey',['赋首','Opening',east,'开头点出年号、年次和孟春。','The opening gives the reign year and season.'],['本传','Biography',han,'本传重在续史、授学。具体宿处要回到赋里找。','The biography centres on learning. The rhapsody supplies the stops.']);

  path('蔡文姬 · 归与别','Cai Wenji','三枚地标分别指家事、籍贯和朝廷。读到诗的最后四行，请留意谁在喊，谁捂住了耳朵。','Three pins mark family, origin and court. Listen for the child and the mother at the close of the poem.');
  stop('caiyan',192,'长安','父事|Family history','史','一家藏书的前史','Before the loss',
    '父亲蔡邕在长安下狱而死。许多年后，曹操问起家里旧藏，蔡文姬用两个量词回答。家中原有四千许卷，如今记得四百余篇。卷和篇所指不同，这两数不能直接相除。她用记忆替散失的书留下了另一份目录。',
    'Her father died in prison. Later she counted the library in scrolls and her memories in pieces. These different units cannot yield a survival rate.','杞县人物资料与《后汉书》',cai,han);
  const capture=stop('caiyan',195,'陈留','约年 · 籍贯|Approximate · native place','史','十二年从何算起','Counting twelve years',
    '传记把被掳放在兴平年间，又说她在胡中十二年，生了两个孩子。兴平有两年，记载也没列出沿途驿站。本页取末年作阅读坐标。把地图退到陈留，能确认的是家族从哪里来，至于她在哪里与家人失散，仍需存疑。',
    'The account gives the Xingping era and twelve years in captivity. The pin locates her family county. The place of capture is unknown.','《后汉书》董祀妻传',han);
  const returnHome=stop('caiyan',207,'许县','归期约年 · 作年未详|Approximate return · poem undated','诗','悲愤诗·其二','Poem of sorrow II',
    '诗里先听见边马、孤雁、琴筝。声音越来越近，最后是孩子喊母亲。前半首的她一夜不能安睡，后半首却要主动掩耳。回乡和失去孩子发生在同一刻，读到这里，题目里的“悲”才有了两头。这里收《后汉书》所载骚体一首的全文。',
    'Horses, a goose and strings draw the ear closer until a child cries out. Homecoming and separation occupy the same instant. This is the complete second poem as transmitted.','《后汉书》所载《悲愤诗》',lament);
  pair('传记里的二子','Two children','传记用三个字交代一次生育经历，诗却把告别的几步路写得很长。','The brief record expands into a prolonged farewell.',
    [capture,'《后汉书》董祀妻传','生二子。',han],[returnHome,'蔡琰 · 《悲愤诗·其二》','儿呼母兮啼失声，我掩耳兮不忍听。',lament]);
  compare(returnHome,'归期怎样推得','Dating the return',['传记纪时','Biography',han,'兴平中和十二年给出大致范围。','The era and duration give a range.'],['地方记述','Local account',cai,'杞县资料取207年。许县仅示当时朝廷所在，诗中没有这处落款。','A local account uses 207. Xu locates the court only.']);

  path('上官婉儿 · 宫词','Shangguan Wan’er','从洛阳的册命到长安的诗席，再到咸阳地下的一方石头。三种文字里，谁有权替谁说话？','An appointment, a court poem and a buried inscription. Whose voice speaks in each?');
  const rank=stop('shangguanwaner',705,'洛阳','神龙元年|Shenlong 1','政','谁在替朝廷执笔','Writing for the court',
    '中宗复位时，上官婉儿已经熟悉掌诏的工作。诏书用皇帝的口吻发布，措辞却要经过执笔者。读《新唐书》，再看她在宫宴上同时代几个人赋诗的记载，便能理解在不同身份之间转换口吻是怎样一种本领。',
    'The imperial voice depended on a drafter. Accounts of writing court poems for several patrons offer a glimpse of the same verbal skill.','《新唐书》上官昭容传',tang);
  stop('shangguanwaner',709,'长安','起复之年 · 诗未系年|Recall · poem undated','诗','彩书怨','A letter of longing',
    '她在母丧中被起复。借这一年读一首没有确切作年的诗。洞庭在南，蓟北在北，第三联只用奏曲和封书两个动作就越过了这段距离。等到信封好了，写信人却说没有别的意思。越是轻轻带过，分居的年月越显得长。',
    'The year marks her recall during mourning. A southern melody and a letter north span a great distance. The writer’s closing understatement makes the separation feel longer.','《全唐诗》卷五',court,'https://www.aisixiang.com/data/97671.html');
  const tomb=stop('shangguanwaner',710,'咸阳','墓葬地|Burial site','史','洪渎原的第二份传记','A second life in stone',
    '唐隆政变中，上官婉儿在长安被杀。墓志末尾把安葬地写到雍州咸阳县茂道乡洪渎原。一个人生命最后的政治选择，在墓志与史书里有不同笔法。先核对可以落在地图上的乡名，再读两种评价，分歧就更容易看清。',
    'She died in Chang’an. The epitaph names her burial ground at Hongdu. Start with the place, then compare the political judgements.','《大唐故昭容上官氏铭》',stone);
  pair('官称与职掌','Rank and duty','墓志写名位，史书写实际经手的文字，两者各回答一个问题。','Office and daily responsibilities answer different questions.',
    [rank,'《新唐书》上官昭容传','自通天以来，内掌诏命，掞丽可观。',tang],[tomb,'《大唐故昭容上官氏铭》','神龙元年，册为昭容。',stone]);
  compare(tomb,'怎样读墓志','Reading an epitaph',['墓志','Epitaph',stone,'墓志强调她对立储的态度，带有褒扬墓主的用意。','The epitaph praises her position on the succession.'],['史传','History',tang,'列传写她起草遗制，又写她持诏草自明。两段都值得细读。','The history describes her drafting and later producing a testamentary edict.']);

  path('薛涛 · 蜀中','Xue Tao','一首送人，一首寄诗，一首在高楼上提醒边将。听她怎样随收信人的变化调换语气。','A friend, a fellow poet and frontier commanders. Hear the address change with each audience.');
  const farewell=stop('xuetao',785,'成都','韦皋镇蜀起年 · 诗未系年|Start of Wei Gao’s tenure · poem undated','诗','送友人','Sending off a friend',
    '韦皋镇蜀后，薛涛出入幕府。这首诗没有点明送谁，也没有交代渡口。第一句的霜落在近处的芦苇上，第二句寒月下连山色也辨不清。到第三句忽然发问，朋友才刚动身，心里的梦已经走过千里关塞。',
    'Frost is close on the reeds, while mountains merge under the moon. A sudden question lets a dream outpace the traveller. Neither the friend nor the landing is named.','《全唐诗》卷八百三',shu);
  const letter=stop('xuetao',809,'梓州','元稹使蜀年 · 寄诗未系年|Yuan’s mission · poem undated','诗','寄旧诗与元微之','Sending old poems to Yuan Zhen',
    '首联把人人都会的声调和自己独知的风光分开。接着她给了两个例子，月下花色偏暗，雨里柳枝低垂。旁人眼里的缺憾，正是她要挑出来写的地方。末联才把旧稿打开，读者也像刚刚接到一叠红笺。',
    'Flowers lose brilliance at night and willow branches bend in rain. The poet claims an eye for these subtleties before opening her old manuscripts.','《全唐诗》卷八百三',shu);
  const tower=stop('xuetao',831,'成都','作年一说|One proposed date','诗','筹边楼','The frontier tower',
    '前两句视线从窗边的云鸟一下铺到西川四十州。第三句突然叫住诸将，提醒他们不要贪取羌人的马。站得高本来可以夸耀眼界，薛涛却把看得远变成了责任。最后那个“见”字，接住了全诗的转折。',
    'From birds at the windows to a whole province, the view expands. A warning to the generals turns the privilege of seeing far into a responsibility.','《全唐诗》卷八百三',shu,'https://m.guwendao.net/shiwenv_3270eed7700b.aspx');
  pair('远近之间','Near and far','写友人，远方进入梦里。写将领，远方就在窗外。','Distance enters a dream in one poem and fills a window in another.',
    [farewell,'薛涛 · 《送友人》','谁言千里自今夕，离梦杳如关塞长。',shu],[tower,'薛涛 · 《筹边楼》','诸将莫贪羌族马，最高层处见边头。',shu]);
  compare(letter,'寄诗与会面','Correspondence and meetings',['诗题','Title',shu,'元微之即元稹。诗题有收件人，未写投递地。','The title names Yuan Zhen but gives no delivery address.'],['研究综述','Research survey',xue,'梓州标记东川治所。两人交游细节有异说，不据此画出薛涛赴约的路线。','Zizhou marks the circuit seat. The meeting remains disputed.']);

  path('宋代词心 · 书与人','Books and readers','一艘船上，李清照盘算怎样保住书卷。半个世纪后，武林旅店里又有人念起朱淑真的词。书和人，谁走得更远？','Li Qingzhao weighs what to save on a boat. Decades later travellers recite Zhu Shuzhen in Wulin. Which travels farther, a book or its author?');
  const books=stop('liqingzhao',1129,'池阳','所记事件年|Event recalled later','文','金石录后序','Afterword to the Catalogue of Inscriptions',
    '船靠在池阳。赵明诚上岸，李清照隔着水问，万一城里有急事怎么办？回答中排出了辎重、衣被、书册卷轴、古器的先后，最后还留下一类要自己抱着走的宗器。重读这段对话，她记得的还有岸上那个人穿的葛衣和回头时的眼神。',
    'From the boat Li asks what to do in danger. Her husband ranks baggage, bedding, books and antiquities, keeping ancestral objects for last. She remembers his clothes and gaze as clearly as the list.','李清照《金石录后序》',li);
  stop('liqingzhao',1130,'温州','建炎四年前后|Around 1130','旅','海路上只剩几个动词','A sea passage in a few verbs',
    '把后序里章安、温、越、衢四个名字顺次找出来。前文点书画器物，动辄数以千计，这里赶路却只剩几个短句。行朝不断移动，收藏者也在移动。沿途读到一件东西被寄放时，不妨回头找一找，后来还有没有它的下落。',
    'Trace Zhangan, Wen, Yue and Qu in the afterword. Thousands of objects give way to a few rapid verbs as the court and the collector move.','《金石录后序》',li);
  const lyric=stop('zhushuzhen',1182,'武林','序年 · 传诵地 · 词未系年|Preface and reception · lyrics undated','诗','谒金门·春已半','Spring half gone',
    '“遍”字把倚阑干写成了一个漫长的过程。下片天气这样好，帘子却始终不卷，莺燕得了整座院子的春光。再读《减字木兰花》，开头五个“独”从行走一直排到躺下。两首词都用日常动作量时间。魏序只说武林有人传诵，具体篇名未详。',
    'One lyric measures time by every stretch of railing, the other by five repetitions of “alone”. The preface records circulation in Wulin without identifying these particular lyrics.','《断肠词》',zhu);
  pair('保存与散失','Holding on','一人把聚散写成常理，一人把春光关在帘外。两篇都在写人怎样面对留不住的东西。','One writer reflects on loss, the other leaves the curtain down as spring passes.',
    [books,'李清照 · 《金石录后序》','有聚必有散，乃理之常。',li],[lyric,'朱淑真 · 《谒金门·春已半》','满院落花帘不卷。断肠芳草远。',zhu]);
  compare(lyric,'一枚地标的来历','Why just one pin?',['魏序引文','Preface quoted in a catalogue',preface,'丁丙书志引魏序，提到武林旅邸的传诵者。','Ding Bing quotes the preface on readers at inns in Wulin.'],['年代考证','Chronology',study,'据淳熙九年序的考订，这一年只能标文献，不能用来补出生卒年。','This chronology dates the document and leaves her lifespan open.']);

  path('柳如是 · 湖上','Liu Rushi','杭州的春天，虞山的冬天，南京城易手的那一年。从她给作品署的名字读起。','Spring at West Lake, winter at Yushan and the fall of Nanjing. Begin with the name she signed.');
  const spring=stop('liurushi',1639,'西湖','诗集题年|Collection date','诗','上巳','Third day of the third month',
    '上巳有水边游春的风俗。桃花、游女还在眼前，下一联却只听见楼上的筝，闻见树间的兰香。一个“晚”、一个“迟”，把热闹的节日慢慢拖进黄昏。末句还有一道帘子，留着等人卷起。西湖取自诗集背景，无法精确到哪座楼。',
    'Peach blossom and walkers yield to zither music and orchid fragrance. Two words for lateness draw a spring gathering into dusk. The collection suggests West Lake, not a particular pavilion.','《柳如是集》湖上草',lake);
  const hall=stop('liurushi',1640,'常熟','庚辰仲冬|Winter 1640','史','半野堂的第一轮唱和','An exchange at Banye Hall',
    '从长长的诗题里就能读出时令、主人、地点和赠答的方向。柳如是先向牧翁钱谦益赠诗，钱谦益次韵奉答，程嘉燧也加入唱和。把目录当作座次表来读，可以看见她如何以一首诗发起一场江南文人的谈话。',
    'Her title identifies season, host, hall and recipient. Qian answered using her rhymes and Cheng Jiasui joined in. Read the contents as a record of a conversation she began.','《柳如是集》庚辰仲冬诸作',lake);
  stop('liurushi',1645,'南京','南明弘光元年|Hongguang 1','史','南京城里的去留','Staying in Nanjing',
    '南京易手，钱谦益降清。常熟地方资料记载，后来钱谦益北行，柳如是留在南京，又回常熟。把这几步和半野堂那一场唱和放在一起看，曾经同押一个韵的两个人，面对易代却各有去留。',
    'After Qian submitted to the Qing he went north. A local account places Liu in Nanjing and later back in Changshu. Their routes diverged.','常熟市地方人物志',changshu);
  pair('谁在署名','Signing a name','两处都能找到“如是”。从西湖到虞山，她把名字写在作品旁边。','The name Rushi links the collection to the presentation poem.',
    [spring,'《湖上草》署名','柳隐如是著',lake],[hall,'半野堂赠诗题下','河东柳是字如是',lake]);
  compare(hall,'从诗题读出年份','Dating a visit',['诗集','Collection',lake,'庚辰仲冬是赠诗题中的原有信息。','The poem’s title gives the cyclical year and season.'],['人物志','Local biography',changshu,'访友、唱和与成婚各有先后，应分别处理。','The visit, exchange and marriage are distinct events.']);

  path('秋瑾 · 海上','Qiu Jin','从北京的中秋读到黄海舟中的战图，再翻开上海出版的《中国女报》。她要找的知音越来越多。','A Beijing festival, a war map at sea and a new journal in Shanghai trace a widening audience.');
  const moon=stop('qiujin',1903,'北京','通行系年|Conventional date','诗','满江红·小住京华','Mid-autumn in the capital',
    '菊花开得正好，词人偏在中秋想起浙江。换片处最值得出声读，先说“列”，再说“烈”，同音换字。前一个字问社会把自己排在哪里，后一个字由自己衡量胸中的志气。末尾寻知音的问句，把读者也拉进了这场对话。',
    'At the stanza break two homophones turn social rank into inward ardour. The closing search for someone who understands draws the reader into the question.','秋瑾《满江红》',capital);
  const chart=stop('qiujin',1905,'黄海','系年有异说 · 海域示意|Date debated · approximate sea area','诗','黄海舟中日人索句并见日俄战争地图','A war map at sea',
    '在这张地图上读另一张地图。诗的第二联把纸上颜色的变化，紧挨着江山化作灰烬的想象。开头是“只身”，到第三联已经在盼“群才”。一个在船上看图的人，渐渐把问题交给了所有可能行动的人。海上位置依题意示意。',
    'A change of colour on a map becomes an imagined landscape in ashes. The solitary traveller calls for many people to act. The title gives a sea, not a ship’s coordinates.','秋瑾黄海舟中诗',sea);
  const paper=stop('qiujin',1907,'上海','创刊地|Place of publication','文','中国女报发刊词','Opening editorial',
    '上海创刊号开篇先谈黑暗，接着追问身在危险中却不知道危险会怎样。到后面，作者转身向同胞姊妹呼告。把这篇文章接在两首诗之后读，词中苦寻的知音，已经成为一群能读报、写作、回应她的女性。她同年在绍兴就义。',
    'The first issue opens with the danger of being unaware of danger, then directly addresses women readers. The confidant sought in verse becomes a reading public. Qiu died in Shaoxing that year.','《中国女报》创刊号',journal);
  pair('知音与同胞','Finding an audience','从问句到呼告，文体换了，读者也从想象中的一个人变成了许多人。','A question turns into a collective appeal.',
    [moon,'秋瑾 · 《满江红·小住京华》','莽红尘，何处觅知音？青衫湿！',capital],[paper,'秋瑾 · 《中国女报发刊词》','吾愿与同胞共勉之！',journal]);
  compare(chart,'题目能定位到哪里','What does the title locate?',['诗题','Poem',sea,'诗题写黄海、舟中和战图，没有港名与经纬度。','The title gives the Yellow Sea but no port or coordinates.'],['系年一说','Dating the poem','https://cndo.cn/library/chapter/279380/301.html','此处取1905年说，题名、系年均有异说。','This reading follows the 1905 dating. Titles and dates vary.'],['生平资料','Biography',qiu,'1904年初次东渡是生平节点。不能据初渡时间断定每首海上诗的作年。','Her departure in 1904 cannot date every poem written at sea.']);
})();
