'use strict'
// Explicit preferences only. Neither time on a page nor vocabulary is a vote.
const feedbackKey='gg.feedback.v1'
const interests=new Map(),interestTags=new Map()
const genericTags=new Set('open-source opensource github awesome awesome-list hacktoberfest windows linux macos ios android cross-platform web app desktop application software tool tools project library platform rust python javascript typescript html css java cpp golang swift csharp'.split(' '))
function interestTopics(repo){
 return [...new Set((Array.isArray(repo.topics)?repo.topics:[]).filter(t=>
  typeof t==='string'&&/^[a-z0-9][a-z0-9-]{1,48}$/.test(t)&&!genericTags.has(t)))].slice(0,8)
}
function updateInterests(rows){
 interests.clear();interestTags.clear()
 if(!Array.isArray(rows))return
 for(const row of rows){
  if(typeof row?.id!=='string'||!/^[a-z0-9][\w-]*\/[\w.-]+$/i.test(row.id)||!['more','hide'].includes(row.mode))continue
  interests.set(row.id.toLowerCase(),{id:row.id,mode:row.mode,topics:interestTopics(row)})
 }
 for(const row of interests.values())if(row.mode==='more')for(const topic of row.topics)interestTags.set(topic,(interestTags.get(topic)||0)+1)
}
function loadInterests(){updateInterests(readLocal(feedbackKey,[]))}
function hiddenProject(r){return interests.get(L(r.id))?.mode==='hide'}
function matchingTopic(r){
 if(!interestTags.size||!Array.isArray(r.topics))return ''
 const own=interests.get(L(r.id))
 return r.topics.find(t=>(interestTags.get(t)||0)>(own?.mode==='more'&&own.topics.includes(t)?1:0))||''
}
function preferenceBonus(r){return matchingTopic(r)?6:0}
function projectSignals(r){
 const signals=[],match=matchingTopic(r),age=Date.now()-Date.parse(r.pushed)
 if(match)signals.push('符合偏好 · '+topicLabel(match))
 if(r.archived||r.disabled)signals.push('仓库已归档或停用')
 else if(age>=0&&age<90*86400000)signals.push('近 90 天有更新')
 else if(age>730*86400000)signals.push('逾两年未更新')
 if(r.tip)signals.push('有上手建议')
 if(safeSite(r.site))signals.push('有项目主页')
 if(r.license&&!/^(?:NOASSERTION|NONE|OTHER)$/i.test(r.license))signals.push('标明许可')
 return signals.slice(0,2).join(' · ')
}
// A preference should help right away, even if the user never draws again.
let relatedItems=[]
function relatedProjects(repo){
 const topics=interestTopics(repo),seen=new Set([L(repo.id),...lib.history.map(r=>L(r.id))])
 const candidates=activeZone()||streamGroup()?allFor(streamGroup()):[...repoIndex().values()]
 const matches=[]
 for(const r of candidates){
  const key=L(r.id)
  if(seen.has(key)||dealtIDs.has(key)||hiddenProject(r)||r.archived||r.disabled)continue
  if(!streamGroup()&&r.group==='AI 专区'&&repo.group!=='AI 专区')continue
  const overlap=topics.filter(t=>r.topics?.includes(t))
  if(!overlap.length)continue
  const quality=qualityScore(r)
  if(quality<24)continue
  matches.push({row:r,tag:overlap[0],rank:quality+12*overlap.length+(r.group&&r.group===repo.group?6:0)})
  seen.add(key)
 }
 return matches.sort((a,b)=>b.rank-a.rank).slice(0,3)
}
function exploreRelated(id){
 const row=relatedItems.find(item=>item.row.id===id)?.row
 if(!row||!panel.open||hiddenProject(row))return
 if(!randomMode)restoreTrail()
 if(L(trail.items[trail.cursor]?.id||'')!==L(detail.id))appendTrail(detail)
 appendTrail(row)
 walkTo(trail.cursor)
}
function renderInterests(){
 const host=$('#project-feedback')
 if(!host||!detail)return
 const record=interests.get(L(detail.id))
 const button=(mode,symbol,off,on,hint)=>{
  const pressed=record?.mode===mode
  return '<button '+act('interest',mode)+' aria-pressed="'+pressed+'" title="'+e(pressed?'点击撤销':hint)+'">'+ico(pressed?'Check':symbol,14)+(pressed?on:off)+'</button>'
 }
 const why=record?.mode==='hide'?'已从推荐中隐藏':record?.mode==='more'?'相似主题会优先出现':projectSignals(detail)
 host.innerHTML='<span class="signals">'+e(why)+'</span><div class="interest-buttons">'+
  (interestTopics(detail).length||record?.mode==='more'?button('more','Heart','多看同类','已喜欢','提高同领域里相似主题的推荐优先级'):'')+
  button('hide','EyeOff','不感兴趣','恢复推荐','只从发现和随机推荐中隐藏')+'</div>'
 relatedItems=record?.mode==='more'?relatedProjects(detail):[]
 if(relatedItems.length){
  const links=relatedItems.map(({row,tag})=>'<button '+act('related',row.id)+' title="'+e(row.id)+'">'+
    '<span class="similar-copy"><b>'+e(label(row))+'</b><small>'+e(summary(row))+'</small></span>'+
    '<span class="similar-tag">'+e(topicLabel(tag))+'</span>'+ico('ChevronRight',14)+'</button>').join('')
  host.insertAdjacentHTML('beforeend','<div class="related"><strong>接着逛</strong>'+links+'</div>')
  host.querySelectorAll('.similar-copy small').forEach((node,i)=>localizeSummary(node,relatedItems[i].row))
 }
}
function refreshRecommendations(){
 plannedDraw=null
 if(panel.open){renderInterests();warmNext(previewGen)}
 const changed=deck.some(hiddenProject)||features.some(hiddenProject)
 deck=deck.filter(r=>!hiddenProject(r))
 if(features.some(hiddenProject)||!features.length){
  features=featuredRows()
  slide=0
 }
 if(changed&&inMix()){redraw();if(!panel.open&&atEnd())appendCards()}
}
function setInterest(r,mode){
 const key=L(r.id)
 const next=new Map(interests)
 if(next.get(key)?.mode===mode)mode=''
 next.delete(key)
 if(mode)next.set(key,{id:r.id,mode,topics:interestTopics(r)})
 const rows=[...next.values()]
 if(!saveLocal(feedbackKey,rows)){toast('没有足够的本地存储空间，偏好未更改');return false}
 if(interests.get(key)?.mode==='hide'&&mode!=='hide')presented.delete(key)
 updateInterests(rows)
 refreshRecommendations()
 return true
}
function feedbackSettings(){
 const rows=[...interests.values()].reverse()
 modal.innerHTML='<div class="row dialog-top"><h2>推荐偏好</h2>'+icon('closeModal','X','关闭')+'</div>'+
 '<p class="feedback-intro">只使用你主动标记的主题。隐藏项目仍可从搜索、收藏和足迹打开。偏好仅保存在本机当前浏览器。</p>'+
 '<div class="feedback-list">'+(rows.map(r=>'<div class="setting"><div><b>'+e(r.id)+'</b><p>'+
 (r.mode==='hide'?'不感兴趣':'多看同类 · '+e(r.topics.slice(0,3).map(topicLabel).join('、')))+'</p></div>'+
 '<button class="text-btn" '+act('undo-interest',r.id)+' aria-label="撤销 '+e(r.id)+'">'+ico('RotateCcw',14)+'撤销</button></div>').join('')||
 '<p class="feedback-empty">还没有偏好，打开项目即可标记。</p>')+'</div><button class="text-btn feedback-back" '+act('settings')+'>'+ico('ArrowLeft',14)+'返回设置</button>'
}
window.addEventListener('storage',ev=>{
 if((ev.key===feedbackKey||ev.key===null)&&db){
  loadInterests();refreshRecommendations()
  if(modal.open&&$('.feedback-list'))feedbackSettings()
 }
})
