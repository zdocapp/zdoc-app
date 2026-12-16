<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/header-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/header-light.png">
    <img src="./docs/images/header-light.png" alt="Plain Week：简简单单的一周。极简周计划与待办事项清单。" width="100%">
  </picture>
</p>

<p align="center">
  <strong>简简单单的一周。</strong><br>
  <strong>一屏尽览一周。本地优先且注重隐私：无需账号，任务保存在浏览器中并支持离线使用。免费且采用 MIT 开源协议。</strong><br>
  在浏览器和自托管服务器上完全免费；在 plainweek.eu 上每周可免费跨设备同步 5 条新任务，订阅套餐即可解除限制。
</p>

<p align="center">
  <img src="./docs/images/promo-loop.gif" alt="Plain Week 演示：直接在各天中输入任务，并在不同日期之间拖拽移动" width="100%">
</p>

<p align="center">
  <a href="https://zdoc.app/de/victor-falcon/plain-week">Deutsch</a> |
  <a href="https://zdoc.app/es/victor-falcon/plain-week">Español</a> |
  <a href="https://zdoc.app/fr/victor-falcon/plain-week">Français</a> |
  <a href="https://zdoc.app/ja/victor-falcon/plain-week">日本語</a> |
  <a href="https://zdoc.app/ko/victor-falcon/plain-week">한국어</a> |
  <a href="https://zdoc.app/pt/victor-falcon/plain-week">Português</a> |
  <a href="https://zdoc.app/ru/victor-falcon/plain-week">Русский</a> |
  <a href="https://zdoc.app/zh/victor-falcon/plain-week">中文</a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/victor-falcon/plain-week" alt="许可证：MIT"></a>
  <a href="https://github.com/victor-falcon/plain-week/releases/latest"><img src="https://img.shields.io/github/v/release/victor-falcon/plain-week" alt="最新版本"></a>
  <a href="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml"><img src="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml/badge.svg?branch=main" alt="测试"></a>
  <a href="https://github.com/victor-falcon/plain-week/pkgs/container/plain-week"><img src="https://img.shields.io/badge/ghcr.io-victor--falcon%2Fplain--week-2496ED?logo=docker&amp;logoColor=white" alt="GHCR 上的 Docker 镜像"></a>
</p>

## 快速开始

