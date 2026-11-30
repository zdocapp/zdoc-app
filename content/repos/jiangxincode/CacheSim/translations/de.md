# Cache-Simulator (CacheSim)

[![Build and Release](https://github.com/jiangxincode/CacheSim/actions/workflows/BuildAndRelease.yml/badge.svg)](https://github.com/jiangxincode/CacheSim/actions/workflows/BuildAndRelease.yml)

[Deutsch](https://zdoc.app/de/jiangxincode/CacheSim) | 
[English](https://zdoc.app/en/jiangxincode/CacheSim) | 
[Español](https://zdoc.app/es/jiangxincode/CacheSim) | 
[français](https://zdoc.app/fr/jiangxincode/CacheSim) | 
[日本語](https://zdoc.app/ja/jiangxincode/CacheSim) | 
[한국어](https://zdoc.app/ko/jiangxincode/CacheSim) | 
[Português](https://zdoc.app/pt/jiangxincode/CacheSim) | 
[Русский](https://zdoc.app/ru/jiangxincode/CacheSim) | 
[中文](https://zdoc.app/zh/jiangxincode/CacheSim)

Dieses Programm entstand als Programmierpraktikum für die Universitätsvorlesung „Rechnerorganisation und Systemarchitektur“. Obwohl ich schon vor vielen Jahren meinen Abschluss gemacht habe, erhalte ich immer noch viele E-Mails mit Fragen dazu, daher hier eine kurze Beschreibung.

Das Programm simuliert die Funktionsweise eines Cache und berechnet die entsprechende Trefferrate durch das Einlesen von Trace-Dateien. Es unterstützt drei Abbildungsverfahren: Direct Mapped, Vollassoziativ und Satzassoziativ, wobei für vollassoziative und satzassoziative Caches die beiden Ersetzungsstrategien Random und LRU implementiert sind. Derzeit verwenden alle drei Abbildungsverfahren die Write-Back-Strategie, es sind jedoch bereits Schnittstellen für andere Schreibstrategien definiert, sodass sie leicht erweitert werden können. Das Programm ist relativ robust, toleriert bis zu einem gewissen Grad fehlerhafte Eingaben und gibt dem Benutzer relativ klare Eingabehinweise.

Ich habe versucht, unnötigen Code so weit wie möglich zu reduzieren und unter 1000 Zeilen zu bleiben. Da es ausschließlich zur Simulation der Funktionsweise eines Cache gedacht ist, wurde der Performance keine große Beachtung geschenkt – beim Einlesen von 300.000 Zeilen Speicheradressdaten dauert eine vollassoziative Simulation beispielsweise recht lange. Sie können gerne bei der Optimierung mithelfen.

Das Programm ist in Standard-C++ ohne Drittanbieter-Bibliotheken geschrieben und unterstützt Windows/Linux/MacOS. Es verwendet einige Klassen aus dem C++11-Standard, wie z. B. `bitset<T>`, und muss daher mit einem C++11-fähigen Compiler kompiliert werden, was gängige Compiler wie GCC und VS jedoch bereits unterstützen. Die Zeichenkodierung dieses Programms ist UTF-8.

Wenn Sie nur die endgültigen Datenergebnisse sehen möchten und sich nicht für den genauen Trefferstatus jedes einzelnen Datenelements interessieren, behalten Sie bitte `#define NDEBUG // For NDEBUG pattern` in `base.h` bei; andernfalls benötigt das Programm eine sehr lange Laufzeit.

Weitere Hintergründe und Erklärungen zu diesem Programm finden Sie im Ordner `Materials`, und Testdaten im Ordner `TestData`.

Wenn Sie Fragen zum Inhalt des Programms haben, z. B. wenn es auf Ihrem Rechner nicht ordnungsgemäß kompiliert oder ausgeführt werden kann, können Sie direkt ein Issue auf GitHub erstellen und Ihre Kompilierungsumgebung sowie das Fehlerprotokoll beifügen.

Wenn Sie das Gefühl haben, dass dieses Programm Ihre Anforderungen nicht erfüllt, können Sie sich ein anderes Programm ansehen: <http://pages.cs.wisc.edu/~markhill/DineroIV/>

## Kompilieren

* `cmake -B build`
* `cmake --build build`

## Trace-Dateien beschaffen

* cse240a Project 1: Cache Simulator: <http://cseweb.ucsd.edu/classes/fa07/cse240a/project1.html>
* Grundlagen zu Intel Pin: <https://www.cnblogs.com/long123king/p/3635408.html>
* Pin-Download: <http://software.intel.com/en-us/articles/pintool-downloads>

## Lizenz

* The MIT License (MIT) <http://mit-license.org/>

## Versionsänderungen

* Version 0.01-0.11: Grundstruktur fertiggestellt, ermöglicht Cache-Simulation mit Direct Mapped und Write-Back.
* Version 0.12: Programmstruktur optimiert; alle globalen Datenvariablen, Strukturdefinitionen und -deklarationen usw. in `base.cpp`/`base.h` verschoben; alle Funktionsdefinitionen und -deklarationen in `functions.cpp`/`functions.h` verschoben.
* Version 0.13: Programm erheblich optimiert, Programmstruktur verbessert, zahlreiche versteckte Bugs behoben und alle Stellen mit möglichen bekannten versteckten Bugs, für deren Behebung noch keine Zeit war, markiert; Hinweismeldungen zur einfacheren Fehlersuche verbessert.
* Version 0.14: ※ Korrekte Implementierung von vollassoziativem Cache, Random-Ersetzungsstrategie und Write-Back.
* Version 0.15: Programm erheblich optimiert, Programmstruktur verbessert, insbesondere im Bereich der bedingten Kompilierung.
* Version 0.16: Einige Variablen umbenannt, um die Lesbarkeit zu verbessern. Einige unnötige Dateien gelöscht.
* Version 0.17: ※ Korrekte Implementierung von satzassoziativem Cache, Random-Ersetzungsstrategie und Write-Back.
* Version 0.18: Programm optimiert und Ausführungsgeschwindigkeit erhöht.
* Version 0.19: Grundgerüst für LRU implementiert, jedoch einen schwerwiegenden Bug entdeckt, der möglicherweise ein Zurückrollen erfordert.
* Version 0.20: Schwerwiegenden Bug aus Version 0.19 behoben und redundanten Code teilweise entfernt.
* Version 0.21: Kodierung vollständig auf UTF-8 umgestellt.
* Version 0.22: Unnötige Informationen wie Autoreninformationen und Beendigungsmeldungen entfernt; Code neu formatiert; unnötiges `using namespace std;` entfernt.
* Version 0.23: Einige Dateien zusammengeführt.
* Version 0.30: Optimierung.
