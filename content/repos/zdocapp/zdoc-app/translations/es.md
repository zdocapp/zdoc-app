<div align="center">

# zdoc.app

**Traducciones gratuitas de README en 9 idiomas, sin ensuciar tu repositorio GitHub open-source — sincronizadas a diario.**

[Sitio web](https://zdoc.app) · [Añadir tu repo (30 s)](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [Enviar mediante Issue](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/zdocapp/zdoc-app) | 
[Español](https://zdoc.app/es/zdocapp/zdoc-app) | 
[Français](https://zdoc.app/fr/zdocapp/zdoc-app) | 
[日本語](https://zdoc.app/ja/zdocapp/zdoc-app) | 
[한국어](https://zdoc.app/ko/zdocapp/zdoc-app) | 
[Português](https://zdoc.app/pt/zdocapp/zdoc-app) | 
[Русский](https://zdoc.app/ru/zdocapp/zdoc-app) | 
[中文](https://zdoc.app/zh/zdocapp/zdoc-app)

</div>

---

## Por qué los mantenedores eligen zdoc.app

- **Cero ruido en tu repositorio** — Mantén limpios tu repositorio y tu historial de git. Sin archivos `README_xx.md` que mantener, sin PRs de traducción molestos que revisar y sin secretos de CI que configurar.
- **Sincronización incremental diaria** — Los cambios en el `README.md` original se rastrean a diario mediante el `git diff` exacto, actualizando solo las secciones modificadas para preservar la coherencia de las traducciones existentes.
- **Analíticas de lectores gratuitas en tiempo real** — Cada página de proyecto incluye un panel de UV/PV multilingüe en vivo para que veas de dónde provienen tus lectores globales (`简体中文`, `日本語`, `한국어`, `Español`, etc.).
- **Markdown listo para LLMs** — Los lectores y las herramientas de IA pueden copiar Markdown traducido limpio (`Copy page for LLMs`), descargar archivos `.md` directamente o abrir las páginas en ChatGPT con un solo clic.
- **Calidad abierta y verificable** — Cada archivo traducido, cada validación estática estricta y cada diff de actualización se alojan de forma transparente en este repositorio público.

## Cómo funciona y garantía de calidad

```text
Upstream README Commit ──▶ Exact git diff ──▶ Coding Agent Harness ──▶ Strict Static Gate ──▶ Global Edge (zdoc.app)
```

La mayoría de los bots de traducción de README dividen el Markdown en fragmentos arbitrarios, insertan marcadores de posición frágiles, llaman a APIs de LLM de forma aislada y vuelven a unir el texto — lo que con frecuencia provoca pérdida de contexto documental, rotura de HTML o tablas complejas y pérdida de coherencia terminológica.

**zdoc.app adopta un enfoque fundamentalmente distinto:**

- **Coding Agent Harness en lugar de fragmentación directa por API** — En vez de dividir y reconstruir el texto artificialmente, zdoc ejecuta un **Coding Agent** directamente sobre tu `README.md` completo. Con contexto de archivo completo y herramientas nativas de edición de archivos, realiza una traducción de precisión quirúrgica que conserva el tono, el rigor técnico y la estructura documental mucho mejor que las llamadas aisladas a APIs.
- **Actualizaciones incrementales quirúrgicas con `git diff`** — Cuando cambia tu README original, zdoc nunca retraduce todo el documento innecesariamente. Inspecciona el `git diff` exacto y actualiza únicamente los párrafos, encabezados o filas de tabla modificados, manteniendo estables las traducciones ya validadas.
- **Preservación estricta de estructura y terminología** — Los bloques de código delimitados, el código en línea, los comandos CLI, las rutas de archivo, las insignias, los diseños HTML (`<details>`, `<picture>`, `<table>`), los GitHub Callouts (`[!NOTE]`, `[!TIP]`, `[!WARNING]`, etc.) y los `preserve_terms` específicos de cada repositorio se preservan estrictamente. Los enlaces e imágenes relativos se resuelven automáticamente en tiempo de compilación para que nada se rompa.
- **Control de calidad determinista sin advertencias** — Antes de publicar cualquier actualización, cada archivo de idioma debe superar `validate.mjs --strict` con **0 errores y 0 advertencias**: se verifican la alineación del SHA del commit origen, el balanceo de delimitadores de bloques de código, la paridad 1:1 de URLs (cero enlaces alterados u omitidos), el conteo de GitHub Callouts, la integridad del sistema de escritura de destino, la protección frente a truncamientos y la ausencia total de preámbulos de IA o artefactos de marcadores de posición.

## Analíticas de lectores integradas

Descubre qué regiones e idiomas leen realmente tu documentación — incluido automáticamente para cada repositorio indexado sin scripts de seguimiento ni configuración de cuenta:

<p align="center">
  <img src="./docs/assets/reader-analytics-preview.png" alt="Panel de analíticas de lectores de zdoc.app mostrando lectores en línea en tiempo real, tendencias multilingües de 30 días y desglose por idioma" width="780" />
</p>

## Idiomas admitidos (9)

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## Proyectos destacados con zdoc.app

| Repositorio | Estrellas | Vistas previas en vivo (los 8 idiomas traducidos) |
| --- | :---: | --- |
| [`Significant-Gravitas/AutoGPT`](https://github.com/Significant-Gravitas/AutoGPT) | ![Stars](https://img.shields.io/github/stars/Significant-Gravitas/AutoGPT?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Significant-Gravitas/AutoGPT) · [日本語](https://zdoc.app/ja/Significant-Gravitas/AutoGPT) · [한국어](https://zdoc.app/ko/Significant-Gravitas/AutoGPT) · [Español](https://zdoc.app/es/Significant-Gravitas/AutoGPT) · [Français](https://zdoc.app/fr/Significant-Gravitas/AutoGPT) · [Deutsch](https://zdoc.app/de/Significant-Gravitas/AutoGPT) · [Português](https://zdoc.app/pt/Significant-Gravitas/AutoGPT) · [Русский](https://zdoc.app/ru/Significant-Gravitas/AutoGPT) |
| [`Shubhamsaboo/awesome-llm-apps`](https://github.com/Shubhamsaboo/awesome-llm-apps) | ![Stars](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Shubhamsaboo/awesome-llm-apps) · [日本語](https://zdoc.app/ja/Shubhamsaboo/awesome-llm-apps) · [한국어](https://zdoc.app/ko/Shubhamsaboo/awesome-llm-apps) · [Español](https://zdoc.app/es/Shubhamsaboo/awesome-llm-apps) · [Français](https://zdoc.app/fr/Shubhamsaboo/awesome-llm-apps) · [Deutsch](https://zdoc.app/de/Shubhamsaboo/awesome-llm-apps) · [Português](https://zdoc.app/pt/Shubhamsaboo/awesome-llm-apps) · [Русский](https://zdoc.app/ru/Shubhamsaboo/awesome-llm-apps) |
| [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos) | ![Stars](https://img.shields.io/github/stars/shiyu-coder/Kronos?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/shiyu-coder/Kronos) · [日本語](https://zdoc.app/ja/shiyu-coder/Kronos) · [한국어](https://zdoc.app/ko/shiyu-coder/Kronos) · [Español](https://zdoc.app/es/shiyu-coder/Kronos) · [Français](https://zdoc.app/fr/shiyu-coder/Kronos) · [Deutsch](https://zdoc.app/de/shiyu-coder/Kronos) · [Português](https://zdoc.app/pt/shiyu-coder/Kronos) · [Русский](https://zdoc.app/ru/shiyu-coder/Kronos) |
| [`lfnovo/open-notebook`](https://github.com/lfnovo/open-notebook) | ![Stars](https://img.shields.io/github/stars/lfnovo/open-notebook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/lfnovo/open-notebook) · [日本語](https://zdoc.app/ja/lfnovo/open-notebook) · [한국어](https://zdoc.app/ko/lfnovo/open-notebook) · [Español](https://zdoc.app/es/lfnovo/open-notebook) · [Français](https://zdoc.app/fr/lfnovo/open-notebook) · [Deutsch](https://zdoc.app/de/lfnovo/open-notebook) · [Português](https://zdoc.app/pt/lfnovo/open-notebook) · [Русский](https://zdoc.app/ru/lfnovo/open-notebook) |
| [`rustfs/rustfs`](https://github.com/rustfs/rustfs) | ![Stars](https://img.shields.io/github/stars/rustfs/rustfs?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/rustfs/rustfs) · [日本語](https://zdoc.app/ja/rustfs/rustfs) · [한국어](https://zdoc.app/ko/rustfs/rustfs) · [Español](https://zdoc.app/es/rustfs/rustfs) · [Français](https://zdoc.app/fr/rustfs/rustfs) · [Deutsch](https://zdoc.app/de/rustfs/rustfs) · [Português](https://zdoc.app/pt/rustfs/rustfs) · [Русский](https://zdoc.app/ru/rustfs/rustfs) |
| [`topoteretes/cognee`](https://github.com/topoteretes/cognee) | ![Stars](https://img.shields.io/github/stars/topoteretes/cognee?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/topoteretes/cognee) · [日本語](https://zdoc.app/ja/topoteretes/cognee) · [한국어](https://zdoc.app/ko/topoteretes/cognee) · [Español](https://zdoc.app/es/topoteretes/cognee) · [Français](https://zdoc.app/fr/topoteretes/cognee) · [Deutsch](https://zdoc.app/de/topoteretes/cognee) · [Português](https://zdoc.app/pt/topoteretes/cognee) · [Русский](https://zdoc.app/ru/topoteretes/cognee) |
| [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook) | ![Stars](https://img.shields.io/github/stars/onlook-dev/onlook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/onlook-dev/onlook) · [日本語](https://zdoc.app/ja/onlook-dev/onlook) · [한국어](https://zdoc.app/ko/onlook-dev/onlook) · [Español](https://zdoc.app/es/onlook-dev/onlook) · [Français](https://zdoc.app/fr/onlook-dev/onlook) · [Deutsch](https://zdoc.app/de/onlook-dev/onlook) · [Português](https://zdoc.app/pt/onlook-dev/onlook) · [Русский](https://zdoc.app/ru/onlook-dev/onlook) |
| [`BuilderIO/gpt-crawler`](https://github.com/BuilderIO/gpt-crawler) | ![Stars](https://img.shields.io/github/stars/BuilderIO/gpt-crawler?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/BuilderIO/gpt-crawler) · [日本語](https://zdoc.app/ja/BuilderIO/gpt-crawler) · [한국어](https://zdoc.app/ko/BuilderIO/gpt-crawler) · [Español](https://zdoc.app/es/BuilderIO/gpt-crawler) · [Français](https://zdoc.app/fr/BuilderIO/gpt-crawler) · [Deutsch](https://zdoc.app/de/BuilderIO/gpt-crawler) · [Português](https://zdoc.app/pt/BuilderIO/gpt-crawler) · [Русский](https://zdoc.app/ru/BuilderIO/gpt-crawler) |
| [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval) | ![Stars](https://img.shields.io/github/stars/confident-ai/deepeval?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/confident-ai/deepeval) · [日本語](https://zdoc.app/ja/confident-ai/deepeval) · [한국어](https://zdoc.app/ko/confident-ai/deepeval) · [Español](https://zdoc.app/es/confident-ai/deepeval) · [Français](https://zdoc.app/fr/confident-ai/deepeval) · [Deutsch](https://zdoc.app/de/confident-ai/deepeval) · [Português](https://zdoc.app/pt/confident-ai/deepeval) · [Русский](https://zdoc.app/ru/confident-ai/deepeval) |
| [`HuLaSpark/HuLa`](https://github.com/HuLaSpark/HuLa) | ![Stars](https://img.shields.io/github/stars/HuLaSpark/HuLa?style=flat-square&label=%E2%98%85) | [English](https://zdoc.app/en/HuLaSpark/HuLa) · [日本語](https://zdoc.app/ja/HuLaSpark/HuLa) · [한국어](https://zdoc.app/ko/HuLaSpark/HuLa) · [Español](https://zdoc.app/es/HuLaSpark/HuLa) · [Français](https://zdoc.app/fr/HuLaSpark/HuLa) · [Deutsch](https://zdoc.app/de/HuLaSpark/HuLa) · [Português](https://zdoc.app/pt/HuLaSpark/HuLa) · [Русский](https://zdoc.app/ru/HuLaSpark/HuLa) |

## Añade tu repositorio en 30 segundos

1. Abre **[zdoc.app/en/add](https://zdoc.app/en/add)** (o **[zdoc.app/zh/add](https://zdoc.app/zh/add)**) e introduce `owner/repo` — el idioma original de tu README se excluye automáticamente del fragmento, y puedes elegir todos los idiomas admitidos o un subconjunto.
2. Copia la barra de idiomas en Markdown o HTML generada en la parte superior de tu `README.md` y haz push a tu rama predeterminada.
3. Haz clic en **Verificar enlace y enviar** (o simplemente haz clic en cualquier enlace de zdoc que acabes de añadir) — una vez verificado, tu repositorio entra automáticamente en la cola sin necesidad de rellenar manualmente un Issue, y las traducciones se publican en el lote diario (normalmente activas en menos de 24 horas).

## Preguntas frecuentes

**¿zdoc abrirá PRs o añadirá archivos a mi repositorio?**  
No. zdoc nunca escribe en tu repositorio, nunca abre PRs de traducción y no requiere instalar ninguna GitHub App ni configurar tokens. Solo tienes que añadir una barra de idiomas con enlaces a `zdoc.app` en tu `README.md`.

**¿Es realmente gratuito?**  
Sí — 100 % gratuito para repositorios públicos de código abierto, sin registro, sin muro de pago y sin necesidad de tarjeta de crédito.

**¿Cómo se sincronizan las actualizaciones? ¿Una edición de 1 línea retraduce todo mi README?**  
zdoc revisa a diario los repositorios indexados. Cuando tu `README.md` cambia, calcula el `git diff` exacto y aplica ediciones incrementales quirúrgicas solo en las secciones modificadas, dejando intactas las secciones sin cambios.

**¿Romperá mis bloques de código, rutas relativas de imágenes, insignias o HTML complejo?**  
No. Los bloques de código, el código en línea, los atributos HTML, las insignias y los GitHub Callouts se preservan estrictamente, los enlaces e imágenes relativos se resuelven automáticamente hacia tu repositorio y cada actualización debe superar `validate.mjs --strict` con 0 errores y 0 advertencias antes de publicarse.

**¿Puedo elegir solo ciertos idiomas o proteger marcas y términos técnicos?**  
Sí. En [zdoc.app/en/add](https://zdoc.app/en/add), selecciona todos los idiomas admitidos o solo el subconjunto que desees — zdoc se ajusta automáticamente a los idiomas incrustados en tu README. Para mantener sin traducir nombres de marca o términos técnicos específicos (`preserve_terms`), indícalos al enviar tu solicitud o abre un Issue en cualquier momento.

**¿Cómo puedo ver las analíticas de lectores de mi proyecto?**  
No se necesitan scripts de seguimiento ni cuentas. Abre cualquiera de las páginas de tu proyecto en `zdoc.app` y haz clic en **Ver tendencias** en la parte inferior para consultar los lectores en línea en tiempo real y el tráfico de 7 y 30 días desglosado por idioma.

**¿Cómo puedo informar de un problema de traducción o darme de baja?**  
Cada archivo traducido está alojado públicamente en este repositorio — puedes abrir un Issue o enviar un PR para pulir cualquier expresión. Si en algún momento deseas darte de baja, basta con eliminar los enlaces de zdoc de tu `README.md`; no existe ningún tipo de dependencia.
