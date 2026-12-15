/* Portrait sheet, in row-major order. Other profiles use their own name seal. */
(() => {
  const art = 'libai dufu sushi liqingzhao xuanzang zhangqian zhenghe xuxiake qinshihuang zhugeliang caocao wuzetian quyuan simaqian wangyangming yuefei'.split(' ');
  const people = window.ATLAS_LORE_DATA.PERSON_PROFILES.filter(p => !p.isRelic);
  const featured = art.map(key => people.find(p => p.key === key));
  const ordered = [...featured, ...people.filter(p => !art.includes(p.key))];
  const dialog = document.getElementById('people');
  const trigger = document.getElementById('people-open');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const button = (label, cls, click) => {
    const b = el('button', cls, label);
    b.type = 'button';
    b.onclick = click;
    return b;
  };
  const t = (a, zh, en) => a.locale === 'en' ? en : a._zh(zh);
  const name = (a,p) => t(a,p.zh,p.en);
  const desc = (a,p) => t(a,p.courtesyZh,p.courtesyEn);
  const eraName = (a,p) => a.dynastyName(a.dynasties.find(d => d.key === p.dynastyKey));
  const note = a => t(a,'AI 插画为艺术想象。连线按史事地点顺序示意，部分事件仅与人物相关，不能据此认定本人到访或会面。','AI portraits are illustrative. Connections show event locations, not verified journeys or meetings.');
  function face(a,p) {
    const i = art.indexOf(p.key);
    const n = el('span','cj-face');
    n.setAttribute('aria-hidden','true');
    if (i < 0) n.textContent = a._zh(p.zh.slice(0,1));
    else {
      n.style.backgroundImage = 'url(assets/portraits.webp)';
      n.style.backgroundPosition = (i%4*100/3)+'% '+(Math.floor(i/4)*100/3)+'%';
    }
    return n;
  }
  function visit(a,ps) {
    if (a.mobileChronicleOpen) a.toggleMobileChronicle(false);
    if (a.openPersonChronicle(ps)) dialog.close();
  }
  function gallery(a, era='', first=null) {
    a.stopAutoplay();
    const tr = (z,e) => t(a,z,e);
    const head = el('div','cj-head');
    const title = el('h2','',tr('历史人物馆','People'));
    title.id = 'people-title';
    const count = el('span','cj-count');
    count.setAttribute('aria-live','polite');
    const close = button('×','cj-close',()=>dialog.close());
    close.setAttribute('aria-label',tr('关闭','Close'));
    head.append(title,count,close);
    const tools = el('div','cj-tools');
    const input = el('input','');
    input.type = 'search';
    input.placeholder = tr('姓名、字号或拼音','Search names or aliases');
    input.setAttribute('aria-label',input.placeholder);
    const select = el('select','');
    select.setAttribute('aria-label',tr('朝代','Period'));
    select.add(new Option(tr('全部朝代','All periods'),''));
    a.dynasties.forEach(d=>select.add(new Option(a.dynastyName(d),d.key)));
    select.value = era;
    tools.append(input,select);
    const grid = el('div','cj-grid');
    const status = el('div','cj-status');
    function render() {
      const q = a._toHans(input.value.trim()).toLowerCase().replace(/\s/g,'');
      const matches = ordered.filter(p => (!select.value || p.dynastyKey===select.value) &&
        [p.key,p.zh,p.en,p.courtesyZh,p.courtesyEn,...(p.aliases||[])].some(s=>s && s.toLowerCase().replace(/\s/g,'').includes(q)));
      count.textContent = matches.length+' / '+people.length;
      status.replaceChildren();
      if (first) {
        status.append(el('strong','',name(a,first)+tr(' × 请选择第二位人物',' × Choose another person')),
          button(tr('取消对照','Cancel'),'cj-link',()=>{first=null;render()}));
      } else {
        status.append(el('span','',tr('点头像看行迹，也可选两人同图对照。','Select a portrait to explore, or compare two people.')),
          button(tr('随机一位','Surprise me'),'cj-link',()=>visit(a,[people[Math.floor(Math.random()*people.length)]])));
      }
      grid.replaceChildren();
      if (!matches.length) grid.append(el('p','',tr('未找到人物，请换个关键词或朝代。','Try another period or name.')));
      for (const p of matches) {
        const card = el('article','cj-person');
        const go = button('','cj-go',()=>visit(a,first?[first,p]:[p]));
        go.disabled = p===first;
        const info = el('span','cj-info');
        info.append(el('strong','',name(a,p)),el('small','',eraName(a,p)+' '+a._formatPersonSpan(p.span)),el('span','',desc(a,p)));
        go.append(face(a,p),info);
        const compare = button(first ? (p===first?tr('已选','Selected'):tr('同图查看','View both')):tr('同图对照','Compare'),'cj-link',()=>{
          if (first) return visit(a,[first,p]);
          first=p; input.value=''; select.value=''; render(); input.focus();
        });
        compare.disabled = p===first;
        card.append(go,button(tr('保存人物卡','Save PNG'),'cj-link',()=>save(a,p)),compare);
        grid.append(card);
      }
      grid.scrollTop = 0;
    }
    input.oninput = select.onchange = render;
    dialog.replaceChildren(head,tools,status,grid,el('small','cj-note',note(a)));
    render();
    dialog.showModal();
    if (window.innerWidth>700) input.focus();
  }

  async function save(a,p) {
    const events = a._buildPersonTracksAndEvents([p]).events.filter(e=>e.coord?.every(Number.isFinite));
    const c = document.createElement('canvas');
    c.width=900; c.height=1100;
    const ctx=c.getContext('2d');
    const blue='#0a5ca8', navy='#07365f';
    const text = (s,x,y,size,color=navy,width=776) => {
      ctx.fillStyle=color;
      ctx.font=(size>=36?'bold ':'')+size+'px Arial, "PingFang SC", sans-serif';
      ctx.fillText(s,x,y,width);
    };
    ctx.fillStyle='#f6fbff'; ctx.fillRect(0,0,900,1100);
    ctx.fillStyle=navy; ctx.fillRect(0,0,900,104);
    text(t(a,'青衫舆图   /   人物行迹','QINGSHAN ATLAS   /   PEOPLE'),60,65,34,'white',560);
    text('CJ-ONLINE.UK',645,65,25,'#a1d4ff');
    ctx.save();
    ctx.beginPath(); ctx.arc(185,287,130,0,2*Math.PI); ctx.clip();
    const i=art.indexOf(p.key);
    const image=new Image();
    if(i>=0) image.src='assets/portraits.webp';
    if(i>=0 && await image.decode().then(()=>true,()=>false)) {
      const w=image.naturalWidth/4;
      ctx.drawImage(image,i%4*w,Math.floor(i/4)*w,w,w,55,157,260,260);
    } else {
      ctx.fillStyle=blue; ctx.fillRect(55,157,260,260);
      ctx.textAlign='center'; text(a._zh(p.zh[0]),185,335,140,'white');
    }
    ctx.restore();
    text(name(a,p),360,265,80,navy,490);
    text(eraName(a,p)+' '+a._formatPersonSpan(p.span),360,330,33,blue,480);
    text(desc(a,p),60,490,36);
    ctx.fillStyle='#e3f2fe'; ctx.fillRect(60,540,780,318);
    for(let x=60;x<840;x+=39) {
      ctx.fillStyle='#cfe5f6';ctx.fillRect(x,540,1,318);
    }
    for(let y=540;y<858;y+=39) ctx.fillRect(60,y,780,1);
    // North-up Mercator sketch. Keep both axes at the same scale.
    const xs=events.map(e=>e.coord[0]);
    const ys=events.map(e=>-Math.asinh(Math.tan(e.coord[1]*Math.PI/180))*180/Math.PI);
    const dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys);
    const scale=Math.min(680/Math.max(dx,3),240/Math.max(dy,2));
    const points=xs.map((x,j)=>[450+(x-Math.min(...xs)-dx/2)*scale,699+(ys[j]-Math.min(...ys)-dy/2)*scale]);
    const cx=Math.min(...xs)+dx/2, cy=Math.min(...ys)+dy/2;
    ctx.save();
    ctx.beginPath();ctx.rect(60,540,780,318);ctx.clip();
    ctx.fillStyle='#fbfdff';ctx.strokeStyle='#adcbde';ctx.lineWidth=1.4;
    for(const province of window.PROVINCE_OUTLINES) {
      for(const polygon of province.rings) {
        ctx.beginPath();
        for(const ring of polygon) {
          ring.forEach(([lon,lat],k)=>{
            const x=450+(lon-cx)*scale;
            const y=699+(-Math.asinh(Math.tan(lat*Math.PI/180))*180/Math.PI-cy)*scale;
            if(k===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
          });
          ctx.closePath();
        }
        ctx.fill('evenodd');ctx.stroke();
      }
    }
    ctx.restore();
    ctx.strokeStyle=blue; ctx.lineWidth=4; ctx.beginPath();
    points.forEach(pt=>ctx.lineTo(...pt)); ctx.stroke();
    points.forEach((pt,j)=>{
      ctx.beginPath(); ctx.arc(...pt,8,0,2*Math.PI);
      ctx.fillStyle=j===points.length-1?'#c74a2e':blue; ctx.fill();
      ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke();
    });
    const sites=[...new Set(events.map(e=>t(a,e.siteZh,e.siteEn||e.siteZh)).filter(Boolean))];
    const stops=sites.length>5?[...sites.slice(0,2),'…',...sites.slice(-2)]:sites;
    text(stops.join('  ·  '),60,918,32);
    text(t(a,'史事地点示意 · 现代省界仅供定位 · 艺术头像','Event sketch · Modern boundaries · Illustrative avatar'),60,980,26,'#496581');
    text('map.cj-online.uk/?person='+p.key,60,1050,30,blue);
    const link=el('a','');
    link.download=p.key+'-cj.png';link.href=c.toDataURL();link.click();
  }

  dialog.onclose = () => {
    const url = new URL(location.href);
    if (url.searchParams.get('people') === '1') {
      url.searchParams.delete('people');
      history.replaceState(history.state,'',url);
    }
  };
  dialog.onkeydown = e=>e.stopPropagation();
  dialog.onclick = e=>{
    if(e.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
  };
  window.atlasPeople = {
    nav(a) {
      trigger.replaceChildren(...[0,3,9].map(i=>face(a,featured[i])),el('span','',t(a,'人物馆','People')));
      trigger.onclick=()=>gallery(a);
    },
    era(a,d) {
      const panel=document.getElementById('era-people');
      const list=ordered.filter(p=>p.dynastyKey===d.key);
      const h=el('div','cj-era-title');
      h.append(el('strong','',t(a,'本朝人物','People of this era')),button(t(a,'全部 ','All ')+list.length+' ›','cj-link',()=>gallery(a,d.key)));
      const row=el('div','cj-row');
      list.slice(0,4).forEach(p=>{
        const b=button('','',()=>visit(a,[p]));
        b.append(face(a,p),el('span','',name(a,p)));
        row.append(b);
      });
      panel.replaceChildren(h,row);
    },
    badge(a,p,lore) {
      const bar=el('div','cj-badge');
      bar.append(face(a,p),button(t(a,'保存人物卡','Save PNG'),'cj-link',()=>save(a,p)),
        button(t(a,'同图对照','Compare'),'cj-link',()=>gallery(a,'',p)));
      lore.prepend(bar);
      lore.append(el('small','cj-disclaimer',note(a)));
      lore.classList.remove('is-hidden');
    }
  };
  window.addEventListener('DOMContentLoaded',()=>{
    window.atlasPeople.nav(window.atlasApp);
    if (new URLSearchParams(location.search).get('people') === '1') gallery(window.atlasApp);
  });
})();
