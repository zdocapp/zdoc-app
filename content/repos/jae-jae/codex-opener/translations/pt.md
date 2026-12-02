<div align="center">
  <img src="images/screenshot.png" alt="Captura de tela">
</div>

[中文](https://zdoc.app/zh/jae-jae/codex-opener) | 
[Deutsch](https://zdoc.app/de/jae-jae/codex-opener) | 
[English](https://zdoc.app/en/jae-jae/codex-opener) | 
[Español](https://zdoc.app/es/jae-jae/codex-opener) | 
[français](https://zdoc.app/fr/jae-jae/codex-opener) | 
[日本語](https://zdoc.app/ja/jae-jae/codex-opener) | 
[한국어](https://zdoc.app/ko/jae-jae/codex-opener) | 
[Português](https://zdoc.app/pt/jae-jae/codex-opener) | 
[Русский](https://zdoc.app/ru/jae-jae/codex-opener) | 


# Codex Opener

Uma extensão do VS Code que adiciona um botão para abrir seu projeto atual no aplicativo desktop [Codex](https://github.com/openai/codex) com um clique.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Gerenciador poderoso de modelos de IA do Ollama.

## Recursos

- Botão de um clique na barra de título do editor
- Ativa automaticamente a janela do Codex (mesmo quando o aplicativo não está em execução)
- Funciona no macOS, Windows e Linux
- Não requer configuração

## Instalação

### Pelo Marketplace

Pesquise por **"Codex Opener"** no Marketplace de extensões do VS Code ou clique em:

- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Jaeger.codex-opener)
- [Open VSX Registry](https://open-vsx.org/extension/Jaeger/codex-opener)

### Pelas Releases

Baixe o arquivo `.vsix` mais recente em [Releases](https://github.com/jae-jae/codex-opener/releases) e instale:

```bash
code --install-extension codex-opener-*.vsix
```

## Requisitos

- [Codex CLI](https://github.com/openai/codex) instalado
- [Codex Desktop](https://github.com/openai/codex) instalado

## Uso

1. Abra uma pasta ou workspace no VS Code
2. Clique no ícone do Codex na barra de título do editor (canto superior direito)
3. Seu projeto será aberto no Codex Desktop

## Configuração

| Configuração | Padrão | Descrição |
|---------|---------|-------------|
| `codexOpener.codexPath` | `codex` | Caminho para o executável do codex CLI |

## Licença

MIT
