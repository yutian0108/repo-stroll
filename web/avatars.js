'use strict'
// Keep spare HTTP connections for search, README and translation. A busy grid
// cannot use the fourth network slot reserved for the item under inspection.
const knownAvatars=new Set(),avatarJobs=new Set(),failedAvatars=new Map()
const visibleAvatars=new Set(),avatarTones=['#bc9bff','#74dab4','#f5b080','#91bdff','#e99fd3','#83d8e8']
let avatarRetry,avatarFrame,scrollPause=0,suggestPause=0

function avatar(r){
 const owner=L(r.id.split('/')[0])
 let hash=0
 for(const ch of owner)hash=(hash*31+ch.charCodeAt(0))>>>0
 return '<span class="avatar" aria-hidden="true" style="--tone:'+avatarTones[hash%avatarTones.length]+'">'+
  e(owner.slice(0,1).toUpperCase())+'<img class="pending" alt="" decoding="async" data-owner="'+e(owner)+'"></span>'
}

function queueAvatars(){
 if(!avatarFrame)avatarFrame=requestAnimationFrame(processAvatars)
}
const imageWatch=new IntersectionObserver(events=>{
 for(const {target,isIntersecting} of events){
  if(isIntersecting&&target.isConnected&&!target.hasAttribute('src'))visibleAvatars.add(target)
  else visibleAvatars.delete(target)
 }
 queueAvatars()
},{rootMargin:'180px 0px'})

function resetCardImages(){
 // Keep the panel and search suggestions alive when the grid changes behind them.
 imageWatch.disconnect()
 visibleAvatars.clear()
 for(const el of document.querySelectorAll('dialog[open],#suggest:not([hidden])'))watchImages(el)
}
function watchImages(root){
 if(root.id==='suggest')suggestPause=performance.now()+140
 for(const img of root.querySelectorAll('.avatar img[data-owner]:not([src])'))imageWatch.observe(img)
}
function forgetImage(img){
 visibleAvatars.delete(img)
 imageWatch.unobserve(img)
}

async function loadAvatar(owner,img,cached=false){
 forgetImage(img)
 if(!cached)avatarJobs.add(owner)
 try{
  img.src='/avatar/'+encodeURIComponent(owner)
  await img.decode()
  img.classList.remove('pending')
  knownAvatars.add(owner)
  if(knownAvatars.size>1200)knownAvatars.delete(knownAvatars.values().next().value)
  failedAvatars.delete(owner)
 }catch{
  knownAvatars.delete(owner)
  // A disconnected or broken image keeps its colored initial. Retry once
  // while visible, then wait for a later visit or a network change.
  if(!img.isConnected)return
  const again=failedAvatars.has(owner)
  failedAvatars.set(owner,performance.now()+(again?60000:13000))
  if(failedAvatars.size>128)failedAvatars.delete(failedAvatars.keys().next().value)
  img.removeAttribute('src')
  if(!again)imageWatch.observe(img)
 }finally{
  if(!cached)avatarJobs.delete(owner)
  queueAvatars()
 }
}

function processAvatars(){
 avatarFrame=0
 clearTimeout(avatarRetry)
 if(document.hidden)return
 const now=performance.now(),dialog=document.querySelector('dialog[open]')
 const bins=[[],[],[],[]] // foreground, suggestions, viewport, just below it
 let resume=Infinity
 for(const img of visibleAvatars){
  if(!img.isConnected){forgetImage(img);continue}
  const owner=img.dataset.owner
  if(avatarJobs.has(owner))continue
  const foreground=img.closest('dialog[open]')
  if(dialog&&!foreground)continue
  const suggested=img.closest('#suggest')
  const until=Math.max(failedAvatars.get(owner)||0,knownAvatars.has(owner)||foreground?0:suggested?suggestPause:scrollPause)
  if(until>now){resume=Math.min(resume,until);continue}
  const rect=img.getBoundingClientRect()
  if(!rect.width||!rect.height)continue
  bins[foreground?0:suggested?1:rect.top<innerHeight&&rect.bottom>0?2:3].push(img)
 }
 if(Number.isFinite(resume))avatarRetry=setTimeout(queueAvatars,resume-now+1)
 for(const [i,images] of bins.entries()){
  for(const img of images){
   const owner=img.dataset.owner
   if(avatarJobs.has(owner))continue
   const cached=knownAvatars.has(owner)
   if(!cached&&avatarJobs.size>=(i===0?4:i===3?2:3))continue
   if(i===0)img.fetchPriority='high'
   loadAvatar(owner,img,cached)
  }
 }
}

function warmAvatar(row){
 const owner=L(row.id.split('/')[0])
 if(document.hidden||avatarJobs.size>=2||avatarJobs.has(owner)||knownAvatars.has(owner)||failedAvatars.has(owner))return
 const img=new Image()
 img.fetchPriority='low'
 loadAvatar(owner,img)
}
window.addEventListener('scroll',()=>{scrollPause=performance.now()+75;queueAvatars()},{passive:true})
document.addEventListener('close',queueAvatars,true)
document.addEventListener('visibilitychange',queueAvatars)
window.addEventListener('online',()=>{failedAvatars.clear();watchImages(document);queueAvatars()})
