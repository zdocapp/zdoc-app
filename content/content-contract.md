# `zdoc-content` 数据契约规范（v1）

> 本文档定义 **外部翻译 Agent（生产端）** 与 **`zdoc-web`（消费端）** 之间唯一的接口合同。  
> 双方完全通过 `zdoc-content` Git 仓库中的文件进行协作，互不依赖实现细节。

---

## 1. 支持语言表

所有语言代码严格使用 ISO 639-1 小写两位码，按字母序固定为 9 种：

`de`（德语）、`en`（英语）、`es`（西班牙语）、`fr`（法语）、`ja`（日语）、`ko`（韩语）、`pt`（葡萄牙语）、`ru`（俄语）、`zh`（简体中文）

* 每个仓库除源语言 `source.lang` 外，统一生成其余 **8 种**目标语言译文（若源语言不在上述 9 种内，标记 `source.lang` 为 `"und"` 并翻译全部 9 种）。

---

## 2. 仓库目录结构

```text
zdoc-content/
├── registry.json                      # 维护清单（人工维护，Agent 读取）
└── repos/
    └── {owner}/                       # 保留 GitHub 原始大小写（如 Significant-Gravitas）
        └── {repo}/                    # 保留 GitHub 原始大小写（如 AutoGPT）
            ├── meta.json              # 仓库元数据与译文状态（Agent 维护）
            ├── source/
            │   └── README.md          # 上游源语言 README 快照（Agent 维护）
            └── translations/
                ├── de.md              # 德语译文（除 source.lang 外的其余 8 种）
                ├── es.md
                ├── fr.md
                ├── ja.md
                ├── ko.md
                ├── pt.md
                ├── ru.md
                └── zh.md
```

### 大小写与路径约定
* `repos/{owner}/{repo}/` 路径必须保留 GitHub 仓库的原始大小写（与外部 README 中嵌入的 zdoc 链接一致）。
* `zdoc-web` 在构建或路由匹配时，可额外兼容大小写不敏感重定向，避免用户输入全小写路径 404。
* `source/README.md` 固定命名为 `README.md`（即使原仓库中是 `readme.md` 或 `docs/README.md`），原始文件名与路径记录在 `meta.json` 的 `source.path` 字段中。

---

## 3. 文件 Schema 规范

### 3.1 `registry.json`（任务清单）

由人工增删维护，外部 Agent 每日按此文件遍历检查更新。

```json
{
  "schema_version": 1,
  "supported_langs": ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"],
  "repos": [
    {
      "owner": "Significant-Gravitas",
      "repo": "AutoGPT",
      "enabled": true,
      "featured": true,
      "has_zdoc_link": true,
      "preserve_terms": []
    }
  ]
}
```

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :---: | :--- |
| `schema_version` | `1` | 是 | 契约版本号 |
| `supported_langs` | `string[]` | 是 | 全局支持的 9 种语言代码 |
| `repos[].owner` | `string` | 是 | GitHub 组织/用户名（原始大小写） |
| `repos[].repo` | `string` | 是 | GitHub 仓库名（原始大小写） |
| `repos[].enabled` | `boolean` | 是 | `false` 时 Agent 跳过更新（已产出内容是否展示由前端决定，默认仅渲染 `enabled: true`） |
| `repos[].featured` | `boolean` | 是 | 是否展示在首页「推荐项目」列表 |
| `repos[].has_zdoc_link` | `boolean` | 是 | 是否已嵌入 zdoc 外链（用于决定中文页是否展示赞助商横幅等运营策略） |
| `repos[].preserve_terms` | `string[]` | 是 | 翻译时强制保留不翻译的专有名词列表（默认 `[]`） |
| `repos[].aliases` | `string[]` | 否 | 历史仓库名/旧组织名列表（如 `["old-org/old-repo"]`）；由 `check-updates.mjs` 在探测到上游改名/迁组时自动写入，构建期并入 `repo-case-map.json` 自动触发 301 重定向 |
| `repos[].auto_sync` | `boolean` | 否 | 默认 `true`；设为 `false` 时停止每日增量巡检与翻译开销，但保留已发布的静态页面（不 404） |
| `repos[].preview_since` | `string` | 否 | `YYYY-MM-DD` 格式，记录预览收录日期；检测到上游 README 已嵌入 zdoc 链接时自动清除并开启 `has_zdoc_link: true`，满 14 天未挂链则自动设 `auto_sync: false` |
| `repos[].origin` | `string` | 否 | 可选来源标识（如 `"trending"`），用于区分自动从 GitHub Trending 预览收录的仓库并支持后台转化分析 |
| `repos[].target_langs` | `string[]` | 否 | 可选覆盖项；缺省时默认覆盖 `supported_langs` 中除 `source.lang` 外的全部语种 |

> **排序约定**：`repos` 数组的先后顺序即首页「推荐项目（`featured: true`）」的展示顺序（按收录时间依次向下排）。**后续新增收录仓库必须追加到 `repos` 数组末尾**，不要插在中间或按星标/字母顺序重排。

---

### 3.2 `repos/{owner}/{repo}/meta.json`（仓库元数据）

由外部 Agent 在首次收录及每次同步更新时写入。

