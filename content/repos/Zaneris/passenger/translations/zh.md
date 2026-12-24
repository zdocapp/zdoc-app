# Passenger

**调试器、性能分析器与 Hot Reload 内置其中。** 这是一款面向 C# 和 .NET 的免费 IDE：可以从任意断点回退到导致该断点的过程，查看每一行的取值，在程序运行时修改代码，看清时间和内存都消耗在哪里，查询并编辑数据库，边输入边预览 XAML 的成形过程，调试 compose 文件或 Aspire 应用中的每一个服务。你的编码智能体同样可以使用这一切。它基于 .NET 11 构建，能够读取 C# 15，并按代码原样单步运行时异步（[.NET 11 与 C# 15](#net-11-and-c-15)）。基于 MIT 协议免费开源，支持 Windows、macOS 和 Linux（[安装](#installing)），提供英语及另外十种语言（[你的语言](#in-your-language)）。

<p align="center">
  <a href="https://passenger-ide.net">官网</a> •
  <a href="https://passenger-ide.net/#download">下载</a> •
  <a href="docs/release-notes/0.5.9.md">0.5.9 新特性</a> •
  <a href="#what-it-does">功能一览</a> •
  <a href="#installing">安装</a> •
  <a href="#your-coding-agent-using-the-ide-as-you-do">你的编码智能体</a> •
  <a href="#building">构建</a> •
  <a href="CONTRIBUTING.md">参与贡献</a>
</p>

<p align="center">
  <a href="https://www.star-history.com/zaneris/passenger">
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank"><img alt="Star History：GitHub 顶级仓库，全球排名" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank&theme=dark"></picture>
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending"><img alt="Star History：GitHub 当日趋势仓库" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending&theme=dark"></picture>
  </a>
</p>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/step-back-light.webp">
  <img src="site/images/step-back-dark.webp" alt="Passenger 在一个 C# 方法中因未处理异常而停下：抛出异常的代码行下方是异常卡片，包含异常消息、Step Back to the Call That Threw（回退到抛出该异常的调用）及其堆栈跟踪；其下方是调试窗口的时间线，列出该方法记录的三次调用及其参数和结果，旁边是调用帧与各变量的取值">
</picture>

这类工具通常只能在付费 IDE 或插件中找到。而在 Passenger 中，它们是 IDE 自带的一部分，基于 MIT 协议免费开源，工作项目和个人项目均可使用，且无需账号、许可证密钥或遥测：

- **回退调试（Step Back），首个会话即可使用：** 你调试的每个程序都会在运行过程中被记录；因此从任意断点（包括未处理异常）出发，你都可以带着取值回退到导致该断点的各个调用，并查看前方哪些代码不会执行。
- **支持 Hot Reload 的调试器：** 你的修改会被置入正在运行的程序，可查看方法返回过的值，支持 Smart Step Into、不会中断程序的快照点（snapshot point）、反编译库，以及同时调试多个程序。
- **CPU 与内存性能分析：** 调用树、火焰图，以及堆快照对比。
- **面向数据库的 DB Deck：** SQLite、PostgreSQL、SQL Server、MySQL、MongoDB、Redis、DynamoDB、Azure 与 AWS 的数据库等，均可浏览、基于实时 schema 补全查询，并在单事务中编辑。
- **设计器与实时树：** Windows 上有由 Windows Forms 自身绘制的窗体设计器；边输入边预览 Avalonia、WPF 和 .NET MAUI 的 XAML；正在运行应用的 Live Visual Tree（WinUI 同样支持），以及 XAML Hot Reload。
- **覆盖率与持续测试：** 测试运行覆盖到的行和分支会标记在装订线上；保存时会重跑本次修改所触及的测试。
- **可供 AI 智能体驱动的 IDE：** Claude Code、Codex、GitHub Copilot、Antigravity 或任何 MCP 智能体都可通过 Passenger 构建、测试、调试和性能分析，并试运行它所构建的应用或游戏。
- **实时请求及其 SQL：** 标记 N+1 问题；**EF Core 迁移**会先修复那些会阻断 `dotnet ef` 的问题。
- **容器内与 Aspire 下调试：** compose 文件、Dockerfile 或 AppHost 中的每个 .NET 服务，都在其运行位置被调试、热重载和性能分析，并以图表呈现 Aspire 的指标。
- **Blazor WebAssembly 在浏览器中调试：** 与服务端代码并排，Hot Reload 保持页面在线。
- **失败测试，图示呈现：** 一个失败的 Avalonia 无头测试（xUnit v3）会附带每个窗口当时的截图；Unit Tests 窗口可运行 xUnit、NUnit、MSTest 和 TUnit，以及 Godot 的 GdUnit4、GUT 和 GoDotTest。
- **本地历史与三方合并：** 保留 Passenger 见过的每个文件版本，并合并 Git 冲突。
- **Godot 4 游戏（C# 与 GDScript）：** 游戏可运行、调试、性能分析和 Hot Reload；其 C# 会与场景核对，GDScript 和着色器按 Godot 的方式解析，运行中游戏的场景树与取值显示在代码旁。

