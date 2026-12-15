'use strict'
// Each field keeps a small rolling buffer. The search cursor outlives the rows.
const moreTopics={
 '视觉设计':'ui-design fonts icons color-palette illustration figma drawing svg design-resources animation',
 '音乐声音':'audio music-visualizer daw sound-design vst synthesizers sound music-theory sheet-music sequencer',
 '摄影影像':'video-editing raw photo-management photo-editor image-editor video-player timelapse photo-album video-processing camera',
 '游戏互动':'game-development godot game-2d roguelike card-game simulation-game sandbox-game retro-games interactive-fiction chess',
 '科学自然':'openstreetmap climate weather astronomy-visualization planetarium ecology maps mathematics physics simulation',
 '阅读学习':'dictionary education-apps study language-tools reading epub spaced-repetition e-learning books learning',
 '创意编程':'threejs shaders procedural-generation processing glsl ascii-art generative graphics fractals visualization',
 '生活效率':'todo calendar finance fitness budgeting task-management home-automation cookbook habits markdown-editor',
 '开发工具':'text-editor git gui terminal-emulator static-site-generator documentation code-formatting database devtools testing',
 'AI 专区':'computer-vision deep-learning natural-language-processing inference speech-recognition'
}
const stream={added:0,failed:0,resume:0,error:'',timer:0,last:'',waiting:'',batch:false}
const attempted={}
const perRequest=8400
const inMix=()=>page==='home'&&pref?.feed==='mix'
const browsing=()=>!!db&&!document.hidden&&(inMix()||randomMode||stream.waiting==='draw')
const streamGroup=()=>inMix()?field:''
function readLocal(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
function saveLocal(key,value){
 try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
function loadField(g){
 const saved=readLocal('gg.field.'+g,{})
 return {at:+saved.at||0,turn:+saved.turn||0,cursors:saved.cursors||{},rows:Array.isArray(saved.rows)?saved.rows:[]}
}
function selectRows(items,g,known,allowAI=g==='AI 专区'){
 const rows=[]
 for(const r of items){
  if(!r?.raw||!/^[a-zA-Z0-9][\w-]*\/[\w.-]+$/.test(r.id)||known.has(L(r.id)))continue
  if(!allowAI&&aiTest.test([r.id,r.raw,...(r.topics||[])].join(' ')))continue
  known.add(L(r.id))
  rows.push({...r,group:g,online:true})
 }
 return rows
}
function searchPlan(g,cache){
 if(cache.spec?.keyword){
  const topic='keyword'
  const q=cache.spec.keyword+' archived:false fork:false'
  return {q,topic,page:cache.turn+1,window:0}
 }
 const tags=cache.spec?.topics||fields[g].slice(2).concat(moreTopics[g].split(' '))
 const index=cache.turn%tags.length
 const topic=tags[index]
 const cursor=cache.cursors[topic]||{page:1,window:0}
 // Rotate broad pages, recent creations and narrower date ranges on deep dives.
 const recent=index%4===2
 let range=recent?'stars:>3':'stars:>15'
 const iso=d=>d.toISOString().slice(0,10)
 if(cursor.window){
  const to=new Date()
  to.setUTCMonth(to.getUTCMonth()-(cursor.window-1)*6)
  const from=new Date(to)
  from.setUTCMonth(from.getUTCMonth()-6)
  range='stars:>3 created:'+iso(from)+'..'+iso(to)
 }else if(recent)range+=' created:>='+iso(new Date(Date.now()-365*86400000))
 const q='topic:'+topic+' archived:false fork:false '+range+(g==='AI 专区'||cache.spec?.allowAI?'':' -topic:ai -topic:llm')
 return {q,topic,page:cursor.page,window:cursor.window}
}
function advancePlan(cache,plan,count){
 const next=plan.page>=10||count<20
 cache.cursors[plan.topic]=next?{page:1,window:(plan.window+1)%36}:{page:plan.page+1,window:plan.window}
 cache.turn++
 cache.at=Date.now()
}
function stock(g){
 return (zonePool(g)||extraByField[g]).rows.reduce((n,r)=>n+(!hiddenProject(r)&&!dealtIDs.has(L(r.id))&&!pastCards.has(L(r.id))&&!presented.has(L(r.id))?1:0),0)
}
function neededField(){
 const g=streamGroup()
 const special=zonePool(g)
 if(special)return !special.done&&(!special.at||stock(g)<24||stream.waiting||stream.batch)?g:''
 const stale=k=>new Date(extraByField[k].at).toDateString()!==dateKey
 if(g)return stock(g)<60||stale(g)||stream.waiting||stream.batch?g:''
 const groups=cycle(diverse,fieldDay).map(k=>({k,n:stock(k),at:attempted[k]||extraByField[k].at}))
 const need=groups.filter(b=>b.n<18||stale(b.k)||stream.waiting||stream.batch)
 return need.sort((a,b)=>a.at-b.at||a.n-b.n)[0]?.k||''
}
function planFill(delay=0){
 clearTimeout(stream.timer)
 if(!browsing())return
 stream.timer=setTimeout(fillBuffer,delay)
}
async function fillBuffer(){
 if(!browsing())return
 const g=neededField()
 if(!g){refreshStatus();planFill(60000);return}
 const special=zonePool(g)
 // Selecting a new area is an explicit search. Later pages share the usual
 // rate limit with discovery. A server-requested cooldown applies to both.
 const initial=special&&!special.started&&stream.error!=='limit'
 if(flight.has(g)||flight.size&&!initial)return
 const wait=initial?0:Math.max(stream.resume,readLocal('gg.nextSearch',0))-Date.now()
 if(wait>0){refreshStatus();planFill(wait+30);return}
 // Reserve search capacity for manual queries and coordinate visible app windows.
 const start=async()=>{
  if(!browsing()||g!==neededField()||special!==zonePool(g)||flight.has(g))return
  if(!initial&&(flight.size||readLocal('gg.nextSearch',0)>Date.now()))return
  if(special)special.started=true
  stream.resume=Date.now()+perRequest
  saveLocal('gg.nextSearch',stream.resume)
  const cache=special||extraByField[g],plan=searchPlan(g,cache)
  attempted[g]=Date.now()
  const request=api('search',{q:plan.q,page:plan.page},19000,special?.controller.signal)
  flight.set(g,request);refreshStatus()
  let count=0
  try{
   const data=await request
   if(special&&special!==zonePool(g))return
   const known=new Set((special?cache.rows:[...catalog,...liveRows()]).map(r=>L(r.id)))
   const need=special?.spec.need
   const rows=selectRows(data.items,g,known,special?.spec.allowAI).filter(r=>!dealtIDs.has(L(r.id))&&!presented.has(L(r.id))&&(!need||needMatch(r,need)))
   count=rows.length
   advancePlan(cache,plan,data.items.length)
   // Evict consumed rows first. IDs already used by R are tracked independently.
   const score=r=>Number(dealtIDs.has(L(r.id))||hiddenProject(r))*2+Number(presented.has(L(r.id))||pastCards.has(L(r.id)))
   cache.rows=[...rows,...cache.rows].sort((a,b)=>score(a)-score(b)).slice(0,100)
   if(need)cache.rows=unique([...cache.rows,...catalog.filter(r=>need.task.picks[L(r.id)]&&needMatch(r,need)),...taskExtras.filter(r=>need.task.picks[L(r.id)]&&needMatch(r,need))])
   if(special){
    cache.empty=count?0:cache.empty+1
    cache.done=cache.spec.keyword?plan.page>=10||data.items.length<22:cache.empty>=cache.spec.topics.length
    if(cache.done&&!count){
     if(stream.waiting||stream.batch)toast('这个分区暂时没有新项目了')
     stream.waiting='';stream.batch=false
    }
   }else{
    indexedCatalog=null
    saveLocal('gg.field.'+g,cache)
   }
   stream.added+=count;stream.last=g;stream.failed=0;stream.error=''
  }catch(ex){
   if(special&&special!==zonePool(g))return
   stream.failed++
   stream.error=ex.message==='limit'?'limit':'offline'
   const backoff=stream.error==='limit'?65000:Math.min(120000,perRequest*2**Math.min(stream.failed-1,4))
   stream.resume=Date.now()+backoff
   if(stream.error==='limit')saveLocal('gg.nextSearch',stream.resume)
   else if(navigator.onLine&&!special)cache.turn++
  }finally{
   flight.delete(g)
   if(count&&browsing()){continueBrowsing();primeDiscovery()}
   refreshStatus()
  }
 }
 try{
  if(initial)await start()
  else if(navigator.locks)await navigator.locks.request('gg.search',{ifAvailable:true},lock=>lock?start():null)
  else await start()
 }finally{
  const current=zonePool(streamGroup())
  planFill(current&&!current.started?0:Math.max(500,stream.resume-Date.now()+40))
 }
}
function streamText(){
 const pool=zonePool(streamGroup())
 if(pool?.done)return '当前分区 · '+unique([...shown,...pool.rows]).length+' 个项目'
 if(stream.error==='limit')return 'GitHub 限流 · 自动重试'
 if(stream.error)return '正在使用缓存 · 自动重试'
 if(flight.has(streamGroup()))return '正在补充'+streamGroup()
 if(flight.size)return '正在补充'+flight.keys().next().value
 if(stream.added)return '本次新增 '+stream.added+' 个'
 return '自动补充已开启'
}
function streamBadge(){
 return '<span class="stream-state" title="浏览时自动从 GitHub 补充项目"><i></i><span></span></span>'
}
function refreshStatus(){
 const compareButton=$('.need-head [data-a=compare-view]')
 if(compareButton)compareButton.hidden=shown.length<2
 const waiting=!!(stream.waiting||stream.batch)
 const pool=zonePool(streamGroup())
 if(pool&&!shown.length)renderAreaEmpty(pool)
 $$('.stream-state').forEach(el=>{
  el.dataset.state=stream.error?'retry':flight.size?'loading':'ready'
  el.lastElementChild.textContent=streamText()
 })
 const msg=$('#panel .stream-wait')
 if(msg){msg.hidden=!stream.waiting;msg.textContent=stream.error?streamText()+'，恢复后继续。':'正在找下一个新项目…'}
 const foot=$('#foot .stream-caption')
 if(foot&&pool?.spec.need&&shown.length){foot.textContent='';return}
 if(foot&&!panel.open)foot.textContent=pool?.done&&!shown.length?'':pool?.done&&stock(field)===0?'本次分区已逛完，可以换个关键词继续。':waiting||!shown.length||atEnd()?'正在等下一批新项目，准备好后会自动显示。':'继续向下滚动，自动加载更多'
}
window.addEventListener('online',()=>{
 if(stream.error==='offline'){stream.resume=0;stream.error='';stream.failed=0}
 planFill()
})
document.addEventListener('visibilitychange',()=>{
 if(browsing())continueBrowsing()
 planFill()
})
window.addEventListener('storage',ev=>{
 if(!db||!ev.key?.startsWith('gg.field.'))return
 const g=ev.key.slice(9)
 if(!Object.hasOwn(fields,g))return
 const fresh=loadField(g)
 if(fresh.at<=extraByField[g].at)return
 extraByField[g]=fresh
 indexedCatalog=null
 if(browsing())continueBrowsing()
})
