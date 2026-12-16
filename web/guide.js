'use strict'
const entryTypes={
 web:['打开即用','Globe','在浏览器中使用，无需安装桌面软件。'],
 install:['简单安装','Download','选择适合电脑的版本，安装或解压后使用。'],
 config:['需要配置','Settings2','先查看 README 的环境要求和配置步骤。'],
 code:['需要编程','CodeXml','适合结合代码使用，可以从项目示例开始。'],
 pro:['专业开发','Terminal','面向开发者，建议先了解依赖和构建环境。'],
 unknown:['暂未确认','CircleHelp','还无法判断上手方式，请先看作者的使用说明。']
}
const showroom=document.getElementById('showroom')
let entryFilter='',guideRequest,slideTimer
function guideFor(r,info={}){
 const picked=starterGuides[L(r.id)]||{}
 const topics=new Set((r.topics||[]).map(L))
 const tagged=tags=>tags.some(k=>topics.has(k))
 const level=picked.level||(info.level==='config'||tagged(['self-hosted','selfhosted','docker-compose'])?'config':
  tagged(['compiler','kernel','toolchain','operating-system','embedded-systems'])?'pro':
  info.level==='code'||tagged(['javascript-library','python-library','react-component','library','sdk','framework'])?'code':
  info.level==='install'?'install':'unknown')
 return {...info,...picked,level}
}
function entryBadge(r){
 const level=guideFor(r,quickReads.get(r.id)?.info?.guide).level
 const demo=httpsEntry(starterGuides[L(r.id)]?.demo)
 if(demo&&!activeZone()?.need){
  const title=level==='web'?'在线体验':'看演示'
  const host=new URL(demo).hostname
  return external(demo,title+ico('ArrowUpRight',12),'difficulty '+level+' quick-demo',
   'aria-label="'+e(label(r)+' · '+title+' · '+host)+'" title="'+e(entryTypes[level][0]+' · '+host)+'"')
 }
 return level==='unknown'?'':'<span class="difficulty '+level+'" title="'+e(entryTypes[level][2])+'">'+entryTypes[level][0]+'</span>'
}
function collectionMatches(){
 return db.collection.filter(r=>(!group||r.group===group)&&(!entryFilter||guideFor(r).level===entryFilter))
}
function renderEntryFilter(){
 const box=$('#entry-filter')
 box.hidden=page!=='home'||pref.feed!=='collection'||activeZone()
 if(box.hidden){entryFilter='';return}
 const rows=db.collection.filter(r=>!group||r.group===group)
 const levels=rows.map(r=>guideFor(r).level)
 if(!levels.includes(entryFilter))entryFilter=''
 box.innerHTML=['',...Object.keys(entryTypes)].map(key=>{
  const count=key?levels.filter(l=>key===l).length:rows.length
  if(!count)return ''
  return '<button '+act('entry-filter',key)+' aria-pressed="'+(key===entryFilter)+'">'+
   (key?entryTypes[key][0]:'全部方式')+'<span>'+count+'</span></button>'
 }).join('')
}
function httpsEntry(u){
 const link=safeSite(u)
 return link.startsWith('https://')?link:''
}
function launchLink(href,title,symbol,cls){
 const link=httpsEntry(href)
 if(!link)return ''
 const domain=new URL(link).hostname.replace(/^www\./,'')
 return external(link,ico(symbol,17)+'<span>'+title+'<small>'+e(domain)+'</small></span>'+ico('ArrowUpRight',15),cls,'title="'+e(link)+'"')
}
function renderGuide(info){
 const root=$('#starter')
 const g=guideFor(detail,info)
 const [title,symbol,hint]=entryTypes[g.level]
 const demo=launchLink(g.demo,starterGuides[L(detail.id)]?.demo?'在线体验':'作者演示','Play','try-site')
 const hasDownload=g.download||g.level==='install'
 const download='<button '+act('releases')+' class="try-download">'+ico('Download',17)+'<span>'+
  (hasDownload?'下载成品':'查找成品')+'<small>'+(g.download?'官网 · GitHub':'GitHub 发行版')+'</small></span>'+ico('ChevronRight',15)+'</button>'
 root.innerHTML='<div class="entry-line"><strong class="difficulty '+g.level+'">'+ico(symbol,14)+title+'</strong><span>'+
  e(locale==='zh'&&g.note||ui(hint))+'</span></div><div class="entry-links">'+demo+download+'</div><div id="showcase" hidden></div>'
 const video=launchLink(g.video,'演示视频','Play','video-link')
 if(video)root.querySelector('.entry-links').insertAdjacentHTML('beforeend',video)
 const site=db.siteShots?.[L(detail.id)]
 if(site?.length){
  const btn=document.createElement('button')
  btn.className='site-preview'
  btn.innerHTML=ico('GalleryHorizontalEnd',17)+'<span>官网预览<small>'+e(new URL(site[0][0]).hostname)+'</small></span>'+ico('ChevronRight',15)
  btn.onclick=()=>{
   const shots=site.map(([src,alt],slot)=>({src,alt,site:true,slot}))
   pictures=shots
   showPictures(0)
  }
  root.querySelector('.entry-links').append(btn)
 }
}
function closeGuide(){
 clearTimeout(slideTimer)
 pictures=[];readmePictures=[]
 guideRequest?.abort()
 if(showroom.open)showroom.close()
}
function startGuide(){
 closeGuide()
 renderGuide()
}
async function applyGuide(info,current){
 if(!info.guide){
  // Older cached text remains readable while its media metadata is upgraded.
  await pause(280)
  if(!current())return
  guideRequest=new AbortController()
  try{
   const fresh=await api('preview?guide=1&id='+encodeURIComponent(detail.id),null,14500,guideRequest.signal)
   if(!current()||!fresh.guide)return
   keepRead(detail.id,fresh)
   info=fresh
  }catch{return}
 }
 if(!current())return
 renderGuide(info.guide)
 const card=$$('.card').find(el=>el.dataset.v===detail.id)
 if(card)card.querySelector('.author-line').innerHTML='<span>'+e(detail.id.split('/')[0])+'</span>'+entryBadge(detail)
 const shots=(info.guide?.shots||[]).map((s,slot)=>({...s,slot,version:info.at})).filter(s=>httpsEntry(s.src)).slice(0,8)
 if(!shots.length)return
 // Rapidly skipped projects never trigger image requests.
 slideTimer=setTimeout(()=>{if(current())startPictures(shots)},180)
}

