const root=document.documentElement, byId=id=>document.getElementById(id)
const language=byId('language'), appearance=byId('appearance'), options=byId('appearance-options')
const modes=[...options.querySelectorAll('button')]
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{if(v==='system')localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}}}
const content={
 en:{back:'Back to home',toggle:'中文',switchLabel:'Switch to Chinese',appearance:'Appearance',modes:['System','Light','Dark']},
 'zh-CN':{back:'返回主页',toggle:'EN',switchLabel:'切换到英文',appearance:'外观',modes:['跟随系统','浅色','深色']}
}
const description=byId('description'), projectTitle=byId('project-title')
let lang=store.get('link.project.language')==='zh-CN'?'zh-CN':'en'
let mode=store.get('link.home.appearance.v2')
if(!['light','dark'].includes(mode))mode='system'
function render(){
  const t=content[lang]
  root.lang=lang
  if(mode==='system')delete root.dataset.theme
  else root.dataset.theme=mode
  byId('back-label').textContent=t.back
  projectTitle.textContent=lang==='zh-CN'?projectTitle.dataset.zh:projectTitle.dataset.en
  description.textContent=lang==='zh-CN'?description.dataset.zh:description.dataset.en
  translateGallery()
  language.textContent=t.toggle
  language.setAttribute('aria-label',t.switchLabel)
  const icon=appearance.querySelector('svg')
  icon.replaceChildren(...icons[mode].map(([name,attributes])=>{
    const x=document.createElementNS('http://www.w3.org/2000/svg',name)
    for(const [k,v] of Object.entries(attributes))x.setAttribute(k,v)
    return x
  }))
  modes.forEach((button,i)=>{
    const active=button.dataset.choice===mode
    button.querySelector('[data-label]').textContent=t.modes[i]
    button.setAttribute('aria-pressed',String(active))
    if(active)appearance.setAttribute('aria-label',t.appearance+' · '+t.modes[i])
  })
}
const icons={
 system:[['rect',{x:3,y:4.5,width:18,height:12,rx:2}],['path',{d:'M8.5 20h7M12 16.5V20'}]],
 light:[['circle',{cx:12,cy:12,r:4}],['path',{d:'M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42'}]],
 dark:[['path',{d:'M20.5 15.3A8.7 8.7 0 0 1 8.7 3.5a8.8 8.8 0 1 0 11.8 11.8Z'}]]
}
function setOpen(open,restore=false){
  options.hidden=!open
  appearance.setAttribute('aria-expanded',String(open))
  if(restore)appearance.focus()
}
language.addEventListener('click',()=>{lang=lang==='en'?'zh-CN':'en';store.set('link.project.language',lang);render()})
appearance.addEventListener('click',()=>setOpen(options.hidden))
options.addEventListener('click',e=>{
  const b=e.target.closest('[data-choice]')
  if(!b)return
  mode=b.dataset.choice
  store.set('link.home.appearance.v2',mode)
  render()
  setOpen(false,true)
})
document.addEventListener('click',e=>{if(!e.target.closest('.tools'))setOpen(false)})
document.addEventListener('focusin',e=>{if(!options.hidden&&!e.target.closest('.tools'))setOpen(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!options.hidden)setOpen(false,true)})


