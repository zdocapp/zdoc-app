#  <p align="center"> Apollo </p>

<p align="center"> Ein digitales Haustier, das du fütterst, indem du deine täglichen Rätsel oder Streaks abschließt – mit besserer Web-Verwaltung. Füge Streaks wie Wordle, Connections oder Krillion mit einem Link und einer Erscheinungszeit hinzu, markiere sie als erledigt und halte Apollo glücklich. </p>

<div align="center">
<a href="https://apollostreak.netlify.app"> 
<img src="https://img.shields.io/badge/%F0%9F%9A%80-Website-orange" alt="Webseite"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/Malaikalolz/Apollo?color=orange" alt="Letzter Commit"> 
</a> 
 <a href="https://github.com/stars/Malaikalolz/Apollo/"> 
<img src="https://img.shields.io/github/stars/Malaikalolz/Apollo?color=orange" alt="GitHub-Sterne"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/network/members"> 
<img src="https://img.shields.io/github/forks/Malaikalolz/Apollo?color=orange" alt="GitHub-Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/Malaikalolz/HISOL?color=yellow" alt="Lizenz"> 
</a>
</div>
<div align="center">
<a href="https://zdoc.app/de/Malaikalolz/Apollo">Deutsch</a> | 
  <a href="https://zdoc.app/es/Malaikalolz/Apollo">Español</a> | 
  <a href="https://zdoc.app/fr/Malaikalolz/Apollo">Français</a> | 
  <a href="https://zdoc.app/ja/Malaikalolz/Apollo">日本語</a> | 
  <a href="https://zdoc.app/ko/Malaikalolz/Apollo">한국어</a> | 
  <a href="https://zdoc.app/pt/Malaikalolz/Apollo">Português</a> | 
  <a href="https://zdoc.app/ru/Malaikalolz/Apollo">Русский</a> | 
  <a href="https://zdoc.app/zh/Malaikalolz/Apollo">中文</a>
</div>
<p align="center">
  <img src="https://github.com/user-attachments/assets/c63d6eb3-db8f-47d7-8122-483fe5992056" width="250" alt="Logo">
</p>
</div>
</div>

</div>


## 📜 Einführung

Apollo ist dein täglicher Streak-Manager, der als Web-Streak-Haustier funktioniert und jederzeit leicht zugänglich ist. Du kannst jeden beliebigen Link zu einem Streak hinzufügen, und Apollo erinnert dich täglich daran – du musst weder mehrere Browserfenster öffnen noch einen Lesezeichen-Ordner mit all deinen Streaks pflegen. Apollo verändert die Morgen von College-Studierenden und Schülerinnen und Schülern, indem sie Apollo täglich füttern. Ein eigener Aktivitätsbereich zeigt dir, wie viele Streaks du abgeschlossen hast.

1. Passt sich der Zeitzone des Nutzers und der Reset-Zeit an
2. Behält deine Streaks im Blick
3. Niedliches und freundliches Feuer-Haustier von nebenan

</div>
</div>

## 🔎 Philosophie
Wir finden, du solltest nicht jeden Tag 20 Tabs offen haben oder als Lesezeichen speichern, nur um zu wissen, wo deine Streaks sind; Apollo ist ein effizienter Aufgaben-/Streak-Manager, der deine Streaks an einem einzigen Ort bündelt – ganz ohne jene Websites, die „jedes tägliche Spiel“ sammeln, sich aber nicht an deine Bedürfnisse anpassen lassen.
</div>
</div>
</div>

## 🎚️ Funktionen
- Füge jeden Streak per Link hinzu, plus Live-Countdown bis zum nächsten Rätsel-Release
- Glücksleiste und Stimmungen: Apollo wird hungrig, traurig oder wütend, wenn Streaks unerledigt sind, und schläft oder entspannt sich, wenn alles geschafft ist
- Bewegliche SVG-Figur: blinzelt, gähnt, kratzt sich am Kopf, benutzt sein Handy, wandert über die Seite, erzählt Witze und zeigt Traumblasen
- Best-Streak-Rekorde und ein orangefarbenes Aktivitätsraster im GitHub-Stil (mit Monats- und Wochentagsbeschriftung)
- „Pick a Streak“-Button, Apollo per Drag-and-drop, Feuerregen mit Regenschirm, wenn alles erledigt ist
- Lichtschalter an der Wand für Hell-/Dunkelmodus, auf den Apollo reagiert
- Doppelte Links und Namen werden blockiert; alles wird im Browser gespeichert (localStorage)
</div>
</div>
</div>


</div>

## 🔥 Apollo aufrufen

Rufe Apollo über den folgenden Link auf 👉 <a href="https://apollostreak.netlify.app/">Hier geht es zur Live-Website</a>
</div>

## 🗺️ Roadmap
>Beachte: Das sind keine offiziellen Pläne, sondern nur mögliche Ideen
</div>

Wenn Apollo sich verbreitet, bekommt es nach und nach neue Funktionen, etwa Farbwechsel je nach Länge des Streaks. Apollo soll anpassbare Kleidung und Accessoires erhalten. Außerdem sind wetterabhängige Reaktionen und weitere Witze für die Zukunft geplant. Auch neue Logo-Varianten für Apollo sind in Überlegung.

## 🧶 Maskottchen (Apollo)
<div>
<img src="https://github.com/user-attachments/assets/b9e3b7d1-1d4c-4b0d-944a-fe6c8ba774ff" width="250">
</div>

>Wir haben Apollo gewählt, weil es einen Streak als Feuer-Haustier am besten verkörpert; Apollo hat über 400 Idle-Animationen und versteckte Animationen, wenn du lange genug bleibst.



</div>

## Dateien
| Datei | Sprache | Inhalt |
| --- | --- | --- |
| `index.html` | HTML + Inline-SVG | Seitenstruktur und Apollos Zeichnung |
| `style.css` | CSS | Layout, Dunkelmodus, Animationen |
| `app.js` | JavaScript | Streak-Logik, Stimmungen, Sprüche, Umherwandern, Speichern |
| `images/` | WebP | Logos für Hell- und Dunkelmodus |
| `tests/run.js` | Node.js | Tests im simulierten Browser (jsdom) |


</div>
</div>
</div>

## 🧪 Tests
```
npm install
npm test
```
Die Testsuite lädt die Seite in einem simulierten Browser mit gefälschter Uhr und prüft das Blockieren von Duplikaten, das Zählen von Streaks über Tage hinweg, die Stimmung je nach Tageszeit, den All-Nighter-Zustand, Feuerregen, Pick a Streak, Ziehen, das Aufwecken von Apollo, den Dunkelmodus und lange Idle-Läufe. Sie prüft die Logik, nicht das Aussehen – öffne die Seite also trotzdem in einem echten Browser.



</div>

## 📝 Lizenz 

Dieses Projekt steht unter der [MIT](https://choosealicense.com/licenses/mit/)-Lizenz.