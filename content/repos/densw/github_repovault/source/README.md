# GitHub RepoVault

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/densw/github_repovault">Deutsch</a> |
<a href="https://zdoc.app/en/densw/github_repovault">English</a> |
<a href="https://zdoc.app/es/densw/github_repovault">Español</a> |
<a href="https://zdoc.app/fr/densw/github_repovault">français</a> |
<a href="https://zdoc.app/ja/densw/github_repovault">日本語</a> |
<a href="https://zdoc.app/ko/densw/github_repovault">한국어</a> |
<a href="https://zdoc.app/pt/densw/github_repovault">Português</a> |
<a href="https://zdoc.app/ru/densw/github_repovault">Русский</a> |
<a href="https://zdoc.app/zh/densw/github_repovault">中文</a>

RepoVault 是一个本地运行的开源项目收藏夹。粘贴 GitHub 链接就能收藏，也可以同步自己点过的 Star。忘记仓库名时，可以搜索用途、标签和个人备注。担心项目被删时，开启源码备份即可在本地保留一份 ZIP。

![RepoVault 桌面收藏库，使用示例数据](docs/images/home.png)

## 日常使用

1. **收藏**　在首页输入框外粘贴仓库、文件、README 或 Issue 链接。多个链接按行分隔。链接收藏不要求给仓库点 Star。来自不同入口的同一仓库合并展示，具体页面链接保留在详情中。
2. **整理**　用分类和标签描述用途。将经常访问的项目设为常用，写一句自己的使用场景。还可手动导入 Watching、Fork 或浏览器历史中的项目。
3. **找回**　试试搜「录屏 GIF」。多个词可以分散在不同字段中。还可以结合分类、来源、收藏时间筛选，或在本地 README 中继续找。
4. **保护源码**　给重要项目打开源码备份，等首次下载成功后再确认本地文件。常用标记和源码备份可以独立设置。

## 同步与更新

| 任务 | 默认频率 | 行为 |
| --- | --- | --- |
| 同步我的 Stars | 默认关闭，开启后启动检查、每小时查新增、每天完整核对 | 需要可读取本人 Stars 的 GitHub Token。首次同步分批获取全部项目，完整检查成功后才更新取消 Star 的标记 |
| 更新收藏资料 | 每天，可改为每周 | 对全部有效 GitHub 收藏检查简介和 README，包括只粘贴过链接的项目 |
| 备份重要项目 | 开启时立即下载，之后随资料检查 | 默认分支提交变化时下载并校验新 ZIP，成功才替换本地文件 |

服务停止期间不会运行定时任务，重启后补查到期项目。建议只运行一个服务进程，避免多个进程同时执行后台任务。取消 Star 不会移除本地收藏，移入回收站会暂停更新。

**每个重要项目只保留最近一次成功备份的源码。** 上游仓库无法访问或下载校验失败时保留本地文件。关闭备份只停止更新。永久删除时请留意是否同时删除 ZIP。备份不包含完整 Git 历史、其他分支、子模块内容或 Release 附件。不要依赖它保存 Git LFS 大文件或外部依赖。需要恢复早期版本或防范本地硬盘故障时，请另外备份。

## 快速开始

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install -U pip
python -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

