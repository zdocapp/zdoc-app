<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/GravityPoet/popclip-gemini-extension) | 
[English](https://zdoc.app/en/GravityPoet/popclip-gemini-extension) | 
[Español](https://zdoc.app/es/GravityPoet/popclip-gemini-extension) | 
[français](https://zdoc.app/fr/GravityPoet/popclip-gemini-extension) | 
[日本語](https://zdoc.app/ja/GravityPoet/popclip-gemini-extension) | 
[한국어](https://zdoc.app/ko/GravityPoet/popclip-gemini-extension) | 
[Português](https://zdoc.app/pt/GravityPoet/popclip-gemini-extension) | 
[Русский](https://zdoc.app/ru/GravityPoet/popclip-gemini-extension) | 
[中文](https://zdoc.app/zh/GravityPoet/popclip-gemini-extension)


# Gemini PopClip Extension

Esta versão foi verificada com sucesso: selecione o texto, clique no ícone e o Gemini será aberto automaticamente com o modelo colado.

## Nota técnica (por que não usar preenchimento via URL)

Não é problema seu: atualmente, a versão para consumidores do Gemini (`gemini.google.com`) bloqueia nativamente o preenchimento prévio de prompts via parâmetros de URL (como `?q=` ou `?prompt=`). Para conseguir "abrir e preencher com um clique", é necessário alternar diretamente para o Google AI Studio — que oferece suporte oficial nativo a esse recurso — ou usar um script local do sistema operacional ou extensão de navegador para inserir os dados à força.

### Fatos principais / Critérios

- Mecanismo de defesa no lado do consumidor: Para evitar ataques de Cross-Site Scripting (XSS) e abusos na plataforma, o Google removeu a lógica do `gemini.google.com` que gravava parâmetros externos de URL diretamente na caixa de entrada. Ao usar parâmetros de consulta desconhecidos, a página pode truncá-los ou ignorá-los automaticamente após o carregamento.
- Aberto para desenvolvedores: O Google AI Studio mantém o recurso de preenchimento via URL para desenvolvedores, oferecendo suporte a redirecionamento e preenchimento prévio com `?prompt=`.

## Uso

1. Baixe e instale `Gemini.popclipextz`.
2. Selecione texto em qualquer aplicativo e clique no ícone do Gemini.
3. O endereço `https://gemini.google.com/u/1/app` será aberto automaticamente.
4. O seguinte modelo será colado automaticamente na caixa de entrada:

```text
【原文】
<选中文本>

【问题】
```

5. Digite sua pergunta abaixo de `【问题】` e envie.

## Notas de comportamento

- Não abre caixa de diálogo de entrada.
- Não envia automaticamente.
- A colagem automática depende das permissões de acessibilidade do macOS (PopClip).
- Se a colagem automática falhar, o modelo já estará na área de transferência e poderá ser colado manualmente com `Command+V`.
- Desative o acionamento na janela de configurações do PopClip (`excludedApps`).

## Download

- Releases: <https://github.com/GravityPoet/popclip-gemini-extension/releases>

## PR no diretório oficial

- <https://github.com/pilotmoon/PopClip-Extensions/pull/1322>
