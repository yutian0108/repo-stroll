'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ico=(n,z=18)=>'<svg class="i" aria-hidden="true" width="'+z+'" height="'+z+'" '+(n==='Github'?'viewBox="0 0 16 16" fill="currentColor"':'viewBox="0 0 24 24" stroke-width="1.85" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"')+'>'+icons[n]+'</svg>'
const act=(a,v='')=>'data-a="'+a+'" data-v="'+e(v)+'"'
const icon=(a,n,title,v='',z=18,cls='')=>'<button class="icon '+cls+'" '+act(a,v)+' aria-label="'+e(title)+'" title="'+e(title)+'">'+ico(n,z)+'</button>'
const keycap=k=>'<kbd class="keycap" aria-hidden="true">'+e(k)+'</kbd>'
function panelKey(action,symbol,title,key){
 const arrow=ico(symbol)
 return '<button class="icon panel-key" '+act(action)+' aria-label="'+title+'" aria-keyshortcuts="'+(key==='Esc'?'Escape':key)+'" title="'+title+' ('+key+')">'+
  (action==='prev'?arrow+keycap(key):keycap(key)+arrow)+'</button>'
}
const url=r=>'https://github.com/'+r.id
const external=(u,body,cls='',extra='')=>'<a target="_blank" rel="noopener noreferrer" href="'+e(u)+'" class="'+cls+'" '+extra+'>'+body+'</a>'
function safeSite(u){try{let v=new URL(u);if(/^https?:$/.test(v.protocol)&&!v.username&&!v.password)return v.href}catch{}return ''}
const fmt=n=>Number(n).toLocaleString('en-US')
const short=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'m':n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'k':fmt(n)
const two=n=>String(n).padStart(2,'0'), stamp=d=>locale==='zh'?two(d.getMonth()+1)+' 月 '+two(d.getDate())+' 日':d.toLocaleDateString(locale,{month:'short',day:'numeric'})
const timeStamp=t=>{const d=new Date(t),now=new Date();return (d.toDateString()===now.toDateString()?'今天 ':((d.getFullYear()!==now.getFullYear()?d.getFullYear()+'-':'')+two(d.getMonth()+1)+'-'+two(d.getDate())+' '))+two(d.getHours())+':'+two(d.getMinutes())}
const unique=rs=>{const keys=new Set;return rs.filter(r=>{const k=r.id.toLowerCase();if(keys.has(k))return false;keys.add(k);return true})}
const colors={JavaScript:'#f1e05a',TypeScript:'#438cf1',Python:'#4b9bd1',Rust:'#e7ad91',Go:'#00b8d4',Java:'#c98a55','C++':'#f34b7d',C:'#8b8b8b','C#':'#52b54f',Dart:'#19b5ab',HTML:'#ef653c',Kotlin:'#aa7af6',Shell:'#89e051',PHP:'#8187bf',Vue:'#41b883',Lua:'#7676ea',Ruby:'#d84c58','Jupyter Notebook':'#da5b0b',Swift:'#f05138',Clojure:'#68b963'}
const dot=r=>'<i class="ldot" style="--dot:'+(colors[r.lang]||(/^#[a-fA-F0-9]{6}$/.test(r.color)?r.color:'#979cad'))+'"></i>'
const navs={home:['Compass','发现'],saved:['Bookmark','收藏夹'],words:['BookA','生词本'],history:['History','足迹']}
const tabs={mix:['Layers','多元发现'],trends:['Flame','热门趋势'],fresh:['Rocket','近期新星'],zh:['Languages','中文项目'],collection:['Gem','宝藏库']}
const periods={daily:'今日',weekly:'本周',monthly:'本月'}
const defaults={feed:'mix',period:'daily',theme:'dark',mode:'grid',motion:true,english:false,keepHistory:true}
let page='home',db,lib,pref,filter='',lang='',group='',sort='recent',dateKey='',features=[],slide=0,shown=[],browse=[],pos=0,detail=null
let batch='',busy=false,error='',seq=0,results=null,query='',searchPage=1,toastTimer,saveQueue=Promise.resolve(),previewGen=0
let chosen=-1,unread=false,randomMode=false,transCache=new Map(),transPending=new Map()
const hero=$('#hero'),cards=$('#cards'),panel=$('#panel'),modal=$('#modal'),menu=$('#menu'),search=$('#search'),suggest=$('#suggest')
const L=id=>id.toLowerCase()
let savedRows,savedIndex
function saved(id){
 if(savedRows!==lib.saved){
  savedRows=lib.saved
  savedIndex=new Map(savedRows.map(row=>[L(row.id),row]))
 }
 return savedIndex.get(L(id))
}
const key=()=>pref.feed==='trends'?pref.period:pref.feed
const activeKey=()=>key()+(lang?'|'+lang:'')
const fullList=()=>unique([...db.collection,...taskExtras,...liveRows(),...(zone?.pool?.rows||[]),...Object.values(db.feeds).flatMap(f=>f.items),...lib.saved,...lib.history,...(results?.items||[])])
const record=id=>detail?.id===id?detail:shown.find(r=>r.id===id)||features.find(r=>r.id===id)||fullList().find(r=>r.id===id)
const label=r=>r.title||r.id.split('/')[1]
const summary=r=>(pref.english?r.raw:localizedDescription(r))||r.raw||r.desc||ui('作者暂未填写简介，打开查看项目说明。')
function toast(msg){
 const root=panel.open?panel:modal.open?modal:document.body
 const t=root.querySelector(':scope > .toast')||Object.assign(document.createElement('div'),{className:'toast'})
 if(!t.isConnected){t.setAttribute('role','status');root.append(t)}
 t.textContent=msg;t.hidden=false;clearTimeout(t.timer);t.timer=setTimeout(()=>t.hidden=true,2400)
}
async function api(path,body,ms=26000,signal=null){
 const deadline=AbortSignal.timeout(ms)
 const opts={signal:signal?AbortSignal.any([deadline,signal]):deadline}
 if(body)Object.assign(opts,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 if(path==='library'&&opts.body&&new Blob([opts.body]).size<48000)opts.keepalive=true
 const r=await fetch('/api/'+path,opts),v=await r.json()
 if(!r.ok)throw new Error(v.error||'network')
 return v
}
// Preserve ordering with note, preference, and bookmark writes. Coalesce adjacent
// views only. The server acknowledges them without sending the whole library.
let viewBatch=null
function queueView(row){
 if(viewBatch&&viewBatch.rows.length<32){
  viewBatch.rows.push(row)
  return saveQueue
 }
 const batch={rows:[row]}
 let release
 const ready=new Promise(resolve=>{release=resolve})
 const timer=setTimeout(release,32)
 batch.flush=()=>{clearTimeout(timer);release()}
 viewBatch=batch
 saveQueue=saveQueue.then(async()=>{
  await ready
  if(viewBatch===batch)viewBatch=null
  const {rows}=batch
  const response=await api('library',{op:'views',rows})
  if(Array.isArray(response.history)){lib=response;return true}
  const seen=new Set()
  const entries=[]
  for(let i=rows.length-1;i>=0;i--){
   const id=L(rows[i].id)
   if(!seen.has(id)){seen.add(id);entries.push({...rows[i],time:response.at})}
  }
  lib.history=entries.concat(lib.history.filter(r=>!seen.has(L(r.id)))).slice(0,250)
  return true
 }).catch(()=>{toast('足迹保存失败，请重新打开逛逛 GitHub');return false})
 return saveQueue
}
function persist(op,values={}){
 if(op==='view')return queueView(values.row)
 viewBatch?.flush()
 viewBatch=null
 const body={op,...values}
 saveQueue=saveQueue.then(async()=>{
  lib=await api('library',body)
  return true
 }).catch(()=>{toast('写入失败，请重新打开逛逛 GitHub');return false})
 return saveQueue
}
function prefs(p){
 Object.assign(pref,p);applyTheme()
 return persist('prefs',{prefs:p})
}
function applyTheme(){
 document.documentElement.dataset.theme=pref.theme
 document.documentElement.classList.toggle('still',!pref.motion)
}
const observer=new IntersectionObserver(entries=>entries.forEach(async ent=>{
 if(!ent.isIntersecting)return
 const node=ent.target
 observer.unobserve(node)
 const r=shown.find(r=>r.id===node.dataset.summary)
 if(!r||pref.english||!needTranslation(r))return
 const translated=await translateDescription(r,node,1)
 if(!pref.english&&node.isConnected)node.textContent=translated
}),{rootMargin:'180px'})
function mark(r,heroButton=false,inPanel=false){
 const is=!!saved(r.id),text=is?'取消收藏':'收藏到本地'
 const shortcut=inPanel?' aria-keyshortcuts="S"':''
 return '<button class="'+(heroButton?'secondary':'icon bm')+(is?' saved':'')+'" '+act('save',r.id)+' aria-label="'+text+' '+e(label(r))+'" aria-pressed="'+is+'" title="'+text+(inPanel?' (S)':'')+'"'+shortcut+'>'+ico('Bookmark',heroButton?17:20)+(inPanel?keycap('S'):'')+(heroButton?(is?'已收藏':'收藏'):'')+'</button>'
}
function navbar(){
 $('#nav').innerHTML=Object.entries(navs).map(([k,[n,t]])=>'<button '+act('nav',k)+(page===k?' class="on" aria-current="page"':'')+'>'+ico(n,18)+t+'</button>').join('')
}
function picks(){
 const d=new Date(),idx=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,13))/86400000)
 dateKey=d.toDateString()
 features=fieldPicks()
 slide=0
}
function banner(animate=false){
 hero.hidden=page!=='home'||!!activeZone()||!features.length
 if(hero.hidden)return
 const r=features[slide],d=new Date()
 hero.innerHTML='<div class="feature '+(animate?'appear':'')+'"><div class="kicker"><strong>'+ico('Sparkles',17)+'今日精选</strong><i></i>'+stamp(d)+'&nbsp; '+(locale==='zh'?'星期'+'日一二三四五六'[d.getDay()]:d.toLocaleDateString(locale,{weekday:'short'}))+'</div>'+
 '<h1 class="'+(label(r).length>16?'long':'')+'">'+e(label(r))+'</h1><p>'+e(summary(r))+'</p>'+
 '<div class="cta"><button class="primary" '+act('feature')+'>查看项目 '+ico('ArrowRight',17)+'</button>'+mark(r,true)+'</div></div>'+
 '<div class="pages">'+icon('slide','ChevronLeft','上一项',-1,17)+'<div class="dots">'+features.map((o,i)=>'<button '+act('dot',i)+' aria-label="'+e(label(o))+'" class="'+(i===slide?'on':'')+'"></button>').join('')+'</div>'+icon('slide','ChevronRight','下一项',1,17)+'</div>'+
 [[27,14],[42,32],[52,11],[63,78],[91,72],[78,17]].map(([x,y],i)=>'<i class="glow" style="left:'+x+'%;top:'+y+'%;animation-delay:-'+i*1.7+'s"></i>').join('')
 const paragraph=hero.querySelector('.feature p')
 localizeSummary(paragraph,r)
}
function menus(name,n,t,on=false){
 return '<button class="select '+(on?'active':'')+'" '+act('menu',name)+' aria-haspopup="true" aria-expanded="false" aria-label="'+e(t)+'">'+(n?ico(n,16):'')+e(t)+ico('ChevronDown',14)+'</button>'
}
function modeTabs(){
 return '<div class="options">'+['grid','list'].map((m,i)=>icon('mode',i?'List':'LayoutGrid',i?'列表视图':'卡片视图',m,17,pref.mode===m?'on':'')).join('')+'</div>'
}
function toolbar(){
 const bar=$('#toolbar'),head=$('#headline')
 head.innerHTML=''
 bar.hidden=false
 if(activeZone())return zoneHeader(head,bar)
 if(page==='home'){
  const libtab=pref.feed==='collection',mixed=pref.feed==='mix'
  bar.innerHTML='<div class="tabs">'+Object.entries(tabs).map(([k,[n,t]])=>'<button '+act('tab',k)+' class="tab '+(k===pref.feed?'on':'')+'" aria-pressed="'+(k===pref.feed)+'">'+ico(n,19)+t+'</button>').join('')+'</div>'+
  '<div class="controls">'+(pref.feed==='trends'?menus('period','CalendarDays',periods[pref.period]):'')+
  (mixed?streamBadge()+'<button class="small-btn" '+act('reshuffle')+'>'+ico('Shuffle',16)+'换一批</button>':libtab?menus('group' ,'SlidersHorizontal',group||'全部分类',!!group):menus('lang','CodeXml',lang||'全部语言',!!lang))+
  (mixed?'':libtab?icon('shuffle','Shuffle','打乱顺序'):icon('refresh','RefreshCw','刷新当前榜单','',17,busy?'spin':''))+
  '<div class="sep"></div>'+modeTabs()+'</div>'
 }else if(page==='search'){
  head.innerHTML='<div class="head"><div class="row">'+icon('home','ArrowLeft','返回发现')+'<h1>搜索结果</h1></div>'+modeTabs()+'</div>'
  const source=results?.local?'本地匹配':results?.provider==='web'?'GitHub 网页':'GitHub'
  const count=busy?'正在搜索 GitHub…':error&&!shown.length?'暂未取得搜索结果':source+' · '+shown.length+' 个项目'
  bar.innerHTML='<div class="head-sub"><span data-user-text>“'+e(query)+'”</span> · '+count+'</div>'+external('https://github.com/search?type=repositories&q='+encodeURIComponent(query),'在 GitHub 打开 '+ico('ArrowUpRight',16),'text-btn')
  const nearby=findAreas(query).map(x=>x.spec.name)
  const custom=interestQuery(query)&&!nearby.length?'<button class="area-link" '+act('keyword',query)+'>'+ico('Compass',15)+'按这个关键词逛</button>':''
  if(nearby.length||custom)head.insertAdjacentHTML('beforeend','<div class="area-chips search-areas"><span>相关分区</span>'+areaChips(nearby)+custom+'</div>')
 }else{
  const savedTab=page==='saved',n=lib[page].length
  head.innerHTML='<div class="head"><h1>'+ico(navs[page][0],25)+(savedTab?'我的收藏':'浏览足迹')+'<span>'+n+'</span></h1><div class="row">'+(savedTab?'<button class="small-btn" '+act('import')+'>'+ico('Upload',16)+'导入</button><button class="small-btn" '+act('export')+'>'+ico('Download',16)+'导出</button>':(n?'<button class="small-btn" '+act('clear')+'>'+ico('Trash2',16)+'清空足迹</button>':''))+'</div></div>'
  bar.innerHTML='<label class="filterbox">'+ico('Search',16)+'<input id="filter" autocomplete="off" placeholder="筛选'+(savedTab?'收藏、笔记':'浏览足迹')+'" value="'+e(filter)+'"></label><div class="controls">'+(savedTab?menus('sort','ArrowDownUp',sort==='recent'?'最近收藏':'星标最多'):'')+modeTabs()+'</div>'
 }
}
function stats(r,more=true){
 const langPart=r.lang?'<span class="stat lang">'+dot(r)+'<span>'+e(r.lang)+'</span></span>':''
 const stars=r.stars!=null?'<span class="stat stars" title="'+fmt(r.stars)+' 个星标">'+ico('Star',15)+short(r.stars)+'</span>':''
 const forks=r.forks!=null?'<span class="stat" title="'+fmt(r.forks)+' 次派生">'+ico('GitFork',15)+short(r.forks)+'</span>':''
 let extra=''
 if(more){
  if(page==='history')extra='<span class="meta-end">'+timeStamp(r.time)+'</span>'
  else if(page==='home'&&r.gain!=null)extra='<span class="stat gain" title="'+(pref.feed==='zh'?'本周':periods[pref.period])+'新增 '+fmt(r.gain)+' 个星标">'+ico('TrendingUp',16)+'+'+fmt(r.gain)+'</span>'
  else if(r.group)extra=fieldBadge(r.group)
  else if(page==='home'&&r.created)extra='<span class="meta-end">'+e(r.created.slice(5))+' 创建</span>'
 }
 return '<div class="metadata">'+langPart+stars+forks+extra+'</div>'
}
function project(r){
 if(activeZone()?.need)return needProject(r)
 const name=r.id.split('/')[1],owner=r.id.split('/')[0]
 return '<article class="card" '+act('open',r.id)+' title="'+e(r.id)+'"><div class="by">'+avatar(r)+'<div class="who"><button class="title" '+act('open',r.id)+'>'+e(name)+'</button><div class="author-line"><span>'+e(owner)+'</span>'+entryBadge(r)+'</div></div>'+mark(r)+'</div>'+
 '<p class="desc" data-summary="'+e(r.id)+'">'+e(summary(r))+'</p>'+
 (page==='saved'&&r.note?'<p class="note-mini">'+e(r.note)+'</p>':'')+stats(r)+'</article>'
}
function empty(n,t,body='',a='',label=''){
 return '<div class="empty">'+ico(n,39)+'<h3>'+e(t)+'</h3>'+(body?'<p>'+e(body)+'</p>':'')+(a?'<button '+act(a)+' class="secondary">'+e(label)+'</button>':'')+'</div>'
}
function match(rs,q,limit=Infinity){
 const words=q.trim().toLowerCase().split(/\s+/).filter(Boolean)
 if(!words.length)return rs.slice(0,limit)
 const matches=[]
 for(const r of rs){
  const content=[r.id,r.lang,r.desc,r.raw,r.translation,r.note,r.group,r.title,...r.topics||[]].join(' ').toLowerCase()
  if(words.every(w=>content.includes(w)))matches.push(r)
  if(matches.length>=limit)break
 }
 return matches
}
function listing(){
 if(page==='home'){
  if(pref.feed==='mix')shown=mixedDeck()
  else if(pref.feed==='collection')shown=collectionMatches()
  else shown=db.feeds[activeKey()]?.items||[]
  if(pref.unread){
   const seen=new Set(lib.history.map(x=>L(x.id)))
   const oldCount=shown.length
   shown=shown.filter(r=>!seen.has(L(r.id)))
   unread=oldCount-shown.length
  }else unread=0
 }else if(page==='search')shown=results?.items||[]
 else{
  shown=match(lib[page],filter)
  if(page==='saved'&&sort==='stars')shown.sort((a,b)=>(b.stars||0)-(a.stars||0))
 }
}
function redraw(partial=false){
 endWatch.disconnect();resetCardImages()
 if(!partial)fieldBar()
 renderEntryFilter()
 if(page==='words'){renderWords(partial);return}
 wordEnd.disconnect()
 visibleWords=[]
 wordLimit=0
 listing()
 if(!partial){navbar();banner();toolbar()}
 const status=$('#status'),footer=$('#foot'),data=db.feeds[activeKey()]
 status.innerHTML='';footer.innerHTML=''
 if(error)status.innerHTML='<div class="banner">'+ico('Info',17)+e(error)+'<button '+act('retry')+'>重试</button></div>'
 if(page==='home'&&pref.unread&&unread)status.innerHTML+='<div class="banner">'+ico('EyeOff',16)+'已隐藏 '+unread+' 个看过的项目<button '+act('show-all')+'>显示全部</button></div>'
 cards.className='grid '+(pref.mode==='list'?'list':'')+(activeZone()?.need?' needs-grid':'')
 observer.disconnect()
 cards.innerHTML=shown.map(project).join('')
 if(!shown.length){
  if(inMix())cards.innerHTML='<div class="loading">正在准备更多'+e(field)+'项目…</div>'
  else if(busy)cards.innerHTML='<div class="loading"><span class="spin">'+ico('Loader',26)+'</span>正在从 GitHub 获取项目…</div>'
  else if(page==='home'&&unread)cards.innerHTML=empty('CheckCheck','这一页已经逛完了','可以换个榜单，或随机探索其他作品。','random','随便逛逛')
  else if(page==='search'){
   const n=match(fullList(),query).length
   cards.innerHTML=empty('SearchX',error?'暂时无法获取在线结果':'GitHub 没有找到匹配的仓库',
    error?'可以重试，或在 GitHub 网页上继续搜索。':'换个关键词，或试试作者名和项目名。',n?'local-search':'','查看本地匹配（'+n+'）')
  }
  else if(filter)cards.innerHTML=empty('SearchX','没有找到匹配的项目','换一个关键词，或试试作者名和项目名。')
  else if(page==='saved')cards.innerHTML=empty('Bookmark','这里可以留住喜欢的项目','点一下项目右上角的书签，就能收藏并记下想法。','home','去发现项目')
  else if(page==='history')cards.innerHTML=empty('History',pref.keepHistory?'还没有浏览记录':'已暂停记录足迹',pref.keepHistory?'看过的项目会按时间排在这里。':'你可以在设置中重新开启。',pref.keepHistory?'home':'settings',pref.keepHistory?'去逛逛':'打开设置')
  else cards.innerHTML=empty('Telescope','暂时没有项目','试试其他时间范围或语言。','reset','重置筛选')
 }
 watchImages(cards)
 $$('[data-summary]').forEach(node=>observer.observe(node))
 if(page==='home'){
  if(pref.feed==='mix')mixFooter()
  else if(pref.feed==='collection')footer.innerHTML='手选作品 · '+shown.length+' 个项目 · 数据采集于 '+stamp(new Date(db.collection[0].at*1000))
  else if(data){
   const source=key()==='fresh'?'GitHub Search · 近 7 天创建':key()==='zh'?'GitHub Trending · 本周中文项目':'GitHub Trending'
   footer.innerHTML=external(data.link,source+' '+ico('ArrowUpRight',14))+'<span>·</span>'+timeStamp(data.at*1000)+' 更新<span>·</span>'+shown.length+' 个项目'
  }
 }else if(page==='search'&&shown.length&&!results?.local&&!busy&&searchPage<10&&results.more){
  footer.innerHTML='<button class="small-btn" '+act('more')+'>加载更多 '+ico('ChevronDown',14)+'</button>'
 }
}
async function loadFeed(force=false){
 const s=++seq
 error='';busy=false
 if(page==='home'&&pref.feed==='mix'){loadMix();return}
 if(page!=='home'||pref.feed==='collection'){redraw();return}
 const k=activeKey(),f=db.feeds[k],now=Date.now()
 if(!force&&f&&!f.partial&&!f.offline&&now-f.at*1000<3600000&&new Date(f.at*1000).toDateString()===dateKey){redraw();return}
 if(lang&&!f&&db.feeds[key()]){
  const base=db.feeds[key()],items=base.items.filter(r=>r.lang===lang)
  if(items.length)db.feeds[k]={...base,at:base.at,items,partial:true}
 }
 busy=true;redraw()
 try{
  const data=await api('feed?'+new URLSearchParams({key:key(),lang,force:force?'1':'0'}))
  db.feeds[k]=data
  if(seq!==s)return
  if(data.offline)error='GitHub 暂时无法连接，当前展示 '+timeStamp(data.at*1000)+' 的缓存。'
  else if(force)toast('已更新 '+data.items.length+' 个项目')
 }catch(err){
  if(seq!==s)return
  error=(err.message==='limit'?'GitHub 请求额度暂时用完。':'暂时无法连接 GitHub。')+(db.feeds[k]?'正在显示本地内容。':'')
 }
 if(seq===s){busy=false;redraw()}
}
function move(target){
 if(!db)return
 stream.waiting='';stream.batch=false;stopAudio();seq++;page=target;busy=false;error='';filter='';results=null;query=''
 clearSearch();closeMenu()
 if(panel.open)panel.close()
 window.scrollTo(0,0)
 if(page==='home')loadFeed()
 else redraw()
}

