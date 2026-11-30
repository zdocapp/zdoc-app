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

# Lumma: Aplicación de diario conversacional nativa de IA

<div align="center">
  <strong>Anota cada día, reflexiona mediante preguntas; lo que siente el corazón encuentra su propia respuesta.</strong>
</div>

> Me encanta registrar mi vida y uso Obsidian como base de conocimiento, pero la experiencia de Obsidian en Android no es buena y los plugins de IA son demasiado pesados, así que desarrollé Lumma, esta app de diario, para escribir mis notas.
> En Android, las entradas se guardan localmente en formato Markdown, se pueden sincronizar con el servidor mediante WebDAV o un plugin de Obsidian y luego sincronizar en el PC.

## Capturas de pantalla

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

## Modo de uso
Actualmente la utilizo de la siguiente manera:
1. En el móvil, registro el contenido del diario en `Lumma` mediante `entrada de voz de WeChat`;
2. Sincronizo con la nube mediante el plugin `Webdav` o el `cliente de Obsidian`;
3. Sincronizo el contenido del diario de Lumma en `Obsidian para escritorio`;
4. Resumo y analizo estadísticamente las entradas semanales por etiquetas

## Funciones principales

### Modos de diario

- **Narrativa en línea temporal (Q&A)**: Registra en cualquier momento sin depender de la IA
- **Chat con IA (Chat)**: Conversa como con un amigo y comparte libremente tus sentimientos con la IA

### Capacidades de IA

- Compatible con la integración de múltiples modelos grandes de lenguaje (LLM) populares
- Generación automática de diarios en formato de preguntas y respuestas y resúmenes
- Extracción inteligente de títulos y etiquetas de categoría
- Compatible con prompts personalizados y estilos de conversación

### Sincronización de datos
- Todos los diarios se almacenan localmente de forma persistente en formato Markdown
- Compatible con sincronización en la nube vía WebDAV
- Compatible con la sincronización automática de Obsidian mediante Advanced URI
