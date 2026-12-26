<a name="top"></a>
<h1 align="center">
  <img src="docs/banner.svg" width="100%" alt="Side Quests. Übergib deinem Agent die Aufgaben, die du lieber nicht selbst erledigst.">
</h1>

<div align="center">

Hallo, ich bin Noor 👋 Auf meinem Weg im Produktmanagement und als Gründer bin ich immer wieder auf dieselben Hürden gestoßen. Jedes Mal habe ich dafür einen fertigen Skill für Claude Code gebaut, um sie zu überwinden. Hier sind sie gesammelt, damit auch du sie nutzen kannst – für Produktlaunch, Marketing, Growth und Prognosen.

**Kostenlos und Open Source.** Eine Zeile zur Installation, ein Satz zur Nutzung.

[🚀 Jetzt ausführen](#-run-one-now) · [📂 Alle Side Quests](#-browse-all-side-quests) · [📦 Apps](#-apps) · [➕ Eigene Idee vorschlagen](#-add-a-side-quest)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/noorsy/side-quests">Deutsch</a> | 
<a href="https://zdoc.app/es/noorsy/side-quests">Español</a> | 
<a href="https://zdoc.app/fr/noorsy/side-quests">Français</a> | 
<a href="https://zdoc.app/ja/noorsy/side-quests">日本語</a> | 
<a href="https://zdoc.app/ko/noorsy/side-quests">한국어</a> | 
<a href="https://zdoc.app/pt/noorsy/side-quests">Português</a> | 
<a href="https://zdoc.app/ru/noorsy/side-quests">Русский</a> | 
<a href="https://zdoc.app/zh/noorsy/side-quests">中文</a>

</div>

## Ausgewählte Side Quests

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="launch-video/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/pile.gif" alt="Ein Launch-Video: Probleme stapeln sich, dann räumt das Produkt sie aus dem Weg"></a><br>
      <a href="launch-video/"><sub><b>Launch Video</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="product-walkthrough/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/walkthrough.gif" alt="Ein kommentierter Walkthrough einer Web-App mit Zooms, Klickmarkierungen und Untertiteln"></a><br>
      <a href="product-walkthrough/"><sub><b>Product Walkthrough / Tutorials</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://github.com/noorsy/foresight"><img src="docs/foresight-card.svg" alt="Foresight bewertet jeden Datensatz mit einer Wahrscheinlichkeit, einer Stufe und den wichtigsten Gründen"></a><br>
      <a href="https://github.com/noorsy/foresight"><sub><b>Foresight</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 Jetzt ausführen

Füge in Claude Code zuerst die Sammlung hinzu und installiere dann den gewünschten Side Quest:

```
/plugin marketplace add noorsy/side-quests
/plugin install launch-video@side-quests
```

Sag ihm danach einfach: *"make a launch video for mysite.com"*

Das ist die gesamte Einrichtung. Alle Abhängigkeiten eines Side Quests werden automatisch mitinstalliert.

Bevorzugst du den [skills](https://www.skills.sh)-Installer? Damit fügst du die in diesem Repository enthaltenen Side Quests hinzu:

```
npx skills add noorsy/side-quests
```

Die Video- und Artikel-Skills benötigen zusätzlich das Clapper-Plugin, das über diesen Weg nicht mitinstalliert wird. Sie zeigen dir, wie du es hinzufügst.

## 📂 Alle Side Quests durchsuchen

### 🎬 Zeig dein Produkt

*Videos und Artikel, die erklären, was du gebaut hast – für einen Launch, eine Demo, eine Hilfeseite oder neue Teammitglieder.*

*   [🚀 Launch Video](launch-video/) - Ein Skill, der die Website deines Produkts in ein 30- bis 60-sekündiges Launch-Video verwandelt. Gib ihm zum Beispiel die Adresse deiner Website: Er liest die Seite, schreibt eine Story aus Hook, Problem und Lösung und erstellt animierte Szenen in deinen eigenen Farben, Schriftarten und mit deinem Logo – samt Musik und Soundeffekten. Ideal für Produktlaunches, Launch-Posts und deine Startseite<br><img src="https://img.shields.io/badge/product_launch-475569?style=for-the-badge" alt="product launch"> <img src="https://img.shields.io/badge/product_hunt_launch_demo-475569?style=for-the-badge" alt="product hunt launch demo"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">
*   [🧭 Product Walkthrough / Tutorials](product-walkthrough/) - Ein Skill, der deine Web-App aufzeichnet und daraus ein kommentiertes Video macht: einen Walkthrough des gesamten Produkts oder ein Tutorial für eine einzelne Aufgabe. Gib ihm zum Beispiel die Adresse deiner App und „wie man ein Teammitglied einlädt“, melde dich selbst an – er findet die Schritte, zeichnet sie auf und ergänzt Stimme, Zooms, Klickmarkierungen, Untertitel und Kapitel. Perfekt für Onboarding, Hilfedokumentation und Demos<br><img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/help_docs-475569?style=for-the-badge" alt="help docs"> <img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Clueso-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Clueso"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde"> <img src="https://img.shields.io/badge/Supademo-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Supademo"> <img src="https://img.shields.io/badge/Arcade-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Arcade"> <img src="https://img.shields.io/badge/Trupeer-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Trupeer">
*   [📝 Help Articles / How-to Guides](help-articles/) - Ein Skill, der einen Hilfeartikel, ein How-to, ein Changelog, Release Notes oder einen Trainingsleitfaden für eine Aufgabe in deiner Web-App schreibt – inklusive gerahmtem und nummeriertem Screenshot für jeden Schritt. Gib ihm zum Beispiel deine App-Adresse und „wie man ein Teammitglied einlädt“, melde dich selbst an – er findet die Schritte, zeichnet sie auf und schreibt den Artikel auf Basis dessen, was tatsächlich auf dem Bildschirm passiert ist. Übergibst du ihm eine Spezifikation oder Notizen, ergänzt er Gründe, Grenzen und nächste Schritte. Ideal für Hilfe-Center, Onboarding und Release Notes<br><img src="https://img.shields.io/badge/help_center-475569?style=for-the-badge" alt="help center"> <img src="https://img.shields.io/badge/documentation-475569?style=for-the-badge" alt="documentation"> <img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/release_notes-475569?style=for-the-badge" alt="release notes"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Scribe-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Scribe"> <img src="https://img.shields.io/badge/Tango-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Tango"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde">
*   [🎙️ Polish Recording](https://github.com/noorsy/polish-recording) - Ein Skill, der eine Bildschirmaufnahme mit deiner Stimme direkt auf deinem eigenen Rechner in ein professionelles Video verwandelt. Sag zum Beispiel „polish ~/Desktop/demo.mov“: Er entfernt Fülllaute und Sprechpausen, glättet deine Formulierungen, spricht sie passend zu deinen Klicks mit klarer Stimme neu ein, zoomt hinein, wenn ein Klick einen kleinen Bildschirmbereich verändert, und setzt deine App in einen sauberen Rahmen. Nichts wird hochgeladen – Transkription und Sprachsynthese laufen lokal. Ideal für selbst aufgenommene Demos, Produktupdates und Tutorials. Nur auf Englisch, Aufnahmen bis zu 15 Minuten<br><img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/tutorials-475569?style=for-the-badge" alt="tutorials"> <img src="https://img.shields.io/badge/product_updates-475569?style=for-the-badge" alt="product updates"> <img src="https://img.shields.io/badge/runs_locally-475569?style=for-the-badge" alt="runs locally"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">

### 📣 Gefunden werden

*Finde heraus, wo Menschen bereits nach Tools wie deinem suchen, und bring dich dort ins Blickfeld.*

*   [🔎 Competitor Mentions](competitor-mentions/) - Ein Skill, der jede Seite findet, die einen Wettbewerber erwähnt oder für „best tools to X“ rankt, und sie nach dem nächsten sinnvollen Schritt sortiert. Nenn ihm zum Beispiel dein Produkt und „Loom“: Er durchsucht Google, liest jede Seite, sortiert unpassende Treffer aus und liefert dir eine Tabelle mit Alternativen-Listen für eine Aufnahme, Threads zum Antworten, Videos zum Kommentieren und Autoren für deinen Pitch. Ideal für Backlinks, Reviews und Listings. Benötigt einen eigenen [Serper](https://serper.dev)-Key<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/outreach-475569?style=for-the-badge" alt="outreach"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   [🗂️ Directory Submissions](directory-submissions/) - Ein Skill, der dein Produkt in Verzeichnissen, Bewertungsportalen und Listen einträgt. Er erstellt aus deiner Website ein Listing-Kit, prüft jedes Verzeichnis vorab (kostenlos oder kostenpflichtig, Anmeldung, CAPTCHA, Badge), reicht die Einträge nacheinander in deinem Browser ein und protokolliert jedes Ergebnis in einer geteilten Tabelle. Nur kostenlose Einträge; Passwörter und CAPTCHAs werden an dich übergeben<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/listings-475569?style=for-the-badge" alt="listings"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   💬 Reddit Replies - Findet Threads, in denen Nutzer nach genau dem fragen, was du gebaut hast, und entwirft eine hilfreiche Antwort in deinem eigenen Tonfall. *Demnächst verfügbar*<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/community-475569?style=for-the-badge" alt="community">

### 🔮 Prognosemodelle

*Lerne aus deinen eigenen historischen Daten, um vorherzusagen, was als Nächstes passiert – damit du weißt, wo sich deine Zeit lohnt.*

*   [🎯 Foresight](https://github.com/noorsy/foresight) - Ein Skill, dem du vergangene Datensätze gibst, damit er daraus lernt und das Ergebnis für neue Datensätze anhand der Muster und Merkmale vorhersagt, die in der Vergangenheit am besten funktionierten. Gib ihm zum Beispiel die Accounts des letzten Jahres samt Information, wer bezahlt hat und wer nicht – er zeigt dir, wie wahrscheinlich jeder neue Account bezahlt. So kannst du die zahlungswahrscheinlichsten Accounts deinen besten Mitarbeitenden zuweisen und je Gruppe eine eigene Strategie fahren. Außerdem zeigt er, welche wertvollen Accounts sich für eine tiefere Bearbeitung lohnen und warum<br><img src="https://img.shields.io/badge/intelligence-475569?style=for-the-badge" alt="intelligence"> <img src="https://img.shields.io/badge/prediction-475569?style=for-the-badge" alt="prediction"> <img src="https://img.shields.io/badge/account_penetration-475569?style=for-the-badge" alt="account penetration"> <img src="https://img.shields.io/badge/collections-475569?style=for-the-badge" alt="collections"> <img src="https://img.shields.io/badge/sales-475569?style=for-the-badge" alt="sales"> <img src="https://img.shields.io/badge/churn-475569?style=for-the-badge" alt="churn">

## 📦 Apps

*Vollständige Open-Source-Apps, die du selbst betreibst – keine Skills. Jede liegt in ihrem eigenen Repository.*

*   [🌐 Clapper Browser](https://github.com/TryClapper/clapper-browser) - Open-Source-Cloud-Browser für KI-Agents auf deinen eigenen Servern. Er betreibt viele echte Chrome-Browser auf einem Server – jeden in einem eigenen abgeschotteten Container – hinter einer schlanken API. Dein Agent verbindet sich wie bei einem lokalen Chrome per Playwright. Trifft er auf einen Login, einen Einmalcode oder ein CAPTCHA, erhält ein Mensch einen Live-View-Link, schließt den Schritt im eigenen Tab ab und der Agent macht weiter. Keine Minutenabrechnung, und keine Browserdaten verlassen deine Infrastruktur. Ideal für automatisierte Bildschirmaufnahmen deines Produkts, automatisierte Tests und QA sowie KI-Agents, die in Web-Apps arbeiten<br><img src="https://img.shields.io/badge/ai_agents-475569?style=for-the-badge" alt="ai agents"> <img src="https://img.shields.io/badge/browser_automation-475569?style=for-the-badge" alt="browser automation"> <img src="https://img.shields.io/badge/screen_recording-475569?style=for-the-badge" alt="screen recording"> <img src="https://img.shields.io/badge/testing_and_QA-475569?style=for-the-badge" alt="testing and QA"> <img src="https://img.shields.io/badge/self_hosted-475569?style=for-the-badge" alt="self hosted"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Browserbase-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browserbase"> <img src="https://img.shields.io/badge/Steel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Steel"> <img src="https://img.shields.io/badge/Browser_Use-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browser Use"> <img src="https://img.shields.io/badge/Kernel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Kernel">

## 🧩 Was ein Side Quest ist

Ein Side Quest ist ein kleiner Skill mit genau einer Aufgabe und einem Ergebnis. Jeder hat einen eigenen Ordner mit:

| Datei | Zweck |
|---|---|
| `SKILL.md` | Die Anweisungen, denen dein Agent folgt |
| `README.md` | Was du erhältst, was benötigt wird und wie du fragst |
| `.claude-plugin/plugin.json` | Macht den Skill eigenständig installierbar |

Manche Side Quests sind bewusst schlank gehalten: Sie klären das Briefing mit dir und übergeben die eigentliche Arbeit dann an eine vollständige App, die automatisch für dich installiert wird.

## ➕ Eigene Idee vorschlagen

Hast du eine Idee für einen Side Quest? Öffne ein Issue und beschreibe, was du eingeben und was du als Ergebnis erhalten möchtest. Es kann um alles gehen – nicht nur um Videos.

## 📄 Lizenz

[MIT](LICENSE). Clapper Open Source, Foresight und Polish Recording haben eigene Lizenzen in ihren jeweiligen Repositories.

<p align="right"><a href="#top">Nach oben ↑</a></p>
