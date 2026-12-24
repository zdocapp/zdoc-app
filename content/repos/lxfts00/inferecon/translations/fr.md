<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lxfts00/inferecon) | 
[English](https://zdoc.app/en/lxfts00/inferecon) | 
[Español](https://zdoc.app/es/lxfts00/inferecon) | 
[Français](https://zdoc.app/fr/lxfts00/inferecon) | 
[日本語](https://zdoc.app/ja/lxfts00/inferecon) | 
[한국어](https://zdoc.app/ko/lxfts00/inferecon) | 
[Português](https://zdoc.app/pt/lxfts00/inferecon) | 
[Русский](https://zdoc.app/ru/lxfts00/inferecon)
# Inferecon

Outil de collecte d'informations par inférence : du renseignement non structuré à une liste structurée de cibles d'attaque.

## Concept clé

La reconnaissance d'actifs traditionnelle découvre les informations « dont l'existence est connue » par scan et force brute. La **collecte par inférence** constitue la troisième dimension : partir d'une pile technologique connue pour déduire des actifs associés cachés.

```
JD 文本 → LLM 结构化提取 → 规则引擎推断 → 可信度验证 → 攻击面清单
```

Six modes d'inférence : existence, absence, conventions de nommage, rattachement d'infrastructure, extraction de données non structurées vers structurées et inférence temporelle.

Inferecon implémente d'abord les deux plus pratiques : **extraction structurée par LLM** + **inférence par règles d'existence**.

## Démarrage rapide

```bash
cd Projects/inferecon
pip install -e ".[dev]"

# 配置 API Key — 编辑项目根目录的 .env 文件
# DEEPSEEK_API_KEY=sk-your-key-here
# ANTHROPIC_API_KEY=sk-ant-your-key-here
# KIMI_API_KEY=sk-your-key-here
# GLM_API_KEY=your-key-here

# 分析一篇 JD
inferecon scan --jd-file job.txt --company "Acme Corp" --model deepseek

# 或直接用 python -m（不需要配置 PATH）
python -m src.cli.main scan --jd-file job.txt --model deepseek-reasoner

# 查看可用的 LLM provider
inferecon providers

# JSON 输出
inferecon scan --jd-file job.txt --output json --output-file result.json

# 验证推断出的目标（DNS/TCP 探测）
inferecon verify
```

## Prise en charge multimodèle

Une couche d'abstraction de Provider intégrée achemine les requêtes vers différents LLM via une interface unifiée :

| Alias | Modèle réel | API |
|------|---------|-----|
| `claude` | Claude Sonnet 4.5 | Anthropic native |
| `claude-haiku` | Claude Haiku 4.5 | Anthropic native |
| `kimi` | Moonshot v1 128k | Compatible OpenAI |
| `deepseek` | DeepSeek Chat | Compatible OpenAI |
| `deepseek-reasoner` | DeepSeek Reasoner | Compatible OpenAI |
| `glm` | GLM-4 Plus | Compatible OpenAI |
| `glm-4-flash` | GLM-4 Flash | Compatible OpenAI |

La syntaxe avec préfixe de Provider est également prise en charge, comme `deepseek/deepseek-chat` ou `anthropic/claude-opus-4-8`.

## Configuration de l'API Key

Trois méthodes, par ordre de priorité décroissant :

1. **Variables d'environnement** — `$env:DEEPSEEK_API_KEY = "sk-..."`
2. **Fichier .env du projet** — modifier `.env` à la racine du projet (recommandé)
3. **Fichier .env utilisateur** — `~/.inferecon.env` (partagé entre projets)

```env
# 项目根目录 .env
DEEPSEEK_API_KEY=sk-your-deepseek-key-here
ANTHROPIC_API_KEY=sk-ant-your-key-here
KIMI_API_KEY=sk-your-key-here
GLM_API_KEY=your-key-here
```

`.gitignore` est déjà configuré pour ignorer `.env` et `*.db` ; les clés ne seront pas commitées dans le dépôt.

## Exemple de mise en page de sortie

```
╭────────────────╮
│ Inferecon Scan │
│ 目标: AcmeCorp │
╰────────────────╯

📋 提取结果（Acme Corp / Senior Backend Engineer）

  技术栈 (8):
    🟢 Docker        0.95  存在性推断: Docker Compose → Docker
    🟢 Kubernetes     1.00  从JD提取
    🟢 Kafka          0.95  从JD提取
    ...

  推断 (5):
    🟡 etcd           0.95  K8s 默认使用 etcd 作为后端存储
    🟡 Kafka:9092     0.81  Kafka 默认监听 9092 端口
    ...

════════════════════════════════════════════
✅ 提取 8 项 | 💡 推断 5 项 | 🔤 1234 tokens
════════════════════════════════════════════
```

## Structure du projet

```
inferecon/
├── src/
│   ├── cli/
│   │   ├── main.py          # Click CLI 入口（scan / providers / verify）
│   │   └── output.py         # Rich 终端输出格式化
│   ├── extractors/
│   │   ├── base.py           # 提取器基类
│   │   └── jd_extractor.py   # 招聘 JD 提取器
│   ├── llm/
│   │   ├── client.py         # 多 Provider 统一接口（Anthropic + OpenAI 兼容）
│   │   ├── prompts.py        # 提示词模板
│   │   └── structured_output.py  # Pydantic 输出校验
│   ├── models/
│   │   ├── base.py           # SQLAlchemy Base
│   │   ├── entity.py         # 技术实体（technology/service/subdomain...）
│   │   ├── relationship.py   # 实体关系
│   │   ├── extraction.py     # 提取记录
│   │   └── inference_record.py   # 推断审计记录（Phase 2）
│   ├── store/
│   │   ├── database.py       # 异步 SQLite 连接管理
│   │   └── entity_store.py   # 实体 CRUD 操作
│   ├── inference/
│   │   └── existential.py    # 存在性推断引擎
│   └── verify/
│       └── verifier.py       # 推断验证器（DNS / TCP 探测）
├── config/
│   ├── default.yaml          # 默认配置（LLM fallback chain / 推断参数）
│   ├── prompts/
│   │   └── jd_extraction.yaml
│   └── rules/
│       ├── existential_rules.yaml  # 存在性推断规则（容器/数据库/CI/消息队列等）
│       └── web_apps.yaml           # Web 应用推断规则（网关/Swagger/认证等）
├── tests/
│   ├── test_llm/test_client.py           # LLM 路由和解析测试
│   ├── test_extractors/test_jd_extractor.py
│   └── test_inference/test_existential.py  # 推断引擎测试
├── pyproject.toml
├── .env.example              # （查看 .env 示例）
└── .gitignore
```

## Fonctionnalités de la phase 2

### Renforcement de confiance inter-sources

Lorsqu'une même technologie apparaît dans plusieurs offres d'emploi (JD), son indice de confiance est automatiquement relevé (par défaut ×1,2, plafonné à 0,98).

### Piste d'audit des inférences

Chaque inférence est consignée dans la table `inference_records` avec une chaîne complète de relations :
- Type d'inférence (existential / cross_source_boost)
- Entité source → entité cible
- Confiance de base → confiance finale
- Logique d'inférence
- État de vérification (pending / verified / refuted)

### Packs de règles modulaires

Les règles sont stockées sous forme de fichiers YAML dans le répertoire `config/rules/` ; tous les fichiers `*.yaml` sont chargés automatiquement.
Pour ajouter de nouvelles règles, il suffit de créer un nouveau fichier YAML sans modifier le code.

```yaml
# 规则格式示例
rules:
  - if_entity: {type: "technology", name: "Kubernetes"}
    then_entity: {type: "technology", name: "etcd"}
    confidence: 0.95
    logic: "K8s 默认使用 etcd 作为后端存储"
    additional:
      - {type: "service", name: "kube-apiserver:6443"}
```

### Vérification des inférences (inferecon verify)

Lit les inférences non vérifiées depuis la base de données et vérifie si les cibles existent réellement via résolution DNS et connexion TCP.

```bash
inferecon verify              # 验证所有 pending 推断
inferecon verify --timeout 10 # 自定义超时
```

## Référence des commandes CLI

```
inferecon scan      扫描目标（从 JD 提取 + 推断）
  --jd TEXT          粘贴 JD 文本
  --jd-file PATH     从文件读取 JD
  --company TEXT     公司名称
  --job-title TEXT   岗位名称
  --model TEXT       LLM 模型 (claude / kimi / deepseek / glm)
  --provider TEXT    强制指定 provider
  --output TEXT      输出格式 (rich / json)
  --output-file PATH JSON 输出文件路径
  --db-path PATH     数据库文件路径
  --no-infer         跳过推断阶段
  --verbose          详细日志

inferecon providers  列出可用的 LLM provider 和状态

inferecon verify     验证推断目标
  --db-path PATH     数据库文件路径
  --timeout FLOAT    验证超时（秒）
  --output TEXT      输出格式 (rich / json)
```

## Tests

```bash
pytest                              # 运行全部测试（41 tests）
ruff check src/ tests/              # 代码质量检查
```
