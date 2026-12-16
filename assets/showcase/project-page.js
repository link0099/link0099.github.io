(function projectPage(){
  const root=document.documentElement;
  const system=matchMedia('(prefers-color-scheme: dark)');
  const key='link.home.appearance.v2';
  const langKey='link.project.language';
  const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
  const save=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
  let mode=['dark','light'].includes(get(key)) ? get(key) : 'system';
  const isEnglish=()=>root.lang==='en';
  const t=(zh,en)=>isEnglish()?en:zh;
  const theme=()=>{root.dataset.theme=mode==='system'?(system.matches?'dark':'light'):mode};
  if(get(langKey))root.lang=get(langKey)==='en'?'en':'zh-Hans';
  theme();

  document.addEventListener('DOMContentLoaded',()=>{
    const $=s=>document.querySelector(s);
    const toggle=$('#appearance'),modes=$('#modes'),language=$('#language');
    const title=document.title;
    const paths={
      light:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
      dark:'M21 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10Z',
      system:'M3 4h18a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM12 16v4m-4 0h8'
    };
    function paintTheme(){
      theme();
      toggle.innerHTML=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[mode]}"/></svg>`;
      toggle.setAttribute('aria-label',t('外观','Appearance'));
      modes.querySelectorAll('button').forEach(option=>option.setAttribute('aria-pressed',String(mode===option.dataset.mode)));
    }
    function translate(){
      document.title=t(title,root.dataset.title);
      language.textContent=t('EN','中文');
      language.setAttribute('aria-label',t('English','切换为中文'));
      document.querySelectorAll('[data-en]').forEach(el=>{
        el.dataset.zh ??= el.textContent;
        el.textContent=t(el.dataset.zh,el.dataset.en);
      });
      document.querySelectorAll('[data-gallery] figure').forEach(figure=>{
        figure.querySelector('img').alt=figure.querySelector('strong').textContent;
      });
      const home=$('.home');
      home.setAttribute('aria-label',home.textContent+t('，返回博客主页',', back to blog'));
      paintTheme();
      document.dispatchEvent(new Event('project-language'));
    }
    function menu(open){
      modes.hidden=!open;
      toggle.setAttribute('aria-expanded',String(open));
      if(open)modes.querySelector('[aria-pressed=true]').focus();
    }
    toggle.onclick=()=>menu(modes.hidden);
    document.addEventListener('click',e=>{if(!modes.hidden&&!toggle.contains(e.target)&&!modes.contains(e.target))menu(false)});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!modes.hidden){menu(false);toggle.focus()}
    });
    modes.onclick=e=>{
      const option=e.target.closest('[data-mode]');
      if(!option)return;
      mode=option.dataset.mode;
      save(key,mode==='system'?null:mode);
      paintTheme();
      menu(false);
      toggle.focus();
    };
    system.addEventListener('change',paintTheme);
    language.onclick=()=>{
      root.lang=t('en','zh-Hans');
      save(langKey,t('zh-CN','en'));
      translate();
    };
    // Static projects can use the same frame with a gallery instead of a live demo.
    for(const gallery of document.querySelectorAll('[data-gallery]')){
      const slides=[...gallery.querySelectorAll('figure')];
      const picks=[...document.querySelectorAll('.picks button')];
      let selected=0,start;
      const viewer=document.createElement('dialog');
      viewer.className='art-viewer';
      viewer.innerHTML='<img alt=""><form method="dialog"><button autofocus>×</button></form>';
      gallery.appendChild(viewer);
      function select(i){
        selected=(i+slides.length)%slides.length;
        slides.forEach((slide,n)=>{slide.hidden=selected!==n});
        picks.forEach((pick,n)=>pick.setAttribute('aria-pressed',String(n===selected)));
        if(viewer.open){
          const img=slides[selected].querySelector('img');
          viewer.querySelector('img').src=img.src;
          viewer.querySelector('img').alt=img.alt;
          viewer.querySelector('button').setAttribute('aria-label',t('关闭','Close'));
          viewer.setAttribute('aria-label',img.alt);
        }
      }
      picks.forEach((pick,i)=>pick.onclick=()=>select(i));
      slides.forEach((slide,i)=>slide.querySelector('.art').onclick=()=>{viewer.showModal();select(i)});
      viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
      viewer.onclose=()=>slides[selected].querySelector('.art').focus({preventScroll:true});
      gallery.onkeydown=e=>{
        if(['ArrowLeft','ArrowRight'].includes(e.key)){
          e.preventDefault();
          select(selected+(e.key==='ArrowLeft'?-1:1));
          if(!viewer.open)picks[selected].focus({preventScroll:true});
        }
      };
      gallery.ontouchstart=e=>{start=e.touches[0]};
      gallery.ontouchend=e=>{
        if(!start)return;
        const end=e.changedTouches[0];
        if(Math.abs(end.clientX-start.clientX)>50 && Math.abs(end.clientY-start.clientY)<36)select(selected+(start.clientX>end.clientX?1:-1));
        start=null;
      };
    }
    translate();
  });
})();
