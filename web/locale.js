'use strict'
const languageNames={zh:'简体中文',en:'English',ja:'日本語',es:'Español'}
let locale='zh',packInfo={},packPoll,localeTurn=0
const languageTag=code=>code==='zh'?'zh-CN':code
const ui=(key,code=locale)=>code==='zh'||!Object.hasOwn(uiStrings,key)?key:uiStrings[key][{en:0,ja:1,es:2}[code]]
const uiCopies=new WeakMap()
const labelAttributes=['aria-label','title','placeholder']
const noCopy='.similar-copy,[data-user-text],textarea,script,style,svg,kbd,option,.note-mini,.en-text,.sense,.example,.zh-line:not(.waiting):not(:has(button)),.translation-fallback,.pair.native,.feature h1,.feature p,.by h2,.by .who>.title,.by .who>span,.author-line>span:first-child,.need-edit,.compare-name,#topics,.desc,#project-text,.tip p,.entry-line>span,.compare-summary,.compare-level p,[data-a=suggest]:not(.area-option) .who'
function labelText(text){
 const key=text.trim()
 if(!key||!hasHan(key))return text
 if(Object.hasOwn(uiStrings,key))return text.replace(key,ui(key))
 const match=key.match(/^(已逛|本次新增|当前分区 ·|本篇复习|管理|筛选)\s*(?:·\s*)?(\d+)\s*(?:个项目|个)?$/)
 if(match)return ui(match[1].replace(' ·',''))+' · '+match[2]
 if(/^第 \d+ 个$/.test(key))return '#'+key.match(/\d+/)[0]
 if(/^正在准备更多.*项目…$/.test(key))return ui('正在补充')+' '+ui(key.slice(6,-3))+'…'
 if(/^逛「.*」分区$/.test(key))return ui('发现')+' “'+key.slice(2,-3)+'”'
 if(/^正在为「.*」找项目…$/.test(key))return ui('搜索')+' “'+key.slice(4,-5)+'”…'
 if(/^将删除这台电脑上的/.test(key))return ui('清空浏览足迹？')+' ('+key.match(/\d+/)?.[0]+') '+ui('已收藏的项目和笔记会保留。')
 if(/^正在补充/.test(key))return ui('正在补充')+' · '+ui(key.slice(4))
 if(/^在 GitHub 搜索 “/.test(key))return ui('搜索 GitHub')+key.slice('在 GitHub 搜索'.length)
 if(/^查看本地匹配（\d+）/.test(key))return ui('本地匹配')+' ('+key.match(/\d+/)?.[0]+')'
 if(/^项目效果 · \d+ 张$/.test(key))return ui('项目效果')+' · '+key.match(/\d+/)[0]
 const hot=key.match(/^(.+?)( \([A-Z][a-z]*\)| · .+| [\d,]+(?: \/ \d+)?| [a-zA-Z0-9_.-]+)$/)
 if(hot&&Object.hasOwn(uiStrings,hot[1]))return text.replace(key,ui(hot[1])+ui(hot[2]))
 // Only compose known labels. Query text, notes and repository content are
 // separate text nodes or explicitly excluded from UI localization.
 return text.replace(/[\u3400-\u9fff]+/g,key=>ui(key))
}
function presentLabel(node,attr=''){
 const value=attr?node.getAttribute(attr):node.data
 if(!value)return
 const labels=uiCopies.get(node)||{}
 const prev=labels[attr]
 const original=prev?.shown===value?prev.original:value
 const shown=locale==='zh'?original:labelText(original)
 if(shown===value)return
 labels[attr]={original,shown}
 uiCopies.set(node,labels)
 if(attr)node.setAttribute(attr,shown)
 else node.data=shown
}
function localizeTree(node){
 if(node.nodeType===3){
  if((hasHan(node.data)||uiCopies.has(node))&&!node.parentElement?.closest(noCopy))presentLabel(node)
  return
 }
 if(node.nodeType!==1||node.matches('svg,script,style,textarea,option'))return
 for(const attr of labelAttributes)if(node.hasAttribute(attr))presentLabel(node,attr)
 for(const child of node.childNodes)localizeTree(child)
}
const labelsObserver=new MutationObserver(records=>{
 for(const change of records){
  if(!change.target.isConnected)continue
  if(change.type==='attributes')presentLabel(change.target,change.attributeName)
  else for(const node of change.addedNodes)if(node.isConnected)localizeTree(node)
 }
})
function activateLanguage(code){
 labelsObserver.disconnect()
 locale=Object.hasOwn(languageNames,code)?code:'zh'
 document.documentElement.lang=languageTag(locale)
 document.title=ui('逛逛 GitHub')
 const brand=document.querySelector('.brand span')
 brand.innerHTML=locale==='zh'?'逛逛 <b>GitHub</b>':'Repo <b>Stroll</b>'
 localizeTree(document.body)
 if(locale!=='zh')labelsObserver.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:labelAttributes})
}
function inputLanguage(text){
 if(/[\u3041-\u3096\u30a1-\u30fa]/.test(text))return 'ja'
 if(hasHan(text))return 'zh'
 // Locale codes, paths and GitHub handles are not Spanish grammar.
 text=text.replace(/https?:\/\/\S+|\x60[^\x60]+\x60|\b(?:en|es|de|se)[_-][a-z]{2}\b|@[\w.-]+/gi,' ')
 if(/[¿¡ñ]|(?:ción|ciones)\b/i.test(text)||((text.match(/\b(?:para|del|los|las|una|con|este|esta|como|el|que|por|en|la|de|es|un|se|y)\b/gi)||[]).length>=2)||
    /^(?:instalación|inicio rápido|uso|licencia|características|ejemplos|documentación|requisitos|descripción)$/i.test(text.trim()))return 'es'
 return 'en'
}
function requiredPacks(source,target){
 if(source===target)return []
 return [...(source==='en'?[]:[source+'_en']),...(['zh','en'].includes(target)?[]:['en_'+target])]
}
function missingPacks(source,target=locale){
 return requiredPacks(source,target).filter(pair=>packInfo[pair]?.state!=='ready')
}
function canRead(text,literals=[]){
 const source=inputLanguage(text)
 if(locale==='zh'&&['en','zh'].includes(source))return hasEnglishProse(text,literals)
 return source!==locale&&/[\p{L}]{2}/u.test(text)&&!literals.includes(text)&&
  !(source==='en'&&!/[a-z]{2}/i.test(text.replace(technicalNames,'')))
}
function packRow(pair){
 const pack=packInfo[pair]
 if(!pack||pack.state==='ready')return ''
 const name=pair.split('_').map(code=>languageNames[code]).join(' → ')
 const size=Math.ceil(pack.size/1e6)+' MB'
 const loaded=Math.floor(100*pack.loaded/pack.size)
 return '<div class="pack-row"><span>'+name+' · '+size+'</span>'+
 (pack.state==='loading'?'<progress value="'+loaded+'" max="100"></progress><span>'+loaded+'%</span>':
 '<button class="text-btn" data-pack="'+pair+'">'+ui(pack.state==='error'?'重试':'下载语言包')+'</button>')+'</div>'
}
function packRows(){
 const primary=missingPacks('zh')
 const other=['ja','es'].filter(code=>code!==locale).map(code=>code+'_en').filter(k=>packInfo[k]&&packInfo[k].state!=='ready')
 return (primary.length?primary.map(packRow).join(''):'<small>✓ '+ui('本机已就绪')+'</small>')+
 (Object.values(packInfo).some(p=>p.state==='error')?'<p>'+ui('语言包下载失败')+'</p>':'')+
 (other.length?'<details '+(document.querySelector('#language-packs details')?.open?'open':'')+'><summary>'+ui('其他原文语言')+'</summary>'+other.map(packRow).join('')+'</details>':'')
}
function localizeSummary(node,repo){
 if(!node||pref.english||!needTranslation(repo))return
 translateDescription(repo,node,1).then(t=>{if(node.isConnected)node.textContent=t})
}
function languageSetting(){
 return '<div class="language-setting"><div class="setting"><label for="locale"><b>'+ui('界面与翻译')+'</b> · Language<p>'+ui('项目简介和 README 在本机翻译。')+'</p></label>'+
 '<select id="locale" dir="ltr">'+Object.entries(languageNames).map(([code,name])=>'<option value="'+code+'" '+(code===locale?'selected':'')+'>'+name+'</option>').join('')+'</select></div>'+
 '<div id="language-packs" aria-live="polite">'+packRows()+'</div></div>'
}
function watchPacks(){
 clearTimeout(packPoll)
 const root=document.querySelector('#language-packs')
 if(root)root.innerHTML=packRows()
 if(Object.values(packInfo).some(p=>p.state==='loading'))packPoll=setTimeout(refreshPacks,900)
}
async function refreshPacks(pair){
 const turn=localeTurn
 try{
  const status=await api('languages',pair?{pair}:null,8000)
  if(turn!==localeTurn)return
  const updated=Object.keys(status).some(k=>status[k].state==='ready'&&packInfo[k]?.state!=='ready')
  packInfo=status
  if(updated){
   preparedRead=null;recentReaders.clear()
   if(!panel.open)redraw()
   else{
    updateDescription();loadDescription()
    for(const el of document.querySelectorAll('#preview .pair:not(.native)')){
     const row=studyBlocks[+el.dataset.line]
     if(!row?.zh&&!missingPacks(inputLanguage(row.text)).length&&el.querySelector('.translation-fallback')){
      if(readingMode!=='en')zhWatch?.observe(el)
      else if(el.classList.contains('revealed'))translateRow(+el.dataset.line,el.querySelector('.zh-line'))
     }
    }
   }
  }
  watchPacks()
 }catch{
  if(turn!==localeTurn)return
  if(pair&&packInfo[pair])packInfo[pair].state='error'
  watchPacks()
 }
}
async function chooseLanguage(code){
 if(!Object.hasOwn(languageNames,code)||code===pref.locale)return
 const turn=++localeTurn
 const saved=await prefs({locale:code})
 if(turn!==localeTurn)return
 if(!saved){pref.locale=locale;settings();return}
 activateLanguage(code)
 preparedRead=null;recentReaders.clear()
 redraw()
 if(modal.open){settings();document.querySelector('#locale')?.focus({preventScroll:true})}
 // One choice changes both the interface and the target. The original stays
 // readable while the optional local packs are being prepared.
 for(const pair of missingPacks('zh')){
  if(turn!==localeTurn)return
  await refreshPacks(pair)
 }
 watchPacks()
}
document.addEventListener('change',ev=>{if(ev.target.id==='locale')chooseLanguage(ev.target.value)})
document.addEventListener('click',ev=>{
 const btn=ev.target.closest('[data-pack]')
 if(btn){btn.disabled=true;refreshPacks(btn.dataset.pack)}
})
