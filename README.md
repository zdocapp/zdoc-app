<div align="center">

# zdoc.app

**Free, zero-clutter 9-language README translations for open-source GitHub repositories — synced daily.**

[Website](https://zdoc.app) · [Add Your Repo (30s)](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [Submit via Issue](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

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

## Why Maintainers Use zdoc.app

- **Zero repository clutter** — Keep your repo and git history clean. No `README_xx.md` files to maintain, no noisy translation PRs to review, and no CI secrets to configure.
- **Daily incremental sync** — Upstream `README.md` updates are tracked daily via exact `git diff`, updating only the modified sections so existing translations stay consistent.
- **Free real-time reader analytics** — Every project page includes a live multi-language UV/PV dashboard so you can see where your global readers come from (`简体中文`, `日本語`, `한국어`, `Español`, etc.).
- **LLM-ready Markdown** — Readers and AI tools can copy clean translated Markdown (`Copy page for LLMs`), download `.md` files directly, or open pages in ChatGPT in one click.
- **Open, verifiable quality** — Every translated file, strict static validation check, and update diff lives transparently in this public repository.

## How It Works & Quality Guarantee

```text
Upstream README Commit ──▶ Exact git diff ──▶ Coding Agent Harness ──▶ Strict Static Gate ──▶ Global Edge (zdoc.app)
```

Most README translation bots slice Markdown into arbitrary chunks, insert fragile placeholders, call raw LLM APIs in isolation, and stitch the text back together — frequently losing document context, breaking complex HTML/tables, or drifting on terminology.

**zdoc.app takes a fundamentally different approach:**

- **Coding Agent Harness, not raw API chunking** — Instead of artificial text splitting and reassembly, zdoc runs a **Coding Agent** directly over your complete `README.md`. With full-file context and native file-editing tools, it performs surgical-grade translation that preserves tone, technical precision, and document structure far better than standalone API calls.
- **Surgical `git diff` incremental updates** — When your upstream README changes, zdoc never re-translates the whole document unnecessarily. It inspects the exact `git diff` and updates only the changed paragraphs, headings, or table rows, keeping proven translations stable.
- **Strict structural & terminology preservation** — Fenced code blocks, inline code, CLI commands, file paths, badges, HTML layouts (`<details>`, `<picture>`, `<table>`), GitHub Callouts (`[!NOTE]`, `[!TIP]`, `[!WARNING]`, etc.), and repository-specific `preserve_terms` are strictly preserved. Relative links and images are resolved automatically at build time so nothing breaks.
- **Deterministic zero-warning quality gate** — Before any update goes live, every language file must pass `validate.mjs --strict` with **0 errors & 0 warnings**: checking source commit SHA alignment, balanced code fence counts, 1:1 URL parity (zero altered or dropped links), GitHub Callout counts, target-script integrity, truncation protection, and zero AI preamble or placeholder artifacts.

## Built-in Reader Analytics

See which regions and languages actually read your documentation — included automatically for every indexed repository with zero tracking scripts or account setup:

<p align="center">
  <img src="./docs/assets/reader-analytics-preview.png" alt="zdoc.app Reader Analytics dashboard showing real-time online readers, 30-day multi-language trends, and per-language breakdown" width="780" />
</p>

## Supported Languages (9)

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## Featured Projects Powered by zdoc.app

| Repository | Stars | Live Previews (All 8 Translated Languages) |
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

## Add Your Repository in 30 Seconds

1. Open **[zdoc.app/en/add](https://zdoc.app/en/add)** (or **[zdoc.app/zh/add](https://zdoc.app/zh/add)**) and enter `owner/repo` — your source README language is auto-excluded from the snippet, and you can choose all supported languages or a subset.
2. Copy the generated Markdown or HTML language bar into the top of your `README.md` and push to your default branch.
3. Click **Verify Link & Submit** (or simply click any zdoc link you just added) — once verified, your repository is automatically queued with no manual Issue form required, and translations are published in the daily batch (typically live within 24 hours).

## FAQ

**Will zdoc open PRs or add files to my repository?**  
No. zdoc never writes to your repository, never opens translation PRs, and requires no GitHub App installation or tokens. You simply add a language bar linking to `zdoc.app` in your `README.md`.

**Is it really free?**  
Yes — 100% free for public open-source repositories, with no sign-up, no paywall, and no credit card required.

**How are updates synced? Does a 1-line edit re-translate my entire README?**  
zdoc checks indexed repositories daily. When your `README.md` changes, it computes the exact `git diff` and applies surgical incremental edits only to the modified sections, leaving untouched sections intact.

**Will it break my code blocks, relative image paths, badges, or complex HTML?**  
No. Code blocks, inline code, HTML attributes, badges, and GitHub Callouts are strictly preserved, relative links and images are resolved automatically to your repository, and every update must pass `validate.mjs --strict` with 0 errors and 0 warnings before publishing.

**Can I choose only specific languages or protect brand/technical terms?**  
Yes. On [zdoc.app/en/add](https://zdoc.app/en/add), select either all supported languages or only the subset you want — zdoc automatically matches the languages embedded in your README. To keep specific brand names or technical terms untranslated (`preserve_terms`), note them when submitting or open an Issue anytime.

**How do I view reader analytics for my project?**  
No tracking scripts or accounts needed. Open any of your project's `zdoc.app` pages and click **View trends** at the bottom to inspect live online readers and 7D/30D traffic broken down by language.

**How can I report a translation issue or opt out?**  
Every translated file is publicly hosted in this repository — feel free to open an Issue or submit a PR to refine any phrasing. If you ever want to opt out, simply remove the zdoc links from your `README.md`; there is zero lock-in.
