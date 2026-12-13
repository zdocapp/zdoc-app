<div align="center">
  
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/knob-tea-header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/knob-tea-header-light.svg">
  <img src="assets/knob-tea-header-light.svg" alt="Knob &amp; Tea — Pixel-Art-Teekanne und -Tasse auf einem hölzernen Teeständer" width="760">
</picture>

<img src="https://readme-typing-svg.demolab.com?font=Georgia&size=20&pause=1500&color=8C9A76&center=true&vCenter=true&width=500&lines=A+moment+of+stillness.;Turn.+Pour.+Breathe." alt="Typing SVG">
  
![Platform](https://img.shields.io/badge/Platform-ESP32--S3-656D66?style=flat-square&labelColor=30363D)
![Framework](https://img.shields.io/badge/Framework-ESP--IDF-656D66?style=flat-square&labelColor=30363D)
![Category](https://img.shields.io/badge/Category-Interactive%20Art-656D66?style=flat-square&labelColor=30363D)
![Status](https://img.shields.io/badge/Status-In%20Development-8C9A76?style=flat-square&labelColor=30363D)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/3Rwcolxxxsar/knob-and-tea">Deutsch</a> | 
<a href="https://zdoc.app/en/3Rwcolxxxsar/knob-and-tea">English</a> | 
<a href="https://zdoc.app/es/3Rwcolxxxsar/knob-and-tea">Español</a> | 
<a href="https://zdoc.app/fr/3Rwcolxxxsar/knob-and-tea">Français</a> | 
<a href="https://zdoc.app/ja/3Rwcolxxxsar/knob-and-tea">日本語</a> | 
<a href="https://zdoc.app/ko/3Rwcolxxxsar/knob-and-tea">한국어</a> | 
<a href="https://zdoc.app/pt/3Rwcolxxxsar/knob-and-tea">Português</a> | 
<a href="https://zdoc.app/ru/3Rwcolxxxsar/knob-and-tea">Русский</a>

<p>
  <strong>Östliche Teekunst in digitaler Interaktion.</strong><br>
  Drehen Sie den Regler, um das Aufgießen, Einschenken und hohe Einschenken zu erleben; wischen Sie über den Bildschirm, um Teegeschirr und Wasserstrahl aus verschiedenen Blickwinkeln zu betrachten.
</p>

</div>

## Überblick
Die Hardware dieses Projekts basiert auf dem [`ESP32-S3 Demo-Board`](https://github.com/osptek/devboard-esp32s3_demo) von OSPTEK in Kombination mit einer AMOLED-Adapterplatine und einem [`2,14-Zoll-480×480-AMOLED-Display`](https://github.com/osptek/display-tft-3.95inch-480x480) — ganz ohne zusätzliches Löten. Die Firmware wird über die Online-Plattform von OSPTEK geflasht.
Die Interaktion erfolgt über den [`EC11-Drehgeber`](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) (Drücken und Drehen) auf dem `ESP32-S3 Demo-Board`.

<details>
<summary><b>EC11-Interaktionsfähigkeiten und offizielle Komponenten</b></summary>

Im Folgenden werden die Hardware-Fähigkeiten und erweiterbaren Interaktionen eines gängigen inkrementellen A/B-Zweiphasen-EC11 beschrieben. Die derzeit in diesem Projekt implementierten Bedienungen finden sich unter [Basic Controls](#basic-controls). Druckbezogene Interaktionen erfordern ein Modell mit integriertem Taster, der an einen GPIO angeschlossen ist; Impulse pro Umdrehung, mechanische Rastungen und Tasterkonfiguration richten sich nach dem jeweiligen Modell — siehe [Alps Alpine EC11E-Serie](https://tech.alpsalpine.com/e/products/category/encorders/sub/01/series/ec11e/) als Referenz.

#### Direkt umsetzbar: Grundlegende Eingabeerfassung

| Interaktion | Signal &amp; Grenzen |
| --- | --- |
| Drehung im / gegen den Uhrzeigersinn, relative Schrittänderung | Dekodiert die Drehrichtung anhand der A/B-Phasenwechsel und akkumuliert die Schritte; Entprellung und korrekte Dekodierung bleiben erforderlich. Die Zuordnung zwischen mechanischer Rastung und Softwareschritt hängt vom Modell und dem Dekodierverfahren ab. |
| Drücken / Loslassen | Liest den Ein-/Aus-Zustand des integrierten Tasters; gilt nur für Modelle mit angeschlossenem Taster und erfordert ebenfalls Entprellung. |

#### Softwareseitige Kombinationserkennung erforderlich

| Interaktion | Erkennungsmethode |
| --- | --- |
| Einfach-, Doppel-, Mehrfachklick | Zählt Druck-/Loslass-Sequenzen und prüft die Klickintervalle; entsprechende Ereignisse von `espressif/button` können genutzt werden. |
| Kurzer Druck, langer Druck, Gedrückthalten | Erkennung anhand von Druckdauer und Schwellenwerten; Long-Press-Ereignisse von `espressif/button` können genutzt werden. |
| Gedrückt drehen, nach langem Druck drehen | Kombiniert Tasterzustand, Druckdauer und Drehereignisse auf Anwendungsebene; erfordert die Koordination der Ereignisprioritäten zwischen Klick, langem Druck und Drehung. |
| Schnelles / langsames Drehen, Grob- / Feinjustierung | Schätzt die Drehgeschwindigkeit anhand der Schritte pro Zeiteinheit oder der Intervalle zwischen aufeinanderfolgenden Ereignissen und passt die Schrittweite an; die Genauigkeit hängt von Abtastrate und Impulsverlust ab. |
| Kontinuierliches Drehen, Zurückdrehen, Stoppen | Wird anhand von Richtung, kumulierter Änderung und Timeout ohne neue Drehereignisse bestimmt; die Stopp-Erkennung benötigt eine softwareseitig definierte Wartezeit. |
| Ober- / Untergrenze, relatives Zurücksetzen auf Null | Durch softwareseitiges Zählen und Bereichsprüfung; `knob` bietet Zählgrenzen und Nullpunkt-Ereignisse, wobei Null ein softwareseitiger Referenzpunkt ist. |

#### Mit einem einfachen EC11 allein nicht direkt umsetzbar

| Interaktion oder Fähigkeit | Erforderliche Zusatzhardware oder Bedingungen |
| --- | --- |
| Reine Berührung des Reglers, Wischen, Multi-Touch, Hover | Erfordert kapazitive Berührungssensorik, Touchscreen oder andere Sensoren. |
| Erfassung der Druckkraft, leicht / stark drücken, kontinuierliche Drucktiefe | Ein normaler Taster liefert nur Ein/Aus; erfordert einen Kraft- oder Wegsensor. |
| Seitliches Drücken, Joystick-Neigung, Zieherkennung | Erfordert Mehrwegeschalter, spezielle Mechanik oder Sensoren. |
| Absoluter Winkel oder physischer Nullpunkt beim Einschalten, Erfassung von Drehungen im ausgeschalteten Zustand | Inkrementelle Impulse zeigen nur relative Änderungen an; erfordert einen Absolutwertgeber oder zusätzliche Referenzhardware. |
| Aktive Haptik, programmierbare Dämpfung, aktive Rückstellung, variable mechanische Anschläge | Erfordert einen Motor oder anderen Aktor mit Ansteuerung; die festen mechanischen Rastungen des EC11 lassen sich per Software nicht verändern, und Software-Grenzen stoppen den Regler nicht mechanisch. |

Die obigen Software-Kombinationen und Hardware-Erweiterungen dienen lediglich als Referenz; der tatsächliche Funktionsumfang der aktuellen Firmware ist unter [Basic Controls](#basic-controls) aufgeführt.

#### Offizielle Espressif-Softwarekomponenten

| Komponente | Zweck | Offizielle Links |
| --- | --- | --- |
| `espressif/knob` | Software-Dekodierung der A/B-Zweiphasensignale mit Links-/Rechtsdrehung, Zählgrenzen und Nullpunkt-Ereignissen. | [Komponentenregister](https://components.espressif.com/components/espressif/knob) · [Quellcode](https://github.com/espressif/esp-iot-solution/tree/master/components/knob) · [Dokumentation](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) |
| `espressif/button` | Verarbeitet Tasterereignisse wie Drücken, Loslassen, Einfach-/Doppel-/Mehrfachklick und langen Druck; mit Drehung kombinierte Gesten werden auf Anwendungsebene umgesetzt. | [Komponentenregister](https://components.espressif.com/components/espressif/button) · [Quellcode](https://github.com/espressif/esp-iot-solution/tree/master/components/button) · [Dokumentation](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/button.html) |

`knob` ist eine softwarebasierte Dekodierlösung für niedrige Geschwindigkeiten; laut offizieller Dokumentation liegt der Einsatzbereich bei unter 30 Impulsen pro Sekunde, ohne Garantie auf 100 % Zählgenauigkeit. Für schnellere oder präzisere Erfassung kann der [Hardware-PCNT](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.5/esp32s3/api-reference/peripherals/pcnt.html) des ESP32-S3 verwendet werden, wobei Filterung und Dekodierung passend zum Signal zu konfigurieren sind. Die genannten Komponenten dienen als Entwicklungsreferenz; bei der Integration sind kompatible Versionen auszuwählen und zu testen.

</details>


## Neue Funktionen

<h3>v1.5.0&nbsp;
  <img src= 'https://img.shields.io/badge/LATEST-8C9A76?style=flat-square' alt='latest' height='16'>
  <br>
<h6><sub>Nov 30, 2026</sub></h6>
</h3>

- **High Pour · Hohes Einschenken**<br>
  Durch kontinuierliches Drehen des Reglers hebt sich die Teekanne sanft von der tiefen Position nahe der Tasse zum hohen Einschenken; durch Zurückdrehen wird die Kanne wieder zurückgenommen.

- **Water & Ripples · Wasserstrahl & Wellen**<br>
  Echtzeitdarstellung von fließendem Tee, Tropfen und Oberflächenwellen, wobei sich der Flüssigkeitszustand dynamisch an die Bedienung anpasst.

- **Interactive View · Interaktive Perspektive**<br>
  Durch Ziehen auf dem Touchscreen lässt sich der Blickwinkel verändern, um die Teeszenen aus verschiedenen Perspektiven zu erleben.

- **Water State · Wasserstand**<br>
  Der aktuelle Wasserstand bleibt beim Wechsel zwischen Aufgieß- und Einschenkszene erhalten.

## Basic Controls

| Interaktion                       | Aktion                                    |
| --------------------------------- | ----------------------------------------- |
| Regler drehen · Rotate            | Aufgießen und Einschenken steuern         |
| Beim Einschenken weiterdrehen · Continue Rotating | Übergang vom tiefen zum hohen Einschenken |
| Regler zurückdrehen · Reverse     | Kanne zurücknehmen                        |
| Regler kurz drücken · Short Press | Zwischen Aufgieß- und Einschenkszene wechseln |
| Bildschirm antippen · Tap         | Zwischen Aufgieß- und Einschenkszene wechseln |
| Über den Bildschirm ziehen · Drag | Blickwinkel ändern                        |
| Regler ca. 0,8 s gedrückt halten · Long Press | Aktuelle Szene zurücksetzen       |
| Bildschirm gedrückt halten · Touch & Hold | Aktuelle Szene zurücksetzen           |

Das Gerät startet standardmäßig in der Einschenkszene mit gefüllter Teekanne.

## Hardware

### Stückliste

| Komponente     | Modell                            |
| -------------- | --------------------------------- |
| Entwicklerboard | OSPTEK ESP32-S3-Display Demo V2.0 |
| Display        | AM214Q480480LK2                   |
| Adapterplatine | ADP-AMOLED-200-QSPI-24P-V2.0      |
| Eingabe        | Drehgeber mit Taster              |
| Stromversorgung | USB 5V                           |

Dies ist die in diesem Projekt verwendete Hardware-Kombination.

### Hardware-Spezifikationen

| Spezifikation       | Details                      |
| ------------------- | ---------------------------- |
| MCU                 | ESP32-S3                     |
| Flash               | 16 MiB                       |
| PSRAM               | 8 MiB Octal PSRAM            |
| Display             | 2,14-Zoll AMOLED             |
| Auflösung           | 480 × 480                    |
| Display-Treiber     | ST7801N                      |
| Display-Schnittstelle | QSPI                       |
| Touch-Controller    | CST9220                      |
| Eingabe             | Drehgeber & Touchscreen      |

Andere ESP32-S3-Boards und Displays erfordern gegebenenfalls eine Anpassung von Treiber und Pinbelegung.

Die Hardware-Pinbelegung findet sich in [main/main.c](main/main.c).

Der Reglertaster nutzt standardmäßig GPIO45 und kann über `menuconfig → Tea Ritual hardware` auf GPIO46 umgestellt werden; maßgeblich ist die tatsächliche Verkabelung.

## Software

| Abhängigkeit      | Version |
| ----------------- | ------- |
| ESP-IDF           | 5.5.5   |
| LVGL              | 9.4.0   |
| esp_lvgl_adapter  | 0.7.9   |
| CST9220 Component | 0.1.2   |

Vollständige Abhängigkeits- und Versionsangaben finden sich in [idf_component.yml](main/idf_component.yml) und [dependencies.lock](dependencies.lock).

### Leistung

Die gemessene Bildrate auf dem Gerät liegt in der aktuellen Version bei etwa **5,94–8,09 FPS** und variiert je nach Szene und Renderkomplexität.

## Erste Schritte

### 1. Repository klonen

macOS-Nutzer sollten vorab Git und Python 3.10–3.13 installieren.

```bash
git clone https://github.com/3Rwcolxxxsar/knob-and-tea.git
cd knob-and-tea
```

### 2. Firmware kompilieren

Führen Sie das mitgelieferte Build-Skript aus:

```bash
bash build.command
```

Beim ersten Durchlauf ist eine Internetverbindung erforderlich, um ESP-IDF, Toolchains und zugehörige Komponenten herunterzuladen.

Nach Abschluss des Builds wird im Projektstammverzeichnis folgende Datei erzeugt:

```text
tea-ritual-v1.5.0-480x480-0x0.bin
```

Das Skript erstellt lediglich die Firmware und flasht das Gerät nicht automatisch.

### 3. Firmware flashen

Verbinden Sie das Entwicklerboard mit dem Computer und schreiben Sie das erzeugte vollständige Komplett-Image mit einem ESP32-S3-kompatiblen Flash-Tool.

| Parameter     | Wert                              |
| ------------- | --------------------------------- |
| Target        | ESP32-S3                          |
| Firmware      | tea-ritual-v1.5.0-480x480-0x0.bin |
| Flash Address | 0x0                               |

**Wichtig:** Diese `.bin`-Datei ist ein vollständiges zusammengefügtes Image; die Flash-Adresse ist `0x0`, nicht `0x10000`.

### 4. Mit ESP-IDF kompilieren

Falls ESP-IDF 5.5.5 bereits installiert und aktiviert ist, können Sie auch direkt mit ESP-IDF kompilieren und flashen:

```bash
idf.py -B build-lvgl -DTEA_BENCHMARK=OFF build
```

Ersetzen Sie `PORT` durch Ihren tatsächlichen seriellen Port:

```bash
idf.py -B build-lvgl -p PORT flash monitor
```

### 5. Genießen Sie Ihren Tee

Beenden Sie nach dem Flashen den seriellen Monitor und drücken Sie die RST-/RESET-Taste auf dem Board, um zu starten.

Im regulären Betrieb benötigt das Gerät lediglich 5V über USB — weder Computer noch Netzwerkverbindung sind erforderlich.

## Projektstruktur

```text
knob-and-tea/
├── assets/                  # 项目展示素材
├── components/
│   └── esp_lcd_st7801/      # ST7801 显示驱动
├── main/                    # 主程序与交互动画
├── tests/                   # 电脑端测试
├── tools/                   # 截图、预览与性能测量工具
├── build.command            # macOS 编译脚本
├── capture.command          # 截图相关脚本
├── CMakeLists.txt
├── dependencies.lock
├── partitions.csv
├── sdkconfig
├── sdkconfig.defaults
├── LICENSE-OSPTEK.txt
└── README.md
```

[tests/](tests/) enthält 40 Host-Tests.

[tools/](tools/) bietet Werkzeuge für Geräte-Canvas-Screenshots, Leistungsmessung und Desktop-Vorschau. Das serielle Screenshot-Skript benötigt `pyserial` und unterstützt derzeit macOS / Linux.

# Roadmap

<details>
<summary><b>Phase 1 — Prototype · 4/4</b></summary> <br>

- [x] Grundlegende Teeszenen und Teekannen-Animation
- [x] ESP32-S3-Hardware-Anpassung
- [x] AMOLED-Displaytreiber-Anpassung
- [x] Firmware-Kompilierung und Ausführung auf dem Gerät

</details>

<details open>
<summary><b>Phase 2 — Interaction · 6/7</b></summary>

- [x] Physische Drehregler-Interaktion
- [x] Touchscreen-Interaktion
- [x] Wasserfluss-, Tropf- und Welleneffekte
- [x] Animation für hohes Einschenken
- [x] Wasserstandsverwaltung
- [x] Mehrperspektiven-Ansicht und Zurücksetzen der Szene
- [ ] Flüssiger Übergang zwischen Aufgieß- und Einschenkszene

</details>

<details open>
<summary><b>Phase 3 — Refinement · 0/6</b></summary>

- [ ] Rendering-Leistung der Animationen optimieren
- [ ] Flüssigkeitsbewegung und Physik verbessern
- [ ] Weitere Teegeschirre und Teezeremonie-Szenen erkunden
- [ ] Eigenständiges Gehäuse entwerfen
- [ ] Umgebungsgeräusche und interaktives Feedback erkunden
- [ ] DIY-Kit und Komplettgerät-Lösungen erkunden
</details>

## Feedback

Teilen Sie gerne Ihre Erfahrungen, melden Sie Fehler oder schlagen Sie neue Interaktionsideen über [GitHub Issues](https://github.com/3Rwcolxxxsar/knob-and-tea/issues) vor.

Wenn Sie Ihre eigene nicht-kommerzielle DIY-Version gebaut haben, freuen wir uns über Bilder und Berichte.

## Danksagungen

- **Zongze Chen** — Visuelle und interaktive Inspiration durch das Originalwerk Knob and Tea. [Originalvideo](https://www.instagram.com/reel/DerUQ3QOd0v/) · [Projektarchiv](https://memorabl.es/work/knob-and-tea)
- **OSPTEK** — Bereitstellung der AMOLED-Displaytreiber
- **Espressif & LVGL** — Embedded-Entwicklungsframework und Grafikbibliothek.

Dieses Projekt ist eine inoffizielle Umsetzung, inspiriert vom Originalwerk, und steht in keiner offiziellen Partnerschaft oder Autorisierungsbeziehung zum ursprünglichen Autor.

</details>

<details open>
<summary><h2>Lizenz</h2></summary>
Dies ist ein Source-Available-Projekt für persönliches Lernen, Experimentieren und nicht-kommerzielles DIY.

### Originalsoftware<br>
Originaler Softwarecode, für den der Projektautor lizenzierungsberechtigt ist, steht unter der [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0).
Unter Einhaltung der Lizenzbedingungen sind persönliches Lernen, nicht-kommerzielle Nutzung, Modifikation und Weitergabe willkommen.

### Originale Assets<br>
Originale Bilder, Präsentationsmaterialien und Dokumentationen des Projektautors stehen unter [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), sofern nicht anders angegeben.

### Materialien Dritter<br>
Code und Komponenten von Drittanbietern unterliegen weiterhin ihren jeweiligen Lizenzen.

- OSPTEK-Materialien: [CC BY 4.0](LICENSE-OSPTEK.txt)
- Displaytreiber von Drittanbietern: gemäß dem Apache-2.0-Lizenzhinweis in den jeweiligen Dateien
- Weitere Abhängigkeiten: gemäß ihren jeweiligen Lizenzen

Videos, Bilder und sonstige künstlerische Materialien Dritter aus dem Originalwerk sind nicht Gegenstand einer Neulizenzierung durch dieses Projekt.

### Kommerzielle Nutzung<br>
Kommerzielle Rechte an den Originalbeiträgen des Autors bleiben vorbehalten. Für jede kommerzielle Nutzung außerhalb des durch die geltenden Lizenzen erlaubten Rahmens ist eine gesonderte Genehmigung erforderlich.

Ohne gesonderte Genehmigung dürfen nicht-kommerziell lizenzierte Originalinhalte dieses Projekts nicht für kommerzielle Produkte, Serienfertigung, Firmware-Verkauf oder andere kommerzielle Zwecke außerhalb des zulässigen Lizenzumfangs verwendet werden.
</details>
---


**Made with curiosity, code and a cup of tea.** 🍵
