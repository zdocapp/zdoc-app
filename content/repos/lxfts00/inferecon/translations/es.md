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

Herramienta de recopilación de información por inferencia: de inteligencia no estructurada a una lista estructurada de objetivos de ataque.

## Concepto principal

El reconocimiento tradicional de activos descubre información "cuya existencia es conocida" mediante escaneo y fuerza bruta. La **recopilación por inferencia** es la tercera dimensión: partir de una pila tecnológica conocida para inferir activos asociados ocultos.

```
JD 文本 → LLM 结构化提取 → 规则引擎推断 → 可信度验证 → 攻击面清单
```

Seis modos de inferencia: existencia, ausencia, convenciones de nomenclatura, pertenencia a infraestructura, extracción de datos no estructurados a estructurados e inferencia temporal.

Inferecon implementa primero los dos más prácticos: **extracción estructurada con LLM** + **inferencia por reglas de existencia**.

## Inicio rápido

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

## Soporte multimodelo

Incluye una capa de abstracción de Provider integrada que enruta las solicitudes hacia distintos LLM mediante una interfaz unificada:

| Alias | Modelo real | API |
|------|---------|-----|
| `claude` | Claude Sonnet 4.5 | Anthropic nativa |
| `claude-haiku` | Claude Haiku 4.5 | Anthropic nativa |
| `kimi` | Moonshot v1 128k | Compatible con OpenAI |
| `deepseek` | DeepSeek Chat | Compatible con OpenAI |
| `deepseek-reasoner` | DeepSeek Reasoner | Compatible con OpenAI |
| `glm` | GLM-4 Plus | Compatible con OpenAI |
| `glm-4-flash` | GLM-4 Flash | Compatible con OpenAI |

También admite la sintaxis con prefijo de Provider, como `deepseek/deepseek-chat` o `anthropic/claude-opus-4-8`.

## Configuración de API Key

Tres métodos, en orden de prioridad de mayor a menor:

1. **Variables de entorno** — `$env:DEEPSEEK_API_KEY = "sk-..."`
2. **Archivo .env del proyecto** — editar `.env` en el directorio raíz del proyecto (recomendado)
3. **Archivo .env de usuario** — `~/.inferecon.env` (compartido entre proyectos)

```env
# 项目根目录 .env
DEEPSEEK_API_KEY=sk-your-deepseek-key-here
ANTHROPIC_API_KEY=sk-ant-your-key-here
KIMI_API_KEY=sk-your-key-here
GLM_API_KEY=your-key-here
```

`.gitignore` ya está configurado para ignorar `.env` y `*.db`, por lo que las claves no se confirmarán en el repositorio.

## Ejemplo de formato de salida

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

## Estructura del proyecto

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

## Funcionalidades de la Fase 2

### Refuerzo de confianza entre fuentes

Cuando la misma tecnología aparece en varias ofertas de empleo (JD), la confianza se incrementa automáticamente (por defecto ×1.2, con un límite de 0.98).

### Registro de auditoría de inferencias

Cada inferencia se registra en la tabla `inference_records` con una cadena completa de relaciones:
- Tipo de inferencia (existential / cross_source_boost)
- Entidad de origen → entidad de destino
- Confianza base → confianza final
- Lógica de inferencia
- Estado de verificación (pending / verified / refuted)

### Paquetes de reglas modulares

Las reglas se almacenan como archivos YAML en el directorio `config/rules/` y todos los archivos `*.yaml` se cargan automáticamente.
Para añadir nuevas reglas, basta con crear un nuevo archivo YAML sin modificar el código.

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

### Verificación de inferencias (inferecon verify)

Lee de la base de datos las inferencias sin verificar y comprueba si los objetivos existen realmente mediante resolución DNS y conexión TCP.

```bash
inferecon verify              # 验证所有 pending 推断
inferecon verify --timeout 10 # 自定义超时
```

## Referencia de comandos CLI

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

## Pruebas

```bash
pytest                              # 运行全部测试（41 tests）
ruff check src/ tests/              # 代码质量检查
```
