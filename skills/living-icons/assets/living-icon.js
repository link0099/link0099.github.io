/* Living Icons 1.3.1 · SVG Web Component · no runtime dependencies. */
(function () {
  'use strict';
  if (typeof window === 'undefined' || !window.customElements) return;
  if (customElements.get('living-icon')) return;
  const VERSION = '1.3.1';
  const states = Object.freeze(['idle', 'waiting', 'active', 'success', 'error', 'disabled']);
  const stateText = Object.freeze({idle:'就绪',waiting:'等待中',active:'处理中',success:'已完成',error:'失败',disabled:'不可用'});
  const numeric = Object.freeze({
    x: [0,16], y:[0,18], stretch:[0,8], tilt:[0,22], period:[.6,12],
    hoverLift:[0,8], hoverScale:[0,8], transitionMs:[100,1000]
  });
  Object.values(numeric).forEach(Object.freeze);
  // Original Living Icons study pigments. The cloud carries its own layered material.
  const palettes = {
    honey:['#fff0c8','#dfb66d'],
    slate:['#f7f9fc','#b7c7dd'],
    blue:['#e0efff','#78a5de'],
    rose:['#f8d2d8','#d78b9f']
  };
  const p = (d, attr='') => '<path d="'+d+'" '+attr+'/>';
  const tone = (d, color) => p(d,'fill="'+color+'"');
  const contour = d => tone(d,'url(#fill)');
  const stroke = (d, color, width, opacity=1) => p(d,'fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-opacity="'+opacity+'" stroke-linecap="round" stroke-linejoin="round"');
  const group = (part, markup, extra='') => '<g data-part="'+part+'" '+extra+'>'+markup+'</g>';
  const co = (x,y,r,attrs='') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+attrs+'/>';
  const cloudSvg = "<defs>\n    <radialGradient id=\"base\" cx=\".34\" cy=\".22\" r=\".95\"><stop stop-color=\"var(--high)\"/><stop offset=\".48\" stop-color=\"var(--mid)\"/><stop offset=\"1\" stop-color=\"var(--low)\"/></radialGradient>\n    <radialGradient id=\"blue\"><stop stop-color=\"var(--blue)\" stop-opacity=\".98\"/><stop offset=\".35\" stop-color=\"var(--blue)\" stop-opacity=\".85\"/><stop offset=\".7\" stop-color=\"var(--blue)\" stop-opacity=\".32\"/><stop offset=\"1\" stop-color=\"var(--blue)\" stop-opacity=\"0\"/></radialGradient>\n    <radialGradient id=\"white\"><stop stop-color=\"var(--high)\"/><stop offset=\".35\" stop-color=\"var(--high)\" stop-opacity=\".85\"/><stop offset=\".7\" stop-color=\"var(--high)\" stop-opacity=\".3\"/><stop offset=\"1\" stop-color=\"var(--high)\" stop-opacity=\"0\"/></radialGradient>\n    <radialGradient id=\"cyan\"><stop stop-color=\"#a8d5f3\" stop-opacity=\".85\"/><stop offset=\".5\" stop-color=\"#a8d5f3\" stop-opacity=\".45\"/><stop offset=\"1\" stop-color=\"#a8d5f3\" stop-opacity=\"0\"/></radialGradient>\n    <clipPath id=\"clip\"><path d=\"M23 70C12 49 33 34 49 39C43 16 78 8 91 32C117 19 139 41 128 60C150 79 127 103 106 92C94 110 67 101 60 88C41 100 21 87 23 70Z\"/></clipPath>\n    <filter id=\"soft\" x=\"-100%\" y=\"-100%\" width=\"300%\" height=\"300%\"><feGaussianBlur stdDeviation=\"3.5\"/></filter>\n    <linearGradient id=\"fade\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" x2=\"160\"><stop stop-color=\"white\" stop-opacity=\".12\"/><stop offset=\".2\" stop-color=\"white\" stop-opacity=\".45\"/><stop offset=\".45\" stop-color=\"white\"/></linearGradient>\n    <mask id=\"mask\" x=\"-40\" y=\"-40\" width=\"240\" height=\"205\" maskUnits=\"userSpaceOnUse\" style=\"mask-type:alpha\"><rect x=\"-40\" y=\"-40\" width=\"240\" height=\"205\" fill=\"url(#fade)\"/></mask>\n  </defs><g mask=\"url(#mask)\"><g id=\"body\"><g id=\"material\">\n    <path d=\"M23 70C12 49 33 34 49 39C43 16 78 8 91 32C117 19 139 41 128 60C150 79 127 103 106 92C94 110 67 101 60 88C41 100 21 87 23 70Z\" transform=\"translate(0 2)\" fill=\"var(--edge)\" opacity=\"var(--shadow)\" filter=\"url(#soft)\"/>\n    <path d=\"M23 70C12 49 33 34 49 39C43 16 78 8 91 32C117 19 139 41 128 60C150 79 127 103 106 92C94 110 67 101 60 88C41 100 21 87 23 70Z\" fill=\"url(#base)\"/><g clip-path=\"url(#clip)\">\n    <ellipse cx=\"69\" cy=\"24\" rx=\"77\" ry=\"59\" fill=\"url(#blue)\"/>\n    <ellipse cx=\"88\" cy=\"104\" rx=\"76\" ry=\"55\" fill=\"url(#white)\"/>\n    <ellipse cx=\"27\" cy=\"64\" rx=\"50\" ry=\"64\" fill=\"url(#cyan)\"/>\n    <g id=\"aurora\" opacity=\"0\"><ellipse cx=\"80\" cy=\"18\" rx=\"82\" ry=\"58\" fill=\"url(#blue)\"/>\n    <ellipse cx=\"80\" cy=\"103\" rx=\"82\" ry=\"59\" fill=\"url(#white)\"/>\n    <ellipse cx=\"25\" cy=\"60\" rx=\"57\" ry=\"68\" fill=\"url(#cyan)\"/>\n    <g id=\"reverse\"><ellipse cx=\"132\" cy=\"55\" rx=\"45\" ry=\"66\" fill=\"url(#white)\"/></g></g></g>\n    <path d=\"M23 70C12 49 33 34 49 39C43 16 78 8 91 32C117 19 139 41 128 60C150 79 127 103 106 92C94 110 67 101 60 88C41 100 21 87 23 70Z\" fill=\"none\" stroke=\"var(--edge)\" stroke-opacity=\"var(--edge-alpha)\" stroke-width=\".65\"/>\n  </g></g><g id=\"queue\" opacity=\"0\" fill=\"var(--dot)\">\n    <circle cx=\"68\" cy=\"110\" r=\"2.1\"/><circle cx=\"80\" cy=\"110\" r=\"2.1\"/><circle cx=\"92\" cy=\"110\" r=\"2.1\"/>\n  </g><g id=\"rain\" opacity=\"0\" stroke=\"#91acd6\" stroke-width=\"1.5\" stroke-linecap=\"round\">\n    <path d=\"M58 95l-2 7\"/><path d=\"M80 100l-2 8\"/><path d=\"M104 96l-2 7\"/>\n  </g></g>";
  const art = {
    cloud: {name:'云同步', en:'Living Cloud', material:'冰蓝 / 柔雾', verb:'浮力与极光', size:84, palette:'blue', box:'0 0 160 125', pivot:[80,60],
      detail:['所有灵感已云同步','等待同步…','正在同步灵感…','所有灵感已云同步','灵感同步失败','云同步不可用'],
      body:cloudSvg,
      motion:{idle:[3,5,3,0,6],waiting:[.5,1.2,1.7,0,6],active:[.6,2.1,4,0,2.8],success:[3,5,3,0,6],error:[0,1.1,1.8,0,6]}},
    bulb: {name:'灵感灯', en:'Living Bulb', material:'浅琥珀 / 暖光', verb:'呼吸与发光', size:24, palette:'honey',
      detail:['灵感就绪','等待点亮','正在点亮灵感','灵感已点亮','点亮失败','灵感灯不可用'],
      body:contour('M50 16C19 16 16 48 32 61Q39 67 39 74H61Q61 67 68 61C84 48 81 16 50 16Z')+
        stroke('M40 79H60M43 85H57','#b79c73',5)+stroke('M37 30Q27 37 31 48','white',5,.65)+
        stroke('M43 71V52L37 46M57 71V52L63 46','#d9a247',2)+
        group('rays',stroke('M50 3V9M10 27L16 31M84 31L90 27M9 54H15M85 54H91','#e7b35c',3)),
      motion:{idle:[.1,.35,1,0,4.2],active:[0,.65,2,0,1.55]}},
    paper: {name:'稿件', en:'Living Paper', material:'灰蓝 / 折角纸', verb:'轻柔形变', size:24, palette:'slate',
      detail:['稿件就绪','等待编辑','正在编辑稿件','稿件编辑已完成','稿件处理失败','稿件不可用'],
      body:p('M25 16Q25 11 31 11H59L77 30V83Q77 89 70 89H30Q23 89 23 82Z','fill="url(#fill)" stroke="#a3b0c5" stroke-opacity=".5"')+
        group('fold',tone('M59 11V25Q59 31 66 31H77','#aebed5'))+
        stroke('M35 44H64M35 54H64M35 64H52','#8296b3',4)+group('cursor',stroke('M64 62V75','#567fd1',3)),
      motion:{idle:[.12,.35,1,.4,4.8],active:[.2,.95,2,2,2.2]}},
    mail: {name:'投递', en:'Living Mail', material:'天蓝 / 三面折纸', verb:'展翼与飞行', size:24, palette:'blue',
      detail:['可以投递','排队投递','正在投递','投递成功','投递失败','投递不可用'],
      body:contour('M12 45L87 16L64 84L47 60Z')+
        tone('M47 60L87 16L37 52Z','#e4efff')+
        tone('M47 60L45 79L56 68Z','#6d9bd5')+
        tone('M12 45L37 52L87 16Z','#d0e5ff')+
        group('trail',stroke('M13 67L25 62M21 82L34 72','#a5bfe2',3)),
      motion:{idle:[.25,.4,1,1.2,4.5],active:[1.65,1.5,1,4.5,1.7]}},
    heart: {name:'收藏', en:'Living Heart', material:'玫瑰粉 / 柔软光泽', verb:'柔软心跳', size:24, palette:'rose',
      detail:['尚未收藏','等待收藏','正在收藏','已收藏','收藏失败','收藏不可用'],
      body:contour('M50 81C40 74 12 55 12 34C12 12 39 9 50 29C61 9 88 12 88 34C88 55 60 74 50 81Z')+
        stroke('M25 32Q26 23 36 24','white',5,.55),
      motion:{idle:[0,0,0,0,4.5],active:[0,.55,3.2,0,1.34]}},
    drop: {name:'液滴保存', en:'Living Drop', material:'清蓝 / 局部水光', verb:'液态聚合', size:24, palette:'blue', defaultState:'success',
      detail:['可以保存','等待保存','正在保存','已保存','保存失败','保存不可用'],
      body:contour('M50 9C42 27 19 47 19 65C19 85 33 91 50 91C67 91 81 85 81 65C81 47 58 27 50 9Z')+
        stroke('M30 62Q28 73 37 79','white',5,.65)+group('check',stroke('M39 61L47 69L63 51','white',4)),
      motion:{idle:[0,.25,1.2,0,4.5],active:[.28,1,4.2,1.2,1.6]}},
    bell: {name:'提醒', en:'Living Bell', material:'奶油金 / 暖金底面', verb:'惯性摇摆', size:24, palette:'honey',
      detail:['提醒就绪','等待提醒','正在提醒','提醒已处理','提醒失败','提醒不可用'],
      body:co(50,18,7,'fill="#b7a17e"')+
        contour('M50 20C29 20 26 38 26 55Q26 65 17 72Q15 78 24 78H76Q85 78 83 72Q74 65 74 55C74 38 71 20 50 20Z')+
        stroke('M35 40Q36 30 44 28','white',5,.6)+'<ellipse cx="50" cy="78" rx="28" ry="6" fill="#c6a16a"/>'+
        group('clapper',co(50,83,8,'fill="#b99661"')),
      motion:{idle:[0,0,0,0,4],active:[0,.18,.5,12,1.25]}},
    lock: {name:'锁扣', en:'Living Lock', material:'银蓝 / 柔光锁体', verb:'弹性锁扣', size:24, palette:'slate',
      detail:['已锁定','等待解锁','正在解锁','已解锁','解锁失败','解锁不可用'],
      body:group('shackle',stroke('M31 47V31C31 6 69 6 69 31V47','#a2b3ca',10))+
        '<rect x="19" y="40" width="62" height="48" rx="17" fill="url(#fill)"/>'+
        co(50,59,6,'fill="#7c8da6"')+stroke('M50 62V73','#7c8da6',5),
      motion:{idle:[0,0,0,0,4],active:[0,.45,1,0,1.8]}},
    update: {name:'更新', en:'Living Update', material:'雾蓝 / 双向循环', verb:'能量流动', size:24, palette:'blue',
      detail:['更新就绪','等待更新','正在更新','更新完成','更新失败','更新不可用'],
      body:'<rect x="20" y="20" width="60" height="60" rx="22" fill="#a5c8e8" opacity=".22"/>'+
        group('rotor',stroke('M26 48A24 24 0 0 1 67 31L75 40M75 40V25M75 40H60','var(--update-top)',7)+
          stroke('M74 52A24 24 0 0 1 33 69L25 60M25 60V75M25 60H40','var(--update-bottom)',7))+
        co(50,50,6,'fill="#8cb2dc"'),
      motion:{idle:[0,.24,.7,0,4.6],active:[0,.4,1,0,1.65]}},
  };
  const common = {waiting:[0,.3,.8,0,4.8],success:[0,0,0,0,4],error:[0,0,0,0,4],disabled:[0,0,0,0,4]};
  const dims = ['x','y','stretch','tilt','period'];
  const styles = `
    :host{display:inline-block;vertical-align:middle;position:relative;width:var(--li-width);height:var(--li-height);
      color:var(--li-ink);--li-ink:#384963;--li-tip:#fff;--li-line:#d9e1ed;--li-focus:#4c70b0;
      --li-mark-bg:#f6f8fc;--li-ok:#397665;--li-error:#a54353;--li-wait:#667c99}
    :host([theme="dark"]){--li-ink:#e1eaf7;--li-tip:#282e3d;--li-line:#49536a;--li-focus:#a1c3ff;--li-mark-bg:#232d40;--li-ok:#9ee7cc;--li-error:#ffb2c0;--li-wait:#b9c9e7}
    @media(prefers-color-scheme:dark){:host(:not([theme="light"])){--li-ink:#e1eaf7;--li-tip:#282e3d;--li-line:#49536a;--li-focus:#a1c3ff;--li-mark-bg:#232d40;--li-ok:#9ee7cc;--li-error:#ffb2c0;--li-wait:#b9c9e7}}
    #hit{position:absolute;display:grid;place-items:center;inset:0;width:100%;height:100%;padding:0;border:0;
      border-radius:8px;background:none;color:inherit;cursor:default;-webkit-tap-highlight-color:transparent}
    #hit.action{cursor:pointer}
    #hit:focus-visible{outline:2px solid var(--li-focus);outline-offset:3px}
    #visual{pointer-events:none;position:absolute;inset:0;transform-origin:50% 55%;
      transition:transform var(--li-transition,.36s) cubic-bezier(.25,.8,.22,1),filter var(--li-transition,.36s)}
    #hit:not(.off):is(:hover,:focus-visible) #visual{transform:translateY(var(--li-hover, -1px)) scale(var(--li-hover-scale,1.025));filter:brightness(1.07)}
    #hit.action:active #visual{transform:scale(.98)}
    :host([reduced]) #visual{transition:none}
    :host([reduced]) #hit:is(:hover,:focus-visible,:active) #visual{transform:none}
    @media(prefers-reduced-motion:reduce){#visual{transition:none}#hit:is(:hover,:focus-visible,:active) #visual{transform:none}}
    svg{display:block;width:100%;height:100%;overflow:visible}
    #tip{box-sizing:border-box;position:absolute;z-index:3;top:calc(100% + 7px);left:50%;
      transform:translate(-50%,-3px) translateX(var(--li-tip-shift,0px));
      width:max-content;max-width:min(232px,calc(100vw - 16px));font:12px/1.45 system-ui,sans-serif;
      overflow-wrap:anywhere;white-space:normal;color:var(--li-ink);background:var(--li-tip);border:1px solid var(--li-line);
      box-shadow:0 4px 15px #0002;border-radius:7px;padding:6px 9px;visibility:hidden;opacity:0;pointer-events:none;
      transition:opacity .15s,transform .18s,visibility .15s}
    #hit:is(:hover,:focus-visible) + #tip:not(.dismissed){visibility:visible;opacity:1;transform:translate(-50%,0) translateX(var(--li-tip-shift,0px));transition-delay:.18s}
    @media(prefers-reduced-motion:reduce){#tip{transition:none;transform:translate(-50%,0) translateX(var(--li-tip-shift,0px))}}
    :host([reduced]) #tip{transition:none;transform:translate(-50%,0) translateX(var(--li-tip-shift,0px))}
  `;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const darkMedia = matchMedia('(prefers-color-scheme: dark)');
  const visible = new Set();
  let nextId = 0, frame = 0;
  const clamp = (n,min=0,max=1) => Math.max(min,Math.min(max,n));
  function defaults(icon, state) {
    const a = art[icon];
    return {...Object.fromEntries(dims.map((k,i)=>[k,(a.motion[state] ?? common[state] ?? common.disabled)[i]])),
      hoverLift:icon==='cloud'?2:.7, hoverScale:icon==='cloud'?3:2.5, transitionMs:360};
  }
  function clean(config) {
    const safe = {};
    if (!config || typeof config!=='object' || Array.isArray(config)) return safe;
    for (const state of states) {
      if (!config[state] || typeof config[state]!=='object') continue;
      const entries = Object.entries(numeric).filter(([key])=>Number.isFinite(config[state][key]))
        .map(([key,[min,max]])=>[key,clamp(config[state][key],min,max)]);
      if (entries.length) safe[state] = Object.fromEntries(entries);
    }
    return safe;
  }
  function tick(now) {
    frame = 0;
    let keep = false;
    for (const icon of visible) keep = icon.draw(now) || keep;
    if (keep) wake();
  }
  function wake() { if (!frame && visible.size && !document.hidden) frame=requestAnimationFrame(tick); }
  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries=>{
    for (const entry of entries) {
      const icon = entry.target;
      if (entry.isIntersecting && icon.isConnected) {visible.add(icon);icon.stopClock();icon.draw(performance.now());}
      else {visible.delete(icon);icon.stopClock();}
    }
    wake();
  }) : null;
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(frame);frame=0;for(const icon of visible) icon.stopClock();}
    else wake();
  });
  media.addEventListener('change',()=>{for (const icon of visible) icon.draw(performance.now());wake();});
  darkMedia.addEventListener('change',()=>{for (const icon of visible) icon.refreshPalette();});
  const hasIcon = (key) => Object.hasOwn(art,key);
  const escapeRefs = (str,uid) => str.replaceAll(/id="([a-z-]+)"/g,'data-art="$1" id="'+uid+'-$1"')
    .replaceAll(/url\(#([a-z-]+)\)/g,'url(#'+uid+'-$1)');
  const selectAttr = (value,choices,fallback) => choices.includes(value)?value:fallback;
  const statusPaths = {
    success:'m -4 0 2.6 2.6 5.8-6.1',error:'M0-4v4m0 3.3v.1',
    waiting:'M-4 0h.1M0 0h.1M4 0h.1',active:'M-4 2v-4m4 6v-8m4 6v-4',disabled:'m-3 3 6-6'
  };
  class LivingIcon extends HTMLElement {
    static observedAttributes=['icon','state','size','theme','label','action','reduced','decorative'];
    #uid = 'living-'+(++nextId);
    #art; #parts; #hit; #visual; #tip; #svg; #artMarkup; #root;
    #target={}; #values={}; #weights={}; #motion={}; #last=0; #phase=0; #angle=0; #counter=0; #pop=1; #seen;
    #click = (event)=> {
      if (!this.action || this.state==='disabled' || this.decorative) return;
      this.dispatchEvent(new CustomEvent('living-activate',{bubbles:true,composed:true,detail:{icon:this.icon,state:this.state,source:event.detail===0?'keyboard':'pointer'}}));
    };
    constructor(){
      super();
      this.#root=this.attachShadow({mode:'open'});
      this.#root.innerHTML='<style>'+styles+'</style><span id="mount"></span><span id="tip" role="tooltip"></span>';
      this.#visual=document.createElement('span');this.#visual.id='visual';
      this.#tip=this.#root.getElementById('tip');this.#tip.id=this.#uid+'-tip';
      const sheet=this.#root.querySelector('style');
      sheet.textContent=sheet.textContent.replaceAll('#tip','#'+this.#uid+'-tip').replace('+ #','~ #');
    }
    connectedCallback(){
      for(const k of ['icon','state','size','theme','label','action','reduced','decorative','motion']){
        if(Object.prototype.hasOwnProperty.call(this,k)){const value=this[k];delete this[k];this[k]=value;}
      }
      this.#sync();
      this.draw(performance.now());
      if(observer)observer.observe(this); else {visible.add(this);wake();}
    }
    disconnectedCallback(){observer?.unobserve(this);visible.delete(this);this.stopClock();if(!visible.size){cancelAnimationFrame(frame);frame=0;}}
    attributeChangedCallback(name,old,v){if(old!==v && this.isConnected)this.#sync();}
    get icon(){const k=this.getAttribute('icon');return hasIcon(k)?k:'cloud';}
    set icon(k){this.setAttribute('icon',k);}
    get state(){return selectAttr(this.getAttribute('state'),states,'idle');}
    set state(s){this.setAttribute('state',s);}
    get theme(){return selectAttr(this.getAttribute('theme'),['light','dark','auto'],'auto');}
    set theme(t){this.setAttribute('theme',t);}
    get size(){const v=Number(this.getAttribute('size'));return Number.isFinite(v)&&v>0?clamp(v,12,320):art[this.icon].size;}
    set size(v){if(v==null)this.removeAttribute('size');else this.setAttribute('size',v);}
    get label(){return this.getAttribute('label') || art[this.icon].detail[states.indexOf(this.state)];}
    set label(v){if(v)this.setAttribute('label',v);else this.removeAttribute('label');}
    get action(){return this.hasAttribute('action');}
    set action(v){this.toggleAttribute('action',Boolean(v));}
    get reduced(){return this.hasAttribute('reduced');}
    set reduced(v){this.toggleAttribute('reduced',Boolean(v));}
    get decorative(){return this.hasAttribute('decorative');}
    set decorative(v){this.toggleAttribute('decorative',Boolean(v));}
    get motion(){return clean(this.#motion);}
    set motion(cfg){this.#motion=clean(cfg);if(this.isConnected)this.#sync();}
    stopClock(){this.#last=0;}
    refreshPalette(){
      if(!this.#art||!this.#svg)return;
      const dark=this.theme==='dark'||(this.theme==='auto'&&darkMedia.matches);
      const [light,shade]=palettes[this.#art.palette];
      const cloud=dark
        ? '--high:#f8f5ff;--mid:#d7e4fa;--low:#a5b9d7;--blue:#91b3ff;--edge:#b4c4e1;--edge-alpha:.2;--shadow:0;--dot:#e1eaff'
        : '--high:#e1e6f5;--mid:#bdcfea;--low:#93a9d0;--blue:#87a9eb;--edge:#819bc6;--edge-alpha:.22;--shadow:.12;--dot:#8196bf';
      this.#svg.style.cssText=this.icon==='cloud'?cloud:'--start:'+light+';--end:'+shade+';--update-top:'+(dark?'#81a8d5':'#6a94c5')+';--update-bottom:'+(dark?'#b3cbe8':'#799ac2');
    }
    #place=()=>{
      this.#tip.classList.remove('dismissed');this.#positionTip();
    };
    #positionTip(){
      this.#tip.style.removeProperty('--li-tip-shift');
      const b=this.#tip.getBoundingClientRect(),w=document.documentElement.clientWidth;
      const x=b.right>w-8?w-8-b.right:b.left<8?8-b.left:0;
      if(x)this.#tip.style.setProperty('--li-tip-shift',x+'px');
    }
    #makeHit(){
      const interactive=this.action&&!this.decorative;
      const old=this.#hit;
      if(old && (old.tagName==='BUTTON')===interactive)return;
      const hit=this.#hit=document.createElement(interactive?'button':'span');
      hit.id='hit';
      if(interactive){hit.type='button';hit.addEventListener('click',this.#click);}
      hit.addEventListener('pointerenter',this.#place);
      hit.addEventListener('focus',this.#place);
      hit.addEventListener('keydown',e=>{if(e.key==='Escape')this.#tip.classList.add('dismissed');});
      hit.append(this.#visual);
      if(old)old.replaceWith(hit);else this.#root.getElementById('mount').replaceWith(hit);
    }
    #sync(){
      const a=art[this.icon], state=this.state;
      if(a!==this.#art){
        this.#art=a;
        const cloud=this.icon==='cloud', dim=cloud?'0 0 160 125':'0 0 100 100';
        const bx=cloud?125:76,by=cloud?92:77,scale=cloud?1.18:1;
        const marks=Object.entries(statusPaths).map(([state,path])=>group('mark-'+state,
          '<circle r="9.5" fill="var(--li-mark-bg)" stroke="currentColor" stroke-width=".8"/>'+p(path,
          'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"'),
          'opacity="0" transform="translate('+bx+' '+by+') scale('+scale+')" style="color:var(--li-'+({error:'error',success:'ok',waiting:'wait',active:'wait',disabled:'wait'}[state])+')"')).join('');
        this.#artMarkup=escapeRefs('<defs><linearGradient id="fill" x1="0" y1="0" x2="'+(a.palette==='honey'||a.palette==='blue'?'.8':'.9')+'" y2="1"><stop stop-color="var(--start)"/><stop offset="1" stop-color="var(--end)"/></linearGradient></defs>'+
          group('body',a.body)+marks,this.#uid);
        this.#visual.innerHTML='<svg viewBox="'+dim+'" aria-hidden="true" focusable="false">'+this.#artMarkup+'</svg>';
        this.#svg=this.#visual.firstElementChild;
        this.#parts=Object.fromEntries([...this.#svg.querySelectorAll('[data-part], [data-art]')].map(n=>[n.getAttribute('data-art')||n.dataset.part,n]));
        if(cloud)this.#parts.body=this.#svg.querySelector('[data-part=body]');
        this.refreshPalette();
        this.#seen=undefined;this.#weights={};
      } else this.refreshPalette();
      this.#makeHit();
      const hit=this.#hit, name=this.label;
      if(this.decorative){hit.setAttribute('aria-hidden','true');hit.removeAttribute('role');hit.removeAttribute('aria-label');hit.removeAttribute('tabindex');}
      else {
        hit.removeAttribute('aria-hidden');
        if(hit.tagName==='SPAN'){hit.setAttribute('role','img');hit.tabIndex=0;}
        hit.setAttribute('aria-label',name);
      }
      if(hit.tagName==='BUTTON'){hit.setAttribute('aria-disabled',String(state==='disabled'));hit.classList.toggle('action',state!=='disabled');}
      hit.classList.toggle('off',state==='disabled'||this.decorative);
      this.#tip.textContent=this.decorative?'':name;
      this.#tip.hidden=this.decorative;
      this.style.setProperty('--li-width',this.size+'px');
      this.style.setProperty('--li-height',(this.size*(this.icon==='cloud'?.75:1))+'px');
      this.#target={...defaults(this.icon,state),...this.#motion[state]};
      if(this.#seen!==state){
        const changed=this.#seen!==undefined;
        if(state==='success')this.#pop=changed?0:1;
        this.#seen=state;
      }
      this.#applyHover(this.#target);
      if(!this.decorative && this.#hit.matches(':hover,:focus-visible'))this.#positionTip();
      if(!Object.keys(this.#values).length || !this.#last || this.reduced || media.matches) this.draw(performance.now(),!this.#last);
      wake();
    }
    #applyHover(opts){
      const ratio=this.size/this.#art.size;
      // Small controls keep a comfortable, predictable hover footprint.
      this.style.setProperty('--li-hover',-Math.min(4,opts.hoverLift*ratio)+'px');
      this.style.setProperty('--li-hover-scale',1+opts.hoverScale/100);
      this.style.setProperty('--li-transition',opts.transitionMs+'ms');
    }
    draw(now, instant=false){
      if(!this.#parts||!this.isConnected)return false;
      const reduced=this.reduced||media.matches;
      const dt=this.#last?clamp((now-this.#last)/1000,0,.06):0;
      this.#last=now;
      const hard=instant||reduced||!Object.keys(this.#weights).length;
      const rate=1-Math.exp(-4.6*dt/(this.#target.transitionMs/1000));
      let fading=false;
      const toward=(value,goal)=>{
        if(hard || value===undefined || Math.abs(value-goal)<.001)return goal;
        fading=true;return value+(goal-value)*rate;
      };
      for(const key of states)this.#weights[key]=toward(this.#weights[key],Number(key===this.state));
      for(const key of dims)this.#values[key]=toward(this.#values[key],this.state==='disabled'&&key!=='period'?0:this.#target[key]);
      const w=this.#weights, m=this.#values, n=this.#parts, s=this.state, k=this.icon, isCloud=k==='cloud';
      const busy=w.active, waiting=w.waiting, error=w.error, disabled=w.disabled;
      const moving=dims.slice(0,4).some(key=>m[key]>.001);
      const rhythmic=busy>.001||(isCloud&&(waiting>.001||error>.001));
      if(!reduced&&(moving||rhythmic))this.#phase=(this.#phase+dt*Math.PI*2/Math.max(.6,m.period))%(Math.PI*2);
      const phase=this.#phase, wave=reduced?0:Math.sin(phase);
      const px=isCloud?125/(this.#art.size*.75):100/this.#art.size;
      const [cx,cy]=this.#art.pivot||(k==='bell'?[50,20]:[50,50]);
      if(reduced)this.#pop=1;
      const popOn=s==='success'&&this.#pop<1&&!reduced;
      if(popOn)this.#pop=clamp(this.#pop+dt/.48);
      const impulse=popOn?Math.sin(this.#pop*Math.PI*2)*Math.pow(1-this.#pop,2):0;
      const beat=k==='heart'?Math.max(0,wave)*Math.max(0,Math.cos(phase*2-.9)+.55)/1.55:wave;
      const flight = k==='mail'?Math.sin(phase-.75):wave;
      const mailwave=reduced?0:(k==='mail'?wave*(1-busy)+flight*busy:wave);
      const shiftX=isCloud?(reduced?0:Math.cos(phase))*m.x:mailwave*m.x;
      const shiftY=(k==='mail'? -mailwave:wave)*m.y-impulse*(isCloud?0:1.3);
      const deform=(reduced?0:beat)*m.stretch/100;
      const lean=(reduced?0:(k==='bell'?wave*(.7+.3*Math.cos(2*phase)):Math.sin(phase+1.05))*m.tilt);
      n.body.setAttribute('transform','translate('+(shiftX*px).toFixed(4)+' '+(shiftY*px).toFixed(4)+') translate('+cx+' '+cy+') rotate('+lean.toFixed(4)+') scale('+(1-deform+(isCloud?0:impulse*.05)).toFixed(5)+' '+(1+deform+(isCloud?0:impulse*.05)).toFixed(5)+') translate('+(-cx)+' '+(-cy)+')');
      n.body.setAttribute('opacity',(1-disabled*.48).toFixed(4));
      n.body.style.filter=disabled||error?'saturate('+(1-.65*error-.7*disabled)+')':'';
      if(isCloud){
        const rotation=reduced?0:dt*busy*(504/Math.max(.6,m.period));
        this.#angle=(this.#angle+rotation)%360;
        this.#counter=(this.#counter-rotation*.64)%360;
        n.aurora.setAttribute('opacity',busy.toFixed(4));
        n.aurora.setAttribute('transform','rotate('+(reduced?0:this.#angle)+' 80 60)');
        n.reverse.setAttribute('transform','rotate('+(reduced?0:this.#counter-this.#angle)+' 80 60)');
        n.rain.setAttribute('opacity',error.toFixed(4));n.queue.setAttribute('opacity',waiting.toFixed(4));
        Array.from(n.rain.children).forEach((d,i)=>{
          const f=(phase/Math.PI/2+i*.32)%1;
          d.setAttribute('opacity',reduced?1:Math.sin(f*Math.PI));d.setAttribute('transform','translate(0 '+(reduced?0:(-3+f*9))+')');
        });
        Array.from(n.queue.children).forEach((d,i)=>{
          d.setAttribute('opacity',reduced?1:.28+.72*(.5+.5*Math.sin(phase-i*1.2)));
        });
      }
      if(n.rays)n.rays.setAttribute('opacity',(.57+busy*(reduced?.43:(.25+.18*wave))).toFixed(3));
      if(n.fold)n.fold.setAttribute('transform','translate(59 11) skewY('+(wave*busy*9)+') translate(-59 -11)');
      if(n.cursor)n.cursor.setAttribute('opacity',(.53*w.idle+busy*(reduced?1:.55+.45*wave)).toFixed(3));
      if(n.trail)n.trail.setAttribute('opacity',(.82*(1-busy)+busy*(reduced?1:.72+.28*wave)).toFixed(3));
      if(n.check)n.check.setAttribute('opacity',w.success.toFixed(4));
      if(n.clapper)n.clapper.setAttribute('transform','translate('+(-wave*busy*3)+' 0)');
      if(n.shackle){const lift=(reduced?busy*.6:busy*(.45+.35*wave))*8+w.success*10;
        n.shackle.setAttribute('transform','translate(0 '+(-lift)+') rotate('+(lift*1.45)+' 31 42)');}
      if(n.rotor){this.#angle=(this.#angle+(reduced?0:dt*busy*360/Math.max(.6,m.period)))%360;
        n.rotor.setAttribute('transform','rotate('+(reduced?0:this.#angle)+' 50 50)');}
      for(const key of Object.keys(statusPaths)){
        let weight=w[key];
        if((isCloud && (key==='waiting'||key==='success')) || ((k==='lock'||k==='drop')&&key==='success') || (key==='active'&&!reduced))weight=0;
        n['mark-'+key].setAttribute('opacity',weight.toFixed(4));
      }
      return !reduced&&(fading||moving||rhythmic||popOn||Math.abs(impulse)>.001);
    }
  }
  const api = Object.freeze({
    version:VERSION, states, stateText, limits:numeric,
    catalog:Object.freeze(Object.entries(art).map(([id,a])=>Object.freeze({
      id,name:a.name,en:a.en,material:a.material,verb:a.verb,size:a.size,defaultState:a.defaultState||(id==='cloud'?'success':'idle'),
      labels:Object.freeze(Object.fromEntries(states.map((key,i)=>[key,a.detail[i]])))
    }))),
    defaults(icon,state){return defaults(hasIcon(icon)?icon:'cloud',states.includes(state)?state:'idle');},
    sanitizeMotion:clean
  });
  customElements.define('living-icon',LivingIcon);
  window.LivingIcons=api;
})();
