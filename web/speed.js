'use strict'
// Keep foreground work ahead of speculative requests on the local HTTP connection pool.
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const previewJobs=new Map(),quickReads=new Map()
function localCache(name,table,limit){
 const ready=new Promise(resolve=>{
   try{
    const req=indexedDB.open(name,1)
    req.onupgradeneeded=()=>req.result.createObjectStore(table).createIndex('stored','stored')
    req.onsuccess=()=>resolve(req.result)
    req.onerror=req.onblocked=()=>resolve(null)
   }catch{resolve(null)}
 })
 async function get(id){
  const db=await ready
  if(!db)return
  return new Promise(resolve=>{
   try{
    const req=db.transaction(table).objectStore(table).get(id)
    req.onsuccess=()=>resolve(req.result)
    req.onerror=()=>resolve()
   }catch{resolve()}
  })
 }
 async function put(id,value){
  const storage=await ready
  if(!storage)return
  try{
   const store=storage.transaction(table,'readwrite').objectStore(table)
   if(!pref.keepHistory)return
   store.put(value,id)
   const size=store.count()
   size.onsuccess=()=>{
    let remove=size.result-limit
    if(remove<=0)return
    const oldest=store.index('stored').openCursor()
    oldest.onsuccess=()=>{
     const row=oldest.result
     if(!row||!remove)return
     row.delete();remove--;row.continue()
    }
   }
  }catch{}
 }
 async function clear(){
  const storage=await ready
  try{storage?.transaction(table,'readwrite').objectStore(table).clear()}catch{}
 }
 return {get,put,clear}
}
const previews=localCache('gg.reader.cache','previews',400)
const translations=localCache('gg.translations.v1','sentences',3000)
function forgetReadingCache(){
 preparedRead=null;recentReaders.clear();quickReads.clear();transCache.clear();previews.clear();translations.clear()
}
function keepRead(id,info){
 const value={info,stored:Date.now()}
 quickReads.set(id,value)
 if(quickReads.size>120)quickReads.delete(quickReads.keys().next().value)
 if(pref.keepHistory)previews.put(id,value)
}
async function requestRead(id,valid,background){
 if(!valid())return
 const active=previewJobs.get(id)
 if(active){if(!background)active.background=false;return active.promise}
 // A slow hover or skipped project must not hold up the item on screen.
 if(previewJobs.size>=2){
  if(background)return
  const [oldId,old]=[...previewJobs].find(([,job])=>job.background)||previewJobs.entries().next().value
  previewJobs.delete(oldId)
  old.controller.abort()
 }
 const job={controller:new AbortController(),background}
 job.promise=api('preview?id='+encodeURIComponent(id),null,15500,job.controller.signal).then(info=>{
  if(info?.blocks?.length)keepRead(id,info)
  return info
 }).finally(()=>{if(previewJobs.get(id)===job)previewJobs.delete(id)})
 previewJobs.set(id,job)
 return job.promise
}
let lastOpen=-Infinity
async function readProject(r,valid,background=false,retry=false){
 const id=r.id,now=performance.now()
 const rapid=!background&&!retry&&now-lastOpen<160
 if(!background)lastOpen=now
 if(!retry){
  const cached=quickReads.get(id)||(pref.keepHistory?await Promise.race([previews.get(id),pause(75)]):null)
  if(cached?.info?.blocks?.length){
   quickReads.set(id,cached)
   if(quickReads.size>120)quickReads.delete(quickReads.keys().next().value)
   if(Date.now()-cached.stored>86400000&&valid())requestRead(id,valid,true).catch(()=>{})
   return cached.info
  }
 }
 if(!valid())return
 if(rapid&&(r.online||r.backup)&&!previewJobs.has(id))await pause(32)
 return requestRead(id,valid,background)
}
let warmTimer,hoverTimer
function warmNext(gen){
 clearTimeout(warmTimer)
 warmTimer=setTimeout(()=>{
  const valid=()=>gen===previewGen&&panel.open&&!document.hidden
  if(!valid())return
  const target=browse[pos+1]||(randomMode?nextDraw(walkScope()):null)
  if(!target)return
  const anchor=$('.panelbody')
  // The introduction can be ready while a slow README is still in flight.
  if(!pref.english&&needTranslation(target))translateDescription(target,anchor,0)
  readProject(target,valid,true).then(info=>{
   if(!info?.blocks?.length||!valid()||recentReaders.get(target.id)?.blocks===info.blocks)return
   const rows=linesFrom(info.blocks)
   preparedRead={blocks:info.blocks,rows}
   if(readingMode==='en')return
   const next=rows.find(row=>row.english&&row.tag!=='h'&&!curatedTranslation(row.text)&&!suppliedIntro(target,row.text))
   if(next&&valid())translate(next.text,anchor,0,readmeLiterals(next.text,next.literals,target))
  }).catch(()=>{})
 },190)
}
document.addEventListener('pointerover',event=>{
 const card=event.target.closest('.card')
 if(!card||card.contains(event.relatedTarget))return
 clearTimeout(hoverTimer)
 hoverTimer=setTimeout(()=>{
  const valid=()=>card.isConnected&&card.matches(':hover')&&!panel.open&&!document.hidden
  const r=shown.find(r=>r.id===card.dataset.v)
  if(valid()&&r&&!previewJobs.size)readProject(r,valid,true).catch(()=>{})
 },230)
})
// Use an idle moment to get the first online random project ready. Choosing it
// does not advance the trail. Later draws are prefetched from the detail panel.
let primed=false,primeTimer
function primeDiscovery(){
 if(primed||!inMix()||panel.open||document.hidden)return
 clearTimeout(primeTimer)
 primeTimer=setTimeout(()=>{
  if(primed||panel.open||!inMix()||document.hidden||previewJobs.size)return
  const scope=walkScope()
  if(!(scope?[scope]:diverse).some(g=>(zonePool(g)||extraByField[g]).rows.length))return
  const r=nextDraw(scope)
  if(!r)return
  primed=true
  readProject(r,()=>!document.hidden&&inMix()&&walkScope()===scope&&!panel.open,true).catch(()=>{})
 },450)
}
// One translation is enough to saturate the local model. Discard work for detached panels.
const pendingText=[]
let translating=false
// The same English sentence may contain different project names or inline code.
const translationKey=(text,literals)=>JSON.stringify(hasHan(text)?[text,literals,'mixed-v2']:[text,literals])
function cachedSummary(r){
 const raw=descriptionText(r)
 if(raw&&transCache.size)return transCache.get(translationKey(raw,readmeLiterals(raw,[],r)))
}
function finishText(job,out){
 if(out&&out!==job.text){
  transCache.set(job.key,out)
  if(transCache.size>1800)transCache.delete(transCache.keys().next().value)
 }
 transPending.delete(job.key)
 job.resolve(out||job.text)
}
async function scheduleText(job){
 if(job.keep){
  const hit=await Promise.race([translations.get(job.key),pause(50)])
  if(typeof hit?.text==='string'&&hit.text)return finishText(job,hit.text)
 }
 pendingText.push(job)
 processText()
}
function translate(text,element=null,priority=3,literals=[]){
 const reviewedText=curatedTranslation(text)
 if(reviewedText)return Promise.resolve(reviewedText)
 const key=translationKey(text,literals)
 if(transCache.has(key))return Promise.resolve(transCache.get(key))
 const pending=transPending.get(key)
 if(pending){
  pending.priority=Math.max(priority,pending.priority)
  pending.targets.add(element)
  processText()
  return pending.result
 }
 let resolve
 const result=new Promise(done=>resolve=done)
 const job={key,text,result,resolve,priority,targets:new Set([element]),literals,keep:!!element&&pref.keepHistory}
 transPending.set(key,job)
 scheduleText(job)
 return result
}
async function processText(){
 if(translating)return
 translating=true
 while(pendingText.length){
  // Don't run the cards behind the dialog ahead of the next project.
  // A queued card can still be promoted if the user opens that exact item.
  const foreground=job=>[...job.targets].some(el=>!el||el.isConnected&&panel.contains(el))
  let index=-1
  for(let i=pendingText.length-1;i>=0;i--){
   const job=pendingText[i]
   if(panel.open&&job.priority===1&&!foreground(job)&&[...job.targets].some(el=>el?.isConnected))continue
   if(index<0||job.priority>=pendingText[index].priority)index=i
  }
  if(index<0)break
  const [job]=pendingText.splice(index,1),{text}=job
  let out=text
  if([...job.targets].some(el=>!el||el.isConnected)){
   try{
    out=await translateProse(job)
    if(job.keep&&pref.keepHistory&&out&&out!==text)translations.put(job.key,{text:out,stored:Date.now()})
   }catch{}
  }
  finishText(job,out)
 }
 translating=false
}
// Native lazy loading can schedule dozens of remote avatars at once. The initials stay visible
// until a decoded image is available, and offscreen cards leave the work queue.
const visibleAvatars=new Set()
let fetchingAvatar=false
const imageWatch=new IntersectionObserver(events=>{
 for(const {target,isIntersecting} of events){
  if(isIntersecting)visibleAvatars.add(target)
  else visibleAvatars.delete(target)
 }
 processAvatars()
},{rootMargin:'80px'})
async function processAvatars(){
 if(fetchingAvatar)return
 fetchingAvatar=true
 while(visibleAvatars.size){
  const img=[...visibleAvatars].find(el=>el.closest('dialog[open]'))||visibleAvatars.values().next().value
  visibleAvatars.delete(img);imageWatch.unobserve(img)
  if(!img.isConnected||!img.dataset.src)continue
  try{img.src=img.dataset.src;await img.decode();img.classList.remove('pending')}catch{}
 }
 fetchingAvatar=false
}
function watchImages(root){
 for(const img of root.querySelectorAll('img[data-src]'))imageWatch.observe(img)
}
