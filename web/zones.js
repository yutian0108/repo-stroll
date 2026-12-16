'use strict'
// Built-in areas reuse the normal feed. Narrower interests share the same
// navigation and fetching logic, with a temporary pool of their own.
const areas=new Map()
function area(name,description,aliases,links,topics='',pattern=null,parent='',allowAI=false){
 const [symbol,color]=fields[parent||name]
 const tags=topics?topics.split(' '):[...fields[name].slice(2),...moreTopics[name].split(' ')]
 const terms=[name,...aliases.split(' '),...tags].map(foldInterest)
 areas.set(name,{name,title:name,description,symbol,color,terms:[...new Set(terms)],links:links.split('|'),topics:topics?tags:null,pattern,allowAI})
}
function foldInterest(s){
 return s.normalize('NFKC').toLowerCase().trim().replace(/[._\s-]+/g,' ').replace(/([a-z0-9])([\u3400-\u9fff])/g,'$1 $2').replace(/([\u3400-\u9fff])([a-z0-9])/g,'$1 $2')
}
area('视觉设计','界面设计 · 字体排印 · 图标与配色',
 '设计 設計 视觉 平面 美工 设计师 设计系统 设计素材 海报 网页设计 平面设计 字体 矢量 插画 图标 配色 界面 交互设计 design designer typography ui ux figma sheji',
 '艺术创作|绘画工具|创意编程|摄影影像')
area('音乐声音','编曲 · 录音 · 合成器与播放器',
 '音乐 音樂 声音 乐器 乐谱 音频 音效 音乐制作 编曲 作曲 录音 播客 混音 歌曲 钢琴 music sound musician synth piano podcast yinyue',
 '摄影影像|创意编程|游戏互动')
area('摄影影像','相册管理 · 照片后期 · 视频剪辑',
 '摄影 攝影 照片 拍照 摄像 相册 摄影师 相机 暗房 图片 图像 照相 后期 视频 剪辑 影像 滤镜 摄影摄像 摄影后期 影视 录屏 电影 photo photos photograph photographer camera video film sheying',
 '照片后期|艺术创作|视觉设计|音乐声音')
area('游戏互动','独立游戏 · 桌游 · 游戏引擎',
 '游戏 遊戲 游戏开发 游戏制作 独立游戏 手游 桌游 互动 棋牌 休闲 模拟器 game games gaming unity godot youxi',
 '像素艺术|创意编程|音乐声音')
area('科学自然','天文 · 地理 · 数学与数据可视化',
 '科学 科研 研究 自然 科普 地理 物理 化学 数学 地图 地球 气候 天气 可视化 数据可视化 生物 science research math physics geography gis visualization',
 '天文星空|机器人|阅读学习|创意编程')
area('阅读学习','外语学习 · 电子书 · 知识与课程',
 '学习 學習 阅读 读书 书籍 教育 教学 语言 英语 英文 外语 翻译 背单词 电子书 词典 论文 课程 教程 单词 学英语 learn learning education english read reading ebook books book study xuexi',
 '科学自然|生活效率|开发工具')
area('创意编程','交互图形 · 动画 · 3D 创作',
 '创意 编程艺术 交互艺术 动画 动效 三维 建模 图形学 图形 渲染 可视化 3d creative coding generative animation blender threejs shader',
 '生成艺术|艺术创作|视觉设计|游戏互动')
area('生活效率','笔记 · 时间管理 · 个人工具',
 '生活 效率 生产力 日常 办公 实用 自托管 管理 笔记 文档 日历 待办 记账 食谱 菜谱 美食 烹饪 写作 自动化 知识管理 productivity notes todo personal workflow writing',
 '阅读学习|开发工具|摄影影像')
area('开发工具','代码编辑 · 终端 · 调试与构建',
 '开发 开发者 工具 编程 程序员 代码 程序 软件 前端 后端 数据库 编辑器 命令行 终端 运维 测试 dev developer development programming code tools editor terminal git',
 '创意编程|生活效率|AI 专区')
area('AI 专区','大语言模型 · 机器学习 · 智能体',
 'ai a-i ai专区 人工智能 智能 智能体 智慧 大模型 大语言模型 机器学习 深度学习 模型 神经网络 生成式 生成式人工智能 计算机视觉 自然语言处理 ai工具 gpt chatgpt openai claude agent agents aigc ml llms llm mcp deepseek ollama transformers',
 'AI 绘画|机器人|开发工具|科学自然')
