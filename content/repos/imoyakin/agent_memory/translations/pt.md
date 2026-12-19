# Agent Memory

Agent Memory é um sistema de memória local-first para agentes de programação. Ele fornece ao agente uma memória de projeto durável que sobrevive a reinicializações de contexto, novas sessões e diferentes dias de trabalho, sem enviar o banco de dados de memória para um serviço hospedado.

Use-o quando quiser que um agente lembre convenções do projeto, decisões, falhas conhecidas, preferências do usuário, fatos do ambiente e conclusões de pesquisa, recuperando esse contexto antes de tarefas futuras.

## O que ele faz

- Armazena memórias duráveis como registros estruturados com conteúdo, resumo, chaves, tags, fonte, confiança, metadados de confiabilidade e estado de embedding.
- Pesquisa na memória usando correspondência exata combinada com busca vetorial, retornando resultados consultivos que o agente deve comparar com o estado atual do repositório.
- Executa um serviço residente por raiz de projeto para supervisionar tarefas de embedding, Qdrant, status de IPC e descoberta de processos locais.
- Usa armazenamento local do Qdrant por padrão. Docker não é obrigatório.
- Instala-se como uma skill do Codex com um ponto de entrada estável `bin/agent-memory`.
- Injeta um bloco gerenciado em `AGENTS.md` para que futuros agentes saibam como descobrir, pesquisar e gravar memória para o repositório atual.
- Fornece um gateway local e um proxy do painel do Qdrant para inspeção visual.
- Suporta instalações binárias via GitHub Releases ou compilações locais a partir do código-fonte com Cargo.

A memória é consultiva. Instruções atuais do usuário, conteúdo vivo do repositório, documentação oficial e saídas recentes de ferramentas sempre prevalecem sobre a memória armazenada.

## Instalação

Clone este repositório como um diretório de skill:

```bash
git clone https://github.com/imoyakin/agent_memory ~/.codex/skills/agent-memory
~/.codex/skills/agent-memory/scripts/install-agent-memory.sh
```

O instalador oferece dois modos:

- A instalação binária baixa `agent-memory-<platform>` do GitHub Releases para `bin/`.
- A instalação a partir do código-fonte compila este checkout localmente com Cargo.

Ambos os modos convergem para:

```bash
~/.codex/skills/agent-memory/bin/agent-memory
```

O modo selecionado, a tag de release, a plataforma e o horário da verificação semanal de atualizações são gravados em `bin/install-state.json`. Este arquivo contém metadados locais de execução e não é commitado.

Após instalar ou atualizar a skill, reinicie o Codex para que a `SKILL.md` atualizada seja carregada.

## Inicializar um projeto

Execute o setup a partir do repositório que receberá a memória:

```bash
agent-memory setup
```

Edite o arquivo `memory.yaml` gerado com seu provedor de embeddings, modelo, dimensão e endpoint. Em seguida, inicialize o estado de execução e inicie o serviço supervisionado:

```bash
agent-memory init --start-service
```

Por padrão, o setup grava `.agents/agent_memory/memory.yaml` e registra esse caminho em um bloco gerenciado de `AGENTS.md`. A descoberta verifica esta ordem:

1. Ponteiro de configuração de memória em `AGENTS.md`
2. `memory.yaml`
3. `.memory/memory.yaml`
4. `.agents/agent_memory/memory.yaml`

Use `--config` quando quiser colocar a configuração em outro caminho suportado. Faça commit de `assets/memory.example.yaml` como exemplo compartilhado; mantenha os arquivos reais `memory.yaml` localmente, a menos que seu projeto queira compartilhá-los intencionalmente.

## Fluxo diário do agente

Descobrir a configuração ativa:

```bash
agent-memory --agent memory discover
```

Pesquisar antes de tarefas sensíveis ao histórico:

```bash
agent-memory --agent memory search "release packaging qdrant ownership"
```

Adicionar memória durável após descobertas baseadas em evidências:

```bash
agent-memory --agent memory add \
  --content "Prefer repo truth over stale memory when answering code questions." \
  --type preference \
  --source-kind user \
  --source-ref "user instruction" \
  --keys "repo truth,stale memory,user preference" \
  --confidence 0.95
```

Gerar embeddings para registros pendentes:

```bash
agent-memory --agent service worker --once
```

A saída legível por humanos é o padrão. Agentes, scripts, testes e integrações devem passar `--agent` e analisar JSON em vez de extrair tabelas do terminal.

## Modelo de execução

O estado de execução é local à raiz do projeto, a menos que `--root` ou `memory_root` aponte para outro local:

