"""Common README constructions with slots for exact names, commands and quantities."""
import re

# Avoid sending short instructions or navigation bars to a prose model.
SHORT = {
    'this project is not maintained anymore':'本项目已停止维护',
    'this project is no longer actively maintained':'本项目已不再积极维护',
    'this repository has been archived':'该仓库已归档','this project has been archived':'本项目已归档',
    'this project is no longer supported':'本项目已停止提供支持',
    'no longer maintained':'已停止维护','no longer supported':'已停止提供支持',
    'not recommended for production use':'不建议在生产环境中使用',
    'use at your own risk':'使用风险自担','for educational purposes only':'仅供学习使用',
    'for personal use only':'仅限个人使用','not for commercial use':'不得用于商业用途',
    'for non-commercial use only':'仅限非商业用途','free for commercial use':'可免费用于商业用途',
    'no warranty is provided':'不提供任何担保','please read the license':'请阅读许可证',
    'install dependencies':'安装依赖项','install the dependencies':'安装依赖项',
    'clone the repository':'克隆仓库','clone this repository':'克隆此仓库',
    'start the development server':'启动开发服务器','start the dev server':'启动开发服务器',
    'build for production':'构建生产版本','build the project':'构建项目',
    'download the latest release':'下载最新发行版','check for updates':'检查更新',
    'no build tools required':'无需构建工具','no installation is required':'无需安装',
    'not sure which branch to use':'不确定该用哪个分支吗',
    'please direct questions to one of the following':'如有疑问，请通过以下任一渠道提问',
    'choose your models':'选择要使用的模型','bring your agents':'接入自己的智能体',
    'own your infrastructure':'自行掌控基础设施','start with defaults':'先使用默认设置',
    'a changed shader may need recompilation':'修改着色器后，可能需要重新编译',
    'want to contribute':'想参与项目开发吗','we appreciate your help':'感谢你的帮助',
    'other versions may or may not work as well':'其他版本能否正常运行尚不确定',
    'offline support':'支持离线使用','no account':'无需账号','no account needed':'无需账号',
    'no data collection':'不收集数据','no internet required':'无需联网','works without internet':'无需联网即可使用',
    'how can i let you know':'如何向你们反馈','i think i found a bug':'我好像发现了一个缺陷',
    'open an issue here':'在此提交问题反馈','report a bug':'报告缺陷',
    'contributions are very welcome':'非常欢迎大家参与贡献',
    'all contributions welcome':'欢迎各种形式的贡献',
    'contributions welcome':'欢迎参与贡献','community contributions':'社区贡献',
    'no problem':'没问题','without local installation':'无需在本机安装',
    'otherwise read on':'否则请继续阅读','otherwise, read on':'否则请继续阅读',
    'read on':'继续阅读','currently not maintained':'目前无人维护',
    'we are never more than an email away':'给我们发一封邮件就能联系上我们',
    'for the various ways to ask for help, please see our support guide':'如需了解各种求助方式，请参阅支持指南',
    'documentation, usage & getting started':'文档、使用方法与入门指南',
    'documentation and getting started':'文档与入门指南',
    'view on github':'在 GitHub 查看','download development zip':'下载开发版 ZIP 压缩包',
    'these fonts may or may not be included in the repository':'仓库中不一定包含这些字体',
    'we welcome contributions':'欢迎参与项目贡献',
    'we welcome all contributions':'欢迎大家参与贡献',
    'all contributions are welcome':'欢迎以各种方式参与项目贡献',
    'thank you for contributing':'感谢你为项目作出贡献',
    'thanks for contributing':'感谢你为项目作出贡献',
    'before contributing':'贡献代码前请先阅读',
    'how to contribute':'如何参与贡献',
    'we also use the following libraries':'我们还使用了以下程序库',
    'using the framework locally':'在本机使用该框架','running the app locally':'在本机运行应用',
    'build dependencies':'构建依赖项',
    'use cases':'应用场景','examples and use cases':'示例与应用场景',
    'duplicate keys are disallowed':'不允许使用重复的键',
    'not all parsers may respect this':'并非所有解析器都会遵守此规则',
    'no internet access':'没有网络访问权限','no internet access: internet is not used':'无需联网，应用不会访问互联网',
    'supported platforms':'支持的平台','the following platforms are supported':'支持以下平台',
    'this repository is currently not maintained':'此仓库目前无人维护',
    'this repository is not maintained':'此仓库目前无人维护',
    'this repository is no longer maintained':'此仓库已停止维护',
    'this project is currently not maintained':'本项目目前无人维护',
    'no game assets included':'不包含游戏资源','no api key required':'无需 API 密钥',
    'no api key is required':'无需 API 密钥','no server required':'无需服务器',
    'no data is sent to the server':'不会向服务器发送任何数据',
    'minimum requirements':'最低要求','hardware requirements':'硬件要求',
    'supported languages':'支持的语言','why this project':'项目缘起',
    'no flashing':'无需刷机','no root':'无需获取 root 权限','no cpu emulation':'无需模拟 CPU',
    'no build step':'无需构建','no build step required':'无需构建','no coding required':'无需编程',
    'no setup required':'无需配置','no configuration required':'无需配置','no login required':'无需登录',
    'no ads':'无广告','no tracking':'不跟踪用户','no telemetry':'不收集遥测数据',
    'no external dependencies':'无外部依赖','no dependencies required':'无需安装依赖项',
    'deploy with one click':'一键部署','drag and drop files here':'将文件拖放到这里',
    'click the button below to get started':'点击下方按钮即可开始使用',
    'create a new branch and open a pull request':'新建分支并提交合并请求',
    'all processing happens locally on your device':'所有处理都在你的设备上完成',
    'your data never leaves your device':'数据只保存在你的设备上，不会外传',
    'star this repo if you find it useful':'如果这个仓库对你有帮助，欢迎给它加星',
    'please use the new version instead':'请改用新版本',
    'building with chinese conversion support':'构建时启用中文转换支持',
    'installing and running':'安装与运行','building and testing':'构建与测试',
    'please see the website to learn more':'更多信息请访问官网',
    'please see the website to learn more about it':'更多信息请访问官网',
    'the best way to build and ship software':'开发和发布软件的最佳方式',
    'works offline':'支持离线使用', 'runs offline':'支持离线运行',
    'no internet connection required':'无需联网', 'no installation required':'无需安装',
    'no account required':'无需账号', 'no signup required':'无需注册',
    'no sign-up required':'无需注册', 'no registration required':'无需注册',
    'do not use this in production':'请勿在生产环境中使用',
    'not for production use':'不适用于生产环境',
    'note: this is not an official release':'注意，这不是官方发行版',
    'turn text into images in seconds':'几秒钟就能将文字转成图片',
    'the installer is not required':'无需使用安装程序',
    'no account or credit card is required':'无需账号或信用卡',
    'this is a work in progress':'本项目仍在开发中',
    'loads of drumkits to choose from':'提供多种鼓组音色供你选择',
    'music notation and composition software':'制谱与作曲软件',
    'docs and whiteboard are now fully merged':'文档和白板现已完全合并',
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
    (r'the (S) (S) codebase is split into multiple interal (S)',r'\1 的 \2 代码分为多个内部\3'),
    (r'alternatively clone this (S) \(the (S) branch always references the latest released version\) and install (S) and (S) (S) manually',r'也可以克隆此\1（\2 分支始终指向最新发布的版本），然后手动安装 \3 和 \4 的\5'),
    (r'if you found a (S) or have a new (S) for the program, you can report them',r'如果发现程序有\1或有新的想法和功能建议（\2），可以向我们反馈'),
    (r'check out our (S) to see where you can help, then see our (S) and our (S)',r'先看看我们的\1，了解可以在哪些地方提供帮助，然后阅读\2和\3'),
    (r'a (S) (S) adaptation of (S) (S) a (S) with all of the positives and none of the negatives',r'用 \1 为 \3 制作的图形界面（\2）\4 一款保留胶片优点、避开其缺点的\5'),
    (r'(S) \(sometimes misspelled "(S)"\) is a (S), (S) hierarchical (S) application with focus on building large personal knowledge bases',r'\1（有时被误拼为“\2”）是一款\3\4分层\5应用，专为构建大型个人知识库而设计'),
    (r'a not too ancient (S) \(usually, only the latest releases of distributions are actively supported\), (S) (S) (S) or later, or (S) (S) or later',r'\1 版本不能太旧（通常只主动支持各发行版的最新版本），也可以使用 \2 \3 \4 或更高版本，或 \5 \6 或更高版本'),
    (r'(S) started as version (S) in (S) and has since evolved through version (S) \((S)\) and the current version (S) \((S) to present\)',r'\1 于 \3 发布 \2 版，\5 推出 \4 版，从 \7 至今使用的是 \6 版'),
    (r'listen on (S) (S)',r'监听\1 \2'),
    (r'(S) listens on (S) (S)',r'\1 监听\2 \3'),
    (r'(?:the )?server listens on (S) (S)',r'服务器监听\1 \2'),
    (r'this is a (S) of the game',r'这是该游戏的\1'),
    (r'hosted: our hosted version is a (S) \((S)\) solution',r'托管版采用\1（\2）模式'),
    (r'supported (S) (S)',r'支持的 \1 \2'),
    (r'all references to "(S)" in the (S) have been changed to (S), and functions have the prefix (S) instead of (S)',r'\2中所有对“\1”的引用都已改为 \3，函数前缀也已从 \5 改为 \4'),
    (r'(S) finds songs from (S) playlists on (S) and downloads them - along with (S), lyrics and metadata',r'\1 会在 \3 上查找 \2 播放列表中的歌曲，并下载歌曲及其\4、歌词和元数据'),
    (r'in order to create a level playing field for development this project uses (S) & (S), as well as (S) for (S)',r'为统一开发环境，本项目采用 \1 和 \2，并用 \3 进行\4'),
    (r'(S) open source [—–-] the entire codebase is licensed under (S), no "open core" split',r'\1 开源，全部代码均采用 \2 许可证，没有采用仅开放核心代码的模式'),
    (r'(S) and (S): (?:type|enter|run) (S) (?:in|into) (?:your|the) (S)(?: application)?',r'在 \1 和 \2 上，请在\4中输入 \3'),
    (r'(?:type|enter|run) (S) (?:in|into) (?:your|the) terminal',r'在终端中输入 \1'),
    (r'fix (?:easily )?(?:linting|lint) (?:issues|errors) with (S)',r'使用 \1 修复代码检查发现的问题'),
    (r'(?:you )?(?:need to|must) own (?:a copy of )?the (?:original )?game for (S) to play (S)',r'要通过 \1 游玩 \2，你必须拥有原版游戏'),
    (r'(?:you )?(?:need to|must) own (?:a copy of )?the (?:original )?game to (?:use|run) (S)',r'使用 \1 前，你必须拥有原版游戏'),
    (r'(?:you )?(?:need to|must) own (S) to (?:use|run) (S)',r'使用 \2 前，你必须拥有 \1'),
    (r'(S) is (?:a|an) open-source open-world (S) (S) that supports playing (S) by (S)',r'\1 是一款开源的开放世界 \2 \3，可运行 \5 开发的 \4'),
    (r'(S) provides the specification and (S) of the (S) file format, the professional-grade image storage format of the (S)',r'\1 提供 \3 文件格式的规范与\2，用于\4的专业级图像存储'),
    (r'most modern (S), (S) and (S) systems do not require any additional install or (S)',r'大多数新版 \1、\2 和 \3 系统都无需额外的安装依赖项或\4'),
    (r'(?:disclaimer: )?alternate distributions may not always be up-to-date',r'请注意，其他渠道的发行版不一定是最新版'),
    (r'other runtimes, such as (S) or (S), are not officially supported',r'其他运行环境（例如 \1 和 \2）未获官方支持'),
    (r"you['’]re up and running in under (S) minutes, with no need to worry about hosting or server infrastructure",r'不到 \1 分钟即可投入使用，无需操心托管或服务器基础设施'),
    (r'open-source (S) and (S) tracker, with support for (S) (S)',r'一款开源的\1和\2记录工具，支持 \3 \4'),
    (r'fast and easy navigation between (S), (S) and (S)',r'可在\1之间快速切换，支持\2和\3'),
    (r'(?:requires?|needs?) at least (S) of (S)',r'至少需要 \1 \2'),
    (r'only (S) (S) or (?:higher|later|newer) is supported',r'仅支持 \1 \2 或更高版本'),
    (r'(S) is (?:a |an )?open[- ]source port of (S)',r'\1 是 \2 的开源移植版'),
    (r'(S) is (?:a |an )?(S) of (?:the )?(S) game (S)',r'\1 是 \3 游戏 \4 的\2'),
    (r'(?:a |an )?(S) (S) toolkit for (S) nerds',r'一套面向 \3 爱好者的\1\2工具'),
    (r'(?:you can )?install (?:it )?globally (?:via|using|with) (S)',r'可通过 \1 全局安装'),
    (r'(?:it is |this is )?available (?:as a )?standalone download',r'可单独下载'),
    (r'(?:(?:we|they) )?support (S) and (S)', r'支持 \1 和 \2'),
    (r'(S) is a (S) for (S)',r'\1 是适用于 \3 的\2'),
    (r'(?:this |the )?(?:demo|demos|example|examples) requires? (S) (S) or (?:later|higher|newer)',r'运行示例需要 \1 \2 或更高版本'),
    (r'(S) (?:works with|supports) (S) (S) or (?:later|higher|newer)',r'\1 适用于 \2 \3 及更高版本'),
    (r'(S) requires (S) (S) or (?:later|higher|newer)',r'\1 需要 \2 \3 或更高版本'),
    (r'(S) (S) \(version (S) or (?:later|higher|newer)\) from (S)',r'从 \4 获取 \1 \2（\3 或更高版本）'),
    (r'older (S) versions are not supported or tested',r'不支持较旧的 \1 版本，也未对其进行测试'),
    (r'download and install the (S) \(currently requires (S) (S), not (S)\)',r'下载并安装\1（当前需要 \2 \3，不支持 \4）'),
    (r'(?:note that |please note that )?you must have (S) \(and (S)\) installed',r'必须先安装 \1 和 \2'),
    (r'(S) is available under (?:the )?(S) licen[cs]e',r'\1 采用 \2 许可证'),
    (r'(?:(?:you can )?install (?:it )?(?:using|with|via) (?:the )?)(S) (S)',r'可通过 \1 \2 安装'),
    (r'who should use (S)',r'谁适合使用 \1'),
    (r'(?:see|visit) (S) in action',r'查看 \1 的实际运行效果'),
    (r'(?:see|read) the (S) for instructions',r'操作步骤请参阅 \1'),
    (r'(?:(?:the )?(?:site|server|app|application) is |it is )(?:served|available|running) at (S)',r'可在 \1 访问'),
    (r'(?:ready to use|prebuilt|pre-built) binaries for all major platforms, including (S)',r'提供包括 \1 在内的各主流平台的可执行文件'),
    (r'(?:an? )?extremely fast (S) (S) and (S), written in (S)',r'用 \4 编写的高性能 \1 \2和\3'),
    (r'(?:an? )?extremely fast (S) package and project manager, written in (S)',r'用 \2 编写的高性能 \1 包和项目管理器'),
    (r'(S) is the fundamental package for (S) with (S)',r'\1 是使用 \3 进行\2的基础软件包'),
    (r'(S) has created a generic framework for building exercises',r'\1 开发了一套用于编写练习题的通用框架'),
    (r'license[ds]? under the (S) licen[cs]e',r'采用 \1 许可证'),
    (r'(?:(?:the|this) )?(?:project|app|software) is a fork of (S)',r'本项目从 \1 派生而来'),
    (r'(S) is (?:a fork of|forked from) (S)',r'\1 从 \2 派生而来'),
    (r'(S) is (?:an? )?port of (S) (?:for|to) (S)',r'\1 是 \2 在 \3 上的移植版'),
    (r'(?:only use|use only) (S) (S) or (?:later|higher|newer)',r'请仅使用 \1 \2 或更高版本'),
    (r'(?:please )?do not run (?:this|it|this command) as root',r'请勿以 root 身份运行'),
    (r'(?:the |this )?(?:app|tool|project|software|library|package|it) (?:works|runs) offline(?: without (?:an? )?(?:internet|network) connection)?', r'无需联网即可使用'),
    (r'(?:the |this )?(?:app|tool|software|it) (?:works|runs) (?:entirely |directly )?in (?:your|the) browser', r'可直接在浏览器中运行'),
    (r'(?:the |this )?(?:app|tool|software|it) (?:does not|doesn[’\x27]t|never) (?:collect|collects) (?:any |your )?personal (?:data|information)', r'不会收集个人信息'),
    (r'(?:the |this )?(?:app|tool|software|it) (?:does not|doesn[’\x27]t) collect or share (?:any |your )?personal (?:data|information)',r'不会收集或分享你的个人信息'),
    (r'(?:the |this )?(?:app|tool|software|it) never uploads (?:your )?files to the cloud',r'不会把你的文件上传到云端'),
    (r'no registration or installation (?:is )?required',r'无需注册，也无需安装'),
    (r'(?:run it |runs? )?locally without an? (S) key',r'本地运行无需 \1 密钥'),
    (r'(?:please )?do not share your (S) key with anyone',r'请勿向任何人透露你的 \1 密钥'),
    (r'(?:please )?do not upload your (S) key to (S)',r'请勿将你的 \1 密钥上传到 \2'),

    (r'(?:(?:please )?note that )?this is not an? (S)',r'这并非\1'),

    (r'(?:it|this project|this software) is not affiliated with (S)',r'本项目与 \1 没有隶属关系'),
    (r'(?:the |this )?(?:app|application|tool|it) (?:works|runs) on ('+LIST+r')',r'可在 \1 上运行'),
    (r'(?:(?:it|this project|the app|this app) )?(?:does not|doesn[’\x27]t) support ('+LIST+r'),? but (?:it )?(?:does )?supports? ('+LIST+r')', r'不支持 \1，但支持 \2'),
    (r'(?:(?:it|this project|the app|this app) )?supports? ('+LIST+r'),? but not ('+LIST+r')', r'支持 \1，不支持 \2'),
    (r'(?:only supports?|only runs on|only works on) ('+LIST+r')',r'仅支持 \1'),
    (r'(?:this |the )?(?:project|app|application|tool|library|package) (?:is |was )?(?:built|developed|written|made) (?:with|in|using) ('+LIST+r')',r'使用 \1 开发'),
    (r'powered by ('+LIST+r')',r'由 \1 提供支持'),
    (r'(?:a |an )?open[- ]source alternative (?:to|for) ('+LIST+r')',r'\1 的开源替代方案'),
    (r'(S) is not a free (S) replacement',r'\1 并非 \2 的免费替代品'),
    (r'(S) is (?:a|an) (S) renderer for (S)',r'\1 是用于 \3 的 \2 渲染器'),
    (r'(S) is an awesome framework you can use to make (S) games in (S)',r'\1 是一款出色的框架，可用 \3 开发 \2 游戏'),
    (r'(S) is a (S) program',r'\1 是一款\2软件'),
    (r'first[- ]class (S) support',r'对 \1 提供出色支持'),
    (r'(?:plain |pure )(S) implementation without (S)',r'使用纯 \1 实现，无\2'),
    (r'(S) [—-] no (S)',r'\1 无需\2'),
    (r'(S) (S) the latest open[- ]source (S) models',r'\1 \2最新的开源\3模型'),
    (r'running: (S) building: (S) sprite packing: (S)',r'运行：\1，构建：\2，打包精灵图：\3'),
    (r'(?:this |the )?project is licensed under (?:the )?(S)',r'本项目采用 \1 许可协议'),
    (r'(?:the |this )?(S) is available under (?:the )?(S) license',r'\1采用 \2 许可证'),
    (r'(S) is licensed under (?:the )?(S)',r'\1 采用 \2 许可协议'),
    (r'copy (S) to (S) and edit the configuration',r'将 \1 复制到 \2，然后编辑配置'),
    (r'(?:please )?see the donation page for information on how to support the development of (S)',r'如想支持 \1 的开发，请查看捐赠页面'),
    (r'save up to (S) (?:of )?disk space',r'最多可节省 \1 的磁盘空间'),
    (r'(?:it |this app )?supports files smaller than (S)',r'支持小于 \1 的文件'),
    (r'(?:(?:the|this) (?:app|tool|project|package|library|version) |it )?(?:requires?|needs?) (S) (S) (?:or|and) (?:later|newer|higher|above|greater)',r'需要 \1 \2 或更高版本'),
    (r'(S) (S) (?:or|and) (?:later|newer|higher|above|greater) is required',r'需要 \1 \2 或更高版本'),
    (r'(?:(?:the|this) (?:app|tool|project|package|library) |it )?(?:requires?|needs?) (S) (S) or (?:later|newer|higher|above|greater) and (S) (S) or (?:later|newer|higher|above|greater)',r'需要 \1 \2 或更高版本以及 \3 \4 或更高版本'),
    (r'(?:(?:the|this) (?:app|tool|project|package|library) |it )?(?:requires?|needs?) (S) (S) and (S) (S)',r'需要 \1 \2 和 \3 \4'),
    (r'(?:(?:the|this) (?:app|tool|project|package|library) |it )?only (?:supports?|runs on|works on) (S) (S) (?:or|and) (?:later|newer|higher|above|greater)',r'仅支持 \1 \2 及更高版本'),
    (r'(?:supports?|works on|runs on) (S) (S) (?:or|and) (?:later|newer|higher|above|greater)',r'支持 \1 \2 及更高版本'),
    (r'(?:supports?|works on|runs on) (S) (S) or (?:later|higher|newer) and (S) (S) or (?:later|higher|newer)',r'支持 \1 \2 及更高版本和 \3 \4 及更高版本'),
    (r'(?:(?:the|this) (?:app|tool|project|package|library) |it )?(?:requires?|needs?) (S) (S) or (?:earlier|older|lower|below)',r'需要 \1 \2 或更低版本'),
    (r'(?:runs|works) on ('+LIST+r') only',r'仅支持 \1'),
    (r'(?:the |this )?feature is not yet supported on ('+LIST+r')',r'\1 暂不支持此功能'),
    (r'supports ('+LIST+r'),? but not ('+LIST+r')',r'支持 \1，不支持 \2'),
    (r'(?:the )?default port is (S), not (S)',r'默认端口为 \1，请勿误用 \2'),
    (r'you do not need to install (S)',r'无需安装 \1'),
    (r'not available for (S)',r'不可用于\1'),
    (r'not (?:intended )?for (S)',r'不适用于\1'),
    (r'(?:this |the )?(?:app|software|tool) is free for (S) only',r'仅限\1时免费'),
    (r'(?:(?:this|the) (?:tool|app|project|software|package) is )?for (S) only',r'仅限\1'),
    (r'(?:this|the) (?:tool|app|project|software|package) is not (?:intended )?for (S)',r'不适用于\1'),
    (r'(?:this|the) (?:tool|app|project|software|package) (?:does not|doesn[’\x27]t) support ('+LIST+r')',r'不支持 \1'),
    (r'(?:do not|never) use (?:this|this tool|this app|it) for (S)',r'请勿用于\1'),
    (r'(?:you )?must not use the free version for (S)',r'不得将免费版用于\1'),
    (r'(S) (S) only',r'仅限 \1 \2'),
    (r'(?:an? )?simple tool for working with (S) files',r'一款简单的 \1 文件处理工具'),
    (r'support for (S) and (S)',r'支持\1和\2'),
    (r'build beautiful websites (?:using|with) ('+LIST+r')',r'使用 \1 构建美观的网站'),
    (r'(?:it|this app|this tool) is no longer maintained',r'已不再维护'),
    (r'(?:please )?do not commit (?:your |the )?(S)(?: file)?',r'请勿将 \1 提交到仓库'),
    (r'do not use versions (?:earlier|older) than (S)',r'请勿使用早于 \1 的版本'),
    (r'(?:requires?|needs?) (S) (S) or (?:later|higher|newer|above),? but not (S)',r'需要 \1 \2 或更高版本，不支持 \3'),
    (r'(?:requires?|needs?) at least (S) (?:of )?memory',r'至少需要 \1 内存'),
    (r'(?:the )?free version has a limit of (S) files per day', r'免费版每天最多可处理 \1 个文件'),
    (r'supports up to (S) at (S)',r'在 \2 下最高支持 \1'),
    (r'this tool is (S) faster and uses (S) less memory',r'这款工具的速度提升了 \1，内存占用减少了 \2'),
    (r'(?:requires?|needs?) less than (S) of disk space',r'所需磁盘空间少于 \1'),
    (r'(?:the )?file size (?:must not|cannot) exceed (S)',r'文件大小不得超过 \1'),
    (r'upload a maximum of (S) per file',r'每个上传文件最大为 \1'),
    (r'supports between (S) and (S) players',r'支持 \1 到 \2 名玩家'),
    (r'copy the contents of (S) to (S)',r'将 \1 中的内容复制到 \2'),
    (r'copy (S) to (S)',r'将 \1 复制到 \2'),
    (r'copy (S) to (S) and restart the server',r'将 \1 复制到 \2，然后重启服务器'),
    (r'rename (S) to (S)',r'将 \1 重命名为 \2'),
    (r'(?:convert|transform) (S) (?:to|into) (S)',r'将 \1 转换为 \2'),
    (r'install (S) (?:with|using|via) (S)',r'使用 \2 安装 \1'),
    (r'(?:run|start) (?:the )?(?:app|application) with ('+LIST+r')',r'使用 \1 启动应用'),
    (r'run (S) and (?:visit|open) (S)',r'运行 \1，然后打开 \2'),
    (r'read (S) for details', r'详情请阅读 \1'),
    (r'set (S) to disable logging',r'设置 \1 可关闭日志记录'),
    (r'(?:press|use) (S) to save (?:your )?changes',r'按 \1 保存更改'),
    (r'(?:press|use) (S) to open (?:the )?(S)', r'按 \1 打开 \2'),
    (r'star (?:us|this (?:project|repo)) on (S)',r'欢迎在 \1 上为本项目加星'),
    (r'(?:please )?read (?:the )?(S) before installing',r'安装前请先阅读 \1'),
    (r'save (S) minutes per day',r'每天可节省 \1 分钟'),
    (r'save (S) per month',r'每月可节省 \1'),
    (r'(?:built|developed|written|made) (?:with|in|using) ('+LIST+r')', r'使用 \1 开发'),
    (r'(?:available for|available on|supports|runs on|works on|works with) ('+LIST+r')', r'支持 \1'),
    (r'(?:the|this) (?:package|tool|app|library) works (?:on|with) ('+LIST+r')', r'支持 \1'),
    (r'(?:the|this) (?:project|application|extension|plugin) (?:works with|supports) ('+LIST+r')', r'支持 \1'),
    (r'(S) works with ('+LIST+r')', r'\1 可与 \2 配合使用'),
    (r'(S) (?:runs|works) on ('+LIST+r')', r'\1 可在 \2 上运行'),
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
    # Slot numbers refer to the whole paragraph. Match templates against
    # sentence-local numbers and put the exact original labels back afterwards.
    if not values:
        return _phrase(part, values)
    labels=list(dict.fromkeys(re.findall(SLOT,part)))
    ids={label:'{'+str(i)+'}' for i,label in enumerate(labels,1)}
    if all(label==short for label,short in ids.items()):
        return _phrase(part, values)
    local={short:values[label] for label,short in ids.items()}
    suggestion=_phrase(re.sub(SLOT,lambda m:ids[m[0]],part),local)
    if suggestion:
        return re.sub(SLOT,lambda m:labels[int(m[0][1:-1])-1],suggestion)


def _phrase(part, values):
    """Return a masked rendering or None if the normal model should decide."""
    stem=part.rstrip('.!?:')
    stop={'!':'！','?':'？','.':'。',':':'：'}.get(part[-1:],'')
    low=stem.casefold()
    if low=='use {1} {2}' and values['{2}']=='连字':
        return '使用 {1} 的{2}功能'+stop
    if low=='this game {1} uses {2} {3} {4}' and values['{3}']=='端口':
        return '此游戏{1}使用 {2} {3} {4}'+stop
    if low=='a {1} {2} for {3}' and values['{2}'] in ('程序库','框架','工具','软件库'):
        return '用于{3}的 {1} {2}'+stop
    if low=='learn more about {1} to {2}' and values['{1}']=='参与贡献':
        return '了解如何在 {2} 项目中{1}'+stop
    if low=='this section is only relevant for people who want to {1} to {2}' and values['{1}']=='参与贡献':
        return '本节仅供想在 {2} 项目中{1}的读者参考'+stop
    if low=='to {1}, please read our {2}' and values['{1}']=='参与贡献':
        return '{1}前，请先阅读我们的{2}'+stop
    if low=='{1} since {2}' and values['{1}']=='免费开源的' and re.fullmatch(r'\d{4}',values['{2}']):
        return '自 {2} 年起就一直是{1}'+stop
    if low=='{1} a {2} {3} from a {4} {5}' and values['{1}']=='编译':
        return '从{4} {5} {1}出{2}{3}'+stop
    if low in SHORT:
        return SHORT[low]+stop
    if values.get('{1}')=='免费开源的' and low.startswith('a {1} {2} for '):
        match=re.fullmatch(r'a \{1\} \{2\} for ('+LIST+r')',low)
        if match:
            platforms=match[1].replace(', and ',' 和 ').replace(' and ',' 和 ').replace(', ','、')
            return '一款适用于 '+platforms+' 的{1}{2}'+stop
    if low=='a fast {1}' and values.get('{1}')=='终端模拟器':
        return '一款快速的{1}'+stop
    # Contextual terms are already masked. Guard short constructions by
    # their actual sense so a code span or an unrelated noun cannot match.
    if low=='{1} is a {2} {3} first {4}' and values['{3}']=='弹簧物理模拟':
        return '{1} 是一款以{3}为核心的{2}{4}'+stop
    if low in ('{1} is an {2} {3}','{1} is a {2} {3}') and values['{2}']=='易用的':
        return '{1} 是一款{2}{3}'+stop
    if low=='left: {1} as rendered in {2}' and values['{1}']=='连字':
        return '左侧是 {2} 的{1}效果'+stop
    if low=='right: same character sequences without {1}' and values['{1}']=='连字':
        return '右侧是同一组字符未启用{1}时的效果'+stop
    if low=='{1} is not only about {2}':
        return '{1} 的特点不仅限于{2}'+stop
    if low=='{1} is available as a standalone download, and is also bundled in all {2} {3}' and values['{3}']=='IDEs':
        return '{1} 可单独下载，也随所有 {2} {3} 一同提供'+stop
    if low=='{1} both the {2} and {3} to the {4}, by running the command {5}' and values['{1}']=='推送':
        return '运行命令 {5}，将{2}和{3}一并{1}到{4}'+stop
    if low=='note: it may {1} other local {2} as well, be careful' and values['{1}']=='推送':
        return '注意，此操作可能会同时{1}其他本地{2}，请谨慎操作'+stop
    if low=='let the {1} build the {2} and {3} and verify both get uploaded to the {4} ({5})':
        return '让 {1} 构建 {2}和{3}，并确认两者都已上传到 {4}（{5}）'+stop
    if low=='if you want to use the {1}, you can {2} via {3}' and values['{2}']=='全局安装':
        return '如需使用 {1}，可以通过 {3} {2}'+stop
    if low=='the minimal, {1}, and infinitely customizable {2} for any {3}' and values['{2}']=='提示符':
        return '适用于各种 {3}，是一款简洁、{1}{2}，支持高度自定义'+stop
    if low=='when using {1} as a dependency in your own app, use {2} {3} or a newer supported {4}':
        return '将 {1} 作为应用依赖项时，请使用 {2} {3} 或受支持的更高版本（{4}）'+stop
    if low=='as an {1} _ affiliate, {2} requires {3} _ version {4} or later':
        return '{2} 是 {1} 的关联项目，需要 {3} {4} 或更高版本'+stop
    if low=='{1} is the ultimate {2} for travellers, tourists, hikers, and cyclists' and values['{2}']=='配套应用':
        return '{1} 是一款适合旅行、观光、徒步和骑行的{2}'+stop
    if low=='audio {1} playback and {2} ({3}-only)':
        return '音频 {1} 播放和{2}（仅限 {3}）'+stop
    if low=='{1} is a {2} for the {3} software {4} __ with a focus on features and usability':
        return '{1} 是为{3}软件 {4} 开发的{2}，兼顾功能和易用性'+stop
    if low=='{1} is currently {2}' and values['{2}']=='无人维护':
        return '{1}目前{2}'+stop
    if low=='{1} is an {2} of the {3} game {4}' and values['{2}']=='开源移植版':
        return '{1} 是 {3} 游戏 {4} 的{2}'+stop
    if low=='{1} lets you create {2} collaborative {3}':
        return '使用 {1} 可{2}协作编写{3}'+stop
    if low=='learn more about the following {1} with {2}' and values['{1}']=='应用场景':
        return '了解 {2} 的以下{1}'+stop
    if low=='all features and example {1} {2}' and values['{1}']=='应用场景':
        return '全部功能与{1}示例 {2}'+stop
    if low=='read through our {1} before you {2}' and values['{2}']=='参与贡献':
        return '{2}前，请先阅读我们的{1}'+stop
    if low=='we welcome {1}' and values['{1}']=='贡献':
        return '欢迎参与项目{1}'+stop
    if low=='please do not provide {1} to this {2} without coordination':
        return '请勿在未经协调的情况下授予此{2}的{1}'+stop
    if low=='no {1} key required, {2} supported, no ads, no tracking, not even {3}':
        return '无需 {1} 密钥，支持 {2}，无广告、无跟踪，甚至不使用 {3}'+stop
    if low=='convert positions between the {1}, {2}, and {3} {4}' and values['{4}']=='坐标系':
        return '在{1}、{2}和{3}{4}之间转换位置坐标'+stop
    if low=='track {1}, equipment use and setup your own metadata to track' and values['{1}']=='身体测量数据':
        return '记录{1}和器材使用情况，也可自定义要跟踪的数据字段'+stop
    if low=='this is the official {1} for the source and the {2} of {3}':
        return '这里是 {3} 的官方{1}，提供源代码和{2}'+stop
    if low=='add {1} for a {2}':
        return '如需{2}，请添加 {1}'+stop
    if low=='{1} {2} written in {3} designed to run on {4} data':
        return '用 {3} 编写的{1}{2}，专为处理 {4} 数据而设计'+stop
    if low=='{1} ({2}) - {3}' and values['{1}'].lower() in ('winget','homebrew','scoop','chocolatey'):
        return '在 {2} 上使用 {1} 安装：{3}'+stop
    if low=='use {1}’s open-source visual editor to connect models, tools, and data' or low=="use {1}'s open-source visual editor to connect models, tools, and data":
        return '使用 {1} 的开源可视化编辑器连接模型、工具和数据'+stop
    if low=='if you do not have your own server, consider the {1} cloud "{2}" solution' and values['{2}']=='开箱即用的':
        return '如果没有自己的服务器，可以考虑{2} {1} Cloud 方案'+stop
    if low=='{1} {2} ({3} minimum): application and {4} framework':
        return '{1} {2}（最低版本为 {3}）：应用和 {4} 框架'+stop
    if low=='{1} free & open source – licensed under {2} or later':
        return '{1} 免费开源，采用 {2} 或更高版本的许可证'+stop
    if low=='{1}, rendered as a {2} {3}' and values['{1}']=='乐谱排版':
        return '以{2} {3} 提供{1}能力'+stop
    if low=='{1} is a new markup-based {2} that is designed to be as powerful as {3} while being much easier to learn and use':
        return '{1} 是一款基于标记语言的新型{2}，目标是提供与 {3} 同样强大的功能，同时更易学习和使用'+stop
    if low=='{1} - star us on {2} - it really helps us a lot':
        return '{1} 在 {2} 上给我们加星，这对我们很有帮助'+stop
    if low=='{1} - become our sponsor - support our work and receive awesome perks':
        return '{1} 成为赞助者，支持我们的工作并获得专属福利'+stop
    if low=='{1} both the {2} and {3} to the {4}' and values['{1}']=='推送':
        return '将{2}和{3}一并{1}到{4}'+stop
    if low=='{1} is a {2} of {3}' and values['{2}'] in ('派生版本','开源移植版'):
        return '{1} 是 {3} 的{2}'+stop
    if low in ('we do not accept external {1}',"we don't accept external {1}") and values.get('{1}')=='合并请求':
        return '我们不接受外部提交的{1}'+stop
    if low in ('{1} - a fast, {2}, {3} {4}','{1} – a fast, {2}, {3} {4}') and values.get('{2}')=='跨平台':
        return '{1} 是一款快速的{2} {3} {4}'+stop
    if low=='see the developers handbook – building {1} for {2}' and values.get('{2}')=='构建说明':
        return '有关{2}，请参阅开发者手册中的“构建 {1}”一节'+stop
    if low=='{1} - a {2} trusted and chosen by hundreds of thousands of users':
        return '{1} 是一款深受数十万用户信赖和喜爱的{2}'+stop
    if low=='{1} is a new kind of musical instrument':
        return '{1} 是一种新型乐器'+stop
    if low=='the {1} is for reporting bugs, not for asking questions' and values.get('{1}')=='缺陷跟踪系统':
        return '{1}用于报告问题，请勿在这里提问'+stop
    if low=='{1} {2} support' and values.get('{1}')=='跨平台':
        return '支持{1}使用 {2}'+stop
    if values.get('{1}')=='在生产环境中':
        if low in ('do not use this version {1}','please do not use this version {1}'):
            return '请勿{1}使用此版本'+stop
        if low in ('do not use this {1}','please do not use this {1}','do not use {1}','do not use it {1}'):
            return '请勿{1}使用'+stop
    if low in ('this project is {1}','the project is {1}') and values.get('{1}')=='已弃用':
        return '本项目{1}'+stop
    if (values.get('{1}')=='个人使用' and
            re.fullmatch(r'(?:(?:the|this) (?:app|tool|software|product|project|version) is )?free (?:for \{1\} only|only for \{1\})',low)):
        return '仅限{1}时免费'+stop
    if low=='open the app and {1} with your {2} account' and values.get('{1}')=='登录':
        return '打开应用，然后使用 {2} 账号{1}'+stop
    if low in ('a fast, lightweight and {1} {2}','a fast, lightweight, and {1} {2}') and values.get('{1}')=='注重隐私':
        return '一款快速、轻量、{1}的{2}'+stop
    if low=='a {1}, open-source, and lightweight {2}' and values.get('{1}')=='跨平台':
        return '一款{1}的轻量级开源{2}'+stop
    if low=='an open-source {1} alternative to {2}' and values.get('{1}')=='本地优先的':
        return '一款{1}开源工具，可替代 {2}'+stop
    if low=='{1} required' and values.get('{1}')=='无依赖项':
        return '{1}'+stop
    if low in ('{1} only','for {1} only') and values.get('{1}')=='个人使用':
        return '仅限{1}'+stop
    if low=='the free version does not support {1}' and values.get('{1}')=='商业用途':
        return '免费版不支持{1}'+stop
    if low in ('{1} is prohibited','{1} is not allowed','no {1}') and values.get('{1}')=='商业用途':
        return '禁止用于{1}'+stop
    if low in ('{1} is allowed','{1} is permitted') and values.get('{1}')=='商业用途':
        return '允许用于{1}'+stop
    if low=='{1} by using a {2} {3}' and values.get('{1}')=='自行部署' and values.get('{3}')=='镜像':
        return '使用 {2} {3}即可{1}'+stop
    if low=='it {1} on {2} and {3}' and values.get('{1}')=='开箱即用':
        return '在 {2} 和 {3} 上{1}'+stop
    if low=='{1} with your email or {2} with {3}' and values.get('{1}')=='注册' and values.get('{2}')=='登录':
        return '用邮箱{1}，或使用 {3} 账号{2}'+stop
    if low=='a {1} alternative to {2}' and values.get('{1}')=='免费开源的':
        return '一款{1} {2} 替代工具'+stop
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
