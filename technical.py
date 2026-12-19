"""处理 README 中的技术术语，保护代码、命令和项目名称。

protect 用占位符替换需保留的片段。recover 核对占位符并还原原文。
占位符缺失、重复或多出时返回 None，调用方会改为分段翻译。
"""
import re

from domain_terms import BRANDS, NOTATION, TERMINOLOGY, contextual_spans

HEADINGS={
 'evaluation':'评估','architecture':'架构','benchmarks':'基准测试','benchmark':'基准测试',
 'models':'模型','icons':'图标','guide':'指南','packages':'软件包','showcase':'作品展示',
 'live demos':'在线演示','hardware support':'硬件支持','cloud deploy':'云端部署','agents':'智能体',
 'cli configuration':'命令行配置','safety':'安全','opening an issue':'提交问题反馈',
 'getting started':'快速入门','get started':'开始使用','getting started guide':'入门指南',
 'quick start':'快速上手','quickstart':'快速上手','installation':'安装','install':'安装','usage':'使用方法',
 'basic usage':'基本用法','advanced usage':'进阶用法','examples':'示例','example':'示例',
 'features':'功能特点','key features':'主要功能','highlights':'亮点','screenshots':'截图','demo':'演示',
 'documentation':'文档','docs':'文档','guides':'使用指南','tutorials':'教程','prerequisites':'前置条件',
 'requirements':'环境要求','dependencies':'依赖项','system requirements':'系统要求',
 'supported platforms':'支持的平台','configuration':'配置','setup':'环境配置','download':'下载','downloads':'下载',
 'releases':'发布版本','latest release':'最新版本','changelog':'更新日志','release notes':'版本说明',
 'development':'开发','local development':'本地开发','build from source':'从源码构建',
 'building from source':'从源码构建','building':'构建','running tests':'运行测试','testing':'测试',
 'troubleshooting':'常见问题排查','frequently asked questions':'常见问题','faq':'常见问题',
 'contributing':'参与贡献','how to contribute':'如何参与贡献','contribution guidelines':'贡献指南',
 'contributors':'贡献者','maintainers':'维护者','pull requests':'合并请求（PR）','issues':'问题追踪',
 'reporting bugs':'反馈缺陷','bug reports':'缺陷反馈','feature requests':'功能建议',
 'license':'许可证','licence':'许可证','acknowledgements':'致谢','acknowledgments':'致谢','credits':'致谢',
 'table of contents':'目录','contents':'目录','overview':'概览','introduction':'简介','about':'关于项目',
 'roadmap':'开发计划','community':'社区','support':'获取帮助','sponsors':'赞助者','sponsorship':'赞助',
 'alternatives':'其他选择','resources':'相关资源','see also':'另请参阅','related projects':'相关项目',
 'this project is no longer maintained':'此项目已停止维护','this project is still under active development':'此项目仍在积极开发中',
 'contributions are welcome':'欢迎参与贡献','pull requests are welcome':'欢迎提交合并请求',
 'see the documentation for more details':'更多详情请参阅文档','work in progress':'仍在开发中'
}
# Only unambiguous combinations get a forced translation. In particular, 'issue',
# 'library', 'fork' and 'branch' on their own can have a non-programming meaning.
TERMS={
 'free and open source':'免费开源的','free and open-source':'免费开源的',
 'open an issue':'提交问题反馈','file an issue':'提交问题反馈','create an issue':'提交问题反馈',
 'build from source':'从源代码构建','end-to-end encrypted':'采用端到端加密',
 'works out of the box':'开箱即用','work out of the box':'开箱即用',
 'open source software':'开源软件','open-source software':'开源软件','open-source library':'开源程序库',
 'open source library':'开源程序库','software library':'程序库','javascript library':'JavaScript 库',
 'python library':'Python 库','component library':'组件库','icon library':'图标库','canvas library':'画布库',
 'standard library':'标准库','shared library':'共享库','source code':'源代码','source files':'源文件',
 'pull request':'合并请求','pull requests':'合并请求','merge request':'合并请求','merge requests':'合并请求',
 'issue tracker':'问题跟踪系统','bug report':'缺陷报告','bug reports':'缺陷报告',
 'feature request':'功能建议','feature requests':'功能建议','repository':'仓库','repositories':'仓库',
 'this repo':'这个仓库','the repo':'该仓库','default branch':'默认分支','main branch':'主分支',
 'open-source fork':'开源分支','development branch':'开发分支','release notes':'版本说明',
 'breaking changes':'不兼容的变更','breaking change':'不兼容的变更','backward compatible':'向后兼容',
 'dependencies':'依赖项','runtime dependencies':'运行时依赖项','development dependencies':'开发依赖项',
 'package manager':'包管理器','package managers':'包管理器','build tools':'构建工具','build system':'构建系统',
 'build process':'构建过程','continuous integration':'持续集成','binary files':'二进制文件',
 'command line interface':'命令行界面','command-line interface':'命令行界面','command-line tool':'命令行工具',
 'command line':'命令行','environment variable':'环境变量','environment variables':'环境变量',
 'virtual environment':'虚拟环境','configuration file':'配置文件','configuration files':'配置文件',
 'local development server':'本地开发服务器','development server':'开发服务器',
 'unit tests':'单元测试','test suite':'测试套件','integration tests':'集成测试','documentation':'文档',
 'getting started guide':'入门指南','user interface':'用户界面','user experience':'用户体验',
 'self-hosted':'可自行部署的','drop-in replacement':'可直接替换的实现','out of the box':'开箱即用',
 'cross-platform':'跨平台','syntax highlighting':'语法高亮','code completion':'代码补全',
 'data visualization':'数据可视化','vector graphics':'矢量图形','raster graphics':'位图',
 'vector tiles':'矢量瓦片','vector tile rendering':'矢量瓦片渲染','color palette':'调色板',
 'infinite canvas':'无限画布','game engine':'游戏引擎','motion tracking':'运动跟踪',
 'compositing':'合成','video editing':'视频剪辑','audio editor':'音频编辑器','audio editing':'音频编辑',
 'real-time collaboration':'实时协作','end-to-end encryption':'端到端加密','keyboard shortcuts':'键盘快捷键',
 'computer vision':'计算机视觉','music score':'乐谱','music notation':'乐谱','music font':'乐谱字体',
 'pixel art':'像素画','image processing':'图像处理','color picker':'取色器','gradient editor':'渐变编辑器',
 'key frames':'关键帧','key frame':'关键帧','keyframe':'关键帧','keyframes':'关键帧',
 'screen recording':'录屏','aspect ratio':'宽高比','frame rate':'帧率','wireframes':'线框图',
 'memory safety':'内存安全','low memory usage':'内存占用低','nightly builds':'每日构建版',
 'root directory':'根目录','project root':'项目根目录','command palette':'命令面板',
 'prebuilt binaries':'预编译程序','official binaries':'官方预编译程序','latest release':'最新发行版',
 'installation instructions':'安装说明','contribution guidelines':'贡献指南',
 'sign up':'注册','signing up':'注册','sign in':'登录','signing in':'登录','log in':'登录',
 'offline-first':'离线优先','privacy-friendly':'注重隐私','privacy-focused':'注重隐私',
 'drag and drop':'拖放','drag-and-drop':'拖放','mouse wheel':'鼠标滚轮',
 'machine learning':'机器学习','deep learning':'深度学习','large language models':'大语言模型',
 'desktop app':'桌面应用','desktop application':'桌面应用','web app':'网页应用',
 'autonomous goals':'自主目标','dynamic workflows':'动态工作流','headless deployment':'无界面部署',
 'ai agent':'AI 智能体','ai agents':'AI 智能体','cross-device':'跨设备','geofencing':'地理围栏',
 'e-ink readers':'电子墨水屏阅读器','e-ink':'电子墨水屏','development platform':'开发平台',
 'compilation instructions':'编译说明','idiomatic patterns':'惯用写法','commit history':'提交历史',
 'self-hostable':'可自行部署的','text-based adventure game':'文字冒险游戏',
 'stencil libraries':'图形模板库','diagram templates':'图表模板','reimplementation':'重新实现',
 'web browser':'浏览器','digital asset management':'数字资产管理','document viewer':'文档阅读器',
 'debug messages':'调试信息','debug mode':'调试模式','verbose output':'详细输出',
 'quick start guide':'快速入门指南','account settings':'账号设置','local network':'局域网',
 'web interface':'网页界面','graphical user interface':'图形界面','command-line options':'命令行选项',
 'data privacy':'数据隐私','font family':'字体家族','font families':'字体家族',
 'syntax tree':'语法树','colour picker':'取色器','automated testing':'自动化测试',
 'rendering engine':'渲染引擎','package registry':'软件包仓库','continuous deployment':'持续部署',
 'private repository':'私有仓库','public repository':'公开仓库','source repository':'源码仓库',
 'private repositories':'私有仓库','public repositories':'公开仓库','read-only':'只读',
 'image editor':'图像编辑器','video editor':'视频编辑器','vector drawing':'矢量绘图',
 'time tracking':'时间记录','photo editor':'照片编辑器','file sharing':'文件共享',
 'free accounts':'免费账号','free account':'免费账号','free plan':'免费套餐','free trial':'免费试用',
 'memory usage':'内存占用','tracking time':'记录时间','command line tool':'命令行工具',
 'spaced repetition':'间隔重复','flashcards':'记忆卡片','flashcard':'记忆卡片',
 'drumkits':'鼓组音色','drum kits':'鼓组音色','sheet music':'乐谱','mixer channels':'混音通道',
 'music notation and composition':'制谱与作曲','whiteboard':'白板','docs':'文档',
 'official docs':'官方文档','developer docs':'开发文档','the wiki':'项目 Wiki',
 'arrow keys':'方向键','esc key':'Esc 键','color profiles':'色彩配置文件',
 'palettes':'调色板','colors':'颜色','creative coding':'创意编程','vector maps':'矢量地图',
 'local-first':'本地优先的','self-hosting':'自行部署','self-host':'自行部署',
 'migration guide':'迁移指南','latest stable version':'最新稳定版','code of conduct':'行为准则',
 'pull requests welcome':'欢迎提交合并请求','production environment':'生产环境',
 'commercial use':'商业用途','personal use':'个人使用','automatic speech recognition':'自动语音识别',
 'high-performance inference':'高性能推理','pretrained':'预训练的','cross platform':'跨平台',
 'source distribution':'源码发行包','documentation site':'文档网站','brand logos':'品牌标志',
 'contributor\'s license agreement':'贡献者许可协议','contributor license agreement':'贡献者许可协议',
 'building the source code':'编译源代码','build the source code':'编译源代码',
 'deprecated':'已弃用','deprecation notice':'弃用通知','production use':'生产环境使用',
 'production build':'生产构建','production builds':'生产构建','production server':'生产服务器',
 'in production':'在生产环境中','for production':'用于生产环境',
 'official client':'官方客户端','unofficial client':'非官方客户端','official website':'官方网站',
 'dark mode':'深色模式','light mode':'浅色模式','keyboard shortcut':'键盘快捷键',
 'terminal emulator':'终端模拟器','local music player':'本地音乐播放器',
 'image viewer':'图片查看器','animated sprites':'动画精灵',
 'plugin marketplace':'插件市场','multi-plugin':'多插件','plug-in':'插件','plugins':'插件',
 'quant trading':'量化交易','quantitative trading':'量化交易',
 'trading agents':'交易智能体','trading agent':'交易智能体','backtester':'回测工具',
 'coding agents':'编程智能体','coding agent':'编程智能体','agent harness':'智能体运行框架',
 'state-of-the-art':'前沿','state of the art':'前沿','training-free':'无需训练的',
 'natively supports':'原生支持','natively support':'原生支持','first-class support':'一流的支持',
 'container image':'容器镜像','container images':'容器镜像',
 'nightly build':'每日构建版','release build':'发布构建','release line':'发布系列',
 'automated builds':'自动构建','build instructions':'构建说明','build step':'构建步骤',
 'build and ship':'开发和发布','feature flags':'功能开关','issue thread':'问题讨论串',
 'bug tracker':'缺陷跟踪系统','opening an issue':'提交问题反馈','star the repo':'给仓库加星',
 'star this repo':'给这个仓库加星','star the repository':'给仓库加星','programming language':'编程语言',
 'no dependencies':'无依赖项','non-commercial use':'非商业用途','noncommercial use':'非商业用途',
 'commercial purposes':'商业目的','real-time':'实时',
 'ready-to-use':'开箱即用的','ready to use':'可直接使用',
 'one-click deployment':'一键部署','webhook':'Webhook','webhooks':'Webhook',
 'bot':'机器人','bots':'机器人','file manager':'文件管理器','crashes':'崩溃',
 'vanilla javascript':'原生 JavaScript','by default':'默认情况下','under the hood':'内部原理'
}
# Commands, identifiers, paths and version strings must remain usable after translation.
_COMMAND=re.compile(
 r'(?<![\w/])(?:git push|git fetch|git status|git add|git tag|git commit|brew install|brew upgrade|winget install|pkg install|npm (?:install|ci|start|test|run|i)|pnpm (?:install|dev|build|add|run)|yarn (?:install|start|build|dev|add|run)|(?:python3? -m )?pip3? install|git (?:clone|pull|checkout|switch)|cargo (?:build|run|install)|docker compose up)'
 r'(?![\w-])(?: +(?!(?:and|or|to|for|with|from|on|in|into|after|before|at|then|as|using|command|first|if|is|will|you|inside|within|followed|once|when|until|without|while)\b)[-@.\w~/][\w/@=+.:~\[\]-]*)*'
)
# Keep compact, mixed letter/number names intact, including versions and
# product families such as tool2api, Qwen2.5 and GPT-4o. Never infer a name.
_IDENTIFIER=r'(?=[a-zA-Z0-9_.-]*[a-zA-Z])(?=[a-zA-Z0-9_.-]*[0-9])[a-zA-Z0-9]+(?:[_.-][a-zA-Z0-9]+)*'
_EMOJI=re.compile(
 r'(?:[\U0001F000-\U0001FAFF\u2600-\u27bf\u2b00-\u2bff\u2190-\u21ff][\ufe0e\ufe0f]?[\U0001f3fb-\U0001f3ff]?\u200d?)+'
)
# Match complete addresses, code, paths and measurements before looking for
# their individual words. In particular, the "ms" in 100 ms is not metres.
_CODE=re.compile(
 r'\x60+[^\x60\n]+\x60+|https?://[^\s<>()\x60]+|'
 r'(?<![\w.-])(?:--[\w-]+(?:=(?:"[^"\n]+"|[^\s,;\x60]+))?|'
 r'[A-Za-z_]\w*=(?:"[^"\n]+"|[^\s,;\x60=<>]+)|'
 r'[a-zA-Z_][\w.-]*(?=\s*=(?![=>]))|'
 r'@[\w.-]+/[\w.-]+(?:@[\w.^~+-]+)?|[\w.+-]+@[\w.-]+\.\w+|'
 r'(?:Ctrl|Cmd|Alt|Shift|Meta|Command|Option|⌘|⇧|⌥|⌃)(?:\s*\+\s*[\w⌘⇧⌥⌃]+)+|'
 r'(?:[A-Za-z_]\w*\.)+[A-Za-z_]\w*\(\)|'
 r'(?:[A-Za-z]:\\|\.{0,2}/|~/|[\w.-]+/)(?:[\w.+@-]+[/\\])*[\w.+@-]+[/\\]?)|'
 r'(?<![\w.])(?:\.(?:env|gitignore|npmrc|editorconfig)(?:\.[\w-]+)*|'
 r'[\w.-]+\.(?:md|yml|yaml|json|toml|txt|css|js|sh|bat|ps1|py|ini|conf|rs|exe|ts))(?!\w)',re.ASCII)