async function init(){
 try{
  $$('[data-i]').forEach(v=>v.innerHTML=ico(v.dataset.i))
  const readList=name=>fetch('/'+name+'.json').then(r=>r.json()).catch(()=>null)
  const [start,list,first]=await Promise.all([api('start'),readList('catalog'),readList('first')])
  db=start
  for(const owner of db.cachedAvatars||[])knownAvatars.add(owner)
  lib=db.library
  pref={...defaults,...lib.prefs,feed:'mix'}
  packInfo=db.packs||{}
  activateLanguage(pref.locale)
  watchPacks()
  initStudy()
  initializeFields(list,first)
  applyTheme();picks()
  loadFeed()
  if(document.activeElement===search)searchUI()
  setInterval(async()=>{
   try{await api('ping');if(page==='home'&&!document.hidden&&!panel.open)rollover()}catch{}
  },30000)
 }catch(ex){console.error(ex);cards.innerHTML=empty('CircleAlert','本地服务没有响应','请从桌面重新打开逛逛 GitHub。','reload','重新连接')}
}
function rollover(){
 if(new Date().toDateString()!==dateKey){picks();loadFeed()}
 else if(!busy&&pref.feed!=='mix'&&pref.feed!=='collection'&&!error&&Date.now()-((db.feeds[activeKey()]?.at||0)*1000)>=3600000)loadFeed()
}
init()


