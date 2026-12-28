// Batch 30 lazy thematic maps: Han Fu & Classics + Late Han Medicine & Jian'an Spirit.
(() => {
  const wiki=x=>'https://zh.wikisource.org/wiki/'+x;
  const wp=x=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(x);
  window.ATLAS_LIANGHAN={
    sources:{
      shiji:['《史记》','Shiji',wiki('史記/卷084')],
      hanshu:['《汉书》','Book of Han',wiki('漢書/卷087上')],
      houhanshu:['《后汉书》','Book of Later Han',wiki('後漢書/卷35')],
      sanguozhi:['《三国志》','Records of the Three Kingdoms',wiki('三國志/卷29')],
      caiyong:['《后汉书·蔡邕传》','Book of Later Han: Cai Yong',wiki('後漢書/卷60下')],
      kongrong:['《后汉书·孔融传》','Book of Later Han: Kong Rong',wiki('後漢書/卷70')],
      caopi:['《典论·论文》','Cao Pi, Discourse on Literature',wiki('典論/論文')],
      yanguang:['《后汉书·逸民列传》','Book of Later Han: Recluses',wiki('後漢書/卷83')],
      zhuowenjun:['《史记·司马相如列传》','Shiji: Sima Xiangru',wiki('史記/卷117')],
      hujia:['《后汉书·董祀妻传》','Book of Later Han: Cai Yan',wiki('後漢書/卷84')],
      zhuge:['《三国志·诸葛亮传》','Records: Zhuge Liang',wiki('三國志/卷35')]
    },
    places:{
      jinan:['山东济南 · 伏生授经','Jinan (Fu Sheng)',117.00,36.67],
      changan:['陕西长安 · 汉廷未央','Chang’an',108.94,34.26],
      changsha:['湖南长沙 · 贾傅故宅与医圣堂','Changsha',112.94,28.23],
      linqiong:['四川邛崃 · 临邛文君井','Linqiong (Qionglai)',103.46,30.41],
      qufu:['山东曲阜 · 孔宅鲁壁','Qufu (Confucius Wall)',116.99,35.60],
      fuchun:['浙江桐庐 · 严子陵钓台','Fuchun River',119.68,29.79],
      luoyang:['河南洛阳 · 东汉太学石经','Luoyang',112.64,34.73],
      fufeng:['陕西扶风 · 马融绛帐','Fufeng',107.90,34.38],
      gaomi:['山东高密 · 郑公乡','Gaomi',119.76,36.38],
      xuchang:['河南许昌 · 汉魏许都','Xuchang',113.85,34.04],
      beihai:['山东潍坊 · 北海孔融治所','Beihai (Weifang)',118.84,36.70],
      qiao:['安徽亳州 · 华佗故里','Qiao (Bozhou)',115.78,33.85],
      pengcheng:['江苏徐州 · 彭城行医','Pengcheng (Xuzhou)',117.19,34.27],
      ye:['河北临漳 · 邺城建安文坛','Ye (Linzhang)',114.62,36.29],
      chengdu:['四川成都 · 蜀汉益州','Chengdu',104.07,30.67]
    },
    hanfu:[
      ['fushang','前178年 · 伏生授经与贾谊策论','178 BCE · Fu Sheng & Jia Yi',[
        ['jinan','fusheng','shiji','年逾九十的伏生于济南口授壁藏《尚书》二十九篇，使上古三代典谟在秦火之后重见天日。','Over ninety years old, Fu Sheng recited twenty-nine chapters of the Classic of Documents saved from Qin fires.'],
        ['changan','jiayi','shiji','年仅二十余岁的贾谊入长安任博士，上《治安策》倡众建诸侯而少其力，又撰《过秦论》总结秦亡教训。','In his twenties Jia Yi submitted trenchant political memorials and wrote The Faults of Qin in Chang’an.'],
        ['changsha','jiayi','shiji','贬任长沙王太傅，渡湘水作《吊屈原赋》与《鵩鸟赋》，开两汉骚体与抒情散体大赋先河。','Exiled to Changsha, he composed Lament for Qu Yuan and The Owl, shaping Han fu poetry.']
      ]],
      ['linqiong','前135年 · 临邛琴韵、金马滑稽与鲁壁古文','135 BCE · Linqiong, Chang’an & Qufu',[
        ['linqiong','zhuowenjun','zhuowenjun','卓文君夜奔司马相如，回临邛当垆卖酒，以一曲琴挑打破礼教藩篱，成就汉代最负盛名的才女佳话。','Zhuo Wenjun eloped with Sima Xiangru and ran a wine shop in Linqiong, defying convention.'],
        ['changan','dongfangshuo','hanshu','东方朔待诏金马门，以诙谐讽谏直指汉武帝奢靡，作《答客难》开汉代设论体先声。','Dongfang Shuo used wit at Emperor Wu’s court and pioneered the rhetorical dialogue in Answer to a Guest’s Objections.'],
        ['qufu','konganguo','shiji','孔子后裔孔安国于曲阜整理鲁恭王拆孔宅所得壁中蝌蚪古文，奠定古文《尚书》学统。','Kong Anguo deciphered archaic-script classics hidden in the wall of Confucius’s old house in Qufu.']
      ]],
      ['taixuan','前11年—29年 · 扬雄《太玄》与富春清风','11 BCE–29 CE · Yang Xiong & Yan Guang',[
        ['changan','yangxiong','hanshu','扬雄校书天禄阁，历二十七年采辑各地语汇成《方言》，又撰《太玄》《法言》，被誉西汉思想殿军。','Collating books in Chang’an, Yang Xiong compiled Fangyan, China’s first dialect dictionary, alongside Taixuan.'],
        ['fuchun','yanguang','yanguang','东汉初严光婉拒同窗光武帝刘秀高官厚禄，披羊裘隐居富春江垂钓，成为两千年隐逸清高之象征。','Declining office from his old classmate Emperor Guangwu, Yan Guang retired to fish along the Fuchun River.'],
        ['luoyang','bangu','hanshu','班固在洛阳兰台续成中国首部断代正史《汉书》，并作《两都赋》定型京都大赋典范。','In Luoyang, Ban Gu completed the Book of Han and defined the grand capital rhapsody.']
      ]],
      ['jiangzhang','135年—158年 · 扶风绛帐与高密经宗','135–158 · Ma Rong & Zheng Xuan',[
        ['fufeng','marong','houhanshu','马融在扶风高堂设绛纱帐讲学，生徒逾千，遍注《诗》《书》《易》《礼》，打破今古文经学门户。','Ma Rong taught over a thousand disciples behind crimson curtains in Fufeng, bridging classical schools.'],
        ['gaomi','zhengxuan','houhanshu','郑玄负笈西游从马融三年，归高密潜心著述，囊括大典网罗众家，成为两汉经学集大成者。','After studying under Ma Rong, Zheng Xuan returned to Gaomi to synthesize the entire Han classical canon.'],
        ['luoyang','caiyong','caiyong','蔡邕博通经史音律与隶书，辞官避祸仍心系文教，为洛阳太学石经奠定范本。','Polymath Cai Yong mastered classics, music and clerical script, preparing the stone-classics project.']
      ]],
      ['xiping','175年 · 熹平石经立太学','175 · The Xiping Stone Classics',[
        ['luoyang','caiyong','caiyong','汉灵帝熹平四年，蔡邕奏请以标准隶书丹书六经刻碑四十六通立于洛阳太学门外，观摹车乘日千余辆。','In 175 Cai Yong inscribed the Six Classics in clerical script on forty-six steles outside Luoyang’s Imperial Academy.'],
        ['gaomi','zhengxuan','houhanshu','郑玄注《毛诗》《三礼》风行海内，门生数千人，袁绍、曹操皆敬称“郑公”。','Zheng Xuan’s commentaries spread nationwide, earning reverence from rival warlords alike.'],
        ['xuchang','xunyu','sanguozhi','汉末乱世中，荀彧迎汉献帝迁许昌，广荐经学与文士，维系中原礼乐火种。','Amid Han collapse, Xun Yu stabilized Xuchang and sheltered classical scholars and officials.']
      ]]
    ],
    jianan:[
      ['beihai','190年 · 北海清流与经师避乱','190 · Kong Rong & Zheng Xuan in Beihai',[
        ['beihai','kongrong','kongrong','孔融出任北海相，兴学校、崇儒术，特设“郑公乡”敬重经师郑玄，名重天下。','As Chancellor of Beihai, Kong Rong built schools and honored Zheng Xuan with a dedicated township.'],
        ['beihai','zhengxuan','houhanshu','黄巾之乱中，起义军亦相约不入郑玄所居高密乡境，足见经学宗师之德望。','Even Yellow Turban rebels spared Zheng Xuan’s district out of reverence for his learning.'],
        ['luoyang','caiyong','caiyong','蔡邕在董卓乱政之际被迫入朝，仍力主修纂《汉史》保存典章，最终含冤卒于狱中。','Forced into Dong Zhuo’s court, Cai Yong sought only to finish his Han history before dying in prison.']
      ]],
      ['xudu','196年 · 许都聚贤与北海高风','196 · Xuchang’s Scholarly Court',[
        ['xuchang','caocao','caopi','曹操迎献帝都许，唯才是举，广纳文士，亲作乐府古诗开建安风骨先声。','Bringing the emperor to Xuchang, Cao Cao recruited talent broadly and helped launch Jian’an poetry.'],
        ['xuchang','kongrong','kongrong','孔融归许都任太中大夫，座上客常满、樽中酒不空，以犀利散文位列“建安七子”之首。','In Xuchang, Kong Rong hosted bustling literary salons and headed the Seven Masters of Jian’an.'],
        ['xuchang','xunyu','sanguozhi','荀彧坐镇许昌举荐郭嘉、荀攸等才俊，统筹后方粮饷与人才选拔。','Xun Yu anchored Xuchang’s administration and recommended a generation of statesmen.']
      ]],
      ['mafeisan','200年 · 华佗麻沸散与张仲景《伤寒论》','200 · Hua Tuo & Zhang Zhongjing',[
        ['qiao','huatuo','sanguozhi','沛国谯人华佗行医江淮，创“麻沸散”施行腹腔外科手术，又编“五禽戏”强身祛病。','Native of Qiao, Hua Tuo pioneered surgical anesthesia with mafeisan and designed Five-Animal exercises.'],
        ['changsha','zhangzhongjing','houhanshu','同时代医圣张仲景任长沙太守，痛感疫病横行，撰写《伤寒杂病论》确立辨证论治体系。','Meanwhile in Changsha, Zhang Zhongjing compiled the Treatise on Cold Damage during devastating epidemics.'],
        ['pengcheng','huatuo','sanguozhi','华佗游历彭城、广陵等地不慕仕途，后因辞归触怒曹操而遇害，医书未传，世人深惜。','Refusing permanent court service while practicing around Pengcheng, Hua Tuo was executed by Cao Cao.']
      ]],
      ['yexia','208年 · 邺下风流与建安辞章','208 · The Literary Salon of Ye',[
        ['ye','caocao','caopi','赤壁前夕曹操横槊赋《短歌行》《观沧海》，慷慨悲凉之气笼罩建安诗坛。','Cao Cao’s ballads infused Jian’an poetry with heroic urgency and grand landscape vision.'],
        ['ye','caopi','caopi','曹丕在邺城广聚七子，撰《典论·论文》提出“文章经国之大业，不朽之盛事”，开启文学自觉时代。','Cao Pi gathered the Jian’an poets at Ye and declared literature an enduring enterprise of state.'],
        ['ye','caozhi','caopi','曹植在邺城挥毫作赋，骨气奇高、词采华茂，成为建安诗歌艺术巅峰代表。','Cao Zhi brought Jian’an pentasyllabic verse to unmatched lyrical polish at Ye.']
      ]],
      ['hujia','208年 · 蔡琰归汉与文脉延续','208 · Cai Yan’s Return & Legacy',[
        ['changan','caiyan','hujia','曹操念故友蔡邕无嗣，遣使以重金自南匈奴赎回蔡文姬，她凭记忆默写父藏古籍四百余篇，作《悲愤诗》。','Cao Cao ransomed Cai Yong’s daughter Cai Yan, who reconstructed over 400 lost texts from memory.'],
        ['ye','caopi','caopi','建安七子多殁于217年大疫，曹丕致书吴质深痛同辈凋零，把邺下风雅定格为文学史永恒记忆。','After the 217 plague claimed most of the Seven Masters, Cao Pi’s letters immortalized Ye’s golden circle.'],
        ['chengdu','zhugeliang','zhuge','与此同时，西南益州在诸葛亮治下兴学劝农，使汉晋学术与史笔在巴蜀延续薪火。','In Chengdu, Zhuge Liang’s governance preserved scholarship and legal order in the southwest.']
      ]]
    ]
  };
})();