```json
{
  "schema_version": 1,
  "owner": "Significant-Gravitas",
  "repo": "AutoGPT",
  "default_branch": "master",
  "stargazers_count": 187791,
  "topics": ["ai", "agents", "gpt"],
  "featured": true,
  "has_zdoc_link": true,
  "source": {
    "lang": "en",
    "path": "README.md",
    "sha": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4",
    "committed_at": "2026-11-28T10:00:00Z"
  },
  "descriptions": {
    "de": "...",
    "en": "AutoGPT is the vision of accessible AI for everyone...",
    "es": "...",
    "fr": "...",
    "ja": "...",
    "ko": "...",
    "pt": "...",
    "ru": "...",
    "zh": "AutoGPT 致力于让每个人都能轻松使用 AI..."
  },
  "translations": {
    "de": { "source_sha": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4", "translated_at": "2026-11-29T01:10:00Z" },
    "es": { "source_sha": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4", "translated_at": "2026-11-29T01:11:00Z" },
    "fr": { "source_sha": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4", "translated_at": "2026-11-29T01:12:00Z" },
    "ja": { "source_sha": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4", "translated_at": "2026-11-29T01:13:00Z" },
    "ko": { "source_sha": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4", "translated_at": "2026-11-29T01:14:00Z" },
    "pt": { "source_sha": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4", "translated_at": "2026-11-29T01:15:00Z" },
    "ru": { "source_sha": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4", "translated_at": "2026-11-29T01:16:00Z" },
    "zh": { "source_sha": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4", "translated_at": "2026-11-29T01:17:00Z" }
  }
}
```

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :---: | :--- |
| `schema_version` | `1` | 是 | 契约版本号 |
| `owner` / `repo` | `string` | 是 | 与目录名严格一致 |
| `default_branch` | `string` | 是 | GitHub 仓库默认分支，用于构建期修复相对链接与图片路径 |
| `stargazers_count` | `number` | 是 | 仓库 Star 数（用于首页卡片展示与排序） |
| `topics` | `string[]` | 是 | GitHub 仓库 Topics（用于页面 SEO `keywords`） |
| `featured` | `boolean` | 是 | 同步自 `registry.json` |
| `has_zdoc_link` | `boolean` | 是 | 同步自 `registry.json` |
| `source.lang` | `string` | 是 | 源语言代码（9 种之一或 `"und"`） |
| `source.path` | `string` | 是 | 原仓库中 README 的相对路径（如 `"README.md"`） |
| `source.sha` | `string` | 是 | GitHub Blob SHA（用于增量更新检测） |
| `source.committed_at` | `string` | 是 | ISO 8601 UTC 时间，该 README 最近一次提交时间 |
| `descriptions` | `Record<lang, string>` | 是 | 仓库简介的原语言及各目标语言译文（用于首页卡片与 `<meta name="description">`） |
| `translations` | `Record<lang, { source_sha, translated_at }>` | 是 | 每种目标译文的元数据；**不包含 `source.lang` 本身** |

---

### 3.3 `translations/{lang}.md`（译文文件）

* 必须是**纯净的 UTF-8 Markdown 文本**（不附加自定义 YAML frontmatter，以免污染下载的 `.md` 和复制给 LLM 的内容）。
* 不得包含翻译注释标记（如旧版 `<!-- block-id -->`）。
* 必须完整保留原始 Markdown 结构：代码块（含语言标识）、表格列数、HTML 标签闭合、图片 URL、链接地址、锚点及相对路径（相对路径修复由前端构建期统一处理，Agent 不必重写相对链接）。

---

## 4. 生产与消费协作约束

### 4.1 生产端（外部 Agent）
1. **无变更不修改**：如果 GitHub 返回的 README `sha === meta.json.source.sha` 且 8 种目标语言均已存在且 `translations[lang].source_sha === source.sha`，则仅可按需刷新 `stargazers_count`/`topics`（或直接跳过），不得无故改动译文文件。
2. **增量更新方式**：检测到 `sha` 变化时，先覆盖 `source/README.md`，基于 `git diff` 增量更新各 `translations/{lang}.md`，最后统一更新 `meta.json` 中的 `source.sha`、`committed_at`、`translations[lang].source_sha`、`translated_at`。
3. **原子性**：单仓库更新完成并通过基础校验后再 commit；单个仓库失败（如原仓库 404/归档）不影响其余仓库正常更新。

### 4.2 消费端（`zdoc-web`）
1. 构建期扫描 `repos/*/*/meta.json`（可结合 `registry.json` 过滤 `enabled: true`）。
2. 对于每个仓库：
   * 若 `locale === meta.source.lang`：读取 `source/README.md` 渲染，标记为 `original`，显示 `source.committed_at`。
   * 若 `translations/{locale}.md` 存在：读取译文渲染，显示 `translations[locale].translated_at`；当 `translations[locale].source_sha === meta.source.sha` 时标记为「已是最新」。
3. 构建期同步输出 `/raw/{locale}/{owner}/{repo}.md`，供前端“复制给 LLM”与“下载 Markdown”功能按需获取。

---

## 5. 自动校验清单（CI / Agent 交付前自检）

每次提交 `zdoc-content` 前应满足以下校验（后续可写成 ~80 行 Node 校验脚本）：
1. `registry.json` 与所有 `meta.json` 均为合法 JSON 且 `schema_version === 1`。
2. `meta.json` 中的 `owner` / `repo` 与所在目录名严格一致。
3. `source/README.md` 存在且非空。
4. `meta.json.translations` 中声明的每一种语言，对应的 `translations/{lang}.md` 文件必须存在且非空；反之亦然（无孤立文件）。
5. `meta.json.translations` 中不包含 `source.lang`。
6. `descriptions` 至少包含 `source.lang` 与所有已译语言（若原仓库无 description，允许为空字符串 `""`）。
