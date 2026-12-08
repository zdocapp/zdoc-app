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

Diese Version wurde erfolgreich verifiziert: Text markieren, auf das Symbol klicken, Gemini wird automatisch geöffnet und die Vorlage automatisch eingefügt.

## Hintergrund (Warum keine URL-Vorbefüllung)

Das liegt nicht an dir: Die Consumer-Version von Gemini (`gemini.google.com`) blockiert derzeit nativ die Möglichkeit, Prompts über URL-Parameter (wie `?q=` oder `?prompt=`) vorab auszufüllen. Um „direkt springen und mit einem Klick ausfüllen“ umzusetzen, muss man entweder direkt zu Google AI Studio wechseln, das diese Funktion offiziell nativ unterstützt, oder die Daten über ein lokales OS-Skript bzw. eine Browser-Erweiterung „hineindrücken“.

### Wichtige Fakten / Kriterien

- Schutzmechanismus auf Consumer-Seite: Aus Gründen des Schutzes vor Cross-Site-Scripting (XSS) und Plattformmissbrauch hat Google die Logik entfernt, mit der `gemini.google.com` externe URL-Parameter direkt in das Eingabefeld schreibt. Bei unbekannten Query-Parametern kann die Seite diese nach dem Laden automatisch abschneiden oder ignorieren.
- Offen für Entwickler: Google AI Studio behält die URL-Vorbefüllung auf Entwicklerseite bei und unterstützt den Aufruf mit Vorbefüllung über `?prompt=`.

## Verwendung

1. `Gemini.popclipextz` herunterladen und installieren.
2. In einer beliebigen App Text markieren und auf das Gemini-Symbol klicken.
3. `https://gemini.google.com/u/1/app` wird automatisch geöffnet.
4. Folgende Vorlage wird automatisch in das Eingabefeld eingefügt:

```text
【原文】
<选中文本>

【问题】
```

5. Unter `【问题】` deine Frage eingeben und absenden.

## Hinweise zum Verhalten

- Es öffnet sich kein Eingabedialog.
- Es wird nicht automatisch abgesendet.
- Das automatische Einfügen erfordert macOS-Bedienungshilfen-Berechtigungen (PopClip).
- Falls das automatische Einfügen fehlschlägt, befindet sich die Vorlage bereits in der Zwischenablage und kann manuell mit `Command+V` eingefügt werden.
- Das Auslösen kann in den PopClip-Einstellungen deaktiviert werden (`excludedApps`).

## Download

- Releases: <https://github.com/GravityPoet/popclip-gemini-extension/releases>

## PR im offiziellen Verzeichnis

- <https://github.com/pilotmoon/PopClip-Extensions/pull/1322>
