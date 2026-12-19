'use strict'
// The local English model passes through strings containing Chinese. Send it
// only English prose and keep the original text available to the reader.
const hasHan=s=>/[\u3400-\u9fff]/.test(s)
const mixedRuns=/[^\u3400-\u9fff，。！？；：、（）【】「」《》｜\r\n]+/gu
// Tokens inside Chinese copy are often names of providers, models or
// packages. Only count the remaining prose when deciding to translate.
const technicalNames=/\b(?:(?:spring[ -]?(?:boot(?:[ -]?cloud)?|cloud(?:[ -]?alibaba)?|security|mvc|framework|data(?: jpa)?)|mybatis(?:[ -]?plus)?|vue(?:\.js)?|element[ -]?plus|ant[ -]?design|react[ -]?native)(?:[ -]?v?\d+(?:\.[\dx]+)*)?|[a-z_][\w.-]*(?=\s*=(?![=>]))|(?=[a-z0-9_.-]*[a-z])(?=[a-z0-9_.-]*\d)[a-z0-9]+(?:[_.-][a-z0-9]+)*|[a-z]+api|openai|chatgpt|github|gitlab|ffmpeg|next\.js|node\.js)\b/gi
// Protect frequently mistranslated multiword names. The backend also masks
// them on translation. This guard applies to imported and cached text too.
const productNames=/\b(?:Fira Code|JetBrains Mono|Source Code Pro|Organic Maps|Home Assistant|Open Food Facts|Read the Docs|Standard Notes|Khan Academy|Baby Buddy|PDF Arranger|Raspberry Pi|OpenStreetMap|MapLibre GL JS|LM Studio|Font Bakery|OpenType|TrueType|NumPy|Lua|Maven|Qt|PyPI|FreeBSD|(?:Adobe[®™]? )?(?:Lightroom(?: Classic)?|Photoshop|Illustrator|After Effects|Premiere Pro|InDesign|Acrobat)|Affinity (?:Photo|Designer|Publisher)|DaVinci Resolve|Final Cut Pro|Apple Silicon|Google (?:Drive|Cloud|Chrome|Photos)|Salt Player|Sonic Pi|MuseScore Studio|MapLibre GL JS|Visual Studio Code|Android Studio|IntelliJ IDEA|GitHub (?:Copilot|Actions|Pages|Desktop)|Docker (?:Compose|Desktop|Hub)|Stable Diffusion|Hugging Face|Claude Code|Tailwind CSS|OBS Studio|OpenGL|WebGL|PyTorch|Kubernetes|PostgreSQL|MySQL|Redis|TypeScript|JavaScript|Python|Docker|Windows|macOS|Linux|Android|iOS)\b/g
const numberTokens=/\d+(?:[.,]\d+)*/g
const measurements=/(?:>=|<=|==|!=|[<>≥≤^~$€£])\s*v?\d+(?:\.\d+)*|v?\d+(?:\.\d+)*\+|\d+(?:[.,]\d+)*\s*(?:[KMGT]i?B(?:\/s)?|[KMGT]?Hz|fps|dpi|px|ms|µs|ns|%)(?!\w)/gi
const settingsTokens=/(?:--[\w-]+(?:=[^\s,;，。]+)?|\b[A-Za-z_]\w*=(?![=>])[^\s,;，。]+|(?:\.{1,2}\/|~\/)[\w./+-]+|\.env(?:\.[\w-]+)*|@[\w.-]+\/[\w.-]+(?:@[\w.^~+-]+)?)/g
const settingValues=text=>(text.match(settingsTokens)||[]).map(t=>t.replace(/[.!?]+$/,''))
function keepsDetails(source,zh,literals=[]){
 if(!zh||typeof zh!=='string'||!zh.trim())return false
 const numbers=t=>(t.match(numberTokens)||[]).sort().join('|')
 if(numbers(source)!==numbers(zh)||(!source.includes('QQ')&&zh.includes('QQ')))return false
 const required=[...(source.match(technicalNames)||[]),...(source.match(productNames)||[]),...(source.match(measurements)||[]),...settingValues(source),...literals]
 for(const value of new Set(required)){
  if(!value||!source.includes(value))continue
  if(!zh.includes(value))return false
  // A branch called "release" can also occur inside "released". Only
  // compare whole occurrences when the original has a standalone token.
  if(/^[A-Za-z_]\w*$/.test(value)){
   const word=new RegExp('\\b'+value+'\\b','g')
   const count=source.match(word)?.length||0
   // RST reference markers can attach to the preceding link in translation.
   const compared=/\s_{1,2}(?!\w)/.test(source)?zh.replace(/_{1,2}(?!\w)/g,' '):zh
   if(count&&count!==(compared.match(word)?.length||0))return false
  }else if(source.indexOf(value)!==source.lastIndexOf(value)&&source.split(value).length!==zh.split(value).length)return false
 }
 return true
}
function proseIn(run,literals=[],embedded=false){
 let clean=run.replace(/https?:\/\/[^\s]+|`[^`]*`|:[a-z0-9_+-]+:|\b\w+(?:[./_]\w+)+\b/gi,' ').replace(technicalNames,' ')
 clean=clean.replace(productNames,' ')
 for(const code of literals)if(code)clean=clean.replaceAll(code,' ')
 const words=clean.match(/[A-Za-z]{2,}/g)||[]
 if(words.length===0)return false
 // Inside Chinese sentences, short noun groups are usually names, even
 // for unknown products written entirely in lowercase.
 if(embedded&&(words.length<=4||/[+&=]/.test(run))&&!/\b(?:is|are|for|and|or|with|without|only|not|no|do|use|run|install|see|read|build|must|please|can|supports?|requires?|download|click|learn|start|try|open|visit|more|how|the|your)\b/i.test(clean))return false
 if(words.length===1)return /^(?:only|without|no|not|installation|install|usage|overview|features|download|supports?|license|examples|documentation|contributing|note|warning|run|use|see|read|build|preview|requires?|requirements|setup|important|update|quickstart)$/i.test(words[0])
 if(/^(?:npm|pnpm|yarn|git|pip|cargo|docker)\s/i.test(clean.trim())&&words.length<=3)return false
 return words.some(w=>/[a-z]/.test(w))&&!/^(?:Maple Mono|Nerd Fonts?|Visual Studio Code|IntelliJ IDEA|Android Studio|Mac OS|GitHub Actions|GitHub Pages|Source Code Pro)$/i.test(clean.trim())
}
function embeddedName(text,match){
 return /[\u3400-\u9fff]\s*$/u.test(text.slice(0,match.index))||/^\s*[\u3400-\u9fff]/u.test(text.slice(match.index+match[0].length))
}
function hasEnglishProse(text,literals=[]){
 if(!text||!/[a-z]{2}/i.test(text))return false
 if(!hasHan(text)){
  let clean=text.replace(technicalNames,' ')
  for(const value of literals)if(value)clean=clean.replaceAll(value,' ')
  return /[a-z]{2}/i.test(clean)
 }
 for(const m of text.matchAll(mixedRuns))if(proseIn(m[0],literals,embeddedName(text,m)))return true
 return false
}
function splitLongRun(text){
 const chunks=[]
 let rest=text
 while(rest.length>960){
  const prefix=rest.slice(0,960)
  const end=Math.max(prefix.lastIndexOf('. '),prefix.lastIndexOf('! '),prefix.lastIndexOf('? '))
  const split=end>360?end+1:prefix.lastIndexOf(' ')
  const cut=split>0?split:960
  chunks.push(rest.slice(0,cut))
  rest=rest.slice(cut)
 }
 if(rest)chunks.push(rest)
 return chunks
}
async function translateProse(job){
 const {text,literals,target}=job
 const lang=inputLanguage(text)
 if(missingPacks(lang,target).length)return text
 if(target!=='zh'||!['en','zh'].includes(lang)){
  if(lang===target)return text
  const output=[]
  for(const chunk of splitLongRun(text)){
   if(job.turn!==localeTurn||![...job.targets].some(el=>!el||el.isConnected))return text
   const keep=literals.filter(t=>chunk.includes(t))
   const result=await api('translate',{text:chunk,source:lang,target,literals:keep},30000)
   if(!keepsDetails(chunk,result.text,keep))return text
   output.push(result.text)
  }
  return output.join(' ')
 }
 const mixed=hasHan(text)
 if(mixed){
  const supplied=authorSummary(text)
  if(supplied)return supplied
 }
 const runs=mixed?text.matchAll(mixedRuns):[Object.assign([text],{index:0})]
 let offset=0,out=''
 for(const run of runs){
  const raw=run[0]
  if(mixed&&!proseIn(raw,literals,embeddedName(text,run)))continue
  const body=mixed?raw.trim().replace(/^[|•·\s]+|[|•·\s]+$/g,''):raw.trim()
  if(!body)continue
  const start=run.index+raw.indexOf(body)
  const converted=[]
  for(const chunk of splitLongRun(body)){
   if(![...job.targets].some(el=>!el||el.isConnected))return text
   const source=chunk.trim()
   if(!source)continue
   const keep=literals.filter(t=>source.includes(t))
   let zh=curatedTranslation(source,keep)
   if(!zh){
    const alert=source.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i)
    const sentence=alert?source.slice(alert[0].length):source
    const tag=alert?({NOTE:'说明',TIP:'提示',IMPORTANT:'重要',WARNING:'警告',CAUTION:'注意'})[alert[1].toUpperCase()]+'。':''
    const data=sentence?await api('translate',{text:sentence,literals:keep},18000):{text:''}
    if(sentence&&!keepsDetails(sentence,data.text,keep))return text
    zh=tag+data.text.trim()
   }
   if(!zh||zh===source&&proseIn(source,keep)&&!curatedTranslation(source,keep))return text
   converted.push(zh)
  }
  const end=start+body.length
  const result=converted.join(' ')
  const short=result.replace(/[。！？.!?]+$/,'')
  // Bilingual headings frequently contain the author's exact translation.
  const duplicate=mixed&&short.length>=2&&hasHan(short)&&(
   text.slice(end).replace(/^[\s|·•:：—-]+/,'').startsWith(short)||
   text.slice(0,start).replace(/[\s|·•:：—-]+$/,'').endsWith(short))
  out+=text.slice(offset,start)+(duplicate?'':result)
  offset=end
 }
 const result=(out+text.slice(offset)).trim()
 return (mixed?result.replace(/^[\s|·•:：—]+|[\s|·•:：—]+$/g,''):result)||text
}
// Only a matching repository and source string can reuse an offline introduction.
const suppliedIntros=new Map()
function indexIntroductions(fields){
 suppliedIntros.clear()
 for(const group of Object.values(fields||{}))for(const r of group.rows||[]){
  if(r.id&&r.raw&&r.introZh)suppliedIntros.set(L(r.id),{raw:r.raw,zh:r.introZh})
 }
}
function suppliedIntro(repo,raw){
 if(locale!=='zh')return ''
 const intro=repo.id&&suppliedIntros.get(L(repo.id))
 return intro?.raw===raw&&!extraRestrictions(raw,intro.zh)?intro.zh:''
}
const descriptionText=r=>r.raw||r.desc||''
const translationRevision=()=>'checked-v9:'+locale
// A useful Chinese summary can still omit constraints from the English half.
// If so, translate that half too. Keeping both is safer than hiding a warning.
function extraRestrictions(en,zh){
 // Negative idioms express convenience, not a feature restriction. Remove
 // just the idiom so a following "not for commercial use" is still checked.
 en=en.replace(/\b(?:no[- ]frills|(?:has |have |'s |’s )?never been easier|so you don['’]t have to|no problem|no doubt)\b/gi,' ')
 if(/需自备(?:游戏)?(?:文件|资源)/.test(zh))en=en.replace(/\bno game assets included\b/gi,' ')
 const tests=[
  [/\b(?:not|never|cannot|without|no|don['’]t|doesn['’]t|can['’]t|mustn['’]t|forbidden|prohibited)\b/i,/不|无|未|禁止|请勿|没有|并非|免(?!费)|不得/],
  [/\b(?:deprecated|discontinued|unmaintained|no longer maintained)\b/i,/弃用|停止|不再|停更|停用|无人维护/],
  [/\b(?:non[- ]commercial|commercial use (?:is )?(?:not allowed|prohibited|forbidden))\b/i,/非商|禁止.{0,5}商|不可.{0,5}商|不得.{0,5}商|不能.{0,5}商|不允许.{0,5}商/],
  [/\b(?:only|exclusively)\b/i,/仅|只|限于/],
  [/\b(?:commercial|noncommercial)\b/i,/商用|商业/],
  [/\bpersonal use\b/i,/个人/],
  [/\b(?:requires?|required|must|needs?)\b/i,/需|必须|必备/],
  [/\b(?:minimum|at least|or (?:later|newer|higher))\b/i,/至少|最低|以上|更高|更新版本/],
  [/\b(?:maximum|up to|at most|no more than)\b/i,/最高|最大|至多|上限|不超过|最多/]
 ]
 if(tests.some(([original,match])=>original.test(en)&&!match.test(zh)))return true
 return [...settingValues(en),...(en.match(/\b(?:Windows|macOS|Linux|Android|iOS)\b/gi)||[])]
  .some(value=>!zh.toLowerCase().includes(value.toLowerCase())&&!(value==='macOS'&&/\bMac\b/.test(zh)))
}
function authorSummary(raw){
 if(!hasHan(raw))return ''
 if(!hasEnglishProse(raw))return raw
 // Select the author's Chinese half only for an explicit bilingual pair.
 // Several unrelated features separated by pipes must remain visible.
 const pair=raw.split(/[|｜]/.test(raw)?/\s*[|｜]\s*/:/\s+\/\s+/)
 if(pair.length!==2)return ''
 for(const [zh,en] of [pair,[pair[1],pair[0]]]){
  if((zh.match(/[\u3400-\u9fff]/g)||[]).length<8||hasEnglishProse(zh))continue
  if(hasHan(en)||(en.match(/[a-z]{2,}/gi)||[]).length<5)continue
  // A second language sometimes adds a version condition or a name.
  // Keep both halves if the Chinese text alone would lose that information.
  if(extraRestrictions(en,zh)||(en.match(productNames)||[]).some(v=>!zh.includes(v))||(en.match(numberTokens)||[]).some(n=>!(zh.match(numberTokens)||[]).includes(n))||
     (en.match(measurements)||[]).some(n=>!zh.includes(n))||
     (en.match(technicalNames)||[]).some(n=>!zh.toLowerCase().includes(n.toLowerCase())))continue
  const badge=raw.match(/^(?:(?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\ufe0f\u200d\p{Emoji_Modifier}]*)+\s*/u)?.[0]||''
  return (zh.startsWith(badge)?'':badge)+zh
 }
 return ''
}
function localizedDescription(r){
 const raw=descriptionText(r)
 if(!raw)return ''
 // A matching editor-written Chinese introduction is also valid for
 // non-English originals, even when no input pack is installed.
 if(locale==='zh'&&!hasHan(raw)){
  const local=suppliedIntro(r,raw)
  if(local)return local
 }
 if(locale!=='zh'||['es','ja'].includes(inputLanguage(raw))){
  if(!canRead(raw))return raw
  if(r.translationRevision===translationRevision()&&r.translation&&keepsDetails(raw,r.translation,readmeLiterals(raw,[],r)))return r.translation
  return cachedSummary(r)||''
 }
 if(hasHan(raw)&&!hasEnglishProse(raw,readmeLiterals(raw,[],r)))return raw
 // Preserve hand-written introductions while repairing untranslated snapshots.
 if(r.tip&&r.desc&&r.desc!==raw&&hasHan(r.desc)&&!extraRestrictions(raw,r.desc))return r.desc
 const author=authorSummary(raw)
 if(author)return author
 if(!hasHan(raw)&&r.desc&&r.desc!==raw&&hasHan(r.desc)&&!hasEnglishProse(r.desc)&&
    !r.translation&&keepsDetails(raw,r.desc)&&!extraRestrictions(raw,r.desc))return r.desc
 const reviewed=curatedTranslation(raw)||(hasHan(raw)&&suppliedIntro(r,raw))
 if(reviewed)return reviewed
 if(r.translationRevision===translationRevision()&&r.translation&&r.translation!==raw&&hasHan(r.translation)&&!extraRestrictions(raw,r.translation)&&
    keepsDetails(raw,r.translation,readmeLiterals(raw,[],r)))return r.translation
 return cachedSummary(r)||''
}
function descriptionCredit(r,translation){
 const raw=descriptionText(r)
 if(!translation||translation===raw)return ''
 if(locale==='zh'){
  if(translation===authorSummary(raw))return ui('作者中文')
  if(reviewed.get(raw)===translation)return ui('校对译文')
  if(translation===suppliedIntro(r,raw)||translation===r.desc&&translation!==r.translation)return ui('中文导读')
 }
 return ui('本机翻译')
}
function needTranslation(r){
 return !localizedDescription(r)&&canRead(descriptionText(r))
}
function translateDescription(r,node,priority){
 const raw=descriptionText(r)
 return translate(raw,node,priority,readmeLiterals(raw,[],r))
}
