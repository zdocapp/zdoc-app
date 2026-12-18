---
name: translate-readme
description: >-
  将单个 GitHub 仓库的 source/README.md 翻译为指定 1~8 种目标语言，支持首次全量翻译、基于 git diff 的精准增量更新与新增语种补全，并自动补齐 9 语种简介与严格校验。当需要翻译某个仓库 README、补翻缺失语种或做单语种调试时使用。
---

# 单仓 README 翻译技能（`translate-readme`）

> **执行角色**：Worker 子会话（可由 `sync-repo` / `daily-maintenance` 独立派发，也可由维护者手动单仓调用）。
> **定位**：本项目所有 README 翻译规则、格式红线与增量策略的**唯一真源**。

---

## 一、输入契约

调用时需明确以下参数（手动模式下缺省值自动从 `content/registry.json` 与 `meta.json` 推导）：

| 参数 | 说明 |
| :--- | :--- |
| `repo` | 目标仓库 `{owner}/{repo}`（严格区分大小写） |
| `mode` | `full`（首次全量翻译）/ `incremental`（基于 `git diff` 增量更新）/ `expand`（仅补翻新增或缺失语种） |
| `target_langs` | 目标语种列表，如 `["zh"]`、`["ja","ko"]` 或 `all`（按 `registry.json` 与 `source.lang` 自动展开） |
| `preserve_terms` | 强制保留不翻译的专有名词列表（合并自 `registry.json` 与调用入参） |
| `write_meta` | `true`（默认，单子会话完成本仓时顺带补全 `descriptions` 并调用 `update-meta.mjs`）/ `false`（超大仓按语种并发扇出时，子会话只写 `translations/{lang}.md`，由主会话统一合并 `meta.json`） |

---

## 二、红线约束（严格遵守）

1. **禁碰 `.env`**：禁止读取、打印、修改或提交任何 `.env` 文件。
2. **目录隔离**：仅可读写目标仓库目录 `content/repos/{owner}/{repo}/`（及只读 `git diff`、`validate.mjs`）。
3. **流水线禁碰 Git 与 Registry**：在流水线子会话模式下，**严禁**执行 `git add` / `git commit` / `git push`，**严禁**修改 `content/registry.json` 或其他仓库目录。
4. **必须原样保留（禁止翻译或篡改）**：
   * 所有围栏代码块（`` ``` `` / `~~~` 及其语言标识、内部注释原则上不翻译）、行内代码（`` `...` ``）、CLI 命令、环境变量名、配置键名、文件路径、版本号、API/函数/类名；
   * 所有 URL、相对路径（`./docs/...`、`assets/logo.png`）、图片 `src`、徽章 URL、锚点 ID（`<a id="...">`）——前端构建会自动重写相对路径，严禁手工改写；
   * 所有 HTML 标签（`<p>`、`<details>`、`<summary>`、`<table>`、`<img>`、`<picture>`、`<source>` 等）及其属性必须完整闭合，仅翻译面向读者的可见文本（如 `<summary>` 标题、表格单元格文字、图片 `alt` 文本）；
   * GitHub Callouts 标签 `[!NOTE]`、`[!TIP]`、`[!IMPORTANT]`、`[!WARNING]`、`[!CAUTION]` 严格保持英文大写原样，仅翻译正文；
   * 多语言导航栏（如 `English | 中文 | 日本語` 或指向 `zdoc.app` / `README_zh.md` 的语言自称与链接）保持原样；
   * `preserve_terms` 中的词汇、品牌名、开源项目名、协议名（如 MIT License）及目标语言中通用保留的技术词（如 `SDK`、`CLI`、`MCP`、`LLM`、`Docker`、`GitHub`）。
5. **绝对禁止**：
   * 禁止在译文开头/结尾添加任何原文不存在的前言、译者注或说明；
   * 禁止添加原 README 不存在的 YAML Frontmatter（`--- ... ---`）；
   * 禁止偷懒省略、截断（如 `...（略）`）或残留占位符（`<x-sep>`、`<!-- block-... -->`）。

---

## 三、9 种支持语言风格指南

| 代码 | 语言 | 风格要求 |
| :--- | :--- | :--- |
| `de` | Deutsch | 自然严谨的技术德语，全文人称（`du`/`Sie`）统一 |
| `en` | English | 清晰地道的技术英语 |
| `es` | Español | 通用国际技术西班牙语，注意名词性数一致 |
| `fr` | Français | 规范技术法语，注意性数配合与专业术语准确 |
| `ja` | 日本語 | 自然礼貌的技术文档日语（です/ます 或常体全文一致）；**自然段必须合并硬折行** |
| `ko` | 한국어 | 自然流畅的技术韩语（합니다/해요 或简洁文档体全文一致） |
| `pt` | Português | 通用技术葡萄牙语，注意性数配合 |
| `ru` | Русский | 规范技术俄语，注意格位与性数一致 |
| `zh` | 简体中文 | 专业流畅、符合中文技术社区习惯，中英文间适度留白；**自然段必须合并硬折行** |

> **中日自然段去硬折行**：当源 README 采用 ~80 列硬折行或句末单换行时，译为 `zh` / `ja` 须将同一自然段合并为连续单行（列表项、标题、代码块、显式双空格/`\`/`<br>` 与 HTML 块内部除外），避免 CommonMark 渲染出多余空格。

---

## 四、执行步骤

### 1. 核对源语言与目标范围
1. 读取 `content/repos/{owner}/{repo}/meta.json` 与 `source/README.md`。
2. **核验 `source.lang`**：脚本初判为启发式结果；若与正文真实语言不符（仅首次/补全时检查），通过以下命令修正：
   ```bash
   node content/scripts/update-meta.mjs --repo {owner}/{repo} --source-lang <真实语种>
   ```
3. 确定最终待翻译语种清单（排除 `source.lang`）。

### 2. 按模式执行翻译

* **模式 A：`full`（首次全量）或 `expand`（补翻新增/缺失语种）**
  1. 通读 `source/README.md` 全文，完整翻译每一个章节、表格行、列表项及 HTML 可见文本，分别写入 `content/repos/{owner}/{repo}/translations/{lang}.md`。
  2. 保持标题层级（`#` 数量）、表格列数、列表缩进层级与原文严格一致。
  3. 当 `write_meta: true` 时，同步补齐 `meta.json.descriptions` 全部 **9 种语言**（即使正文只翻部分语种，也必须补全 9 语种简介以保障全站列表展示完整；若原仓库简介为空字符串 `""`，各语种均保持 `""`；若原 GitHub 简介语种与 `source.lang` 不一致，同时修正 `descriptions[source.lang]`）。

