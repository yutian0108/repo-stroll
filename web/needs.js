'use strict'
// Additional matches are independent of the 115-entry collection and never increase its count.
const taskExtras=[
 ['GoogleChromeLabs/squoosh','Squoosh','在浏览器里压缩图片，拖动分隔线检查导出质量。','https://squoosh.app/','web','https://squoosh.app/'],
 ['alam00000/bentopdf','BentoPDF','用浏览器合并、拆分和压缩 PDF，省去安装桌面软件的步骤。','https://www.bentopdf.com/','web','https://www.bentopdf.com/'],
 ['viliusle/miniPaint','miniPaint','像使用桌面画板一样在网页中裁剪照片、调整颜色和编辑图层。','https://viliusle.github.io/miniPaint/','web','https://viliusle.github.io/miniPaint/'],
 ['imgly/background-removal-js','Background Removal','把前景从背景中分离出来，网页有演示，集成到自己的应用需要编程。','https://img.ly/showcases/cesdk/web/background-removal','code','https://img.ly/showcases/cesdk/web/background-removal'],
 ['slidevjs/slidev','Slidev','用 Markdown 制作演示文稿，支持代码高亮和逐步演示。','https://sli.dev/','code','https://sli.dev/new'],
 ['hakimel/reveal.js','reveal.js','用 HTML 和 CSS 构建可以在浏览器中演示的幻灯片。','https://revealjs.com/','code','https://revealjs.com/']
].map(([id,title,desc,site,level,demo])=>{
 starterGuides[id.toLowerCase()]={level,demo}
 return {id,title,desc,site,raw:'',topics:[]}
})
const needFilters={online:'有在线体验',easy:'适合新手',desktop:'有下载入口',noAI:'排除 AI'}
const needSamples=['在线画流程图','新手想剪视频']
const foldNeed=s=>foldInterest(s).replace(/[，、。？！,?!“”"'（）()]/g,' ').replace(/\s+/g,' ').trim()
const needTerms=s=>s.split(' ').filter(Boolean).map(foldNeed)
const tasks=taskData.map(t=>({...t,terms:needTerms(t.terms+' '+t.name),topics:t.topics.split(' '),instead:needTerms(t.instead),ids:Object.keys(t.picks)}))
const intentHints=[
 [/(?:记录|管理|统计|记下|记).{0,9}(?:花销|开销|开支|花费|支出|收入|收支)/,'记账预算'],
 [/手机.{0,13}(?:电脑|笔记本)|电脑.{0,13}手机|设备.{0,6}互传/,'跨设备传文件',/传|发送|分享|互发|拷贝|移动文件/],
 [/(?:去掉|去除|抠掉|擦掉|删除|移除).{0,10}背景|背景.{0,7}(?:去掉|透明)|抠出.{0,6}(?:人物|主体)/,'去除背景'],
 [/(?:语音|说话|声音|视频|录音|音频|会议).{0,15}(?:字幕|文字|文本|逐字稿|转写)/,'语音转文字'],
 [/(?:截图|照片|图片|扫描件).{0,12}(?:文字|识字|文本)|提取.{0,10}文字/,'识别图片文字'],
 [/(?:视频|电影).{0,10}(?:压缩|变小|转码|减小)|压缩.{0,6}视频/,'视频转码'],
 [/(?:照片|图片|相片).{0,12}(?:缩小|压缩|变小|减小|体积)|压缩.{0,6}(?:图片|照片)/,'压缩图片'],
 [/(?:修|编辑|处理|美化|调).{0,5}(?:照片|图片|相片)|(?:照片|图片).{0,7}(?:调色|颜色|曝光)/,'照片调色'],
 [/(?:合并|压缩|拆分|编辑|转换|处理).{0,8}pdf|pdf.{0,8}(?:合并|压缩|拆分|编辑|转换)/,'处理 PDF'],
 [/(?:剪|编辑|拼接).{0,5}(?:短视频|视频|vlog|片子)/,'视频剪辑'],
 [/(?:录|录制).{0,5}(?:屏幕|电脑桌面|网课)/,'录屏直播'],
 [/(?:记|背|复习).{0,8}(?:英语单词|英文单词|单词|词汇)/,'背单词'],
 [/(?:整理|管理|备份).{0,7}(?:相片|照片|相册)/,'管理照片']
]
function containsNeed(text,term){
 return /[\u3400-\u9fff]/.test(term)?text.includes(term):(' '+text+' ').includes(' '+term+' ')
}
function interpretNeed(raw,nearby=[]){
 if(!raw||raw.length>160||/[\/:<>{}=]/.test(raw))return null
 const query=foldNeed(raw),compact=query.replace(/\s/g,'')
 const text=query.replace(/(?:不需要|不要|不用|无需|不想|不会|不懂|不)(?:手动)?(?:写代码|编程|学代码)|no code/g,' ').trim()
 const flags=new Set()
 const noAI=/(?:不要|不想要?|不含|排除|不用|非|别用|去掉)(?:带|用|包含|相关的)?(?:ai|人工智能|大模型)|withoutai|noai/.test(compact)
 if(noAI)flags.add('noAI')
 if(/(?:免安装|不(?:用|想|需|需要|要)(?:再|下载|另外|额外)?安?装|无需安装|网上画|不要下载|不用下载|打开即用|网页|浏览器|在线|web版|noinstall|inbrowser|online)/.test(compact)&&!/(?:不想|不要|不用|不能)在线|离线/.test(compact))flags.add('online')
 if(/新手|小白|零基础|初学|简单易用|无代码|不(?:会|用|想|需要|懂|要)(?:写|学)?(?:编程|代码)|无需编程|不写代码|nocode|beginner/.test(compact))flags.add('easy')
 if(/桌面版|安装包|能下载|可下载|下载到电脑|桌面软件|desktop/.test(compact))flags.add('desktop')
 const replace=/替代|代替|平替|类似|同类|像|相似|alternative|instead of|similar to/.test(text)
 let best=null,score=0,alternative=''
 const consider=(task,n,alt='')=>{if(n>score){score=n;best=task;alternative=alt}}
 for(const t of tasks){
  if(locale!=='zh'&&foldNeed(ui(t.name))===text)consider(t,100)
  if(replace)for(const a of t.instead)if(containsNeed(text,a))consider(t,100+a.length,a)
  for(const term of t.terms)if(containsNeed(text,term))consider(t,term.length+(text===term?8:0))
 }
 for(const [pattern,name,also] of intentHints)if(pattern.test(compact)&&(!also||also.test(compact)))consider(tasks.find(t=>t.name===name),35)
 if(!best)return null
 // Preserve existing one-word areas, repository names and GitHub search syntax.
 if(!flags.size&&!alternative&&nearby[0]?.score>=80&&nearby[0].spec.terms.includes(text))return null
 const note=[]
 if(/免费|零成本|不花钱|不收费|开源协议|无广告|free\b/.test(text))note.push('费用与许可')
 if(/win(?:dows)?(?:\s*1[01])?\b|mac(?:os)?\b|linux|安卓|ios\b|苹果电脑/.test(text))note.push('系统兼容性')
 if(/无需注册|免登录|不用登录|不用注册/.test(text))note.push('登录要求')
 if(/离线|本地运行|断网/.test(text))note.push('离线能力')
 return {raw,task:best,flags,alternative,note,allowAI:['语音转文字','本地运行大模型','生成图片','去除背景','识别图片文字'].includes(best.name)||(!noAI&&aiTest.test(text))}
}
const needProfiles=new WeakMap()
// A generic noun can be a useful query but a weak signal in a repository description.
const vagueEvidence=new Set(['transcription','diagram','drawing','presentation','slides','dictionary','mapping','icons','pdf','ppt','编程','录音'])
function profileOf(r){
 let p=needProfiles.get(r)
 if(!p){
  const text=[r.id,r.raw,r.desc,...r.topics||[]].join(' ')
  p={id:L(r.id),text:foldNeed(text.replaceAll('/',' ')),ai:aiTest.test(text)||r.group==='AI 专区'||['imgly/background-removal-js','danielgatis/rembg'].includes(L(r.id))}
  needProfiles.set(r,p)
 }
 return p
}
function needMatch(r,need){
 const {task,allowAI,alternative}=need,p=profileOf(r)
 if(r.archived||r.disabled||(!allowAI&&p.ai&&!task.picks[p.id]))return null
 if(alternative&&foldNeed(r.id.split('/')[1])===alternative)return null
 const pos=task.ids.indexOf(p.id)
 if(pos!==-1)return {reason:task.picks[p.id],rank:1000-pos*25}
 if(starterGuides[p.id]||/^(awesome-|awesome$)/.test(p.id.split('/')[1]))return null
 if(task.name==='画流程图'&&/guitar|chord diagram|music notation|电路图|和弦/.test(p.text))return null
 if(task.name==='查词纠错'&&/design token|style dictionary|data dictionary/.test(p.text))return null
 if(task.name==='语音转文字'&&/music|midi|guitar|乐谱|五线谱/.test(p.text))return null
 const tag=task.topics.find(t=>r.topics?.includes(t))
 const term=task.terms.find(t=>t.length>2&&!vagueEvidence.has(t)&&containsNeed(p.text,t))
 if(!tag&&!term)return null
 const rank=(tag?90:55)+(term?10:0)+Math.min(18,Math.log10(1+(Number(r.stars)||0))*4)+(r.site?4:0)
 return {reason:tag?'项目标签包含 '+tag:'项目资料提到「'+term+'」',rank}
}
function needGuide(r){return guideFor(r,quickReads.get(r.id)?.info?.guide)}
function meetsNeed(r,need){
 const g=needGuide(r),f=need.flags
 return !(f.has('online')&&!httpsEntry(g.demo)||f.has('easy')&&!['web','install'].includes(g.level)||
  f.has('desktop')&&!g.download||f.has('noAI')&&profileOf(r).ai)
}
function taskRows(need,rows,limit=Infinity){
 const ranked=[]
 for(const r of rows){
  if(hiddenProject(r))continue
  const match=needMatch(r,need)
  if(match){
   const guide=needGuide(r)
   const directEdit=['photoshop','ps','醒图'].includes(need.alternative)&&L(r.id)==='viliusle/minipaint'
   const bonus=directEdit?110:need.flags.has('easy')&&(guide.level==='web'||L(r.id)==='openshot/openshot-qt')?60:0
   ranked.push({r,rank:match.rank+bonus})
  }
 }
 ranked.sort((a,b)=>b.rank-a.rank)
 return ranked.slice(0,limit).map(({r})=>r)
}
function needExamples(need){
 return taskRows(need,fullList()).filter(r=>meetsNeed(r,need)).slice(0,3)
}

function needOption(need){
 const suffix=[...need.flags].map(k=>needFilters[k]).join(' · ')||'按用途推荐'
 return '<button class="area-option primary-area" '+act('need',need.raw)+'>'+areaIcon({color:'#b498ff',symbol:'WandSparkles'})+
 '<span class="who"><b class="title">'+e(need.task.name)+'</b><span>'+suffix+'</span></span>'+ico('ChevronRight',16)+'</button>'
}
function sampleNeeds(){
 return '<div class="need-samples">'+needSamples.map(text=>'<button '+act('need',text)+'>'+ico('ArrowUpRight',14)+e(text)+'</button>').join('')+'</div>'
}
function openNeed(value){
 const need=interpretNeed(value)
 if(!need)return
 zone?.pool?.controller.abort()
 const {task}=need
 const spec={name:task.name,title:value,description:task.name,topics:task.topics,need,allowAI:need.allowAI,symbol:'WandSparkles',color:'#bca2ff',links:[]}
 const pool={rows:taskRows(need,fullList()),turn:0,at:0,cursors:Object.create(null),spec,empty:0,done:false,controller:new AbortController()}
 zone={...spec,pool,focus:r=>!!task.picks[L(r.id)]}
 field=task.name;pref.feed='mix';lang='';group='';plannedDraw=null;resetDeck()
 move('home')
}
function needHeader(head,bar){
 const need=zone.need,task=need.task
 const note=need.note.length?'<small>'+ico('Info',13)+e(need.note.join('、'))+'请核对项目说明</small>':''
 head.innerHTML='<div class="zone-head need-head">'+icon('home','ArrowLeft','回到发现')+
  '<div class="need-title"><h1>'+e(task.name)+'</h1><button class="need-edit" '+act('refine')+' title="修改需求"><span>'+e(need.raw)+'</span>'+ico('PenLine',13)+'</button>'+note+'</div>'+
  '<div class="need-actions"><button class="small-btn" '+act('need-options')+' aria-expanded="'+!!need.expanded+'">'+ico('SlidersHorizontal',15)+'筛选'+(need.flags.size?' · '+need.flags.size:'')+'</button>'+
  '<button class="small-btn" '+act('compare-view')+' title="直接比较前 3 个项目" '+(shown.length<2?'hidden':'')+'>'+ico('Layers',15)+'对比</button></div></div>'
 bar.hidden=!need.expanded
 bar.innerHTML=need.expanded?'<div class="need-options" role="group" aria-label="需求条件">'+Object.keys(needFilters).map(k=>
  '<button '+act('need-filter',k)+' aria-pressed="'+need.flags.has(k)+'">'+(need.flags.has(k)?ico('Check',14):'')+needFilters[k]+'</button>').join('')+
  (need.flags.size?'<button class="clear-needs" '+act('need-filter')+'>清除条件</button>':'')+'</div>':''
}
function changeNeed(key){
 if(!zone?.need)return
 const flags=zone.need.flags
 if(!key)flags.clear()
 else if(flags.has(key))flags.delete(key)
 else flags.add(key)
 plannedDraw=null;resetDeck();loadFeed()
 if(key)$('#toolbar [data-v="'+key+'"]')?.focus({preventScroll:true})
}
function emptyNeed(pool){
 const need=pool.spec.need
 if(need.flags.size&&pool.rows.length&&!pool.rows.some(r=>meetsNeed(r,need))){
  cards.innerHTML=empty('SlidersHorizontal','还没有同时满足条件的项目','只显示有依据的匹配。可以去掉一项条件，或查看这个用途的全部候选。','need-filter','清除条件')
  return true
 }
 return false
}
function needProject(r){
 const g=needGuide(r),name=label(r),owner=r.id.split('/')[0]
 const reason=locale==='zh'&&zone.need.task.picks[L(r.id)]
 const first=shown[0]?.id===r.id
 const picked=starterGuides[L(r.id)]
 const site=httpsEntry(picked?.demo||picked?.download)
 const action=site?external(site,(picked.demo?'在线体验':'官网获取')+ico('ArrowUpRight',15),'need-go','title="'+e(site)+'"'):
  '<button class="need-go" '+act('open',r.id)+'>了解用法'+ico('ArrowRight',15)+'</button>'
 return '<article class="card'+(first?' try-first':'')+'" '+act('open',r.id)+' title="'+e(r.id)+'">'+
  '<div class="by">'+avatar(r)+'<div class="who"><button class="title" '+act('open',r.id)+'>'+e(name)+'</button>'+
  '<div class="author-line"><span>'+e(owner)+'</span>'+entryBadge(r)+'</div></div>'+mark(r)+'</div>'+
  '<p class="desc" '+(reason?'':'data-summary="'+e(r.id)+'"')+'>'+e(reason||summary(r))+'</p>'+
  '<div class="need-bottom">'+(first&&reason?'<span class="try-hint">'+ico('Sparkles',15)+'先试这个</span>':
    r.stars!=null?'<span class="stat stars">'+ico('Star',15)+short(r.stars)+'</span>':'<span></span>')+action+'</div></article>'
}
