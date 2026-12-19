"""English words whose translation depends on the surrounding README text.

Only match English prose. Callers first reserve explicit code, literals, links
and product names. Generic senses ("port 8082", "library card") must survive.
"""
import re

# Leave these names intact in every target language, even without repository
# metadata (individual README sentences, search suggestions and previews).
BRANDS = re.compile(
    r'(?<![\w-])(?:'
    r'Bethesda Softworks|Morrowind|SaaS|Docker Compose|OpenMW|'
    r'Fira Code|JetBrains Mono|Source (?:Code|Sans|Serif) Pro|Noto (?:Sans|Serif)|Font Bakery|'
    r'Organic Maps|Open Food Facts|Read the Docs|Khan Academy|Standard Notes|Home Assistant|'
    r'Baby Buddy|Open Humans|LM Studio|PDF Arranger|OpenStreetMap|Raspberry Pi|'
    r'Python Package Index|AWS IoT Core|Azure IoT Hub|OpenType|TrueType|FreeType|'
    r'MapLibre(?: GL JS)?|ExifTool|ImageMagick|SuperCollider|FreeCAD|OpenSCAD|Open CASCADE(?: Technology)?|WebP|OpenEXR|Bun|Deno|Spotify|Bluetooth|Trilium Notes|'
    r'Docker Hub|WinGet|Flatpak|FreeBSD|Homebrew|Maven|Qt(?: Quick)?|Filmulator|Tokio|LaTeX|NumPy|SciPy|'
    r'MathJax|Jupyter|Beancount|pandas|Pillow|PyTorch|Astroquery|Skyfield|'
    r'WebAssembly|TypeScript|Markdown|WebRTC|Vulkan|DirectX|GitHub CLI|'
    r'WordPress|Mattermost|HedgeDoc|axe-core|vLLM|Opik|Langfuse|'
    r'Open-Meteo|OpenBoard|OpenTracks|Pixelorama|OrcaSlicer|Anaconda|Squoosh|'
    r'WAI-ARIA(?: Authoring Practices Guide)?|OpenAPI|Haskell|Golang|'
    r'GNU/Linux|App Store|Microsoft Store|Google Play(?: Store)?|'
    r'MIT License|Apache(?: License)? (?:v|Version )?\d+\.\d+|'
    r'Node(?= (?:\d|versions?\b|LTS\b))|'
    r'(?i:react-dom|react-three-fiber|font-jetbrains-mono|jsdelivr|unpkg)'
    r')(?![\w-])', re.ASCII)
# Phonetic transcriptions, HTML tags in prose, and GitHub emoji shortcodes.
# Tags are kept as plain text; the browser still escapes the rendered text.
NOTATION = re.compile(
    r'(?:\[[^\]\n]{0,42}[ˈˌɐ-ʯ][^\]\n]{0,42}\]|\([^\)\n]{0,42}[ˈˌɐ-ʯ][^\)\n]{0,42}\))'
    r'|</?[a-zA-Z][\w-]*\s*/?>'
    r'|(?<!\w):[a-zA-Z_][a-zA-Z_0-9+-]{1,48}:(?!\w)'
    r'|(?<!\w)[\w-]+(?:\.[\w-]+)*\.(?:org|com|net|dev|io|app)(?![\w/])',re.ASCII)

