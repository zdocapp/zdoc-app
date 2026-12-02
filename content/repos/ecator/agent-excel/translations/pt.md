[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/agent-excel/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/agent-excel/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/agent-excel)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/agent-excel)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/agent-excel)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/agent-excel) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/agent-excel)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/agent-excel)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/agent-excel)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/agent-excel)


# AgentExcel

Um serviço local de API HTTP acompanhado de um cliente CLI leve, projetado para controlar o Microsoft Excel por meio de APIs RESTful, especialmente adaptado para agentes de IA.

A arquitetura é descrita abaixo:

```mermaid
graph LR
    A[Agent]
    
    subgraph Daemon ["AgentExcel Daemon Process"]
        B[Daemon HTTP Service]
        C[Excel COM Interop Layer]
        B --> C
    end

    subgraph Excel ["Excel Process (excel.exe)"]
        D[Excel COM Server]
    end

    A -->|HTTP Request| B
    B -->|HTTP Response| A

    C -->|COM / RPC| D
```

## Filosofia de design: O que você vê é o que a IA vê

O AgentExcel foi construído sobre o princípio da colaboração contínua e em tempo real entre humanos e IA em planilhas ativas:

- **Instância compartilhada do Excel**: A IA opera diretamente no mesmo processo do Excel e nas mesmas pastas de trabalho ativas em que você está trabalhando, eliminando cópias desconectadas em segundo plano ou problemas de sincronização de arquivos.
- **Transparência visual (`Visible = true`)**: Ao operar deliberadamente com `Visible = true`, você pode observar visualmente cada ação que a IA realiza no Excel em tempo real. Isso oferece total transparência, feedback instantâneo e permite que você intervenha ou assuma o controle a qualquer momento.

## Instalação

Baixe [use-agent-excel.zip](https://github.com/ecator/agent-excel/releases/latest) e extraia-o para a pasta de skills do seu agente (por exemplo, `.agents/skills`).
Após a instalação, você pode fazer perguntas ao seu agente como:
```
What workbooks are currently open?
```

## Recursos principais

- **Controle de alta frequência**: Permite que agentes de IA leiam e escrevam em planilhas do Excel atualmente abertas e operadas pelo usuário em altíssima velocidade.
- **Arquitetura Cliente-Daemon**:
  - **Daemon**: Um serviço persistente em segundo plano que mantém os handles de objetos COM do Excel por longos períodos, expondo endpoints HTTP locais.
  - **Cliente**: Um acionador CLI leve para iniciar, parar ou verificar o status do daemon.
- **Segurança COM**: Foca em anexar-se a instâncias existentes do Excel e evitar vazamentos de memória ou processos zumbis.
- **Liberação por inatividade**: Libera automaticamente a instância COM do Excel após 5 minutos de inatividade (sem requisições ao Excel). Antes de liberar, se nenhuma pasta de trabalho estiver aberta, também encerrará o processo do Excel. Isso impede que processos zumbis do Excel continuem rodando indefinidamente em segundo plano e bloqueiem o desligamento do sistema.

## Stack tecnológica

- **Linguagem/Framework**: C# 13 / .NET 10 (apenas plataforma Windows)
- **Framework**: ASP.NET Core Minimal APIs
- **Dependência**: Microsoft Office Excel COM Interop

## Início rápido

### Gerenciamento de ciclo de vida via CLI

**Iniciar o serviço** (executa o daemon silenciosamente em segundo plano):
```powershell
AgentExcel.exe start
```

**Verificar status**:
```powershell
AgentExcel.exe status
```

**Parar o serviço**:
```powershell
AgentExcel.exe stop
```

**Exibir documentação da API**:
```powershell
AgentExcel.exe api
```
> Consulte [SKILL.md](skills/use-agent-excel/SKILL.md) para detalhes de uso da API.

## Guia do desenvolvedor

Para diretrizes detalhadas, padrões de estilo de código e regras de gerenciamento de memória COM, consulte [AGENTS.md](AGENTS.md).

### Scripts de desenvolvimento

O projeto inclui scripts PowerShell no diretório `scripts/` para automatizar tarefas comuns de desenvolvimento:

*   **`build.ps1`**: Para qualquer daemon em execução em segundo plano para evitar bloqueios de arquivo e depois compila a solução.
*   **`cli.ps1`**: Um wrapper para executar comandos CLI do `AgentExcel.exe`. Ele recompila automaticamente o projeto se os arquivos de origem tiverem sido atualizados.
*   **`format.ps1`**: Formata os arquivos de origem C# usando `dotnet format`.
*   **`publish.ps1`**: Publica o projeto como um executável autocontido de arquivo único em `skills/use-agent-excel/bin/`.
*   **`start.ps1`**: Inicia o servidor daemon na porta `4869` por meio do wrapper CLI.
*   **`stop.ps1`**: Para graciosamente o servidor daemon em execução.
*   **`test.ps1`**: Garante que o Microsoft Excel esteja em execução (inicia-o se necessário) e executa os testes unitários/de integração com `dotnet test`. Você pode passar argumentos adicionais (ex.: `--filter`).
*   **`version.ps1 <version>`**: Atualiza o número da versão em `AgentExcel.csproj` e no manifesto da skill `SKILL.md`.

### Lançando uma nova versão

Siga estas etapas para lançar uma nova versão do AgentExcel:

1.  Atualize o número da versão em todo o repositório usando o script de versionamento:
```powershell
.\scripts\version.ps1 x.y.z
```
2.  Publique na pasta de skills:
```powershell
.\scripts\publish.ps1
```
3.  Adicione as alterações ao stage:
```powershell
git add .
```
4.  Faça commit das alterações (por exemplo, usando uma mensagem de commit convencional):
```powershell
git commit -m "chore: bump version to x.y.z"
```
5.  Crie uma tag Git para a nova versão:
```powershell
git tag vx.y.z
```
6.  Envie o commit e a tag para o repositório remoto:
```powershell
git push
git push --tags
```
