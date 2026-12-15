"""处理 README 中的技术术语，保护代码、命令和项目名称。

protect 用占位符替换需保留的片段。recover 核对占位符并还原原文。
占位符缺失、重复或多出时返回 None，调用方会改为分段翻译。
"""
import re

HEADINGS={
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
 'real-time collaboration':'实时协作','end-to-end encryption':'端到端加密','keyboard shortcuts':'键盘快捷键'
}
# Commands, identifiers, paths and version strings must remain usable after translation.
_COMMAND=re.compile(
 r'(?<![\w/])(?:npm (?:install|ci|start|test|run|i)|pnpm (?:install|dev|build|add|run)|yarn (?:install|start|build|dev|add|run)|(?:python3? -m )?pip3? install|git (?:clone|pull|checkout|switch)|cargo (?:build|run|install)|docker compose up)'
 r'(?![\w-])(?: +(?!(?:and|or|to|for|with|from|on|in|after|before|at|then|as|using|command|first|if|is|will|you)\b)[-@.\w~/][\w/@=+.:~\[\]-]*)*'
)
# Keep compact, mixed letter/number names intact, including versions and
# product families such as tool2api, Qwen2.5 and GPT-4o. Never infer a name.
_IDENTIFIER=r'(?=[a-zA-Z0-9_.-]*[a-zA-Z])(?=[a-zA-Z0-9_.-]*[0-9])[a-zA-Z0-9]+(?:[_.-][a-zA-Z0-9]+)*'
_EMOJI=re.compile(
 r'(?:[\U0001F000-\U0001FAFF\u2600-\u27bf][\ufe0e\ufe0f]?(?:[\U0001f3fb-\U0001f3ff])?\u200d?)+'
)
_LITERAL=re.compile(
 r'https?://[^\s<>()]*[a-zA-Z0-9/]|'
 r'(?<!\w)'+_IDENTIFIER+r'(?![\w/-])|'
 r'(?<!\w)(?:--[\w-]+(?:=[\w.-]+)?|@[\w.-]+/[\w.-]+|[\w.-]+/[\w./-]+|[.\w-]+\.(?:json|md|yml|yaml|ts|js|py|toml|css|txt|exe|svg|html)|v?\d+(?:\.\d+)+(?:-[\w.]+)?\+?|[A-Z][A-Z_]{2,}|[a-zA-Z_]\w*\(\)|[a-z]+[A-Z]\w+|[A-Z][a-z]+[A-Z][a-zA-Z]+|[a-zA-Z]\w*_\w+|C\+\+|C#)(?!\w)'
 r'|(?<!\w)(?:(?i:[a-z]+api|openai|chatgpt|github|gitlab|ffmpeg|next\.js|node\.js)|[A-Z][A-Z0-9_]+)(?!\w)', re.ASCII
)
_TERM=re.compile(r'\b(?:'+'|'.join(map(re.escape,sorted(TERMS,key=len,reverse=True)))+r')\b',re.I)
_SLOT=re.compile(r'\{\s*(\d{1,3})\s*\}')
_MARK=re.compile(r'(\{\d+\})')

def protect(text,literals):
    spans=[]
    def add(start,end,value):
        if any(a<end and start<b for a,b,_ in spans):return
        spans.append((start,end,value))
    for literal in sorted(set(literals),key=len,reverse=True):
        if not literal:continue
        for m in re.finditer(r'(?<!\w)'+re.escape(literal)+r'(?!\w)',text):
            add(m.start(),m.end(),literal)
    for pattern in (_COMMAND,_LITERAL,_EMOJI):
        for m in pattern.finditer(text):
            value=m.group().rstrip('.,;:')
            add(m.start(),m.start()+len(value),value)
    for m in _TERM.finditer(text):
        add(m.start(),m.end(),TERMS[m.group().lower()])
    values={}
    pos=0
    pieces=[]
    for n,(start,end,value) in enumerate(sorted(spans),1):
        label='{'+str(n)+'}'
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
        if m.start() and re.match('[一-鿿]',text[m.start()-1]) and re.match('[a-zA-Z0-9@]',v):v=' '+v
        if m.end()<len(text) and re.match('[一-鿿]',text[m.end()]) and re.search('[a-zA-Z0-9+#)]$',v):v+=' '
        return v
    out=_MARK.sub(sub,text).strip()
    out=re.sub(r'(?<=[一-鿿])\s+(?=[一-鿿，。！？：])','',out)
    return out.replace('安装依赖性','安装依赖项').replace('工作开箱即用','开箱即用')

def split_text(text,limit=360):
    # Prefer sentence, clause and word boundaries, in that order. Never discard the tail.
    for part in re.split(r'(?<=[.!?])\s+(?=[A-Z])|\s+\|\s+',text.strip()):
        while len(part)>limit:
            choices=[]
            for pattern in (r'[,;:]\s+',r'\s+'):
                choices=[m.end() for m in re.finditer(pattern,part[:limit]) if m.end()>limit//3]
                if choices:break
            cut=choices[-1] if choices else limit
            yield part[:cut].strip()
            part=part[cut:].lstrip()
        if part:yield part
