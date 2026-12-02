[Deutsch](https://zdoc.app/de/CingZeoi/AudioLoopbackRecorder) | 
[English](https://zdoc.app/en/CingZeoi/AudioLoopbackRecorder) | 
[Español](https://zdoc.app/es/CingZeoi/AudioLoopbackRecorder) | 
[français](https://zdoc.app/fr/CingZeoi/AudioLoopbackRecorder) | 
[日本語](https://zdoc.app/ja/CingZeoi/AudioLoopbackRecorder) | 
[한국어](https://zdoc.app/ko/CingZeoi/AudioLoopbackRecorder) | 
[Português](https://zdoc.app/pt/CingZeoi/AudioLoopbackRecorder) | 
[Русский](https://zdoc.app/ru/CingZeoi/AudioLoopbackRecorder) | 
[中文](https://zdoc.app/zh/CingZeoi/AudioLoopbackRecorder)

---

## Prozessisolierter Audio-Loopback-Recorder
Ein einfaches, in C++ geschriebenes Konsolenprogramm, das den Ton bestimmter Prozesse (oder unter Ausschluss bestimmter Prozesse) intern aufnehmen kann und auch die klassische globale Mix-Aufnahme unterstützt – vollständig mithilfe nativer Windows-APIs und ohne Installation einer virtuellen Soundkarte.

---

### **1. Über dieses Programm (Hintergrund)**

Bei der täglichen Computernutzung ist die Aufnahme interner Systemtöne ein äußerst häufiger Wunsch, doch in der Praxis ist das Ergebnis oft enttäuschend. Oft möchte man eine bestimmte Audiospur speichern, wird aber immer wieder von plötzlichen Benachrichtigungstönen, irrelevanten Sprachnachrichten oder Hintergrundmusik gestört, sodass man kaum eine saubere Aufnahme erhält.

Nehmen wir an, Sie nehmen an einem wichtigen Online-Kurs teil und möchten ihn vollständig aufzeichnen, um ihn später in Ruhe zu wiederholen. Die Inhalte sind ausführlich und die Stimme des Dozenten ist klar. Gleichzeitig werden Sie jedoch in eine dringende Team-Sprachkonferenz gezogen, in der lebhaft diskutiert wird. Wenn Sie in diesem Moment die integrierte oder herkömmliche Aufnahmesoftware des Systems verwenden, werden die Stimme des Dozenten, die Diskussion der Teammitglieder sowie die gelegentlich ertönenden Benachrichtigungstöne verschiedener Programme wahllos zusammengemischt. Am Ende erhalten Sie eine kaum brauchbare, chaotische Aufnahme. Lässt sich also – ähnlich wie beim Auswählen eines bestimmten Fensters für einen Screenshot – nur der Ton einer bestimmten Software „aufnehmen“?

Ein weiteres Beispiel sind Nutzer von Screenreadern, die einen Podcast aufnehmen möchten. Dabei sind sie auf die Sprachausgabe des Screenreaders angewiesen, um Dokumente zu durchsuchen und Aktionen auszuführen, doch diese Hinweistöne dürfen auf keinen Fall im fertigen Werk zu hören sein. Oder man möchte gezielt den Ton eines bestimmten Programms aufnehmen und alles andere ausblenden – etwa wenn bei einem Tutorial auch die Sprachausgabe des Screenreaders mit aufgenommen werden soll. Noch schwieriger wird es dadurch, dass viele moderne Notebooks zur Vereinfachung der Audiotreiber die Funktion „Stereomix“ (Stereo Mix) direkt entfernt haben, sodass selbst die einfachste System-Innenaufnahme kaum noch möglich ist und kreative Prozesse erheblich erschwert.

Auch für Entwickler gibt es ähnliche Schmerzpunkte. Angenommen, Sie möchten eine PC-Karaoke-Anwendung entwickeln, die gleichzeitig die trockene Gesangsstimme des Nutzers (über das Mikrofon) und die Begleitmusik eines Audioplayers aufnimmt. Mit herkömmlichen Audio-Kernfunktionen ist das kaum umsetzbar: Standardmethoden zeichnen nur den System-Mix auf – also die Summe aller Töne – und können den reinen Audiostream des Begleitplayers (z. B. QQ Music oder NetEase Cloud Music) nicht isoliert abtrennen. Entwickler mussten daher oft auf komplexe Lösungen wie virtuelles Audio-Routing oder Process-Injection-Hooking zurückgreifen, was sowohl die Einstiegshürde für Nutzer erhöht als auch Stabilitätsprobleme mit sich bringt.

Das lässt sich gut mit einer Screenshot-Software vergleichen, die nur den gesamten Bildschirm aufnehmen kann, aber kein einzelnes Fenster. Die herkömmliche Systemaufnahme entspricht einem „Vollbild-Screenshot“: Alle aktuell abgespielten Töne werden zu einem einzigen Brei zusammengemischt, aus dem sich der Ton eines bestimmten Prozesses nicht mehr herauslösen lässt. Die von uns umgesetzte Audioaufnahme auf Prozessebene entspricht hingegen einem präzisen „Fenster-Screenshot“, bei dem eine bestimmte Anwendung gezielt ausgewählt und ausschließlich deren Audiostream erfasst wird – eine echte Isolation auf Audioebene.

All diese Szenarien führen auf ein zentrales Problem zurück: **die präzise isolierte Erfassung von Audiostreams auf Prozessebene**.

In der Vergangenheit war der gängigste Ausweg der Einsatz virtueller Audiogeräte (wie VB-CABLE, Voicemeeter usw.). Virtuelle Audiotreiber erstellen auf dem Computer virtuelle Ein- und Ausgangskanäle, über die Nutzer die Audiostreams verschiedener Anwendungen manuell „verbinden“ können, was eine gewisse Trennung ermöglicht. Allerdings setzt dies meist voraus, dass der Nutzer recht komplexe Audio-Routing-Konzepte versteht und manuell einrichtet; zudem kann die zusätzliche Softwareschicht schwer diagnostizierbare Latenzen oder Stabilitätsprobleme verursachen.

Der Wendepunkt kam etwa ab Windows 10 2004 (Build 19041). Microsoft stellte erstmals in der zugrunde liegenden Audioarchitektur WASAPI native Unterstützung für **Process Loopback Audio Capture** bereit. Das bedeutet, dass Entwickler das Betriebssystem endlich direkt anweisen können, den Audiostream eines bestimmten Prozesses abzugreifen, ohne auf Drittanbieter-Umwege zurückgreifen zu müssen.

Genau auf dieser Systemfunktion baut dieses Projekt als leichtgewichtiges Kommandozeilenprogramm auf. Es soll einen neuen Ansatz aufzeigen, um mithilfe der nativen Windows-Audio-Session-Schnittstellen schnell und präzise die Audioausgabe bestimmter Anwendungen aufzuzeichnen.

Noch wichtiger ist ein äußerst wertvolles Anwendungsfeld dieser Funktion: die Bereitstellung hochwertiger Eingabedaten für KI-Spracherkennung. Speech-to-Text-Modelle wie OpenAI Whisper reagieren sehr empfindlich auf das Signal-Rausch-Verhältnis des Eingabeaudios. Mit dem hier gezeigten Ansatz lassen sich über den Prozess-Ausschluss- oder Prozess-Einschlussmodus Hintergrundmusik, fremde Stimmen und Systembenachrichtigungen anderer Anwendungen mühelos herausfiltern, sodass die Erkennungs-Engine einen deutlich saubereren Audiostream erhält – was die Genauigkeit und Zuverlässigkeit von Live-Untertiteln, Besprechungsprotokollen und ähnlichen Anwendungen erheblich steigert. All dies geschieht ohne zusätzliche Hardware oder komplizierte Softwarekonfiguration vollständig nativ auf Systemebene mit hervorragender Leistung.

---

### **2. Funktionen und Bedienung**

#### **2.1 Funktionsübersicht**

Dieses Programm ist ein einfaches Kommandozeilen-Tool für interne Audioaufnahmen rund um verschiedene Ebenen der Audio-Loopback-Erfassung:

*   **Globale Loopback-Aufnahme**: Erfasst sämtliche Töne des aktuellen Standard-Audioausgabegeräts des Systems – funktional gleichwertig zum klassischen „Stereomix“, jedoch ohne Abhängigkeit von spezieller Hardware-Unterstützung.
*   **Prozess-Einschluss-Aufnahme**: Zielt auf eine Prozess-ID (PID) und zeichnet ausschließlich die Töne dieses Prozesses sowie aller seiner Kindprozesse auf.
*   **Prozess-Ausschluss-Aufnahme**: Zielt ebenfalls auf eine Prozess-ID (PID) und zeichnet alle Systemtöne mit Ausnahme dieses Prozesses und seiner Kindprozesse auf.
*   **Standardformat-Ausgabe**: Alle aufgezeichneten Audiodaten werden als unkomprimierte PCM-`.wav`-Datei gespeichert (Format: 44,1 kHz Abtastrate, 16 Bit Tiefe, Stereo-Zweikanal).
*   **Nativ und leichtgewichtig**: Das Programm ruft direkt native Windows-System-APIs auf, benötigt keine Drittanbieter-Treiber oder Zusatzbibliotheken und ist als einzelne ausführbare Datei sehr ressourcenschonend.
*   **Asynchron und CPU-schonend**: Basiert auf einem asynchronen Ereignismodell, verursacht während der Aufnahme eine sehr geringe CPU-Last und beeinträchtigt die Systemleistung nicht.

#### **2.2 Verwendung**

##### **2.2.1 Vorbereitung: Prozess-ID (PID) ermitteln**

Bevor Sie den Modus „Prozess-Einschluss“ (mode 1) oder „Prozess-Ausschluss“ (mode 2) verwenden, müssen Sie die Prozess-ID (PID) des Zielprogramms kennen. Dies ist eine dynamische Zahl, die sich bei jedem Programmstart ändern kann. Sie finden sie im Windows Task-Manager wie folgt:

1.  Drücken Sie die Tastenkombination `Ctrl + Shift + Esc`, um den Task-Manager zu öffnen.
2.  Falls der Task-Manager in der kompakten Ansicht angezeigt wird, klicken Sie unten links auf „Mehr Details“.
3.  Wechseln Sie auf die Registerkarte „Details“.
4.  Suchen Sie in der Spalte „Name“ den Prozessnamen der Anwendung, die Sie aufnehmen oder ausschließen möchten, z. B. `chrome.exe` (Google Chrome), `msedge.exe` (Edge), `wmplayer.exe` (Windows Media Player) usw.
5.  Die Zahl direkt daneben in der Spalte „PID“ ist die gesuchte Prozess-ID.

##### **2.2.2 Beschreibung der Kommandozeilenparameter**

Das Programm wird über die folgenden drei Kommandozeilenparameter gesteuert:

*   `--pid <PID>`: Gibt die ID des Zielprozesses an. Dieser Parameter ist in den Modi `1` und `2` erforderlich.
*   `--mode <MODE>`: Legt den Aufnahmemodus fest. Dieser Parameter ist erforderlich.
    *   `0`: Globaler Loopback-Modus
    *   `1`: Prozess-Einschluss-Modus
    *   `2`: Prozess-Ausschluss-Modus
*   `--path <FILEPATH>`: Gibt den vollständigen Pfad und Dateinamen der auszugebenden `.wav`-Datei an. Dieser Parameter ist erforderlich.

##### **2.2.3 Anwendungsbeispiele**

**Modus 1: Globale Aufnahme (alle Systemtöne aufnehmen)**

*   **Szenario**: Sie möchten alle aktuell auf dem Computer abgespielten Töne aufnehmen und auf Laufwerk `D:\` als `system_audio.wav` speichern.
*   **Befehl**:
    ```shell
    ProcessAudioRecorder.exe --mode 0 --path D:\system_audio.wav
    ```

**Modus 2: Prozess-Einschluss-Modus (nur den Ton eines bestimmten Programms aufnehmen)**

*   **Szenario**: Sie schauen im Chrome-Browser ein Online-Video und möchten ausschließlich den Ton des Browsers aufnehmen. Im Task-Manager haben Sie ermittelt, dass die PID von `chrome.exe` `8888` lautet. Die Aufnahme soll auf Laufwerk `D:\` unter dem Namen `chrome_audio.wav` gespeichert werden.
*   **Befehl**:
    ```shell
    ProcessAudioRecorder.exe --pid 8888 --mode 1 --path D:\chrome_audio.wav
    ```

**Modus 3: Prozess-Ausschluss-Modus (alle Töne außer denen eines bestimmten Programms aufnehmen)**

*   **Szenario**: Sie nehmen an einer wichtigen Online-Besprechung teil, während im Hintergrund eine Musiksoftware (angenommene PID: `9999`) Musik abspielt. Sie möchten nur die Besprechung und alle anderen Prozesse aufnehmen, die Musik jedoch vollständig ausschließen.
*   **Befehl**:
    ```shell
    ProcessAudioRecorder.exe --pid 9999 --mode 2 --path D:\meeting_audio.wav
    ```

##### **2.2.4 Aufnahme beenden**

Nach erfolgreichem Start des Befehls beginnt die Aufnahme, und im Konsolenfenster erscheint eine Echtzeit-Statusanzeige wie die folgende:

```
● Recording [00:00:15] - Press Ctrl+C to stop
```

Diese zeigt dynamisch die bisherige Aufnahmedauer an.

Wenn Sie die Aufnahme beenden möchten, achten Sie darauf, dass das Konsolenfenster den Eingabefokus besitzt, und drücken Sie `Ctrl + C`. Das Programm reagiert sofort, beendet die Audioerfassung sauber, schreibt alle gepufferten Daten in die Datei, korrigiert die WAV-Header-Informationen und beendet sich automatisch. Die Datei liegt vollständig am angegebenen Pfad vor.

---

### **3. Implementierungskonzept**

Der Kern des Programms befindet sich in der Klasse `CLoopbackCapture`. Bei der Entwicklung standen mehrere zentrale Architekturfragen im Mittelpunkt. Im Folgenden teilen wir diese Überlegungen und die konkreten technischen Details.

#### **3.1 Gesamtarchitektur: Warum Erfassung und Schreiben entkoppelt sein müssen**

Ein erster Gedanke war, alles in einer einzigen einfachen Schleife abzuwickeln: prüfen, ob Audiodaten vorliegen, abgreifen und direkt in die Datei schreiben. Es zeigte sich jedoch sofort, dass dies nicht funktioniert.

Das Problem besteht darin, dass die Audioerfassung extrem zeitkritisch ist. Die Windows-Audio-Engine stellt in festen Zeitabständen (z. B. alle 10 Millisekunden) einen neuen Satz Audiodaten bereit. Das Programm muss innerhalb dieses winzigen Zeitfensters reagieren und die Daten aus dem Puffer abholen. Schon eine geringe Verzögerung – etwa einige Dutzend Millisekunden – kann dazu führen, dass beim Eintreffen des nächsten Pakets der Puffer noch nicht geleert wurde und Daten überschrieben werden, was sich als Knacken oder Frame-Verlust bemerkbar macht.

Der Dateischreibvorgang ist dagegen im Kern eine I/O-Operation. Seine Dauer hängt von vielen unvorhersehbaren Faktoren ab: ob eine HDD oder SSD verwendet wird, wie stark die System-I/O gerade ausgelastet ist, ob ein Virenscanner aktiv ist usw. Ein Schreibvorgang kann wenige Millisekunden oder mehrere Hundert Millisekunden dauern und ist sehr ungleichmäßig.

Würde man beide Aufgaben in demselben Thread ausführen, wäre das so, als ließe man einen 100-Meter-Sprinter mit einem Sandsack wechselnden Gewichts laufen. Das Ergebnis liegt auf der Hand.

Daher war die erste zentrale Architekturentscheidung, **beide Aufgaben vollständig voneinander zu trennen**. Das Programm nutzt ein klassisches Producer-Consumer-Warteschlangenmodell:

1.  **Ein „Producer“-Thread**: Diese Rolle übernimmt der Callback-Thread von Windows Media Foundation (WMF). Seine Aufgabe ist bewusst minimal und rein gehalten: Sobald er vom System geweckt wird, holt er über `m_AudioCaptureClient->GetBuffer()` schnellstmöglich die Daten aus dem Shared Memory der Audio-Engine und **verschiebt** den Datenblock (einen `std::vector<BYTE>`) sofort in eine gemeinsame In-Memory-Warteschlange `m_AudioQueue`. Danach ist seine Arbeit erledigt und er gibt sofort wieder frei, um auf das nächste Ereignis zu warten. Alles geschieht blitzschnell im Arbeitsspeicher.

2.  **Ein „Consumer“-Thread**: Hierbei handelt es sich um einen in der Funktion `OnStartCapture` manuell gestarteten Standard-C++-Thread (`std::thread`), der die Funktion `WriterThreadProc` ausführt. Dieser Thread kann in einem ruhigen Takt arbeiten. Seine einzige Aufgabe besteht darin zu prüfen, ob sich in `m_AudioQueue` noch zu verarbeitende Daten befinden. Falls ja, entnimmt er sie und schreibt sie mit `WriteFile` auf die Festplatte. Selbst wenn ein Schreibvorgang einmal länger dauert, blockiert dies den schnell laufenden Producer in keiner Weise.

Beide Threads tauschen Daten über `m_AudioQueue` aus und synchronisieren sich über den Mutex `m_QueueMutex`. Dadurch entsteht eine saubere zeitliche und räumliche Entkopplung, die eine flüssige Audioerfassung und vollständige Datenintegrität sicherstellt.

#### **3.2 Kern-API: Der „Geheimkanal“ für Prozess-Audiostreams**

Die Magie der Prozessisolation beruht nicht auf komplexer Echtzeit-Analyse von Audiopaketen, sondern auf der Nutzung der passenden System-API. Für die globale Aufnahme verwenden wir das klassische `IMMDevice::Activate` von `WASAPI`, um die Schnittstelle `IAudioClient` des Standard-Audiogeräts zu erhalten. Für die Prozessisolation hingegen ist die Funktion `ActivateAudioInterfaceAsync` erforderlich.

Der Schlüssel dieser Funktion liegt in ihrem dritten Parameter, einer `PROPVARIANT`-Struktur. Hier übergibt der Aufrufer eine `AUDIOCLIENT_ACTIVATION_PARAMS`-Struktur. Zwei Felder sind dabei entscheidend:
*   `ActivationType` muss auf `AUDIOCLIENT_ACTIVATION_TYPE_PROCESS_LOOPBACK` gesetzt werden.
*   `ProcessLoopbackParams.TargetProcessId` erhält die PID des Zielprozesses, den wir aufnehmen möchten.

Wenn wir `ActivateAudioInterfaceAsync` mit diesen Parametern aufrufen, senden wir faktisch eine spezielle Anfrage an das Windows-Audio-Subsystem (`AudioSrv.dll`). Daraufhin liefert uns das System keinen Audioendpunkt für ein physisches Gerät (wie einen Lautsprecher), sondern **erzeugt auf Kernel-Ebene dynamisch einen virtuellen Aufnahme-Endpunkt, der ausschließlich an den Audiostream des Zielprozesses gebunden ist**.

Alle Daten, die wir anschließend über `IAudioCaptureClient` von diesem Endpunkt abrufen, sind bereits vom Betriebssystem gefilterte, reine Audiostreams. Effizienz und Stabilität dieser nativen Betriebssystemunterstützung sind jeder Lösung auf Anwendungsebene weit überlegen. Als es mir zum ersten Mal gelang, diese Funktion aufzurufen und reines Prozess-Audio aufzunehmen, fühlte es sich tatsächlich so an, als hätte ich einen „Geheimkanal“ entdeckt.

#### **3.3 Asynchrones Modell: Vom „Busy Waiting“ zur Ereignissteuerung**

Nachdem der Weg zur Datenbeschaffung feststand, lautete die nächste Frage: Woher wissen wir, „wann“ neue Daten abzuholen sind?

Der naheliegendste Ansatz wäre eine Schleife, die fortlaufend `IAudioCaptureClient::GetNextPacketSize()` aufruft, um nach neuen Daten zu sehen, unterbrochen von einem kurzen `Sleep` zur Begrenzung der CPU-Last. Dieses „Busy Waiting“ bzw. Polling ist zwar einfach, hat aber klare Nachteile: Die Dauer von `Sleep` ist schwer zu treffen – zu lang erhöht die Latenz, zu kurz verschwendet CPU-Zeit.

Glücklicherweise bietet WASAPI ein wesentlich eleganteres ereignisgesteuertes Modell. In `ActivateCompleted` und `ActivateAudioInterfaceGlobal` haben wir Folgendes eingerichtet:
1.  Zunächst teilen wir dem Audio-Client über `m_AudioClient->SetEventHandle(m_SampleReadyEvent.get())` ein selbst erstelltes Kernel-Event-Handle (`m_SampleReadyEvent`) mit. Immer wenn die Audio-Engine einen neuen Datenblock bereitgestellt hat, setzt sie automatisch dieses Event.
2.  Anschließend nutzen wir die Media-Foundation-Funktion `MFPutWaitingWorkItem`. Diese arbeitet wie ein intelligenter Scheduler, dem wir mitteilen: „Bitte überwache das Ereignis `m_SampleReadyEvent`. Sobald es ausgelöst wird, weise einen Thread aus deinem Threadpool an, meine Callback-Funktion `OnSampleReady` auszuführen.“
3.  Der wichtigste Schritt folgt am Ende von `OnSampleReady`: Nachdem die Daten verarbeitet wurden, rufen wir – solange sich das Programm noch im Aufnahmezustand befindet – **erneut `MFPutWaitingWorkItem`** auf und registrieren damit gleich das Warten auf das nächste Ereignis.

So entsteht ein geschlossener Kreislauf. In Zeiten ohne Audiodaten läuft kein aktiver Erfassungsthread und die zugehörige CPU-Last liegt nahezu bei null. Erst wenn ein Hardware-Interrupt der CPU neue Daten meldet und die Audio-Engine das Event auslöst, wird unser Code geweckt und ausgeführt. Das ist ein äußerst effizientes asynchrones Muster.

#### **3.4 Ingenieurpraxis: Ein C++-Makro zur Vereinfachung von COM-Callbacks**

Wer mit Windows-Low-Level-APIs – insbesondere Kern-APIs wie Media Foundation – arbeitet, kommt um COM nicht herum. Das bedeutet die Implementierung zahlreicher Callback-Schnittstellen wie `IActivateAudioInterfaceCompletionHandler` und `IMFAsyncCallback`. Lehrbuchcode verlangt für jede Schnittstelle eine eigene `class` samt vollständiger Implementierung der drei `IUnknown`-Methoden `QueryInterface`, `AddRef` und `Release`. Im Projekt werden mindestens drei solcher Callback-Objekte benötigt; schreibt man sie alle aus, entsteht viel gleichförmiger Boilerplate-Code, der sich nur im Namen unterscheidet.

Ich persönlich schreibe solche Wiederholungen äußerst ungern, und Ihnen geht es vermutlich ähnlich. Um die Hauptklasse `CLoopbackCapture` schlank zu halten, habe ich eine bewährte C++-Technik genutzt und in `common.h` das Makro `METHODASYNCCALLBACK` definiert.

Dabei handelt es sich nicht um eine triviale Textersetzung. Wenn wir in `CLoopbackCapture` `METHODASYNCCALLBACK(CLoopbackCapture, SampleReady, OnSampleReady)` verwenden, expandiert der Präprozessor dies und **definiert innerhalb von `CLoopbackCapture` eine geschachtelte Klasse namens `CallbackSampleReady`**. Diese geschachtelte Klasse erbt von `IMFAsyncCallback` und implementiert alle zugehörigen Methoden.

Der entscheidende Trick ist das Makro `offsetof`. In den Methoden der geschachtelten Klasse erhalten wir über den `this`-Zeiger die Adresse des aktuellen geschachtelten Objekts. Da es als Membervariable innerhalb von `CLoopbackCapture` deklariert ist, besteht zwischen seiner Adresse und der Adresse des umgebenden `CLoopbackCapture`-Objekts ein fester, zur Compilezeit bekannter Offset. Über `(Parent*)((BYTE*)this - offsetof(Parent, m_x##AsyncCallback))` können wir sicher den Zeiger auf das Elternobjekt zurückrechnen und den `Invoke`-Aufruf sauber an die Memberfunktion `OnSampleReady` der Elternklasse delegieren.

Mit diesem Kunstgriff ersetzt eine einzige Makrozeile in der Hauptklasse Dutzende Zeilen wiederholten COM-Codes – bei voller Typsicherheit und hoher Performance.

#### **3.5 Nebenläufigkeitsdetails: Richtiger Einsatz von `std::condition_variable`**

Wenn der Consumer-Thread `WriterThreadProc` feststellt, dass die Audio-Warteschlange `m_AudioQueue` leer ist, muss er warten. Eine Schleife wie `while(m_AudioQueue.empty()) {}` würde dabei jedoch einen CPU-Kern zu 100 % auslasten.

Deshalb verwenden wir das mit C++11 eingeführte `std::condition_variable` für effizientes Warten. Der Aufruf `m_QueueCV.wait(lock, ...)` versetzt den Consumer-Thread in den Schlafzustand und gibt atomar den gehaltenen Mutex `lock` frei, sodass der Producer-Thread in den kritischen Abschnitt eintreten kann.

Besonders erwähnenswert ist der zweite Parameter von `wait`, der Lambda-Ausdruck `[this] { return !m_AudioQueue.empty() || !m_bIsCapturing; }`. Dies ist nicht nur eine Aufwachbedingung. Wer mit Multithreading vertraut ist, kennt das Phänomen der „Spurious Wakeups“ (unechtes Aufwachen), bei dem ein Thread ohne `notify` unerwartet geweckt wird. Ohne dieses Prädikat würde der Thread nach einem unechten Aufwachen weiterlaufen, obwohl die Warteschlange noch leer ist, und Fehler verursachen. Dank des Lambdas wird die Bedingung bei jedem Aufwachen erneut geprüft, und `wait` kehrt erst zurück, wenn die Bedingung tatsächlich erfüllt ist (Warteschlange nicht leer oder Aufnahme beendet). Das ist ein entscheidendes Detail für korrekten nebenläufigen Code.

#### **3.6 Robustheit: Ressourcenverwaltung mit WIL**

Zum Schluss noch ein Wort zur Robustheit des Codes. Bei der Entwicklung von Windows-Programmen in C++ gehört die Ressourcenverwaltung zu den größten Fehlerquellen. COM-Schnittstellenzeiger müssen über `Release` freigegeben, Kernel-Handles (`HANDLE`) über `CloseHandle` geschlossen werden. In komplexen Funktionen mit mehreren `return`-Pfaden oder möglichen Ausnahmen wird die Freigabe in einem Zweig leicht vergessen – die Ursache vieler Stabilitätsprobleme bei lang laufenden Programmen.

Um dieses Problem grundlegend zu lösen, setzt das Projekt durchgängig auf die offizielle Microsoft Windows Implementation Library (WIL). Diese Header-only-Bibliothek bietet eine Reihe von Smart-Wrapper-Klassen nach dem RAII-Prinzip (Resource Acquisition Is Initialization).

Im Code finden sich daher Deklarationen wie:
*   `wil::com_ptr_nothrow<IAudioClient> m_AudioClient;` statt eines rohen `IAudioClient*`-Zeigers. Bei Zerstörung von `m_AudioClient` ruft der Destruktor automatisch `Release()` auf.
*   `wil::unique_hfile m_hFile;` statt eines rohen `HANDLE`. Verlässt `m_hFile` den Gültigkeitsbereich, ruft der Destruktor automatisch `CloseHandle()` auf.
*   `wil::unique_event_nothrow m_SampleReadyEvent;` entsprechend für Event-Handles.

Durch den konsequenten Einsatz von WIL müssen wir im Code keinerlei manuelle Freigabeanweisungen mehr schreiben. Die Scope- und Destruktor-Mechanismen von C++ garantieren, dass unabhängig davon, wie eine Funktion verlassen wird, alle verwalteten Ressourcen korrekt und rechtzeitig freigegeben werden. Das macht die Programmlogik deutlich übersichtlicher, schließt Ressourcenlecks zuverlässig aus und erhöht die Freude an systemnaher C++-Entwicklung spürbar.

---

### **4. Kompilierung und Build**

Dieses Projekt wird mit Visual Studio 2022 erstellt und benötigt die Standard-C++-Toolchain sowie das Windows SDK.

#### **4.1 Systemanforderungen**

*   **IDE**: Visual Studio 2022
*   **Workload**: Die Workload „Desktopentwicklung mit C++“ (Desktop development with C++) muss installiert sein.
*   **Windows SDK**: Version 10.0.19041.0 oder neuer.

#### **4.2 Build-Schritte**

1.  **Repository klonen**
    ```bash
    git clone https://github.com/CingZeoi/AudioLoopbackRecorder.git
    ```

2.  **Projektmappe öffnen**
    Öffnen Sie `ProcessAudioRecorder.sln` im Stammverzeichnis des Repositories mit Visual Studio 2022.

3.  **NuGet-Pakete wiederherstellen**
    Das Projekt hängt von `Microsoft.Windows.ImplementationLibrary` (WIL) ab, das über NuGet verwaltet wird. Klicken Sie im Projektmappen-Explorer mit der rechten Maustaste auf die Projektmappe `ProcessAudioRecorder` und wählen Sie „NuGet-Pakete wiederherstellen“ (Restore NuGet Packages). Visual Studio lädt die Abhängigkeiten automatisch herunter und richtet sie ein.

4.  **Projekt erstellen**
    *   Wählen Sie in der oberen Symbolleiste von Visual Studio als Projektmappenkonfiguration „Release“.
    *   Wählen Sie als Projektmappenplattform „x64“.
    *   Wählen Sie im Hauptmenü „Erstellen“ (Build) -> „Projektmappe erstellen“ (Build Solution) oder drücken Sie einfach `F7`.

---

### **5. Aktuelle Einschränkungen und mögliche Verbesserungen**

Ursprüngliches Ziel dieses Projekts war es zu prüfen, wie gut sich die neue Windows-Audio-Schnittstelle für spezifische Szenarien eignet. Die aktuelle Implementierung ist daher eher ein funktionaler „Prototyp zur Demonstration“, der einen neuen Lösungsansatz aufzeigen soll, als ein rundum ausgereiftes Endprodukt. Aus Zeit- und Ressourcengründen wurden viele weiterführende Ideen bislang nur angerissen.

Die Audioerfassung auf Prozessebene ist zwar ein Nischenthema, löst jedoch für bestimmte Zielgruppen und Anwendungsfälle echte Kernprobleme. Dieses Programm bildet den zentralen Aufnahme-Flow stabil ab, bietet aber noch viel Raum für Weiterentwicklung. Falls Sie sich für diese Richtung interessieren, finden Sie hier einige aus unserer Sicht lohnende Verbesserungsansätze:

*   **Erweiterung der Ausgabeformate**
    Aktuell unterstützt das Programm nur die Ausgabe unkomprimierter WAV-Dateien. Das ist der direkteste Weg für maximale Klangqualität, führt jedoch zu großen Dateien. Naheliegend wäre die Integration von Audio-Codecs – etwa `lame` für MP3 oder `libopus` für das modernere und stärker komprimierende Opus-Format. Das würde die Praxistauglichkeit deutlich steigern.

*   **Optimierung der Benutzerinteraktion**
    Für Entwickler ist die Kommandozeile effizient, doch für normale Nutzer ist das ständige Nachschlagen der PID im Task-Manager und die Befehlseingabe wenig komfortabel. Eine einfache grafische Oberfläche würde die Einstiegshürde drastisch senken – etwa eine Liste aller aktuell Audio abspielenden Prozesse, bei der ein Klick genügt, um die Aufnahme zu starten oder zu stoppen.

*   **Modulare Kapselung der Kernlogik**
    Derzeit ist die gesamte Erfassungslogik in der C++-Klasse `CLoopbackCapture` gekapselt, die bewusst auf hohe Kohäsion und Eigenständigkeit ausgelegt wurde. Mit geringem Refactoring ließe sich diese Klasse als Dynamic Link Library (DLL) mit einer stabilen C-API kompilieren. Damit wäre `ProcessAudioRecorder` nicht mehr nur ein einzelnes Tool, sondern eine wiederverwendbare „Audio-Capture-Engine“, die sich leicht aus Python, C#, Rust oder jeder anderen Sprache mit FFI-Unterstützung einbinden ließe.

Dieses Programm stellt hierbei nur den ersten Schritt dar. Ich stelle es als Open Source zur Verfügung in der Hoffnung, anderen mit ähnlichen Anforderungen einen praktikablen Ansatz und eine Referenzimplementierung zu bieten. Wenn Sie neue Ideen haben oder tiefer in einen Bereich einsteigen möchten, freue ich mich über Diskussionen per Issue oder direkte Pull Requests.

---

### **6. Danksagung und Lizenz**

#### **Danksagung**

Zunächst gilt mein Dank den Ingenieuren von Microsoft für die Bereitstellung dieser leistungsfähigen und durchdachten Windows-Schnittstelle zur Audioerfassung auf Prozessebene, auf der alles aufbaut.

Ebenso danke ich dem Entwicklerteam der Windows Implementation Library (WIL), deren hervorragende Bibliothek moderne, sichere Windows-Systemprogrammierung in C++ deutlich effizienter und angenehmer macht.

Während der Entwicklung habe ich zudem stark von zahlreichen Artikeln, Dokumentationen und Community-Diskussionen zu WASAPI und Media Foundation profitiert – vielen Dank an alle Autoren.

#### **Lizenzvereinbarung**

**Copyright (c) 2025 CingZeoi(Cirong.Zhang). All rights reserved.**

Dieses Projekt steht unter der **MIT-Lizenz**.

Hiermit wird jeder Person, die eine Kopie dieser Software und der zugehörigen Dokumentationsdateien (die „Software“) erhält, kostenlos die Erlaubnis erteilt, uneingeschränkt mit der Software zu handeln, einschließlich und ohne Einschränkung des Rechts, die Software zu verwenden, zu kopieren, zu modifizieren, zusammenzuführen, zu veröffentlichen, zu verbreiten, unterzulizenzieren und/oder Kopien der Software zu verkaufen, und Personen, denen die Software überlassen wird, dies unter den folgenden Bedingungen zu gestatten:

**Der obige Urheberrechtshinweis und dieser Erlaubnishinweis sind in allen Kopien oder wesentlichen Teilen der Software beizufügen.**

Diese Software ist ursprünglich als technisches Werkzeug für rechtmäßige, autorisierte Audioverarbeitungs- und Aufnahmeanforderungen gedacht.

**Es ist untersagt, diese Software für Zwecke zu verwenden, die gegen lokale, nationale oder internationale Gesetze verstoßen.** Dies umfasst insbesondere das unbefugte Aufzeichnen, Abfangen oder Sammeln vertraulicher Audiogespräche oder Daten ohne ausdrückliche Zustimmung aller beteiligten Parteien. Audioaufnahmen unterliegen in vielen Rechtsordnungen strengen Datenschutzgesetzen.

Der Nutzer dieser Software trägt die alleinige Verantwortung dafür, dass seine Nutzung allen geltenden Datenschutz- und Datensicherheitsgesetzen entspricht. Der Autor übernimmt keinerlei Haftung für Missbrauch dieser Software oder für rechtliche Folgen, die aus einem solchen Missbrauch entstehen. Bitte nutzen Sie dieses Werkzeug verantwortungsbewusst und unter Achtung der Privatsphäre und der legitimen Rechte anderer.

Die Software wird „wie besehen“ („AS IS“) bereitgestellt, ohne jegliche ausdrückliche oder stillschweigende Gewährleistung, einschließlich, aber nicht beschränkt auf die Gewährleistung der Marktgängigkeit, der Eignung für einen bestimmten Zweck und der Nichtverletzung von Rechten Dritter. In keinem Fall haften die Autoren oder Urheberrechtsinhaber für Ansprüche, Schäden oder sonstige Verbindlichkeiten, ob aus Vertrag, unerlaubter Handlung oder anderweitig, die aus oder im Zusammenhang mit der Software oder der Nutzung oder dem sonstigen Umgang mit der Software entstehen.

---

### **7. Referenzen**

Während der Entwicklung lieferten die folgenden offiziellen Microsoft-Dokumente entscheidende Orientierung und Referenzen:

1.  **[Capturing an Audio Stream](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/capturing-a-stream.md)**
    *   Beschreibt ausführlich den grundlegenden Ablauf und die Kernkonzepte der Audioerfassung mit WASAPI.

2.  **[Loopback Recording](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/loopback-recording.md)**
    *   Erläutert die Durchführung von Audio-Loopback-Aufnahmen und bildet die theoretische Grundlage für die Funktion „Stereomix“.

---

### **Über den Autor:**

**Cirong Zhang (张赐荣)**, sehbehinderte Person, Förderer der digitalen Barrierefreiheit.

Langjährige Forschung und Praxis im Bereich Barrierefreiheit für Web, PC und mobile Endgeräte mit fundierter eigener Theorie und reicher praktischer Erfahrung bei plattformübergreifenden Barrierefreiheitslösungen.

Spezialisiert auf das Software-Erlebnisdesign für sehbehinderte Nutzer und engagiert darin, die Zugänglichkeit von Produkten mit fachlicher Kompetenz zu verbessern.
