'use strict'
const presented=new Set(),pastCards=new Set()
let deckPass=0,followingList=false
function resetDeck(){
 deck=[];presented.clear();deckPass=0;followingList=false
 stream.batch=false;stream.waiting=''
}
function chooseCards(){
 const old=new Set(lib.history.map(r=>L(r.id)))
 const featured=new Set(features.map(r=>L(r.id)))
 const groups=field?[field]:cycle(diverse,deckPass*2)
 const bins=groups.map(g=>{
  const rows=allFor(g).filter(r=>!hiddenProject(r)&&!presented.has(L(r.id))&&(!pref.unread||!old.has(L(r.id))))
  // Keep fresh results ahead of repeats, and honor the active area before preferences.
  const focus=zone?.name===g&&zone.focus
  if(zonePool(g)?.spec.need)return taskRows(zone.need,rows)
  const buckets=Array.from({length:focus?48:24},()=>[])
  for(const r of cycle(rows,fieldDay+deckPass)){
   const id=L(r.id)
   const score=12*Number(old.has(id)||dealtIDs.has(id))+6*Number(pastCards.has(id))+3*Number(!field&&featured.has(id))+(matchingTopic(r)?0:r.online?1:2)
   buckets[score+(focus&&!focus(r)?24:0)].push(r)
  }
  return buckets.flat()
 })
 const out=[],size=field?18:27
 while(out.length<size){
  const before=out.length
  for(const rows of bins){
   const r=rows.shift()
   if(!r||presented.has(L(r.id)))continue
   presented.add(L(r.id));out.push(r)
   if(out.length===size)break
  }
  if(out.length===before)break
 }
 if(out.length){
  deckPass++
  for(const r of out){
   const key=L(r.id)
   pastCards.delete(key);pastCards.add(key)
   if(pastCards.size>540)pastCards.delete(pastCards.values().next().value)
  }
  if(pref.keepHistory)saveLocal('gg.cards',[...pastCards])
 }
 return out
}
function mixedDeck(){
 if(!deck.length)deck=chooseCards()
 return deck
}
function newBatch(){
 if(!inMix())return
 const next=chooseCards()
 if(!next.length&&zonePool(field)?.done){toast('这个分区暂时没有新项目了');return}
 stream.batch=!next.length
 if(next.length){
  deck=next
  redraw(true)
 }else{refreshStatus();toast('正在找新项目，准备好后自动换一批')}
 planFill()
}
function atEnd(){
 return inMix()&&$('#foot').getBoundingClientRect().top<innerHeight+780
}
function appendCards(){
 if(!inMix()||stream.batch)return false
 const rows=chooseCards()
 planFill()
 if(!rows.length){refreshStatus();return false}
 if(!shown.length)cards.replaceChildren()
 deck=deck.concat(rows)
 shown=shown.concat(rows)
 const start=cards.childElementCount
 cards.insertAdjacentHTML('beforeend',rows.map(project).join(''))
 for(let i=start;i<cards.childElementCount;i++){
  const card=cards.children[i]
  const summary=card.querySelector('[data-summary]')
  if(summary)observer.observe(summary)
  watchImages(card)
 }
 if(followingList&&panel.open&&!randomMode)browse=shown
 refreshStatus()
 return true
}
const endWatch=new IntersectionObserver(events=>{
 if(events.some(ev=>ev.isIntersecting)&&inMix()&&!panel.open&&atEnd())appendCards()
},{rootMargin:'0px 0px 780px'})
function mixFooter(){
 const holder=$('#foot')
 holder.innerHTML=streamBadge()+'<span class="stream-caption"></span>'
 endWatch.observe(holder)
 refreshStatus()
 planFill()
}
function fieldChange(v){
 if(v&&!Object.hasOwn(fields,v)||field===v)return
 field=v;resetDeck();loadFeed()
}
function loadMix(){
 redraw()
 primeDiscovery()
 planFill()
}
function continueBrowsing(){
 if(!browsing())return
 if(stream.waiting){
  if(stream.waiting==='draw'&&remainingPool().length)randomPick()
  else if(stream.waiting==='step'&&panel.open)step(1)
 }else if(inMix()&&!panel.open){
  if(stream.batch)newBatch()
  else if(atEnd())appendCards()
 }
}
