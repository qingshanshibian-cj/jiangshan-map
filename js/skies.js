// XLIII. Every stop has its own projection year. The two exercises below use
// illustrative inputs, not dimensions attributed to any historical object.
(() => {
  const sources={...window.ATLAS_QUNYING.skiesSources,
    tower:['登封观星台·郑州市文物局','Zhengzhou Cultural Heritage Bureau','https://wwj.zhengzhou.gov.cn/country/3175217.jhtml'],
    pan:['《明史》潘季驯传','Ming history 223','https://zh.wikisource.org/wiki/明史/卷223'],
    guo:['《元史》郭守敬传','Yuan history 164','https://zh.wikisource.org/zh-hans/元史_(維基文庫點校本)/卷164']
  };
  const places={登封观星台:['登封观星台','Dengfeng Observatory',113.14,34.4]};
  const people=new Map(window.ATLAS_LORE_DATA.PERSON_PROFILES.map(p=>[p.key,p]));
  function at(who,index,ref,zh,en){
    const st=people.get(who).stops[index];
    places[st.ancientZh]=[st.ancientZh,st.ancientEn,...st.coord];
    const [z,e]=st.period||[st.year+'年',String(st.year)];
    return [st.ancientZh,who,ref,z+' · '+(zh||st.descZh),e+' · '+(en||st.descEn),st.year,st.period];
  }
  const skywatch=[
    ['clock','水如何带动星空？','A sky driven by water',[
      at('susong',0,'song','从同安走出来的苏颂也参与本草编修，他怎样把一群工匠和学者组织到一起？','A compiler of materia medica from Tong’an would lead a team of clock builders.'),
      at('susong',1,'song','汴京要换观测仪器。观测者需要知道天体的位置，报时者则需要均匀的节拍。','Astronomy needed both measured positions and regular time signals.'),
      at('susong',2,'clock','水轮分步转动，带动浑仪、浑象和报时装置。对照《新仪象法要》的图，找找传动从哪里开始。','A stepping wheel drove the armillary instruments and time signals. Look for the drive train in the museum diagram.')]],
    ['shadow','从表影到授时历','From shadows to a calendar',[
      at('wangxun',1,'yuan','王恂、许衡、郭守敬等奉命改历。旧历的推算值，需要用实际天象复核。','Wang, Xu and Guo began testing old predictions against the sky.'),
      ['登封观星台','guoshoujing','tower','1276年 · 据郑州市文物局所列始建年。日影落在石圭上，连续观测可追踪季节变化。点击上方测影实验，试着改变太阳高度。','1276 · The heritage register dates the observatory to this year. Repeated noon shadows track the seasons. Try the shadow experiment above.',1276],
      at('wangxun',2,'yuan','冬至历成，次年颁行。从登封回到大都，思考一次观测与一部历书之间还需要哪些计算。','The calendar was completed at the winter solstice and issued the next year. Consider the calculations between those steps.')]],
    ['translation','北京的翻译与修历','Translation and reform',[
      at('lizhizao',0,'li','杭州仁和是李之藻的家乡。把地球画在纸上与把天体标在球面上，都需要共同的角度语言。','Li came from Renhe. Celestial and terrestrial charts both rely on angular coordinates.'),
      at('lizhizao',1,'ricci','在北京刊行的世界地图既画经纬，也讨论天与地。地名与图说都是译者工作的痕迹。','The world map combines a graticule with translated names and commentary.'),
      at('xuguangqi',1,'li','徐光启主持改历，推荐李之藻参与编译。这个项目需要有人计算、有人翻译，还要有人校验。','Xu recruited Li to a project spanning calculation, translation and verification.')]],
    ['bronze','在铜仪上读角度','Reading angles on bronze',[
      at('verbiest',0,'verbiest','清初历法争议中，能否预先算准再当场验证，成为检验方法的关键。','Competing predictions could be checked against a subsequent observation.'),
      at('verbiest',1,'observatory','观象台开始制新仪。想象站在地平经仪旁，先确定正南在哪里。','Begin with the horizon instrument and locate the meridian.'),
      at('verbiest',2,'observatory','六件铜仪制成。换到赤道经纬仪前，观察仪器的轴线和地平面的关系。','Compare the equatorial instrument’s axis with the horizontal plane.')]],
    ['meeting','书斋里的天文与数学','The mathematics of astronomy',[
      at('meiwending',0,'mei','梅文鼎来自宣城。读古算书和译著时，他尝试用几何图形解释不同算法。','Mei used diagrams to compare mathematical traditions.'),
      at('meiwending',1,'mei','学者与官员的私人往来，也是历算著作流传的途径。','Teaching in Beijing connected scholars with patrons.'),
      at('meiwending',2,'dezhou','运河上的召见为这条路线作结。回头看，水、影、铜仪和纸笔都曾是观察天空的工具。','An audience on the canal closes this journey through water, shadow, bronze and paper.')]]
  ];
  const surveyworks=[
    ['springs','从泉眼到漕船','From a spring to a port',[
      at('guoshoujing',2,'guo','从白浮泉等处寻找水源，关键在于让水沿合适的高程进入大都。','Guo sought sources at elevations that would allow water to reach Dadu.'),
      at('guoshoujing',3,'guo','积水潭舟船汇聚。要抵达这里，沿程需要调节水位，不能只看两点间的距离。','Canal boats reached Jishuitan with help from controls along the route.'),
      at('zhoudaguan',0,'zhou','比较内河与外海的起点。周达观先离明州，再从温州开洋。他的地点图可继续读到吴哥。','Zhou left Mingzhou and put to sea from Wenzhou. His profile map continues to Angkor.')]],
    ['breach','黄河决口与疏塞','Closing a breach',[
      at('jialu',0,'jia','黄河决口使沿岸州县受灾。地图显示今天的地理位置，元代河道不能照今河道推定。','Channels have shifted since this breach. Modern courses are not medieval courses.'),
      at('jialu',1,'he','堵塞与疏浚必须配合。先想清水将往哪里走，再决定哪些河段需要开挖。','Closing a breach required providing another outlet for the flow.'),
      at('jialu',2,'jia','两年后贾鲁卒于濠州军中。这是人生行迹的终点，并非黄河工程的下游。','Jia died here on campaign. This is a biographical stop, not a downstream reach.')]],
    ['summit','运河的分水岭','A canal summit',[
      at('songli',0,'canal','从工部看漕运，问题是怎样减少粮船在陆路与水路之间反复倒运。','Engineers sought to reduce repeated transfers between land and water.'),
      at('songli',1,'canal','白英建议引汶水。坝的任务是改变水流去向，接下来还需要一条输水通道。','Bai Ying’s diversion required both a dam and a feeder channel.'),
      at('songli',2,'canals','南旺处于运河高点，来水分向南北。图号是阅读顺序，水流不会从南京逆坡直达坝址。','Water divided at Nanwang. The reading order does not show the direction of flow.')]],
    ['grid','从图幅到实地','Reading a gridded atlas',[
      at('luohongxian',2,'luo','《广舆图》把大图分幅。先试上方的方格尺，再查看馆藏著录。这里按约年定位编绘背景。','Try the grid exercise. The compilation date is approximate.'),
      at('panjixun',3,'pan','清口是黄淮交汇的关键区域。图上的汇流点会因冲淤而移动，旧图需要和史料对照。','Silt and scour moved the confluence. A map needs a date.'),
      at('lizhizao',1,'ricci','换一幅世界地图，经纬线的间隔表示角度。不能照搬平面方格图的每格里数。','A graticule measures angles. The same distance per square cannot simply be assumed.')]],
    ['middle','漕船怎样避开黄河？','Bypassing the Yellow River',[
      at('jinfu',0,'jin','高家堰多处溃决，洪泽湖、淮水和运河的处境彼此牵连。','Embankment failures linked the fates of lake, river and canal.'),
      at('jinfu',1,'middle','从宿迁一带开始看中河。新渠沿黄河北岸展开，给船只提供另一条通道。','The Middle Canal offered an alternative along the northern bank.'),
      at('jinfu',2,'jin','中河报成，仍要查勘舟行是否便利、沿岸是否受累。工程成效需要从两岸和河面同时看。','Inspectors assessed navigation and the effect on nearby residents after completion.')]]
  ];
  function lab(key,tr){
    const sky=key==='skywatch',box=document.createElement('details');
    box.className='qs-lab';
    function add(tag,text){
      const node=document.createElement(tag);
      if(text)node.textContent=text;
      box.append(node);return node;
    }
    add('summary',sky?tr('测影实验 · 太阳越高，影子多长？','Shadow lab · Raise the sun'):tr('计里画方 · 试量两地直线距离','Grid lab · Measure a distance'));
    const canvas=add('canvas'),ctx=canvas.getContext('2d');
    canvas.width=900;canvas.height=360;ctx.scale(2,2);
    canvas.setAttribute('aria-hidden','true');
    function slider(text,min,max,n){
      const label=add('label',text),s=document.createElement('input');
      s.type='range';s.min=min;s.max=max;s.value=n;
      label.append(s);s.addEventListener('input',render);return s;
    }
    const a=sky?slider(tr('太阳高度角','Sun elevation'),15,80,45):slider(tr('向东格数','East'),0,8,3);
    const b=sky?null:slider(tr('向北格数','North'),0,5,4);
    const out=add('output');
    add('small',sky?tr('设表高 1 米，表直地平。影长等于表高除以高度角的正切值。仅作原理演示，未采用登封实物尺寸。','A vertical 1 m rod on level ground. Shadow = height / tan(elevation). Illustrative dimensions.'):tr('假设每格十里，用勾股定理估算平面直线距离。格距为示例，实际行程还要考虑山河与道路。','Assume 10 li per square. Pythagorean distance on a plane excludes detours and relief.'));
    function render(){
      const m=Number(a.value),n=Number(b?.value||0);
      ctx.fillStyle='#f6f2e6';ctx.fillRect(0,0,450,180);
      function line(x,y,u,v,color,w=2){
        ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();
      }
      if(sky){
        const length=1/Math.tan(m*Math.PI/180),end=81+87*length;
        line(20,145,430,145,'#9c967f');
        line(81-37*length/Math.hypot(1,length),58-37/Math.hypot(1,length),end,145,'#bb6812',3);
        line(81,145,end,145,'#1b535f',7);line(81,145,81,58,'#263d45',5);
        out.textContent=m+'°   ·   '+tr('影长 ','Shadow ')+length.toFixed(2)+' m';
      }else{
        const x=105+m*30,y=165-n*30;
        for(let i=0;i<=8;i++)line(105+i*30,15,105+i*30,165,'#c4bba6',1);
        for(let j=0;j<=5;j++)line(105,15+j*30,345,15+j*30,'#c4bba6',1);
        line(105,165,x,165,'#226372',3);line(x,165,x,y,'#226372',3);line(105,165,x,y,'#b65026',4);
        ctx.fillStyle='#253943';ctx.font='16px serif';ctx.fillText('A',85,169);ctx.fillText('B',x+7,y+5);
        out.textContent=m+' × '+n+tr(' 格  ·  直距 ',' squares  ·  Distance ')+Number((10*Math.hypot(m,n)).toFixed(1))+tr(' 里',' li');
      }
    }
    render();return box;
  }
  window.ATLAS_SKIES={lab,sources,places,skywatch,surveyworks};
})();