- 🌐 **立即在 [plainweek.eu](https://plainweek.eu) 使用。** 打开即可开始规划，无需注册。
- 🐳 **使用 Docker 运行。** 单容器部署，SQLite 数据保存在挂载卷中，无需其他服务。启动后访问 http://localhost:8080。

    ```sh
    docker run -d -p 127.0.0.1:8080:8080 -v plainweek-storage:/app/storage \
      -e APP_URL=http://localhost:8080 -e APP_KEY="base64:$(openssl rand -base64 32)" \
      ghcr.io/victor-falcon/plain-week:latest
    ```

- 🚀 **部署到 [Coolify](https://coolify.io)。** 创建一个 **Docker Compose Empty** 资源，粘贴[该模板](https://raw.githubusercontent.com/victor-falcon/plain-week/main/deploy/coolify/plain-week.yaml)，设置 `plainweek` 服务的域名并部署（[详情](./docs/self-hosting.md#coolify)）。

> ⭐ **如果 Plain Week 对你有帮助，点亮 Star 可以让更多人发现它。** 有想法、疑问或反馈？欢迎前往 [GitHub Discussions](https://github.com/victor-falcon/plain-week/discussions) 交流。

## 功能特性

- ⚡ **快速录入。** 点击空白行、输入内容、按回车即可继续录入。输入“17:30 Gym”会自动为你设置时间。
- 🔁 **重复任务。** 支持每 N 天重复、每周指定星期几重复或每月指定日期重复，并可设置可选的结束日期。可仅修改或移动单次日程，或同时修改该次及之后的所有重复日程。
- 🎨 **颜色、备注与子任务。** 八种颜色、纯文本备注与子任务清单，全部集成在一个任务弹窗中。
- ↔️ **拖拽操作。** 支持在当天内调整顺序、跨天移动以及拖入“某天（Someday）”，或拖到屏幕边缘将任务发送到其他周。支持鼠标、触控和键盘操作。
- 🖱️ **右键菜单完成更多操作。** 通过上下文菜单设置颜色、复制、删除，或将任务移至明天、下周或“某天”，并支持撤销。
- ⌨️ **键盘快捷键。** h / j / k / l 或方向键移动，H / L 或 Shift ← / → 切换周次，T 键快速回到今天。
- 📴 **离线优先且可安装。** 数据存储在 IndexedDB 中；无需联网即可加载和使用，并支持作为应用（PWA）安装。
- 🔄 **可选账号与同步。** 无需登录即可以访客身份纯本地使用。在自建服务器或 [plainweek.eu](https://plainweek.eu)（每周 5 条新任务免费，订阅套餐无限制）创建账号即可跨设备同步；本地数据也会一并带入。
- 📦 **导出与导入。** 登录账号后，可在 设置 › 数据 中将所有任务导出为 JSON，并在任意实例中恢复。
- 🌗 **浅色与深色模式，支持从右到左（RTL）布局。**
- 🏠 **单容器自托管。** 提供 GHCR Docker 镜像、Coolify 模板与 SQLite 存储，无需依赖其他服务。

![Plain Week：浅色模式下的周视图](./docs/images/desktop-light.png)

| 深色模式                                                         | 任务弹窗                                              |
| ---------------------------------------------------------------- | ----------------------------------------------------- |
| ![深色模式下的周视图](./docs/images/desktop-dark.png)            | ![任务弹窗](./docs/images/dialog-light.png)           |

| 每 N 天重复                                                         | 右键菜单                                                     |
| ------------------------------------------------------------------- | ------------------------------------------------------------ |
| ![任务的重复选项](./docs/images/repeat-light.png)                   | ![任务上下文菜单](./docs/images/context-menu-light.png)      |

| 导出与导入                                                            | 深色模式任务弹窗                                              |
| --------------------------------------------------------------------- | ------------------------------------------------------------- |
| ![设置 › 数据：导出与导入](./docs/images/settings-data-light.png)     | ![深色模式下的任务弹窗](./docs/images/dialog-dark.png)        |

| 手机端（浅色）                                                             | 手机端（深色）                                                            |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| <img src="./docs/images/mobile-light.png" alt="手机端（浅色）" width="300"> | <img src="./docs/images/mobile-dark.png" alt="手机端（深色）" width="300"> |

## 本地开发

环境要求：PHP 8.3+（推荐 8.5）、Composer、bun 1.3+ 以及 Node.js 24+。

```sh
git clone https://github.com/victor-falcon/plain-week.git
cd plain-week
composer setup      # install dependencies, create .env, generate key, migrate SQLite, build assets
composer run dev    # serve the app, queue worker, logs and Vite
```

然后访问 http://127.0.0.1:8000。

推送前请运行与 CI 相同的检查：

```sh
composer ci:check   # JS lint/format, TS types, JS tests, Pint, PHPStan, Pest
bun run build       # production assets
```

## 自托管

单容器部署，SQLite 数据保存在挂载卷中，无需其他服务：[快速开始](#get-started) 中的一行 `docker run` 命令即可启动。此外还提供 [Coolify](https://coolify.io) 模板、适用于任意服务器的 `docker-compose.yml`、无 Docker 运行指南以及所有环境变量说明（邮件、Google Calendar、通知）：详见 [docs/self-hosting.md](./docs/self-hosting.md)。

## 文档

请参阅 [docs/](./docs/README.md) 了解架构设计（离线优先与同步契约）、代码风格指南、技术栈与开发规范，以及 [CHANGELOG.md](./CHANGELOG.md) 查看各版本变更记录。

## 许可证

[MIT](./LICENSE)