area('艺术创作','数字绘画 · 插画 · 像素与生成艺术',
 '艺术 藝術 美术 艺术家 创作 艺术设计 数字艺术 视觉艺术 艺术创作 art arts artist artwork digital-art yishu',
 '绘画工具|像素艺术|生成艺术|视觉设计',
 'digital-art generative-art drawing pixel-art creative-coding painting art illustration vector-graphics',
 /绘画|画板|插画|像素画|艺术|绘图|矢量图|\b(?:art|artists?|paint(?:ing)?|illustration|drawing|sketching|creative coding|vector graphics|krita|aseprite|inkscape|graphite|openframeworks|processing4|p5\.js|paper\.js|blender)\b/i,'视觉设计')
area('绘画工具','数位画板 · 笔刷 · 矢量绘图',
 '绘画 绘制 画图 画笔 画板 画画 画 手绘 素描 涂鸦 油画 数字绘画 绘图 插画 painting drawing paint sketch illustration',
 '艺术创作|像素艺术|生成艺术|视觉设计',
 'drawing painting digital-painting illustration vector-graphics sketching',
 /画板|绘图|绘画|插画|矢量图|\b(?:paint(?:ing)?|illustration|drawing|sketching|krita|aseprite|inkscape|graphite|excalidraw|tldraw|paper\.js)\b/i,'视觉设计')
area('像素艺术','像素画 · 精灵图 · 复古游戏素材',
 '像素 像素风 像素画 pixel pixelart pixel-art sprites',
 '艺术创作|绘画工具|游戏互动',
 'pixel-art pixel-editor pixelart sprite-editor spritesheet',
 /像素画|像素艺术|\b(?:aseprite|pixel[ -]?art|sprite editor)\b/i,'视觉设计')
area('生成艺术','用代码创作图案、动画与互动作品',
 '生成艺术 算法艺术 代码艺术 生成式艺术 generative-art generativeart p5js',
 '艺术创作|创意编程|绘画工具',
 'generative-art creative-coding generative-design fractals p5js',
 /生成艺术|创意编程|\b(?:generative art|creative coding|p5\.js|processing4|openframeworks|paper\.js|fractals?)\b/i,'创意编程')
area('照片后期','RAW 处理 · 照片编辑 · 色彩调整',
 '照片处理 照片编辑 修图 后期处理 图片编辑 照片后期 修片 调色 photo-editing photo-editor raw darkroom',
 '摄影影像|视觉设计|绘画工具',
 'photo-editing photo-editor raw-image-processing image-editor photography',
 /照片|修图|暗房|\b(?:photo editing|photo editor|rawtherapee|darktable|photography|raw images?)\b/i,'摄影影像')
area('AI 绘画','文生图 · 图像生成 · 创作工作流',
 'ai绘画 ai画画 ai作画 ai绘图 ai生图 人工智能绘画 图像生成 文生图 生图 扩散模型 diffusion ai-art stable-diffusion comfyui text-to-image',
 'AI 专区|艺术创作|绘画工具',
 'text-to-image stable-diffusion comfyui image-generation ai-art',
 /文生图|图像生成|AI 绘画|\b(?:text.to.image|stable.diffusion|comfyui|image.generation|ai.art)\b/i,'AI 专区',true)
area('天文星空','观星 · 星图 · 宇宙与行星模拟',
 '天文 天文学 天体 星空 观星 天文摄影 宇宙 星球 太空 星图 星座 航天 astronomy astrophysics space planetarium stars',
 '科学自然|摄影影像|阅读学习',
 'astronomy astrophysics planetarium space sky-map astrophotography',
 /天文|星空|星图|宇宙|\b(?:astronomy|stellar|planetarium|stellarium|celestia|kstars|openspace|astrophysics)\b/i,'科学自然')
area('机器人','机器人控制 · 仿真 · 自动化',
 '机器人 机器狗 机械臂 机器人学 robot robots robotics ros',
 '科学自然|AI 专区|开发工具',
 'robotics robot ros2 ros robot-simulation',
 /机器人|机械臂|\b(?:robots?|robotics|ros2)\b/i,'科学自然',true)