_NUMBER=r'(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)*'
_MEASURE=re.compile(
 r'(?<![\w./-])(?:(?:>=|<=|==|!=|[<>≥≤~^≈$€£+-])\s*)?'
 r'(?:v?\d+(?:\.\d+)*\.x|v\d+(?:\.\d+)+(?:[-+][\w.-]*\w)?|'+_NUMBER+
 r'(?:\s*(?:[x×:/–-])\s*'+_NUMBER+r')*|\d+)(?:\+)?'
 r'(?:\s*(?:[KMGTPE]i?B(?:/s)?|[KMGT]?(?:bps|Hz)|fps|dpi|px|MP|ms|µs|ns|GBps|MBps|s|%|×|°[CF]))?(?![\w-])',re.ASCII|re.I)
_PRODUCT=re.compile(
 r'(?<![\w-])(?:C\+\+(?:\d+)?|[CF]#|\.NET(?: Core)?(?: \d+(?:\.\d+)*)?|'
 r'(?i:spring[ -]?(?:boot(?:[ -]?cloud)?|cloud(?:[ -]?alibaba)?|security|mvc|framework|data(?: jpa)?)|mybatis(?:[ -]?plus)?|vue(?:\.js)?|element[ -]?plus|ant[ -]?design|react[ -]?native)(?:[ -]?v?\d+(?:\.[\dx]+)*)?|'
 r'GitHub (?:Pages|Actions|Desktop|Copilot)|Visual Studio Code|Tailwind CSS|OBS Studio|Android Studio|'
 r'(?:Adobe[®™]? )?(?:Lightroom(?: Classic)?|Photoshop|Illustrator|After Effects|Premiere Pro|InDesign|Acrobat)[®™]?|'
 r'Affinity (?:Photo|Designer|Publisher)|DaVinci Resolve|Final Cut Pro|Apple Silicon|Google (?:Drive|Cloud|Chrome|Photos)|'
 r'Salt Player|Sonic Pi|MuseScore Studio|MapLibre GL JS|LÖVE|Path of (?:Building|Exile)(?: \d+)?|'
 r'Grok Bot|Joplin|Krita|darktable|GIMP|Audacity|VLC|Anki|Obsidian|Miro|Slack|Discord|Telegram|WhatsApp|'
 r'Claude Code|Claude|Cursor|Codex|Gemini|DeepSeek|Ollama|Hugging Face|Stable Diffusion|'
 r'Cloudflare(?: Workers| Pages)?|Amazon Web Services|Firebase|Supabase|Netlify|Vercel|'
 r'Lua|Golang|FastAPI|Django|Flask|Laravel|Svelte(?:Kit)?|Angular|Electron|Tauri|'
 r'Docker (?:Compose|Desktop|Hub)|Homebrew|Chocolatey|PyPI|FFmpeg|WebGL|OpenGL|WebGPU|threejs|'
 r'(?:Apache License(?:,? Version)?|(?:A?GPL|LGPL) version) \d+(?:\.\d+)*|'
 r'(?:A?GPL|LGPL|BSD|MPL|Apache|CC-BY(?:-SA)?)-[\d.]+(?:-only|-or-later)?|'
 r'React Native|Visual Studio|Moonlight|Whisper|Bootstrap|Photoshop|Weblate|WebAssembly|Mastodon|'
 r'webpack|Vite|gradlew|GNU (?:Affero )?General Public License(?: v?\d+(?:\.\d+)*)?|'
 r'Apple (?:TV|Watch)|IntelliJ IDEA|Microsoft PowerToys|Nerd Fonts?|JetBrains|GoLand|KOReader|'
 r'(?:Node|Vue|Next|Three|three|Nuxt)\.js|Windows|Android|macOS|Linux|Ubuntu|Debian|iOS|'
 r'GitHub|GitLab|Docker|Kubernetes|Python|TypeScript|JavaScript|Rust|Swift|Zig|Ruby|Java|'
 r'Go(?! (?:to|back|ahead|through|into|here)\b)|React|Vue|Flutter|Redis|PostgreSQL|MySQL|'
 r'SQLite|Notion|Figma|Blender|Inkscape|Godot|Markdown|Bash|Git|npm|pnpm|pip|'
 r'Kotlin|Unity|Kindle|IDEs|Backstage|JetBrains Rider|Rider|PDFs|SDKs|APIs|'
 r'[A-Z][a-zA-Z]*-[A-Z][\w-]*)(?!\w|-(?!only\b))',re.ASCII)