let pictures=[],readmePictures=[],pictureIndex=0,compare=false
function startPictures(shots){
 readmePictures=shots
 if(showroom.open&&pictures[0]?.site)return
 pictures=shots
 pictureIndex=0
 compare=false
 paintPreview()
}
function photoLabel(n){
 const shot=pictures[n]
 return (shot.gif?'动图':'图片')+' '+(n+1)+' / '+pictures.length
}
function previewImage(n,onReady){
 const set=pictures,img=new Image()
 img.alt=set[n].alt||detail.id+' 项目效果'
 img.referrerPolicy='no-referrer'
 img.decoding='async'
 const failed=()=>{
  if(set!==pictures||!panel.open)return
  pictures=set.filter((_,i)=>i!==n)
  if(!set[n].site)readmePictures=pictures
  pictureIndex=Math.max(0,Math.min(pictureIndex,pictures.length-1))
  if(pictures.length<2)compare=false
  if(showroom.open&&showroom.classList.contains('gallery')){
   if(pictures.length)paintPictures()
   else {
    showroom.querySelector('.picture-stage').innerHTML='<div class="no-file">预览暂时不可用。'+external(set[n].src,'打开原图 '+ico('ArrowUpRight',14),'text-btn')+'</div>'
    showroom.querySelector('.room-foot').replaceChildren()
    const pair=showroom.querySelector('.compare')
    if(pair)pair.hidden=true
   }
  }
  if(!set[n].site)paintPreview()
 }
 img.onerror=failed
 img.onload=()=>{
  if(set!==pictures||!panel.open)return
  if(img.naturalWidth<150||img.naturalHeight<85||img.naturalWidth>img.naturalHeight*8)return failed()
  onReady?.()
 }
 img.src='/api/picture?id='+encodeURIComponent(detail.id)+'&slot='+set[n].slot+'&site='+(set[n].site?1:0)+'&v='+(set[n].version||1)
 return img
}
function paintPreview(){
 const box=$('#showcase')
 if(!box||pictures[0]?.site)return
 box.hidden=true
 box.replaceChildren()
 if(!pictures.length){
  box.hidden=false
  box.innerHTML=external(url(detail)+'#readme','预览暂不可用，去 README 看原图 '+ico('ArrowUpRight',14),'text-btn preview-fallback')
  return
 }
 const n=pictureIndex
 const btn=document.createElement('button')
 btn.dataset.a='show-picture';btn.dataset.v=n
 btn.className='cover-picture';btn.title='放大项目效果'
 btn.innerHTML='<span class="picture-count">'+ico('GalleryHorizontalEnd',14)+photoLabel(n)+'</span>'
 box.hidden=false
 const pending=document.createElement('button')
 pending.className='text-btn preview-fallback'
 pending.innerHTML=ico('GalleryHorizontalEnd',15)+'项目效果 · '+pictures.length+' 张'+ico('ChevronRight',14)
 pending.dataset.a='show-picture';pending.dataset.v=n
 btn.hidden=true
 box.append(pending,btn)
 btn.prepend(previewImage(n,()=>{
  if(btn.isConnected&&$('.panelbody').scrollTop<50){pending.remove();btn.hidden=false}
 }))
}
function showPictures(n){
 if(!pictures[n])return
 pictureIndex=n;compare=false
 showroom.className='gallery'
 showroom.innerHTML='<div class="room-head"><h2 id="room-title">'+(pictures[n].site?'官网预览':'项目效果')+'</h2><span>'+e(detail.id)+'</span>'+
  (pictures.length>1?'<button class="small-btn compare" data-room="compare" aria-pressed="false">'+ico('Layers',16)+'并排对比</button>':'')+
  roomClose()+'</div><div class="picture-stage"></div><div class="room-foot"></div>'
 paintPictures()
 showroom.showModal()
}
const roomClose=()=>'<button class="icon" aria-label="关闭" data-room="close">'+ico('X')+'</button>'
function paintPictures(){
 const stage=showroom.querySelector('.picture-stage'),foot=showroom.querySelector('.room-foot')
 stage.classList.toggle('pair',compare)
 stage.replaceChildren()
 const current=pictureIndex,next=(current+1)%pictures.length
 const pair=showroom.querySelector('.compare')
 if(pair){pair.hidden=pictures.length<2;pair.setAttribute('aria-pressed',String(compare))}
 const set=compare?[current,next]:[current]
 for(const n of set){
  const figure=document.createElement('figure')
  figure.className='loading-picture'
  const img=previewImage(n,()=>figure.classList.remove('loading-picture'))
  figure.append(img)
  const caption=document.createElement('figcaption')
  caption.textContent=(compare?photoLabel(n)+'  ':'')+(pictures[n].alt||'来自项目 README')
  figure.append(caption)
  stage.append(figure)
 }
 const arrow=(which,icoName,label)=>'<button data-room="'+which+'" class="icon" aria-label="'+label+'" '+(pictures.length<2?'disabled':'')+'>'+ico(icoName,20)+'</button>'
 foot.innerHTML=arrow('back','ChevronLeft','上一张')+'<span aria-live="polite">'+photoLabel(current)+'</span>'+
  arrow('forward','ChevronRight','下一张')+external(pictures[current].src,'原图 '+ico('ArrowUpRight',14),'text-btn')
}
function changePicture(action){
 if(!pictures.length)return
 if(action==='compare')compare=!compare
 else pictureIndex=(pictureIndex+(action==='back'?-1:1)+pictures.length)%pictures.length
 paintPictures()
 paintPreview()
}