- `.memory/config.json` armazena a configuração de execução normalizada.
- `.memory/service.json`, `.memory/service.lock` e `.memory/service.log` acompanham o serviço residente.
- `.memory/qdrant/<project>-<storage.instance_uuid>/` armazena os dados locais do Qdrant.
- `.memory/qdrant-server.json` e `.memory/qdrant-server.log` acompanham o processo do Qdrant gerenciado pelo serviço.

Os registros vivem apenas no banco vetorial configurado. Não existe banco ativo em JSONL, SQLite ou arquivos ad hoc. Novos registros são inseridos com `embedding_status: pending`; o worker atualiza o mesmo ponto por meio de `embedding`, `embedded` ou `failed`.

O Qdrant é iniciado apenas pelo serviço residente `agent-memory`. Se o endpoint configurado já estiver ocupado por um processo do Qdrant que não seja filho do serviço desta raiz, a inicialização falha em vez de reutilizar silenciosamente o banco de dados errado.

## Serviço e interface

Iniciar ou reutilizar o serviço residente:

```bash
agent-memory service start
agent-memory service status
```

Listar processos locais do Agent Memory:

```bash
agent-memory ps
```

Abrir o painel local do Qdrant através do gateway do Agent Memory:

```bash
agent-memory service ui start
```

A URL retornada tem este formato:

```text
http://127.0.0.1:19531/view/<root_hash>/dashboard
```

O gateway também pode anexar gateways remotos encaminhados explicitamente via SSH:

```bash
ssh -L 19532:127.0.0.1:19531 user@host
agent-memory gateway attach --name workbox --url http://127.0.0.1:19532 --token <token>
agent-memory gateway remotes
```

O Agent Memory não cria túneis SSH e não inicia callbacks a partir de hosts remotos.

## Atualizações

Execute uma verificação semanal de releases a partir da raiz da skill:

```bash
scripts/install-agent-memory.sh --check-updates
```

Instalações binárias atualizam silenciosamente substituindo `bin/agent-memory` e atualizando os arquivos da skill empacotados na release. Instalações a partir do código-fonte não recompilam silenciosamente; o script instrui o agente a perguntar ao usuário se deseja atualizar, pois recompilações com Cargo podem demorar.

Verificações de atualização e atualizações de pacotes não sobrescrevem `memory.yaml`, `.memory/` ou `.agents/agent_memory/` do repositório de destino.

## Releases

Os GitHub Releases são gerados pelo CI a partir de tags de versão:

```bash
git tag v0.1.0
git push origin v0.1.0
```

O workflow de release compila e envia:

- `agent-memory-darwin-arm64`
- `agent-memory-darwin-x64`
- `agent-memory-linux-x64`
- `agent-memory-windows-x64.exe`
- arquivos `.sha256` correspondentes
- `agent-memory-skill.tar.gz`
- `agent-memory-skill.tar.gz.sha256`

O pacote de release da skill contém o texto da skill, scripts de instalação, código-fonte Rust, assets, referências e documentos de design. Ele não contém o estado local de execução em `memory.yaml`, `.memory/`, `.agents/` ou `bin/`.

Os binários de release usam o perfil release do Cargo neste repositório, que prioriza tamanho reduzido de pacote com `opt-level = "z"`, LTO, uma unidade de geração de código, símbolos removidos e `panic = "abort"`.

## Configuração

Configuração local padrão de embeddings Ollama:

```yaml
embedding:
  provider: ollama
  model: qwen3-embedding:8b
  dim: 4096
  endpoint: http://localhost:11434
```

Embeddings compatíveis com OpenAI:

```yaml
embedding:
  provider: openai
  model: text-embedding-3-small
  dim: 1536
  endpoint: https://api.openai.com/v1/embeddings
```

Para provedores compatíveis com OpenAI, forneça credenciais via variáveis de ambiente como `OPENAI_API_KEY`. Não armazene chaves de API em `memory.yaml`.

Para o contrato completo de configuração, consulte `references/configuration.md`.

## Desinstalação

Remover a integração de um projeto:

```bash
~/.codex/skills/agent-memory/scripts/uninstall-agent-memory.sh --project-root <repo>
```

O script de desinstalação remove apenas o bloco gerenciado AGENTS exato gerado pelo Agent Memory. Se um usuário editou esse bloco delimitado, a desinstalação o mantém intacto.

## README multilíngue

O zdoc se descreve atualmente como uma ferramenta gratuita que traduz READMEs do GitHub para vários idiomas e os mantém atualizados:

```text
https://www.zdoc.app/en/imoyakin/agent_memory
```

Enquanto o zdoc permanecer gratuito para este repositório, use-o como ponto de entrada público do README multilíngue. Caso passe a exigir pagamento ou deixe de atender este repositório, mantenha o README em inglês como fonte de verdade e publique as traduções a partir de arquivos Markdown gerenciados no próprio repositório.
