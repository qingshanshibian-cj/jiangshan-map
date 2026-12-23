// Maps use regional markers and separately sourced episodes, not interpolated tracks.
// Row: site, associated profile, source, Chinese and English account.
window.ATLAS_TRANSITION=(()=>{
  const wiki='https://zh.wikisource.org/wiki/';
  const sources={
    ...Object.fromEntries([21,22,23,24,120,250,259,274,275,309].map(n=>[n,['《明史》卷'+n,'Ming history '+n,wiki+'明史/卷'+n]])),
    ...Object.fromEntries([1,2,3,4,218,234,237,474].map(n=>['q'+n,['《清史稿》卷'+n,'Qing history '+n,wiki+'清史稿/卷'+n]])),
    west:['《明史纪事本末》卷七十七','Ming annals 77',wiki+'明史紀事本末/卷77'],
    letter:['《小腆纪年》卷七','Xiaotian jinian 7',wiki+'小腆紀年/卷07'],
    reply:['史可法《复多尔衮书》','Shi’s reply',wiki+'復多爾袞書']
  };
  const places={
    fu:['抚顺','Fushun',123.91,41.87],sar:['萨尔浒','Sarhu',124.1,41.88],kai:['开原','Kaiyuan',124.03,42.61],
    kuan:['宽甸','Kuandian',124.78,40.73],qhe:['清河堡','Qinghe',124.13,41.39],liao:['辽阳','Liaoyang',123.17,41.27],
    shen:['沈阳','Shenyang',123.46,41.8],muk:['盛京','Mukden',123.46,41.8],zhen:['镇江堡','Zhenjiang',124.4,40.13],
    guang:['广宁','Guangning',121.79,41.6],pass:['山海关','Shanhai Pass',119.76,40.01],ning:['宁远','Ningyuan',120.71,40.62],
    jin:['锦州','Jinzhou',121.13,41.12],song:['松山','Songshan',121.13,41.04],da:['大凌河','Dalinghe',121.36,41.17],
    pi:['皮岛','Pidao',124.33,39.5],twin:['双岛','Shuangdao',121.16,38.86],isle:['觉华岛','Juehua',120.81,40.49],
    xi:['西安','Xi’an',108.94,34.26],ty:['太原','Taiyuan',112.55,37.87],datong:['大同','Datong',113.3,40.09],
    bei:['北京','Beijing',116.4,39.92],coal:['煤山','Coal Hill',116.397,39.926],pu:['浦口','Pukou',118.71,32.1],
    nan:['南京','Nanjing',118.82,32.04],yang:['扬州','Yangzhou',119.43,32.4],cheng:['成都','Chengdu',104.07,30.66],
    chong:['重庆','Chongqing',106.58,29.56],tong:['通州','Tongzhou',116.66,39.91],yong:['永平府','Yongping',118.89,39.89],
    meng:['孟津','Mengjin',112.44,34.86],ling:['灵宝','Lingbao',110.89,34.52]
  };
  const liaodong=[
    [1619,'四路出师，三路战败','Four columns, three defeats',[
      ['liao','yanghao',259,'明军经略杨镐在辽阳调度四路人马，目标是后金腹地。以下按不同方向分读，四路各有主将。','Yang Hao directed four independent columns from Liaoyang.'],
      ['sar','nurhaci','q1','西路杜松由抚顺出，在萨尔浒一带遭努尔哈赤集中兵力攻击。战场部分区域今在大伙房水库一带。','Nurhaci concentrated against Du Song near present Dahuofang Reservoir.'],
      ['kai','yanghao',259,'北路马林从开原出发，后在尚间崖一带败北。此处标出发方向。','Ma Lin departed from Kaiyuan and was defeated near Shangjianya.'],
      ['kuan','yanghao',259,'东南路刘綎由宽甸方向出兵，另有朝鲜军参战。这一路在别处遭到截击。','Liu Ting advanced from Kuandian with Korean support and was intercepted elsewhere.'],
      ['qhe','yanghao',259,'南路李如柏经鸦鹘关趋清河，奉令撤回。图示进军方向，不能把这一路也计算为在萨尔浒覆没。','Li Rubai advanced towards Qinghe and withdrew on orders.']]],
    [1621,'辽沈失守与东江海路','Lost cities and a maritime base',[
      ['shen','nurhaci',259,'天启元年三月，后金军攻克沈阳。明军出城迎战失利，城防随之瓦解。','In month three the Later Jin captured Shenyang.'],
      ['liao','nurhaci','q1','辽阳接着失守。努尔哈赤把都城迁到这里，直到1625年才迁往沈阳。','Liaoyang became the capital until the move to Shenyang in 1625.'],
      ['zhen','maowenlong',259,'毛文龙由海路袭取鸭绿江边的镇江堡。沿海作战给明军留下另一条进入辽东的途径。','Mao raided a fort on the Yalu by sea.'],
      ['pi','maowenlong',259,'后续发展 · 毛文龙后来以皮岛为基地经营东江。将设镇与此前的袭击分开看。','Later development · Mao established his Dongjiang base on Pidao.']]],
    [1626,'关外为何要守宁远','Holding Ningyuan',[
      ['pass','sunchengzong',250,'回看天启初年，孙承宗出镇山海关。宁远设防的争论，关系到明军要把防线推到离关门多远。','Earlier, Sun debated how far to hold the line beyond Shanhai Pass.'],
      ['ning','yuanchonghuan',259,'天启六年正月，袁崇焕等据城抵御后金军，凭城炮击，努尔哈赤撤围。孙承宗此前已离任。','Yuan and his fellow defenders repelled the siege. Sun had already left office.'],
      ['isle','nurhaci','q1','近海的觉华岛却遭后金军攻击。城池守住了，岛上的人员和粮储遭受损失。','The nearby island and its stores suffered despite the successful city defence.']]],
    [1629,'一路入塞，一路勤王','A way around the line',[
      ['twin','maowenlong',259,'六月，袁崇焕在双岛处死毛文龙。此处按旅顺附近概示。','Yuan executed Mao at Shuangdao in month six. Approximate site.'],
      ['ning','yuanchonghuan',259,'同年秋冬，后金军绕过宁锦防区，从更西面的长城关口进入。袁崇焕率军驰援京师。','Later Jin forces bypassed Ningyuan and Jinzhou. Yuan rode west to the capital.'],
      ['bei','huangtaiji','q2','皇太极兵临北京，明军在城外迎战。北京告警与宁远失守是两件不同的事，此时宁远仍在明军手中。','Hong Taiji reached Beijing while Ningyuan remained in Ming hands.']]],
    [1631,'大凌河之围','The siege of Dalinghe',[
      ['da','zudashou','q234','筑城期间遭围，外援屡挫，祖大寿在粮尽后出降。','Zu submitted when the besieged garrison ran out of provisions.'],
      ['jin','dorgon','q218','多尔衮等曾试图借祖大寿返锦州之机袭城，未能取城。祖大寿此后继续为明守锦州。','An attempt to seize Jinzhou failed. Zu continued defending it for the Ming.']]],
    [1641,'松锦之战 · 两次围困','Songshan and Jinzhou',[
      ['jin','zudashou','q234','1641年，锦州仍被围困。祖大寿所部等候来自南方的援军。','In 1641 the Jinzhou garrison waited for relief from the south.'],
      ['song','hongchengchou','q237','洪承畴率各镇援军到松山一带。大军失利后，他退入松山堡，援军也成了守军。','After a defeat, Hong’s relief army became a besieged garrison.'],
      ['ning','wusangui','q474','吴三桂参加援锦，败后撤走。宁远仍是明军在辽西的重要据点。','Wu withdrew. Ningyuan remained a Ming stronghold.']]],
    [1642,'松山先破，锦州后降','Capture and surrender',[
      ['song','hongchengchou','q3','二月，松山被攻破，洪承畴被俘。被俘与随后降清要分开读。','Month two · Hong was captured. His submission followed.'],
      ['jin','zudashou','q3','三月，祖大寿率部出降。两城的结局不同，不能合写成两将同日被俘。','Month three · Zu surrendered with the Jinzhou garrison.'],
      ['ning','wusangui','q474','清军占领松锦以后，吴三桂仍守宁远。到甲申年，守军才撤向山海关。','Wu held Ningyuan until the withdrawal of 1644.']]]
  ];
  Object.assign(places,{
    fen:['汾州','Fenzhou',111.77,37.27],ping:['平阳府','Pingyang',111.52,36.08],
    qi:['北京南郊','Southern altar',116.41,39.88],wu:['武英殿','Wuying Hall',116.39,39.91],
    fuzhou:['涪州','Fuling',107.39,29.7]
  });
  const jiashen=[
    [1,'西安立国，盛京受贺','Two courts at New Year',[
      ['xi','lizicheng',309,'正月初一，李自成在西安称王，国号大顺，改元永昌。《明史》把他在北京称帝另记在四月。','Li proclaimed the Shun regime as king. The annals distinguish his later imperial ceremony.'],
      ['muk','shunzhi','q4','同日，已在上年继位的福临在盛京受贺。清朝开始使用顺治年号。','Fulin received greetings in Mukden as the Shunzhi era began.']]],
    [2,'汾河谷地的军报','News from the Fen valley',[
      ['fen','lizicheng',24,'二月辛酉，汾州失守。沿汾河谷地往东北看，下一座重城是山西省城太原。','Shun forces took Fenzhou, southwest of Taiyuan.'],
      ['ty','lizicheng',24,'丙寅，太原陷落。晋王被执，巡抚蔡懋德等死难。地图标出的是大顺军推进所及。','Taiyuan fell. The Prince of Jin was captured and Governor Cai died.']]],
    [3,'从大同到北京','From Datong to Beijing',[
      ['datong','lizicheng',24,'三月，大顺军至大同，明总兵姜瓖出降。城池如何易手，各地并不相同。','The commander at Datong surrendered.'],
      ['coal','chongzhen',24,'三月十九，北京陷落，崇祯帝自缢于煤山。今天从景山南望，正对着紫禁城。','On the nineteenth, Beijing fell and Chongzhen died on Coal Hill.'],
      ['bei','lizicheng',309,'大顺军进入北京。这里标入城这一事件，称帝典礼还要等到次月。','Shun forces entered Beijing. The imperial ceremony followed a month later.']]],
    [4,'山海关与武英殿','From the pass to the palace',[
      ['muk','dorgon','q4','多尔衮受命率军南下，出师后才在途中接到吴三桂的书信。','Dorgon set out before receiving Wu’s appeal.'],
      ['pass','wusangui','q474','吴三桂遣使求援，清军抵关。四月二十二日，清军与吴军击败李自成军。','Wu sought aid. On day 22 the allied forces defeated Li.'],
      ['wu','lizicheng',309,'四月二十九日，李自成在武英殿举行称帝典礼。不久撤出北京。','On day 29 Li held his imperial ceremony at Wuying Hall and soon left the capital.'],
      ['nan','hongguang',120,'江南的另一条线索 · 凤阳总督马士英等迎福王入南京。入城、监国和即位分属不同阶段。','In the south, the Prince of Fu entered Nanjing before assuming the regency and throne.']]],
    [5,'南北两京，两个朝廷','Two capitals',[
      ['wu','dorgon','q4','五月初二，多尔衮进入北京，入居武英殿。几天前这座殿中刚刚举行过李自成的典礼。','On day two Dorgon occupied the hall used just days earlier by Li.'],
      ['nan','hongguang',120,'福王朱由崧先监国，随后即皇帝位。次年始称弘光元年。','The Prince of Fu assumed the regency and then the throne. The Hongguang era began the next year.']]],
    [6,'定都之议与长江上游','A capital and an upstream campaign',[
      ['bei','hongchengchou','q4','六月初一，清廷命洪承畴佐理机务。本月多尔衮等议定建都北京，派人迎接福临。','Hong joined the administration. The regents settled on Beijing as capital.'],
      ['fuzhou','zhangxianzhong','west','《明史纪事本末》六月条记张献忠军攻陷涪州等地，蜀王向南京请援。涪州即今重庆涪陵。','Zhang’s forces took Fuzhou, modern Fuling. The Prince of Shu appealed to Nanjing.']]],
    [7,'一封南下的信','A letter goes south',[
      ['bei','dorgon','letter','《小腆纪年》把多尔衮遣使致书系在七月，另考史可法回信日期。送信人的逐日路线未详。','The chronicle places the dispatch in month seven. Its route is uncertain.'],
      ['yang','shikefa','q4','江北督师史可法驻扬州。图示收信人所在的军政中心，没有把发信日当成收信日。','Yangzhou was Shi’s base. The date of delivery is not inferred.']]],
    [8,'一边离开盛京，一边攻入成都','Mukden and Chengdu',[
      ['muk','shunzhi','q4','八月乙亥，福临启程离开盛京。五月清军已经进北京，皇帝此时才动身。','Fulin left Mukden months after Qing forces entered Beijing.'],
      ['guang','shunzhi','q4','本纪接着记车驾驻广宁，约今辽宁北镇一带。','The imperial party stopped at Guangning, near modern Beizhen.'],
      ['cheng','zhangxianzhong','west','同月张献忠军进入成都，蜀王一家遇难。攻城与后来建立大西政权分开叙述。','Zhang’s army entered Chengdu. The seizure of the city preceded the new regime.']]],
    [9,'过关、迎驾与回信','A crossing and a reply',[
      ['pass','shunzhi','q4','九月甲午，福临的车驾进入山海关。上一次在这里读到的四月战事已过去数月。','Fulin crossed the pass months after the battle.'],
      ['yong','shunzhi','q4','丁酉，车驾驻永平府，今河北卢龙一带。','The party stopped at Yongping, now Lulong.'],
      ['tong','dorgon','q4','癸卯，多尔衮等在通州行殿迎驾。次日福临由正阳门入宫。','Dorgon met Fulin at Tongzhou. The emperor entered Beijing the next day.'],
      ['yang','shikefa','reply','九月十五日，史可法复书多尔衮，申述南京拥立福王的理由。扬州标江北督师驻地。','Shi’s reply, dated day 15, defended the succession at Nanjing.']]],
    [10,'祭天与颁历','Ceremony and calendar',[
      ['qi','shunzhi','q4','十月初一，福临在北京南郊告祭天地，举行即位典礼。第一次即位在上年盛京。','Fulin performed the accession rites at the southern altar after his earlier accession in Mukden.'],
      ['bei','shunzhi','q4','同日颁时宪历。历书规定各地共同遵用的年、月、日，也把朝廷的纪年带入日常文书。','The promulgation of the Shixian calendar carried the court’s dating system into daily administration.']]],
    [11,'使团与山西战线','Envoys and the Shanxi front',[
      ['bei','hongguang','q4','弘光朝使团的去留出现分歧。清方记陈洪范南返，请留左懋第、马绍愉。此点标交涉地，福王本人仍在南京。','The southern mission split. This marks negotiations, not a visit by the Hongguang emperor.'],
      ['ping','shunzhi','q4','清军在平阳府一带击败大顺军。图示今临汾附近的战事，福临没有亲征。','Qing forces won near present Linfen. The emperor was not at the battle.']]],
    [12,'岁末，战线转向关中','Towards Guanzhong',[
      ['meng','lizicheng','q4','清军多铎部至孟津，大顺守将撤走。此处沿大顺防线读战局，不推定李自成本人在场。','Dodo reached Mengjin. This is a Shun front, not a personal stop by Li.'],
      ['ling','lizicheng','q4','多铎部西进，经陕州在灵宝击败大顺军。再向西便是潼关，本纪把下一阶段的潼关交战记在顺治二年正月。','The advance reached Lingbao. The next stage at Tong Pass is recorded in the first month of the next year.']]]
  ];
  return {sources,places,liaodong,jiashen};
})();
