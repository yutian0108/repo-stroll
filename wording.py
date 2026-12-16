"""Common README constructions with slots for exact names, commands and quantities."""
import re

# Avoid sending short instructions or navigation bars to a prose model.
SHORT = {
    'works offline':'支持离线使用', 'runs offline':'支持离线运行',
    'no internet connection required':'无需联网', 'no installation required':'无需安装',
    'no account required':'无需账号', 'no signup required':'无需注册',
    'no sign-up required':'无需注册', 'no registration required':'无需注册',
    'your files never leave your device':'文件始终保存在你的设备上，不会上传',
    'do not run this command as root':'请勿以 root 身份运行这条命令',
    'full documentation':'完整文档', 'user guide':'使用指南', 'website':'官网',
    'official website':'官方网站', 'learning center':'学习中心', 'blog':'博客',
    'try it online':'在线体验', 'live demo':'在线演示', 'developer docs':'开发文档',
    'getting help':'获取帮助','system requirements':'系统要求','how to use':'使用方法',
    'quick installation':'快速安装','supported formats':'支持的格式',
    'build instructions':'构建说明','building and running':'构建与运行',
    'running locally':'在本机运行','run locally':'在本机运行',
    'why use it':'为什么要用它','report an issue':'反馈问题',
    'want to say thanks':'想表达感谢吗','buy me a coffee':'请我喝杯咖啡',
    'pull requests are welcome':'欢迎提交合并请求',
    'please read the documentation before opening an issue':'提交问题前，请先阅读文档',
    'if you find this project useful, please give it a star':'如果这个项目对你有帮助，欢迎给它加星',
    'star this repository if you find it useful':'如果这个仓库对你有帮助，欢迎给它加星'
}

# Match only complete, unambiguous phrases. Values stay masked until the
# same marker and fact checks used for machine output have passed.
SLOT = r'\{\d+\}'
LIST = SLOT + r'(?:,? (?:and )?'+ SLOT + r')*'
RULES = [
    (r'(?:built|developed|written|made) (?:with|in|using) ('+LIST+r')', r'使用 \1 开发'),
    (r'(?:available for|available on|supports|runs on|works on|works with) ('+LIST+r')', r'支持 \1'),
    (r'(?:the|this) (?:package|tool|app|library) works (?:on|with) ('+LIST+r')', r'支持 \1'),
    (r'(?:the|this) (?:project|application|extension|plugin) (?:works with|supports) ('+LIST+r')', r'支持 \1'),
    (r'(S) works with ('+LIST+r')', r'\1 可与 \2 配合使用'),
    (r'(S) (?:runs|works) on ('+LIST+r')', r'\1 可在 \2 上运行'),
    (r'(?:requires?|needs?) (S) (S) or (?:later|higher|newer|above)', r'需要 \1 \2 或更高版本'),
    (r'(?:requires?|needs?) (S) (S) or (?:later|higher|newer|above) and at least (S) of (S)',
     r'需要 \1 \2 或更高版本，\4 至少为 \3'),
    (r'(?:requires?|needs?) (S) of (?:free )?disk space', r'需要 \1 可用磁盘空间'),
    (r'(?:requires?|needs?) at least (S) of (?:free )?disk space', r'至少需要 \1 可用磁盘空间'),
    (r'(?:requires?|needs?) (S) (S)', r'需要 \1 \2'),
    (r'(?:install|install it) (?:with|using|via) (S)', r'使用 \1 安装'),
    (r'(?:run|execute) (S) (?:from|in) (?:the )?(S)', r'在 \2 中运行 \1'),
    (r'(?:run|execute) (S) to start (?:the )?(S)', r'运行 \1 启动 \2'),
    (r'run (S) (?:and|then) (S) to start (?:the )?(S)', r'依次运行 \1 和 \2，启动 \3'),
    (r'(?:open|visit) (S) in (?:your|a|the) (?:web )?browser', r'在浏览器中打开 \1'),
    (r'(?:open|visit|see) (S) for (?:more information|details|more details)', r'详情请参阅 \1'),
    (r'process (S) (?:images|photos) in (S) seconds without uploading them', r'无需上传，\2 秒内即可处理 \1 张图片'),
    (r'use ('+LIST+r') with (S)', r'搭配 \2 使用 \1'),
    (r'press (S) to open (?:the )?(S)', r'按 \1 打开 \2'),
    (r'set (S) in (?:your|the) (S) file before (?:running|starting) the (?:app|application)',
     r'启动应用前，请在 \2 文件中设置 \1'),
    (r'do not upload (?:the )?(S)(?: file)? to (S)', r'请勿将 \1 上传到 \2'),
    (r'save the file as (S) in (?:the )?(S)', r'将文件保存到\2，文件名为 \1'),
    (r'start the server on port (S)', r'在 \1 端口启动服务'),
    (r'(?:convert|export) (S) to (S) without (?:installing anything|any installation)',
     r'无需安装任何软件，即可将 \1 转为 \2'),
    (r'uses? (S) less memory than (S)', r'与 \2 相比，内存占用减少了 \1'),
    (r'export up to (S) (?:images|photos) at (S),? with (S) quality',
     r'最多可导出 \1 张图片，分辨率为 \2，画质为 \3'),
    (r'search across (S) files in (?:under|less than) (S)', r'搜索 \1 个文件，耗时不到 \2'),
    (r'(?:(?:use|pass) )?(?:the )?(S) (S) to preview changes without modifying files',
     r'使用 \1 \2预览更改，不会修改文件'),
    (r'(?:use|pass) (?:the )?(S) (S) to show (S)', r'使用 \1 \2显示\3'),
    (r'(?:use|pass) (?:the )?(S) (S) to enable (S)', r'使用 \1 \2启用\3'),
    (r'version (S) is (S) faster than (S)',r'\1 版比 \3 版快 \2'),
    (r'(?:we now support|now supports?) (S) (S) or (?:newer|higher|later)', r'现已支持 \1 \2 及更高版本'),
    (r'supports (S) (S) on ('+LIST+r')', r'在 \3 上支持 \1 \2'),
    (r'record (S) video at (S)', r'以 \2 录制 \1 视频'),
    (r'use (?:the )?(S) to zoom in and out',r'使用\1放大或缩小视图'),
    (r'use (?:a |an )?(S) (S) and export at (S)',r'使用 \1 的\2，以 \3 导出'),
    (r'this (?:project|repository) is not affiliated with (S)',r'本项目与 \1 没有隶属关系'),
    (r'(?:an? )?fast,? open[- ]source alternative to (S)',r'\1 的开源替代方案，运行速度快'),
    (r'(?:an? )?open[- ]source alternative to (S)',r'\1 的开源替代方案'),
    (r'a (S) for (S)',r'适用于 \2 的\1'),
    (r'(S) and (S) for designers',r'适合设计师使用的\1和\2'),
    (r'(?:the )?ultimate (S) study guide',r'\1 学习全指南'),
    (r'open source (S) library',r'开源\1库'),
    (r'click the (S) at the top of (?:the|this) page', r'点击页面顶部的 \1'),
    (r'(?:an? )?fast, (S) (S) in pure (S)', r'这款高性能 \2 完全用 \3 编写，是\1'),
]
_RULES = [(re.compile(pattern.replace('(S)', '('+SLOT+')'),re.I), out) for pattern,out in RULES]


