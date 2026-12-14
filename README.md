# Repo Stroll · 逛逛 GitHub

**挑一个感兴趣的领域，逛到喜欢的作品，顺便读懂一段英文 README。**

[下载 Windows x64 便携版](https://github.com/yutian0108/repo-stroll/releases/latest/download/RepoStroll-Windows-x64.zip) · [版本历史](https://github.com/yutian0108/repo-stroll/tags)

A Windows app for exploring public GitHub projects and learning English from their READMEs. Browse without signing in, reveal translations sentence by sentence, and review vocabulary in its original context.

![多元发现首页](docs/home.png)

## 试试从一个设计项目出发

1. 按 **/** 输入「设计」或「摄影」，进入分区。也可以直接按 **R** 随机逛，按 **Q** 回到上一项。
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
| / | 搜索项目或领域 |
| Ctrl + Enter | 在搜索框中直接搜索 GitHub |
| E | 进入或退出专注阅读 |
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
work\venv\Scripts\python.exe -X utf8 tests\interests.py
work\venv\Scripts\python.exe -X utf8 tests\zones.py
work\venv\Scripts\python.exe -X utf8 tests\stream.py
```

## 隐私、来源与限制

- 使用 GitHub 的公开数据。在线搜索与预读会向 GitHub 发送相关查询、主题和仓库名称。未登录访问可能遇到限流，等待期间可浏览内置内容或已有缓存。
- 中英翻译和词典查询在本机处理，不需要第三方翻译密钥。README 仅展示适合阅读的节选。机译可能误解术语，请对照原文，完整说明以原仓库为准。
- 收藏、笔记、设置和最近足迹保存在 `%LOCALAPPDATA%\GuangGuangGitHub`。推荐偏好、生词、随机浏览路径与部分缓存位于当前浏览器的本地存储。切换浏览器或设备前请先导出生词和收藏。
- 本地收藏不会改变你的 GitHub 星标。没有后台定时任务。
- 这是独立项目，与 GitHub 官方无隶属关系。项目简介及 README 内容来自相应仓库。模型、词典、图标、字体等组件的来源和许可见 [第三方说明](web/credits.txt)。
