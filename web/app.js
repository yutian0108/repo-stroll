'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ico=(n,z=18)=>'<svg class="i" aria-hidden="true" width="'+z+'" height="'+z+'" '+(n==='Github'?'viewBox="0 0 16 16" fill="currentColor"':'viewBox="0 0 24 24" stroke-width="1.85" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"')+'>'+icons[n]+'</svg>'
const act=(a,v='')=>'data-a="'+a+'" data-v="'+e(v)+'"'
const icon=(a,n,title,v='',z=18,cls='')=>'<button class="icon '+cls+'" '+act(a,v)+' aria-label="'+e(title)+'" title="'+e(title)+'">'+ico(n,z)+'</button>'
const url=r=>'https://github.com/'+r.id
const external=(u,body,cls='',extra='')=>'<a target="_blank" rel="noopener noreferrer" href="'+e(u)+'" class="'+cls+'" '+extra+'>'+body+'</a>'
function safeSite(u){try{let v=new URL(u);if(/^https?:$/.test(v.protocol)&&!v.username&&!v.password)return v.href}catch{}return ''}
const fmt=n=>Number(n).toLocaleString('en-US')
const short=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'m':n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'k':fmt(n)
const two=n=>String(n).padStart(2,'0'), stamp=d=>two(d.getMonth()+1)+' 月 '+two(d.getDate())+' 日'
const timeStamp=t=>{const d=new Date(t),now=new Date();return (d.toDateString()===now.toDateString()?'今天 ':((d.getFullYear()!==now.getFullYear()?d.getFullYear()+'-':'')+two(d.getMonth()+1)+'-'+two(d.getDate())+' '))+two(d.getHours())+':'+two(d.getMinutes())}
const unique=rs=>{const keys=new Set;return rs.filter(r=>{const k=r.id.toLowerCase();if(keys.has(k))return false;keys.add(k);return true})}
const colors={JavaScript:'#f1e05a',TypeScript:'#438cf1',Python:'#4b9bd1',Rust:'#e7ad91',Go:'#00b8d4',Java:'#c98a55','C++':'#f34b7d',C:'#8b8b8b','C#':'#52b54f',Dart:'#19b5ab',HTML:'#ef653c',Kotlin:'#aa7af6',Shell:'#89e051',PHP:'#8187bf',Vue:'#41b883',Lua:'#7676ea',Ruby:'#d84c58','Jupyter Notebook':'#da5b0b',Swift:'#f05138',Clojure:'#68b963'}
const dot=r=>'<i class="ldot" style="--dot:'+(colors[r.lang]||(/^#[a-fA-F0-9]{6}$/.test(r.color)?r.color:'#979cad'))+'"></i>'
const navs={home:['Compass','发现'],saved:['Bookmark','收藏夹'],history:['History','足迹']}
const tabs={trends:['Flame','热门趋势'],fresh:['Rocket','近期新星'],zh:['Languages','中文项目'],collection:['Gem','宝藏库']}
const periods={daily:'今日',weekly:'本周',monthly:'本月'}
const defaults={feed:'trends',period:'daily',theme:'dark',mode:'grid',motion:true,english:false,keepHistory:true}
let page='home',db,lib,pref,filter='',lang='',group='',sort='recent',dateKey='',features=[],slide=0,shown=[],browse=[],pos=0,detail=null
let batch='',busy=false,error='',seq=0,results=null,query='',searchPage=1,toastTimer,saveQueue=Promise.resolve(),previewGen=0
let chosen=-1,unread=false,randomMode=false,shufflePool=[],transCache=new Map(),transPending=new Map()
const hero=$('#hero'),cards=$('#cards'),panel=$('#panel'),modal=$('#modal'),menu=$('#menu'),search=$('#search'),suggest=$('#suggest')
const L=id=>id.toLowerCase(),saved=id=>lib.saved.find(r=>L(r.id)===L(id))
const key=()=>pref.feed==='trends'?pref.period:pref.feed
const activeKey=()=>key()+(lang?'|'+lang:'')
const fullList=()=>unique([...db.collection,...Object.values(db.feeds).flatMap(f=>f.items),...lib.saved,...lib.history,...(results?.items||[])])
const record=id=>[detail,...shown,...features,...fullList()].find(r=>r?.id===id)
const label=r=>r.title||r.id.split('/')[1]
const summary=r=>(pref.english?r.raw:'')||r.translation||transCache.get(r.raw)||r.desc||r.raw||'作者暂未填写简介，打开查看项目说明。'
function toast(msg){
 const root=panel.open?panel:modal.open?modal:document.body
 const t=root.querySelector(':scope > .toast')||Object.assign(document.createElement('div'),{className:'toast'})
 if(!t.isConnected){t.setAttribute('role','status');root.append(t)}
 t.textContent=msg;t.hidden=false;clearTimeout(t.timer);t.timer=setTimeout(()=>t.hidden=true,2400)
}
async function api(path,body,ms=26000){
 const opts={signal:AbortSignal.timeout(ms)}
 if(body)Object.assign(opts,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 const r=await fetch('/api/'+path,opts),v=await r.json()
 if(!r.ok)throw new Error(v.error||'network')
 return v
}
function persist(op,values={}){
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
function translate(text){
 if(transCache.has(text))return Promise.resolve(transCache.get(text))
 if(transPending.has(text))return transPending.get(text)
 const p=api('translate',{text},45000).then(d=>{
  const out=d.text.replaceAll('▁',' ').replace(/\s+([。，：！？、])/g,'$1').trim()
  transCache.set(text,out);return out
 }).catch(()=>text).finally(()=>transPending.delete(text))
 transPending.set(text,p);return p
}
function needTranslation(r){return !pref.english&&!r.translation&&r.raw&&r.raw===r.desc&&/[A-Za-z]{3}/.test(r.raw)&&!/[一-鿿]/.test(r.raw)}
const observer=new IntersectionObserver(entries=>entries.forEach(async ent=>{
 if(!ent.isIntersecting)return
 const node=ent.target
 observer.unobserve(node)
 const r=shown.find(r=>r.id===node.dataset.summary)
 if(!r||!needTranslation(r))return
 const translated=await translate(r.raw)
 if(!pref.english&&node.isConnected)node.textContent=translated
}),{rootMargin:'180px'})
function avatar(r){
 const owner=r.id.split('/')[0]
 return '<span class="avatar" aria-hidden="true">'+e(owner[0].toUpperCase())+'<img alt="" loading="lazy" src="/avatar/'+encodeURIComponent(owner)+'"></span>'
}
function mark(r,heroButton=false){
 const is=!!saved(r.id),text=is?'取消收藏':'收藏到本地'
 return '<button class="'+(heroButton?'secondary':'icon bm')+(is?' saved':'')+'" '+act('save',r.id)+' aria-label="'+text+' '+e(label(r))+'" aria-pressed="'+is+'" title="'+text+'">'+ico('Bookmark',heroButton?17:20)+(heroButton?(is?'已收藏':'收藏'):'')+'</button>'
}
function navbar(){
 $('#nav').innerHTML=Object.entries(navs).map(([k,[n,t]])=>'<button '+act('nav',k)+(page===k?' class="on" aria-current="page"':'')+'>'+ico(n,18)+t+'</button>').join('')
}
function picks(){
 const d=new Date(),idx=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,13))/86400000)
 dateKey=d.toDateString()
 const c=db.collection
 features=[0,7,17,23,31].map(j=>c[((idx+j)%c.length+c.length)%c.length])
 slide=0
}
function banner(animate=false){
 hero.hidden=page!=='home'
 if(hero.hidden)return
 const r=features[slide],d=new Date()
 hero.innerHTML='<div class="feature '+(animate?'appear':'')+'"><div class="kicker"><strong>'+ico('Sparkles',17)+'今日精选</strong><i></i>'+stamp(d)+'&nbsp; 星期'+'日一二三四五六'[d.getDay()]+'</div>'+
 '<h1 class="'+(label(r).length>16?'long':'')+'">'+e(label(r))+'</h1><p>'+e(r.desc)+'</p>'+
 '<div class="cta"><button class="primary" '+act('feature')+'>查看项目 '+ico('ArrowRight',17)+'</button>'+mark(r,true)+'</div></div>'+
 '<div class="pages">'+icon('slide','ChevronLeft','上一项',-1,17)+'<div class="dots">'+features.map((o,i)=>'<button '+act('dot',i)+' aria-label="'+e(label(o))+'" class="'+(i===slide?'on':'')+'"></button>').join('')+'</div>'+icon('slide','ChevronRight','下一项',1,17)+'</div>'+
 [[27,14],[42,32],[52,11],[63,78],[91,72],[78,17]].map(([x,y],i)=>'<i class="glow" style="left:'+x+'%;top:'+y+'%;animation-delay:-'+i*1.7+'s"></i>').join('')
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
 if(page==='home'){
  const libtab=pref.feed==='collection'
  bar.innerHTML='<div class="tabs">'+Object.entries(tabs).map(([k,[n,t]])=>'<button '+act('tab',k)+' class="tab '+(k===pref.feed?'on':'')+'" aria-pressed="'+(k===pref.feed)+'">'+ico(n,19)+t+'</button>').join('')+'</div>'+
  '<div class="controls">'+(pref.feed==='trends'?menus('period','CalendarDays',periods[pref.period]):'')+
  (libtab?menus('group','SlidersHorizontal',group||'全部分类',!!group):menus('lang','CodeXml',lang||'全部语言',!!lang))+
  (libtab?icon('shuffle','Shuffle','打乱顺序'):icon('refresh','RefreshCw','刷新当前榜单','',17,busy?'spin':''))+
  '<div class="sep"></div>'+modeTabs()+'</div>'
 }else if(page==='search'){
  head.innerHTML='<div class="head"><div class="row">'+icon('home','ArrowLeft','返回发现')+'<h1>搜索结果</h1></div>'+modeTabs()+'</div>'
  bar.innerHTML='<div class="head-sub">“'+e(query)+'” · '+(busy?'正在搜索 GitHub…':(results?.local?'本地匹配 ':'已找到 ')+shown.length+' 个项目')+'</div>'+external('https://github.com/search?type=repositories&q='+encodeURIComponent(query),'在 GitHub 搜索 '+ico('ArrowUpRight',16),'text-btn')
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
  else if(r.group)extra='<span class="meta-end">'+e(r.group)+'</span>'
  else if(page==='home'&&r.created)extra='<span class="meta-end">'+e(r.created.slice(5))+' 创建</span>'
 }
 return '<div class="metadata">'+langPart+stars+forks+extra+'</div>'
}
function project(r){
 const name=r.id.split('/')[1],owner=r.id.split('/')[0]
 return '<article class="card" '+act('open',r.id)+' title="'+e(r.id)+'"><div class="by">'+avatar(r)+'<div class="who"><button class="title" '+act('open',r.id)+'>'+e(name)+'</button><span>'+e(owner)+'</span></div>'+mark(r)+'</div>'+
 '<p class="desc" data-summary="'+e(r.id)+'">'+e(summary(r))+'</p>'+
 (page==='saved'&&r.note?'<p class="note-mini">'+e(r.note)+'</p>':'')+stats(r)+'</article>'
}
function empty(n,t,body='',a='',label=''){
 return '<div class="empty">'+ico(n,39)+'<h3>'+e(t)+'</h3>'+(body?'<p>'+e(body)+'</p>':'')+(a?'<button '+act(a)+' class="secondary">'+e(label)+'</button>':'')+'</div>'
}
function match(rs,q){
 const words=q.trim().toLowerCase().split(/\s+/).filter(Boolean)
 return rs.filter(r=>{const content=[r.id,r.lang,r.desc,r.raw,r.translation,r.note,r.group,r.title,...r.topics||[]].join(' ').toLowerCase();return words.every(w=>content.includes(w))})
}
function listing(){
 if(page==='home'){
  if(pref.feed==='collection')shown=db.collection.filter(r=>!group||group===r.group)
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
 listing()
 if(!partial){navbar();banner();toolbar()}
 const status=$('#status'),footer=$('#foot'),data=db.feeds[activeKey()]
 status.innerHTML='';footer.innerHTML=''
 if(error)status.innerHTML='<div class="banner">'+ico('Info',17)+e(error)+'<button '+act('retry')+'>重试</button></div>'
 if(page==='home'&&pref.unread&&unread)status.innerHTML+='<div class="banner">'+ico('EyeOff',16)+'已隐藏 '+unread+' 个看过的项目<button '+act('show-all')+'>显示全部</button></div>'
 cards.className='grid '+(pref.mode==='list'?'list':'')
 observer.disconnect()
 cards.innerHTML=shown.map(project).join('')
 if(!shown.length){
  if(busy)cards.innerHTML='<div class="loading"><span class="spin">'+ico('Loader',26)+'</span>正在从 GitHub 获取项目…</div>'
  else if(page==='home'&&unread)cards.innerHTML=empty('CheckCheck','这一页已经逛完了','可以换个榜单，或随机探索其他作品。','random','随便逛逛')
  else if(page==='search'||filter)cards.innerHTML=empty('SearchX','没有找到匹配的项目','换一个关键词，或试试作者名和项目名。')
  else if(page==='saved')cards.innerHTML=empty('Bookmark','这里可以留住喜欢的项目','点一下项目右上角的书签，就能收藏并记下想法。','home','去发现项目')
  else if(page==='history')cards.innerHTML=empty('History',pref.keepHistory?'还没有浏览记录':'已暂停记录足迹',pref.keepHistory?'看过的项目会按时间排在这里。':'你可以在设置中重新开启。',pref.keepHistory?'home':'settings',pref.keepHistory?'去逛逛':'打开设置')
  else cards.innerHTML=empty('Telescope','暂时没有项目','试试其他时间范围或语言。','reset','重置筛选')
 }
 $$('[data-summary]').forEach(node=>observer.observe(node))
 if(page==='home'){
  if(pref.feed==='collection')footer.innerHTML='手选作品 · '+shown.length+' 个项目 · 数据采集于 '+stamp(new Date(db.collection[0].at*1000))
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
 seq++;page=target;busy=false;error='';filter='';results=null;query=''
 clearSearch();closeMenu()
 if(panel.open)panel.close()
 window.scrollTo(0,0)
 if(page==='home')loadFeed()
 else redraw()
}

async function init(){
 try{
  $$('[data-i]').forEach(v=>v.innerHTML=ico(v.dataset.i))
  db=await api('start')
  lib=db.library
  pref={...defaults,...lib.prefs}
  applyTheme();picks();loadFeed()
  setInterval(async()=>{
   try{await api('ping');if(page==='home'&&!document.hidden&&!panel.open)rollover()}catch{}
  },30000)
 }catch(ex){console.error(ex);cards.innerHTML=empty('CircleAlert','本地服务没有响应','请从桌面重新打开逛逛 GitHub。','reload','重新连接')}
}
function rollover(){
 if(new Date().toDateString()!==dateKey){picks();shufflePool=[];loadFeed()}
 else if(!busy&&pref.feed!=='collection'&&!error&&Date.now()-((db.feeds[activeKey()]?.at||0)*1000)>=3600000)loadFeed()
}
document.addEventListener('error',ev=>{if(ev.target.matches?.('.avatar img'))ev.target.hidden=true},true)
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
function searchUI(open=true){
 const q=search.value.trim()
 $('#box kbd').hidden=!!q;$('.clear').hidden=!q
 suggest.hidden=!open
 search.setAttribute('aria-expanded',String(open))
 if(!open)return
 chosen=-1
 const matches=q?match(fullList(),q).slice(0,5):features.slice(0,4)
 suggest.innerHTML='<label>'+(q?'本地匹配':'试试这些项目')+'</label>'+
 matches.map(r=>'<button '+act('suggest',r.id)+'>'+avatar(r)+'<span class="who"><b class="title">'+e(r.id)+'</b><span>'+e(summary(r))+'</span></span></button>').join('')+
 (q?'<button class="find" '+act('search')+'>'+ico('Search',16)+'<span>在 GitHub 搜索 “'+e(q)+'”</span><kbd>↵</kbd></button>':'')
}
function searchKeys(evt){
 const items=$$('#suggest button')
 if(evt.key==='Escape'){search.blur();searchUI(false);evt.stopPropagation();return}
 if(evt.key==='Enter'){
  evt.preventDefault()
  if(chosen>=0&&items[chosen])items[chosen].click()
  else runSearch(search.value)
 }else if(['ArrowDown','ArrowUp'].includes(evt.key)&&items.length){
  evt.preventDefault()
  chosen=chosen===-1?(evt.key==='ArrowDown'?0:items.length-1):(chosen+(evt.key==='ArrowDown'?1:-1)+items.length)%items.length
  items.forEach((el,i)=>el.classList.toggle('active',i===chosen))
  items[chosen].scrollIntoView({block:'nearest'})
 }
}
async function runSearch(q,more=false){
 q=q.trim()
 if(!q)return
 const s=++seq
 search.blur();searchUI(false);page='search';query=q;busy=true;error=''
 if(!more){
  window.scrollTo(0,0)
  searchPage=1
  results={items:match(fullList(),q),local:true}
 }
 redraw()
 const requestPage=more?searchPage+1:1
 try{
  let data
  try{data=await api('search',{q,page:requestPage})}
  catch(ex){
   if(ex.message!=='network'||seq!==s)throw ex
   await new Promise(done=>setTimeout(done,750))
   if(seq!==s)return
   data=await api('search',{q,page:requestPage})
  }
  if(s!==seq)return
  const lookup=new Map(fullList().map(r=>[L(r.id),r]))
  data.items=data.items.map(r=>{
   const hit=lookup.get(L(r.id))
   return hit?.desc&&hit.desc!==hit.raw?{...hit,...r,desc:hit.desc}:r
  })
  searchPage=requestPage
  results={items:unique([...(more?results.items:[]),...data.items]),more:data.items.length>=22}
  if(!results.items.length&&match(fullList(),q).length){results={items:match(fullList(),q),local:true};error='GitHub 没有返回项目，下面显示本地匹配。'}
 }catch(ex){
  if(s!==seq)return
  error=(ex.message==='limit'?'GitHub 搜索次数已达上限，请稍后重试。':'搜索暂时无法连接 GitHub。')+(more?'':'已改为本地搜索。')
 }
 busy=false;redraw()
}
function shuffled(rs){
 const x=[...rs]
 for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}
 return x
}
function randomPick(){
 if(!shufflePool.length){
  const seen=new Set([...lib.history,...lib.saved].map(r=>L(r.id)))
  const pool=unique([...db.collection,...['daily','weekly','monthly','zh','fresh'].flatMap(k=>db.feeds[k].items)])
  shufflePool=[...shuffled(pool.filter(r=>seen.has(L(r.id)))),...shuffled(pool.filter(r=>!seen.has(L(r.id))))]
 }
 const r=shufflePool.pop()
 if(!r)return
 if(!panel.open||!randomMode){browse=[];pos=-1}
 browse.splice(pos+1);browse.push(r);pos++
 randomMode=true
 showProject(r)
}
function openProject(id,rs=shown){
 const r=record(id)
 if(!r)return
 randomMode=false
 browse=rs.some(x=>x.id===id)?[...rs]:[r]
 pos=Math.max(0,browse.findIndex(x=>x.id===id))
 showProject(r)
}
function step(d){
 if(randomMode&&d>0&&pos===browse.length-1){randomPick();return}
 const next=pos+d
 if(next<0||next>=browse.length)return
 pos=next;showProject(browse[pos])
}
function panelActions(r){
 return external(url(r),ico('Github',18)+'在 GitHub 打开'+ico('ArrowUpRight',16),'primary')+
 (safeSite(r.site)?external(safeSite(r.site),ico('Globe',16)+'项目主页','secondary','title="'+e(safeSite(r.site))+'"'):'')+
 icon('copy','Link','复制项目链接','',17)+mark(r)
}
function notes(){
 const v=saved(detail.id)
 $('#notes').innerHTML=v?'<div class="row note-top"><strong>'+ico('PenLine',16)+'收藏笔记</strong><span id="note-state">仅保存在本机</span></div><textarea id="note" rows="2" maxlength="1200" placeholder="为什么收藏？记下之后想试的功能…">'+e(v.note||'')+'</textarea>':''
 $('#notes').hidden=!v
}
function about(there){
 const r=detail
 $('#project-stats').innerHTML=stats(r,false)+(r.license&&r.license!=='NOASSERTION'?'<span class="license">'+e(r.license)+'</span>':'')
 $('#project-actions').innerHTML=panelActions(r)
 $('#topics').innerHTML=(r.topics||[]).slice(0,6).map(t=>'<button '+act('topic',t)+'>'+e(t)+'</button>').join('')
 if(there&&!showOriginal)$('#project-text').textContent=summary(r)
 $('#show-source').hidden=!r.raw||r.raw===summary(r)
}
let previewLines=[],translatedView=false
function previewText(blocks){
 return blocks.map(([t,txt])=>t==='h'?'<h3>'+e(txt)+'</h3>':'<p>'+(t==='li'?'• ':'')+e(txt)+'</p>').join('')
}
function showReadme(blocks){
 const holder=$('#preview')
 previewLines=blocks
 translatedView=false
 if(!blocks?.length){holder.innerHTML='<div class="blank">没有可预览的说明。'+external(url(detail)+'#readme','前往仓库查看 '+ico('ArrowUpRight',14))+'</div>';return}
 $('#readme-trans').hidden=!blocks.some(b=>/[A-Za-z]{4}/.test(b[1]))
 holder.innerHTML=previewText(blocks)
}
async function translateReadme(){
 const generation=previewGen,button=$('#readme-trans')
 const want=!translatedView
 translatedView=want
 if(!want){button.innerHTML=ico('Languages',15)+'译成中文';$('#preview').innerHTML=previewText(previewLines);return}
 button.innerHTML=ico('Loader',14)+'翻译中…'
 const nodes=Array.from($('#preview').children)
 let count=0
 for(const [i,[tag,t]] of previewLines.entries()){
  if(generation!==previewGen||!translatedView)return
  const zh=await translate(t)
  if(zh!==t)count++
  if(generation!==previewGen||!translatedView)return
  nodes[i].textContent=(tag==='li'?'• ':'')+zh
 }
 button.innerHTML=ico('Languages',15)+'查看原文'
 if(!count)toast('没有可翻译的内容，已保留原文')
}
let showOriginal=false
async function showProject(r){
 showOriginal=false
 const g=++previewGen
 detail={...r}
 const name=r.id.split('/')[1],owner=r.id.split('/')[0]
 panel.innerHTML='<div class="paneltop row"><div class="row">'+icon('prev','ChevronLeft','上一个项目 (K)')+
 '<span>'+(randomMode?'随机漫游':(pos+1)+' / '+browse.length)+'</span>'+icon('next','ChevronRight','下一个项目 (J)')+'</div>'+
 (randomMode?'<button class="text-btn" '+act('random')+'>'+ico('Dices',17)+'再逛一个</button>':'')+icon('dismiss','X','关闭 (Esc)')+'</div>'+
 '<div class="panelbody"><div class="by">'+avatar(r)+'<div class="who"><span>'+e(owner)+'</span><h2>'+e(name)+'</h2></div></div>'+
 '<p id="project-text">'+e(summary(r))+'</p><button class="text-btn" id="show-source" '+act('original')+' hidden>查看原文</button><div id="project-stats" class="row"></div><div id="topics"></div>'+
 '<div id="project-actions" class="row"></div>'+
 (r.tip?'<div class="tip"><strong>'+ico('Sparkles',17)+'可以这样玩</strong><p>'+e(r.tip)+'</p></div>':'')+
 '<div id="notes"></div><section class="readme"><div class="readme-bar row"><strong>'+ico('BookOpen',18)+'README 预览</strong><button class="text-btn" id="readme-trans" '+act('translate')+' hidden>'+ico('Languages',15)+'译成中文</button></div>'+
 '<div id="preview"><div class="blank"><span class="spin">'+ico('Loader',20)+'</span> 正在读取项目说明…</div></div>'+
 external(url(r)+'#readme','阅读完整 README '+ico('ArrowUpRight',15),'text-btn')+'</section></div>'
 panel.querySelector('[data-a=prev]').disabled=!pos
 panel.querySelector('[data-a=next]').disabled=pos===browse.length-1&&!randomMode
 about();notes()
 if(!panel.open)panel.showModal()
 panel.scrollTop=0;$('.panelbody').scrollTop=0
 if(pref.keepHistory)persist('view',{row:{...r,translation:r.translation||transCache.get(r.raw)}})
 if(needTranslation(r))translate(r.raw).then(v=>{if(g===previewGen){detail.translation=v;about(true)}})
 try{
  const info=await api('preview?id='+encodeURIComponent(r.id))
  if(g!==previewGen)return
  for(const k of ['stars','forks','site','license','topics'])if(info[k]||info[k]===0)detail[k]=info[k]
  if(!detail.raw&&info.raw)detail.raw=info.raw
  about(true);showReadme(info.blocks)
 }catch{
  if(g===previewGen)$('#preview').innerHTML='<div class="blank">暂时读不到说明，已保留项目简介。<button '+act('preview-retry')+'>重试</button></div>'
 }
}
async function toggleSave(id){
 const r=record(id)
 if(!r)return
 const v=saved(id)
 const row={...r,translation:r.translation||transCache.get(r.raw)}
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
 modal.innerHTML='<div class="row dialog-top"><h2>偏好设置</h2>'+icon('closeModal','X','关闭设置')+'</div>'+
 '<div class="setting"><b>外观</b><div class="options">'+['dark','light'].map((t,i)=>'<button class="'+(pref.theme===t?'on':'')+'" '+act('theme',t)+'>'+ico(i?'Sun':'Moon',16)+(i?'浅色':'深色')+'</button>').join('')+'</div></div>'+
 toggle('english','优先显示原文','关闭时使用中文导读，新的英文简介在本机翻译。')+
 toggle('keepHistory','记录浏览足迹','在本机保留最近看过的 250 个项目。')+
 toggle('unread','只看没逛过的','发现页自动隐藏足迹里已看过的项目。')+
 toggle('motion','界面动效','星光闪烁、卡片悬停与面板切换。')+
 '<div class="keyguide"><b>快捷键</b><div>'+
 [['/','搜索'],['R','随便逛逛'],['J / K','下一个 / 上一个'],['S','收藏 / 取消收藏'],['Esc','关闭']].map(([k,t])=>'<span><kbd>'+k+'</kbd>'+t+'</span>').join('')+'</div></div>'+
 '<div class="fine">数据来自 GitHub 公开仓库。榜单每小时按需更新，隐藏部分成人内容、垃圾项目和攻击工具。绿色数字表示所选时段内新增的星标。中文机译仅供参考。收藏和笔记只保存在这台电脑上，不会修改 GitHub 账号。</div>'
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
 case 'reload':location.reload();break
 case 'home':move('home');break
 case 'nav':move(v);break
 case 'tab':if(v!==pref.feed){prefs({feed:v});lang='';group='';loadFeed()}break
 case 'slide':slide=(slide+Number(v)+features.length)%features.length;banner(true);break
 case 'dot':slide=Number(v);banner(true);break
 case 'feature':openProject(features[slide].id,features);break
 case 'mode':prefs({mode:v});redraw();break
 case 'shuffle':db.collection=shuffled(db.collection);redraw(true);break
 case 'refresh':if(!busy)loadFeed(true);break
 case 'retry':page==='search'?runSearch(query):loadFeed(true);break
 case 'reset':lang='';group='';loadFeed();break
 case 'show-all':prefs({unread:false});redraw(true);break
 case 'original':
  showOriginal=!showOriginal
  $('#project-text').textContent=showOriginal?detail.raw:summary(detail)
  btn.textContent=showOriginal?'显示中文':'查看原文'
  break
 case 'menu':showMenu(btn,v);break
 case 'option':choose(v);break
 case 'settings':settings();break
 case 'theme':prefs({theme:v});settings();break
 case 'toggle':prefs({[v]:!pref[v]});settings();redraw(true);break
 case 'top':window.scrollTo({top:0,behavior:pref.motion?'smooth':'instant'});break
 case 'cancel':if(page==='search')move('home');else clearSearch();break
 case 'search':runSearch(search.value);break
 case 'more':if(!busy)runSearch(query,true);break
 case 'suggest':{const rs=search.value.trim()?match(fullList(),search.value):features;clearSearch();openProject(v,rs);break}
 case 'topic':panel.close();search.value='topic:'+v;runSearch(search.value);break
 case 'open':openProject(v);break
 case 'random':randomPick();break
 case 'prev':step(-1);break
 case 'next':step(1);break
 case 'dismiss':panel.close();break
 case 'closeModal':modal.close();break
 case 'save':btn.disabled=true;toggleSave(v).finally(()=>btn.disabled=false);break
 case 'copy':navigator.clipboard.writeText(url(detail)).then(()=>toast('已复制项目链接')).catch(()=>toast('复制失败，请从 GitHub 打开项目'));break
 case 'translate':translateReadme();break
 case 'preview-retry':showProject(detail);break
 case 'export':download();break
 case 'import':$('#import').click();break
 case 'clear':askClear();break
 case 'confirm':modal.close();persist('clear').then(ok=>{if(ok){redraw();toast('已清空足迹')}});break
 }
}
document.addEventListener('click',ev=>{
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
 ++previewGen
 await flushNote()
 if(panel.open)return
 detail=null;randomMode=false
 if(page==='history'||page==='saved'||(page==='home'&&pref.unread))redraw()
})
panel.addEventListener('input',ev=>{if(ev.target.id==='note')setNote(ev.target.value)})
document.addEventListener('input',ev=>{if(ev.target.id==='filter'){filter=ev.target.value;redraw(true)}})
$('#import').addEventListener('change',ev=>{importData(ev.target.files[0]);ev.target.value=''})
search.addEventListener('focus',()=>{closeMenu();if(db)searchUI()})
search.addEventListener('input',()=>searchUI())
search.addEventListener('keydown',searchKeys)
document.addEventListener('keydown',ev=>{
 if(!db||ev.metaKey||ev.ctrlKey||ev.altKey||ev.isComposing||modal.open)return
 const key=ev.key.toLowerCase()
 if(key==='escape'){closeMenu();searchUI(false);return}
 if(['INPUT','TEXTAREA'].includes(ev.target.tagName))return
 if(!panel.open&&key==='/'){ev.preventDefault();search.focus();search.select();return}
 if(key==='r'){ev.preventDefault();flushNote();randomPick();return}
 if(panel.open){
  if(key==='s'){ev.preventDefault();flushNote();toggleSave(detail.id)}
  if(['j','k','arrowright','arrowleft'].includes(key)){ev.preventDefault();flushNote();step(['j','arrowright'].includes(key)?1:-1)}
 }
})
window.addEventListener('scroll',()=>{$('.totop').hidden=scrollY<420;closeMenu()},{passive:true})
window.addEventListener('resize',closeMenu)
window.addEventListener('pagehide',()=>{
 if(notePending)fetch('/api/library',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'note',...notePending}),keepalive:true})
})
document.addEventListener('visibilitychange',async()=>{
 if(!document.hidden&&db){
  try{
   await saveQueue
   lib=await api('library')
   if(!panel.open){if(page==='home')rollover();if(page!=='search')redraw()}
  }catch{toast('本地服务已休眠，请双击桌面图标重新打开')}
 }
})


const compact=matchMedia('(max-width:900px)')
function sizeSearch(){search.placeholder=compact.matches?'搜索项目':'搜索 GitHub 项目'}
compact.addEventListener('change',sizeSearch);sizeSearch()

