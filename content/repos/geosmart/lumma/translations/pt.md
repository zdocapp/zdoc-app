<div align="center">
<p align="center">
  <img src="assets/icon/icon.svg" style="width: 50%; height: auto;">
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://www.readme-i18n.com/geosmart/lumma?lang=en) |
[中文](https://www.readme-i18n.com/geosmart/lumma?lang=zh) |
[Español](https://www.readme-i18n.com/geosmart/lumma?lang=es) |
[Deutsch](https://www.readme-i18n.com/geosmart/lumma?lang=de) |
[français](https://www.readme-i18n.com/geosmart/lumma?lang=fr) |
[Português](https://www.readme-i18n.com/geosmart/lumma?lang=pt) |
[Русский](https://www.readme-i18n.com/geosmart/lumma?lang=ru) |
[日本語](https://www.readme-i18n.com/geosmart/lumma?lang=ja) |
[한국어](https://www.readme-i18n.com/geosmart/lumma?lang=ko)

</div>

---

# Lumma: Aplicativo de diário com perguntas e respostas nativo de IA

<div align="center">
  <strong>Registre o dia a dia, reflita por meio de perguntas; o que o coração sente encontra sua própria resposta.</strong>
</div>

> Eu adoro registrar minha vida e uso o Obsidian como base de conhecimento, mas a experiência do Obsidian no Android não é boa e os plugins de IA são todos pesados demais. Por isso desenvolvi o Lumma, este aplicativo de diário para fazer minhas anotações.
> No Android, os registros são armazenados localmente em formato Markdown, podem ser sincronizados para o servidor via WebDAV ou plugin do Obsidian e depois sincronizados no PC.

## Capturas de tela

<div align="center">
  <img src="docs/screenshots/v1.0.0/home.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/chat.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/summary.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/diary_detail.jpg" width="200">
</div>
<div align="center">
  <img src="docs/screenshots/v1.0.0/diary_list.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/diary_mode.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_llm.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_prompt.jpg" width="200">
</div>
<div align="center">
  <img src="docs/screenshots/v1.0.0/summary_prompt.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_qa.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/sync.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/theme.jpg" width="200">
</div>

## Como usar
Atualmente eu utilizo da seguinte forma:
1. No celular, registro o conteúdo do diário no `Lumma` usando `entrada de voz do WeChat`;
2. Sincronizo com a nuvem usando o plugin `Webdav` ou o `cliente Obsidian`;
3. Sincronizo o conteúdo do diário do Lumma no `Obsidian para desktop`;
4. Gero resumos semanais e estatísticas do diário agrupados por tags

## Recursos principais

### Modos de diário

- **Narrativa em linha do tempo (Q&A)**: Registre a qualquer momento sem depender de IA
- **Chat com IA (Chat)**: Converse como com um amigo e compartilhe livremente seus sentimentos com a IA

### Capacidades de IA

- Suporte à integração de diversos grandes modelos de linguagem (LLMs) populares
- Geração automática de diários em formato de perguntas e respostas e resumos
- Extração inteligente de títulos e tags de categoria
- Suporte a prompts personalizados e estilos de conversa

### Sincronização de dados
- Todos os diários são persistidos localmente em formato Markdown
- Suporte à sincronização na nuvem via WebDAV
- Suporte ao disparo de sincronização automática do Obsidian via Advanced URI
