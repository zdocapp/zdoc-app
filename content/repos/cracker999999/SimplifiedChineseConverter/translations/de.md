<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ru)

# Traditionell → Vereinfacht (Simplified Chinese Converter)

Wandelt traditionelle chinesische Schriftzeichen auf Webseiten mit einem Klick in vereinfachtes Chinesisch um, basierend auf [https://api.zhconvert.org/convert](https://api.zhconvert.org/convert).

## Funktionen
- Durchläuft alle sichtbaren Textknoten einer Webseite und wandelt traditionelle chinesische Schriftzeichen gesammelt in vereinfachtes Chinesisch um.
- Unterstützt die Ein-Klick-Umwandlung über das Userscript-Menü.
- Behält die ursprüngliche Struktur der Webseite bei und ersetzt nur den Textinhalt.

## Installation
1. Installieren Sie einen Userscript-Manager wie [Tampermonkey](https://www.tampermonkey.net/) oder [Violentmonkey](https://violentmonkey.github.io/).
2. Laden Sie die Datei `simplified-chinese-converter.user.js` aus diesem Repository herunter.
3. Erstellen Sie im Skript-Manager ein neues Skript, fügen Sie den Inhalt ein und speichern Sie es.

## Verwendung
- Klicken Sie nach der Installation des Skripts oben rechts im Browser auf das Skript-Menü und wählen Sie „简“, um alle traditionellen chinesischen Schriftzeichen auf der aktuellen Seite mit einem Klick in vereinfachtes Chinesisch umzuwandeln.
- (Optional) Wenn Sie eine schwebende Schaltfläche wünschen, entfernen Sie die Auskommentierung von `addBtn();`.

## Funktionsweise
- Verwendet `TreeWalker`, um alle sichtbaren Textknoten der Webseite zu durchlaufen, und filtert Inhalte innerhalb von Tags wie `<script>`, `<style>` und `<code>` heraus.
- Fügt den gesamten Text zusammen und sendet ihn zur Umwandlung an die [ZhConvert API](https://api.zhconvert.org/convert).
- Setzt den umgewandelten vereinfachten chinesischen Text in der ursprünglichen Reihenfolge wieder in die Seite ein.

## Hinweise
- Wirkt sich nur auf den Inhalt der aktuellen Seite aus und verändert nicht die Quelldateien der Webseite.
- Ist auf eine Drittanbieter-API angewiesen; ist der Endpunkt nicht erreichbar, ist keine Umwandlung möglich.

## Lizenz
MIT
