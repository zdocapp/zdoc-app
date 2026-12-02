<div align="center">
<h3 align="center">ldtop</h3>

[中文](https://www.readme-i18n.com/linfee/ldtop?lang=zh) |
[Español](https://www.readme-i18n.com/linfee/ldtop?lang=es) |
[Deutsch](https://www.readme-i18n.com/linfee/ldtop?lang=de) |
[français](https://www.readme-i18n.com/linfee/ldtop?lang=fr) |
[Português](https://www.readme-i18n.com/linfee/ldtop?lang=pt) |
[Русский](https://www.readme-i18n.com/linfee/ldtop?lang=ru) |
[日本語](https://www.readme-i18n.com/linfee/ldtop?lang=ja) |
[한국어](https://www.readme-i18n.com/linfee/ldtop?lang=ko)

</div>

**ldtop**（读作 "el-dee-top"）是一款 k9s 风格的终端用户界面（TUI）工具，用于管理 macOS launchd 服务（LaunchAgents 与 LaunchDaemons）。它借鉴了 `htop` 的交互风格，专注于 `launchd` 域的管理。

## ✨ 特性

- 🚀 **实时服务发现** - 自动扫描所有标准 launchd 目录
- 🎯 **直观的 TUI 界面** - k9s/htop 风格的导航与控制
- 🔍 **强大的搜索与过滤** - 按标签、程序或路径过滤服务
- ⚡ **快捷服务管理** - 通过键盘快捷键启动、停止、启用、禁用和重启服务
- 📊 **状态监控** - 实时查看服务状态、PID 与退出码
- 📋 **Plist 预览** - 预览并编辑服务配置文件
- 📝 **日志查看** - 访问服务日志（stdout/stderr）及系统日志
- 🎨 **状态着色** - 直观展示服务状态（运行中/已停止/错误）
- 🔐 **Sudo 支持** - 通过规范的提权机制管理系统级守护进程

## 🚀 快速开始

### 安装

#### 🌟 从 GitHub 体验（早期阶段推荐）

由于 ldtop 仍处于早期开发阶段，建议直接从 GitHub 体验：

```bash
# Run directly without installation (latest from main branch)
uvx --from git+https://github.com/linfee/ldtop.git ldtop

# Or install the latest development version
uv tool install --from git+https://github.com/linfee/ldtop.git ldtop
ldtop
```

#### 使用 uv（发布后）

```bash
# Run directly without installation
uvx ldtop

# Or install as a tool
uv tool install ldtop
ldtop
```

#### 从 PyPI 安装（发布后）

```bash
pip install ldtop
ldtop
```

#### 从源码运行

```bash
git clone https://github.com/linfee/ldtop.git
cd ldtop
uv run ldtop
```

### 基本用法

启动 ldtop 并开始管理你的 launchd 服务：

```bash
ldtop                    # Start TUI interface
ldtop --help             # Show help
ldtop --log-level DEBUG  # Enable debug logging
```

## 📱 界面概览

```
┌─────────────────────────────────────────────────────────────────────────┐
│ Filter: [All]  Search: /…       Help: ?   Reload: R   Quit: q          │
├─────────────────────────────────────────────────────────────────────────┤
│ Label                          T  Scope   Status   PID   Program       │
│ com.example.sync               A  User    running  9321  /usr/bin/rsync│
│ homebrew.mxcl.redis            D  Local   stopped  -     /opt/.../redis│
│ com.apple.mDNSResponder        D  System  running  128   /usr/sbin/... │
│ …                                                                    … │
├─────────────────────────────────────────────────────────────────────────┤
│ [Details / Logs / Prompt Panel]                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## ⌨️ 键盘快捷键

### 导航
- `↑↓` 或 `j/k` - 上下移动光标
- `PgUp/PgDn` 或 `Ctrl+U/Ctrl+D` - 翻页滚动
- `/` - 开始搜索
- `Esc` - 清除搜索
- `Tab` - 在表格与详情面板之间切换
- `Enter` - 查看服务详情

### 服务管理
- `s` - 启动服务（`launchctl kickstart`）
- `t` - 停止服务（`launchctl kill`）
- `e` - 启用服务（`launchctl bootstrap`）
- `d` - 禁用服务（`launchctl bootout`）
- `r` - 重启服务

### 文件操作
- `o` - 使用 `$EDITOR` 打开 plist
- `c` - 将 plist 路径复制到剪贴板

### 视图控制
- `f/n` - 下一个作用域过滤
- `p` - 上一个作用域过滤
- `1/2/3/4` - 过滤：All/User/Local/System
- `l` - 查看服务日志
- `R/Ctrl+R` - 刷新服务列表

### 通用
- `?` - 显示帮助
- `q/Ctrl+C` - 退出

## 📁 扫描目录

ldtop 会自动扫描以下标准 launchd 目录：

- `~/Library/LaunchAgents` - 用户代理（可读写）
- `/Library/LaunchAgents` - 本地代理（只读，写入需 sudo）
- `/Library/LaunchDaemons` - 系统守护进程（只读，写入需 sudo）
- `/System/Library/LaunchAgents` - 系统代理（只读）
- `/System/Library/LaunchDaemons` - 系统守护进程（只读）

## 🔐 权限模型

- **用户目录**（`~/Library/LaunchAgents`）：完整读写权限
- **本地目录**（`/Library/Launch*`）：读取权限，修改需要 sudo
- **系统目录**（`/System/Library/Launch*`）：只读（受 SIP 保护）

## 🛠️ 开发

### 环境搭建

```bash
# Clone repository
git clone https://github.com/linfee/ldtop.git
cd ldtop

# Install dependencies
uv sync

# Run in development mode
uv run ldtop
```

### 运行测试

```bash
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=ldtop

# Run specific test file
uv run pytest tests/test_scan.py
```

### 代码质量

```bash
# Lint code
uv run ruff check

# Format code
uv run ruff format

# Type checking
uv run pyright
```

## 📋 环境要求

- **操作系统**：macOS 10.15+（推荐 Catalina 或更高版本）
- **Python**：3.11 或更高版本
- **依赖项**：
  - `textual>=0.80.0` - TUI 框架
  - `rich>=13.0.0` - 富文本与美观格式化

## 🏗️ 项目结构

```
ldtop/
├── __init__.py
├── __main__.py          # CLI entry point
├── app.py               # Main Textual application
├── table.py             # Service table component
├── footer.py            # Status footer
├── help.py              # Help screen
├── clipboard.py         # Clipboard utilities
├── plist_utils.py       # Plist formatting utilities
├── core/                # Core functionality
│   ├── model.py         # Service data model
│   ├── scan.py          # Service scanning
│   ├── status.py        # Status parsing
│   ├── launchctl.py     # launchctl command wrapper
│   └── __init__.py
├── panels/              # UI panels
│   └── plist_preview.py # Plist preview screen
└── tests/               # Test suite
    ├── test_scan.py
    ├── test_status.py
    └── ...
```

## 🤝 参与贡献

欢迎贡献！请随时提交 Pull Request。如有重大改动，请先创建 Issue 讨论你想修改的内容。

### 开发流程

1. Fork 本仓库
2. 创建特性分支（`git checkout -b feature/amazing-feature`）
3. 提交你的修改
4. 运行测试并确保代码质量（`uv run pytest && uv run ruff check`）
5. 提交变更（`git commit -m 'Add amazing feature'`）
6. 推送到分支（`git push origin feature/amazing-feature`）
7. 创建 Pull Request

## 📄 许可证

本项目基于 MIT 许可证开源——详见 [LICENSE](LICENSE) 文件。

## 🙏 致谢

- **k9s** - TUI 交互模型的灵感来源
- **htop** - 简洁高效界面设计的灵感来源
- **Textual** - 让这一切成为可能的优秀 Python TUI 框架
- **launchctl** - 支撑所有服务操作的底层 macOS 工具

## 📞 支持

- 📖 [文档](https://github.com/linfee/ldtop/wiki)
- 🐛 [问题追踪](https://github.com/linfee/ldtop/issues)
- 💬 [讨论区](https://github.com/linfee/ldtop/discussions)
