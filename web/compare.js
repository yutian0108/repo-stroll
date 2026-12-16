'use strict'
// One click compares the first three visible matches. No selection or storage is needed.
const comparison=document.getElementById('comparison')
let comparisonRows=[]
function compareCell(r,index){
 const g=needGuide(r),[level,symbol,hint]=entryTypes[g.level]
 const why=locale==='zh'&&zone.need.task.picks[L(r.id)]||summary(r)
 const demo=httpsEntry(g.demo),download=httpsEntry(g.download)
 const link=(u,name)=>external(u,name+ico('ArrowUpRight',13),'text-btn','title="'+e(u)+'"')
 return '<section class="compared-item"><div class="compare-name">'+avatar(r)+
  '<div><strong>'+e(label(r))+'</strong><small>'+e(r.id.split('/')[0])+'</small></div></div>'+
  '<p class="compare-summary">'+e(why)+'</p>'+
  '<div class="compare-level"><strong class="difficulty '+g.level+'">'+ico(symbol,14)+level+'</strong><p>'+e(locale==='zh'&&g.note||ui(hint))+'</p></div>'+
  '<dl><div><dt>在线</dt><dd>'+(demo?link(demo,'打开体验'):'未确认')+'</dd></div>'+
  '<div><dt>成品</dt><dd>'+(download?link(download,'官网下载'):link(url(r)+'/releases','查发行版'))+'</dd></div>'+
  '<div><dt>许可证</dt><dd>'+e(!r.license||r.license==='NOASSERTION'?'未确认':r.license)+'</dd></div>'+
  '<div><dt>星标</dt><dd>'+(r.stars!=null?fmt(r.stars):'未收录')+'</dd></div></dl>'+
  '<button class="secondary" '+act('compare-open',r.id)+'>查看项目'+ico('ArrowRight',16)+'</button>'+
  (shown.length>comparisonRows.length?'<button class="compare-swap text-btn" '+act('compare-swap',index)+'>'+ico('RefreshCw',14)+'换一个</button>':'')+'</section>'
}
function showComparison(swap){
 if(!activeZone()?.need||shown.length<2)return
 if(swap===undefined)comparisonRows=shown.slice(0,3)
 else{
  const start=shown.findIndex(r=>r.id===comparisonRows[swap].id)
  const next=cycle(shown,start+1).find(r=>!comparisonRows.some(t=>t.id===r.id))
  if(!next)return
  comparisonRows[swap]=next
 }
 comparison.innerHTML='<div class="room-head"><h2 id="comparison-title">项目对比</h2><span>'+e(zone.need.task.name)+'</span>'+
  icon('compare-close','X','关闭对比')+'</div><div class="compare-columns" style="--columns:'+comparisonRows.length+'">'+
  comparisonRows.map(compareCell).join('')+'</div>'
 if(!comparison.open)comparison.showModal()
 if(swap!==undefined)comparison.querySelectorAll('.compare-swap')[swap]?.focus({preventScroll:true})
 if(locale!=='zh')comparison.querySelectorAll('.compare-summary').forEach((node,i)=>localizeSummary(node,comparisonRows[i]))
 watchImages(comparison)
}
function openCompared(id){
 comparison.close()
 openProject(id)
}
comparison.addEventListener('close',()=>{comparisonRows=[];comparison.replaceChildren()})
comparison.addEventListener('click',ev=>{
 if(ev.target!==comparison)return
 const box=comparison.getBoundingClientRect()
 if(ev.clientX<box.left||ev.clientX>box.right||ev.clientY<box.top||ev.clientY>box.bottom)comparison.close()
})
