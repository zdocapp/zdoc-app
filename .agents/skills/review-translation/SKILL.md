---
name: review-translation
description: >-
  Audit and polish multilingual README translations for any zdoc.app repository
  using a script-first gate plus native-reader perspective review. Use when
  reviewing, proofreading, or auditing translations after new repo onboarding,
  incremental README updates, or an explicit quality check request.
---

# zdoc.app 译文独立审校流程（Review Pass）

本技能用于对任意仓库的多语言译文执行**生成与审校分离**的独立质检，**所有开源仓库一视同仁**。核心原则：**确定性结构校验全部交给脚本，Agent 只把注意力投入到脚本无法判定的母语可读性与语义准确度上。**

## 红线约束

* **禁止读取、打印、修改或提交任何 `.env` 文件**。
* **禁止擅自修改 `web/` 全局组件**（如广告位、招租位、布局或 Markdown 渲染管线）；若渲染体检发现站点级问题，仅记录在审查结论中供人工决策。
* **默认不执行 `git push` 或线上部署**，所有修复在本地完成校验后交由人工审阅。

## 执行步骤

### 1. 硬校验与上游一致性门禁（0 容错）

先用脚本兜底所有可机械判定的红线（代码块与语言标签、行内代码标识符、表格结构、标题层级、URL/相对路径、HTML 标签闭合、Callouts、元数据完整性），不要靠肉眼重复检查这些项：

```bash
node content/scripts/validate.mjs --repo {owner}/{repo} --strict
```

* 若需确认与上游 `main` 分支一致，先运行只读检查：
  ```bash
  node content/scripts/check-updates.mjs --repo {owner}/{repo}
  ```
* 任何 `ERROR` 或 `WARNING` 必须在进入人工语感审校前清零。

### 2. 换视角母语通读审校（原则驱动）

对目标仓库的所有已配置目标语种（`translations/*.md`）以及 `meta.json.descriptions` 全部 9 语种一视同仁逐一审校（若用户指定了特定语种或检查顺序，则按指定范围执行）。

* **范围控制**：首次翻译（`NEW`）或显式全文审查时通读全文；增量更新（`OUTDATED`）时优先基于 `git diff` **只审校本次新增/修改的段落及相邻上下文**，避免无意义的全文重读。
* **执行方式**：优先并行读取多语种译文并集中做局部替换，避免单语种多轮串行拉锯导致上下文膨胀；超大 README 可按语种分批审校。

**关键方法**：不要按英文母本逐句复译，而是**直接以目标语言母语技术读者的视角通读译文**；只在读到拗口、语义模糊或存疑处，才回查 `source/README.md` 核对原意。

仅围绕以下 4 项通用原则审校：

1. **语义准确与完整**：事实、逻辑条件、否定词、边界说明与原文一致，无隐性漏译、误译或擅自增删。
2. **母语技术表达自然度**：消除生硬的语序直译与翻译腔，符合目标语言技术文档的惯用措辞、术语习惯与标点排版规范。
3. **人称、语气与术语全文一致**：
   * 单一语种全文保持统一的人称与敬语体系（如德语统一 `du` 或 `Sie`，日语统一敬体或常体，韩语统一敬语体）。
   * 品牌名、产品模块名、`content/registry.json` 中声明的 `preserve_terms` 以及行业通用英文技术词全文保持一致，不被误翻或混翻。
4. **元数据一致性**：`meta.json.descriptions` 简洁准确，语种与语气和正文保持一致。

发现问题按三级收敛记录（每条注明「文件 + 行号 + 现译文 → 建议改法」）：
* **P0（必须修复）**：误译、漏译、语法硬伤、结构/渲染异常。
* **P1（强烈建议修复）**：明显翻译腔、人称或术语不统一、语域不恰当。
* **P2（可选润色）**：微小措辞或标点细节优化。

### 3. 精准修复、复验与可选渲染体检

1. **局部精准修复**：直接修复确认的 P0/P1（及低风险 P2）问题，仅改动问题句段，不重写无问题的既有段落。
2. **强制复验**：修复完成后必须重新运行严格校验，确保 **0 errors, 0 warnings**：
   ```bash
   node content/scripts/validate.mjs --repo {owner}/{repo} --strict
   ```
3. **渲染与资源体检（按需执行）**：当 README 包含复杂表格、`<picture>` 深浅色切换、大量图片/GIF 或大版本重构时：
   * 运行 `pnpm --dir web build`（若环境无全局 `pnpm`，使用 `npm --prefix web run build`）确认构建零报错。
   * 抽检产物页面的表格溢出、代码块高亮/复制、外链图片/GIF/Badge 可访问性及 `<picture>` 结构；若发现站点级体验问题，单独汇总给用户决策。
4. **交付摘要**：输出简洁的分级修复清单与复验结论，等待用户审核后决定提交或合并方式。