// Permit a single typo in longer English words, but never guess a two-letter
// acronym from the middle of a project name such as "mail" or "paint".
function nearTerm(a,b){
 if(a.length<5||b.length<5||Math.abs(a.length-b.length)>1||!/^[a-z]+$/.test(a)||!/^[a-z]+$/.test(b))return false
 if(a.length>b.length)return nearTerm(b,a)
 let i=0
 while(i<a.length&&a[i]===b[i])i++
 if(a.length!==b.length)return a.slice(i)===b.slice(i+1)
 return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
function interestQuery(q){
 return q.length<=42&&/^[\p{L}\p{N}][\p{L}\p{N}\s._+#-]*$/u.test(q)&&!q.includes('..')
}
function findAreas(q){
 if(!interestQuery(q))return []
 const t=foldInterest(q).replace(/^(?:我)?(?:想要|想学|想找|想|要|喜欢)?(?:看看|逛逛|看|逛|找|推荐)?(?:一些)?(?:关于)?/,'')
  .replace(/(?:相关的?|方面的?|方向的?|领域的?|类型的?|类的?|的)?(?:开源)?(?:项目|作品|仓库|分区|专区|领域|方向|类|相关)$/,'').trim()
 if(!t)return []
 const ranked=[]
 for(const spec of areas.values()){
  let score=[spec.name,ui(spec.name)].some(name=>foldInterest(name)===t)?110:0
  for(const term of spec.terms){
   if(t===term){score=Math.max(score,100);break}
   if(term.length<2)continue
   const han=/[\u3400-\u9fff]/.test(term)
   if(han?t.includes(term):(' '+t+' ').includes(' '+term+' '))score=Math.max(score,65+Math.min(term.length,10))
   else if(t.length>=(han?1:3)&&term.startsWith(t))score=Math.max(score,44)
   else if(t.length>=2&&han&&term.includes(t))score=Math.max(score,38)
   else if(score<80&&nearTerm(t,term))score=80
  }
  if(score)ranked.push({spec,score})
 }
 ranked.sort((a,b)=>b.score-a.score)
 const best=ranked[0]
 if(best?.score>=80){
  // A confident match gets closely related suggestions, not accidental
  // prefixes such as "art" in "artificial intelligence".
  const related=ranked.filter(({score})=>score>=65)
  const links=best.spec.links.filter(k=>!related.some(x=>x.spec.name===k))
  const count=best.spec.name==='艺术创作'?3:2
  return related.concat(links.map(k=>({spec:areas.get(k),score:0}))).slice(0,count)
 }
 return ranked.slice(0,2)
}
let zone=null
const activeZone=()=>inMix()&&zone
const zonePool=g=>zone?.name===g?zone.pool:null
function customArea(q){
 return {name:'关键词分区',title:q,description:'按关键词浏览 GitHub 项目',symbol:'Compass',color:'#bca2ff',links:[],keyword:q,
  topics:[],allowAI:aiTest.test(q),pattern:null}
}
function topicFocus(name,q){
 if(name==='艺术创作'||name==='绘画工具'||name==='像素艺术'){
  return row=>/绘画|插画|画板|像素画|数字艺术|艺术创作|\b(?:painting|drawing app|artwork|artists?|illustrations?|digital.art|pixel.art.editor|krita|aseprite|inkscape|graphite|pixelorama|libresprite|piskel|pixieditor|blender|p5\.js|processing4|openframeworks|paper\.js)\b/i.test([row.id,row.raw,row.desc].join(' '))
 }
 if(name!=='摄影影像')return null
 const video=/视频|剪辑|影[视片]|电影|录屏|video|film/i.test(q)
 const pattern=video?/视频|剪辑|电影|录屏|影视|video|movie|film|media server/i:/摄影|照片|相册|相机|暗房|修图|photo|camera|darktable|rawtherapee|image.edit/i
 return row=>pattern.test([row.id,row.raw,row.desc,...row.topics||[]].join(' '))
}
function areaExamples(spec,q){
 const focus=topicFocus(spec.name,q)
 if(spec.topics&&!focus)return localZoneRows(spec,3)
 const candidates=spec.topics?localZoneRows(spec):allFor(spec.name)
 const relevant=focus?candidates.filter(focus):match(candidates,q,3)
 return unique([...relevant,...candidates]).slice(0,3)
}
function localZoneRows(spec,limit=Infinity){
 const term=spec.keyword&&foldInterest(spec.keyword)
 const rows=[]
 for(const r of fullList()){
  const content=[r.id,r.title,r.desc,r.raw,...r.topics||[]].join(' ')
   .replace(/\bstate[ -]of[ -]the[ -]art\b|:art:|\b(?:diagram|graph|chart|circuit) drawing\b/gi,' ')
  if((spec.name==='艺术创作'||spec.name==='绘画工具')&&/\b(?:wireframes?|chord[- ]diagram|music-notation)\b/i.test(content))continue
  if(!spec.allowAI&&aiTest.test(content))continue
  if(spec.pattern?spec.pattern.test(content):foldInterest(content).includes(term)){
   rows.push({...r,group:spec.name,gain:null})
   if(rows.length===limit)break
  }
 }
 return rows
}
function openArea(name,keyword=''){
 const spec=areas.get(name)||(interestQuery(keyword)?customArea(keyword):null)
 if(!spec)return
 zone?.pool?.controller.abort()
 const pool=spec.topics?{rows:localZoneRows(spec),turn:0,at:0,cursors:Object.create(null),spec,empty:0,done:false,controller:new AbortController()}:null
 zone={...spec,pool,focus:topicFocus(spec.name,search.value)}
 field=spec.name;pref.feed='mix';lang='';group=''
 plannedDraw=null;resetDeck()
 move('home')
}
function leaveArea(){
 if(zone){zone.pool?.controller.abort();zone=null;field='';plannedDraw=null;resetDeck()}
 move('home')
}
function areaIcon(spec,size=18){
 return '<span class="area-icon" style="--accent:'+spec.color+'">'+ico(spec.symbol,size)+'</span>'
}
function areaButton(spec,primary=false){
 const action=spec.keyword?act('keyword',spec.keyword):act('area',spec.name)
 return '<button class="area-option'+(primary?' primary-area':'')+'" '+action+'>'+areaIcon(spec)+
  '<span class="who"><b class="title">'+(spec.keyword?'逛「'+e(spec.title)+'」分区':e(spec.title))+'</b><span>'+e(spec.description)+'</span></span>'+
  ico('ChevronRight',16)+'</button>'
}
function areaChips(names){
 return names.map(name=>{
  const spec=areas.get(name)
  return '<button class="area-link" '+act('area',name)+' style="--accent:'+spec.color+'">'+ico(spec.symbol,15)+e(name)+'</button>'
 }).join('')
}
function zoneHeader(head,bar){
 if(zone.need)return needHeader(head,bar)
 head.innerHTML='<div class="zone-head">'+areaIcon(zone,26)+'<div><h1>'+e(zone.title)+'</h1><p>'+e(zone.description)+'</p></div>'+
  '<button class="small-btn" '+act('home')+'>'+ico('ArrowLeft',16)+'全部领域</button></div>'
 bar.innerHTML='<div class="area-chips">'+(zone.links.length?areaChips(zone.links):
  '<button class="area-link" '+act('refine')+'>'+ico('Search',15)+'换个关键词</button>')+'</div>'+
  '<div class="controls">'+streamBadge()+'<button class="small-btn" '+act('reshuffle')+'>'+ico('Shuffle',16)+'换一批</button><div class="sep"></div>'+modeTabs()+'</div>'
}
function renderAreaEmpty(pool){
 if(pool.spec.need&&emptyNeed(pool))return
 if(pref.unread&&pool.rows.length)cards.innerHTML=empty('EyeOff','这些项目你已经看过了','可以关闭「只看没逛过的」，再看看这个分区。','show-all','显示全部')
 else if(pool.done)cards.innerHTML=empty('SearchX','暂时没有匹配的项目','试试更短的关键词，或者换一个英文名称。','refine','换个关键词')
 else if(stream.error)cards.innerHTML=empty('Info',stream.error==='limit'?'GitHub 暂时限流':'暂时连不上 GitHub','恢复后会自动补充这个分区。','home','先逛其他领域')
 else cards.innerHTML='<div class="loading"><span class="spin">'+ico('Loader',24)+'</span>正在为「'+e(zone.title)+'」找项目…</div>'
}