# Compounds with a stable meaning. Single words with multiple senses are
# deliberately kept out of this table.
TERMINOLOGY = {
    'contributing guide':'贡献指南','contributing guidelines':'贡献指南',
    'contributing instructions':'贡献说明','contribution guide':'贡献指南',
    'contributing choose-your-own-adventure':'贡献方式选择指南','community standards':'社区规范',
    'in-house engine':'内部引擎','work-for-hire titles':'受委托开发的游戏',
    'internal libraries':'内部程序库','film emulator':'胶片模拟器',
    'library of books':'藏书','file a bug':'提交缺陷报告',
    'reference implementation':'参考实现','motion picture industry':'电影行业',
    'web-friendly':'适合网页使用的','shader':'着色器','shaders':'着色器',
    'command-line fuzzy finder':'命令行模糊查找工具','revision control system':'版本控制系统',
    'no-code':'零代码','no-code pipelines':'零代码处理流程','note taking':'笔记记录',
    'note hoisting':'聚焦到当前笔记子树','album art':'专辑封面','full text search':'全文搜索',
    'software as a service':'软件即服务','development environment':'开发环境',
    'dependency management':'依赖管理','runtime environment':'运行环境',
    'companion app':'配套应用','game engine':'游戏引擎','game saves':'游戏存档','first-class':'一流的',
    'front-end':'前端','back-end':'后端','core package':'核心软件包','companion application':'配套应用',
    'software libraries':'软件库','third party software libraries':'第三方软件库',
    'font family':'字体家族','font families':'字体家族','font features':'字体特性',
    'font weight':'字重','variable fonts':'可变字体','variable font':'可变字体',
    'letter spacing':'字间距','letter pairs':'字母组合',
    'kerning':'字偶距调整','glyphs':'字形','glyph':'字形','typeface family':'字体家族',
    'sans-serif':'无衬线','slab-serif':'粗衬线','monospace':'等宽','typography':'排版',
    'design tokens':'设计变量','design system':'设计系统','color space':'色彩空间',
    'spring physics':'弹簧物理模拟','spring-physics':'弹簧物理模拟',
    'animation library':'动画库','sprite editor':'精灵图编辑器','game sprites':'游戏精灵',
    'sprite sheet':'精灵图集','sprite sheets':'精灵图集','pixel-art':'像素画',
    'renderer agnostic':'不依赖特定的渲染器','rendering pipeline':'渲染管线',
    'multi-material printing':'多材料打印','infill patterns':'填充图案',
    '3d printing':'3D 打印','3d printer':'3D 打印机','3d printers':'3D 打印机',
    'base map':'底图','routing engine':'路线规划引擎','mapping features':'地图功能',
    'coordinate systems':'坐标系','coordinate system':'坐标系','weather station':'气象站',
    'body measures':'身体测量数据','body measurements':'身体测量数据',
    'fitness tracker':'健身记录工具','workout tracker':'训练记录工具',
    'double-entry bookkeeping':'复式记账','double-entry accounting':'复式记账',
    'financial transactions':'财务交易','financial transaction records':'财务交易记录',
    'time tracking':'工时记录','time tracking application':'工时记录应用','no-frills':'简洁实用的',
    'use cases':'应用场景','use case':'应用场景','desktop client':'桌面客户端',
    'typesetting system':'排版系统','markdown notes':'Markdown 笔记',
    'screen reader':'屏幕阅读器','screen readers':'屏幕阅读器','alt text':'替代文本',
    'audio synthesis':'音频合成','algorithmic composition':'算法作曲',
    'music notation':'乐谱排版','notation format':'记谱格式','sheet music':'乐谱',
    'playback speed':'播放速度','audio playback':'音频播放','game assets':'游戏资源',
    'real-time strategy game':'即时战略游戏','open-source port':'开源移植版',
    'dataframe library':'数据框库','scientific computing':'科学计算','zero-copy':'零拷贝',
    'machine learning library':'机器学习库','image processing library':'图像处理库',
    'code formatter':'代码格式化工具','static build':'静态构建','entry point':'入口点',
    'command-line utility':'命令行工具','command line utility':'命令行工具',
    'commit access':'提交权限','upstream repository':'上游仓库','source distribution packages':'源码发行包',
    'pre-built binaries':'预编译程序','precompiled binaries':'预编译程序','release binaries':'发行版二进制文件',
    'mono-repo':'单体仓库','monorepo':'单体仓库','third-party libraries':'第三方程序库',
    'hardware acceleration':'硬件加速','on-premises':'在本地部署','on-premise':'在本地部署',
    'token refresh buffer':'令牌刷新缓冲时间','access token':'访问令牌',
    'two-factor authentication':'双重身份验证','object detection':'目标检测',
    'facial recognition':'人脸识别','high performance':'高性能','pre-trained models':'预训练模型',
    'deploy locally':'在本机部署','install globally':'全局安装','install it globally':'全局安装',
    'install locally':'在本机安装','version control':'版本控制',
    'easy-to-use':'易用的','feature-rich':'功能丰富的','blazing-fast':'速度极快的',
}

