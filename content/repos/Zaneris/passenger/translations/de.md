# Passenger

**Debugger, Profiler und Hot Reload – direkt integriert.** Die kostenlose IDE für C# und .NET: Gehe von jedem Stopp aus Schritt für Schritt zurück durch das, was dazu geführt hat, lies die Werte jeder Zeile ab, ändere den Code zur Laufzeit, sieh dir an, wo Zeit und Speicher bleiben, frage deine Datenbanken ab und bearbeite sie, verfolge beim Tippen, wie dein XAML Gestalt annimmt, und debugge jeden Dienst einer Compose-Datei oder einer Aspire-App. Dein Coding-Agent kann all das ebenfalls nutzen. Auf Basis von .NET 11 liest sie C# 15 und führt Runtime-Async-Code genau so schrittweise aus, wie er geschrieben steht ([.NET 11](#net-11-and-c-15)). Kostenlos und Open Source unter MIT, für Windows, macOS und Linux ([Installation](#installing)), auf Englisch und in zehn weiteren Sprachen ([deine Sprache](#in-your-language)).

<p align="center">
  <a href="https://passenger-ide.net">Website</a> •
  <a href="https://passenger-ide.net/#download">Download</a> •
  <a href="docs/release-notes/0.5.8.md">Neu in 0.5.8</a> •
  <a href="#what-it-does">Funktionen</a> •
  <a href="#installing">Installation</a> •
  <a href="#your-coding-agent-using-the-ide-as-you-do">Dein Coding-Agent</a> •
  <a href="#building">Erstellen</a> •
  <a href="CONTRIBUTING.md">Mitwirken</a>
</p>

<p align="center">
  <a href="https://www.star-history.com/zaneris/passenger">
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank"><img alt="Star History: GitHub Top-Repository, globales Ranking" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank&theme=dark"></picture>
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending"><img alt="Star History: GitHub Trending-Repository des Tages" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending&theme=dark"></picture>
  </a>
</p>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/step-back-light.webp">
  <img src="site/images/step-back-dark.webp" alt="Passenger bei einer unbehandelten Ausnahme in einer C#-Methode angehalten: die Ausnahmekarte unter der auslösenden Zeile mit ihrer Meldung, Zurück zum auslösenden Aufruf und ihrem Stacktrace, und darunter die Timeline des Debug-Fensters mit den drei aufgezeichneten Aufrufen der Methode samt Argumenten und Ergebnissen neben Frames und Werten">
</picture>

Werkzeuge wie diese finden sich sonst meist in kostenpflichtigen IDEs oder Add-ons. In Passenger gehören sie direkt zur IDE – kostenlos und Open Source unter MIT, gleichermaßen für berufliche wie private Projekte, ohne Konto, ohne Lizenzschlüssel und ohne Telemetrie:

- **Step-back-Debugging, ab der ersten Sitzung aktiv:** Jedes Programm, das du debuggst, zeichnet während der Ausführung auf. Von jedem Stopp aus – auch bei einer unbehandelten Ausnahme – gehst du durch die Aufrufe zurück, die dorthin geführt haben, inklusive ihrer Werte, und siehst, welcher nachfolgende Code nicht ausgeführt wird.
- **Ein Debugger mit Hot Reload:** Deine Änderungen landen direkt im laufenden Programm, dazu Methoden-Rückgabewerte, Smart Step Into, Snapshot-Points, die das Programm nicht anhalten, dekompilierte Bibliotheken und das gleichzeitige Debuggen mehrerer Programme.
- **CPU- und Speicher-Profiling:** Aufrufbäume, Flame-Graphs und verglichene Heap-Snapshots.
- **DB Deck für deine Datenbanken:** SQLite, PostgreSQL, SQL Server, MySQL, MongoDB, Redis, DynamoDB, Azure- und AWS-Datenbanken und mehr – durchsuchen, mit Autovervollständigung aus dem Live-Schema abfragen und in einer einzigen Transaktion bearbeiten.
- **Designer und Live-Trees:** Ein Windows-Forms-Designer unter Windows, gezeichnet von Windows Forms selbst, XAML-Vorschauen für Avalonia, WPF und .NET MAUI beim Tippen, der Live Visual Tree der laufenden App (auch für WinUI) sowie XAML Hot Reload.
- **Abdeckung und kontinuierliches Testen:** Die von einem Testlauf erreichten Zeilen und Zweige werden im Gutter markiert, und die Tests, die deine Änderung betrifft, laufen beim Speichern automatisch erneut.
- **Eine IDE, die dein KI-Agent steuern kann:** Claude Code, Codex, GitHub Copilot, Antigravity oder jeder andere MCP-Agent baut, testet, debuggt und profiliert über Passenger und probiert die erstellte App oder das Spiel direkt aus.
- **Live-Anfragen mit ihrem SQL,** markierte N+1-Abfragen sowie **EF Core-Migrationen**, bei denen Probleme, die `dotnet ef` stoppen würden, vorab behoben werden.
- **Debuggen in Containern und unter Aspire:** Jeder .NET-Dienst einer Compose-Datei, eines Dockerfiles oder eines AppHosts wird dort gedebuggt, neu geladen und profiliert, wo er läuft; Aspire-Metriken werden als Diagramme dargestellt.
- **Blazor WebAssembly, im Browser gedebuggt,** direkt neben dem Servercode – Hot Reload hält dabei die Seite offen.
- **Fehlgeschlagene Tests mit Bild:** Ein fehlgeschlagener Avalonia-Headless-Test (xUnit v3) enthält ein Bild jedes Fensters im damaligen Zustand – in einem Unit-Tests-Fenster, das xUnit, NUnit, MSTest und TUnit sowie Godots GdUnit4, GUT und GoDotTest ausführt.
- **Lokaler Verlauf und Drei-Wege-Merge:** Jede Version deiner Dateien, die Passenger gesehen hat, sowie das Zusammenführen von Git-Konflikten.
- **Godot-4-Spiele in C# und GDScript:** Das Spiel läuft, wird gedebuggt, profiliert und per Hot Reload aktualisiert; sein C# wird gegen die Szenen geprüft, GDScript und Shader werden so gelesen, wie Godot sie liest, und Baum sowie Werte des laufenden Spiels stehen direkt neben dem Code.

