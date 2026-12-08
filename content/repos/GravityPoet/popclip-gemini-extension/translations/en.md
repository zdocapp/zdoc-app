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

This version has been verified to work: select text, click the icon, and it automatically opens Gemini and pastes the template.

## Technical Note (Why URL Prefill Isn't Used)

It's not on your end—the consumer version of Gemini (`gemini.google.com`) currently blocks prefilling prompts via URL parameters (such as `?q=` or `?prompt=`). To achieve "jump and fill in one click", you either need to switch directly to Google AI Studio, which officially supports this natively, or use a local OS script or browser extension to "force-feed" the data.

### Key Facts / Criteria

- Consumer-side defense: To prevent cross-site scripting (XSS) attacks and platform abuse, Google removed the logic on `gemini.google.com` that writes external URL parameters directly into the input box. When unknown query parameters are present, the page may automatically strip or ignore them after loading.
- Open on developer side: Google AI Studio retains URL prefill capability for developers and supports jumping and prefilling via `?prompt=`.

## Usage

1. Download and install `Gemini.popclipextz`.
2. Select text in any app and click the Gemini icon.
3. It automatically opens `https://gemini.google.com/u/1/app`.
4. It automatically pastes the following template into the input box:

```text
【原文】
<选中文本>

【问题】
```

5. Enter your question under `【问题】` and send it.

## Behavior Notes

- No input dialog pops up.
- Does not auto-send.
- Auto-paste relies on macOS Accessibility permissions (PopClip).
- If auto-paste fails, the template is already in your clipboard and can be pasted manually with `Command+V`.
- Disable triggering in the PopClip settings window (`excludedApps`).

## Download

- Releases: <https://github.com/GravityPoet/popclip-gemini-extension/releases>

## Official Directory PR

- <https://github.com/pilotmoon/PopClip-Extensions/pull/1322>