_LITERAL=re.compile(
 r'https?://[^\s<>()]*[a-zA-Z0-9/]|'
 r'(?<!\w)'+_IDENTIFIER+r'(?![\w/-])|'
 r'(?<!\w)(?:--[\w-]+(?:=[\w.-]+)?|@[\w.-]+/[\w.-]+|[\w.-]+/[\w./-]+|[.\w-]+\.(?:json|md|yml|yaml|ts|js|py|toml|css|txt|exe|svg|html)|v?\d+(?:\.\d+)+(?:-[\w.]+)?\+?|[A-Z][A-Z_]{2,}|[a-zA-Z_]\w*\(\)|[a-z]+[A-Z]\w+|[A-Z][a-z]+[A-Z][a-zA-Z]+|[a-zA-Z]\w*_\w+|C\+\+|C#)(?!\w)'
 r'|(?<!\w)(?:(?i:[a-z]+api|openai|chatgpt|github|gitlab|ffmpeg|next\.js|node\.js)|[A-Z][A-Z0-9_]+)(?!\w)', re.ASCII
)
TERMS.update(TERMINOLOGY)
_TERM=re.compile(r'\b(?:'+'|'.join(map(re.escape,sorted(TERMS,key=len,reverse=True)))+r')\b',re.I)
_SLOT=re.compile(r'\{\s*(\d{1,3})\s*\}')
_MARK=re.compile(r'(\{\d+\})')