def phrase(part, values):
    """Return a masked rendering or None if the normal model should decide."""
    stem=part.rstrip('.!?:')
    stop={'!':'！','?':'？','.':'。',':':'：'}.get(part[-1:],'')
    low=stem.casefold()
    if low in SHORT:
        return SHORT[low]+stop
    if (values.get('{2}')=='AI 智能体' and values.get('{3}')=='记忆能力'
            and re.fullmatch(r'an? \{1\} desktop \{2\} with \{3\}, \{4\}, \{5\},? and \{6\}',low)):
        return '一款{1}桌面 {2}，具备{3}，支持{4}、{5}和{6}'+stop
    if low in ('{1} with your {2} account','{1} with a {2} account') and values.get('{1}')=='登录':
        return '使用 {2} 账号{1}'+stop
    if low=='sync your notes across devices without {1}' and values.get('{1}') in ('注册','登录'):
        return '无需{1}即可在不同设备间同步笔记'+stop
    if low=='{1} files to get started' and values.get('{1}')=='拖放':
        return '{1}文件即可开始使用'+stop
    if low=='please read the {1} before opening an issue' and values.get('{1}')=='文档':
        return '提交问题前，请先阅读{1}'+stop
    if low=='star this {1} if you find it useful' and values.get('{1}')=='仓库':
        return '如果这个{1}对你有帮助，欢迎给它加星'+stop
    if low=='{1} are welcome' and values.get('{1}') in ('合并请求','问题追踪','功能建议','缺陷报告'):
        return '欢迎提交{1}'+stop
    for pattern,replacement in _RULES:
        match=pattern.fullmatch(stem)
        if match:
            result=match.expand(replacement).replace(', and ',' 和 ').replace(' and ',' 和 ').replace(', ','、')
            return result+stop
    return None