* **模式 B：`incremental`（上游 README 更新）**
  1. 先查看本次上游变更：
     ```bash
     git diff content/repos/{owner}/{repo}/source/README.md
     ```
  2. **精准局部编辑优先**：仅修改各 `translations/{lang}.md` 中与 `git diff` 对应的段落、标题、表格行或链接，保持未改动段落与既有译文原样不动，防止风格漂移。
  3. 仅当上游 README 实质重写超过 60% 或旧译文结构明显损坏时，才回退为全文重译。
  4. 若 `meta.json.descriptions[source.lang]` 有变化或存在缺失语种，同步补齐更新。

### 3. 更新元数据并运行硬校验

* **`write_meta: true`（默认模式）**：
  1. 调用确定性脚本写入真实 UTC 时间戳与当前 `source.sha`（禁止手工编造时间）：
     ```bash
     node content/scripts/update-meta.mjs --repo {owner}/{repo} --lang <lang1,lang2,...>
     ```
  2. 运行严格校验，确保 **0 errors, 0 warnings**（若有问题立即修复并复跑）：
     ```bash
     node content/scripts/validate.mjs --repo {owner}/{repo} --strict
     ```

* **`write_meta: false`（超大仓单/子集语种并发扇出模式）**：
  1. 不改 `meta.json`（避免并发写冲突）。
  2. 运行单/子集语种正文校验，确保 **0 errors, 0 warnings**：
     ```bash
     node content/scripts/validate.mjs --repo {owner}/{repo} --lang <lang1,lang2> --strict
     ```

---

## 五、交付回执

* **独立手动模式**：汇报已翻译语种、是否修正 `source.lang`、`descriptions` 补全情况及 `validate.mjs --strict` 结果，不自动 `git commit`（除非用户要求）。
* **流水线子会话模式**：直接返回精简回执（仓库、模式、已写语种、`descriptions` 状态、校验结果 `0 errors / 0 warnings` 及任何需审校关注的潜在难点），不等待人工确认。
