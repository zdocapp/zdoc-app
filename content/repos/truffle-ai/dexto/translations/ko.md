Dexto 2.0 CLI: Dexto 클라우드 에이전트, 채팅, 샌드박스 및 Sites를 관리하고 터미널에서 AI 에이전트를 실행하세요.

Node.js 20 이상에서 동작하며 22를 권장합니다. npm을 사용하세요. 한 번만 설치하면 됩니다:

```sh
npm install -g dexto
```

npm이 EACCES 오류로 실패하면 sudo를 사용하지 말고 [설치 스크립트](https://www.dexto.ai/docs/cli/#install-script) 를 사용하세요
(`~/.dexto` 아래에 설치되며 관리자 권한이 필요하지 않습니다).

`dexto login --device` 는 stderr에 링크와 코드를 출력한 뒤 승인을 기다립니다. 대기하는 동안 출력을 읽을 수 있도록
실행한 다음, 두 정보를 사용자에게 전달하세요.
사용자 대신 로그인을 승인하지 마세요. 첫 번째 계정 결과를 확인하세요:

```sh
dexto whoami --json
```

성공 시 계정 ID와 함께 종료 코드 0을 반환합니다. 로그아웃된 계정 명령은 종료 코드 3과
`needs_sign_in` 으로 종료됩니다. 헤드리스 머신에서는 `dexto login --device` 를 실행한 뒤 다시 시도하세요. 설치와
`dexto --version` 에는 로그인이 필요하지 않습니다. 계정 및 워크스페이스 요청에는 로그인이 필요하며, 모델 실행에는
구성된 모델이나 크레딧도 필요합니다. 이 확인은 모델 실행을 시작하지 않습니다.

인증 순서: 모든 명령은 `--api-key`, `DEXTO_API_KEY`, 프로필에 저장된 `dexto login` 로그인 또는 API 키 순으로 사용하므로, 실행 시 설정된 키(`.env` 파일에 있는 키 포함)가 로그인보다 우선하며 해당 키의 조직에 청구됩니다. 로그인을 사용하려면 `DEXTO_API_KEY` 를 해제하세요. `dexto whoami` 가 사용 중인 인증을 표시합니다.

Google 또는 GitHub로 가입하는 신규 사용자에게는 인증된 이메일당 1회 $5 사용 크레딧이 제공됩니다.

<a href="https://dexto.ai">
  <div align="center">
    <picture>
      <source media="(prefers-color-scheme: light)" srcset=".github/assets/dexto_logo_light.svg">
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/dexto_logo_dark.svg">
      <img alt="Dexto" src=".github/assets/dexto_logo_dark.svg" width="55%" style="max-width: 1000px; padding: 48px 8px;">
    </picture>
  </div>
</a>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Beta-yellow">
  <img src="https://img.shields.io/badge/License-Elastic%202.0-blue.svg">
  <a href="https://discord.gg/GFzWFAAZcm"><img src="https://img.shields.io/badge/Discord-Join%20Chat-7289da?logo=discord&logoColor=white"></a>
  <a href="https://deepwiki.com/truffle-ai/dexto"><img src="https://deepwiki.com/badge.svg"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
<p align="center">
<a href="https://zdoc.app/de/truffle-ai/dexto">Deutsch</a> |
<a href="https://zdoc.app/en/truffle-ai/dexto">English</a> |
<a href="https://zdoc.app/es/truffle-ai/dexto">Español</a> |
<a href="https://zdoc.app/fr/truffle-ai/dexto">français</a> |
<a href="https://zdoc.app/ja/truffle-ai/dexto">日本語</a> |
<a href="https://zdoc.app/ko/truffle-ai/dexto">한국어</a> |
<a href="https://zdoc.app/pt/truffle-ai/dexto">Português</a> |
<a href="https://zdoc.app/ru/truffle-ai/dexto">Русский</a> |
<a href="https://zdoc.app/zh/truffle-ai/dexto">中文</a>
</p>

<p align="center"><b>AI 애플리케이션을 위한 오픈 에이전트 하네스 — 강력한 코딩 에이전트가 기본 포함되어 있습니다.</b></p>

<div align="center">
  <img src=".github/assets/dexto_title.gif" alt="Dexto Demo" width="600" />
</div>

---

## Dexto란 무엇인가요?

Dexto는 **에이전트 하네스(agent harness)** 입니다. LLM을 행동을 수행하고, 컨텍스트를 기억하며, 오류에서 복구할 수 있는 신뢰할 수 있는 상태 저장 에이전트로 전환하는 오케스트레이션 계층입니다.

AI 에이전트를 위한 운영체제처럼 생각할 수 있습니다:

| 구성 요소 | 비유 | 역할 |
|-----------|---------|------|
| **LLM** | CPU | 원시 연산 능력 |
| **컨텍스트 윈도우** | RAM | 작업 메모리 |
| **Dexto** | 운영체제 | 오케스트레이션, 상태, 도구, 복구 |
| **내 에이전트** | 애플리케이션 | 도메인별 로직 및 클라이언트 |

### 왜 Dexto인가요?

- **설정 기반**: YAML로 에이전트를 정의하세요. 코드를 건드리지 않고 모델과 도구를 교체할 수 있습니다.
- **올인원 내장**: 세션 관리, 도구 오케스트레이션, 메모리, 멀티모달 지원 및 관측성을 기본 제공합니다.
- **어디서나 실행**: 로컬, 클라우드 또는 하이브리드. CLI, Discord, Telegram 또는 앱에 임베드하여 실행할 수 있습니다.

### 무엇을 구축할 수 있나요?

- **코딩 에이전트** – 자율적으로 코드를 작성, 디버깅 및 리팩터링
- **자율 에이전트** – 사용자 목표에 맞춰 계획, 실행 및 적응
- **디지털 컴패니언** – 컨텍스트를 기억하고 필요를 예측하는 어시스턴트
- **MCP 클라이언트 및 서버** – Model Context Protocol을 통해 도구, 파일, API 연결
- **멀티 에이전트 시스템** – 협업하고 작업을 위임하며 복잡한 과제를 함께 해결하는 에이전트

---

## 코딩 에이전트

Dexto에는 CLI를 통해 즉시 사용할 수 있는 **프로덕션 수준의 코딩 에이전트** 가 포함되어 있습니다.

```bash
# Launch the coding agent (default)
dexto

# Or explicitly
dexto --agent coding-agent
```

**할 수 있는 작업:**
- 처음부터 새 앱 구축
- 전체 코드베이스에 걸쳐 코드 읽기, 쓰기 및 리팩터링
- 셸 명령 실행 및 테스트 실행
- 탐색 및 계획을 위한 전문 서브 에이전트 생성
- 영구 메모리를 통해 세션 간 컨텍스트 기억
- 50개 이상의 LLM과 연동(대화 도중 모델 전환 가능)

**바로 사용할 수 있는 인터페이스:**
- **CLI** – `/commands`, 스트리밍 출력 및 세션 관리를 갖춘 터미널 네이티브 환경

코딩 에이전트는 구축할 수 있는 것의 한 예일 뿐입니다. YAML 구성을 정의하여 나만의 에이전트를 만들어 보세요. 동일한 아키텍처에 당신의 도메인만 담으면 됩니다.

---

## 빠른 시작

### 설치

```bash
npm install -g dexto

# Alternative: native installer (no sudo)
# macOS / Linux / WSL
curl -fsSL https://dexto.ai/install | sh

# Windows PowerShell
irm https://dexto.ai/install.ps1 | iex

# Or build from source
git clone https://github.com/truffle-ai/dexto.git
cd dexto && pnpm install && pnpm install-cli
```

업그레이드/제거 및 마이그레이션 문제 해결은 문서에서 확인할 수 있습니다:
- 설치 가이드: https://cli.dexto.ai/docs/getting-started/installation
- CLI 명령 레퍼런스: https://cli.dexto.ai/docs/guides/cli/overview

### 실행

```bash
# Start Dexto (first run: `dexto login`, or set a provider key such as ANTHROPIC_API_KEY)
dexto
```

**추가 옵션:**

```bash
dexto -p "create a landing page for a coffee shop" # One-shot task
dexto --auto-approve "refactor this codebase"      # Skip confirmations
dexto -m claude-sonnet-4-5-20250929                # Switch models
dexto --help                                       # Explore all options
```

**대화형 CLI 내부에서** `/` 를 입력하면 모델 전환, 세션 관리, 도구 구성 등의 명령을 탐색할 수 있습니다.

### 설정 관리

대화형 CLI 내부에서 `/model` 로 모델을 전환하거나 `-m <model>` 을 전달하세요.

로그는 `~/.dexto/logs/` 에 저장됩니다. 상세 출력을 보려면 `DEXTO_LOG_LEVEL=debug` 를 사용하세요.

---

## 핵심 기능

### 50개 이상의 LLM, 즉시 전환

코드 변경이나 재시작 없이 대화 도중 모델을 전환하세요.

| 제공자 | 모델 |
|----------|--------|
| **OpenAI** | gpt-5.2, gpt-5.2-pro, gpt-5.2-codex, o4-mini |
| **Anthropic** | Claude Sonnet, Opus, Haiku(확장 사고 포함) |
| **Google** | Gemini 3 Pro, 2.5 Pro/Flash |
| **Groq** | Llama 4, Qwen, DeepSeek |
| **xAI** | Grok 4, Grok 3 |
| **로컬** | Ollama, node-llama-cpp를 통한 GGUF(Llama, Qwen, Mistral 등) |
| **+ 게이트웨이** | OpenRouter, AWS Bedrock, Vertex AI, LiteLLM |

**개인정보 보호를 위한 로컬 실행**: 로컬 모델은 자동 GPU 감지(Metal, CUDA, Vulkan)를 통해 데이터를 사용자 머신에 보관합니다.

### MCP 통합(30개 이상의 도구)

Puppeteer, Linear, ElevenLabs, Firecrawl, Sora 등 Model Context Protocol 서버에 연결하세요.

```yaml
# agents/my-agent.yml
mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
  browser:
    type: stdio
    command: npx
    args: ['-y', '@anthropics/mcp-server-puppeteer']
```

CLI에서 `/mcp` 명령으로 서버를 탐색하고 추가할 수 있습니다.

### Human-in-the-Loop 제어

에이전트가 수행할 수 있는 작업을 세밀하게 제어합니다:

```yaml
permissions:
  mode: asks-you         # Asks you: approve file edits, shell commands and other changes
  # mode: full-access    # Full access: run tools without asking
  toolPolicies:
    alwaysAllow:
      - mcp--filesystem--read_file
      - mcp--filesystem--list_directory
```

에이전트는 세션별로 사용자가 승인한 도구를 기억합니다.

### 영구 세션 및 메모리

대화는 재시작 후에도 유지됩니다. 에이전트 동작을 형성하는 메모리를 생성하세요.

```bash
# Continue last conversation
dexto -c

# Resume specific session
dexto -r session-abc123

# Read a chat's messages
dexto chat history session-abc123 --local
```

### 멀티 에이전트 시스템

에이전트는 복잡한 하위 작업을 처리하기 위해 전문 서브 에이전트를 생성할 수 있습니다. 코딩 에이전트는 이를 사용해 탐색 작업을 위임합니다:

```yaml
# In your agent config
tools:
  - type: agent-spawner
    allowedAgents: ["explore-agent"]
    maxConcurrentAgents: 5
    defaultTimeout: 300000  # 5 minutes
```

**내장 서브 에이전트:**
- **explore-agent** – 빠르고 읽기 전용인 코드베이스 탐색

[에이전트 레지스트리](#agent-registry) 에 있는 모든 에이전트(직접 만들고 등록한 사용자 정의 에이전트 포함)를 서브 에이전트로 실행할 수 있습니다.

서브 에이전트는 일시적으로 실행되고 완료 후 자동 정리되며, 도구 승인을 상위 에이전트로 전달하므로 사용자는 하나의 통합된 승인 흐름만 보게 됩니다.

---

## 실행 모드

| 모드 | 명령 | 사용 사례 |
|------|---------|----------|
| **CLI** | `dexto` | 터미널에서의 대화형 채팅 |
| **Headless** | `dexto run "task"` | 단일 작업; 파이프 연결 시 JSON 출력 |

플랫폼 연동: [Discord](examples/discord-bot/), [Telegram](examples/telegram-bot/)

---

## Dexto Agents SDK

프로그래밍 방식으로 AI 에이전트를 구축하세요. CLI가 하는 모든 작업을 코드에서도 수행할 수 있습니다.

```bash
npm install @dexto/core
```

```typescript
import { DextoAgent } from '@dexto/core';

const agent = new DextoAgent({
  llm: { provider: 'openai', model: 'gpt-5.2', apiKey: process.env.OPENAI_API_KEY }
});
await agent.start();

const session = await agent.createSession();
const response = await agent.generate('What is TypeScript?', session.id);
console.log(response.content);

// Streaming
for await (const event of await agent.stream('Write a story', session.id)) {
  if (event.name === 'llm:chunk') process.stdout.write(event.content);
}

// Multimodal
await agent.generate([
  { type: 'text', text: 'Describe this image' },
  { type: 'image', image: base64Data, mimeType: 'image/png' }
], session.id);

// Switch models mid-conversation
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });
```

**프로그래밍 방식으로 서버 시작:**

프로그래밍 방식으로 Dexto 서버를 시작하여 에이전트 백엔드와 상호작용하고 관리할 수 있는 REST 및 SSE 스트리밍 API를 노출할 수 있습니다.

```typescript
import { DextoAgent } from '@dexto/core';
import { loadAgentConfig, startHonoApiServer } from 'dexto';

const config = await loadAgentConfig('./agents/my-agent.yml');
const agent = new DextoAgent(config);
const { server } = await startHonoApiServer(agent, 3001);
// POST /api/message, GET /api/sessions, etc.
```

이를 통해 전체 REST 및 SSE API를 갖춘 HTTP 서버가 시작되어 웹 프론트엔드, 웹훅 및 기타 서비스와 연동할 수 있습니다. 사용 가능한 엔드포인트는 [REST API 문서](https://cli.dexto.ai/api/rest/) 를 참조하세요.

<details>
<summary><strong>고급 SDK 사용법</strong></summary>

### 세션 관리

영구 스토리지를 사용하여 여러 대화 세션을 생성하고 관리합니다.

```typescript
const agent = new DextoAgent(config);
await agent.start();

// Create and manage sessions
const session = await agent.createSession('user-123');
await agent.generate('Hello, how can you help me?', session.id);

// List and manage sessions
const sessions = await agent.listSessions();
const history = await agent.getSessionHistory('user-123');
await agent.deleteSession('user-123');

// Search across conversations
const results = await agent.searchMessages('bug fix', { limit: 10 });
```

### LLM 관리

모델과 제공자를 동적으로 전환합니다.

```typescript
// Get current configuration
const currentLLM = agent.getCurrentLLMConfig();

// Switch models (provider inferred automatically)
await agent.switchLLM({ model: 'gpt-5.2' });
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });

// Switch model for a specific session
await agent.switchLLM({ model: 'gpt-5.2' }, 'session-123');

// Get supported providers and models
const providers = agent.getSupportedProviders();
const models = agent.getSupportedModels();
```

### MCP 관리자

고급 MCP 서버 관리를 위해 MCPManager를 직접 사용할 수 있습니다.

```typescript
import { MCPManager } from '@dexto/core';

const manager = new MCPManager();

// Connect to MCP servers
await manager.connectServer('filesystem', {
  type: 'stdio',
  command: 'npx',
  args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
});

// Access tools, prompts, and resources
const tools = await manager.getAllTools();
const prompts = await manager.getAllPrompts();
const resources = await manager.getAllResources();

// Execute tools
const result = await manager.executeTool('readFile', { path: './README.md' });

await manager.disconnectAll();
```

### 스토리지 및 영속성

프로덕션용 스토리지 백엔드를 구성합니다.

```yaml
# agents/production-agent.yml
storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

sessions:
  maxSessions: 1000
  sessionTTL: 86400000  # 24 hours
```

**지원되는 백엔드:**
- **캐시**: Redis, 인메모리
- **데이터베이스**: PostgreSQL, SQLite, 인메모리

자세한 내용은 [스토리지 구성 가이드](https://cli.dexto.ai/docs/guides/configuring-dexto/storage) 를 참조하세요.

</details>

---

## 에이전트 레지스트리

일반적인 사용 사례를 위한 사전 구축된 에이전트:

```bash
dexto --agent coding-agent
dexto --agent ./my-agent.yml
```

**제공 항목:** 코딩, 팟캐스트, 이미지 편집기, 비디오(Sora), 데이터베이스, GitHub, 분류(멀티 에이전트) 등.

전체 [에이전트 레지스트리](https://cli.dexto.ai/docs/guides/agent-registry) 를 확인하세요.

---

## 에이전트 구성

Dexto는 각 구성을 고유한 에이전트로 취급하므로 필요에 따라 LLM, 서버, 스토리지 옵션 등의 조합을 정의하고 저장하여 손쉽게 이식할 수 있습니다. 버전 관리되는 YAML로 에이전트를 정의하세요. 파일을 수정하고 다시 로드하면 상태, 메모리 및 도구가 자동으로 업데이트되어 바로 대화할 수 있습니다.

```yaml
# agents/production-agent.yml
llm:
  provider: anthropic
  model: claude-sonnet-4-5-20250929
  apiKey: $ANTHROPIC_API_KEY

mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']

systemPrompt: |
  You are a helpful assistant with filesystem access.

storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

permissions:
  mode: asks-you
```

### LLM 제공자

코드 변경 없이 제공자 간에 즉시 전환하세요.

#### 내장 제공자

| 제공자 | 모델 | 설정 |
|----------|--------|-------|
| **OpenAI** | `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.2-codex`, `o4-mini` | API 키 |
| **Anthropic** | `claude-sonnet-4-5-20250929`, `claude-opus-4-5-20250929`, 확장 사고 | API 키 |
| **Google** | `gemini-3-pro`, `gemini-2.5-pro`, `gemini-2.5-flash` | API 키 |
| **Groq** | `llama-4-scout`, `qwen-qwq`, `deepseek-r1-distill` | API 키 |
| **xAI** | `grok-4`, `grok-3`, `grok-3-fast` | API 키 |
| **Cohere** | `command-r-plus`, `command-r` | API 키 |

#### 로컬 모델(개인정보 보호 우선)

| 제공자 | 모델 | 설정 |
|----------|--------|-------|
| **Ollama** | Llama, Qwen, Mistral, DeepSeek 등 | 로컬 설치 |
| **node-llama-cpp** | 모든 GGUF 모델 | 기본 포함(자동 GPU 감지: Metal, CUDA, Vulkan) |

#### 클라우드 플랫폼

| 제공자 | 모델 | 설정 |
|----------|--------|-------|
| **AWS Bedrock** | Claude, Llama, Mistral | AWS 자격 증명 |
| **Google Vertex AI** | Gemini, Claude | GCP 자격 증명 |

#### 게이트웨이 제공자

| 제공자 | 접근 범위 | 설정 |
|----------|--------|-------|
| **OpenRouter** | 여러 제공자의 100개 이상 모델 | API 키 |
| **LiteLLM** | 모든 제공자를 위한 통합 API | 셀프 호스팅 또는 API 키 |
| **Glama** | 멀티 제공자 게이트웨이 | API 키 |

```bash
# Switch models via CLI
dexto -m claude-sonnet-4-5-20250929
dexto -m gemini-2.5-pro
dexto -m llama-4-scout
```

구성 변경 없이 대화형 CLI 내에서 전환하세요(`/model`).

[구성 가이드](https://cli.dexto.ai/docs/category/agent-configuration-guide) 를 참조하세요.

---

## 데모 및 예제

| 이미지 편집기 | MCP 스토어 | 포터블 에이전트 |
|:---:|:---:|:---:|
| <img src=".github/assets/image_editor_demo.gif" alt="Image Editor" width="280"/> | <img src=".github/assets/mcp_store_demo.gif" alt="MCP Store" width="280"/> | <img src=".github/assets/portable_agent_demo.gif" alt="Portable Agents" width="280"/> |
| OpenCV를 사용한 얼굴 감지 및 주석 | MCP 탐색 및 추가 | Cursor, Claude Code에서 MCP를 통해 에이전트 사용|

<details>
<summary><strong>더 많은 예제</strong></summary>

### 코딩 에이전트
자연어로 애플리케이션 구축:
```bash
dexto --agent coding-agent
# "Create a snake game and open it in the browser"
```
<img src=".github/assets/coding_agent_demo.gif" alt="Coding Agent Demo" width="600"/>

### 팟캐스트 에이전트
다중 화자 오디오 콘텐츠 생성:
```bash
dexto --agent podcast-agent
```
<img src="https://github.com/user-attachments/assets/cfd59751-3daa-4ccd-97b2-1b2862c96af1" alt="Podcast Agent Demo" width="600"/>

### 메모리 시스템
동작을 형성하는 영구 컨텍스트:
<img src=".github/assets/memory_demo.gif" alt="Memory Demo" width="600">

### 동적 양식
에이전트가 구조화된 입력을 위한 양식 생성:
<img src=".github/assets/user_form_demo.gif" alt="User Form Demo" width="600">

### 브라우저 자동화
<a href="https://youtu.be/C-Z0aVbl4Ik">
  <img src="https://github.com/user-attachments/assets/3f5be5e2-7a55-4093-a071-8c52f1a83ba3" alt="Amazon Shopping Demo" width="600"/>
</a>

### MCP 플레이그라운드
배포 전 도구 테스트:
<img src=".github/assets/playground_demo.gif" alt="Playground Demo" width="600">

</details>

---

<details>
<summary><strong>CLI 레퍼런스</strong></summary>

```text
Usage: dexto [options] [command]

  dexto                    Start the interactive CLI
  dexto -p "query"         Start the CLI and run the prompt
  dexto run "query"        Run one headless task
  dexto -c                 Continue last conversation
  dexto -r <id>            Resume specific session

Options:
  -a, --agent <path>       Agent config file or ID
  -m, --model <model>      LLM model to use
  --auto-approve           Skip tool confirmations
  --no-elicitation         Disable elicitation prompts

Commands:
  login | logout | whoami  Sign in to Dexto
  chat list|get|start      Your cloud chats (chat list --local: this machine's)
  cloud, workspace, ...    Dexto Cloud and your workspace
```

전체 레퍼런스: `dexto --help`

</details>

---

## 문서

- **[빠른 시작](https://cli.dexto.ai/docs/getting-started/intro/)** – 몇 분 만에 시작하기
- **[구성 가이드](https://cli.dexto.ai/docs/category/guides/)** – 에이전트, LLM, 도구
- **[SDK 레퍼런스](https://cli.dexto.ai/api/sdk/dexto-agent)** – 프로그래밍 방식 사용
- **[REST API](https://cli.dexto.ai/api/rest/)** – HTTP 엔드포인트

---

## 텔레메트리

Dexto 개선을 위해 익명 사용 데이터(개인/민감 정보 제외)를 수집합니다. 여기에는 다음이 포함됩니다:

- 사용된 명령
- 명령 실행 시간
- 오류 발생 내역
- 시스템 정보(OS, Node 버전)
- 사용된 LLM 모델

비활성화하려면:

환경 변수 `DEXTO_ANALYTICS_DISABLED=1` 을 설정하세요

---

## 기여하기

[CONTRIBUTING.md](./CONTRIBUTING.md) 를 참조하세요.

---

## 커뮤니티

[Truffle AI](https://www.trytruffle.ai) 에서 제작했습니다. 지원을 받으려면 [Discord](https://discord.gg/GFzWFAAZcm) 에 참여하세요.

Dexto가 유용하다면 GitHub에서 ⭐를 눌러 주세요 — 큰 도움이 됩니다!

[![Twitter Follow](https://img.shields.io/twitter/follow/Dexto?style=social)](https://x.com/intent/user?screen_name=dexto_ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/Rahul?style=social)](https://x.com/intent/user?screen_name=Road_Kill11)
[![Twitter Follow](https://img.shields.io/twitter/follow/Shaunak?style=social)](https://x.com/intent/user?screen_name=shaun5k_)

---

## 기여자

[![Contributors](https://contrib.rocks/image?repo=truffle-ai/dexto)](https://github.com/truffle-ai/dexto/graphs/contributors)

---

## 라이선스

Elastic License 2.0. [LICENSE](LICENSE) 를 참조하세요.