# A month name normally becomes a new digit in Chinese. Keep the whole
# month/year as one verified value and spell out the month so the reader
# can still compare all numeric tokens, including versions in the same line.
_MONTHS = dict(zip('January February March April May June July August September October November December'.split(),
                   '一 二 三 四 五 六 七 八 九 十 十一 十二'.split()))
_MONTH_YEAR = re.compile(r'\b('+'|'.join(_MONTHS)+r') ((?:19|20)\d{2})\b(?![./-]\d)')


def protect(text,literals,*,originals=None,translate_terms=True,localized_spans=()):
    spans=[]
    def add(start,end,value):
        if any(a<end and start<b for a,b,_ in spans):return
        spans.append((start,end,value))
    # Resolve enclosing spans first, e.g. a URL containing a version, an
    # inline command containing an assignment or a path ending with a slash.
    fixed=[]
    for pattern in (_CODE,_COMMAND,BRANDS,NOTATION,_PRODUCT,_MEASURE):
        for m in pattern.finditer(text):
            value=m.group() if pattern is NOTATION else m.group().rstrip('.,;:!?')
            if translate_terms and pattern is _PRODUCT and value.lower() in TERMS:continue
            if value:fixed.append((m.start(),m.start()+len(value),value))
    if translate_terms:
        for m in _MONTH_YEAR.finditer(text):
            if re.search(r'\d(?:st|nd|rd|th)?\s+$',text[:m.start()]) or any(v in m[0] for v in literals):
                continue
            fixed.append((m.start(),m.end(),m[2]+' 年'+_MONTHS[m[1]]+'月'))
    # A quoted alternative spelling is the subject of the sentence.
    for m in re.finditer(r'\b(?:misspelled|misspelt|also spelled|formerly known as) [“"]([^"”\n]{1,90})[”"]',text,re.I):
        fixed.append((m.start(1),m.end(1),m[1]))
    # Preserve package manager spelling only in a dependency context.
    if re.search(r'\b(?:dependencies|dependency management|composer\.json|npm|yarn\.lock|php)\b', text, re.I):
        for m in re.finditer(r'\b(?:composer|yarn)\b',text,re.I):
            fixed.append((m.start(),m.end(),m[0]))
    # Gradle task names contain a colon, which a sentence model treats as punctuation.
    for m in re.finditer(r'(?<![\w/])(?:\./)?gradlew(?:\.bat)? +[\w:-]+(?: +--[\w-]+)*',text,re.ASCII):
        fixed.append((m.start(),m.end(),m[0]))
    # Preserve package and project slugs, including all lowercase names.
    for m in re.finditer(r'(?<![\w-])[a-z][a-z0-9]*(?:-[a-z0-9]+){2,}(?![\w-])',text):
        if m[0] not in TERMS and m[0] not in ('out-of-the-box','state-of-the-art','end-to-end','one-of-a-kind','command-line-tool','easy-to-install','up-to-date','easy-to-use','ready-to-use','ready-to-run','out-of-date','free-to-use','one-to-one','many-to-many','step-by-step','day-to-day','all-in-one','peer-to-peer','drag-and-drop','on-the-fly','on-premise-only','choose-your-own-adventure','work-for-hire'):
            fixed.append((m.start(),m.end(),m[0]))
    for m in re.finditer(r'(?<![\w/@])@[\w-]+(?![\w/-])',text,re.ASCII):
        fixed.append((m.start(),m.end(),m[0]))
    for literal in sorted(set(literals),key=len,reverse=True):
        if not literal:continue
        left = r'(?<!\w)' if re.match(r'\w', literal[0], re.ASCII) else ''
        right = r'(?!\w)' if re.match(r'\w', literal[-1], re.ASCII) else ''
        for m in re.finditer(left+re.escape(literal)+right,text,re.ASCII):
            fixed.append((m.start(),m.end(),literal))
    for m in re.finditer(r'(?<![\w-])(?:[a-zA-Z]+\d+[a-zA-Z]*|[a-zA-Z]+)-only\b',text,re.ASCII):
        if re.fullmatch(r'(?:Linux|Windows|macOS|iOS|Android|x64|CPU|GPU)-only',m[0],re.I):
            fixed.append((m.start(),m.end()-5,m[0][:-5]))
    for item in sorted(fixed,key=lambda span:span[0]-span[1]):
        add(*item)
    if translate_terms:
        for m in re.finditer(r'\bself-hosted(?= by using a Docker image\b)',text,re.I):
            add(m.start(),m.end(),'自行部署')
        for m in re.finditer(r'(?<=\bDocker )images?\b|(?<=\bOCI )images?\b',text,re.I):
            add(m.start(),m.end(),'镜像')
        for m in re.finditer(r'\bAI agents?\b',text):
            add(m.start(),m.end(),TERMS[m[0].lower()])
        for m in re.finditer(r'(?<=\bagent with )memory\b|(?<=\bassistant with )memory\b',text,re.I):
            add(m.start(),m.end(),'记忆能力')
        for m in re.finditer(r'(?<= )flags?\b',text,re.I):
            if re.search(r'(?:--?[\w-]+|\x60--?[\w-]+\x60) $',text[:m.start()]):
                add(m.start(),m.end(),'参数')
    for pattern in (_LITERAL,_EMOJI):
        for m in pattern.finditer(text):
            # Emphasis in warnings is prose. Explicit inline code and
            # repository names have already been protected in fixed.
            if pattern is _LITERAL and m[0] in {'NOT','NO','NEVER','ONLY','DO','USE','IS','DOES','MUST','SHOULD','REQUIRED','WITHOUT','CANNOT','CAN','AND','OR','THE','THIS','FOR'}:
                continue
            value=m.group().rstrip('.,;:') if pattern is not _EMOJI else m.group()
            add(m.start(),m.start()+len(value),value)
    # Optional localized glossary entries come after literal/code spans.
    for span in localized_spans:
        add(*span)
    if translate_terms:
        # Explicit compounds outrank single contextual words. For example
        # "commit access" is a permission, not a command to make a commit.
        for m in _TERM.finditer(text):
            add(m.start(),m.end(),TERMS[m.group().lower()])
        for span in contextual_spans(text):
            add(*span)
    values={}
    pos=0
    pieces=[]
    for n,(start,end,value) in enumerate(sorted(spans),1):
        label='{'+str(n)+'}'
        if originals is not None:originals[label]=text[start:end]
        pieces.extend([text[pos:start],label])
        values[label]=value
        pos=end
    return ''.join(pieces)+text[pos:],values