const carousel=byId('carousel'), stage=byId('carousel-stage'), rail=byId('thumbnails')
const slides=[...stage.querySelectorAll('.slide')], thumbs=[...rail.querySelectorAll('.thumb')]
const stepPrev=byId('slide-prev'), stepNext=byId('slide-next')
const viewer=byId('viewer'), viewerImage=byId('viewer-image'), viewerCaption=byId('viewer-caption')
const prev=byId('prev'), next=byId('next'), closeViewer=byId('close')
const initialSlide=slides.findIndex(slide=>'#'+slide.id===location.hash)
let current=Math.max(0,initialSlide), touch=null, swipeAt=-Infinity
thumbs.forEach((button,i)=>{
  button.addEventListener('click',()=>showSlide(i,true))
})
function translateGallery(){
  const zh=lang==='zh-CN'
  carousel.setAttribute('aria-label',zh?'产品截图':'Product screenshots')
  carousel.setAttribute('aria-roledescription',zh?'轮播':'carousel')
  rail.setAttribute('aria-label',zh?'截图缩略图':'Screenshot thumbnails')
  slides.forEach(slide=>{slide.alt=zh?slide.dataset.zh:slide.dataset.en})
  thumbs.forEach((button,i)=>button.setAttribute('aria-label',(i+1)+' / '+slides.length+' · '+slides[i].alt))
  for(const b of [prev,stepPrev]) b.setAttribute('aria-label',zh?'上一张':'Previous screenshot')
  for(const b of [next,stepNext]) b.setAttribute('aria-label',zh?'下一张':'Next screenshot')
  closeViewer.setAttribute('aria-label',zh?'关闭预览':'Close preview')
  showSlide(current)
}
function showSlide(index,revealThumb=false){
  if(index<0||index>=slides.length)return
  current=index
  const pic=slides[index], position=(index+1)+' / '+slides.length
  stage.style.setProperty('--image-ratio',String(Number(pic.getAttribute('width'))/Number(pic.getAttribute('height')) || 1.6))
  slides.forEach((slide,i)=>{slide.hidden=i!==index})
  thumbs.forEach((button,i)=>button.setAttribute('aria-current',String(i===index)))
  const zh=lang==='zh-CN'
  byId('scene-title').textContent=zh?pic.dataset.titleZh:pic.dataset.titleEn
  byId('scene-description').textContent=zh?pic.dataset.copyZh:pic.dataset.copyEn
  byId('carousel-count').textContent=position
  stage.setAttribute('aria-label',(lang==='zh-CN'?'放大查看：':'Enlarge image: ')+pic.alt)
  stepPrev.disabled=prev.disabled=index===0
  stepNext.disabled=next.disabled=index===slides.length-1
  if(viewer.open){
    viewerImage.src=pic.src
    viewerImage.alt=pic.alt
    viewerCaption.textContent=pic.alt
    byId('viewer-count').textContent=position
  }
  if(revealThumb){
    const active=thumbs[index].getBoundingClientRect(), bounds=rail.getBoundingClientRect()
    if(active.left<bounds.left+4)rail.scrollLeft-=bounds.left-active.left+4
    if(active.right>bounds.right-4)rail.scrollLeft+=active.right-bounds.right+4
  }
}
function move(delta){showSlide(current+delta,true)}
stepPrev.addEventListener('click',()=>move(-1))
stepNext.addEventListener('click',()=>move(1))
prev.addEventListener('click',()=>move(-1))
next.addEventListener('click',()=>move(1))
stage.addEventListener('click',e=>{
  if(e.detail&&performance.now()-swipeAt<400)return
  viewer.showModal()
  showSlide(current)
})
stage.addEventListener('touchstart',e=>{
  touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null
},{passive:true})
stage.addEventListener('touchcancel',()=>{touch=null})
stage.addEventListener('touchend',e=>{
  if(!touch)return
  const [x,y]=touch
  touch=null
  const end=e.changedTouches[0]
  if(!end)return
  const dx=end.clientX-x,dy=end.clientY-y
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){
    if(e.cancelable)e.preventDefault()
    swipeAt=performance.now()
    move(dx<0?1:-1)
  }
},{passive:false})
closeViewer.addEventListener('click',()=>viewer.close())
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()})
viewer.addEventListener('close',()=>stage.focus({preventScroll:true}))
function arrowKeys(e){
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    move(e.key==='ArrowLeft'?-1:1)
  }
}
carousel.addEventListener('keydown',arrowKeys)
viewer.addEventListener('keydown',arrowKeys)
addEventListener('hashchange',()=>{const index=slides.findIndex(slide=>'#'+slide.id===location.hash);if(index>=0)showSlide(index,true)})

render()
