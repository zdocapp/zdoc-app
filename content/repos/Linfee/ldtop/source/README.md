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

**ldtop** (read "el-dee-top") is a k9s-style Terminal User Interface (TUI) for managing macOS launchd services (LaunchAgents & LaunchDaemons). Inspired by `htop`'s interaction style and focused on `launchd` domain management.

## ✨ Features

- 🚀 **Real-time Service Discovery** - Scan all standard launchd directories automatically
- 🎯 **Intuitive TUI Interface** - k9s/htop-style navigation and controls
- 🔍 **Powerful Search & Filtering** - Filter services by label, program, or path
- ⚡ **Quick Service Management** - Start, stop, enable, disable, restart services with keyboard shortcuts
- 📊 **Status Monitoring** - View service status, PID, and exit codes in real-time
- 📋 **Plist Preview** - Preview and edit service configuration files
- 📝 **Log Viewing** - Access service logs (stdout/stderr) and system logs
- 🎨 **Color-coded Status** - Visual indicators for service states (running/stopped/error)
- 🔐 **Sudo Support** - Handle system-level daemons with proper privilege escalation

## 🚀 Quick Start

### Installation

#### 🌟 Try from GitHub (Recommended for Early Stage)

Since ldtop is in early development, we recommend trying it directly from GitHub:

```bash
# Run directly without installation (latest from main branch)
uvx --from git+https://github.com/linfee/ldtop.git ldtop

# Or install the latest development version
uv tool install --from git+https://github.com/linfee/ldtop.git ldtop
ldtop
```

#### Using uv (When Published)

```bash
# Run directly without installation
uvx ldtop

# Or install as a tool
uv tool install ldtop
ldtop
```

#### From PyPI (When Published)

```bash
pip install ldtop
ldtop
```

#### From Source

```bash
git clone https://github.com/linfee/ldtop.git
cd ldtop
uv run ldtop
```

### Basic Usage

Launch ldtop and start managing your launchd services:

```bash
ldtop                    # Start TUI interface
ldtop --help             # Show help
ldtop --log-level DEBUG  # Enable debug logging
```

## 📱 Interface Overview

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

## ⌨️ Keyboard Shortcuts

### Navigation
- `↑↓` or `j/k` - Move cursor up/down
- `PgUp/PgDn` or `Ctrl+U/Ctrl+D` - Page scroll
- `/` - Start search
- `Esc` - Clear search
- `Tab` - Switch between table and details panel
- `Enter` - View service details

### Service Management
- `s` - Start service (`launchctl kickstart`)
- `t` - Stop service (`launchctl kill`)
- `e` - Enable service (`launchctl bootstrap`)
- `d` - Disable service (`launchctl bootout`)
- `r` - Restart service

### File Operations
- `o` - Open plist in `$EDITOR`
- `c` - Copy plist path to clipboard

### View Controls
- `f/n` - Next scope filter
- `p` - Previous scope filter
- `1/2/3/4` - Filter: All/User/Local/System
- `l` - View service logs
- `R/Ctrl+R` - Refresh service list

### General
- `?` - Show help
- `q/Ctrl+C` - Quit

## 📁 Scanned Directories

ldtop automatically scans these standard launchd directories:

- `~/Library/LaunchAgents` - User agents (read/write)
- `/Library/LaunchAgents` - Local agents (read, sudo for write)
- `/Library/LaunchDaemons` - System daemons (read, sudo for write)
- `/System/Library/LaunchAgents` - System agents (read-only)
- `/System/Library/LaunchDaemons` - System daemons (read-only)

## 🔐 Permission Model

- **User Directory** (`~/Library/LaunchAgents`): Full read/write access
- **Local Directories** (`/Library/Launch*`): Read access, sudo required for modifications
- **System Directories** (`/System/Library/Launch*`): Read-only (protected by SIP)

## 🛠️ Development

### Environment Setup

```bash
# Clone repository
git clone https://github.com/linfee/ldtop.git
cd ldtop

# Install dependencies
uv sync

# Run in development mode
uv run ldtop
```

### Running Tests

```bash
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=ldtop

# Run specific test file
uv run pytest tests/test_scan.py
```

### Code Quality

```bash
# Lint code
uv run ruff check

# Format code
uv run ruff format

# Type checking
uv run pyright
```

## 📋 Requirements

- **Operating System**: macOS 10.15+ (Catalina or later recommended)
- **Python**: 3.11 or higher
- **Dependencies**:
  - `textual>=0.80.0` - TUI framework
  - `rich>=13.0.0` - Rich text and beautiful formatting

## 🏗️ Project Structure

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

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and ensure code quality (`uv run pytest && uv run ruff check`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **k9s** - Inspiration for the TUI interaction model
- **htop** - Inspiration for the clean, efficient interface design
- **Textual** - The amazing Python TUI framework that makes this possible
- **launchctl** - The underlying macOS tool that powers all service operations

## 📞 Support

- 📖 [Documentation](https://github.com/linfee/ldtop/wiki)
- 🐛 [Issue Tracker](https://github.com/linfee/ldtop/issues)
- 💬 [Discussions](https://github.com/linfee/ldtop/discussions)