浏览器打开 [本地收藏夹](http://127.0.0.1:8011)。

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

浏览器打开 [本地收藏夹](http://127.0.0.1:8011)。

## Docker 启动

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

默认服务地址：

```text
http://127.0.0.1:8011
```

Docker 会把运行数据挂载到宿主机：

```text
./.env   本地配置和密钥
./data   SQLite 数据库、定期更新的 README、源码 ZIP 和检查状态
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

这些目录都属于本地运行产物，不建议提交到公开仓库。

## 配置说明

复制 `.env.example` 为 `.env` 后按需填写：

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=disabled
```

常用配置：

| 配置项 | 说明 |
| --- | --- |
| `DEEPSEEK_API_KEY` | DeepSeek API Key，用于 AI 分类或翻译兜底 |
| `OPENAI_API_KEY` | OpenAI API Key，用于 AI 分类或翻译兜底 |
| `GITHUB_TOKEN` | GitHub Personal Access Token，用于提高 API 限额 |
| `GITHUB_API_BASE_URL` | GitHub API 地址，默认 `https://api.github.com` |
| `TRANSLATION_PROVIDER` | 中文 README 来源，可选 `zdoc`、`api`、`disabled` |

新安装默认使用本地规则分类，并关闭外部翻译。无需配置 AI 密钥即可收藏公开项目。使用在线分类或翻译时会向所选服务发送处理所需的内容。升级已有实例时请检查原有设置和 `.env`，避免意外调用外部服务。GitHub 请求仍需联网，已保存的内容可离线查看。

## 本地存储

升级前请备份现有数据，并保留自己的 `.env`。启动时会自动补齐数据库字段。默认路径如下。

| 路径 | 内容 |
| --- | --- |
| `data/knowledge.db` | SQLite 收藏记录、分类、标签、个人备注及设置 |
| `data/backups/<id>.zip` | 重要项目唯一的自动源码备份 |
| `data/backups/<id>.md`、`<id>.json` | 最近获取的 README 和检查状态 |
| `vault/` | 可用 Obsidian 打开的项目笔记与索引 |
| `repos/` | 手动执行 Git 克隆或更新时使用的工作目录，独立于定期 ZIP 备份 |

## API 概览

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `POST` | `/api/links` | 提交一个或多个链接 |
| `POST` | `/api/stars` | 完整同步本人 Stars，按来源合并 |
| `POST` | `/api/check` | 立即检查全部有效 GitHub 收藏 |
| `POST` | `/api/items/{id}/check` | 检查单个仓库 |
| `GET` | `/api/items/{id}/zip` | 下载已保存的源码 |
| `POST` | `/api/categories` | 新建或调整分类 |
| `GET` | `/api/items` | 查询资源列表 |
| `PATCH` | `/api/items/{id}` | 修改资源信息 |
| `DELETE` | `/api/items/{id}` | 移入回收站 |
| `POST` | `/api/items/{id}/restore` | 从回收站恢复 |
| `DELETE` | `/api/items/{id}/permanent` | 永久删除回收站记录，显式传入 `?delete_zip=true` 才删除源码包 |
| `POST` | `/api/items/{id}/reclassify` | 重新分类 |
| `POST` | `/api/import/browser-history` | 从浏览器历史导入 GitHub 仓库 |
| `POST` | `/api/import/github` | 从 GitHub Star / Watching / Fork 导入 |
| `POST` | `/api/git/update/{id}` | 更新单个仓库并同步 README |
| `POST` | `/api/git/update-all` | 更新全部 GitHub 仓库 |
| `POST` | `/api/readme/backfill` | 批量补同步 README |
| `GET` | `/api/settings` | 查看公开配置 |
| `PUT` | `/api/settings` | 更新本地配置 |
| `POST` | `/api/github/token` | 设置当前进程内的 GitHub Token |
| `DELETE` | `/api/github/token` | 清除当前进程内的 GitHub Token |

浏览器历史与 GitHub 批量导入接口支持 `?wait=1`。发送 `PATCH /api/items/{id}` 并提交 `{"backup_enabled":true}` 可开启源码备份。通过 `PUT /api/settings` 提交 `{"refresh_days":"7","sync_stars":"1"}` 可改为每周检查资料并启用 Star 同步。

## 开发与测试

应用使用 Python 3.10+、FastAPI、SQLite、Jinja2 和原生 JavaScript/CSS。无需前端构建。

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

项目约定：

- 后端保持 FastAPI 服务和本地文件系统优先。
- 前端使用原生 JavaScript，不引入 Node 构建链。
- 新增配置时同步更新 `.env.example` 和 README。
- 新增接口或关键行为时补充 pytest。
- 不把 `.env`、数据库、个人知识库、克隆仓库、缓存目录提交到仓库。

## 安全说明

请不要提交以下内容：

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- 任何 API Key、GitHub Token、私钥、Cookie、浏览器历史数据库

仓库中的 `.env.example` 只保留空字段，真实密钥只放在本地 `.env` 或系统环境变量中。

GitHub Token 建议使用最小权限。公开仓库 README 同步通常只需要读取公开内容；如果访问私有仓库，请按实际需要授予只读权限。

## 常见问题

### GitHub API 403 或限额不足

在 `.env` 中设置 `GITHUB_TOKEN`，或在设置页临时粘贴 GitHub Personal Access Token 后重试。

### 没有生成中文 README

检查 `TRANSLATION_PROVIDER`：

- `zdoc` 会从已收录的公开仓库页面获取译文。进入「设置 → 分类与翻译 → README 翻译」选择 zdoc 并保存，然后在项目详情点击「立即检查」。定期检查也会更新译文。中文文件 `README_ZH.md` 位于本地项目笔记旁，详情页可查看和下载。不会提交到上游仓库或修改源码 ZIP。未收录、抓取失败时保留已有文件。
- `api`：使用已配置的 DeepSeek 或 OpenAI 翻译。
- `disabled`：只保存上游原始 README 和仓库内已有中文 README。

## 许可证

本项目基于 [MIT License](LICENSE) 开源。你可以自由使用、复制、修改和分发本项目代码，但需要保留原始版权声明和许可证文本。
