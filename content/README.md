# zdoc-content

`zdoc.app` 的多语言 README 内容数据仓库（唯一真源）。本仓库与前端展示站 `zdoc-web` 完全解耦，采用纯文件存储并由外部 AI Agent 离线维护译文。

## 目录结构

```text
zdoc-content/
├── AGENTS.md              # 外部翻译 Agent 标准作业规范（Codex / Antigravity / Gemini / Claude 通用）
├── content-contract.md    # v1 数据契约规范（前后端接口合同）
├── registry.json          # 待维护仓库清单
├── scripts/
│   ├── check-updates.mjs  # 检测上游 README 变更 & 拉取最新 source/README.md
│   └── validate.mjs       # 交付前自动校验数据结构与 Markdown 格式红线
└── repos/
    └── {owner}/{repo}/
        ├── meta.json
        ├── source/README.md
        └── translations/{lang}.md
```

## 常用命令（零依赖，仅需 Node.js >= 20）

> 提示：在项目根目录创建 `.env` 并写入 `GITHUB_TOKEN=<只读 PAT>`（见 `.env.example`），或使用环境变量 `GITHUB_TOKEN` / 本机 `gh auth login`，`scripts/check-updates.mjs` 会自动静默读取，将 GitHub API 额度提升至 5,000 次/小时。

```bash
# 1. 检测所有仓库的上游变更状态（只读，不修改文件）
npm run check

# 2. 仅针对指定样本仓库检测并拉取最新 source/README.md 与基础元数据
node scripts/check-updates.mjs --repo onlook-dev/onlook --repo HuLaSpark/HuLa --sync-source

# 3. 检测并同步所有待更新仓库的 source/README.md（供 Agent 看 git diff 增量翻译）
npm run sync

# 4. 校验已产出的仓库是否满足契约与格式红线
npm run validate
node scripts/validate.mjs --repo onlook-dev/onlook

# 5. 严格校验（要求 registry.json 中全部 enabled 仓库均已完整产出）
npm run validate:strict
```

## 用外部 Agent 启动翻译的示例指令

* **小样本试跑**：
  > 请阅读 `AGENTS.md` 和 `content-contract.md`，先只处理 `onlook-dev/onlook` 和 `HuLaSpark/HuLa` 这 2 个样本仓库，完成后运行 `validate.mjs` 校验通过再汇报。
* **日常增量更新**：
  > 请按 `AGENTS.md` 的增量更新 SOP，检查并更新所有 `OUTDATED` 或 `INCOMPLETE` 的仓库，校验全部通过后按仓库提交。