从 Visual Studio 转来？默认采用 VS 键位；VS Code 和 IntelliJ IDEA 的键位在设置中即可切换，各自与 Rider 的键位一致。在 Mac 上——Visual Studio for Mac 已于 2024 年 8 月退役——Passenger 是一款完整的 .NET IDE，原生运行于 Apple Silicon 和 Intel Mac。

后续规划见 [milestones](https://github.com/Zaneris/passenger/milestones)，其中正在推进的是当前版本。本文截图来自提交到本仓库的示例项目，并按系统的浅色或深色模式显示。

## What it does

### .NET 11 and C# 15

Passenger 基于 .NET 11 构建，并携带自己的一份 .NET 11 副本运行；你的项目可以面向 .NET 8 或更高版本。C# 15 按 C# 15 的方式解析：union 在声明处着色，并在调试器中按其持有的值显示；集合表达式的 `with(…)` 参数可正常构建而不出现预览错误；项目文件可补全 `net11.0` 和 `LangVersion` 15。用 .NET 11 运行时编译的异步代码可按你编写的样子单步：对 `await` 执行 Step Over 时，一旦该方法继续执行（无论切换到哪个线程）就停在其下一行；Step Out 则停在等待它的调用方，并显示该方法返回的值。实时指标、Requests 窗口和智能体遥测从程序启动起即可读取；针对较旧版本的程序，会先让其运行几秒，再通过内存快照读取堆。Hot Reload 模式下，被调试 Web 应用已打开的页面会经由 .NET 11 SDK 的浏览器刷新跟随你的修改；Migrations 窗口使用 `.config/dotnet-ef.json` 所命名的默认项运行 EF Core 11 的 `dotnet ef`；面向 .NET 10 和 .NET 11 构建的项目会在各自版本下运行测试。打开缺少 SDK 的 .NET 11 项目时，Passenger 会指出所需的 SDK，并在你安装后立即启用它。

### 调试

你调试的每个程序都会在运行时被记录，无需手动开启：在任意断点（包括未处理异常）处，Step Back 和 Step Forward 可遍历你的代码发起的调用，连同参数、返回值和异常；异步方法会跨线程跟踪，Timeline 列出当前所在方法的每一次调用。记录器运行在你的程序内部，不会中断任何东西，每次记录约花费 0.27 µs；如果连这点开销也需要考量，可在 Settings 中关闭（[记录内容与开销](docs/breakpoints.md#recorded-calls)）。在每个断点处，编辑器会把取值表明不会执行的前方代码置灰，并显示其局部变量将取到的值（异步方法同样如此）；快照点可在某一行捕获运行中程序的堆栈和取值，而不中断程序。

Passenger 自带调试器（源自 SharpDbg 和 ICorDebugSharp，基于 ICorDebug）：支持带条件、命中次数和日志消息的断点、异常断点、异步代码单步（包括 .NET 11 的运行时异步）、Smart Step Into、方法返回过的值、Run to Cursor 和 Set Next Statement、监视与求值，以及每行代码所用取值的后置标注。多个程序可同时调试，各自位于独立标签页。无符号库中的帧会显示其反编译后的代码。数据断点在 Windows x64（运行时支持的平台）上可用。

调试时修改代码，Hot Reload 会将其置入暂停或运行中的程序。无法应用的修改会连同原因列在 Problems 中，默认情况下程序会重启以采纳该修改。不挂调试器时，Hot Reload 在 `dotnet watch` 下运行。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/debugger-light.webp">
  <img src="site/images/debugger-dark.webp" alt="在断点处停下：代码行之后显示各取值，调试窗口中是调用帧和变量">
</picture>

Run | Attach to Process（Ctrl+Alt+P，Mac 上为 ⌘⌥P）列出本机及所有运行中容器内的 .NET 程序，并调试你所选的那一个，如同 Passenger 启动了它；Reattach to Process（Alt+Shift+P）会再次附加到上一个程序。在 Mac 上无需任何额外配置：不需要 Developer Tools 访问权限、不需要调试器 entitlement，也不需要签名。调试器通过临时文件夹中的管道连接到程序运行时，因此程序必须以你的身份、使用你的 `TMPDIR` 运行，且 `DOTNET_EnableDiagnostics` 不能设为 0。.NET Framework 和 Mono 不在 Passenger 的支持范围内。

Blazor Web App 的 WebAssembly 组件可在浏览器中调试，方式与其服务端代码相同：断点、单步、调用帧和取值，支持 Chrome、Edge 或其他 Chromium 浏览器，经由 .NET 自带的浏览器调试代理，在 Aspire 下和容器中同样可用。配合 Hot Reload，组件的修改会立即显示；保存后的样式表无需刷新即可应用。

### 性能分析

基于运行时 EventPipe 的采样分析器，可从程序第一条指令开始，或附加到已在运行的程序：给出调用树、热点、火焰图、内存分配和垃圾回收，并可缩小到时间线上的任意区间。内存快照按类型统计堆，给出每个对象的保留大小以及使其存活的最短路径；对比两个快照可以指出哪些对象是新增的、哪些已回收、哪些仍然存活。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/profiler-light.webp">
  <img src="site/images/profiler-dark.webp" alt="一次运行的性能分析：调用树上方是时间线">
</picture>

### 设计器与 XAML

`.axaml` 文件获得与 C# 同等的辅助，来自项目自身的程序集以及 Avalonia 自带的编译器和预览器：控件、属性、值、资源、选择器和绑定路径的补全会对照 `x:DataType` 检查；XAML 编译器的错误定位到对应行；Go to Declaration 可进入 C#；可在 C# 与 XAML 之间双向重命名；支持 Extract Resource 和 Extract Style；缺失的属性、命令或转换器可从使用处生成。XAML Preview 边输入边在旁边绘制文件；XAML 工作区将文件、其预览和运行中应用的树并排布置，三者共享同一选择。保存后的 XAML 文件通过 XAML Hot Reload 到达正在运行的 Avalonia 或 WPF 应用。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/xaml-light.webp">
  <img src="site/images/xaml-dark.webp" alt="一个 Avalonia .axaml 文件，打开了 XAML 补全，XAML Preview 在编辑器旁实时绘制">
</picture>

调试 Avalonia 应用时，Live Visual Tree 按真实状态显示其控件，Properties 窗口显示你所选的控件：每个属性标注其值来源，每个样式说明为何适用或不适用；XAML 中每个绑定的值显示在对应行之后。断点可设在元素、元素的某个特性，或某属性的下一次变化上；失败的绑定会作为 Problems 中的一行出现，并附带可像异常一样中断调试器的修复建议。分析器以图表呈现 Avalonia 应用的帧；失败的 Avalonia.Headless 测试（xUnit v3）会附带每个窗口当时的截图。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/live-tree-light.webp">
  <img src="site/images/live-tree-dark.webp" alt="调试 Avalonia 应用：Live Visual Tree 显示元素详情，绑定值显示在 XAML 各行之后">
</picture>

WPF 项目在所有系统上获得相同的 XAML 辅助，绑定路径会对照设计时数据上下文检查。在 Windows 上，XAML Preview 绘制 WPF 文件；被调试 WPF 应用的 Live Visual Tree 显示每个值的来源、由哪些样式和触发器设置，并支持 Break When Value Changes 及其失败绑定。在其他系统上，WPF 或 Windows Forms 项目可构建以获得代码辅助，但会提示仅能在 Windows 上运行。

在 Windows 上，Windows Forms 窗体的设计视图显示在代码旁，由 Windows Forms 自身边输入边绘制：从 Toolbox 拖入控件、放置、锚定和停靠，编辑其属性和事件；每处更改都按 Windows Forms 自带设计器的写法写入 `.Designer.cs`，且可一步 Undo。WinUI 的 XAML 边输入边补全和检查，`{x:Bind}` 对照页面代码检查；其打包和未打包应用均可运行、调试并使用 Hot Reload。.NET MAUI 页面在所有系统上均可预览为手机、平板或桌面形态，编辑其包含的视图时会重新绘制；XAML Hot Reload 可到达运行于 Android 设备或模拟器、iOS 模拟器或 Mac 上的应用。其余内容见官网的 [designers 页面](https://passenger-ide.net/designers)。

### 容器与 Aspire

每个 compose 文件（及其 override）、每个带 Dockerfile 或向 .NET SDK 申请镜像的项目、每个 `.dcproj` 和每个 Aspire AppHost，在解决方案打开时即成为一个运行配置，其中的每个 .NET 服务都可在调试器、Hot Reload 和性能分析之下运行。Passenger 通过你自己的 `docker` 命令及其上下文所能到达的环境工作：Docker Desktop、Colima、OrbStack、Rancher Desktop、Podman 或远程引擎。默认情况下它自行构建 .NET 服务，并从各自的构建产物运行，因此代码更改无需重建镜像，Rerun 只会重启构建发生变化的服务。Debug 会让每个服务停在其启动处，并附加到其容器内部；一个服务被调试、重启或性能分析时，其他服务可继续运行。New Solution 和 New Project 会为新服务写好 Dockerfile、compose 文件或 AppHost，随时可 Run 或 Debug。

Containers 窗口列出 Compose 项目及其服务、其他所有容器、镜像、卷和网络，并显示其日志、统计、文件和详情。Dockerfile 和 compose 文件在输入时即可获得语言服务器、BuildKit 检查以及 Compose 自身解析的辅助。Publish 会发布 SDK 容器镜像，支持多个标签和平台；镜像的已知漏洞会在你要求时经由你自己的 Docker Scout 呈现。

Aspire 编排器让 Passenger 启动 AppHost 的每个项目资源。Aspire 窗口显示各资源的状态、健康状况和地址，其控制台、日志和跟踪，双向引用与等待关系，每个资源的指标图表，以及以图形式呈现的 AppHost；它所创建的容器随其运行。读取了 AppHost 从未提供的连接字符串的服务会被标记，并附带添加 `WithReference` 的修复。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/aspire-light.webp">
  <img src="site/images/aspire-dark.webp" alt="在 Passenger 中调试一个 Aspire AppHost：API 服务在断点处停下，代码行之后显示取值；每个服务有独立 Debug 标签页；Aspire 窗口列出两个正在运行的服务及 API 的详情">
</picture>

### Web 应用及其数据

Requests 窗口显示运行中 Web 应用处理的每个请求及其执行的数据库命令，附带耗时和行数，标记 N+1 或慢查询；覆盖 Run、Debug 和 Profile，以及 compose 运行或 AppHost 中的各服务：Passenger 读取 ASP.NET Core 和 EF Core 自身的事件，且仅在你查看时读取。Migrations 窗口列出每个 DbContext 的迁移以及数据库是否已应用它们，环境可选（本次运行的环境、Staging，或你手动输入的环境），并在运行前修复那些会阻断 `dotnet ef` 的问题（工具缺失、Design 包缺失、提供程序问题等）。Endpoints 窗口列出 `.http` 文件中的请求以及每个 Web 项目的路由（无需构建即可从代码读取），并可根据应用的 OpenAPI 文档发起请求。开启 Collect logs and traces 后，一次运行的 OpenTelemetry 日志和跟踪会显示在其控制台旁。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/requests-light.webp">
  <img src="site/images/requests-dark.webp" alt="Passenger 的 Requests 窗口跟踪一个 Aspire 应用运行中的 ASP.NET Core API，位于遍历植物列表的 minimal API 处理程序之下：每个 GET /plants/thirsty 请求被标记为 N+1，其重复的 SQL 查询标记为 ×6，并附带读取行数和耗时">
</picture>

### DB Deck

DB Deck 是 Passenger 的数据库工具：SQLite、PostgreSQL、SQL Server、MySQL 和 MariaDB、DuckDB、ClickHouse、Snowflake、Redshift 和 IBM Netezza、使用 Entra ID 的 Azure 数据库、使用 IAM 或 Secrets Manager 的 AWS 数据库，以及 Cosmos DB、MongoDB、Redis、DynamoDB 和 Cassandra，每种都经由 Passenger 携带的驱动连接。它能发现你的应用、其 user secrets 以及 Compose 或 Aspire 运行中已使用的连接，并仅在你要求时连接；SQLite 和 DuckDB 运行在 Passenger 内部，不会触及你打开的文件夹之外的文件。可浏览 schema、基于实时数据库补全编写 SQL、在网格中编辑行并在单事务中提交、读取执行计划、对比 schema、绘制关系图，以及通过 SSL 或 SSH 隧道连接数据库。其余内容见官网的 [DB Deck 页面](https://passenger-ide.net/databases)。

对于 Azure SQL，请选择 SQL Server，并在 Cloud sign-in 下选择 Microsoft Entra ID。Connect 和 Test Connection 会在你需要登录时打开浏览器，登录到你的服务器所属的租户，并在你完成登录后自行继续。你的登录信息保存在系统的凭据存储中，绝不会写入文件。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/db-deck-light.webp">
  <img src="site/images/db-deck-dark.webp" alt="Passenger 中的 DB Deck：API 的 SQLite 数据库从其 appsettings.json 中的连接字符串被发现，在右侧树中打开，包含 Plants 和 Waterings 表；Plants 表的行显示在编辑器标签页之间的网格中，网格工具栏提供添加、删除、筛选和提交操作">
</picture>

### Godot 4

Godot 4 游戏（C# 或纯 GDScript）可在 Godot Settings | Languages and Frameworks | Godot 指定的 Godot 或自动发现的 Godot 上运行、调试、性能分析和 Hot Reload。C# 或 GDScript 中的断点会停下游戏；保存后的脚本在游戏中重载；Run Current Scene 播放当前打开的场景，Run Another Copy 最多启动 16 个副本以支持多人游戏；在 Windows、macOS 和 Linux（X11 下）上，游戏可绘制在代码旁的窗格中。New Project 创建游戏，Publish 通过其预设导出游戏，`project.godot` 以设置页面形式打开。

游戏的 C# 会对照其场景解析：`GetNode<T>` 的路径和类型、`res://` 和 `uid://` 路径、`[Export]` 值、信号及其处理函数，以及 Godot 接受的每一类字符串（输入动作、分组、动画、自动加载、着色器参数、翻译、层级、主题项）均可补全、检查和重命名；在 Godot 不会加载场景的位置会被标记，并附带修复建议。GDScript 由 Passenger 移植的 Godot 解析器和分析器解析：给出 Godot 的警告、错误及其修复、补全、悬停提示、Find Usages、可触及 C# 和场景的重构，以及按 Godot 风格指南格式化代码；大部分操作无需启动 Godot。着色器按 Godot 编译器的方式检查，一次性列出所有错误和警告。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/gdscript-light.webp">
  <img src="site/images/gdscript-dark.webp" alt="Passenger 中的一段 GDScript，打开了代码辅助，并以 Godot 自身的措辞标记了一个 Godot 警告；此时并未运行 Godot 编辑器">
</picture>

游戏运行时，Live Visual Tree 显示其场景树和取值，可在播放过程中调整并写回场景；点击游戏画面即可选中节点；节点成员的取值显示在对应行之后，运行结束后其错误仍固定在对应行上。一次性能分析把 GDScript 函数和 Godot 帧时间与 C# 放在同一棵调用树中。GdUnit4、GUT 和 GoDotTest 测试在 Unit Tests 窗口中运行和调试。Passenger 为 Godot 编辑器提供的插件可在 Passenger 中调试 Godot 自带 Play 启动的游戏，并一步将 Passenger 变为 Godot 的脚本编辑器。其余内容见官网的 [Godot 页面](https://passenger-ide.net/godot)。

### 编辑器与 C#

基于不可变 rope 的自研文本控件：多光标、折叠、软换行、Extend Selection、实时模板、postfix 模板和 surround 模板、内嵌提示，以及独立窗口中的分屏和标签页；击键开销取决于所更改的内容，而非文件大小。C# 能力来自 Roslyn：诊断、补全、灯泡提示的快速修复、重构（Change Signature、Extract Interface、Move、Pull Members Up、Safe Delete 等）、Go to Declaration、Implementation 和 Base Symbols、Find Usages、调用层次和类型层次、反编译后的库源码；Problems 无需构建即可列出整个解决方案的问题。点击 C#、XAML 或 CSS 中颜色前的色块即可另选颜色。基于文件的程序（`dotnet run app.cs`）作为独立项目打开；解决方案筛选器（`.slnf`）仅加载其指定的项目。Vim 模式只需在设置中开启。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/editor-light.webp">
  <img src="site/images/editor-dark.webp" alt="Passenger 的 C# 编辑器：点号后打开补全，显示内嵌提示以及未提交行的更改条">
</picture>

Razor 和 Blazor 文件同时获得 C# 和 HTML 辅助；类名可从页面使用的每个样式表补全。项目文件可补全其属性、项和包版本，并显示每个属性的求值结果；Reformat Code 按你的 `.editorconfig` 排列项目文件，以及 `NuGet.config` 和其他 XML 文件。JavaScript、TypeScript、HTML、CSS、JSON、Dockerfile 和 YAML 通过 Node.js 或 Bun 上的对应语言服务器处理；项目自带的 ESLint、Prettier、Oxlint、Oxfmt 和 Biome 可按需检查、修复和格式化。Passenger 自带十三套主题，除三套外均含深色和浅色，每种主题下每个文件都有对应配色的图标。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/themes-light.webp">
  <img src="site/images/themes-dark.webp" alt="Passenger 窗口每两秒切换一套主题，标题栏中标注每套名称：Passenger、Cubicle、Harbour、Sorbet、Nocturne、Saffron、Bonbon、Ledger、Slate、Orbit、Nightjar、Moss 和 Phosphor；浅色页面依次经过 Nocturne、Slate 和 Nightjar，这三套仅有深色">
</picture>

### In your language

Passenger 除英语外还支持德语、法语、西班牙语、意大利语、巴西葡萄牙语、土耳其语、简体中文、日语、印地语和旁遮普语，跟随系统语言，或采用 Settings | General | Language 指定的语言，切换即时生效、无需重启。数字、日期、排序和搜索也跟随该语言；.NET 的常见错误信息以该语言显示。译文由机器翻译生成，在懂该语言的人审阅之前会一直如此标注，德语目前正在审阅；[docs/translating](docs/translating/README.md) 说明了如何改进译文。

### 其他功能

- **Git：** Commit 窗口、带分支图的日志、并排 diff（标记出变更的单词）、blame、可回滚更改的更改条、文件/文件夹/选区的历史、stash、三方合并解决冲突，以及使用 SSH、GPG 或 X.509 签名的提交，每种签名都显示在日志中。
- **搜索：** Search Everywhere、Go to File、Go to Symbol 和 Find Action、Find and Replace in Files、Find Usages 和 Show Usages、Recent Files 和 Recent Locations、书签以及 File Structure；按住修饰键点击，或使用鼠标专属按键，即可运行你绑定到它的任意操作。
- **构建、运行与发布：** 按 MSBuild 求值结果呈现的 Solution 视图，构建及其错误显示在 Problems 中，基于启动配置文件的运行配置，堆栈帧可链接到对应行的控制台，以及发布到文件夹、容器镜像，或通过 Aspire AppHost 自带的发布器和部署步骤发布。
- **单元测试：** xUnit、NUnit、MSTest 和 TUnit（经由 VSTest 或 Microsoft.Testing.Platform），以及 Godot 游戏的 GdUnit4、GUT 和 GoDotTest 测试；无需构建即可从代码发现，`.razor` 文件中的 bUnit 测试同样如此，任意测试均可调试，每个测试的上次结果跨重启保留；Run with Coverage 标记一次运行覆盖到的行；持续测试会在保存时重跑修改所触及的测试。
- **NuGet：** 你 `nuget.config` 中的源、已安装、更新和移除的包、中央包管理，以及带最低修复版本标记的易受攻击版本。
- **本地历史、终端、表格与预览：** Passenger 见过的每个文件版本；自带的终端模拟器；CSV、TSV、Excel、`.resx` 和 XLIFF 文件以表格呈现；图片、字体、SVG 和 HTML 文件可预览。
- **更新：** 在 Windows、macOS 和 Linux 上自动安装更新，随后展示新特性。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/git-light.webp">
  <img src="site/images/git-dark.webp" alt="Git 窗口的日志及其分支图，以及一次提交的详情">
</picture>

## Installing

[passenger-ide.net](https://passenger-ide.net/#download) 提供各系统的下载：

- **macOS：** 提供 Apple Silicon Mac 的磁盘镜像，或 Intel Mac 的镜像。将 Passenger 拖入 Applications。如需命令行工具，选择 Tools | Add the passenger-ide Command…：它会链接 `~/.local/bin/passenger-ide`，无需管理员权限；如果你的 shell PATH 中缺少 `~/.local/bin`，它会在 shell 启动文件（zsh 为 `~/.zshrc`）中添加，并在询问前说明所做更改。Tools | Remove the passenger-ide Command… 可移除该链接。也可通过 Homebrew 安装：`brew install passenger-ide`，它同样会把 `passenger-ide` 命令加入 PATH。
- **Windows：** 提供 x64 或 Arm64 安装程序，仅为你个人安装，无需管理员权限，并把 `passenger-ide` 命令加入 Path；卸载时会移除。安装后新打开的终端可找到该命令；已打开的终端仍保持启动时的 Path，因此请新开一个终端。也可通过 WinGet 安装：`winget install PassengerIDE.Passenger`，运行的是同一个安装程序。
- **Linux：** 提供 x64 或 Arm64 压缩包。解压后运行其中的 `install.sh`，可为你个人安装，或加 `--system` 为所有用户安装；后者把 `passenger-ide` 链接到 `~/.local/bin`（所有用户安装时为 `/usr/local/bin`）。其 [Linux 页面](https://passenger-ide.net/linux)列出所需的库；`install.sh` 在找不到字体时会指出你的发行版对应的字体包，并在 fontconfig 缓存未列出已安装字体时刷新缓存。
- **便携版：** Windows（x64 或 Arm64）或 macOS（Apple Silicon 或 Intel）的 zip，或 Linux 压缩包。可解压到任意位置（包括 U 盘），并在解压出的 Passenger 文件夹中创建名为 `data` 的文件夹：该副本会把设置、布局、受信任文件夹和历史保存在那里，绝不写入你自己的文件夹；有新版本时会提示，但不会自行替换。

在终端中，`passenger-ide [folder, solution or file]` 会在 Passenger 中打开它；若已有 Passenger 正在运行，则把它交给该实例。`passenger-ide . --file Program.cs --caret 12:5` 在文件夹中打开某文件的指定行。在 Git 仓库内运行 `passenger-ide --worktree NAME`，可打开位于 NAME 分支的 worktree，或位于 NAME 文件夹、由该仓库某窗口所显示解决方案的 worktree，与 Open Worktree… 的行为一致。各系统上命令相同，且永远不是 `passenger`——那是 Phusion Passenger 的命令。

由安装程序、磁盘镜像或 `install.sh` 放置的副本会自行更新，随后展示新特性。Passenger 需要：

- **.NET SDK** 用于你打开的项目（.NET 8 或更高版本），Passenger 用它构建和运行这些项目。缺少 SDK 时，Passenger 会指出缺失的是哪一个；其自身的语言服务器、项目宿主和调试器运行在携带的 .NET 上，与机器上装有什么无关；
- **Git**，用于版本控制；
- **Node.js**，或使用 Bun 的文件夹所需的 **Bun**，用于 JavaScript、TypeScript、HTML、CSS、JSON、Dockerfile 和 YAML；C#、XAML、GDScript 和着色器不需要它们；
- Godot 游戏需要 **Godot 4**（C# 对应其 .NET 构建版本），从 `GODOT`、PATH 或你的应用程序中发现，或在 Settings | Languages and Frameworks | Godot 中指定；Passenger 在 Godot 4.7 和 4.8 上测试；
- Blazor 的 WebAssembly 调试需要 **Chrome、Edge 或其他 Chromium 浏览器**；
- 容器功能需要 **运行 Linux 容器的容器引擎**（Docker Desktop、Colima、OrbStack、Rancher Desktop、Podman 或远程引擎）。


## Your coding agent, using the IDE as you do

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/agent-light.webp">
  <img src="site/images/agent-dark.webp" alt="Passenger 终端中的智能体经由 MCP 驱动正在构建的 Avalonia 应用：它在调试器下启动应用，找到 Water 按钮并点击，然后读回植物的湿度；Live Visual Tree 显示它点击的按钮当前处于聚焦状态">
</picture>

将 Claude Code、Codex、GitHub Copilot 或 Antigravity 等 AI 编码智能体连接到 Passenger 后，它通过 IDE 工作，而不仅仅是操作你的文件。它查找声明和使用位置、读取警告，并像 IDE 一样重命名、修复和格式化代码。它构建、运行和测试，设置断点、单步、读取和修改变量，应用 Hot Reload，并对一次运行做性能分析。它启动、调试和停止 compose 服务或 Aspire 资源，读取其日志、跟踪和指标；读取 Web 应用的路由和实时请求；运行 EF Core 迁移；提交、解决冲突和添加包。当程序是 Avalonia 应用、Godot 游戏，或 Windows 上的 WPF 应用时，它会像人工测试者一样查看并驱动应用，且不占用你的焦点或指针；通过 Passenger 的插件，它还会在你的 Godot 编辑器中更改场景，每次更改都是 Godot Undo 的一步。连接时，Passenger 会告知它哪个工具做什么，因此你无需解释。

接入方式有两种，都是 Passenger 自身可执行文件上的标志：

- **`--mcp-attach`** 加入你在智能体工作文件夹上打开的窗口，或该文件夹内某个文件夹上的窗口（`--mcp-attach PID` 指定 Passenger 的某个窗口），这样它的断点和停止显示在你的编辑器中，它的运行显示在你的 Run 窗口；它永远不会把窗口带到前台。它的首次调用会在 Passenger 中打开该文件夹，必要时启动 Passenger；它永远不会加入无关文件夹上的窗口。

  窗口在允许智能体进入前会先询问你（Allow、Don't allow，或对该文件夹选择 Always），除非你已开启 Settings | Agents | Enable MCP Server。对于每个会更改内容的工具调用，会以你的语言再次询问：Allow Once 仅允许本次调用，Allow until Close 允许该工具直到你关闭窗口或在其中打开另一个文件夹，Allow Always 允许该工具在此文件夹中一直使用，可在 Settings | Agents 中撤销。即将进行多项更改的智能体可以一次性为所有工具请求授权：此时 Allow Once 持续到它断开，Deny 则让每个工具都继续询问。两分钟内未回答的问题，会作为无人回答返回给智能体。
- **`--mcp FOLDER`** 为智能体启动一个无窗口的独立 Passenger，作用于某个文件夹或解决方案，供其独自完成工作。它不会询问，适合你离开时放手让智能体工作。

共享同一连接的一个智能体的多个辅助者可以各自在独立的 Git worktree 中工作：若问题涉及该仓库另一个 worktree 中的文件或文件夹，则由一个无窗口的 Passenger 针对该 worktree 的代码作答，它会在无人询问一段时间后结束；若你在那里有自己的窗口，则由你的窗口作答。在你身边时，它只读：在那里做更改需要你在该 worktree 上打开窗口以便询问你。构建或测试运行始终针对当前打开的文件夹，并会说明这一点。

Passenger 会发现你电脑上安装的 AI 智能体，并提供一次性一键连接选项，可仅用于本项目或全局；Settings | Agents 列出每个智能体及其 Connect 和 Disconnect，并先准确展示它会更改什么。手动配置时，同一页面给出每个智能体的配置方式并填好本副本的路径，每项配有 Copy 按钮；官网的 [agents 页面](https://passenger-ide.net/agents#setup)提供相同配置：Claude Code、Claude Desktop、Codex、GitHub Copilot、Antigravity、Grok Build、OpenCode、Pi 和 T3 Code。Mac 上 Passenger 路径为 `/Applications/Passenger.app/Contents/MacOS/Passenger`，Windows 上为 `%LOCALAPPDATA%\PassengerIDE\current\Passenger.exe`，Linux 上为 `~/.local/bin/passenger-ide`（为所有用户安装时为 `/usr/local/bin/passenger-ide`）。仓库的 `.mcp.json` 会把它提供给所有使用 Claude Code 或 GitHub Copilot 在该处工作的人：

```json
{
  "mcpServers": {
    "passenger": {
      "command": "/Applications/Passenger.app/Contents/MacOS/Passenger",
      "args": ["--mcp-attach"]
    }
  }
}
```

也可为自己添加：

```sh
# Claude Code
claude mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
# Codex CLI
codex mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
```

耗时较长的调用（构建、测试运行、等待停止的调试会话）会在智能体询问进度时，每 10 秒告知其正在做什么。开启 Settings | General | Diagnostics | Trace protocol messages 后，日志文件夹中的 `mcp.log` 记录每个智能体的调用、等待对象和等待时长。

本仓库自带的 [`.mcp.json`](.mcp.json) 运行 [`tools/mcp.sh`](tools/mcp.sh)，即 `just mcp` 所运行的脚本：在本文件夹上以 `--mcp` 运行最近一次 Debug 构建，并从构建产物的克隆运行，以便重建 Passenger 时不会更改智能体 IDE 之下的文件。

## Building

构建需要 .NET 11 SDK（11.0.101 或更高的 11.0 SDK，如 [`global.json`](global.json) 所要求）以及命令运行器 `just`。测试还需要：

- **.NET 10 SDK** 与之并列，因为调试器测试所调试的程序（[`tests/Debuggees`](tests/Debuggees)）以及测试编写的大多数项目运行在 .NET 10 上；
- **Git**，IDE 的 Git 功能和测试各自的功能都依赖它运行；
- Linux 上需要 **X11 和 fontconfig 库**，见 [Passenger 的 Linux 页面](https://passenger-ide.net/linux)；无头测试也用它们绘制文本；
- **Node.js**，用于 Web 语言相关测试；缺少时这些测试会跳过并说明原因；
- **运行 Linux 容器的容器引擎**（Docker Desktop、Docker Engine、Colima、OrbStack），用于容器测试；缺少时会跳过并说明原因。

**Python 3** 运行 `just test` 以及写入或检查生成文件的配方（`just icons`、`just file-icons`、`just themes`、`just unicode-widths`、`just notices`、`just test-times`）和部分 macOS 配方（`just app-icon`、`just package-mac`、`just site-shots`）。要使用你构建出的产物，Passenger 还需要发行版所需的那些条件（[安装](#installing)）。

```sh
just build                 # Debug build; warnings are errors
just run [PATH]            # run it on a folder or solution (--theme dark|light, --look passenger, cubicle, harbour… or SOURCE::NAME)
just test [FILTER]         # every test, the IDE driven whole on Avalonia's headless platform, or those matching;
                           # the results in artifacts/test-results
just screenshot shell.png  # draw the main window to a PNG off-screen (--size 1600x1000 --scale 2)
just mcp [FOLDER]          # Passenger as an MCP server over a folder, from a clone of the last build
just publish osx-arm64     # a self-contained Release build (osx-x64, win-x64, win-arm64, linux-x64, linux-arm64 too)
just package-mac           # the macOS disk image, Apple Silicon (or osx-x64, Intel); signed with
                           # PASSENGER_SIGN_IDENTITY, else ad hoc
just package-win win-x64   # the Windows installer (or win-arm64), unsigned unless tools/package-win.sh's variables sign it
just package-linux         # the Linux archive with its install.sh (linux-x64, or linux-arm64), as site/linux.html uses it
just container-tools       # the tools Passenger debugs and profiles with inside a Linux container, where a build finds them
just notices               # fail naming any package THIRD_PARTY_NOTICES.md does not name
```

每个配方都会设置 `AVALONIA_TELEMETRY_OPTOUT=1`。否则 Avalonia 的构建任务（Avalonia.BuildServices，每个 Avalonia 包都携带）会向 AvaloniaUI 发送每次构建的记录：它保留的机器 ID、机器名和用户名以及项目名、系统、IDE 和所运行 CI 的哈希。它仅从环境变量读取 opt-out，因此在 `just` 之外构建（`dotnet build` 或 IDE 构建）时需自行设置该变量。

包仅来自 nuget.org（`nuget.config`），版本和内容由每个项目的 `packages.lock.json` 锁定；在 Windows 和 Linux 上仅接受 nuget.org 签名的版本（macOS 上 NuGet 不检查签名）。在你的机器上添加或更改包时，还原操作会更新锁文件；请随更改一起提交，因为 CI 仅还原锁文件中列出的内容。

网站位于 [`site/`](site)，由纯 HTML 和 CSS 组成，`just site` 从 [`site-src/`](site-src) 构建（Astro 页面以 Svelte 组件编写一次，各语言文案来自 `tools/site-words`）；Site 工作流手动运行时部署到 [passenger-ide.net](https://passenger-ide.net)。

## 参与贡献

报告问题是最有帮助的贡献方式。[`CONTRIBUTING.md`](CONTRIBUTING.md) 说明了如何报告、哪些 issue 欢迎提交 pull request（`help wanted`）以及参与 Passenger 开发所需的条件。

## 许可证

MIT（`LICENSE`）。第三方代码和资源保留其各自许可证，列于 `THIRD_PARTY_NOTICES.md`。
