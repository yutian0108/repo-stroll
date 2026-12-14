'use strict'
// Back and forward follow the same path. The set of drawings survives cache eviction.
const routeKey='gg.trail.v2'
const deltaKey='gg.trail.delta',positionKey='gg.trail.position'
let trailDelta=[],rewriteTrail=false
let trail={items:[],cursor:-1,dealt:[],recent:[]},trailWarning=false
const dealtIDs=new Set()
const walkScope=streamGroup
let plannedDraw=null
function restoreTrail(){
 if(!pref.keepHistory)return
 const next=readLocal(routeKey,null)
 if(next&&Array.isArray(next.items)&&Array.isArray(next.dealt)&&Array.isArray(next.recent)&&Number.isInteger(next.cursor)&&next.cursor<next.items.length&&next.cursor>=-1){
  trail=next
  trailDelta=[];lastDeltaLength=0;rewriteTrail=false
  dealtIDs.clear()
  for(const id of trail.dealt)dealtIDs.add(id)
  for(let i=0;i<(trail.archives||0);i++)for(const id of readLocal('gg.drawn.'+i,[]))dealtIDs.add(id)
  if(trail.rev){
   const delta=readLocal(deltaKey,null)
   if(delta?.rev===trail.rev&&Array.isArray(delta.items)&&delta.items.every(r=>typeof r?.id==='string')){
    for(const item of delta.items){
     const id=L(item.id)
     if(!dealtIDs.has(id)){trail.dealt.push(id);dealtIDs.add(id)}
     trail.items.push(item)
    }
    trail.items=trail.items.slice(-750)
    trailDelta=delta.items
    lastDeltaLength=trailDelta.length
    if(Array.isArray(delta.recent))trail.recent=delta.recent
    trail.cursor=trail.items.length-1
   }
   const position=readLocal(positionKey,null)
   if(position?.rev===trail.rev&&position.n===trailDelta.length&&Number.isInteger(position.cursor)&&position.cursor>=0&&position.cursor<trail.items.length)trail.cursor=position.cursor
  }
 }
}
let lastDeltaLength=0
function saveTrailState(){
 // A full checkpoint plus at most 31 appended projects. Q/R within past
 // positions changes only the cursor. The revision fences out obsolete tails.
 if(!trail.rev||rewriteTrail||trailDelta.length>=32){
  const rev=crypto.randomUUID()
  if(!saveLocal(routeKey,{...trail,rev}))return false
  trail.rev=rev;trailDelta=[];lastDeltaLength=0;rewriteTrail=false
  localStorage.removeItem(deltaKey)
  localStorage.removeItem(positionKey)
  return true
 }
 if(trailDelta.length!==lastDeltaLength){
  if(!saveLocal(deltaKey,{rev:trail.rev,items:trailDelta,recent:trail.recent}))return false
  lastDeltaLength=trailDelta.length
 }
 return saveLocal(positionKey,{rev:trail.rev,n:trailDelta.length,cursor:trail.cursor})
}
function writeTrail(){
 if(!pref.keepHistory)return
 // Avoid serializing the whole lifetime history on every keystroke.
 if(trail.dealt.length>=2000){
  const n=trail.archives||0
  if(saveLocal('gg.drawn.'+n,trail.dealt.slice(0,1000))){
   trail.archives=n+1;trail.dealt.splice(0,1000);rewriteTrail=true
  }
 }
 if(!saveTrailState()&&!trailWarning){toast('本地存储空间不足，新项目只在当前窗口去重。');trailWarning=true}
}
function eraseTrail(){
 forgetReadingCache()
 for(let i=0;i<(trail.archives||0);i++)localStorage.removeItem('gg.drawn.'+i)
 trail={items:[],cursor:-1,dealt:[],recent:[]}
 trailDelta=[];lastDeltaLength=0;rewriteTrail=false
 localStorage.removeItem(deltaKey);localStorage.removeItem(positionKey)
 plannedDraw=null;dealtIDs.clear();pastCards.clear()
 localStorage.removeItem('gg.cards')
 localStorage.removeItem(routeKey)
}
function snapshot(r){
 const item={id:r.id,group:r.group||'',lang:r.lang||'',stars:r.stars,forks:r.forks,raw:r.raw?.slice(0,400)}
 item.desc=(localizedDescription(r)||r.desc||r.raw||'').slice(0,340)
 return item
}
function appendTrail(r){
 const id=L(r.id)
 if(!dealtIDs.has(id)){dealtIDs.add(id);trail.dealt.push(id)}
 if(trail.cursor+1!==trail.items.length)rewriteTrail=true
 trail.items.splice(trail.cursor+1)
 const item=snapshot(r)
 trail.items.push(item)
 if(pref.keepHistory)trailDelta.push(item)
 if(trail.items.length>750)trail.items.shift()
 trail.cursor=trail.items.length-1
 if(r.group)trail.recent=trail.recent.filter(g=>g!==r.group).concat(r.group)
 plannedDraw=null
}
function activeTrail(){
 // Navigation only needs full metadata for the visible project and the next prefetch.
 const route=trail.items.slice()
 const lookup=repoIndex()
 for(const i of [trail.cursor,trail.cursor+1]){
  if(!route[i])continue
  const id=L(route[i].id)
  route[i]=zone?.pool?.rows.find(r=>L(r.id)===id)||lookup.get(id)||lib.history.find(r=>L(r.id)===id)||saved(id)||route[i]
 }
 return route
}
function walkTo(i){
 stream.waiting=''
 if(i<0||i>=trail.items.length){refreshStatus();toast('已是第一个项目');return}
 trail.cursor=i;writeTrail()
 randomMode=true;followingList=false
 browse=activeTrail()
 pos=i
 showProject(browse[i])
 planFill()
}
function randomBack(){
 stream.waiting=''
 if(randomMode&&panel.open){walkTo(trail.cursor-1);return}
 restoreTrail()
 if(!trail.items.length){toast('还没有随机记录，按 R 开始逛');return}
 walkTo(trail.cursor)
}
// An unseen candidate in the least recently visited field wins. Shuffle
// only the tied (never visited) fields. Most draws need to scan just one.
function remainingPool(scope=walkScope(),firstOnly=false){
 const old=new Set(lib.history.map(r=>L(r.id)))
 for(const r of lib.saved)old.add(L(r.id))
 let groups=scope?[scope]:diverse
 if(firstOnly&&!scope){
  const recent=trail.recent.filter(g=>diverse.includes(g))
  groups=shuffled(diverse.filter(g=>!recent.includes(g))).concat(recent)
 }
 const fresh=[],fallback=[]
 for(const group of groups){
  const rows=[],unseen=[]
  for(const r of allFor(group)){
   const id=L(r.id)
   if(dealtIDs.has(id)||hiddenProject(r))continue
   if(!old.has(id))unseen.push(r)
   else rows.push(r)
  }
  if(unseen.length){
   fresh.push({group,rows:unseen})
   if(firstOnly)return fresh
  }else if(rows.length&&(!firstOnly||!fallback.length))fallback.push({group,rows})
 }
 return fresh.length?fresh:fallback
}
// Score projects only within the next eligible field. Missing metadata is
// neutral. Stars and forks have diminishing returns so small tools can win.
const qualityCache=new WeakMap()
function qualityScore(r){
 const day=Math.floor(Date.now()/86400000)
 const blocks=quickReads.get(r.id)?.info?.blocks
 const known=qualityCache.get(r)
 if(known?.day===day&&known.blocks===blocks)return known.value
 const text=(r.raw||r.desc||'').trim()
 const logCount=n=>Math.log10(1+Math.max(0,Number(n)||0))
 let score=Math.min(23,5.6*logCount(r.stars))+Math.min(7,2.6*logCount(r.forks))
 const push=Date.parse(r.pushed)
 const age=day-push/86400000
 score+=!Number.isFinite(push)?4:age<=90?13:age<=365?9:age<=730?4:age<=1460?0:-5
 if(r.license&&!/^(?:NOASSERTION|NONE|OTHER)$/i.test(r.license))score+=5
 if(/^https?:\/\//i.test(r.site))score+=6
 if(r.tip)score+=4
 score+=Math.min(3,r.topics?.length||0)
 const length=text.replace(/https?:\/\/\S+/g,'').replace(/[\u3400-\u9fff]/g,'xx').length
 score+=length>=48?7:length>=20?4:length>=10?1:-5
 if(blocks?.length){
  const body=blocks.map(row=>row[1]).join(' ')
  if(body.length>=360)score+=3
  if(/\b(?:install\w*|quick ?start|getting started|usage|examples?|documentation|tutorial|demo)\b|安装|文档|示例|教程/i.test(body))score+=3
 }else if(seededGuides.has(L(r.id).replace('/','--')))score+=6
 if(r.archived||r.disabled||/\b(?:no longer maintained|deprecated|unmaintained|moved to|archived)\b|停止维护|不再维护|已归档/i.test(text))score-=36
 if(/\b(?:my first (?:app|project|repo)|hello[- ]world|practice project|test repo(?:sitory)?|work in progress|wip|toy project)\b|练手项目|课程作业|测试仓库/i.test(text))score-=20
 qualityCache.set(r,{day,blocks,value:score})
 return score
}
function qualityPick(rows){
 if(rows.length===1)return rows[0]
 const ranked=rows.map(row=>({row,score:qualityScore(row)+preferenceBonus(row)})).sort((a,b)=>b.score-a.score)
 const best=ranked[0].score
 // Reserve a small part of the draw for active projects outside the
 // leaders, provided they have a license and a public site or guide.
 if(rows.length>3&&Math.random()<0.16){
  const since=Date.now()-365*86400000
  const alternatives=ranked.filter(({row:r,score})=>
   score>=Math.max(34,best-26)&&score<best-5&&Date.parse(r.pushed)>=since&&
   r.license&&!/^(?:NOASSERTION|NONE|OTHER)$/i.test(r.license)&&
   (/^https?:\/\//i.test(r.site)||seededGuides.has(L(r.id).replace('/','--'))))
  if(alternatives.length)return alternatives[Math.floor(Math.random()*alternatives.length)].row
 }
 // Weight a changing shortlist instead of replaying a fixed top chart.
 const pool=ranked.slice(0,Math.max(3,Math.ceil(Math.sqrt(rows.length)))).filter(x=>best-x.score<=15)
 const weights=pool.map(x=>Math.exp((x.score-best)/8))
 let cursor=Math.random()*weights.reduce((n,v)=>n+v,0)
 for(let i=0;i<pool.length;i++)if((cursor-=weights[i])<=0)return pool[i].row
 return pool[0].row
}
// 随机浏览先轮换领域，再按当前分区筛选，最后由 qualityPick 在候选中加权抽取。
// 预读和按 R 共用 plannedDraw，只有 appendTrail 才把项目记入已逛集合。
// Q 回退后再次按 R 时，randomPick 会先沿已有路径前进。
function nextDraw(scope){
 if(plannedDraw?.scope===scope&&!hiddenProject(plannedDraw.item)&&!dealtIDs.has(L(plannedDraw.item.id)))return plannedDraw.item
 const [bin]=remainingPool(scope,true)
 if(!bin)return null
 const focused=zone?.name===scope&&zone.focus?bin.rows.filter(zone.focus):[]
 const choices=focused.length?focused:bin.rows
 const item=qualityPick(choices)
 plannedDraw={scope,item}
 return item
}
function waitForProject(kind){
 if(zonePool(walkScope())?.done){toast('这个分区暂时没有新项目了，换个领域试试');return}
 const first=!stream.waiting
 stream.waiting=kind
 if(!panel.open&&first)toast('正在补充新项目，准备好后自动打开')
 refreshStatus();planFill()
}
function randomPick(){
 if(!panel.open||!randomMode)restoreTrail()
 if(panel.open&&!randomMode&&detail&&L(trail.items[trail.cursor]?.id||'')!==L(detail.id)){appendTrail(detail);writeTrail()}
 const forward=trail.items[trail.cursor+1]
 if(forward&&(panel.open||!walkScope()||allFor(walkScope()).some(r=>L(r.id)===L(forward.id)))){walkTo(trail.cursor+1);return}
 const next=nextDraw(walkScope())
 if(!next){waitForProject('draw');return}
 appendTrail(next)
 walkTo(trail.cursor)
}
function trailBar(){
 return '<div class="row trail-bar"><button class="trail-nav" '+act('prev')+' title="退回上一个随机项目">'+ico('ChevronLeft',17)+'<kbd>Q</kbd> 上一个</button>'+
 '<span>'+(pos<browse.length-1?(pos+1)+' / '+browse.length:'已逛 '+dealtIDs.size)+'</span><button class="trail-nav" '+act('next')+' title="继续向前">'+(pos<browse.length-1?'下一个':'随机下一个')+' <kbd>R</kbd>'+ico('ChevronRight',17)+'</button></div>'
}
