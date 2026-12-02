<div align="center">
  <img src="images/screenshot.png" alt="Captura de pantalla">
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

Una extensión de VS Code que añade un botón para abrir tu proyecto actual en la aplicación de escritorio [Codex](https://github.com/openai/codex) con un solo clic.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Potente gestor de modelos de IA de Ollama.

## Características

- Botón de un solo clic en la barra de título del editor
- Activa automáticamente la ventana de Codex (incluso cuando la aplicación no está en ejecución)
- Funciona en macOS, Windows y Linux
- No requiere configuración

## Instalación

### Desde el Marketplace

Busca **"Codex Opener"** en el marketplace de extensiones de VS Code o haz clic aquí:

- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Jaeger.codex-opener)
- [Open VSX Registry](https://open-vsx.org/extension/Jaeger/codex-opener)

### Desde Releases

Descarga el archivo `.vsix` más reciente desde [Releases](https://github.com/jae-jae/codex-opener/releases) e instálalo:

```bash
code --install-extension codex-opener-*.vsix
```

## Requisitos

- [Codex CLI](https://github.com/openai/codex) instalado
- [Codex Desktop](https://github.com/openai/codex) instalado

## Uso

1. Abre una carpeta o espacio de trabajo en VS Code
2. Haz clic en el icono de Codex en la barra de título del editor (arriba a la derecha)
3. Tu proyecto se abrirá en Codex Desktop

## Configuración

| Ajuste | Valor predeterminado | Descripción |
|---------|---------|-------------|
| `codexOpener.codexPath` | `codex` | Ruta al ejecutable de Codex CLI |

## Licencia

MIT
