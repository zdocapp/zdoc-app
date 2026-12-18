---
name: review-translation
description: >-
  对 zdoc.app 任意仓库的多语言 README 译文与 9 语种简介执行独立质检（脚本门禁 + 母语技术读者视角审校 + 精准修复）。用于新仓上架、增量更新、新增语种补全后的独立审校，或单独抽检润色指定仓库/语种的翻译质量。
---

# 单仓译文独立审校技能（`review-translation`）

> **执行角色**：Worker 子会话（上下文必须与 `translate-readme` 阶段完全隔离；也可由维护者手动单仓调用）。
> **核心原则**：确定性结构校验交给 `validate.mjs`，Agent 专注母语可读性、语义准确度与术语一致性。

---

## 一、输入契约

| 参数 | 说明 |
| :--- | :--- |
| `repo` | 目标仓库 `{owner}/{repo}` |
| `mode` | `full`（全文通读）/ `incremental`（仅审 `git diff` 变更段落及相邻上下文）/ `langs`（仅审指定语种全文） |
| `target_langs` | 待审语种列表，如 `["zh"]`、`["ja","ko"]` 或 `all`（默认全部已存在 `translations/*.md`） |
| `pipeline` | `false`（默认独立手动模式）/ `true`（流水线自动模式：单轮收敛、只修 P0/P1、跳过 `web build`、无中断返回） |

---

## 二、红线约束

1. **禁碰 `.env`**：禁止读取、打印、修改或提交任何 `.env` 文件。
2. **禁碰全局前端**：禁止修改 `web/` 全局组件；发现站点级渲染问题仅记录在摘要中交人工决策。
3. **禁碰 Git / Registry / Trending**：严禁执行 `git add` / `git commit` / `git push`，严禁修改 `content/registry.json` 或 `content/trending/`（若发现从 Trending 拷贝到本仓 `meta.json` 的简介瑕疵，仅修本仓 `meta.json` 并在摘要中备注）。

---

## 三、执行步骤

### 1. 硬校验门禁（0 容错）
先用脚本兜底代码块、语言标签、行内标识符、表格、标题层级、URL/相对路径、HTML 闭合、Callouts、中日硬折行与元数据：
```bash
# 全仓或标准审校：
node content/scripts/validate.mjs --repo {owner}/{repo} --strict
# 若仅审校部分语种且其他语种尚未落盘：
node content/scripts/validate.mjs --repo {owner}/{repo} --lang <lang1,lang2> --strict
```
* 独立手动模式下，如需确认与上游 `main` 一致，可先运行只读 `node content/scripts/check-updates.mjs --repo {owner}/{repo}`。
* 所有 `ERROR` / `WARNING` 须在进入语感审校前清零。

### 2. 母语视角通读审校
* **范围**：
  * `full` / `langs`：覆盖目标 `translations/*.md` 全文 + `meta.json.descriptions` 全部 **9 语种**；
  * `incremental`：先看 `git diff content/repos/{owner}/{repo}/source/README.md`，仅审校新增/修改段落及相邻上下文，并核验 `meta.json.descriptions` 9 语种。
  * 优先并行读取多语种并集中局部替换；超大 README 按语种分批。
* **方法**：直接以**目标语言母语技术读者**视角通读译文，在拗口、模糊或存疑处回查 `source/README.md` 核对原意。
* **4 项审校原则**：
  1. **语义准确与完整**：事实、逻辑条件、否定词、边界说明与原文一致，无漏译、误译或擅自增删；重点巡检 HTML 标签内可见文本（尤其是 `<summary>` 折叠标题与 `<img alt>`），区分“原生报错/纯专名保留”与“通用说明标题必须翻译”。
  2. **母语技术表达自然度**：消除翻译腔与逐词直译，符合目标语言技术文档惯用措辞与标点规范（`zh`/`ja` 自然段无多余硬折行）。
  3. **人称、语气与术语一致**：单一语种敬语/人称统一（德语 `du`/`Sie`、日语敬体/常体、韩语敬语体）；品牌名、模块名、`preserve_terms` 及通用英文技术词（如 `framework`/`agent`/`SDK`/`CLI`）不误翻、不混翻。
  4. **9 语种元数据一致**：无论本仓正文覆盖多少语种（含仅 `zh` 预览仓），均逐条核验 `meta.json.descriptions` 全部 9 语种的语义准确度、罗曼/斯拉夫语性数一致、通用技术词与标点规范。
* **问题分级**（每条注明「文件 + 行号 + 现译文 → 建议改法」）：
  * **P0（必修）**：误译、漏译、语法硬伤、结构/渲染异常。
  * **P1（强建议）**：明显翻译腔、人称/术语不统一、语域不当。
  * **P2（可选）**：微小措辞或标点润色。

### 3. 精准修复、复验与交付
1. **局部修复**：
   * 独立手动模式：修复确认的 P0/P1（及低风险 P2），不重写无问题段落；
   * 流水线模式（`pipeline: true`）：**仅执行 1 轮，仅自动修复 P0/P1**，跳过纯主观 P2。
2. **强制复验**：重新运行 `validate.mjs --repo {owner}/{repo} --strict`（或对应 `--lang`），确保 **0 errors, 0 warnings**。
3. **渲染体检（仅独立手动模式按需）**：含复杂表格、`<picture>` 深浅色切换、大量图片或大改版时，可运行 `pnpm --dir web build` 抽检渲染；流水线模式跳过单仓构建（由上层全量构建兜底，潜在风险在摘要标注待抽检路径）。
4. **输出回执**：
   * 独立手动模式：输出分级修复清单与复验结论，等待人工确认后续操作；
   * 流水线模式：无中断返回精简摘要——含 **P0/P1 修复计数**、**核心修正要点**、**显式 `meta.json` 9 语种核验结果**、可选待抽检页面提示。
