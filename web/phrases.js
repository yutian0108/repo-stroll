'use strict'
// Only the visible label changes. Keep the GitHub topic slug for searches.
const topicNames={
 'coding-font':'编程字体','font':'字体','fonts':'字体','ligature':'连字','ligatures':'连字','monospace':'等宽','monospace-font':'等宽字体','opentype':'OpenType 字体格式','typography':'字体排印','variable-font':'可变字体','nerd-fonts':'Nerd Fonts 图标',
 'prototyping':'原型设计','ui':'用户界面','ux-design':'用户体验设计','ux-experience':'用户体验','whiteboard':'白板','infinite':'无限画布','developer-experience':'开发体验','audio-processing':'音频处理','photo-management':'照片管理','openstreetmap':'开放街图','visualization':'可视化','image-processing':'图像处理','diagrams':'图表','diagram':'图表','design-tools':'设计工具','time-tracking':'时间记录','music-notation':'记谱','photo-editor':'照片编辑','geospatial':'地理空间','creative-code':'创意编程','ui-design':'界面设计','graphic-design':'平面设计',
 'art':'艺术','digital-art':'数字艺术','generative-art':'生成艺术','creative-coding':'创意编程','pixel-art':'像素艺术','drawing':'绘画','draw':'绘图','graphics-editor':'图形编辑器','image-processing':'图像处理','image-manipulation':'图像编辑','photography':'摄影','photo-editor':'照片编辑器','photo-editing':'照片编辑','image':'图像','video':'视频','video-editor':'视频编辑器','audio':'音频','music':'音乐','music-notation':'乐谱记谱','sheet-music':'乐谱','music-composition':'音乐创作','animation':'动画','graphic-design':'平面设计','design-tools':'设计工具','design-systems':'设计系统','ui-design':'界面设计','icons':'图标','icon-pack':'图标包','vector-graphics':'矢量图形','illustration':'插画',
 'game':'游戏','games':'游戏','gamedev':'游戏开发','game-development':'游戏开发','open-source-game':'开源游戏','browser-game':'网页游戏','multiplayer':'多人游戏','sprites':'精灵图','game-engine':'游戏引擎',
 'learning':'学习','language-learning':'语言学习','education':'教育','book':'书籍','ebook':'电子书','ebook-reader':'电子书阅读器','productivity':'效率工具','time-tracking':'时间记录','time-tracker':'时间记录工具','note-taking':'笔记','map':'地图','maps':'地图','mapping':'制图','gis':'地理信息系统','geospatial':'地理空间','astronomy':'天文','visualization':'可视化','data-visualization':'数据可视化','data-science':'数据科学',
 'open-source':'开源','cross-platform':'跨平台','self-hosted':'可自行部署','developer-tools':'开发工具','developer-experience':'开发体验','cli':'命令行工具','command-line':'命令行','frontend':'前端','backend':'后端','dashboard':'仪表盘','awesome-list':'精选资源','documentation':'文档','tutorial':'教程','artificial-intelligence':'人工智能','machine-learning':'机器学习','deep-learning':'深度学习','computer-vision':'计算机视觉','large-language-models':'大语言模型','llm':'大语言模型','text-to-image':'文生图','image-generation':'图像生成','agent-skills':'智能体技能'
}
function topicLabel(topic){
 if(locale!=='zh')return topic
 const slug=topic.toLowerCase()
 if(Object.hasOwn(topicNames,slug))return topicNames[slug]
 const term=slug.replaceAll('-',' ')
 if(Object.hasOwn(tech,term)){
  const short=tech[term].split(/[，；。]/,1)[0]
  if(short.length<=9)return short
 }
 return topic
}
// Extra glosses take precedence over a general dictionary when reading project pages.
Object.assign(tech,{
 'monospace':'等宽的。等宽字体中的拉丁字符通常占用相同宽度。','monospace font':'等宽字体','ligature':'连字，将相邻字符组合成一个字形。','ligatures':'连字，例如把 -> 显示成一个箭头形的字形。','glyph':'字形','glyphs':'字形','fine-grained':'细粒度的，可以精细控制的','font weight':'字重，字体笔画的粗细','terminal':'终端，在这里指使用命令行的窗口。',
 'key strength':'主要优势；核心长处','lies in':'在于。后面通常接名词或动名词，说明优势或原因所在。','lie in':'在于','take advantage of':'利用；充分发挥','ownership':'所有权；自主掌控权','infrastructure':'基础设施；支撑工作所需的工具和系统','in complete control of':'完全掌控……','in control of':'掌控……','open standards':'开放标准','real-time collaboration':'实时协作','top-tier':'一流的；顶级的','feel at home':'感到自在；对某套工具觉得熟悉、用得顺手。','expressed as':'表示为；以……形式呈现','scale':'规模；缩放。作动词时也可指扩大规模。','ship':'发布、交付产品或功能','shipping':'发布、交付产品或功能','wireframes':'原型线框图，用来描述界面结构与布局。','user experience':'用户体验','set of':'一组；一套','a set of':'一套；一组','feature-packed':'功能丰富的','feature-complete':'功能完备的','focus on':'专注于，后面可以接名词或动名词。','reinvent the wheel':'重复造轮子，比喻从头重做本来就有成熟方案的事。','no strings attached':'不附带任何条件','spaced repetition':'间隔重复，逐渐拉长复习间隔的记忆方法。','designed for':'为……设计；面向……','designed to':'旨在……；设计用途是……','in order to':'为了……','as well as':'以及；也','in addition to':'除……之外还','for example':'例如','built with':'用……构建；基于……开发','compatible with':'与……兼容','works with':'能与……配合使用；支持……','allows you to':'让你可以……','on top of':'在……基础上','with a focus on':'侧重于……','with one click':'只需单击一次；一键','from scratch':'从零开始','end-to-end':'端到端的','end-to-end encrypted':'经过端到端加密的','get started':'开始使用；入门','a number of':'许多；若干','get creative':'发挥创意','contributor':'为项目提供代码、文档等的人','source':'来源；在 source code 中指源代码。','digital painting':'数字绘画','grid':'网格；栅格','stroke':'描边；笔画','path':'路径；矢量图中的线条轨迹','sprite':'精灵图；二维游戏中的图形对象','responsive':'响应式的；能随屏幕大小调整布局的','open':'开放的；打开','data visualization':'数据可视化','motion tracking':'运动跟踪','3d pipeline':'三维制作流程','rigging':'绑定，为模型设置便于控制动作的骨骼等结构。','icon library':'图标库','infinite canvas':'无限画布','local network':'局域网'
})
const chunks=[...new Set([...Object.keys(tech),...Object.keys(domainTerms)])].filter(k=>k.includes(' ')).sort((a,b)=>b.length-a.length)
function phrasesIn(t){
 const lower=normalized(t)
 return chunks.filter(s=>{
  const i=lower.indexOf(s)
  return i>=0&&!/[a-z]/.test(lower[i-1]||'')&&!/[a-z]/.test(lower[i+s.length]||'')
 }).filter((v,i,ls)=>!ls.slice(0,i).some(x=>x.includes(v)))
}
function linkedPhrase(s,term){
 const chunk=phrasesIn(s).find(x=>x.split(' ').includes(normalized(term)))
 if(!chunk)return ''
 return '<button class="chunk" '+act('phrase',chunk)+'>'+ico('BookOpenText',14)+'搭配 · '+e(chunk)+ico('ChevronRight',14)+'</button>'
}
// Only reuse a reviewed sentence when the whole original matches.
for(const [en,zh] of [
 ["Penpot’s key strength lies in giving you full ownership of your design infrastructure.","Penpot 的主要优势在于，你可以完全掌控自己的设计基础设施。"],
 ["Built on open source and designed for self-hosting, it puts teams in complete control of their design environment supporting strict compliance and governance requirements.","Penpot 以开源软件为基础，支持自行部署。团队可以完全掌控设计环境，满足严格的合规与治理要求。"],
 ["Whether used in the browser or deployed on your own servers, Penpot works with open standards like SVG, CSS, HTML, and JSON.","不论是在浏览器里使用，还是部署到自己的服务器上，Penpot 都支持 SVG、CSS、HTML 和 JSON 等开放标准。"],
 ["Real-time collaboration strengthens this foundation, helping teams scale and bring design closer to the product through top-tier capabilities.","实时协作进一步巩固了这一基础。完善的协作功能让团队在扩大规模时，也能让设计更贴近最终产品。"],
 ["Additionally, developers feel at home using Penpot, because design is expressed as code, enabling a direct translation and shipping products faster.","此外，开发者用起 Penpot 也很顺手。设计以代码呈现，可以直接转化为实现，加快产品交付。"],
 ["Sketch diagrams, wireframes or whatever you like at excalidraw.com, or embed the editor in your own app with the @excalidraw/excalidraw React component.","你可以在 excalidraw.com 随手画图表、线框图或任何想画的东西，也可以用 @excalidraw/excalidraw 这个 React 组件把编辑器嵌入自己的应用。"],
 ["Krita is used by comic book artists, illustrators, concept artists, matte and texture painters and in the digital VFX industry.","漫画家、插画师、概念设计师、数字绘景师、纹理画师以及数字特效从业者都在用 Krita。"],
 ["Godot Engine is a feature-packed, cross-platform game engine to create 2D and 3D games from a unified interface.","Godot 是一款功能丰富的跨平台游戏引擎，在同一个界面中就能制作二维和三维游戏。"],
 ["It provides a comprehensive set of common tools, so that users can focus on making games without having to reinvent the wheel.","它提供了齐全的常用工具，让用户能专注于制作游戏，省去重复造轮子的工夫。"],
 ["Games can be exported with one click to a number of platforms, including the major desktop platforms (Linux, macOS, Windows), mobile platforms (Android, iOS), as well as Web-based platforms and consoles.","游戏可以一键导出到多个平台，包括 Linux、macOS、Windows 等桌面系统，Android、iOS 等移动系统，以及网页和游戏主机。"],
 ["Godot is completely free and open source under the very permissive MIT license.","Godot 完全免费，采用宽松的 MIT 许可证开源。"],
 ["No strings attached, no royalties, nothing.","没有附加条件，也不收取版税。"],
 ["The users' games are theirs, down to the last line of engine code.","游戏完全属于创作者，连引擎代码也包含在内。"],
 ["This repo contains the source code for the computer version of Anki.","这个仓库存放着 Anki 电脑版的源代码。"],
 ["Anki is a spaced repetition program.","Anki 是一款利用间隔重复帮助记忆的软件。"],
 ["Blender is the free and open source 3D creation suite.","Blender 是一套免费、开源的三维创作软件。"],
 ["It supports the entirety of the 3D pipeline—modeling, rigging, animation, simulation, rendering, compositing, motion tracking and video editing.","它覆盖三维制作的完整流程，包括建模、绑定、动画、模拟、渲染、合成、运动跟踪和视频剪辑。"],
 ["LocalSend is a free, open-source app that allows you to securely share files and messages with nearby devices over your local network without needing an internet connection.","LocalSend 是一款免费开源的应用，无需连接互联网，就能通过局域网与附近的设备安全分享文件和消息。"],
 ["Fastfetch is a neofetch -like tool for fetching system information and displaying it in a visually appealing way.","Fastfetch 和 Neofetch 类似，可以读取系统信息并以美观的方式展示。"],
 ["It is written mainly in C, with a focus on performance and customizability.","它主要用 C 语言编写，侧重性能和可定制性。"],
 ["Lucide is an open-source icon library that provides 1600+ vector (svg) files for displaying icons and symbols in digital and non-digital projects.","Lucide 是一个开源图标库，提供超过 1600 个矢量文件，可用于数字产品和印刷等场景。"],
 ["Each icon is designed on a 24x24 grid with a 2px stroke.","每个图标都在 24 × 24 的网格上设计，描边宽度为 2 像素。"],
 ["tldraw provides a feature-complete infinite canvas engine designed to be the foundation for any canvas app.","tldraw 提供了一个功能完备的无限画布引擎，可以作为各类画布应用的基础。"],
 ["Create custom shapes, tools, bindings and UI components for a custom experience.","你可以定制形状、工具、绑定关系和界面组件，打造独特的使用体验。"],
 ["Aseprite is a program to create animated sprites.","Aseprite 是一款用来制作精灵动画的软件。"],
 ["Apache ECharts is a free, powerful charting and visualization library offering easy ways to add intuitive, interactive, and highly customizable charts to your commercial products.","Apache ECharts 是一个免费、功能强大的图表与可视化库。用它可以轻松为商业产品添加直观、可交互且高度可定制的图表。"],
 ["It is written in pure JavaScript and based on zrender, which is a whole new lightweight canvas library.","它完全用 JavaScript 编写，底层采用了全新的轻量级 Canvas 绘图库 zrender。"],
 ["OBS Studio is software designed for capturing, compositing, encoding, recording, and streaming video content, efficiently.","OBS Studio 可以高效地采集、合成、编码、录制视频，并进行直播推流。"],
 ["It's distributed under the GNU General Public License v2 (or any later version) - see the accompanying COPYING file for more details.","本软件按 GNU 通用公共许可证第 2 版或更高版本分发，详情见随附的 COPYING 文件。"],
 ["MapLibre GL JS is an open-source library for publishing maps on your websites or webview based apps.","MapLibre GL JS 是一个开源地图库，可以在网站或基于 WebView 的应用中展示地图。"],
 ["Fast displaying of maps is possible thanks to GPU-accelerated vector tile rendering.","借助 GPU 加速渲染矢量瓦片，地图可以快速显示。"],
 ["It originated as an open-source fork of mapbox-gl-js, before their switch to a non-OSS license in December 2020.","它最初是 mapbox-gl-js 的开源分支。后来，mapbox-gl-js 在 2020 年 12 月改用了非开源许可证。"],
 ["An open source multi-tool for exploring and publishing data","一款用于探索和发布数据的开源多功能工具"],
 ["Datasette is a tool for exploring and publishing data.","Datasette 是一款探索和发布数据的工具。"],
 ["It helps people take data of any shape or size and publish that as an interactive, explorable website and accompanying API.","不论数据的结构和规模如何，它都能帮你把数据发布成交互式网站，供人浏览和探索，同时提供相应的 API。"],
 ["We're currently working on Audacity 4, which means an entirely new UI and also refactorings aplenty.","我们正在开发 Audacity 4，除了全新的用户界面，还会对大量代码进行重构。"],
 ["As such, the master branch is currently not particularly friendly to new contributors.","因此，想首次参与贡献的人目前可能不太容易上手 master 分支的代码。"],
 ["The aim of the project is to create an easy-to-use, lightweight, cross-browser, general-purpose 3D library.","这个项目的目标是打造一个轻量、易用、兼容多种浏览器的通用 3D 库。"],
 ["The current builds only include WebGL and WebGPU renderers but SVG and CSS3D renderers are also available as addons.","当前构建版本只内置 WebGL 和 WebGPU 渲染器。SVG 和 CSS3D 渲染器可以通过扩展组件添加。"],
 ["Generate diagrams from Markdown-like text.","用类似 Markdown 的文本生成图表。"],
 ["You may choose one of the following methods:","可以任选以下一种方法。"],
 ["The Excalidraw editor (npm package) supports:","Excalidraw 编辑器的 npm 包支持以下功能。"],
 ["Mermaid v13 is a rewrite of Mermaid, and the code in this repository has a new layout.","Mermaid v13 是重写后的版本，仓库里的代码也重新组织过了。"],
 ["Files that older forks, branches and pull requests touch have moved.","旧的派生仓库、分支和合并请求所涉及的文件已经移动了位置。"],
 ["Pull requests still go to develop.","合并请求仍然提交到 develop 分支。"],
 ["Precompiled packages for stable releases are available for Windows, macOS and Linux on the latest releases page.","在最新发布页上，可以下载适用于 Windows、macOS 和 Linux 的稳定版预编译软件包。"],
 ["On most Linux distributions, FreeCAD is also directly installable from the software center application.","在大多数 Linux 发行版上，也可以从软件中心直接安装 FreeCAD。"]
])reviewed.set(en,zh)
// Keep the author's alignment detail alongside the English feature list.
const mapleIntro='Maple Mono: Open source monospace font with round corner, ligatures and Nerd-Font icons for IDE and terminal, fine-grained customization options.'
const mapleChinese='Maple Mono 是一款开源的圆角等宽字体，支持编程连字，可在开发环境和终端中显示 Nerd Font 图标。'
reviewed.set(mapleIntro,mapleChinese+'字体细节可按需调整。')
reviewed.set(mapleIntro+' 带连字和控制台图标的圆角等宽字体，中英文宽度完美2:1，细粒度的自定义选项',mapleChinese+'一个汉字正好占两个英文字母的宽度，字体细节也可按需调整。')
reviewed.set('Maple Mono','Maple Mono')
reviewed.set('[!WARNING] This branch hosts V8, which is still under development and has not been officially released.','注意。当前分支是 V8 开发版，尚未正式发布。')
reviewed.set('For the stable version, use the v7 branch.','如需稳定版，请使用 v7 分支。')
reviewed.set('🪄 Smart ligatures - Extensive smart ligatures, character variants, OpenType stylistic sets, and built-in status-label ligatures make code easier to read and more expressive.','🪄 智能连字。丰富的连字、字符变体、OpenType 样式集和内置状态标签连字，让代码更易读，也更有表现力。')
reviewed.set('📏 Three widths - Default, narrow, and slim character widths.','📏 三种字宽可选，分别是默认、窄和超窄。')
reviewed.set('🔨 Highly customizable - Configure OpenType features, tag ligatures, line height, character width, and weight mapping, or generate a custom font from source.','🔨 支持深度定制。可以配置 OpenType 特性、标签连字、行高、字宽和字重映射，也可以从源码生成自己的字体。')
reviewed.set('☁️ Rounded glyphs - Rounded throughout, with redesigned @ $ % & Q -> and refined italic connections ( f i j k l x y ).','☁️ 圆角字形。整套字体采用圆角设计，重新设计了 @ $ % & Q -> 等字形，并优化了斜体字母 f i j k l x y 的衔接。')
reviewed.set('🔣 Extended Unicode coverage - Box-drawing characters, Braille, mathematical operators (U+2200–U+22FF), chess and card symbols, terminal status and progress symbols, and Claude Code loading indicators.','🔣 支持更多 Unicode 字符，包括制表符号、盲文、数学运算符（U+2200–U+22FF）、国际象棋与扑克牌符号、终端状态与进度符号，以及 Claude Code 的加载指示符。')
reviewed.set('Maple Mono is an open-source monospace font designed to make coding more comfortable and efficient.','Maple Mono 是一款开源等宽字体，旨在让写代码更舒适、更高效。')
reviewed.set('I created it to improve my own productivity, and hope it helps more people enjoy writing code.','我最初设计它是为了提高自己的工作效率，也希望能让更多人享受写代码的乐趣。')
reviewed.set('Highlights','主要亮点')
reviewed.set('Ligatures & Variants','连字与字形变体')
reviewed.set('✨ Variable weight - Adjust the weight continuously, with carefully refined italic glyphs for flexible typography.','✨ 可变字重。笔画粗细可以连续调整，斜体字形也经过精细打磨，排版更灵活。')
reviewed.set('🎨 Nerd Font icons - Integrates Nerd Fonts natively for clear, readable interfaces across development tools and terminals.','🎨 内置 Nerd Font 图标，让开发工具和终端的界面更清晰易读。')
reviewed.set('🀄 CJK with 2:1 alignment - Simplified Chinese, Traditional Chinese, Japanese, and Korean glyphs are exactly twice the Latin width, keeping multilingual text and Markdown tables aligned.','🀄 中日韩文字与拉丁字母按 2∶1 对齐。简体中文、繁体中文、日文和韩文的字形宽度正好是拉丁字母的两倍，让多语言文本和 Markdown 表格保持对齐。')
// Match reviewed wording exactly. A number or link change must break the match.
for(const [en,zh] of [
 ['Note: Nightly builds are not covered by this table atm','注意，这张表暂未列出每日构建版。'],
 ['If you are reading this on GitHub, be aware that this is just a mirror.','如果你正在 GitHub 上阅读本文，请注意这里是镜像仓库。'],
 ['Our real code repository is provided by KDE: https://invent.kde.org/graphics/krita.git','主仓库由 KDE 托管，地址是 https://invent.kde.org/graphics/krita.git'],
 ['OBS Studio is software designed for capturing, compositing, encoding, recording, and streaming video content, efficiently.','OBS Studio 可以高效地采集、合成、编码和录制视频，也可以用来直播。'],
 ["It's distributed under the GNU General Public License v2 (or any later version) - see the accompanying COPYING file for more details.",'本软件按 GNU 通用公共许可证第 2 版或更高版本分发。详情见随附的 COPYING 文件。'],
 ['The source code in this repository is licensed under the Apache License 2.0.','本仓库的源代码采用 Apache License 2.0 许可。'],
 ['The icon sets, stencil libraries, and diagram templates are provided under the following terms:','图标集、图形库和图表模板适用以下条款。'],
 ['Build infinite canvas apps in React with the tldraw SDK.','用 tldraw SDK 在 React 中开发无限画布应用。'],
 ['Multiplayer — self-hostable real-time collaboration with @tldraw/sync','多人协作。借助 @tldraw/sync，你可以自行部署实时协作服务。'],
 ['To get a first impression, you are welcome to play with our public demo.','想先看看实际效果，可以试试我们的公开演示。'],
 ['Please be careful not to upload any private, unlawful or offensive pictures.','请勿上传涉及隐私、违法或冒犯他人的图片。'],
 ['Browse all your pictures without worrying about RAW images or video formats','可以直接浏览所有照片和视频，无需担心 RAW 图片或视频的格式问题。'],
 ['If you are interested in contributing, or want to know how development works, see our contributing document we would love to have you.','如果你想参与项目或了解开发流程，请阅读贡献指南。欢迎加入！'],
 ['Microsoft PowerToys is a collection of utilities that help you customize Windows and streamline everyday tasks.','Microsoft PowerToys 包含一组实用工具，方便你自定义 Windows，简化日常操作。'],
 ['Official binaries for the Godot editor and the export templates can be found on the Godot website.','可以在 Godot 官网下载编辑器的官方编译版本和导出模板。'],
 ['See the official docs for compilation instructions for every supported platform.','各平台的编译步骤见官方文档。'],
 ['KOReader is a document viewer primarily aimed at e-ink readers.','KOReader 是一款主要面向电子墨水屏设备的文档阅读器。'],
 ['Inkscape is being developed on GitLab, a development platform that is itself part of the open source community and that can be self-hosted, if the need arises.','Inkscape 在 GitLab 上开发。GitLab 也是开源社区的一员，你可以按需自行部署这个开发平台。'],
 ['Powerful curve-based Key frame animations','通过曲线精细控制关键帧动画。']
])reviewed.set(en,zh)
for(const [en,zh] of [
 ['A true canvas for blocks in any form.','这块画布可以容纳各种形式的内容块。'],
 ['Docs and whiteboard are now fully merged.','文档与白板现在已完全合并。'],
 ['Lila is licensed under the GNU Affero General Public License 3 or any later version at your choice.','Lila 采用 GNU Affero 通用公共许可证第 3 版，你也可以选择任何更高版本。'],
 ['See copying for details.','详情请参阅许可文件。'],
 ['Run gradlew android:assembleDebug (or ./gradlew if on linux/mac).','运行 gradlew android:assembleDebug。在 Linux 或 macOS 上请将 gradlew 换成 ./gradlew。'],
 ['In addition to English-language articles, over 35 volunteers lead translation and localization efforts for Chinese, French, Japanese, Korean, Portuguese, Russian, and Spanish.','除了英文文章，还有超过 35 位志愿者牵头进行中文、法文、日文、韩文、葡萄牙文、俄文和西班牙文的翻译与本地化工作。'],
 ['Click here to read our official statement about brand logos in Lucide.','点击这里，阅读 Lucide 关于品牌标志的官方声明。'],
 ['inside /esm: ESM version of the editor (compatible with e.g. webpack)','/esm 目录提供编辑器的 ESM 版本，兼容 webpack 等构建工具。'],
 ['The bare minimum for using highlight.js on a web page is linking to the library along with one of the themes and calling highlightAll:','在网页中使用 highlight.js，只需引入库文件和一个主题，然后调用 highlightAll。'],
 ['For live use, download the latest stable version.','正式使用时，请下载最新的稳定版。'],
 ['HandBrake takes videos you already have and makes new ones that work on your mobile phone, tablet, TV media player, game console, computer, or web browser—nearly anything that supports modern video formats.','HandBrake 可以将已有视频转成适合手机、平板、电视播放器、游戏机、电脑或浏览器播放的格式，几乎涵盖所有支持现代视频格式的设备。'],
 ['To use Nu in GitHub Action, check setup-nu for more detail.','想在 GitHub Action 中使用 Nu，请参阅 setup-nu 的说明。'],
 ['Upgrading from 3.x: pretrained image/text inference is intended to remain compatible, but training scripts and downstream integrations need review.','从 3.x 升级时，预训练模型的图文推理预计仍然兼容。请检查训练脚本和下游集成是否需要调整。'],
 ['Cloning the repo with all its history results in a ~2 GB download.','克隆仓库及其全部历史记录需要下载约 2 GB 数据。'],
 ["If you don't need the whole history you can use the depth parameter to significantly reduce download size.",'如果不需要完整历史，可以用 depth 参数大幅减少下载量。'],
 ['Instructions for building the source code can be found on our documentation site.','请到文档网站查看源码编译步骤。'],
 ['Please see the website to learn more.','更多信息请见官网。'],
 ['Loads of drumkits to choose from','提供多种鼓组音色供你选择。'],
 ['Music notation and composition software','制谱与作曲软件'],
 ['A Mixer with unlimited mixer channels and arbitrary number of effects','混音器的通道数量不受限制，可以按需添加效果器。'],
 ['Support for color profiles and different color modes: RGBA, Indexed (palettes up to 256 colors), Grayscale.','支持色彩配置文件和多种色彩模式，包括 RGBA、索引色（调色板最多 256 色）和灰度。'],
 ['Other useful keys include the Esc key, which is used to go to the menu or to go up a level in the menu.','按 Esc 可打开菜单或返回上一级菜单。'],
 ['The menu can be navigated using the arrow keys or the mouse.','可以用方向键或鼠标选择菜单项。'],
 ['The following Qt components are necessary: Core, Concurrent, Network, PrintSupport, SVG, Widgets, Core5Compat.','需要以下 Qt 组件，包括 Core、Concurrent、Network、PrintSupport、SVG、Widgets 和 Core5Compat。'],
 ["High-performance inference of OpenAI's Whisper automatic speech recognition (ASR) model:",'对 OpenAI 的 Whisper 自动语音识别（ASR）模型进行高性能推理。'],
 ['See the migration guide.','请参阅迁移指南。'],
 ['Read and follow our Code of Conduct.','请阅读并遵守我们的行为准则。']
])reviewed.set(en,zh)
// Matched against the complete sentence, including its project name and version.
for(const [en,zh] of [
 ["A real-time space simulation that lets you experience our universe in three dimensions.","这款实时太空模拟软件让你在三维空间里探索宇宙。"],
 ["Clementine is a modern music player and library organizer for Windows, Linux and macOS.","Clementine 是一款现代音乐播放器，也能管理音乐库，支持 Windows、Linux 和 macOS。"],
 ["A modular, self-hostable workspace for AI coworkers.","一款为 AI 协作助手设计的模块化工作空间，支持自行部署。"],
 ["This is a multi-plugin marketplace repository.","这个仓库是一个收录多款插件的插件市场。"],
 ["The root .cursor-plugin/marketplace.json lists all plugins, and each plugin has its own manifest:","根目录下的 .cursor-plugin/marketplace.json 列出了所有插件（plugins），每个插件还有各自的清单文件。"],
 ["Installing and running Files","安装并运行 Files"],
 ["Free, open source and community-driven","免费、开源，由社区推动发展"],
 ["GPlates is a desktop application for the interactive visualisation of plate tectonics.","GPlates 是一款桌面应用，可用交互式图形展示板块运动。"],
 ["Grocy is a web-based self-hosted groceries & household management solution for your home","Grocy 是一款可自行部署的家庭管理工具，通过浏览器管理食品杂货和日常家务。"],
 ["A Kakoune / Neovim inspired editor, written in Rust.","一款用 Rust 编写的编辑器，设计灵感来自 Kakoune 和 Neovim。"],
 ["Check out home-assistant.io for a demo, installation instructions, tutorials and documentation.","访问 home-assistant.io 即可查看演示、安装说明、教程和文档。"],
 ["The Free Software Media System","自由软件媒体系统"],
 ["Setting up a development environment for calibre.","为 calibre 配置开发环境。"],
 ["Getting started takes three steps: pick a chat app, choose an AI, and send a test message.","上手只需三步，选择聊天应用，选择 AI，然后发一条测试消息。"],
 ["Leave asynchronous pipelines and fast streaming off when investigating visual problems or crashes.","排查画面异常或程序崩溃时，请保持异步管线和快速流式传输处于关闭状态。"],
 ["It is recommended to download the app either from an app store or from a package manager because the app does not have an auto-update.","应用没有自动更新功能，建议从应用商店下载，或使用软件包管理器安装。"],
 ["Luanti is a free open-source voxel game engine with easy modding and game creation.","Luanti 是一款免费开源的体素游戏引擎，方便你制作模组和开发游戏。"],
 ["Want an example?","想看示例吗？"],
 ["Have a look at the official MapLibre GL JS Documentation.","请查看 MapLibre GL JS 的官方文档。"],
 ["Architecture: how a diagram goes from text to output","架构解析：如何从文本生成图表"],
 ["Mixxx is Free DJ software that gives you everything you need to perform live DJ mixes.","Mixxx 是一款自由软件，提供 DJ 现场混音所需的各项功能。"],
 ["4.x is the current release line, developed on main.","当前发布系列为 4.x，开发工作在 main 分支进行。"],
 ["4.2.1 is the first 4.x release on PyPI; earlier 4.x version numbers were development versions only.","4.2.1 是首个在 PyPI 发布的 4.x 版本，此前的 4.x 版本号仅用于开发。"],
 ["See license file in the same directory.","请参阅同一目录下的许可证文件。"],
 ["Support for many video, audio, and image formats (based on FFmpeg)","支持多种视频、音频和图像格式，底层使用 FFmpeg"],
 ["An open-source interactive data visualization software designed to visualize the entire known universe","一款开源的交互式数据可视化软件，用于展示整个已知宇宙"],
 ["Bug reports, suggestions, and feedback are welcome; see CONTRIBUTING.md for details.","欢迎报告缺陷、提出建议和反馈意见，详情请参阅 CONTRIBUTING.md。"],
 ["See a codebase as boxes you open in place, and see what changed.","把代码库看作一组可以就地展开的盒子，查看哪些内容发生了变化。"],
 ["Upon execution, you will find a paper folder inside the project's node_modules folder.","执行后，项目的 node_modules 文件夹中会出现一个名为 paper 的文件夹。"],
 ["Welcome to Path of Building 2, an offline build planner for Path of Exile 2!","欢迎使用 Path of Building 2！这是一款面向 Path of Exile 2 的离线角色构筑规划工具。"],
 ["Pico CSS is no longer maintained","Pico CSS 已停止维护"],
 ["The open-source control plane for coding agents.","面向编程智能体的开源控制平台。"],
 ["A growing collection of useful helpers and fully functional, ready-made abstractions for @react-three/fiber.","这里收集了许多适用于 @react-three/fiber 的实用辅助工具和开箱即用的功能组件，内容还在不断增加。"],
 ["Ask in the issue thread or on Discord in #devs-chat.","可以在相关 Issue 的讨论串中提问，也可以到 Discord 的 #devs-chat 频道交流。"],
 ["Instead of strumming strings or whacking things with sticks - you write code - live.","演奏时，你无需拨弦或用鼓棒敲击，只需现场编写代码。"],
 ["Bot Schedules & Triggers: run a bot every weekday at 9, or when a pull request opens, a check fails, or a webhook fires.","机器人定时任务与触发器：可以让机器人在每个工作日 9 点运行，也可以在有人发起合并请求、检查失败或触发 Webhook 时运行。"],
 ["A set of 6952 free, MIT-licensed, high-quality SVG icons for your web projects.","这套图标包含 6952 个高质量 SVG 图标，免费提供，采用 MIT 许可证，可用于你的网页项目。"],
 ["Export / Import a wide range of audio formats (extensible with FFmpeg)","支持导出和导入多种音频格式，还能通过 FFmpeg 扩展支持的格式"],
 ["Run unmodified iOS natively on Android, inside an ordinary app.","在 Android 的普通应用中原生运行未经修改的 iOS。"],
 ["A privacy-focused, local-first, open-source, and ready-to-use alternative for Notion & Miro.","一款可替代 Notion 和 Miro 的开源工具，注重隐私，优先在本地处理数据，开箱即用。"],
 ["One hyper-fused platform for wildly creative minds.","在同一个平台里实现天马行空的创意。"],
 ["Rust version: GPUI makes no guarantees about a minimum supported Rust version (MSRV) and tracks the latest stable release ( rustup update stable ).","Rust 版本要求：GPUI 跟随 Rust 的最新稳定版，不承诺兼容特定的最低 Rust 版本（MSRV）。可运行 rustup update stable 更新。"],
 ["Zim - A Desktop Wiki Editor","Zim 是一款桌面 Wiki 编辑器"],
 ["Zotero is a free, easy-to-use tool to help you collect, organize, cite, and share your research sources.","Zotero 是一款免费易用的工具，帮助你收集、整理、引用和分享研究资料。"]
])reviewed.set(en,zh)
// Short passages checked against public project documentation.
for(const [en,zh] of [
 ["Advanced Calibration Tools Comprehensive suite: temperature towers, flow rate, retraction & more for optimal performance.","高级校准工具包括温度塔、挤出流量和回抽等测试，可用来优化打印效果。"],
 ["Sandwich Mode and Polyholes Support Use varied infill patterns and accurate hole shapes for improved clarity.","支持三明治模式和多边形孔补偿，可选用不同的填充图案并精确控制孔形，让细节更清晰。"],
 ["Pixelorama - pixelate your dreams!","Pixelorama，让梦想变成像素画！"],
 ["It can be used to create game sprites, animations, pixel-art...","你可以用它制作游戏精灵、动画和像素画等。"],
 ["A two-dimensional drawing api meant for modern browsers.","面向现代浏览器的二维绘图 API。"],
 ["It is renderer agnostic enabling the same api to render in multiple contexts: webgl, canvas2d, and svg.","它不绑定特定的渲染器，同一套 API 可以在 webgl、canvas2d 和 svg 等不同环境中绘图。"],
 ["Clean up \"oops\" commits before submitting;","提交前，请整理好那些临时修正错误的“oops”提交记录。"],
 ["Weighing just about 40 kB of gzipped JS plus 2.4 kB of gzipped CSS code, it has all the mapping features most developers ever need.","经过 gzip 压缩，JS 代码只有约 40 kB，CSS 代码约 2.4 kB，却已具备大多数开发者需要的地图功能。"],
 ["Skyfield is a pure-Python astronomy package that is compatible with both Python 2 and 3 and makes it easy to generate high precision research-grade positions for planets and Earth satellites.","Skyfield 是一个兼容 Python 2 和 3 的纯 Python 天文计算包，可方便地计算行星和地球卫星的位置，精度可用于科研。"],
 ["Some fine-tuning is done for punctuation and frequent letter pairs.","还对标点和常见字母组合做了细微调整。"],
 ["Iosevka [ˌjɔˈseβ.kʰa] is an open-source, sans-serif + slab-serif, monospace + quasi‑proportional typeface family, designed for writing code, using in terminals, and preparing technical documents.","Iosevka [ˌjɔˈseβ.kʰa] 是一个开源字体家族，提供无衬线和粗衬线、等宽和近似比例字宽等版本，适合编程、终端显示和技术文档排版。"],
 ["Discover more font features & design on its web page.","在官网上可以进一步了解字体特性和设计细节。"],
 ["It talks MQTT (v3.1.1 or v5) to your own broker or a cloud one over TLS ( AWS IoT Core and Azure IoT Hub ), or runs entirely standalone with no server at all — your choice.","你可以选择使用 MQTT（v3.1.1 或 v5）连接自己的消息代理服务器，或通过 TLS 连接云端服务（AWS IoT Core 和 Azure IoT Hub），也可以完全独立运行，无需服务器。"],
 ["Looking for the Open Food Facts API docs?","想找 Open Food Facts 的 API 文档吗？"],
 ["This is the repository for the official Home Assistant frontend.","这是 Home Assistant 的官方前端仓库 frontend。"],
 ["A buddy for babies!","宝宝的好帮手！"],
 ["Helps caregivers track sleep, feedings, diaper changes, tummy time and more to learn about and predict baby's needs without ( as much ) guess work.","帮助照护者记录睡眠、喂养、换尿布和趴卧练习等情况，更好地了解和预判宝宝的需求，减少猜测。"],
 ["This repo contains values for color, spacing, and typography primitives for use with Primer, GitHub's design system.","这个仓库为 GitHub 的设计系统 Primer 提供颜色、间距和排版等基础设计变量（primitives）的取值。"],
 ["This is the official DTCG repository for the design tokens specification ( W3C community group page ).","这是设计变量规范的 DTCG 官方仓库，另附 W3C 社区小组（community group）页面。"],
 ["Fast, cross-platform Node.js access to ExifTool.","在 Node.js 中快速调用 ExifTool，支持多种操作系统。"],
 ["The new mono-repo version of scratch-gui is published to the NPM registry as @scratch/scratch-gui.","scratch-gui 的新版采用单一代码仓库管理，以 @scratch/scratch-gui 的名称发布到 NPM 软件包注册表。"],
 ["This repository maintains the WAI-ARIA Authoring Practices Guide (APG).","这个仓库用于维护《WAI-ARIA 开发实践指南》（APG）。"],
 ["It's actively supported by Deque Systems, a major accessibility vendor.","该项目得到无障碍技术服务商 Deque Systems 的积极支持。"],
 ["If you're interested in becoming a maintainer please let us know here.","如果你有兴趣成为维护者，请在这里告诉我们。"],
 ["You can also customize the token refresh buffer (default is 1200 seconds (20 minutes) before expiration):","你也可以自定义令牌刷新提前量，默认在过期前 1200 秒（20 分钟）刷新。"],
 ["This repository implements a new simple format for storing tensors safely (as opposed to pickle) and that is still fast (zero-copy).","这个仓库实现了一种简洁的新格式，用于安全地存储张量。与 pickle 不同，这种格式采用零拷贝方式，速度也很快。"],
 ["Open source RTS game built on top of the Recoil RTS Engine","一款基于 Recoil RTS 引擎开发的开源即时战略游戏"],
 ["Element (formerly known as Vector and Riot) is a Matrix web & desktop client built using the Matrix JS SDK.","Element（曾用名 Vector 和 Riot）是一款基于 Matrix JS SDK 开发的 Matrix 网页和桌面客户端。"],
 ["Deploy Mattermost on-premises, or try it for free in the cloud.","可以在自己的服务器上部署 Mattermost，也可以免费试用云端版本。"],
 ["Remotion is a suite of libraries building a fundament for creating videos programmatically using React.","Remotion 提供一组程序库，让你能使用 React 编写代码来生成视频。"],
 ["Be aware of that Remotion has a special license and requires obtaining a company license in some cases.","请留意，Remotion 使用特殊许可证，某些情况下需要另行取得企业许可证。"],
 ["Read the LICENSE page for more information.","详情请阅读 LICENSE 页面。"],
 ["FFmpeg is a collection of libraries and tools to process multimedia content such as audio, video, subtitles and related metadata.","FFmpeg 包含一组用于处理音频、视频、字幕及相关元数据等多媒体内容的程序库和工具。"],
 ["wger (ˈvɛɡɐ) is a free workout and fitness manager.","wger（ˈvɛɡɐ）是一款免费的训练与健身管理工具。"],
 ["PDF Arranger is a fork of Konstantinos Poulios’s PDF-Shuffler (see Savannah or Sourceforge ).","PDF Arranger 从 Konstantinos Poulios 开发的 PDF-Shuffler 派生而来，详情见 Savannah 或 Sourceforge。"],
 ["It’s a humble attempt to make the project a bit more active.","我们希望借此让项目重新活跃起来。"],
 ["Use your custom AI model to power AI Translation, AI Dictionary, AI Summarization, and AI Encyclopedia","使用你自定义的 AI 模型为 AI 翻译、AI 词典、AI 摘要和 AI 百科提供支持。"],
 ["The music inside the <div> is alphaTex, alphaTab's plain-text notation format.","<div> 中的乐谱使用 alphaTex 编写，这是 alphaTab 的纯文本记谱格式。"],
 ["Edit it live in the Playground, or continue with the web tutorial to add playback and a player UI.","你可以在 Playground 中实时编辑，也可以继续阅读网页教程，添加播放功能和播放器界面。"],
 ["SuperCollider is a platform for audio synthesis and algorithmic composition, used by musicians, artists, and researchers working with sound.","SuperCollider 是一个音频合成与算法作曲平台，供从事声音创作和研究的音乐人、艺术家和研究人员使用。"],
 ["It's built around extensibility and supports plugins for widgets, decoders, tag readers, DSPs, and integrations, and includes FooScript for advanced display formatting, queries, autoplaylists, and widget behaviour.","它注重扩展性，支持界面组件、解码器、标签读取、数字信号处理（DSP）和外部集成等插件，还提供 FooScript，用于高级显示格式设置、查询、自动播放列表和组件行为控制。"]
])reviewed.set(en,zh)
function curatedTranslation(t,literals=[]){
 if(locale!=='zh'||literals.includes(t))return
 if(reviewed.has(t)){
  const result=reviewed.get(t)
  if(literals.every(token=>!t.includes(token)||result.includes(token)))return result
 }
 const heading=/^What is ([\w.+#-]+(?: [\w.+#-]+){0,4})\?$/i.exec(t)
 if(heading&&/^[A-Z]/.test(heading[1]))return '什么是 '+heading[1]+'？'
}
function readmeLiterals(text,inline,repo){
 const terms=(inline||[]).slice()
 const slug=repo.id?.split('/')[1]||''
 // Repositories often omit the spaces in a brand (e.g. FiraCode or
 // OrganicMaps). Only accept a full token sequence matching the slug.
 const compact=slug.toLowerCase().replace(/[-_.]/g,'')
 if(compact.length>=5&&/[A-Z]/.test(text)){
  for(const m of text.matchAll(/\b[A-Z][A-Za-z0-9]+(?:[ -][A-Z][A-Za-z0-9]+){1,4}\b/g)){
   const words=m[0].split(/[ -]/)
   for(let start=0;start<words.length-1;start++){
    let joined=words[start].toLowerCase()
    for(let end=start+1;end<words.length&&joined.length<compact.length;end++){
     joined+=words[end].toLowerCase()
     if(joined===compact){
      const offset=words.slice(0,start).reduce((n,w)=>n+w.length+1,0)
      terms.push(m[0].slice(offset,offset+joined.length+end-start))
     }
    }
   }
  }
 }
 for(const v of new Set([repo.title,slug,slug.replaceAll('-',' ')])){
  if(!v||v.length<2||v.length>200||!/[a-zA-Z]/.test(v))continue
  const haystack=text.toLowerCase(),name=v.toLowerCase()
  for(let i=haystack.indexOf(name);i>=0;i=haystack.indexOf(name,i+name.length)){
   if(i&&/\w/.test(text[i-1])||/\w/.test(text[i+v.length]||''))continue
   const original=text.slice(i,i+v.length)
   const rest=text.slice(i+v.length)
   if(/[A-Z\d]/.test(original)||v.includes('-')||text===original||
      /^\s*=(?![=>])/.test(rest)||/^(?:\s+(?:is|was|provides|offers|lets|supports|helps|can|includes)\b|[一-鿿])/i.test(rest)||
      (original.length>=4&&!/^(?:this|that|from|with|your|will|when|more|have|read|help|some|into|uses?|using|build|install|open|start|data|code|project|about|file|example|test|learn|make|run|work|search|view|create|download|support|source|tools?|editors?|design|images?|photos?|files?|fonts?|plugins?|music|video|games?|drawing|server|client|library|windows|language|application|browser|markdown|mobile|desktop|docs|readme)$/i.test(original)))terms.push(original)
  }
 }
 return [...new Set(terms)].filter(s=>s&&s.length<=200).slice(0,48)
}