const systems={windows:'Windows',mac:'macOS',linux:'Linux'}
const processors={x64:'x64',arm64:'ARM64',x86:'x86',universal:'通用',unknown:'架构未标明'}
let releaseQuery
function desktopArch(){
 const c=db.cpu
 return /arm64|aarch64/.test(c)?'arm64':/amd64|x86_64/.test(c)?'x64':/i.86|^x86$/.test(c)?'x86':''
}
function presentFiles(data,os,arch){
 const main=showroom.querySelector('.artifacts')
 const files=data.files.filter(f=>f.os===os&&(!arch||[arch,'unknown','universal'].includes(f.arch)))
 const rank=f=>(f.arch==='unknown'?20:0)+(f.kind==='安装包'?0:f.kind==='便携版'?2:f.kind==='压缩包'?4:3)+(/usersetup/i.test(f.name)?-1:0)
 const item=f=>{
  const size=f.size?' · '+(f.size/1048576).toFixed(1)+' MB':''
  return external(f.url,'<span><b>'+e(f.kind)+' · '+e(processors[f.arch])+size+'</b><small>'+e(f.name)+'</small></span>'+ico('Download',17),'artifact','title="'+e(f.url)+'"')
 }
 const other=data.files.filter(f=>f.os===os).length
 const unavailable=data.offline?'暂时连不上 GitHub。请使用下方官方入口。':
   !data.version?'没找到公开的正式发行版。':other?'未找到匹配架构的文件，试试「全部架构」。':
   '没有识别到 '+systems[os]+' 成品。其他平台或官网可能有适用版本。'
 main.innerHTML='<div class="release-header">GitHub 发行版 <b>'+e(data.version)+'</b></div>'+
  (files.length?files.sort((a,b)=>rank(a)-rank(b)).map(item).join(''):'<p class="no-file">'+unavailable+
    (data.offline?' <button class="text-btn" data-a="releases">重试</button>':'')+'</p>')
}
async function showReleases(){
 const r=detail,site=starterGuides[L(r.id)]?.download
 const os=db.system==='darwin'?'mac':db.system==='linux'?'linux':'windows'
 const arch=desktopArch()
 const choices=(label,key,items,current)=>'<label>'+label+'<select id="'+key+'">'+
  Object.entries(items).map(([v,title])=>'<option value="'+v+'" '+(current===v?'selected':'')+'>'+title+'</option>').join('')+'</select></label>'
 showroom.className='downloads'
 showroom.innerHTML='<div class="room-head"><h2 id="room-title">下载成品</h2>'+roomClose()+'</div><p class="release-id">'+e(r.id)+'</p>'+
  '<div class="platforms">'+choices('操作系统','desktop-os',systems,os)+
  choices('处理器','desktop-cpu',{'':'全部架构',x64:'x64',arm64:'ARM64',x86:'x86'},arch)+'</div>'+
  '<div class="artifacts" role="status"><p class="no-file"><span class="spin">'+ico('Loader',17)+'</span> 正在查找最新正式版…</p></div>'+
  '<div class="release-links">'+launchLink(site,'官网下载','Globe','try-site')+
   launchLink(url(r)+'/releases','全部发行版','Github','try-download')+'</div>'+
  '<p class="download-tip">文件由项目作者发布，按文件名推断用途。请核对系统、架构和来源。Source code 是源码，需要自行构建。</p>'
 if(!showroom.open)showroom.showModal()
 releaseQuery?.abort()
 const query=releaseQuery=new AbortController()
 let data
 try{data=await api('releases?id='+encodeURIComponent(r.id),null,45000,query.signal)}
 catch{data={version:'',files:[],offline:true}}
 if(query.signal.aborted||detail!==r||!showroom.open||releaseQuery!==query)return
 const update=()=>presentFiles(data,$('#desktop-os').value,$('#desktop-cpu').value)
 $('#desktop-os').onchange=$('#desktop-cpu').onchange=update
 update()
}
showroom.addEventListener('click',event=>{
 const action=event.target.closest('[data-room]')?.dataset.room
 if(action==='close')showroom.close()
 else if(action)changePicture(action)
 else if(event.target===showroom){
  const r=showroom.getBoundingClientRect()
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)showroom.close()
 }
})
showroom.addEventListener('keydown',event=>{
 if(showroom.classList.contains('gallery')&&['ArrowLeft','ArrowRight'].includes(event.key)){
  event.preventDefault()
  changePicture(event.key==='ArrowLeft'?'back':'forward')
 }
})
showroom.addEventListener('close',()=>{
 if(showroom.open)return
 releaseQuery?.abort()
 if(panel.open&&pictures!==readmePictures){
  if(readmePictures.length)startPictures(readmePictures)
  else pictures=readmePictures
 }
 showroom.replaceChildren()
})
