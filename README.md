# Repo Stroll · 逛逛 GitHub

**从兴趣出发逛开源作品，先看效果，再选在线体验或下载成品。还可以顺手读懂一段英文 README。**

[下载 Windows x64 便携版](https://github.com/yutian0108/repo-stroll/releases/latest/download/RepoStroll-Windows-x64.zip) · [使用图解](docs/README.md) · [版本历史](https://github.com/yutian0108/repo-stroll/releases)

A Windows app for exploring public GitHub projects and learning English from their READMEs. Preview screenshots, try web demos and find desktop builds for your platform. Browse without signing in, reveal translations sentence by sentence, and review vocabulary in context.

## v1.4.2 · 在上下文里读懂术语

同一个词在不同项目中常有不同的意思。阅读英文 README 时，点击单词即可查看英汉释义。遇到 “This game port uses TCP port 8080.” 这样的句子，前一个 `port` 指游戏移植版，后一个指网络端口。

- 改进字体排印、摄影、记账、天文、地图、游戏等领域的中文译法。例如字体中的 `ligatures` 指连字，`double-entry bookkeeping` 指复式记账。
- 改进命令与后续说明的分界，保留用分隔号排在一行的离线能力、账号要求等信息。
- [查看跨领域翻译测试和仍需核对的情况](docs/translation-checks.md)。旧版机译缓存将自动失效，收藏和生词本会保留。

## v1.4.1 · 核对简介和 README 译文

简介旁会标明「作者中文」「中文导读」「校对译文」或「本机翻译」。需要核对时点击「查看原文」。中文简介里的框架名和工具名会尽量保持原样。

- 改进项目状态、部署、版本要求和授权限制的译法。例如 `deprecated` 表示「已弃用」，`Docker image` 在部署说明里表示「Docker 镜像」。
- 核对平台、否定词、版本范围和复制方向。日语与西班牙语等经英语中转时，每一步都会检查受保护的名称和数字，并检查常见的否定和限定条件。未通过检查的译文会重试或保留原文。
- 旧版机译缓存会自动失效。检查无法保证语义完全正确，涉及授权、兼容性或安装操作时请核对项目原文。

## 切换界面和阅读语言

点右上角的齿轮，在 **界面与翻译 · Language** 中选简体中文、English、日本語 或 Español。设置会保存在本机，项目简介和 README 使用同一种目标语言。点击「查看原文」可核对简介，README 支持双语、原文和译文。生词本使用的词典仍提供英汉释义。

Choose **Settings → Language** for the interface, project descriptions and README excerpts. The interface switches immediately. If a local translation pack is needed, the original stays readable while the download finishes.

- 中文简介里的项目名和框架名会尽量保留原样。例如 `litemall = Spring Boot后端` 和 `基于springboot cloud构建`，中文模式下直接显示原文。不同语言分开缓存，旧版机译不会覆盖原文。
- 英文转中文的模型已随应用打包。切换到英文会按需下载中文转英文的模型，约 75 MB。选择日语或西班牙语还会分别下载约 121 MB 或 88 MB 的模型。阅读日语或西班牙语原文时，可以在「其他原文语言」中安装对应的输入语言包。
- 语言包来自 [Argos 软件包索引](https://github.com/argosopentech/argospm-index)，通过 SHA-256 校验后保存在 `%LOCALAPPDATA%\GuangGuangGitHub\languages`。下载请求不含简介、README 或个人笔记。下载中断可在设置中重试，安装后翻译可离线运行。
- 自动识别短句可能出错，非英语之间的翻译会经英语中转。机译和自动检查仍有局限，重要信息请核对原文。

## 回车直接搜索 GitHub

按 **/**，输入「前端」，按 **Enter** 直接搜索 GitHub。想进分区、按用途找工具或打开具体仓库，可以点击对应建议，也可以按 **↓** 选中再回车。在线查询没有结果或网络异常时，可手动查看本地匹配。

![输入关键词后默认在 GitHub 搜索](docs/enter.png)

双语简介里，英文有时会单独写明系统要求或使用范围。遇到「仅限个人使用」「仅支持 Windows」等情况，程序会尽量把这些补充信息和中文简介一起显示。

阅读 README 时，文件名、配置参数和快捷键会尽量按原样保留。自动检查也会留意常见的数量上下限，以及复制、重命名等操作的方向。遇到重要限制请对照原文。

## v1.3.1 · 更准确地读懂项目说明

翻译时会把项目名、代码、命令、版本条件和数值单位放在一起核对。例如，看到「需要 Python 3.10 或更高版本」或「以 60 fps 录制 4K 视频」时，可以直接对照原文中的环境要求和参数。

程序会检查漏掉的名称、变化的数字、无来源的英文和部分否定句。可疑句子会自动重译，仍未通过检查的句子保留原文。整个过程在本机完成，无需配置。检查只能发现部分错误，遇到安装要求或重要限制，请点「查看原文」核对。

## v1.3 · 贴链接，读项目

复制一个公开仓库的网址，按 **/** 粘贴，点击「直接打开仓库」下的项目。也可以直接输入 `excalidraw/excalidraw`。从文件、Issue 或发布页复制的常见链接也能打开对应的仓库概览。按 **Esc** 退出，原来的浏览位置还在。

![直接打开仓库](docs/direct.png)

- **想试用**，点卡片上带 ↗ 的「在线体验」或「看演示」，直接打开对应网站。点项目名仍然可以查看介绍和 README。
- **想找回刚才看过的项目**，点空搜索框。开启足迹时，这里最多列出最近看过的三个项目。
- **读中文简介**，遇到明确分隔的双语介绍时优先显示作者写的中文，点「查看原文」可对照。程序会尽量保留表情、版本号、命令和带数字的接口名。机翻仍可能出错。
- **快速翻看**，已缓存的头像优先显示。未缓存的头像按可见位置分批并发加载，当前详情优先。网络慢时会先显示首字母。

## v1.2 · 说说想做什么

按 **/** 输入「不用安装，在线画流程图」，选择「按用途找项目」里的「画流程图」。第一张卡片会告诉你适合用它做什么，点击 **在线体验** 就能开始画。

![按用途找项目，直接打开在线工具](docs/needs.png)

也可以试试「新手想剪视频」「手机和电脑互传文件」「我想找 Notion 的替代品」。拿不准时，点 **对比** 就能直接比较前两个或前三个项目。需要调整条件再打开 **筛选**。

这个入口用本地词组、用途规则和人工选介匹配 48 类任务。选择用途后通过主题词向 GitHub 补充项目。直接按回车会用输入的关键词在线搜索。价格、兼容性和登录要求请以作者说明为准。

## v1.1 · 先试试，再决定要不要安装

- **想马上玩起来**，进「宝藏库 → 打开即用」，点开 Excalidraw 的「在线体验」。115 个手选项目都标了上手方式，其中 34 个有在线入口。有些网站需要登录。
- **想先看效果**，打开 Gyroflow，点击截图放大，用左右键看防抖对比动图。多图支持并排查看。部分项目提供官网预览或作者演示视频。
- **想装到电脑上**，打开 PowerToys，点「下载成品」。默认按本机系统和处理器筛选，可以切换平台或选择全部架构。没找到合适的文件时，可以查看官网或仓库发行页。

![按上手方式筛选作品](docs/collection.png)

联网发现的项目会按仓库主题和 README 线索推断上手方式。信息不足会标为「暂未确认」。例如 Immich 可以体验公开演示，日常管理自己的照片仍需要配置服务。

## 试试从一个设计项目出发

1. 按 **/** 输入「设计」或「摄影」，点击相关分区。也可以直接按 **R** 随机逛，按 **Q** 回到上一项。
2. 打开 Penpot 一类的设计工具，点 **多看同类**。如果当前项目池有合适的作品，会立刻给出最多三项，列出共同主题和项目简介。
3. 按 **E** 进入专注阅读，选 **原文**。遇到不确定的句子，只点那一行的 **看译文**。也可以直接切换双语对照。
4. 点单词或划选短语，连同出处、原句一起收入生词本。点 **本篇复习**，在原句里回忆这些词，完成后接着读。

![逐句展开译文和本篇复习](docs/read.png)

## 推荐如何变化

设计、音乐、摄影、游戏、科学、阅读、创意编程、生活效率与开发工具轮换出现。AI 有独立分区。也能搜索其他关键词，让应用从 GitHub 补充匹配的公开仓库。

随机浏览会优先考虑未看过的项目，并结合最近更新、说明文档、许可、主页与社区关注度选择候选。它保留了一部分探索小项目的机会。偏好只来自你主动点击的按钮。

- **多看同类** 提高相似主题的优先级，保留跨领域轮换。没有可用主题时不会显示这个按钮。
- **不感兴趣** 从随机推荐、今日精选和多元发现中隐藏项目，仍可主动搜索或从足迹、收藏中打开。
- 在 **偏好设置 → 推荐偏好** 可以逐条撤销。收藏和偏好彼此独立。

![项目详情和接着逛](docs/feed.png)

## Windows 使用

直接使用请下载 **RepoStroll-Windows-x64.zip**。发行页的 “Source code” 压缩包供开发者使用。

先完整解压便携包，再双击 **逛逛GitHub.exe**。请保留同目录的 `_internal` 文件夹。程序会启动仅监听本机回环地址的服务，用 Edge、Chrome 或默认浏览器显示界面。

| 按键 | 操作 |
|---|---|
| R / Q | 向前随机逛 / 沿原路返回 |
| J / K | 按列表顺序前进 / 后退 |
| / | 搜索项目或领域，也能粘贴仓库网址 |
| Enter | 搜索 GitHub。已识别的仓库链接使用作者名和仓库名 |
| ↑ ↓ 再按 Enter | 打开选中的分区、用途或项目 |
| E | 进入或退出专注阅读 |
| ← / → | 在放大预览中切换图片 |
| S | 收藏或取消收藏 |
| Esc | 关闭查词卡、退出专注阅读或关闭详情 |

## 从源码运行

使用 Windows x64、64 位 Python 3.13。在项目根目录打开 PowerShell，依次运行以下命令。

```powershell
py -3.13 -m venv work\venv
work\venv\Scripts\python.exe -m pip install -r requirements.txt
work\venv\Scripts\python.exe -X utf8 tools\prepare_reader.py
work\venv\Scripts\python.exe -X utf8 app.py
```

准备脚本从 PyPI 和 Argos 下载指定版本的 CTranslate2 与英中模型，校验 SHA-256 后提取所需文件，建立本地词典索引并打包前端。首次下载约 94 MB。已有下载文件可放入 `work/downloads`，文件名分别为 `runtime.zip` 和 `model.zip`。

修改前端源码后，运行 `work\venv\Scripts\python.exe tools\bundle.py` 并刷新窗口。要构建桌面包，完成准备后运行 `./tools/build.ps1`，输出在 `work/built/逛逛GitHub`。

### 在隔离环境验证

安装 Edge 和 Playwright Python 包后，在第一个终端启动独立的测试服务。

```powershell
work\venv\Scripts\python.exe -m pip install playwright
$env:GUANG_HOME = Join-Path (Get-Location) "work\test-profile"
work\venv\Scripts\python.exe app.py --headless --port 43847
```

在第二个终端依次执行浏览器测试。

```powershell
$env:TEST_URL = "http://127.0.0.1:43847/"
work\venv\Scripts\python.exe -X utf8 -m unittest discover -s tests
work\venv\Scripts\python.exe -X utf8 tests\experience.py
work\venv\Scripts\python.exe -X utf8 tests\locales.py
work\venv\Scripts\python.exe -X utf8 tests\search.py
work\venv\Scripts\python.exe -X utf8 tests\needs.py
work\venv\Scripts\python.exe -X utf8 tests\guide_ui.py
work\venv\Scripts\python.exe -X utf8 tests\interests.py
work\venv\Scripts\python.exe -X utf8 tests\zones.py
work\venv\Scripts\python.exe -X utf8 tests\stream.py
```

## 隐私、来源与限制

- 识别仓库链接在本机完成。确认打开后，只按公开仓库名读取项目概览和默认分支的 README。尚未支持私有仓库。头像来自 GitHub，缓存在本机，同一作者的项目共用一份。离线时未缓存的头像使用首字母。

- 打开详情后按需读取 GitHub 托管的 README 图片，单图最多 10 MB，本地图片缓存上限 64 MB。点击「官网预览」才会读取对应官网的预设图片。图片和视频由原项目提供，可能失效或随版本变化。
- 点击「查找成品」或「下载成品」会查询 GitHub 最新正式发行版。文件用途与架构根据名称推断，可能漏掉命名特殊的包。外部链接由浏览器打开，不会自动运行文件。请核对作者、来源、系统要求和许可。

- 使用 GitHub 的公开数据。在线搜索与预读会向 GitHub 发送相关查询、主题和仓库名称。未登录访问可能遇到限流，等待期间可浏览内置内容或已有缓存。
- 翻译和词典查询在本机处理，不需要第三方翻译密钥。README 仅展示适合阅读的节选。机译可能误解术语，请对照原文，完整说明以原仓库为准。
- 收藏、笔记、设置和最近足迹保存在 `%LOCALAPPDATA%\GuangGuangGitHub`。推荐偏好、生词、随机浏览路径与部分缓存位于当前浏览器的本地存储。切换浏览器或设备前请先导出生词和收藏。
- 本地收藏不会改变你的 GitHub 星标。没有后台定时任务。
- 这是独立项目，与 GitHub 官方无隶属关系。项目简介及 README 内容来自相应仓库。模型、词典、图标、字体等组件的来源和许可见 [第三方说明](web/credits.txt)。