def tidy(t):
    t=t.replace('▁',' ').strip()
    t=re.sub(r'\s+([。！？、，：；])',r'\1',t)
    t=re.sub(r'(?<=[一-鿿}])\s*,\s*','，',t)
    t=re.sub(r'(?<=[一-鿿}])\s*\.\s*(?=[^a-z0-9]|$)','。',t)
    t=re.sub(r'(?<=[一-鿿}])\s*:\s*','：',t)
    t=re.sub(r'(?<=[一-鿿])\s+(?=[一-鿿])','',t)
    t=re.sub(r'(?<=[a-zA-Z0-9])(?=[一-鿿])|(?<=[一-鿿])(?=[a-zA-Z0-9])',' ',t)
    return t

def recover(result,values):
    result=_SLOT.sub(lambda m:'{'+m[1]+'}',result)
    # Fail closed on dropped, duplicated or invented placeholders.
    if sorted(_MARK.findall(result))!=sorted(values):return None
    text=tidy(result)
    def sub(m):
        v=values[m[0]]
        if m.start() and re.match('[一-鿿]',text[m.start()-1]) and not re.match('[一-鿿]',v):v=' '+v
        if m.end()<len(text) and re.match('[一-鿿]',text[m.end()]) and not re.search('[一-鿿]$',v):v+=' '
        return v
    # Clean model punctuation before restoring protected strings. Paths,
    # code and quoted names must never be rewritten by a formatting pass.
    text=text.replace('安装依赖性','安装依赖项').replace('工作开箱即用','开箱即用')
    text=re.sub(r'(?<=\})\s*,\s*','，',text)
    text=re.sub(r'(?<=\})\s*(?=\{)',' ',text)
    out=_MARK.sub(sub,text).strip()
    return re.sub(r'(?<=[一-鿿])\s+(?=[一-鿿，。！？：])','',out)

def split_text(text,limit=360):
    # Prefer sentence, clause and word boundaries, in that order. Never discard the tail.
    for part in re.split(r'(?<=[.!?])\s+(?=[A-Z]|\{\d+\})|\s+\|\s+',text.strip()):
        while len(part)>limit:
            choices=[]
            for pattern in (r'[,;:]\s+',r'\s+'):
                choices=[m.end() for m in re.finditer(pattern,part[:limit]) if m.end()>limit//3]
                if choices:break
            cut=choices[-1] if choices else limit
            incomplete=re.search(r'\{\d*$',part[:cut])
            if incomplete:cut=incomplete.start() or cut
            yield part[:cut].strip()
            part=part[cut:].lstrip()
        if part:yield part
