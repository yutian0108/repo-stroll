'use strict'
// Rotate whole disciplines before picking another project from the same discipline.
const fields={
 '视觉设计':['Palette','#cc9aff','graphic-design','typography','icon-pack','design-system','vector-graphics'],
 '音乐声音':['Music2','#f3a7c9','music-production','audio-editor','synthesizer','music-player','midi'],
 '摄影影像':['Camera','#ffbb86','photo-editing','video-editor','photography','image-viewer','photo-gallery'],
 '游戏互动':['Gamepad2','#9fc5ff','puzzle-game','board-game','platformer','gamedev','game-engine'],
 '科学自然':['Telescope','#73dabc','astronomy','geography','physics-simulation','cartography','data-visualization'],
 '阅读学习':['BookOpen','#ffcf69','ebook-reader','language-learning','flashcards','learning-resources','education'],
 '创意编程':['Orbit','#caa2fe','creative-coding','generative-art','creative-code','p5js','webgl'],
 '生活效率':['Coffee','#82c7ed','productivity','recipes','personal-knowledge-management','self-hosted','note-taking'],
 '开发工具':['Terminal','#9ad9ae','code-editor','developer-tools','terminal','debugging','cli'],
 'AI 专区':['Bot','#91aaff','artificial-intelligence','llm','machine-learning']
}
const diverse=Object.keys(fields).slice(0,-1)
const aiTest=/(?:^|[^a-z0-9])(?:ai|llms?|gpt\d*|claude|embeddings?|agents?|chatbots?|openai|gemini|diffusion|deepseek|mcp|ai-powered|copilot|transformers?|neural network|machine learning|deep learning|generative ai|artificial intelligence|comfyui|langchain|chatgpt|torch|aigc|whisper|ollama)(?:[^a-z0-9]|$)|大模型|人工智能|智能体|生成式|模型推理/i

const extraByField={},flight=new Map(),backup={}
let field='',deck=[],catalog=[],fieldDay=0
const localDay=()=>{const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,13))/86400000)}
const cycle=(rs,n)=>{if(!rs.length)return [];const cut=(n%rs.length+rs.length)%rs.length;return rs.slice(cut).concat(rs.slice(0,cut))}
const liveRows=()=>Object.values(extraByField).flatMap(v=>v.rows||[]).concat(Object.values(backup).flat())
let indexedCatalog=null,byId,catalogIDs
function repoIndex(){
 if(indexedCatalog!==catalog){
  indexedCatalog=catalog
  catalogIDs=new Set(catalog.map(r=>r.id))
  byId=new Map([...catalog,...liveRows()].map(r=>[L(r.id),r]))
 }
 return byId
}
function fieldBadge(g){
 const item=Object.hasOwn(fields,g)?fields[g]:zone?.name===g?[zone.symbol,zone.color]:null
 if(!item)return '<span class="meta-end">'+e(g)+'</span>'
 return '<span class="meta-end field-badge" style="--accent:'+item[1]+'">'+ico(item[0],14)+e(g)+'</span>'
}

function initializeFields(list,first){
 loadInterests()
 indexIntroductions(first)
 if(list?.length>=60)db.collection=list
 catalog=[...db.collection]
 restoreTrail()
 if(pref.keepHistory)for(const key of readLocal('gg.cards',[]))pastCards.add(key)
 const known=new Set(catalog.map(r=>L(r.id)))
 for(const g of Object.keys(fields)){
  const saved=loadField(g)
  saved.rows=selectRows(saved.rows,g,known)
  extraByField[g]=saved
 }
 for(const g of diverse)backup[g]=selectRows(first?.[g]?.rows||[],g,known).map(r=>({...r,online:false,backup:true}))
 repoIndex()
}
function fieldPicks(){
 fieldDay=localDay();resetDeck()
 return featuredRows()
}
function featuredRows(){
 const order=cycle(diverse,fieldDay)
 const c=order.slice(0,5).map((g,i)=>{
  const rs=catalog.filter(r=>r.group===g&&!hiddenProject(r))
  return cycle(rs,fieldDay+1+i*2)[0]
 }).filter(Boolean)
 return c.length?c:catalog.filter(r=>!hiddenProject(r)&&r.group!=='AI 专区').slice(0,5)
}
function allFor(g){
 const pool=zonePool(g)
 if(pool)return pool.spec.need?pool.rows.filter(r=>meetsNeed(r,pool.spec.need)):pool.rows
 const originals=catalog.filter(r=>r.group===g)
 const live=extraByField[g]?.rows||[]
 if(g==='AI 专区')return unique([...live,...originals,...['daily','weekly','fresh'].flatMap(k=>(db.feeds[k]?.items||[]).filter(r=>aiTest.test(r.id+' '+r.raw)).map(r=>({...r,group:g,gain:null})))])
 return [...live,...originals,...(backup[g]||[])]
}
function fieldBar(){
 const holder=$('#fields')
 holder.hidden=!inMix()||!!zone
 if(holder.hidden){holder.innerHTML='';return}
 holder.innerHTML=['',...Object.keys(fields)].map(g=>{
  const [name,accent]=fields[g]||['Layers','#b9a0fb']
  return '<button class="field '+(field===g?'selected':'')+'" '+act('field',g)+' aria-pressed="'+(field===g)+'" style="--accent:'+accent+'">'+ico(name,15)+(g||'全部')+'</button>'
 }).join('')
}
