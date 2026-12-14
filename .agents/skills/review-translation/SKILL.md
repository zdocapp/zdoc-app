---
name: review-translation
description: >-
  Audit and polish multilingual README translations for any zdoc.app repository
  using a script-first gate plus native-reader perspective review. Use when
  reviewing, proofreading, or auditing translations after new repo onboarding,
  incremental README updates, or an explicit quality check request.
---

# zdoc.app 译文独立审校流程（Review Pass）

对任意仓库的多语言译文执行**生成与审校分离**的独立质检（所有仓库一视同仁）。核心原则：**确定性结构校验交给脚本，Agent 专注母语可读性与语义准确度。**

## 红线约束

* **禁止读取、打印、修改或提交任何 `.env` 文件**。
* **禁止擅自修改 `web/` 全局组件**（如广告位、布局或渲染管线）；站点级渲染问题仅记录在结论中供人工决策。
* **默认不执行 `git push` 或线上部署**。

## 执行步骤（默认手动单仓模式）

### 1. 硬校验与上游一致性门禁（0 容错）
先用脚本兜底代码块/语言标签、行内标识符、表格、标题层级、URL/相对路径、HTML 闭合、Callouts 与元数据：
```bash
node content/scripts/validate.mjs --repo {owner}/{repo} --strict
```
* 如需确认与上游 `main` 一致，先运行只读 `node content/scripts/check-updates.mjs --repo {owner}/{repo}`。
* 所有 `ERROR` / `WARNING` 须在进入语感审校前清零。

### 2. 母语视角通读审校（原则驱动）
* **范围与方式**：覆盖全部已配置 `translations/*.md` 及 `meta.json.descriptions` 全部 9 语种（指定语种则按指定执行）。`NEW`/全文审查通读全文；`OUTDATED` 仅基于 `git diff` 审校新增/修改段落及相邻上下文。优先并行读取多语种并集中局部替换，超大 README 按语种分批。
* **方法**：直接以**目标语言母语技术读者**视角通读译文，仅在拗口、模糊或存疑处回查 `source/README.md` 核对原意。
* **4 项审校原则**：
  1. **语义准确与完整**：事实、逻辑条件、否定词、边界说明与原文一致，无隐性漏译、误译或擅自增删；专门巡检 HTML 标签内面向读者的可见文本（尤其是 `<summary>` 折叠标题与 `<img alt>`），结合语义区分“原生报错/纯专名保留”与“通用问题/说明标题必须翻译”。
  2. **母语技术表达自然度**：消除生硬直译与翻译腔，符合目标语言技术文档惯用措辞与标点排版规范（`zh`/`ja` 自然段无多余硬折行）。
  3. **人称、语气与术语一致**：单一语种人称/敬语统一（如德语 `du`/`Sie`、日语敬体/常体、韩语敬语体）；品牌名、模块名、`content/registry.json` 中的 `preserve_terms` 及通用英文技术词（如 `framework`/`agent`/`SDK`/`CLI`）不误翻/混翻。
  4. **元数据一致性**：无论本仓配置多少正文目标语种（含仅 `zh` 预览仓），均须逐条核验 `meta.json.descriptions` 全部 9 语种的语义准确度、语法性数一致、通用技术词与标点规范。
* **三级记录**（每条注明「文件 + 行号 + 现译文 → 建议改法」）：
  * **P0（必修）**：误译、漏译、语法硬伤、结构/渲染异常。
  * **P1（强建议）**：明显翻译腔、人称/术语不统一、语域不当。
  * **P2（可选）**：微小措辞或标点润色。

### 3. 精准修复、复验与交付
1. **局部修复**：直接修复确认的 P0/P1（及低风险 P2），不重写无问题段落。
2. **强制复验**：运行 `node content/scripts/validate.mjs --repo {owner}/{repo} --strict` 确保 **0 errors, 0 warnings**。
3. **渲染体检（按需）**：含复杂表格、`<picture>` 深浅色切换、大量图片/GIF 或大改版时，运行 `pnpm --dir web build`（无全局 `pnpm` 时用 `npm --prefix web run build`），抽检表格溢出、代码块高亮/复制、外链资源与 `<picture>` 结构。
4. **交付**：输出分级修复清单与复验结论，等待用户审核决定提交或合并方式。

## 流水线自动模式（Pipeline Mode）

当由 `daily-maintenance` 派发的**全新独立子会话**调用时生效，相对上述默认流程仅调整以下 5 点：
1. **上下文隔离**：严禁与翻译阶段共享上下文；跳过 `check-updates.mjs`（若刚通过 `--strict` 可直接进第 2 步，修复后在第 3 步强制复验）。
2. **单轮收敛**：仅执行 **1 轮**审校与修复，**仅自动修复 P0/P1**，跳过纯主观 P2。
3. **跳过单仓构建**：跳过第 3.3 步 `web build`（由上层流程末尾全量构建兜底；潜在渲染风险仅在摘要标注待抽检路径）。
4. **禁碰 Git / Registry / Trending**：严禁执行 `git add` / `git commit`，严禁修改 `content/registry.json` 或越权修改 `content/trending/`（若发现从 Trending 拷贝过来的 `meta.json` 小语种瑕疵，仅修本仓 `meta.json` 并在摘要中备注）。
5. **无中断返回**：不等待人工确认，直接返回精简摘要（P0/P1 修复计数、核心修正要点、**显式填报 `meta.json` 9 语种核验结果**、可选待抽检提示）。