def compile_terms(words):
    return re.compile(r'(?<![\w-])(?:'+'|'.join(map(re.escape,sorted(words,key=len,reverse=True)))+r')(?![\w-])',re.I|re.ASCII)


# A context rule has to match *both* a clue and a term. Use word boundaries
# so "git" does not fire on "digital", or "port" on "support".
RULES = [
    (r'body metrics|body weight|body measurements|weight tracker|fitness|body fat',
     {'weight':'体重','body metrics':'身体指标','scale':'体重秤','scales':'体重秤'}),
    (r'bluetooth scales?',{'scales':'电子秤','scale':'电子秤'}),
    (r'notebook|wiki|knowledge base|note hoisting|note taking|full text search',{'notes':'笔记','note':'笔记'}),
    (r'glsl|gpu|shader|shaders',{'compile':'编译','string':'字符串'}),
    (r'report(?:ing)?|issue tracker|found a bug|file an issue|fix(?:ing|ed)?|software',
     {'bug':'缺陷','bugs':'缺陷'}),
    (r'php|dependency management|docker-compose|yarn dependencies|composer\.json',
     {'docker':'docker','docker-compose':'docker-compose'}),
    (r'public library|city library|library card|library books|library catalogue|library catalog|book lending',
     {'library':'图书馆','libraries':'图书馆'}),
    (r'listen(?:s|ing)? on|server|http|tcp|udp|localhost|port \d+',{'port':'端口','ports':'端口'}),
    (r'game|games|ported|natively',{'port':'移植版'}),
    (r'mqtt|mosquitto|amqp|kafka|rabbitmq|message queue', {'broker':'消息代理服务器','brokers':'消息代理服务器'}),
    (r'javascript|http|browser|website|tracking|privacy|ads|session', {'cookies':'Cookie','cookie':'Cookie'}),
    (r'cli|command line|terminal|bash|zsh|powershell|starship|shell script',
     {'shell':'Shell','shells':'Shell','prompt':'提示符'}),
    (r'npm|node\.js|javascript|nodejs', {'node':'Node.js','registry':'软件包注册表','globally':'全局'}),
    (r'homebrew|brew|cask install|font-[\w-]+',{'cask':'Cask 软件包','casks':'Cask 软件包'}),
    (r'docker|container|kubernetes|oci',{'container registry':'容器镜像仓库','container runtime':'容器运行时'}),
    (r'python|pypi|pip|conda|source distribution|bdist_wheel',
     {'wheel':'wheel 安装包','wheels':'wheel 安装包','pickle':'pickle','linter':'静态检查工具'}),
    (r'tensor[s]?|pytorch|zero-copy|numpy',{'tensors':'张量','tensor':'张量','pickle':'pickle'}),
    (r'package|sdk|codebase|software|code|libraries and tools|api|module|dependencies|javascript|rust|python|c\+\+|'
     r'framework|ffmpeg|react|following libraries|collection of libraries|suite of libraries',
     {'libraries':'程序库','library':'程序库'}),
    (r'repository|repo|github|gitlab|contribution guidelines|contributing|pull requests?|code of conduct|'
     r'open[- ]source|contribute to|we welcome contributions',
     {'contribute':'参与贡献','contributing':'参与贡献','contributions':'贡献','maintainer':'维护者',
      'maintainers':'维护者','not maintained':'无人维护','hack on':'参与开发'}),
    (r'git|upstream|branch|repository|tag|submitting|pull request|code|github',
     {'commits':'提交记录','commit':'提交','push':'推送','tags':'标签','tag':'标签'}),
    (r'source code|github|software|repository|repo|branch|license|forked from|upstream|pull request|codebase',
     {'fork':'派生版本','forked from':'派生自'}),
    (r'is a fork of|is an open[- ]source fork|is forked from',{'fork':'派生版本','forked from':'派生自'}),
    (r'game|natively|platforms?|dos|console emulator|open[- ]source port',{'porting':'移植'}),
    (r'astro(?:nomy|py)|sky|coordinate systems?|ecliptic|telescope|planetary',
     {'equatorial':'赤道','ecliptic':'黄道','galactic':'银道','celestial':'天球'}),
    (r'3d print(?:er|ing)|filament|slicer|temperature towers?|infill|nozzle',
     {'retraction':'回抽','infill':'填充','flow rate':'挤出流量','slicing':'切片','printing':'打印'}),
    (r'fonts?|typeface|typography|glyphs?|kerning|Fira Code|OpenType',
     {'ligature':'连字','ligatures':'连字','weights':'字重','weight':'字重'}),
    (r'letters?|rendered|characters?',{'ligature':'连字','ligatures':'连字'}),
    (r'playback|audio cd|compact disc|music player',{'ripping':'抓轨'}),
    (r'video game|gameplay|gaming|online features|game assets',{'saving':'存档','saves':'存档'}),
    (r'llms?|language models?|inference|token usage|prompt tokens?',{'token usage':'令牌用量','tokens':'令牌'}),
    (r'accounts?|ledgers?|journal entries|bookkeeping|expenses?|income|budgets?',{'balance':'余额','ledger':'账本','debit':'借方','credit':'贷方'}),
    (r'git|github|upstream|commit|local tags',{'tags':'标签','push':'推送'}),
    (r'build|software|repository|code|contribut(?:e|ion)|install|framework|npm|server',
     {'locally':'在本机','frontend':'前端','backend':'后端','binaries':'可执行文件'}),
]
_DOMAINS=[(re.compile(r'(?<!\w)(?:'+clue+r')(?!\w)',re.I|re.ASCII),compile_terms(words),words)
          for clue,words in RULES]