function closeMenu(){
 menu.hidden=true
 $$('[data-a="menu"]').forEach(b=>b.setAttribute('aria-expanded','false'))
}
function showMenu(btn,k){
 if(!menu.hidden&&menu.dataset.for===k){closeMenu();return}
 closeMenu()
 const options={period:periods,lang:Object.fromEntries(['',...db.languages].map(v=>[v,v||'全部语言'])),group:Object.fromEntries(['',...new Set(db.collection.map(r=>r.group))].map(v=>[v,v||'全部分类'])),sort:{recent:'最近收藏',stars:'星标最多'}}[k]
 const val={period:pref.period,lang,group,sort}[k]
 menu.dataset.for=k
 menu.innerHTML=Object.entries(options).map(([v,t])=>'<button '+act('option',v)+' class="'+(val===v?'on':'')+'">'+(k==='lang'&&v?dot({lang:v}):'')+e(t)+(val===v?'<span class="tick">'+ico('Check',15)+'</span>':'')+'</button>').join('')
 menu.hidden=false;btn.setAttribute('aria-expanded','true')
 const rect=btn.getBoundingClientRect()
 const below=innerHeight-rect.bottom-14,above=rect.top-14,down=below>=Math.min(300,menu.scrollHeight)||below>=above
 menu.style.maxHeight=Math.min(down?below:above,385)+'px'
 menu.style.top=(down?rect.bottom+7:rect.top-7-menu.offsetHeight)+'px'
 menu.style.left=Math.max(9,Math.min(innerWidth-menu.offsetWidth-12,rect.right-menu.offsetWidth))+'px'
 const el=menu.querySelector('.on')
 if(el)menu.scrollTop=Math.max(0,el.offsetTop-65)
}
function choose(v){
 const k=menu.dataset.for
 closeMenu()
 if(k==='sort'){sort=v;redraw();return}
 if(k==='lang')lang=v
 if(k==='group')group=v
 if(k==='period')prefs({period:v})
 loadFeed()
}
function clearSearch(){
 search.value=''
 search.blur()
 searchUI(false)
}
// Only retain the two public path components. Fragment identifiers, branch
// names and URL parameters do not belong in a search, bookmark or history row.
function repositoryName(text){
 let path=text.trim()
 const prefix=/^(?:https?:\/\/)?(?:www\.)?github\.com\//i
 if(prefix.test(path)){
  path=path.replace(prefix,'').split(/[?#]/,1)[0]
  if(!/^[^/]+\/[^/]+(?:\/(?:tree|blob|issues|pull|pulls|releases|wiki|discussions|actions|commits?|tags|compare)(?:\/.*)?|\/)?$/i.test(path))return ''
  const [owner,repo]=path.split('/')
  if(/^(topics|orgs|users|collections|marketplace|settings|sponsors|features|explore|search|notifications|enterprises|codespaces|login|apps|events|new|trending)$/i.test(owner))return ''
  path=owner+'/'+repo
 }
 path=path.replace(/\/$/,'').replace(/\.git$/i,'')
 return /^[a-z0-9][a-z0-9-]{0,60}\/(?!\.{1,2}$)[\w.-]{1,125}$/i.test(path)?path:''
}
let areaSuggestions=null
function searchUI(open=true){
 const q=search.value.trim()
 $('#box kbd').hidden=!!q;$('.clear').hidden=!q
 suggest.hidden=!open
 search.setAttribute('aria-expanded',String(open))
 search.removeAttribute('aria-activedescendant')
 chosen=-1
 if(!open||!db)return
 const repo=repositoryName(q)
 const target=repo&&(fullList().find(row=>L(row.id)===L(repo))||{id:repo,raw:'',desc:'',online:true})
 const nearby=repo?[]:findAreas(q),need=repo?null:interpretNeed(q,nearby),direct=!!repo||!!need||nearby[0]?.score>=80
 const recent=!q&&pref.keepHistory?lib.history.filter(r=>!hiddenProject(r)).slice(0,3):[]
 areaSuggestions=target?[target]:need?needExamples(need):direct?areaExamples(nearby[0].spec,q):recent.length?recent:null
 const matches=target?[]:areaSuggestions||(q?match(fullList(),q,nearby.length?3:5):features.slice(0,3))
 const sections=nearby.map(({spec},i)=>areaButton(spec,direct&&i===0))
 if(q&&interestQuery(q)&&!direct&&sections.length<3)sections.push(areaButton(customArea(q)))
 const heading=t=>'<div class="suggest-label" role="presentation">'+t+'</div>'
 const online=q?'<button class="find active" '+act('search')+'>'+ico('Search',16)+'<span>在 GitHub 搜索 “'+e(repo||q)+'”</span><kbd>Enter</kbd></button>':''
 suggest.innerHTML=online+(!q?heading('按领域逛逛')+'<div class="area-chips">'+areaChips(['艺术创作','摄影影像','AI 专区'])+'</div>'+heading('说说你想做什么')+sampleNeeds():
  target?heading('直接打开仓库')+'<button class="area-option primary-area" '+act('suggest',target.id)+'>'+areaIcon({color:'var(--violet)',symbol:'Github'})+
   '<span class="who"><b class="title">'+e(target.id)+'</b><span>查看项目和双语 README</span></span>'+ico('ChevronRight',16)+'</button>':
  need?heading('按用途找项目')+needOption(need):
  sections.length?heading('相关分区')+sections.join(''):'')+
 (matches.length?heading(need?'本地匹配':direct?'分区项目':q?'本地项目':recent.length?'最近看过':'试试这些项目'):'')+
 matches.map(r=>'<button '+act('suggest',r.id)+'>'+avatar(r)+'<span class="who"><b class="title">'+e(r.id)+'</b><span>'+e(summary(r))+'</span></span></button>').join('')
 suggest.querySelector('.suggest-label')?.insertAdjacentHTML('beforeend',
  '<span class="search-keys">'+keycap('↑↓')+'选择 '+keycap('Enter')+'确认 '+keycap('Esc')+'收起</span>')
 if(q){chosen=0;search.setAttribute('aria-activedescendant','suggestion-0')}
 suggest.querySelectorAll('button').forEach((el,i)=>{
  el.id='suggestion-'+i;el.tabIndex=-1;el.setAttribute('role','option')
  el.setAttribute('aria-selected',String(i===chosen))
 })
 suggest.scrollTop=0
 watchImages(suggest)
 if(!pref.english)suggest.querySelectorAll('[data-a=suggest] .who>span').forEach((node,i)=>{
  const r=matches[i]
  if(r&&needTranslation(r))translateDescription(r,node,1).then(text=>{
   if(node.isConnected&&!pref.english&&text!==descriptionText(r))node.textContent=text
  })
 })
}
function searchKeys(evt){
 if(evt.isComposing||evt.keyCode===229||!db)return
 const items=$$('#suggest button')
 if(evt.key==='Escape'){search.blur();searchUI(false);evt.stopPropagation();return}
 if(evt.key==='Enter'){
  evt.preventDefault()
  if(evt.repeat)return
  const selected=items[chosen]
  if(!evt.ctrlKey&&!evt.metaKey&&selected&&!selected.matches('.find')&&!suggest.hidden)selected.click()
  else runSearch(search.value)
 }else if(['ArrowDown','ArrowUp'].includes(evt.key)&&items.length){
  evt.preventDefault()
  chosen=chosen===-1?(evt.key==='ArrowDown'?0:items.length-1):(chosen+(evt.key==='ArrowDown'?1:-1)+items.length)%items.length
  items.forEach((el,i)=>{
   el.classList.toggle('active',i===chosen)
   el.setAttribute('aria-selected',String(i===chosen))
  })
  search.setAttribute('aria-activedescendant',items[chosen].id)
  items[chosen].scrollIntoView({block:'nearest'})
 }
}
async function runSearch(q,more=false){
 q=repositoryName(q)||q.trim()
 if(!q)return
 const s=++seq
 stream.waiting='';stream.batch=false;search.blur();searchUI(false);page='search';query=q;busy=true;error=''
 if(!more){
  window.scrollTo(0,0)
  searchPage=1
  results={items:[]}
 }
 redraw()
 const requestPage=more?searchPage+1:1
 try{
  const data=await api('search',{q,page:requestPage,manual:true,provider:more?results.provider||'api':''},24000)
  if(s!==seq)return
  const lookup=new Map(fullList().map(r=>[L(r.id),r]))
  data.items=data.items.map(r=>{
   const hit=lookup.get(L(r.id))
   return hit?.desc&&hit.desc!==hit.raw?{...hit,...r,desc:hit.desc}:r
  })
  searchPage=requestPage
  results={items:unique([...(more?results.items:[]),...data.items]),provider:data.provider,more:data.more??(data.items.length>=22)}
 }catch(ex){
  if(s!==seq)return
  error=ex.message==='limit'?'GitHub 搜索次数已达上限，请稍后重试。':more?'下一页暂时加载失败，已保留当前结果。':'暂时无法连接 GitHub。'
 }
 busy=false;redraw()
}
function shuffled(rs){
 const x=[...rs]
 for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}
 return x
}
function openProject(id,rs=shown){
 const r=record(id)||rs.find(x=>x.id===id)
 if(!r)return
 stream.waiting='';followingList=inMix()&&rs===shown
 randomMode=false
 browse=rs.some(x=>x.id===id)?[...rs]:[r]
 pos=Math.max(0,browse.findIndex(x=>x.id===id))
 showProject(r)
}
function step(d){
 if(randomMode){if(d>0)randomPick();else randomBack();return}
 let next=pos+d
 if(followingList&&inMix())while(browse[next]&&hiddenProject(browse[next]))next+=d
 if(followingList&&inMix()&&d>0&&next>=browse.length-3){
  if(shown.length>browse.length)browse=shown
  else appendCards()
  if(next>=browse.length){waitForProject('step');return}
 }
 if(next<0||next>=browse.length)return
 stream.waiting=''
 pos=next;showProject(browse[pos])
}
function panelActions(r){
 return external(url(r),ico('Github',18)+'在 GitHub 打开'+ico('ArrowUpRight',16),'primary')+
 (safeSite(r.site)?external(safeSite(r.site),ico('Globe',16)+'项目主页','secondary','title="'+e(safeSite(r.site))+'"'):'')+
 icon('copy','Link','复制项目链接','',17)+mark(r,false,true)
}
function notes(){
 const v=saved(detail.id)
 $('#notes').innerHTML=v?'<div class="row note-top"><strong>'+ico('PenLine',16)+'收藏笔记</strong><span id="note-state">仅保存在本机</span></div><textarea id="note" rows="2" maxlength="1200" placeholder="为什么收藏？记下之后想试的功能…">'+e(v.note||'')+'</textarea>':''
 $('#notes').hidden=!v
}
function updateDescription(){
 const raw=descriptionText(detail),zh=localizedDescription(detail)
 const btn=$('#show-source')
 $('#project-text').textContent=(showOriginal?raw:zh)||raw||summary(detail)
 btn.hidden=!(zh&&zh!==raw)&&!needTranslation(detail)
 const unavailable=needTranslation(detail)&&missingPacks(inputLanguage(raw)).length>0
 btn.disabled=summaryPending||unavailable
 btn.textContent=unavailable?ui('请在设置中下载语言包'):summaryPending?'翻译中…':showOriginal?'显示中文':zh?'查看原文':'已保留原文 · 重试翻译'
 btn.dataset.author=String(!showOriginal&&!!zh&&zh!==raw&&zh===authorSummary(raw))
}
async function loadDescription(){
 if(summaryPending||showOriginal||!needTranslation(detail)||missingPacks(inputLanguage(descriptionText(detail))).length)return
 const r=detail,node=$('#project-text'),source=descriptionText(detail)
 summaryPending=true;updateDescription()
 const result=await translateDescription(r,node,3)
 if(r!==detail||!node.isConnected)return
 summaryPending=false
 if(source!==descriptionText(r)){updateDescription();loadDescription();return}
 if(result!==source&&(locale!=='zh'||hasHan(result))){r.translation=result;r.translationRevision=translationRevision()}
 updateDescription()
}
function renderTopics(){
 $('#topics').innerHTML=(detail.topics||[]).slice(0,6).map(t=>{
  const name=topicLabel(t),label=showOriginal?t:name
  const hint=name===t?t:name+' · '+t
  return '<button '+act('topic',t)+' title="'+e(hint)+'">'+e(label)+'</button>'
 }).join('')
}
function about(){
 const r=detail
 $('#project-stats').innerHTML=stats(r,false)+(r.license&&r.license!=='NOASSERTION'?'<span class="license">'+e(r.license)+'</span>':'')
 $('#project-actions').innerHTML=panelActions(r)
 renderTopics();renderInterests()
 updateDescription()
}
let showOriginal=false,summaryPending=false,readyBlocks=null
async function showProject(r,retry=false){
 cleanupReader();showOriginal=!!pref.english;summaryPending=false;readyBlocks=null
 const g=++previewGen
 detail={...r}
 const name=r.id.split('/')[1],owner=r.id.split('/')[0]
 panel.innerHTML='<div class="paneltop row">'+(randomMode?trailBar():'<div class="row">'+panelKey('prev','ChevronLeft','上一个项目','K')+
 '<span>'+(followingList?'第 '+(pos+1)+' 个':(pos+1)+' / '+browse.length)+'</span>'+panelKey('next','ChevronRight','下一个项目','J')+'</div>')+(randomMode||followingList?streamBadge():'')+panelKey('dismiss','X','关闭','Esc')+'</div>'+
 '<div class="stream-wait" role="status" hidden></div><div class="panelbody"><div class="by">'+avatar(r)+'<div class="who"><span>'+e(owner)+'</span><h2>'+e(name)+'</h2></div></div>'+
 '<p id="project-text"></p><button class="text-btn" id="show-source" '+act('original')+' hidden>查看原文</button><div id="project-stats" class="row"></div><div id="topics"></div>'+
 '<section id="starter" aria-label="上手指南"></section><div id="project-actions" class="row"></div><div id="project-feedback"></div>'+
 (r.tip&&locale==='zh'?'<div class="tip"><strong>'+ico('Sparkles',17)+'可以这样玩</strong><p>'+e(r.tip)+'</p></div>':'')+
 '<div id="notes"></div><section class="readme"><div class="readme-bar row"><strong>'+ico('BookOpen',18)+'README</strong><button class="text-btn" id="readme-focus" aria-keyshortcuts="E" '+act('reader-focus')+' hidden>'+focusLabel(false)+'</button></div><div id="reader-controls"></div>'+
 '<div id="preview"><div class="blank"><span class="spin">'+ico('Loader',20)+'</span> 正在读取项目说明…</div></div>'+
 external(url(r)+'#readme','阅读完整 README '+ico('ArrowUpRight',15),'text-btn')+'</section></div>'
 panel.querySelector('[data-a=prev]').disabled=!pos
 panel.querySelector('[data-a=next]').disabled=pos===browse.length-1&&!randomMode&&!followingList
 about();notes();startGuide()
 if(!panel.open)panel.showModal()
 watchImages(panel);warmNext(g)
 if(randomMode||followingList)refreshStatus()
 const missing=!r.raw&&!r.desc
 if(missing)$('#project-text').textContent=ui('正在读取项目介绍…')
 if(pref.keepHistory&&!missing)persist('view',{row:{...r,translation:localizedDescription(r)||undefined,translationRevision:translationRevision()}})
 loadDescription()
 const current=()=>g===previewGen&&panel.open
 const intro=setTimeout(()=>{
  if(current()&&r.raw)showReadme([],'loading')
 },85)
 try{
  const info=await readProject(r,current,false,retry)
  if(!current()||!info)return
  let changed=false
  for(const k of ['stars','forks','site','license','topics']){
   if((info[k]||info[k]===0)&&info[k]!==detail[k]){detail[k]=info[k];changed=true}
  }
  if(missing){
   detail.raw=info.raw||info.blocks?.find(([kind,text])=>kind==='p'&&text.length>=16)?.[1]?.slice(0,400)||''
   changed=true
   if(pref.keepHistory)persist('view',{row:detail})
  }else if(!detail.raw&&info.raw){detail.raw=info.raw;changed=true}
  if(changed)about()
  if(!r.raw&&detail.raw)loadDescription()
  applyGuide(info,current)
  if(studyBlocks.length&&($('#lookup')||playing||!window.getSelection()?.isCollapsed)){
   readyBlocks=info.blocks
   const notice=$('#preview .read-tip')
   if(notice)notice.innerHTML='<button class="text-btn" '+act('preview-ready')+'>README 已就绪，点击阅读</button>'
  }else showReadme(info.blocks)
 }catch(ex){
  if(!current())return
  if(ex instanceof TypeError||ex instanceof ReferenceError)console.warn('README',ex)
  if(r.raw)showReadme([],true)
  else{
   if(missing)$('#project-text').textContent=ui('未能读取项目，请核对仓库地址和网络，或在 GitHub 打开。')
   $('#preview').innerHTML='<div class="blank">暂时读不到说明。<button '+act('preview-retry')+'>重试</button></div>'
  }
 }finally{clearTimeout(intro)}
}
async function toggleSave(id){
 const r=record(id)
 if(!r)return
 const v=saved(id)
 const row={...r,translation:localizedDescription(r)||undefined,translationRevision:translationRevision()}
 if(!await persist(v?'unsave':'save',{row}))return
 toast(v?'已取消收藏':'已存入收藏夹')
 if(panel.open&&detail.id===id){about();notes()}
 if(page==='saved')redraw(true)
 else $$('[data-a=save]').filter(el=>el.dataset.v===id&&!panel.contains(el)).forEach(el=>el.outerHTML=mark(r,hero.contains(el)))
}
let notePending=null
function flushNote(){
 if(!notePending)return saveQueue
 const v=notePending;notePending=null
 return persist('note',v).then(ok=>{if(ok&&!notePending&&detail?.id===v.id&&$('#note-state'))$('#note-state').textContent='笔记已保存'})
}
let noteTimer
function setNote(value){
 notePending={id:detail.id,text:value}
 $('#note-state').textContent='保存中…'
 clearTimeout(noteTimer)
 noteTimer=setTimeout(flushNote,360)
}


function settings(){
 const toggle=(name,title,body)=>'<div class="setting"><div><b>'+title+'</b><p>'+body+'</p></div><button role="switch" aria-label="'+title+'" aria-checked="'+!!pref[name]+'" class="switch" '+act('toggle',name)+'><i></i></button></div>'
 modal.innerHTML='<div class="row dialog-top"><h2>偏好设置</h2>'+icon('closeModal','X','关闭设置')+'</div>'+languageSetting()+
 '<div class="setting"><b>外观</b><div class="options">'+['dark','light'].map((t,i)=>'<button class="'+(pref.theme===t?'on':'')+'" '+act('theme',t)+'>'+ico(i?'Sun':'Moon',16)+(i?'浅色':'深色')+'</button>').join('')+'</div></div>'+
 '<div class="setting"><b>推荐偏好</b><button '+act('feedback-settings')+' class="text-btn">管理'+(interests.size?' · '+interests.size:'')+ico('ChevronRight',14)+'</button></div>'+
 toggle('english','优先显示原文','关闭后，项目简介会在本机翻译成所选语言。')+
 toggle('keepHistory','记录浏览足迹','在本机保留最近看过的 250 个项目。')+
 toggle('unread','只看没逛过的','发现页自动隐藏足迹里已看过的项目。')+
 toggle('motion','界面动效','星光闪烁、卡片悬停与面板切换。')+
 '<div class="keyguide"><b>快捷键</b><div>'+
 [['/','搜索'],['Enter','搜索 GitHub'],['↑ ↓','选择其他建议'],['Q / R','随机浏览后退 / 前进'],['J / K','下一个 / 上一个'],['E','专注阅读'],['S','收藏 / 取消收藏'],['Esc','关闭']].map(([k,t])=>'<span><kbd>'+k+'</kbd>'+t+'</span>').join('')+'</div></div>'+
 '<div class="fine">数据来自 GitHub 公开仓库。榜单每小时按需更新，隐藏部分成人内容、垃圾项目和攻击工具。绿色数字表示所选时段内新增的星标。机译仅供参考。收藏和笔记只保存在这台电脑上，不会修改 GitHub 账号。</div>'
 modal.insertAdjacentHTML('beforeend',external('/credits.txt','资源与开源许可 '+ico('ArrowUpRight',13),'text-btn credits'))
 if(!modal.open)modal.showModal()
}
function askClear(){
 modal.innerHTML='<div class="row dialog-top"><h2>清空浏览足迹？</h2>'+icon('closeModal','X','取消')+'</div><p>将删除这台电脑上的 '+lib.history.length+' 条足迹，已收藏的项目和笔记会保留。</p><div class="row confirm"><button class="secondary" '+act('closeModal')+'>取消</button><button class="primary" '+act('confirm')+'>确认清空</button></div>'
 modal.showModal()
}
function download(){
 if(!lib.saved.length){toast('还没有可导出的收藏');return}
 const blob=new Blob([JSON.stringify({app:'GuangGuangGitHub',version:1,saved:lib.saved},null,2)],{type:'application/json'})
 const a=document.createElement('a')
 a.download='逛逛GitHub-收藏-'+new Date().toLocaleDateString('sv-SE')+'.json'
 a.href=URL.createObjectURL(blob);a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
async function importData(f){
 if(!f)return
 try{
  if(f.size>7500000)throw new Error()
  const j=JSON.parse(await f.text())
  if(!Array.isArray(j.saved)||j.app!=='GuangGuangGitHub'||j.saved.length>2000)throw new Error()
  const n=lib.saved.length
  if(await persist('merge',{rows:j.saved})){
   redraw(true);toast('已导入 '+(lib.saved.length-n)+' 个新收藏，已有笔记保持不变')
  }
 }catch{toast('请使用逛逛 GitHub 导出的收藏文件')}
}
function onAction(a,v,btn){
 if(!db&&a!=='reload')return
 if(!['toggle','theme','menu','option'].includes(a))closeMenu()
 if(!['search','suggest'].includes(a))searchUI(false)
 if(panel.open)flushNote()
 switch(a){
 case 'entry-filter':entryFilter=v;redraw();break
 case 'show-picture':showPictures(Number(v));break
 case 'releases':showReleases();break
 case 'reload':location.reload();break
 case 'home':leaveArea();break
 case 'nav':if(v==='home')leaveArea();else move(v);break
 case 'area':openArea(v);break
 case 'keyword':openArea('',v);break
 case 'refine':search.value=zone?.title||'';search.focus();search.select();break
 case 'need':openNeed(v);break
 case 'need-filter':changeNeed(v);break
 case 'need-options':zone.need.expanded=!zone.need.expanded;toolbar();break
 case 'compare-view':showComparison();break
 case 'compare-swap':showComparison(Number(v));break
 case 'compare-close':comparison.close();break
 case 'compare-open':openCompared(v);break
 case 'tab':if(v!==pref.feed){resetDeck();pref.feed=v;lang='';group='';field='';zone=null;loadFeed()}break
 case 'field':fieldChange(v);break
 case 'reshuffle':newBatch();break
 case 'slide':slide=(slide+Number(v)+features.length)%features.length;banner(true);break
 case 'dot':slide=Number(v);banner(true);break
 case 'feature':openProject(features[slide].id,features);break
 case 'mode':prefs({mode:v});redraw();break
 case 'shuffle':db.collection=shuffled(db.collection);redraw(true);break
 case 'refresh':if(!busy)loadFeed(true);break
 case 'retry':page==='search'?runSearch(query,!!results?.items?.length):loadFeed(true);break
 case 'local-search':
  if(page==='search'&&!busy){results={items:match(fullList(),query),local:true};error='';redraw()}
  break
 case 'reset':lang='';group='';entryFilter='';loadFeed();break
 case 'show-all':prefs({unread:false});redraw(true);break
 case 'original':
  showOriginal=!showOriginal&&!!localizedDescription(detail)
  renderTopics();updateDescription();loadDescription()
  break
 case 'menu':showMenu(btn,v);break
 case 'option':choose(v);break
 case 'settings':settings();break
 case 'interest':if(detail&&setInterest(detail,v)){
   const mode=interests.get(L(detail.id))?.mode
   toast(mode==='more'?'将优先推荐相似主题':mode==='hide'?'已隐藏，点「恢复推荐」可撤销':'已撤销偏好')
   $('#project-feedback [data-v="'+v+'"]')?.focus({preventScroll:true})
  }break
 case 'feedback-settings':feedbackSettings();break
 case 'related':exploreRelated(v);break
 case 'undo-interest':{
  const row=interests.get(L(v))
  if(row&&setInterest(row,'')){
   feedbackSettings()
   toast('已撤销这条偏好')
  }
  break
 }
 case 'theme':prefs({theme:v});settings();break
 case 'toggle':if(v==='keepHistory'&&pref.keepHistory)eraseTrail();prefs({[v]:!pref[v]});settings();redraw(true);break
 case 'top':window.scrollTo({top:0,behavior:pref.motion?'smooth':'instant'});break
 case 'cancel':if(page==='search')move('home');else clearSearch();break
 case 'search':runSearch(search.value);break
 case 'more':if(!busy)runSearch(query,true);break
 case 'suggest':{const rs=areaSuggestions||(search.value.trim()?match(fullList(),search.value):features);clearSearch();openProject(v,rs);break}
 case 'topic':panel.close();search.value='topic:'+v;runSearch(search.value);break
 case 'open':openProject(v);break
 case 'random':randomPick();break
 case 'prev':step(-1);break
 case 'next':step(1);break
 case 'dismiss':panel.close();break
 case 'closeModal':modal.close();break
 case 'save':btn.disabled=true;toggleSave(v).finally(()=>btn.disabled=false);break
 case 'copy':navigator.clipboard.writeText(url(detail)).then(()=>toast('已复制项目链接')).catch(()=>toast('复制失败，请从 GitHub 打开项目'));break
 default:studyAction(a,v,btn);break
 case 'preview-ready':if(readyBlocks){closeLookup();stopAudio();showReadme(readyBlocks);readyBlocks=null}break
 case 'preview-retry':showProject(detail,true);break
 case 'export':download();break
 case 'import':$('#import').click();break
 case 'clear':askClear();break
 case 'confirm':modal.close();eraseTrail();persist('clear').then(ok=>{if(ok){redraw();toast('已清空足迹')}});break
 }
}
document.addEventListener('click',ev=>{
 if(ev.target.closest('a.need-go,a.quick-demo'))return
 const b=ev.target.closest('[data-a]')
 if(b){onAction(b.dataset.a,b.dataset.v,b);return}
 if(!ev.target.closest('#box'))searchUI(false)
 if(!ev.target.closest('#menu'))closeMenu()
 if(ev.target===panel||ev.target===modal){
  const r=ev.target.getBoundingClientRect()
  if(ev.clientX<r.left||ev.clientY<r.top||ev.clientX>r.right||ev.clientY>r.bottom)ev.target.close()
 }
})
panel.addEventListener('close',async()=>{
 if(panel.open)return
 closeGuide()
 stream.waiting='';followingList=false;cleanupReader();++previewGen
 processText()
 await flushNote()
 if(panel.open)return
 detail=null;randomMode=false
 if(page==='history'||page==='saved'||(page==='home'&&pref.unread))redraw()
 if(inMix()){continueBrowsing();refreshStatus();planFill()}
})
panel.addEventListener('input',ev=>{if(ev.target.id==='note')setNote(ev.target.value)})
document.addEventListener('input',ev=>{if(ev.target.id==='filter'){filter=ev.target.value;redraw(true)}})
$('#import').addEventListener('change',ev=>{importData(ev.target.files[0]);ev.target.value=''})
search.addEventListener('focus',()=>{closeMenu();if(db)searchUI()})
search.addEventListener('input',()=>searchUI())
search.addEventListener('keydown',searchKeys)
$('#box').addEventListener('focusout',ev=>{
 if(ev.relatedTarget&&!$('#box').contains(ev.relatedTarget))searchUI(false)
})
document.addEventListener('keydown',ev=>{
 if(!db||ev.metaKey||ev.ctrlKey||ev.altKey||ev.isComposing||modal.open||showroom.open||comparison.open)return
 const key=ev.key.toLowerCase()
 if(key==='escape'){
  stream.waiting='';stream.batch=false
  if(panel.open&&$('#lookup')){ev.preventDefault();closeLookup();return}
  if(panel.open&&panel.classList.contains('reading')){ev.preventDefault();focusReading();return}
  closeMenu();searchUI(false);return
 }
 if(['INPUT','TEXTAREA'].includes(ev.target.tagName))return
 if(panel.open&&key==='e'&&$('#readme-focus')&&!$('#readme-focus').hidden){ev.preventDefault();focusReading();return}
 if(!panel.open&&key==='/'){ev.preventDefault();search.focus();search.select();return}
 if(key==='q'||key==='r'){
  ev.preventDefault()
  if(!ev.repeat){
   flushNote();closeMenu();searchUI(false)
   if(key==='q')randomBack()
   else randomPick()
  }
  return
 }
 if(panel.open){
  if(key==='s'){ev.preventDefault();flushNote();toggleSave(detail.id)}
  if(['j','k','arrowright','arrowleft'].includes(key)){ev.preventDefault();flushNote();step(['j','arrowright'].includes(key)?1:-1)}
 }
})
window.addEventListener('scroll',()=>{$('.totop').hidden=scrollY<420;closeMenu()},{passive:true})
window.addEventListener('resize',closeMenu)
window.addEventListener('pagehide',()=>{
 viewBatch?.flush()
 if(notePending)fetch('/api/library',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'note',...notePending}),keepalive:true})
})
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden)viewBatch?.flush()
 if(!document.hidden&&db){
  try{
   await saveQueue
   lib=await api('library')
   if(!panel.open){if(page==='home')rollover();if(page==='words')renderWords(false,true);else if(page!=='search')redraw()}
  }catch{toast('本地服务已休眠，请双击桌面图标重新打开')}
 }
})


const compact=matchMedia('(max-width:900px)')
function sizeSearch(){search.placeholder=compact.matches?'搜项目或粘贴链接':'说说想做什么，或粘贴仓库链接'}
compact.addEventListener('change',sizeSearch);sizeSearch()

