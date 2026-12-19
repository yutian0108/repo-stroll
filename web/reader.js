'use strict'
const tech={
 'open source':'开源的，源代码按许可公开，允许查看、修改或再分发。','open-source':'开源的','source code':'源代码','free':'免费的；自由的。在 free software 中常强调使用和修改的自由。','graphic':'图形；图像的','graphics':'图形；计算机图形学','render':'渲染，把模型或数据绘制成可见画面。','rendering':'渲染；绘制','design':'设计；设计方案','design system':'设计系统，一套共用的视觉规范与组件。','digital products':'数字产品','at scale':'大规模地；在规模化场景下','build':'构建、制作；编译生成的版本','repository':'仓库，用来存放项目文件与版本历史。','repo':'repository 的简写，代码仓库。','fork':'从项目派生一份独立的仓库；派生版本','issue':'项目中记录的问题、需求或讨论条目','pull request':'合并请求，请维护者审阅并合入代码修改。','branch':'代码分支','commit':'提交；一次保存到版本历史的改动','release':'发布；发行版本','license':'授权许可；许可证','contribute':'参与贡献；提交改动','contribution':'贡献；提交的改动','maintainer':'项目维护者','readme':'项目说明文件','documentation':'文档；使用说明','based on':'以……为基础；基于','built on':'建立在……之上','powered by':'由……提供支持；采用……驱动','out of the box':'开箱即用，无需另外配置。','getting started':'入门指南；开始使用','set up':'设置；搭建','feel at home':'感到自在；用起来很熟悉','real-time':'实时的','real time':'实时','cross-platform':'跨平台的','self-hosting':'自行部署与维护服务','self-hosted':'可自行部署的；自托管的','platform':'平台；运行环境','feature':'功能；特性','framework':'框架','library':'程序库；资源库','package':'软件包；打包','interface':'界面；接口','user interface':'用户界面','workflow':'工作流程','prototype':'原型；制作原型','canvas':'画布','infinite':'无限的；无边界的','layer':'图层；层级','vector':'矢量；向量','vector graphics':'矢量图形','raster':'栅格；位图','node':'节点','node-based':'基于节点的','compositing':'图像合成','wireframe':'线框图，用简化的形状表示界面结构。','whiteboard':'白板','hand-drawn':'手绘的','layout':'布局；版式','collaborative':'协作的；可多人共同编辑的','collaboration':'协作；合作','typography':'字体排印；文字排版','editor':'编辑器；编辑','application':'应用程序；应用','pixel':'像素','embedded':'嵌入式的；嵌入的','embed':'嵌入','embed the editor':'嵌入编辑器','diagram':'示意图；图表','lightweight':'轻量的，资源占用较少。','plugin':'插件','component':'组件','assets':'项目资源文件，如图片、字体和音频。','map':'地图；将一组值映射到另一组值','deploy':'部署；发布到运行环境','support':'支持；兼容','file':'文件','tool':'工具','plugin':'插件','software':'软件','user-friendly':'易用的；对用户友好的','audio':'音频；声音的','track':'音轨；曲目；跟踪','music notation':'乐谱记写；记谱法','notation':'标记法；记谱法','frame':'帧；框架','virtual':'虚拟的','engine':'引擎，执行核心功能的程序。','sketch':'草图；画出草图','command line':'命令行','command-line':'命令行的','code':'代码；编写代码','nondestructive':'非破坏性的；编辑时保留原始数据。'
}
const reviewed=new Map([
 ['Penpot is the open-source design platform for teams that build digital products at scale.','Penpot 是一个开源设计平台，面向大规模开发数字产品的团队。'],
 ['Your procedural toolbox for 2D content creation','用程序化方法创作二维内容的工具箱'],
 ['Graphite is a free, open source vector and raster graphics engine, available now in alpha.','Graphite 是一款免费的开源图形引擎，同时支持矢量图和位图，目前处于早期测试阶段。'],
 ['Get creative with a fully nondestructive editing workflow that combines layer-based compositing with node-based generative design.','它把图层合成与基于节点的生成式设计结合起来，让你在保留原始素材的同时自由创作。'],
 ['Music notation and composition software','记谱与作曲软件'],
 ['Features','主要功能'],['Installation','安装'],['Contributing','参与贡献'],['Documentation','文档'],['Getting Started','快速入门'],['License','许可协议'],['Overview','概览'],
 ['Krita is a free and open source digital painting application.','Krita 是一款免费的开源数字绘画应用。'],
 ['It is for artists who want to create professional work from start to end.','它面向希望独立完成从起稿到成品全过程的专业创作者。'],
 ['An open source virtual whiteboard with a hand-drawn style, collaborative and end-to-end encrypted.','一块带手绘风格的开源电子白板，支持多人协作和端到端加密。'],
 ['Stellarium is a free open source planetarium for your computer.','Stellarium 是一款免费的开源电脑天文馆软件。'],
 ['It shows a realistic sky in 3D, just like what you see with the naked eye, binoculars or a telescope.','它用三维画面还原真实的天空，就像用肉眼、双筒望远镜或天文望远镜看到的一样。'],
 ['MuseScore Studio is an open source and free music notation software.','MuseScore Studio 是一款免费开源的制谱软件。'],
 ['Audacity is an easy-to-use, multi-track audio editor and recorder for Windows, macOS, GNU/Linux and other operating systems.','Audacity 是一款易用的多轨音频编辑与录音软件，支持 Windows、macOS、GNU/Linux 等系统。']
])
const wordStorage='gg.words.v2'
let words=[],readingMode='both',speechRate=1,playing=null,utterance=null,studyBlocks=[],looked=null,lookToken=0,zhWatch,focusScroll=0
let wordFilter='',wordTab='all',practice=[],quizIndex=0,quizCorrect=0
const englishPattern=/[A-Za-z]+(?:[-’'][A-Za-z]+)*/g
const normalized=t=>t.trim().toLowerCase().replaceAll('’',"'").replace(/\s+/g,' ')
const dictCache=new Map()
const segments=new Intl.Segmenter('en',{granularity:'sentence'})
let wordIndex=new Map()
const projectWords=new Map()
function refreshProjectReview(){
 const btn=$('#review-here')
 if(!btn||!detail)return
 const size=projectWords.get(L(detail.id))?.length||0
 btn.hidden=!size
 btn.innerHTML=ico('Layers',14)+'本篇复习'+(size?' · '+size:'')
}
const wordSpans=new Map()
// Keep the most recent reading surfaces, never a detached whole dialog.
// setBook invalidates their highlighted words, even for edits in another window.
const recentReaders=new Map()
let preparedRead=null
function setBook(items){
 words=items
 wordIndex=new Map(items.map(w=>[w.key,w]))
 projectWords.clear()
 for(const w of items){
  if(!w.source||typeof w.source!=='string')continue
  const key=L(w.source)
  if(!projectWords.has(key))projectWords.set(key,[])
  projectWords.get(key).push(w)
 }
 refreshProjectReview()
 wordSpans.clear()
 recentReaders.clear()
}
function storedWords(){try{const data=JSON.parse(localStorage.getItem(wordStorage)||'[]');return Array.isArray(data)?data:[]}catch{return []}}
function updateBook(items){
 try{localStorage.setItem(wordStorage,JSON.stringify(items));setBook(items);return true}
 catch{toast('本机存储空间不足，请先导出生词。');return false}
}
function initStudy(){
 setBook(storedWords())
 readingMode=localStorage.getItem('gg.reader')||'both'
 speechRate=Number(localStorage.getItem('gg.rate'))||1
 window.speechSynthesis?.getVoices()
 document.addEventListener('pointerdown',ev=>{
  if($('#lookup')&&!ev.target.closest('#lookup,.en-text'))closeLookup()
 })
 document.addEventListener('pointerup',ev=>{
  if(ev.target.closest('.en-text'))setTimeout(selectionLookup,20)
 })
 document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'&&$('#lookup')&&!panel.open)closeLookup()
 })
 window.addEventListener('storage',ev=>{if(ev.key===wordStorage||ev.key===null){setBook(storedWords());if(page==='words'&&!panel.open)renderWords(false)}})
 window.addEventListener('resize',closeLookup)
 $('#word-import').addEventListener('change',ev=>{importWords(ev.target.files[0]);ev.target.value=''})
 document.addEventListener('input',ev=>{if(ev.target.id==='word-filter'){wordFilter=ev.target.value;renderWords(true)}})
 modal.addEventListener('close',stopAudio)
}
const definitions=new Map()
async function loadEntries(keys){
 const missing=keys.filter(k=>!definitions.has(k))
 if(!missing.length)return
 try{
  const entries=await api('lookup',{keys:missing},3000)
  for(const [word,entry] of Object.entries(entries))definitions.set(word,entry)
  while(definitions.size>3000)definitions.delete(definitions.keys().next().value)
 }catch{} // Legacy builds and damaged indexes can still use the compressed shards.
}
async function dictionary(k){
 if(!/^[a-z]/.test(k))return null
 if(definitions.has(k))return definitions.get(k)
 const initial=k[0]
 if(!dictCache.has(initial)){
  if(dictCache.size>=4)dictCache.delete(dictCache.keys().next().value)
  const load=fetch('/lex-'+initial+'.gz').then(res=>{
   if(!res.ok)throw Error()
   return new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json()
  })
  dictCache.set(initial,load)
 }
 try{
  const dict=await dictCache.get(initial)
  return Object.hasOwn(dict,k)?dict[k]:null
 }catch{dictCache.delete(initial);return null}
}
// A glossary match belongs to this sentence. Never cache a sense by word
// alone: for example, a game port and a network port are different things.
const contextClues=domainRules.map(([clue,words])=>[new RegExp('(?<!\\w)(?:'+clue+')(?!\\w)','gi'),words])
function contextualMeaning(term,sentence,offset=-1){
 if(!term||!sentence)return ''
 const start=offset<0?sentence.toLowerCase().indexOf(term):offset
 let best='',distance=Infinity
 for(const [clue,words] of contextClues){
  if(!Object.hasOwn(words,term))continue
  for(const m of sentence.matchAll(clue)){
   const gap=Math.max(0,start-m.index-m[0].length,m.index-start-term.length)
   if(gap<distance){distance=gap;best=words[term]}
  }
 }
 return best
}
async function lookupTerm(value,sentence='',offset=-1){
 const k=normalized(value).replace(/'s$/,'')
 const stems=[...new Set([k.replace(/ies$/,'y'),k.replace(/s$/,''),k.replace(/(?:ed|ing)$/,''),k.replace(/(?:ed|ing)$/,'e')])].filter(s=>s!==k&&s.length>=3)
 if(/^[a-z]/.test(k)&&k.length<=120)await loadEntries([k,...stems])
 let row=await dictionary(k),base=row?.[2]||''
 if(!row){
  for(const stem of stems){
   if(await dictionary(stem)){base=stem;row=['','',stem,'变形'];break}
  }
 }
 const lemma=base?await dictionary(base):null
 const domain=contextualMeaning(k,sentence,offset)||contextualMeaning(base,sentence,offset)||
  (Object.hasOwn(tech,k)?tech[k]:Object.hasOwn(tech,base)?tech[base]:Object.hasOwn(domainTerms,k)?domainTerms[k]:'')
 const nameHint=detail&&[detail.id.split('/')[1],detail.title].filter(Boolean).some(v=>normalized(v)===k)
 let meaning=domain||lemma?.[1]||row?.[1]||(nameHint?'项目名称 · '+detail.desc:'')
 const ipa=row?.[0]||lemma?.[0]||''
 if(!meaning&&k.includes(' ')){
  const valueZh=await translate(value)
  if(valueZh!==value)meaning=valueZh
 }
 return {term:value,key:k,meaning:meaning||'暂无词条，可能是名称或缩写。',ipa,base,form:row?.[3]||'',special:!!domain,extra:domain?(lemma?.[1]||row?.[1]||''):''}
}
function sentenceParts(t,literals=[]){
 const alert=t.match(/^\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i)?.[0]||''
 const original=t.slice(alert.length)
 // Segment a same-length copy so boundaries map back to unmodified code.
 let shadow=original
 for(const literal of literals){
  if(literal&&/[.?!]/.test(literal))shadow=shadow.replaceAll(literal,()=>literal.replace(/[.?!]/g,'x'))
 }
 // Avoid false boundaries before product names after inline abbreviations.
 shadow=shadow.replace(/\b(?:e\.g|i\.e|incl|vs|approx|fig|eq|ref|mr|dr)\.(?=\s+\S)/gi,s=>s.replaceAll('.','x'))
 shadow=shadow.replace(/(^|[\s(])\.(?=[\w./\\])/g,'$1x')
 const parts=Array.from(segments.segment(shadow),p=>original.slice(p.index,p.index+p.segment.length).trim()).filter(Boolean)
 if(alert)parts[0]=(alert+(parts[0]||'')).trim()
 return parts
}
function studyLine(text,literals){
 // English originals remain selectable for word lookup even with an English UI.
 return canRead(text,literals)||locale==='en'&&inputLanguage(text)==='en'&&hasEnglishProse(text,literals)
}
function linesFrom(blocks){
 const out=[]
 for(const [tag,txt,inline=[]] of blocks){
  // A dot can begin a filename, path or product such as .NET. Only
  // remove markup-added spaces in front of standalone punctuation.
  const t=txt.replace(/\s+([,.:;!?])(?=\s|$)/g,'$1').replace(/\s+/g,' ').trim()
  if(!t||/^(https?:\/\/\S+|---|\.{3})$/i.test(t))continue
  // Keep feature lists with restrictions, even when they look like a menu.
  const labels=t.split(/\s+[•·|]\s+/)
  if(labels.length>=4&&labels.every(s=>/^(?:home|docs?|documentation|guide|installation|getting started|demo|examples|features|support|community|github|license|changelog|faq|contributing|download|issues|blog|website|about|contact|discord)$/i.test(s)))continue
  const literals=inline.filter(s=>s.length<=200).slice(0,48)
  const hasEnglish=studyLine(t,literals)
  if(!hasEnglish||tag==='h')out.push({text:t,tag,english:hasEnglish,literals})
  else for(const s of sentenceParts(t,literals)){
   if(s.length<2)continue
   out.push({tag,text:s,english:studyLine(s,literals),literals:literals.filter(v=>s.includes(v))})
  }
 }
 return out
}
function tokens(s){
 let last=0,html=''
 for(const m of s.matchAll(englishPattern)){
  const token=m[0]
  let span=wordSpans.get(token)
  if(!span){
   const mark=wordIndex.has(normalized(token))
   const safe=e(token)
   span='<span class="lookup-term'+(mark?' memorized':'')+'" data-a="lookup" data-v="'+safe+'">'+safe+'</span>'
   if(wordSpans.size>=6000)wordSpans.clear()
   wordSpans.set(token,span)
  }
  html+=e(s.slice(last,m.index))+span
  last=m.index+m[0].length
 }
 return html+e(s.slice(last))
}
function controls(){
 $('#reader-controls').innerHTML='<div class="row read-settings"><div class="options reader-modes">'+[['both','双语'],['en','原文'],['zh',locale==='zh'?'中文':languageNames[locale]]].map(([k,t])=>'<button '+act('read-mode',k)+' class="'+(readingMode===k?'on':'')+'" aria-pressed="'+(readingMode===k)+'">'+t+'</button>').join('')+'</div>'+
 '<button id="review-here" class="review-here" '+act('practice-here')+' title="只复习从这篇 README 收录的生词" hidden></button>'+
 '<button class="pace" '+act('rate')+' title="切换朗读语速">'+ico('Headphones',15)+speechRate+'×</button></div>'+
 '<div class="read-tip">'+(readingMode==='zh'?'切换到双语或原文，点词查看释义。':readingMode==='en'?'先读英文，卡住时只看这一句的译文。':'点词查义，划选短语，点击喇叭听原句。')+'</div>'
 refreshProjectReview()
}
function showReadme(blocks,missing=false){
 const raw=detail.raw||'',id=detail.id
 const saved=!missing&&blocks?.length&&recentReaders.get(id)
 const reuse=!!saved&&saved.blocks===blocks&&saved.raw===raw&&saved.title===detail.title
 let rows
 if(reuse)rows=saved.rows
 else if(preparedRead&&preparedRead.blocks===blocks){rows=preparedRead.rows;preparedRead=null}
 else rows=linesFrom(blocks||[])
 if(!reuse&&(!rows.length||!rows.some(x=>x.english&&x.text.length>=18)&&raw.length>18&&canRead(raw))){
  if(raw)rows=[{tag:'h',text:ui('项目简介'),english:false},...linesFrom([['p',raw]]),...rows]
 }
 let holder=$('#preview')
 if(reuse){
  holder.replaceWith(saved.holder)
  holder=saved.holder
  holder.querySelector('.from-book')?.classList.remove('from-book')
 }
 if(!rows.length){
  holder.innerHTML='<div class="blank">暂无可预览的说明。'+external(url(detail)+'#readme','前往仓库查看 '+ico('ArrowUpRight',14))+'</div>';return
 }
 studyBlocks=rows
 $('#readme-focus').hidden=false
 holder.dataset.fallback=String(missing||!blocks?.length)
 $('.panelbody').onscroll=evt=>{
  const card=$('#lookup')
  if(card&&Math.abs(evt.currentTarget.scrollTop-Number(card.dataset.top))>12)closeLookup()
 }
 drawText(reuse)
 if(!missing&&blocks?.length){
  recentReaders.delete(id)
  recentReaders.set(id,{rows,holder,blocks,raw,title:detail.title})
  if(recentReaders.size>8)recentReaders.delete(recentReaders.keys().next().value)
 }
}
async function translateRow(i,el){
 if(!el?.isConnected||!studyBlocks[i])return
 const row=studyBlocks[i],t=row.text,gen=previewGen
 let zh=row.zh||curatedTranslation(t,row.literals)||suppliedIntro(detail,t)
 if(!zh&&t.length<24&&(/^([\w.-]+)$/.test(t)&&t.toLowerCase()===detail.id.split('/')[1].toLowerCase()))zh=t
 const literals=readmeLiterals(t,row.literals,detail)
 const requested=!zh
 if(requested)zh=await translate(t,el,2,literals)
 if(gen!==previewGen||!el.isConnected||studyBlocks[i]!==row)return
 el.classList.remove('waiting')
 if(requested&&zh===t&&canRead(t,literals)&&(locale!=='zh'||inputLanguage(t)!=='en'||proseIn(t,literals))){
  if(missingPacks(inputLanguage(t)).length){
   el.hidden=false
   el.innerHTML='<span class="translation-fallback">'+e(t)+'</span><small>'+ui('请在设置中下载语言包')+'</small>'
   return
  }
  el.hidden=false
  el.innerHTML='<span class="translation-fallback">'+e(t)+'</span><small>已保留原文</small> <button class="text-btn" '+act('retry-line',i)+'>重试翻译</button>'
  return
 }
 row.zh=zh
 el.textContent=zh
 el.hidden=zh===t&&readingMode==='both'
}
function revealLine(btn,i){
 const pair=btn.closest('.pair'),line=pair.querySelector('.zh-line')
 const open=pair.classList.toggle('revealed')
 btn.setAttribute('aria-expanded',String(open))
 btn.lastElementChild.textContent=open?'收起':'看译文'
 if(!open)return
 line.hidden=false
 if(!studyBlocks[i].zh)translateRow(i,line)
}
function prepareReveals(holder){
 for(const pair of holder.querySelectorAll('.revealed')){
  pair.classList.remove('revealed')
  const btn=pair.querySelector('.reveal-line')
  btn.setAttribute('aria-expanded','false')
  btn.lastElementChild.textContent='看译文'
 }
 if(readingMode!=='en'||holder.querySelector('.reveal-line'))return
 for(const pair of holder.querySelectorAll('.pair:not(.native)')){
  const i=Number(pair.dataset.line)
  if(studyBlocks[i].zh===studyBlocks[i].text)continue
  const line=pair.querySelector('.zh-line')
  line.id='zh-'+i
  pair.querySelector('.original-row').insertAdjacentHTML('beforeend','<button class="reveal-line" '+act('reveal-line',i)+' aria-controls="'+line.id+'" aria-expanded="false">'+ico('Languages',13)+'<span>看译文</span></button>')
 }
}
function drawText(reuse=false){
 const holder=$('#preview'),hasEn=studyBlocks.some(r=>r.english)
 zhWatch?.disconnect();zhWatch=null
 $('#reader-controls').hidden=!hasEn
 if(hasEn)controls()
 holder.className='mode-'+readingMode
 const pending=readyBlocks?'<button class="text-btn" '+act('preview-ready')+'>README 已就绪，点击阅读</button>':'正在读取 README，可以先读简介。'
 if(!reuse)holder.innerHTML=(holder.dataset.fallback==='loading'?'<div class="read-tip">'+pending+'</div>':holder.dataset.fallback==='true'?'<div class="read-tip">暂时读不到 README，以下是仓库简介。<button class="text-btn" '+act('preview-retry')+'>重新读取</button></div>':'')+
 studyBlocks.map((r,i)=>{
  const heading=r.tag==='h'
  const read='<div data-line="'+i+'" class="pair'+(heading?' heading':'')+(!r.english?' native':'')+'">'
  if(!r.english)return read+'<div>'+e(r.text)+'</div></div>'
  // Write known translations into the first layout, including return trips.
  const src=inputLanguage(r.text)
  const hit=(!canRead(r.text,r.literals)&&r.text)||curatedTranslation(r.text,r.literals)||suppliedIntro(detail,r.text)||
   (transCache.size&&transCache.get(translationKey(r.text,readmeLiterals(r.text,r.literals,detail))))
  if(hit)r.zh=hit
  const chinese=hit?'<div class="zh-line" lang="'+languageTag(locale)+'"'+(hit===r.text&&readingMode==='both'?' hidden':'')+'>'+e(hit)+'</div>':
   '<div class="zh-line waiting" lang="'+languageTag(locale)+'">翻译中…</div>'
  return read+'<div class="original-row"><div class="en-text" lang="'+languageTag(src)+'" tabindex="0">'+(src==='en'?tokens(r.text):e(r.text))+'</div>'+(src==='en'?icon('listen','Volume2','朗读原句',i,16,'listen'):'')+'</div>'+
  chinese+'</div>'
 }).join('')
 if(reuse||readingMode==='en')prepareReveals(holder)
 if(readingMode!=='en'){
  zhWatch=new IntersectionObserver((entries,observer)=>entries.forEach(entry=>{
   if(observer!==zhWatch||!entry.isIntersecting||!entry.target.isConnected)return
   const el=entry.target
   observer.unobserve(el)
   translateRow(+el.dataset.line,el.querySelector('.zh-line'))
  }),{root:$('.panelbody'),rootMargin:'130px'})
  for(const el of holder.querySelectorAll('.pair:not(.native)')){
   const row=studyBlocks[+el.dataset.line]
   if(!row.zh)zhWatch.observe(el)
   else if(reuse)el.querySelector('.zh-line').hidden=row.zh===row.text&&readingMode==='both'
  }
 }
}
function closeLookup(){
 if(!document.getElementById('lookup'))return
 lookToken++
 $('#lookup').remove()
 $$('.looking').forEach(el=>el.classList.remove('looking'))
 looked=null
}
function cleanupReader(){
 closeLookup()
 if(playing||utterance)stopAudio()
 zhWatch?.disconnect();zhWatch=null
 // A cached preview must not retain the old dialog, notes or action buttons.
 $('#preview')?.remove()
 studyBlocks=[]
 panel.classList.remove('reading')
}
function focusLabel(open){
 return ico(open?'ArrowLeft':'BookOpenText',16)+(open?'返回详情':'专注阅读')+keycap('E')
}
function focusReading(){
 closeLookup()
 const body=$('.panelbody')
 const open=!panel.classList.contains('reading')
 if(open)focusScroll=body.scrollTop
 panel.classList.toggle('reading',open)
 $('#readme-focus').innerHTML=focusLabel(open)
 $('.readme-bar strong').innerHTML=ico('BookOpen',18)+(open?e(detail.id):'README')
 body.scrollTop=open?0:focusScroll
}
function stopAudio(){
 if(playing?.isConnected){playing.classList.remove('speaking');playing.innerHTML=ico('Volume2',16)}
 playing=null;utterance=null
 window.speechSynthesis?.cancel()
}
function speak(t,button){
 const same=button===playing
 stopAudio()
 if(same)return
 const synth=window.speechSynthesis
 const voices=synth?.getVoices().filter(v=>v.localService&&/^en[-_]/.test(v.lang))
 if(!voices?.length){toast('未检测到本机英语语音，请检查 Windows 英语语音包。');return}
 const line=new SpeechSynthesisUtterance(t)
 line.voice=voices.find(v=>/zira/i.test(v.name))||voices[0]
 line.lang=line.voice.lang;line.rate=speechRate
 playing=button;utterance=line
 button.classList.add('speaking');button.innerHTML=ico('SquarePause',17)
 line.onend=()=>{if(line===utterance)stopAudio()}
 line.onerror=ev=>{if(line===utterance){stopAudio();if(ev.error!=='canceled')toast('朗读失败，请检查本机英语语音。')}}
 synth.speak(line)
}
function selectionLookup(){
 const range=window.getSelection()
 if(!panel.open||!range||range.isCollapsed||!range.rangeCount)return
 const parent=n=>(n?.nodeType===1?n:n?.parentElement)?.closest('.en-text')
 const a=parent(range.anchorNode),b=parent(range.focusNode)
 const t=range.toString().trim().replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g,'')
 if(!a||a!==b||t.length>100||!/[a-z]/i.test(t)||t.split(' ').length>10)return
 const rect=range.getRangeAt(0).getBoundingClientRect()
 openLookup(t,a,rect)
}
function positionLookup(card,rect){
 const w=card.offsetWidth,h=card.offsetHeight,scope=panel.getBoundingClientRect()
 const x=Math.max(scope.left+10,Math.min(innerWidth-w-12,rect.left+rect.width/2-w/2))
 const top=rect.bottom+h<innerHeight-25?rect.bottom+10:Math.min(innerHeight-h-10,Math.max(12,rect.top-h-10))
 card.style.left=x+'px';card.style.top=top+'px'
}
function saveTermButton(){
 const found=wordIndex.has(looked.key)
 return '<button class="small-btn take'+(found?' on':'')+'" '+act('save-word')+'>'+ico(found?'Check':'BookA',15)+(found?'已加入生词本':'加入生词本')+'</button>'
}
async function openLookup(term,el,rect=el.getBoundingClientRect()){
 closeLookup()
 const i=Number(el.closest('.pair').dataset.line),source=studyBlocks[i]
 const rev=++lookToken
 el.classList.add('looking')
 const card=document.createElement('aside')
 card.id='lookup';card.dataset.top=String($('.panelbody').scrollTop);card.setAttribute('aria-label','查词')
 card.innerHTML='<div class="row"><b>'+e(term)+'</b></div><span>正在查词…</span>'
 panel.append(card);positionLookup(card,rect)
 let offset=-1
 if(el.classList.contains('lookup-term')){
  const prefix=document.createRange()
  prefix.selectNodeContents(el.closest('.en-text'))
  prefix.setEndBefore(el)
  offset=prefix.toString().length
 }
 const data=await lookupTerm(term,source.text,offset)
 if(rev!==lookToken||!card.isConnected)return
 looked={...data,source:detail.id,sentence:source.text,zh:source.zh||curatedTranslation(source.text)||'',time:Date.now(),known:false,index:i}
 card.innerHTML='<div class="row meaning-title"><b>'+e(term)+'</b>'+icon('say-word','Volume2','听发音','',16)+icon('dismiss-lookup','X','关闭词义','',16)+'</div>'+
 (data.ipa?'<span class="phonetics">/'+e(data.ipa)+'/</span>':'')+
 (data.base?'<span class="lemma">'+e(data.form)+' · 原形 '+e(data.base)+'</span>':'')+
 (data.special?'<div class="gloss-label">项目中的常用含义</div>':'')+
 '<div class="sense">'+e(data.meaning)+'</div>'+
 (data.extra&&data.extra!==data.meaning?'<div class="other-sense">'+e(data.extra.split('\n')[0])+'</div>':'')+
 linkedPhrase(source.text,term)+'<div class="row lookup-footer">'+saveTermButton()+'<button class="text-btn" '+act('word-page')+'>生词本 '+ico('ChevronRight',14)+'</button></div>'
 positionLookup(card,rect)
}
function toggleWord(){
 if(!looked)return
 const w=looked,found=wordIndex.get(w.key)
 if(!updateBook(found?words.filter(x=>x.key!==w.key):[w,...words]))return
 $('#lookup .take').outerHTML=saveTermButton()
 $$('.lookup-term').filter(el=>normalized(el.dataset.v)===w.key).forEach(el=>el.classList.toggle('memorized',!found))
 if(!found&&!w.zh)translate(w.sentence).then(zh=>{
  const current=storedWords()
  const item=current.find(x=>x.time===w.time&&x.key===w.key)
  if(item&&zh!==item.sentence){item.zh=zh;updateBook(current)}
 })
}

function marked(w,blank=false){
 const lower=w.sentence.toLowerCase(),i=lower.indexOf(w.term.toLowerCase())
 if(i<0)return e(w.sentence)
 return e(w.sentence.slice(0,i))+'<mark>'+(blank?'________':e(w.sentence.slice(i,i+w.term.length)))+'</mark>'+e(w.sentence.slice(i+w.term.length))
}
function wordRows(){
 const q=wordFilter.toLowerCase().trim()
 if(!q&&wordTab==='all')return words
 return words.filter(w=>(wordTab==='all'||(wordTab==='known')===!!w.known)&&(!q||[w.term,w.meaning,w.source,w.sentence,w.base].join(' ').toLowerCase().includes(q)))
}
let visibleWords=[],wordLimit=0
const wordEnd=new IntersectionObserver(entries=>{
 if(page!=='words'||!entries.some(x=>x.isIntersecting)||wordLimit>=visibleWords.length)return
 appendWords()
},{rootMargin:'720px 0px'})
function appendWords(){
 const batch=visibleWords.slice(wordLimit,wordLimit+24)
 wordLimit+=batch.length
 cards.insertAdjacentHTML('beforeend',batch.map(wordCard).join(''))
 if(wordLimit>=visibleWords.length)wordEnd.disconnect()
}
function renderWords(partial,retain=false){
 const limit=retain?wordLimit:24
 const heading=$('#headline'),bar=$('#toolbar')
 if(!partial){
  observer.disconnect();navbar();hero.hidden=true;bar.hidden=false
  $('#status').innerHTML=''
  heading.innerHTML='<div class="head word-head"><h1>'+ico('BookA',26)+'生词本 <span>'+words.length+'</span></h1><div class="row"><button class="small-btn" '+act('word-import')+'>'+ico('Upload',15)+'导入</button><button class="small-btn" '+act('word-export')+'>'+ico('Download',15)+'导出</button>'+(words.length?'<button class="primary" '+act('practice')+'>'+ico('Layers',16)+'复习</button>':'')+'</div></div>'
  bar.innerHTML='<div class="tabs word-tabs">'+[['all','全部',words.length],['review','待复习',words.filter(x=>!x.known).length],['known','已掌握',words.filter(x=>x.known).length]].map(([k,t,n])=>'<button '+act('word-tab',k)+' class="tab '+(wordTab===k?'on':'')+'">'+t+' '+n+'</button>').join('')+'</div><label class="filterbox">'+ico('Search',16)+'<input id="word-filter" value="'+e(wordFilter)+'" placeholder="搜索单词、释义或原句"></label>'
 }
 shown=[]
 wordEnd.disconnect()
 visibleWords=wordRows()
 wordLimit=0
 cards.className='study-list'
 cards.replaceChildren()
 if(visibleWords.length){
  do{appendWords()}while(wordLimit<limit&&wordLimit<visibleWords.length)
  if(wordLimit<visibleWords.length)wordEnd.observe($('#foot'))
 }else cards.innerHTML=words.length?empty('SearchX','当前没有匹配的生词','可以切换分组或搜索其他单词。'):empty('BookA','从喜欢的项目里学英语','打开项目的 README，点一个英文单词或划选短语，就能把它和原句一起收在这里。','sample','试读一段设计项目')
 $('#foot').innerHTML='生词保存在本机当前浏览器中，可导出备份。'
}
function wordCard(w){
  const k=w.key
  return '<article class="word-card"><div class="row word-line"><h2>'+e(w.term)+'</h2>'+icon('word-sound','Volume2','听单词',k,17)+
   (w.ipa?'<span class="phonetics">/'+e(w.ipa)+'/</span>':'')+
   '<button class="small-btn '+(w.known?'known':'')+'" '+act('word-known',k)+'>'+ico(w.known?'CircleCheck':'Check',14)+(w.known?'已掌握':'标为掌握')+'</button>'+icon('word-remove','Trash2','移出生词本',k,16)+'</div>'+
   '<p class="sense">'+e(w.meaning)+'</p><div class="example"><div class="row"><p lang="en">'+marked(w)+'</p>'+icon('word-sentence','Volume2','朗读例句',k,15)+'</div>'+
   (w.zh?'<p>'+e(w.zh)+'</p>':'')+'</div>'+
   '<div class="row provenance"><button class="text-btn" '+act('source-project',k)+'>'+ico('Github',15)+e(w.source)+' '+ico('ChevronRight',14)+'</button><span>'+timeStamp(w.time)+'</span></div></article>'
}
function review(){
 if(quizIndex>=practice.length){
  modal.innerHTML='<div class="row dialog-top"><h2>本轮复习完成</h2>'+icon('closeModal','X','关闭')+'</div><p>本轮共复习 '+practice.length+' 个词，记住了 '+quizCorrect+' 个，剩余 '+(practice.length-quizCorrect)+' 个可继续巩固。</p><div class="confirm row"><button class="primary" '+act('closeModal')+'>完成</button></div>'
  if(page==='words'&&!panel.open)renderWords(false)
  return
 }
 const w=practice[quizIndex]
 modal.innerHTML='<div class="row dialog-top"><h2>回忆原句</h2><span>'+(quizIndex+1)+' / '+practice.length+'</span>'+icon('closeModal','X','结束复习')+'</div><div class="quiz-box"><p class="question">'+marked(w,true)+'</p><p class="sense">'+e(w.meaning)+'</p><div class="solution" hidden><div class="row"><h2>'+e(w.term)+'</h2>'+icon('word-sound','Volume2','听发音',w.key)+'</div><p>'+e(w.zh||w.sentence)+'</p></div></div><div class="row confirm"><button class="primary" '+act('answer')+'>显示答案</button></div>'
 if(!modal.open)modal.showModal()
}
function exportWords(){
 if(!words.length){toast('生词本还是空的');return}
 const a=document.createElement('a')
 a.download='逛逛GitHub-生词本-'+new Date().toLocaleDateString('sv-SE')+'.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'GuangGuangWords',words},null,2)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
async function importWords(file){
 if(!file)return
 try{
  if(file.size>8e6)throw Error()
  const data=JSON.parse(await file.text())
  if(data.app!=='GuangGuangWords'||!Array.isArray(data.words))throw Error()
  const map=new Map(words.map(w=>[w.key,w]))
  for(const w of data.words){
   if(!w||typeof w.term!=='string'||!w.term||w.term.length>100||!/^[-a-z0-9]+\/[\w.-]+$/i.test(w.source)||typeof w.sentence!=='string'||typeof w.meaning!=='string')throw Error()
   const key=normalized(w.term)
   if(!map.has(key))map.set(key,{key,term:w.term,meaning:w.meaning.slice(0,500),sentence:w.sentence.slice(0,950),known:!!w.known,source:String(w.source),zh:String(w.zh||'').slice(0,1200),ipa:String(w.ipa||'').slice(0,120),time:+w.time||Date.now()})
  }
  const n=map.size-words.length
  if(updateBook([...map.values()])){renderWords(false);toast('已导入 '+n+' 条新词')}
 }catch{toast('请选择从生词本导出的 JSON 备份')}
}
function studyAction(a,v,btn){
 const w=wordIndex.get(v)
 switch(a){
 case 'reader-focus':focusReading();break
 case 'reveal-line':revealLine(btn,Number(v));break
 case 'retry-line':{
  const line=btn.closest('.zh-line')
  line.textContent='翻译中…';line.classList.add('waiting')
  translateRow(Number(v),line)
  break
 }
 case 'read-mode':readingMode=v;localStorage.setItem('gg.reader',v);stopAudio();closeLookup();drawText(true);break
 case 'rate':
  speechRate=({1:0.8,0.8:0.65,0.65:1.2})[speechRate]||1
  localStorage.setItem('gg.rate',String(speechRate));controls();break
 case 'lookup':
  if(window.getSelection()?.isCollapsed)openLookup(v,btn)
  break
 case 'listen':speak(studyBlocks[+v].text,btn);break
 case 'say-word':if(looked)speak(looked.term,btn);break
 case 'phrase':if(looked){
  const parent=$('#preview [data-line="'+looked.index+'"] .en-text')
  if(parent)openLookup(v,parent,parent.getBoundingClientRect())
 }break
 case 'dismiss-lookup':closeLookup();break
 case 'save-word':toggleWord();break
 case 'word-page':wordTab='all';wordFilter='';move('words');break
 case 'word-tab':wordTab=v;renderWords(false);break
 case 'sample':openProject('penpot/penpot',features);break
 case 'word-known':updateBook(words.map(x=>x===w?{...x,known:!x.known}:x));renderWords(false,true);break
 case 'word-sound':if(w)speak(w.term,btn);break
 case 'word-sentence':if(w)speak(w.sentence,btn);break
 case 'word-remove':
  modal.innerHTML='<div class="row dialog-top"><h2>移除 '+e(w.term)+'？</h2>'+icon('closeModal','X','取消')+'</div><p>这个词和例句都会从生词本中移除。</p><div class="row confirm"><button class="secondary" '+act('closeModal')+'>取消</button><button class="primary" '+act('delete-word',v)+'>移除</button></div>'
  modal.showModal();break
 case 'delete-word':updateBook(words.filter(x=>x!==w));modal.close();renderWords(false,true);break
 case 'source-project':{
  const item=record(w.source)||{id:w.source,desc:'生词出处',raw:w.sentence}
  randomMode=false;browse=[item];pos=0
  showProject(item).then(()=>{
   if(!panel.open||detail?.id!==item.id||$('#readme-focus')?.hidden)return
   const idx=studyBlocks.findIndex(r=>r.text===w.sentence)
   if(idx<0){toast('原文可能已更新，已保留生词本中的例句');return}
   if(!panel.classList.contains('reading'))focusReading()
   const source=$('#preview [data-line="'+idx+'"]')
   source.classList.add('from-book')
   requestAnimationFrame(()=>source.scrollIntoView({block:'center'}))
  })
  break
 }
 case 'word-export':exportWords();break
 case 'word-import':$('#word-import').click();break
 case 'practice-here':
 case 'practice':{
  const local=a==='practice-here'
  if(local){closeLookup();stopAudio()}
  const eligible=local?(projectWords.get(L(detail.id))||[]):wordRows(),pending=eligible.filter(r=>!r.known)
  if(!eligible.length){toast('当前分组没有可复习的单词');return}
  practice=shuffled(pending.length?pending:eligible).slice(0,10)
  quizIndex=0;quizCorrect=0;review();break
 }
 case 'answer':
  $('.solution').hidden=false
  $('.question').innerHTML=marked(practice[quizIndex])
  $('#modal .confirm').innerHTML='<button class="secondary" '+act('assess','no')+'>再练练</button><button class="primary" '+act('assess','yes')+'>记住了</button>'
  break
 case 'assess':{
  const known=v==='yes'
  stopAudio()
  if(known)quizCorrect++
  updateBook(words.map(r=>r.key===practice[quizIndex].key?{...r,known}:r))
  quizIndex++
  if(page==='words'&&!panel.open&&quizIndex<practice.length)renderWords(false)
  review();break
 }
 }
}