# Selected English noun phrases for the optional Japanese and Spanish packs.
# Resolve ambiguous terms by occurrence, rather than replacing every matching
# word in the sentence when one of them is code or has another meaning.
_READING_TERMS = {
    'double-entry bookkeeping':('複式簿記','contabilidad por partida doble'),
    'double-entry accounting':('複式簿記','contabilidad por partida doble'),
    'screen reader':('スクリーンリーダー','lector de pantalla'),
    'screen readers':('スクリーンリーダー','lectores de pantalla'),
    'font weight':('フォントの太さ','grosor de la fuente'),
    'variable fonts':('バリアブルフォント','fuentes variables'),
    'game engine':('ゲームエンジン','motor de videojuegos'),
    'reference implementation':('参照実装','implementación de referencia'),
    'album art':('アルバムアート','portada del álbum'),
}
_CONTEXT_NAMES = {
    '连字':('合字','ligadura'), '移植版':('移植版','versión adaptada'),
    '端口':('ポート','puerto'), '消息代理服务器':('メッセージブローカー','intermediario de mensajes'),
    '体重秤':('体重計','báscula'), '字重':('フォントの太さ','grosor de la fuente'),
}
_READING_PATTERN = compile_terms(_READING_TERMS)


def localized_terms(text, target):
    if target not in ('ja', 'es'):return
    column = 0 if target=='ja' else 1
    for match in _READING_PATTERN.finditer(text):
        yield match.start(),match.end(),_READING_TERMS[match[0].lower()][column]
    for start,end,sense in contextual_spans(text):
        if sense not in _CONTEXT_NAMES:continue
        word=_CONTEXT_NAMES[sense][column]
        if target=='es' and text[start:end].lower() in ('ligatures','ports','scales'):
            word+='s'
        yield start,end,word


def contextual_spans(text):
    # Resolve each occurrence separately. A game port can open a TCP port
    # in the same sentence. Equal distances preserve the explicit rule order.
    best={}
    for clue,match,words in _DOMAINS:
        hints=list(clue.finditer(text))
        if not hints:continue
        for m in match.finditer(text):
            distance=min(max(0, m.start()-h.end(), h.start()-m.end()) for h in hints)
            if m.span() not in best or distance < best[m.span()][0]:
                best[m.span()]=(distance,words[m[0].lower()])
    for (start,end),(_,meaning) in best.items():
        yield start,end,meaning