Kommst du von Visual Studio? Dessen Tastenkürzel sind Standard, und die von VS Code sowie IntelliJ IDEA sind nur eine Einstellung entfernt – jeweils entsprechend den Rider-Keymaps. Auf einem Mac, wo Visual Studio for Mac im August 2024 eingestellt wurde, ist Passenger eine vollständige .NET-IDE, die nativ auf Apple Silicon und Intel-Macs läuft.

Was als Nächstes kommt, steht in den [Milestones](https://github.com/Zaneris/passenger/milestones), einschließlich des aktuellen Releases. Die Abbildungen hier stammen aus Beispielprojekten in diesem Repository und folgen dem hellen oder dunklen Erscheinungsbild deines Systems.

## Funktionen

### .NET 11 und C# 15

Passenger basiert auf .NET 11 und bringt seine eigene Kopie davon mit; deine Projekte können .NET 8 oder neuer als Ziel verwenden. C# 15 wird als C# 15 interpretiert: Ein Union-Typ wird an seiner Deklaration eingefärbt und im Debugger als der gehaltene Wert angezeigt, `with(…)`-Argumente eines Collection-Ausdrucks werden ohne Preview-Fehler gebaut, und Projektdateien vervollständigen `net11.0` sowie `LangVersion` 15. Code, der mit dem Runtime-Async von .NET 11 kompiliert wurde, lässt sich so schrittweise durchlaufen, wie du ihn geschrieben hast: Step Over über ein `await` hält in der nächsten Zeile der Methode an, sobald es weitergeht – unabhängig vom Thread –, und Step Out hält im aufrufenden Code, der darauf gewartet hat, mit Anzeige des Rückgabewerts. Live-Metriken, das Requests-Fenster und die Telemetrie eines Agenten lesen ein .NET-11-Programm ab seinem Start (ältere Programme warten zunächst einige Sekunden), und ein Speicher-Snapshot liest seinen Heap. Unter Hot Reload folgen geöffnete Seiten einer gedebuggten Web-App deinen Änderungen über das Browser-Refresh des .NET-11-SDKs, das Migrations-Fenster führt `dotnet ef` von EF Core 11 mit den Standardwerten aus `.config/dotnet-ef.json` aus, und ein für .NET 10 und .NET 11 gebautes Projekt führt seine Tests unter beiden aus. Öffnest du ein .NET-11-Projekt ohne passendes SDK, nennt Passenger das benötigte und nutzt es sofort, sobald du es installierst.

### Debugging

Jedes Programm, das du debuggst, zeichnet automatisch auf, ohne dass du etwas aktivieren musst: An jedem Stopp – auch bei einer unbehandelten Ausnahme – navigieren Step Back und Step Forward durch die Aufrufe deines Codes samt Argumenten, Rückgabewerten und Ausnahmen; asynchrone Methoden werden über Thread-Grenzen hinweg verfolgt, und die Timeline listet jeden Aufruf der aktuellen Methode auf. Der Rekorder läuft innerhalb deines Programms und hält nichts an (rund 0,27 µs pro aufgezeichnetem Aufruf); in den Einstellungen lässt er sich deaktivieren, falls selbst das ins Gewicht fällt ([was aufgezeichnet wird und was es kostet](docs/breakpoints.md#recorded-calls)). Bei jedem Stopp graut der Editor den nachfolgenden Code aus, der laut aktuellen Werten nicht ausgeführt wird, samt den Werten der lokalen Variablen – auch in asynchronen Methoden. Ein Snapshot-Point erfasst Stack und Werte eines laufenden Programms an einer Zeile, ohne es anzuhalten.

Passengers eigener Debugger (ursprünglich aus SharpDbg und ICorDebugSharp entstanden, über ICorDebug): Breakpoints mit Bedingungen, Trefferzählern und Log-Meldungen, Ausnahme-Breakpoints, schrittweises Debuggen durch asynchronen Code (einschließlich .NET 11 Runtime-Async), Smart Step Into, Methoden-Rückgabewerte, Run to Cursor und Set Next Statement, Watches und Auswertungen sowie die jeweils verwendeten Werte direkt hinter jeder Zeile. Mehrere Programme lassen sich gleichzeitig in eigenen Tabs debuggen. Ein Frame in einer Bibliothek ohne Symbole zeigt den dekompilierten Code. Daten-Breakpoints funktionieren unter Windows x64, wo die Runtime sie unterstützt.

Bearbeite den Code während des Debuggens, und Hot Reload übernimmt ihn in das Programm – egal ob pausiert oder laufend. Eine Änderung, die nicht angewendet werden kann, erscheint mit Begründung in Problems; standardmäßig startet das Programm dann neu, um sie zu übernehmen. Ohne Debugger läuft Hot Reload über `dotnet watch`.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/debugger-light.webp">
  <img src="site/images/debugger-dark.webp" alt="An einem Breakpoint angehalten: die Werte hinter den Zeilen sowie Frames und Variablen im Debug-Fenster">
</picture>

Run | Attach to Process (Ctrl+Alt+P, ⌘⌥P auf dem Mac) listet die .NET-Programme auf deinem Rechner und in jedem laufenden Container auf und debuggt das gewählte so, als hätte Passenger es gestartet; Reattach to Process (Alt+Shift+P) verbindet sich erneut mit dem letzten. Auf dem Mac ist dafür keine Einrichtung nötig: kein Zugriff auf Entwicklertools, kein Debugger-Entitlement, kein Signing. Der Debugger erreicht die Runtime eines Programms über Pipes in deinem temporären Verzeichnis; daher muss das Programm unter deinem Benutzer, mit deinem `TMPDIR` und ohne auf 0 gesetztes `DOTNET_EnableDiagnostics` laufen. .NET Framework und Mono werden von Passenger nicht unterstützt.

Die WebAssembly-Komponenten einer Blazor-Web-App werden im Browser genauso gedebuggt wie ihr Servercode: Breakpoints, Schritte, Frames und Werte in Chrome, Edge oder einem anderen Chromium-Browser über den eigenen Browser-Debug-Proxy von .NET – auch unter Aspire und in Containern. Mit Hot Reload wird eine Änderung an einer Komponente sofort sichtbar, und ein gespeichertes Stylesheet greift ohne Neuladen.

### Profiling

Ein Sampling-Profiler über den EventPipe der Runtime, ab der ersten Anweisung eines Programms oder an ein bereits laufendes angehängt: Aufrufbaum, Hotspots, Flame-Graph, Allokationen und Garbage Collections, eingrenzbar auf jeden Abschnitt der Timeline. Ein Speicher-Snapshot zählt den Heap nach Typ, inklusive der Retained Size jedes Objekts und der kürzesten Pfade, die es am Leben halten; der Vergleich zweier Snapshots zeigt, welche Objekte neu sind, welche verworfen wurden und welche überlebt haben.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/profiler-light.webp">
  <img src="site/images/profiler-dark.webp" alt="Ein Profil eines Laufs: seine Timeline über dem Aufrufbaum">
</picture>

### Designer und XAML

`.axaml`-Dateien erhalten dieselbe Unterstützung wie C#, direkt aus den eigenen Assemblies des Projekts sowie dem Compiler und Previewer von Avalonia: Vervollständigung für Steuerelemente, Eigenschaften, Werte, Ressourcen, Selektoren und gegen `x:DataType` geprüfte Binding-Pfade, XAML-Compilerfehler an den passenden Zeilen, Go to Declaration nach C#, Umbenennen über C# und XAML in beide Richtungen, Extract Resource und Extract Style sowie das Anlegen fehlender Eigenschaften, Commands oder Converter direkt an der Verwendungsstelle. XAML Preview zeichnet die Datei beim Tippen daneben, und der XAML-Workspace legt Datei, Vorschau und den Baum der laufenden App mit gemeinsamer Auswahl nebeneinander. Eine gespeicherte XAML-Datei erreicht die laufende Avalonia- oder WPF-App per XAML Hot Reload.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/xaml-light.webp">
  <img src="site/images/xaml-dark.webp" alt="Eine Avalonia-.axaml-Datei mit geöffneter XAML-Vervollständigung und der XAML-Vorschau neben dem Editor">
</picture>

Beim Debuggen einer Avalonia-App zeigt der Live Visual Tree ihre Steuerelemente im aktuellen Zustand, und das Properties-Fenster zeigt für das ausgewählte Element, woher jeder Wert stammt und warum ein Style greift oder nicht, während im XAML hinter jeder Zeile der jeweilige Binding-Wert steht. Breakpoints lassen sich auf ein Element, ein Attribut oder die nächste Änderung einer Eigenschaft setzen; ein fehlgeschlagenes Binding erscheint als Zeile in Problems mit einem Fix, der den Debugger wie eine Ausnahme anhalten kann. Der Profiler zeichnet die Frames einer Avalonia-App auf, und ein fehlgeschlagener Avalonia.Headless-Test (xUnit v3) liefert ein Bild jedes Fensters im damaligen Zustand.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/live-tree-light.webp">
  <img src="site/images/live-tree-dark.webp" alt="Beim Debuggen einer Avalonia-App: der Live Visual Tree mit den Details eines Elements und Binding-Werten hinter den XAML-Zeilen">
</picture>

WPF-Projekte erhalten auf jedem System dieselbe XAML-Unterstützung, wobei Binding-Pfade gegen den Design-Time-DataContext geprüft werden. Unter Windows zeichnet XAML Preview WPF-Dateien, und der Live Visual Tree einer gedebuggten WPF-App zeigt die Herkunft jedes Werts sowie die aktiven Styles und Trigger, inklusive Break When Value Changes und fehlgeschlagener Bindings. Auf anderen Systemen wird ein WPF- oder Windows-Forms-Projekt für die Code-Unterstützung gebaut und weist darauf hin, dass es nur unter Windows läuft.

Unter Windows wird das Design eines Windows-Forms-Formulars direkt neben seinem Code angezeigt – gezeichnet von Windows Forms selbst, während du tippst: Ziehe Steuerelemente aus der Toolbox herein, platziere, verankere und docke sie an, bearbeite Eigenschaften und Ereignisse, und jede Änderung wird in einem Undo-Schritt so in die `.Designer.cs` geschrieben, wie der eigene Windows-Forms-Designer es tut. WinUI-XAML wird beim Tippen vervollständigt und geprüft (`{x:Bind}` gegen den Seitencode), und sowohl paketierte als auch nicht paketierte Apps laufen und werden mit Hot Reload gedebuggt. Eine .NET-MAUI-Seite lässt sich auf jedem System als Smartphone, Tablet oder Desktop in der Vorschau anzeigen und wird beim Bearbeiten einer enthaltenen View neu gezeichnet, und XAML Hot Reload erreicht sie auf einem Android-Gerät oder -Emulator, einem iOS-Simulator oder dem Mac. Weitere Details bietet die [Designer-Seite](https://passenger-ide.net/designers) der Website.

### Container und Aspire

Jede Compose-Datei (samt Override), jedes Projekt mit Dockerfile oder .NET-SDK-Image-Konfiguration, jede `.dcproj` und jeder Aspire AppHost wird beim Öffnen der Solution zur Laufkonfiguration, und jeder darin enthaltene .NET-Dienst läuft unter Debugger, Hot Reload und Profiler. Passenger nutzt deinen eigenen `docker`-Befehl und alles, was dessen Kontext erreicht: Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman oder eine Remote-Engine. Standardmäßig baut es die .NET-Dienste selbst und startet jeden direkt aus dem Build, sodass eine Codeänderung kein Neu-Build des Images erfordert und Rerun nur die geänderten Dienste neu startet. Debug hält jeden Dienst beim Start an und hängt sich im Container an; einzelne Dienste lassen sich debuggen, neu starten oder profilieren, während die übrigen weiterlaufen. New Solution und New Project erstellen Dockerfile, Compose-Datei oder AppHost für neue Dienste, direkt start- und debugbereit.

Das Containers-Fenster listet Compose-Projekte samt Diensten sowie alle übrigen Container, Images, Volumes und Netzwerke mit Logs, Statistiken, Dateien und Details auf. Dockerfiles und Compose-Dateien profitieren beim Tippen von Sprachservern, BuildKit-Prüfungen und Composes eigener Auswertung. Publish liefert das Container-Image des SDKs mit mehreren Tags und Plattformen aus, und auf Wunsch zeigt dein eigener Docker Scout bekannte Schwachstellen eines Images an.

Der Orchestrator von Aspire bittet Passenger, jede Projektressource eines AppHosts zu starten. Das Aspire-Fenster zeigt Ressourcen mit Status, Health und Adressen, Konsolen, Logs und Traces, Referenzen und Wartebeziehungen in beide Richtungen, Diagramme der Metriken jeder Ressource sowie den AppHost als Graphen; erzeugte Container werden zusammen mit dem Lauf verwaltet. Ein Dienst, der einen Connection String liest, den sein AppHost nicht bereitstellt, wird markiert – samt Fix, der das `WithReference` hinzufügt.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/aspire-light.webp">
  <img src="site/images/aspire-dark.webp" alt="Ein in Passenger gedebuggter Aspire AppHost: der API-Dienst an einem Breakpoint mit Werten hinter den Zeilen, ein Debug-Tab pro Dienst und das Aspire-Fenster mit beiden laufenden Diensten und den API-Details">
</picture>

### Web-Apps und ihre Daten

Das Requests-Fenster zeigt jede Anfrage, die eine laufende Web-App bearbeitet, samt der ausgeführten Datenbankbefehle mit Laufzeiten und Zeilenanzahlen; N+1- oder langsame Abfragen werden markiert – für Run, Debug und Profile sowie für die Dienste eines Compose-Laufs oder AppHosts. Passenger liest dafür die eigenen Events von ASP.NET Core und EF Core, jedoch nur, während du hinsiehst. Das Migrations-Fenster listet die Migrationen jedes DbContext und deren Status in der gewählten Umgebung (dem aktuellen Lauf, Staging oder einer selbst eingegebenen) und behebt vor dem Ausführen alles, was `dotnet ef` stoppen würde (das Tool, das Design-Paket, einen veralteten Provider). Das Endpoints-Fenster listet die Anfragen deiner `.http`-Dateien und die Routen jedes Webprojekts (ohne Build aus dem Code gelesen) und erstellt Anfragen aus dem OpenAPI-Dokument der App. Wenn du Collect logs and traces aktivierst, erscheinen die OpenTelemetry-Logs und -Traces eines Laufs direkt neben seiner Konsole.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/requests-light.webp">
  <img src="site/images/requests-dark.webp" alt="Passengers Requests-Fenster beim Verfolgen einer ASP.NET-Core-API einer Aspire-App unter dem minimal-API-Handler, der über die Pflanzen iteriert: jede GET-/plants/thirsty-Anfrage ist als N+1 markiert, die wiederholte SQL-Abfrage als ×6 mit Lesevorgängen und Zeiten">
</picture>

### DB Deck

DB Deck umfasst die Datenbankwerkzeuge von Passenger: SQLite, PostgreSQL, SQL Server, MySQL und MariaDB, DuckDB, ClickHouse, Snowflake, Redshift und IBM Netezza, Azures Datenbanken mit Entra ID und AWS' Datenbanken mit IAM oder Secrets Manager sowie Cosmos DB, MongoDB, Redis, DynamoDB und Cassandra – jeweils über einen Treiber, den Passenger mitbringt. Es erkennt die Verbindungen, die deine App, deren User Secrets sowie dein Compose- oder Aspire-Lauf bereits nutzen, und verbindet sich erst auf deine Aufforderung hin; SQLite und DuckDB, die innerhalb von Passenger laufen, greifen auf keine Datei außerhalb deines geöffneten Ordners zu. Durchsuche Schemata, schreibe SQL mit Autovervollständigung aus der Live-Datenbank, bearbeite Zeilen in einem Grid und übermittle sie in einer Transaktion, lies Ausführungspläne, vergleiche Schemata, zeichne Diagramme und verbinde dich über SSL oder einen SSH-Tunnel. Weitere Details bietet die [DB-Deck-Seite](https://passenger-ide.net/databases) der Website.

Für Azure SQL wählst du SQL Server und unter Cloud sign-in Microsoft Entra ID. Connect und Test Connection öffnen bei Bedarf deinen Browser für die Anmeldung im Tenant deines Servers und fahren danach automatisch fort. Deine Anmeldung wird im Anmeldeinformationsspeicher deines Systems abgelegt, niemals in einer Datei.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/db-deck-light.webp">
  <img src="site/images/db-deck-dark.webp" alt="DB Deck in Passenger: die aus dem Connection String in appsettings.json gefundene SQLite-Datenbank der API, geöffnet im Baum rechts mit den Tabellen Plants und Waterings, und die Zeilen der Tabelle Plants in einem Grid in den Editor-Tabs mit Werkzeugen zum Hinzufügen, Löschen, Filtern und Übermitteln">
</picture>

### Godot 4

Ein Godot-4-Spiel – in C# oder rein in GDScript – läuft, wird gedebuggt, profiliert und per Hot Reload aktualisiert mit dem Godot, das unter Settings | Languages and Frameworks | Godot angegeben oder automatisch gefunden wurde. Ein Breakpoint in C# oder GDScript hält das Spiel an, und ein gespeichertes Skript wird darin neu geladen; Run Current Scene startet die geöffnete Szene, Run Another Copy startet bis zu 16 Instanzen für Multiplayer, und unter Windows, macOS sowie Linux mit X11 kann das Spiel in einem Bereich neben seinem Code gerendert werden. New Project erstellt ein Spiel, Publish exportiert es über seine Presets, und `project.godot` öffnet sich als Einstellungsseite.

Das C# des Spiels wird gegen seine Szenen geprüft: `GetNode<T>`-Pfade und -Typen, `res://`- und `uid://`-Pfade, `[Export]`-Werte, Signale und deren Handler sowie jeder String, den Godot verwendet (Eingabeaktionen, Gruppen, Animationen, Autoloads, Shader-Parameter, Übersetzungen, Ebenen, Theme-Elemente), werden vervollständigt, geprüft und umbenannt; eine Szene, die Godot nicht laden würde, wird mit Fixes markiert. GDScript wird von Passengers Portierung von Godots Parser und Analyzer gelesen: Godots Warnungen und Fehler samt Fixes, Autovervollständigung, Hover, Find Usages, Refactorings bis hinein in C# und Szenen sowie Reformat Code nach dem Godot-Styleguide – meist ohne Godot überhaupt zu starten. Shader werden so geprüft, wie Godots Compiler sie prüft, mit allen Fehlern und Warnungen auf einmal.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/gdscript-light.webp">
  <img src="site/images/gdscript-dark.webp" alt="Ein GDScript in Passenger mit geöffneter Codehilfe und einer Godot-Warnung in Godots eigenem Wortlaut, ohne laufenden Godot-Editor">
</picture>

Während das Spiel läuft, zeigt der Live Visual Tree seinen Szenenbaum samt Werten – live anpassbar und in die Szene übernehmbar, mit Knotenauswahl per Klick im Spiel; die Werte der Member erscheinen hinter ihren Zeilen, und Fehler bleiben nach dem Lauf daran angeheftet. Ein Profil fasst GDScript-Funktionen und Godot-Frame-Zeiten neben C# in einem einzigen Aufrufbaum zusammen. GdUnit4-, GUT- und GoDotTest-Tests laufen und werden im Unit-Tests-Fenster gedebuggt. Passengers Addon für den Godot-Editor debuggt das von Godots eigenem Play gestartete Spiel direkt in Passenger, und Passenger wird in einem Schritt zum Skript-Editor von Godot. Weitere Details bietet die [Godot-Seite](https://passenger-ide.net/godot) der Website.

### Der Editor und C#

Ein eigenes Text-Control auf Basis einer unveränderlichen Rope-Datenstruktur: mehrere Carets, Folding, Soft Wrap, Extend Selection, Live-, Postfix- und Surround-Templates, Inlay Hints sowie Splits und Tabs in eigenen Fenstern; jeder Tastendruck kostet nur das, was sich geändert hat, nicht die Größe der Datei. C# kommt von Roslyn: Diagnosen, Vervollständigung, Quick Fixes per Glühbirne, Refactorings (Change Signature, Extract Interface, Move, Pull Members Up, Safe Delete und mehr), Go to Declaration, Implementation und Base Symbols, Find Usages, Aufruf- und Typhierarchien sowie dekompilierte Bibliotheksquellen; Problems listet alles für die gesamte Solution ohne vorherigen Build auf. Klicke auf das Farbfeld vor einer Farbe in C#, XAML oder CSS, um eine andere zu wählen. Ein dateibasiertes Programm (`dotnet run app.cs`) öffnet sich als eigenes Projekt, und ein Solution-Filter (`.slnf`) lädt nur die darin genannten Projekte. Der Vim-Modus ist nur eine Einstellung entfernt.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/editor-light.webp">
  <img src="site/images/editor-dark.webp" alt="Passengers C#-Editor: geöffnete Vervollständigung nach einem Punkt, Inlay Hints und Änderungsbalken für nicht committete Zeilen">
</picture>

Razor- und Blazor-Dateien erhalten C#- und HTML-Hilfe zusammen, und ein `class`-Attribut vervollständigt aus jedem Stylesheet der Seite. Projektdateien vervollständigen Eigenschaften, Items und Paketversionen samt ausgewertetem Wert jeder Eigenschaft, und Reformat Code formatiert sie – ebenso `NuGet.config` und jedes andere XML – nach deiner `.editorconfig`. JavaScript, TypeScript, HTML, CSS, JSON, Dockerfiles und YAML laufen über ihre Sprachserver auf Node.js oder Bun, wobei projektbezogenes ESLint, Prettier, Oxlint, Oxfmt und Biome wie gewünscht prüfen, korrigieren und formatieren. Passenger hat dreizehn eigene Themes, alle bis auf drei sowohl hell als auch dunkel, und jede Datei hat ein Icon in den Farben des jeweiligen Themes.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/themes-light.webp">
  <img src="site/images/themes-dark.webp" alt="Passengers Fenster wechselt alle zwei Sekunden das Theme, jeweils in der Titelleiste benannt: Passenger, Cubicle, Harbour, Sorbet, Nocturne, Saffron, Bonbon, Ledger, Slate, Orbit, Nightjar, Moss und Phosphor, wobei die helle Seite über Nocturne, Slate und Nightjar läuft, die nur dunkel sind">
</picture>

### In deiner Sprache

Passenger spricht Deutsch, Französisch, Spanisch, Italienisch, brasilianisches Portugiesisch, Türkisch, vereinfachtes Chinesisch, Japanisch, Hindi und Punjabi sowie Englisch und folgt dabei der Systemsprache oder der Einstellung unter Settings | General | Language – sofort umgestellt, ohne Neustart. Zahlen, Datumsangaben, Sortierung und Suche richten sich ebenfalls nach der Sprache, und häufige .NET-Fehler werden in ihr angezeigt. Die Übersetzungen wurden maschinell erstellt und bleiben entsprechend gekennzeichnet, bis jemand, der die Sprache spricht, sie liest – wie es gerade für Deutsch geschieht; [docs/translating](docs/translating/README.md) beschreibt, wie man eine Übersetzung verbessert.

### Und alles Weitere

- **Git:** Das Commit-Fenster, das Log mit Branch-Graph, Side-by-Side-Diffs mit markierten geänderten Wörtern, Blame, Änderungsbalken zum Zurücksetzen einzelner Änderungen, der Verlauf einer Datei, eines Ordners oder einer Auswahl, Stashes, Konfliktlösung per Drei-Wege-Merge sowie mit SSH, GPG oder X.509 signierte Commits mit Anzeige jeder Signatur im Log.
- **Suche:** Search Everywhere, Go to File, Go to Symbol und Find Action, Find and Replace in Files, Find Usages und Show Usages, Recent Files und Recent Locations, Lesezeichen und File Structure; ein Klick mit Modifizierer oder eine eigene Maustaste führt jede daran gebundene Aktion aus.
- **Build, Run und Publish:** Eine Solution-Ansicht so, wie MSBuild sie auswertet, Builds mit ihren Fehlern in Problems, Laufkonfigurationen aus deinen Launch-Profilen, Konsolen, deren Stack-Frames auf ihre Zeilen verlinken, sowie Publish in einen Ordner, ein Container-Image oder die eigenen Publisher und Deploy-Schritte eines Aspire AppHosts.
- **Unit-Tests:** xUnit, NUnit, MSTest und TUnit über VSTest oder Microsoft.Testing.Platform sowie GdUnit4-, GUT- und GoDotTest-Tests eines Godot-Spiels – schon vor jedem Build aus dem Code erkannt, ebenso bUnit-Tests in `.razor`-Dateien, einzeln debugbar, mit über Neustarts hinweg gespeicherten letzten Ergebnissen; Run with Coverage markiert erreichte Zeilen, und kontinuierliches Testen führt die von deiner Änderung betroffenen Tests beim Speichern erneut aus.
- **NuGet:** Die Feeds deiner `nuget.config`, Installieren, Aktualisieren und Entfernen von Paketen, Central Package Management sowie markierte verwundbare Versionen mit Angabe der niedrigsten sicheren Version.
- **Lokaler Verlauf, Terminal, Tabellen und Vorschauen:** Jede Version deiner Dateien, die Passenger gesehen hat; ein eigener Terminal-Emulator; CSV-, TSV-, Excel-, `.resx`- und XLIFF-Dateien als Tabellen sowie Vorschauen für Bilder, Schriftarten, SVG- und HTML-Dateien.
- **Updates,** die sich unter Windows, macOS und Linux selbst installieren und anschließend die Neuerungen anzeigen.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/git-light.webp">
  <img src="site/images/git-dark.webp" alt="Das Log des Git-Fensters mit seinem Branch-Graph und den Details eines Commits">
</picture>

## Installation

Auf [passenger-ide.net](https://passenger-ide.net/#download) gibt es den Download für jedes System:

- **macOS:** Ein Disk-Image für Macs mit Apple Silicon oder eines für Intel-Macs. Ziehe Passenger in den Ordner Programme. Für den Konsolenbefehl wähle Tools | Add the passenger-ide Command…: Dadurch wird `~/.local/bin/passenger-ide` ohne Administratorrechte verlinkt, und falls `~/.local/bin` in deinem `PATH` fehlt, in der Startdatei deiner Shell (`~/.zshrc` für zsh) ergänzt – vorher wird angezeigt, welche Datei geändert wird. Tools | Remove the passenger-ide Command… entfernt den Link wieder. Alternativ kannst du über Homebrew installieren (`brew install passenger-ide`), wodurch der Befehl `passenger-ide` ebenfalls im `PATH` landet.
- **Windows:** Ein Installer für x64 oder Arm64, der ohne Administratorrechte nur für dich installiert und den Befehl `passenger-ide` in deinen `Path` aufnimmt; beim Deinstallieren wird er wieder entfernt. Ein danach geöffnetes Terminal findet ihn sofort; bereits geöffnete behalten ihren bisherigen `Path`, öffne also ein neues. Alternativ über WinGet (`winget install PassengerIDE.Passenger`), was denselben Installer ausführt.
- **Linux:** Ein Archiv für x64 oder Arm64. Entpacke es und führe `install.sh` aus – nur für dich oder mit `--system` für alle –, wodurch `passenger-ide` in `~/.local/bin` (`/usr/local/bin` für alle) verlinkt wird. Die [Linux-Seite](https://passenger-ide.net/linux) nennt die benötigten Bibliotheken; `install.sh` weist auf das Schriftpaket deiner Distribution hin, falls keine Schriftart gefunden wird, und aktualisiert bei Bedarf den Fontconfig-Cache.
- **Portabel:** Ein ZIP für Windows (x64 oder Arm64) oder macOS (Apple Silicon oder Intel) oder das Linux-Archiv. Entpacke es an einem beliebigen Ort (auch auf einem USB-Stick) und lege im Passenger-Ordner einen Ordner namens `data` an: Diese Kopie speichert Einstellungen, Layout, vertrauenswürdige Ordner und Verlauf dort statt in deinen Benutzerordnern und informiert über neue Releases, ohne sich selbst zu ersetzen.

Im Terminal öffnet `passenger-ide [folder, solution or file]` den Pfad in Passenger (und übergibt ihn an eine bereits laufende Instanz), und `passenger-ide . --file Program.cs --caret 12:5` öffnet eine Datei im Ordner direkt an einer bestimmten Zeile. `passenger-ide --worktree NAME`, innerhalb eines Git-Repositorys ausgeführt, öffnet dessen Worktree auf dem Branch oder im Ordner namens NAME mit der Solution, die ein Fenster des Repositorys anzeigt – genau wie Open Worktree…. Der Befehl heißt auf jedem System gleich und niemals `passenger`, da dieser Name Phusion Passenger gehört.

Eine per Installer, Disk-Image oder `install.sh` eingerichtete Kopie aktualisiert sich selbst und zeigt danach die Neuerungen an. Passenger benötigt:

- **ein .NET SDK** für die geöffneten Projekte (.NET 8 oder neuer), um sie zu bauen und auszuführen. Fehlt eines, nennt Passenger es dir; der eigene Sprachserver, Projekthost und Debugger laufen unabhängig davon auf dem mitgebrachten .NET;
- **Git** für die Versionskontrolle;
- **Node.js** oder **Bun** (für Ordner, die es nutzen) für JavaScript, TypeScript, HTML, CSS, JSON, Dockerfiles und YAML; C#, XAML, GDScript und Shader funktionieren ohne sie;
- für Godot-Spiele **Godot 4** (die .NET-Ausgabe für C#), gefunden über `GODOT`, den `PATH`, deine Programme oder über Settings | Languages and Frameworks | Godot; getestet wird Passenger mit Godot 4.7 und 4.8;
- für Blazor-WebAssembly-Debugging **Chrome, Edge oder einen anderen Chromium-Browser**;
- für Container **eine Container-Engine mit Linux-Containern** (Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman oder eine Remote-Engine).


## Dein Coding-Agent nutzt die IDE wie du

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/agent-light.webp">
  <img src="site/images/agent-dark.webp" alt="Ein Agent in Passengers Terminal steuert die gerade entwickelte Avalonia-App über MCP: Er startet die App im Debugger, findet den Water-Button, klickt ihn und liest die Feuchtigkeit der Pflanzen aus, während der Live Visual Tree den angeklickten, nun fokussierten Button zeigt">
</picture>

Verbinde einen KI-Coding-Agenten wie Claude Code, Codex, GitHub Copilot oder Antigravity mit Passenger, und er arbeitet über die IDE statt nur über deine Dateien. Er findet Deklarationen und Verwendungen, liest Warnungen und benennt Code um, behebt Fehler und formatiert ihn wie die IDE. Er baut, startet und testet, setzt Breakpoints, geht schrittweise durch den Code, liest und ändert Variablen, wendet Hot Reload an und profiliert einen Lauf. Er startet, debuggt und stoppt Compose-Dienste oder Aspire-Ressourcen, liest deren Logs, Traces und Metriken, prüft Routen und Live-Anfragen einer Web-App, führt EF Core-Migrationen aus, committet, löst Konflikte und fügt Pakete hinzu. Bei einer Avalonia-App, einem Godot-Spiel oder einer WPF-App unter Windows sieht und bedient er sie wie ein menschlicher Tester – ohne deinen Fokus oder Mauszeiger zu übernehmen –, und über Passengers Addon ändert er Szenen in deinem Godot-Editor, wobei jede Änderung ein Undo-Schritt in Godot ist. Beim Verbinden teilt Passenger ihm mit, welches Werkzeug was tut, sodass du nichts erklären musst.

Es gibt zwei Einstiegsmöglichkeiten, jeweils als Flag an Passengers eigener ausführbarer Datei:

- **`--mcp-attach`** verbindet sich mit dem Fenster, das du für den Arbeitsordner des Agenten geöffnet hast, oder mit einem Ordner darin (`--mcp-attach PID` wählt ein bestimmtes Fenster), sodass seine Breakpoints und Stopps in deinem Editor und seine Läufe in deinem Run-Fenster erscheinen; es holt das Fenster niemals in den Vordergrund. Der erste Aufruf öffnet den Ordner in Passenger (und startet die IDE bei Bedarf), und es verbindet sich niemals mit einem Fenster eines nicht zugehörigen Ordners.

  Das Fenster fragt dich, bevor ein Agent zugelassen wird (Allow, Don't allow oder Always for this folder), sofern du Settings | Agents | Enable MCP Server nicht aktiviert hast. Es fragt vor jedem Aufruf eines ändernden Werkzeugs erneut nach, in deiner Sprache: Allow Once für diesen Aufruf, Allow until Close für dieses Werkzeug, bis du das Fenster schließt oder einen anderen Ordner darin öffnest, oder Allow Always für dieses Werkzeug in diesem Ordner, was Settings | Agents wieder zurücknimmt. Ein Agent, der mehrere Änderungen plant, kann einmal für alle Werkzeuge anfragen: Allow Once gilt dann bis zur Trennung, und Deny lässt jedes Werkzeug weiter nachfragen. Eine nach zwei Minuten unbeantwortete Frage geht als unbeantwortet an den Agenten zurück.
- **`--mcp FOLDER`** startet ein eigenes Passenger ohne Fenster für den Agenten über einem Ordner oder einer Solution – ideal für Aufgaben, die er selbstständig erledigt. Es fragt nicht nach und eignet sich daher für Agenten, die du in deiner Abwesenheit arbeiten lässt.

Helfer eines Agenten, die sich seine Verbindung teilen, können jeweils in einem eigenen Git-Worktree arbeiten: Eine Frage, die eine Datei oder einen Ordner in einem anderen Worktree des Repositorys nennt, wird über den Code dieses Worktrees beantwortet – von einem Passenger ohne Fenster, das endet, sobald eine Weile niemand danach fragt, oder von deinem eigenen Fenster, falls du dort eines hast. Neben dir liest er nur: Eine Änderung dort braucht ein Fenster von dir auf diesem Worktree, das dich fragt. Ein Build oder Testlauf betrifft immer den geöffneten Ordner und sagt das auch.

Passenger erkennt auf deinem Rechner installierte KI-Agenten und bietet einmalig an, sie mit einem Klick für dieses Projekt oder global zu verbinden; Settings | Agents listet jeden mit Connect und Disconnect auf und zeigt vorab genau, was geändert wird. Für die manuelle Einrichtung zeigt dieselbe Seite die jeweilige Konfiguration mit dem bereits eingesetzten Pfad dieser Kopie und einem Copy-Button; die [Agents-Seite](https://passenger-ide.net/agents#setup) der Website enthält dieselben Anleitungen für Claude Code, Claude Desktop, Codex, GitHub Copilot, Antigravity, Grok Build, OpenCode, Pi und T3 Code. Der Pfad zu Passenger lautet `/Applications/Passenger.app/Contents/MacOS/Passenger` auf dem Mac, `%LOCALAPPDATA%\PassengerIDE\current\Passenger.exe` unter Windows und `~/.local/bin/passenger-ide` unter Linux (`/usr/local/bin/passenger-ide` bei systemweiter Installation). Eine `.mcp.json` im Repository stellt ihn allen Mitarbeitenden mit Claude Code oder GitHub Copilot zur Verfügung:

```json
{
  "mcpServers": {
    "passenger": {
      "command": "/Applications/Passenger.app/Contents/MacOS/Passenger",
      "args": ["--mcp-attach"]
    }
  }
}
```

Oder füge ihn nur für dich selbst hinzu:

```sh
# Claude Code
claude mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
# Codex CLI
codex mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
```

Ein länger dauernder Aufruf (ein Build, ein Testlauf, eine Debug-Sitzung, die auf einen Stopp wartet) informiert den Agenten alle 10 Sekunden über den Fortschritt, sofern der Agent Fortschrittsmeldungen anfordert. Ist Settings | General | Diagnostics | Trace protocol messages aktiviert, protokolliert `mcp.log` im Logs-Ordner jeden Aufruf, worauf gewartet wurde und wie lange.

Die eigene [`.mcp.json`](.mcp.json) dieses Repositorys führt [`tools/mcp.sh`](tools/mcp.sh) aus – dasselbe Skript wie `just mcp`: den letzten Debug-Build mit `--mcp` für diesen Ordner, gestartet aus einer Kopie des Builds, sodass ein Neu-Build von Passenger niemals die Dateien unter der IDE des Agenten verändert.

## Erstellen

Zum Erstellen werden das .NET 11 SDK (11.0.101 oder ein neueres 11.0-SDK gemäß [`global.json`](global.json)) und der Befehlsrunner `just` benötigt. Für die Tests wird darüber hinaus gebraucht:

- **das .NET 10 SDK** daneben, da die vom Debugger getesteten Programme ([`tests/Debuggees`](tests/Debuggees)) und die meisten von den Tests erzeugten Projekte auf .NET 10 laufen;
- **Git**, das sowohl die IDE für ihre Git-Funktionen als auch die Tests nutzen;
- unter Linux **die X11- und Fontconfig-Bibliotheken**, die auf [Passengers Linux-Seite](https://passenger-ide.net/linux) genannt sind und mit denen auch die Headless-Tests ihren Text rendern;
- **Node.js** für die Tests der Web-Sprachen (werden ohne Node.js mit Begründung übersprungen);
- **eine Container-Engine mit Linux-Containern** (Docker Desktop, Docker Engine, Colima, OrbStack) für die Container-Tests (werden ohne Engine mit Begründung übersprungen).

**Python 3** wird für `just test` und die Rezepte genutzt, die generierte Dateien schreiben oder prüfen (`just icons`, `just file-icons`, `just themes`, `just unicode-widths`, `just notices`, `just test-times`), sowie für einige macOS-Rezepte (`just app-icon`, `just package-mac`, `just site-shots`). Um das Gebaute zu nutzen, benötigt Passenger dieselben Voraussetzungen wie ein Release ([Installation](#installing)).

```sh
just build                 # Debug build; warnings are errors
just run [PATH]            # run it on a folder or solution (--theme dark|light, --look passenger, cubicle, harbour… or SOURCE::NAME)
just test [FILTER]         # every test, the IDE driven whole on Avalonia's headless platform, or those matching;
                           # the results in artifacts/test-results
just screenshot shell.png  # draw the main window to a PNG off-screen (--size 1600x1000 --scale 2)
just mcp [FOLDER]          # Passenger as an MCP server over a folder, from a clone of the last build
just publish osx-arm64     # a self-contained Release build (osx-x64, win-x64, win-arm64, linux-x64, linux-arm64 too)
just package-mac           # the macOS disk image, Apple Silicon (or osx-x64, Intel); signed with
                           # PASSENGER_SIGN_IDENTITY, else ad hoc
just package-win win-x64   # the Windows installer (or win-arm64), unsigned unless tools/package-win.sh's variables sign it
just package-linux         # the Linux archive with its install.sh (linux-x64, or linux-arm64), as site/linux.html uses it
just container-tools       # the tools Passenger debugs and profiles with inside a Linux container, where a build finds them
just notices               # fail naming any package THIRD_PARTY_NOTICES.md does not name
```

Jedes Rezept setzt `AVALONIA_TELEMETRY_OPTOUT=1`. Der Build-Task von Avalonia (Avalonia.BuildServices, den jedes Avalonia-Paket mitbringt) sendet andernfalls bei jedem Build einen Eintrag an AvaloniaUI: eine gespeicherte Maschinen-ID, Hashes von Maschinen- und Benutzernamen sowie vom Projektnamen, System, IDE und CI. Dieser Opt-out wird ausschließlich aus der Umgebung gelesen; setze die Variable also selbst für Builds außerhalb von `just` (`dotnet build`, über eine IDE usw.).

Pakete stammen ausschließlich von nuget.org (`nuget.config`) in den Versionen und Inhalten, die die jeweilige `packages.lock.json` des Projekts festschreibt – und unter Windows sowie Linux nur mit gültiger nuget.org-Signatur (NuGet prüft unter macOS keine Signaturen). Ein Restore auf deinem Rechner aktualisiert eine Lock-Datei, wenn du ein Paket hinzufügst oder änderst; committe sie mit der Änderung, da die CI ausschließlich das wiederherstellt, was die Lock-Dateien nennen.

Die Website liegt in [`site/`](site) – reines HTML und CSS, das `just site` aus [`site-src/`](site-src) (einmal als Svelte-Komponenten geschriebene Astro-Seiten, Texte je Sprache aus `tools/site-words`) generiert und das nach [passenger-ide.net](https://passenger-ide.net) ausgeliefert wird, wenn der Site-Workflow manuell gestartet wird.

## Mitwirken

Ein Problem zu melden hilft am meisten. [`CONTRIBUTING.md`](CONTRIBUTING.md) erklärt, wie das geht, bei welchen Issues ein Pull Request willkommen ist (`help wanted`) und was für die Arbeit an Passenger benötigt wird.

## Lizenz

MIT (`LICENSE`). Code und Assets von Drittanbietern behalten ihre eigenen Lizenzen, aufgelistet in `THIRD_PARTY_NOTICES.md`.
